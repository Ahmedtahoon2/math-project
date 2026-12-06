import React, { useEffect, useMemo, useState } from 'react';
import ScratchpadCanvas from './ScratchpadCanvas';

export interface QuestionOption {
  key: string;
  raw: string;
  html: string;
}

export interface QuestionItem {
  id: string;
  moduleNum: number;
  moduleName: string;
  type: 'mcq' | 'written';
  source: string;
  question: string;
  questionHtml: string;
  options: string[];
  optionsHtml: QuestionOption[];
  answer: string;
  answerHtml: string;
  hint: string;
  hintHtml: string;
  steps: string[];
  stepsHtml: string[];
}

export interface MistakeRecord {
  id: string;
  moduleNum: number;
  tag: 'wrong' | 'forgot-rule' | 'algebra-slip';
  savedAt: string;
}

const MISTAKE_TAG_IDS: ReadonlyArray<MistakeRecord['tag']> = ['wrong', 'forgot-rule', 'algebra-slip'];
const PROGRESS_EVENT = 'mat114-progress-updated';
const MISTAKES_KEY = 'mat114_mistakes';
const BOOKMARKS_KEY = 'mat114_bookmarks';

function isMistakeRecord(m: unknown): m is MistakeRecord {
  if (!m || typeof m !== 'object') return false;
  const r = m as Record<string, unknown>;
  return (
    typeof r.id === 'string' &&
    typeof r.moduleNum === 'number' &&
    typeof r.savedAt === 'string' &&
    typeof r.tag === 'string' &&
    (MISTAKE_TAG_IDS as readonly string[]).includes(r.tag)
  );
}

function readMistakes(): MistakeRecord[] {
  try {
    const raw = JSON.parse(localStorage.getItem(MISTAKES_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw.filter(isMistakeRecord);
  } catch {
    return [];
  }
}

function writeMistakes(list: MistakeRecord[]): void {
  try {
    localStorage.setItem(MISTAKES_KEY, JSON.stringify(list));
  } catch {}
  try {
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {}
}

function readBookmarks(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]');
    if (!Array.isArray(raw)) return new Set();
    return new Set(raw.filter((x): x is string => typeof x === 'string'));
  } catch {
    return new Set();
  }
}

function writeBookmarks(set: Set<string>): void {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify([...set]));
  } catch {}
  try {
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {}
}

const MISTAKE_TAGS: { id: MistakeRecord['tag']; label: string }[] = [
  { id: 'wrong', label: 'إجابة خاطئة' },
  { id: 'forgot-rule', label: 'نسيت القانون' },
  { id: 'algebra-slip', label: 'غلطة جبرية' },
];

export default function ExamSimulator() {
  const [allQuestions, setAllQuestions] = useState<QuestionItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedModules, setSelectedModules] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [sourceFilter, setSourceFilter] = useState<'all' | 'TestBank' | 'Tutorial' | 'Lecture'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'mcq' | 'written'>('all');
  const [countLimit, setCountLimit] = useState<'10' | '20' | '30' | '50' | 'all'>('20');
  const [shuffle, setShuffle] = useState(true);
  const [gradeMode, setGradeMode] = useState<'instant' | 'end'>('instant');
  const [timerMins, setTimerMins] = useState(0);

  // Session state
  const [sessionQuestions, setSessionQuestions] = useState<QuestionItem[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revealedWritten, setRevealedWritten] = useState<Record<string, boolean>>({});
  const [writtenSelfGrade, setWrittenSelfGrade] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [savedMistakeIds, setSavedMistakeIds] = useState<Record<string, MistakeRecord['tag']>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetch('/data/questions.json')
      .then((r) => r.json())
      .then((data) => {
        const qs: QuestionItem[] = data.questions || [];
        setAllQuestions(qs);
        setLoading(false);

        // Load existing mistakes & bookmarks (schema-validated; corrupt data ignored)
        const mList = readMistakes();
        const mMap: Record<string, MistakeRecord['tag']> = {};
        mList.forEach((m) => (mMap[m.id] = m.tag));
        setSavedMistakeIds(mMap);
        setBookmarkedIds(readBookmarks());

        // Check ?retest=mistakes (independent of bookmark parsing; orphans dropped)
        try {
          const params = new URLSearchParams(window.location.search);
          if (params.get('retest') === 'mistakes' && mList.length > 0) {
            const mIds = new Set(mList.map((m) => m.id));
            const filtered = qs.filter((q) => mIds.has(q.id));
            if (filtered.length > 0) setSessionQuestions(filtered);
          }
        } catch {}
      })
      .catch(() => setLoading(false));
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!sessionQuestions || secondsLeft === null || examSubmitted) return;
    if (secondsLeft <= 0) {
      submitExam();
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => (s !== null ? s - 1 : null)), 1000);
    return () => clearInterval(id);
  }, [sessionQuestions, secondsLeft, examSubmitted]);

  const matchingPool = useMemo(() => {
    return allQuestions.filter((q) => {
      if (!selectedModules.includes(q.moduleNum)) return false;
      if (sourceFilter !== 'all' && q.source !== sourceFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      return true;
    });
  }, [allQuestions, selectedModules, sourceFilter, typeFilter]);

  const startSession = () => {
    let pool = [...matchingPool];
    if (shuffle) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }
    if (countLimit !== 'all') {
      pool = pool.slice(0, Number(countLimit));
    }
    setSessionQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setRevealedWritten({});
    setWrittenSelfGrade({});
    setShowHints({});
    setExamSubmitted(false);
    setShowScratchpad(false); // reset scratchpad visibility between sessions
    setSecondsLeft(Number.isFinite(timerMins) && timerMins > 0 ? Math.floor(timerMins * 60) : null);
  };

  const saveMistake = (q: QuestionItem, tag: MistakeRecord['tag']) => {
    const filtered = readMistakes().filter((m) => m.id !== q.id);
    filtered.unshift({ id: q.id, moduleNum: q.moduleNum, tag, savedAt: new Date().toISOString() });
    writeMistakes(filtered);
    setSavedMistakeIds((prev) => ({ ...prev, [q.id]: tag }));
  };

  const toggleBookmark = (id: string) => {
    const next = new Set(bookmarkedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeBookmarks(next);
    setBookmarkedIds(next);
  };

  const selectMcqOption = (q: QuestionItem, key: string) => {
    if (examSubmitted || !key) return; // ignore empty-key junk options
    if (gradeMode === 'instant' && answers[q.id]) return; // lock after first answer in instant mode
    setAnswers((prev) => ({ ...prev, [q.id]: key }));
    if (gradeMode === 'instant' && key !== q.answer) {
      saveMistake(q, 'wrong');
    }
  };

  function submitExam() {
    if (examSubmitted || !sessionQuestions) return; // idempotent: run once (manual OR timer)
    setExamSubmitted(true);
    // Batch all wrong-MCQ mistakes in one read-modify-write.
    const wrongMcqs = sessionQuestions.filter(
      (q) => q.type === 'mcq' && Boolean(answers[q.id]) && answers[q.id] !== q.answer
    );
    if (wrongMcqs.length > 0) {
      const now = new Date().toISOString();
      const addedIds = new Set(wrongMcqs.map((q) => q.id));
      const base = readMistakes().filter((m) => !addedIds.has(m.id));
      const added = wrongMcqs.map((q) => ({ id: q.id, moduleNum: q.moduleNum, tag: 'wrong' as const, savedAt: now }));
      writeMistakes([...added, ...base]);
      setSavedMistakeIds((prev) => {
        const next = { ...prev };
        for (const q of wrongMcqs) next[q.id] = 'wrong';
        return next;
      });
    }
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm font-bold">
        جارٍ تحميل بنك الأسئلة (159 سؤالاً مُعالجاً)...
      </div>
    );
  }

  // Setup Screen
  if (!sessionQuestions) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-5">
          {/* Quick Scope Presets */}
          <div>
            <div className="mb-2 text-xs font-extrabold text-[var(--text-primary)]">اختر نطاق الوحدات:</div>
            <div className="flex flex-wrap gap-2 mb-3">
              <button
                type="button"
                onClick={() => setSelectedModules([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-bold hover:border-[#8F1A1D]"
              >
                كامل المنهج (1–10)
              </button>
              <button
                type="button"
                onClick={() => setSelectedModules([1, 2, 3, 4, 5, 6, 7])}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-bold hover:border-[#8F1A1D]"
              >
                نطاق الميدتيرم (1–7)
              </button>
              <button
                type="button"
                onClick={() => setSelectedModules([8, 9, 10])}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-bold hover:border-[#8F1A1D]"
              >
                نطاق النهائي (8–10)
              </button>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((m) => {
                const active = selectedModules.includes(m);
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() =>
                      setSelectedModules((prev) =>
                        prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m].sort((a, b) => a - b)
                      )
                    }
                    className={`rounded-lg py-2 text-xs font-extrabold transition ${
                      active
                        ? 'bg-[#8F1A1D] text-white'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                    }`}
                  >
                    M{m}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Source, Type, Count, Mode */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="text-xs font-bold">
              <span className="block mb-1 text-[var(--text-secondary)]">المصدر:</span>
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as typeof sourceFilter)}
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
              >
                <option value="all">الكل (159 سؤال)</option>
                <option value="TestBank">TestBank</option>
                <option value="Tutorial">Tutorial</option>
                <option value="Lecture">Lecture</option>
              </select>
            </label>

            <label className="text-xs font-bold">
              <span className="block mb-1 text-[var(--text-secondary)]">نوع الأسئلة:</span>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
              >
                <option value="all">الكل (اختيار من متعدد + مقالي)</option>
                <option value="mcq">اختيار من متعدد (MCQ فقط)</option>
                <option value="written">أسئلة حل خطوات (Written فقط)</option>
              </select>
            </label>

            <label className="text-xs font-bold">
              <span className="block mb-1 text-[var(--text-secondary)]">عدد الأسئلة:</span>
              <select
                value={countLimit}
                onChange={(e) => setCountLimit(e.target.value as typeof countLimit)}
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
              >
                <option value="10">10 أسئلة</option>
                <option value="20">20 سؤالاً</option>
                <option value="30">30 سؤالاً</option>
                <option value="50">50 سؤالاً</option>
                <option value="all">الكل ({matchingPool.length})</option>
              </select>
            </label>

            <label className="text-xs font-bold">
              <span className="block mb-1 text-[var(--text-secondary)]">نظام التصحيح:</span>
              <select
                value={gradeMode}
                onChange={(e) => setGradeMode(e.target.value as typeof gradeMode)}
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
              >
                <option value="instant">تصحيح فوري بعد كل سؤال</option>
                <option value="end">تصحيح في نهاية الاختبار</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={shuffle} onChange={(e) => setShuffle(e.target.checked)} className="accent-[#8F1A1D]" />
                <span>ترتيب عشوائي للأسئلة</span>
              </label>

              <label className="flex items-center gap-2">
                <span>مؤقت (دقائق، 0 = بدون):</span>
                <input
                  type="number"
                  min={0}
                  max={180}
                  value={timerMins}
                  onChange={(e) => {
                    const raw = e.target.value;
                    const n = raw === '' ? 0 : Number(raw);
                    setTimerMins(Number.isFinite(n) ? Math.max(0, Math.min(180, n)) : 0);
                  }}
                  className="w-16 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2 py-1 text-center font-mono"
                />
              </label>
            </div>

            <button
              type="button"
              disabled={matchingPool.length === 0}
              onClick={startSession}
              className="rounded-xl bg-[#8F1A1D] px-6 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#6B1215] disabled:opacity-40"
            >
              ابدأ الاختبار ({countLimit === 'all' ? matchingPool.length : Math.min(Number(countLimit), matchingPool.length)} سؤال)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Active Session Screen
  const q = sessionQuestions[currentIdx];
  const userAns = answers[q.id];
  const isRevealed =
    examSubmitted ||
    (q.type === 'mcq' && gradeMode === 'instant' && Boolean(userAns)) ||
    (q.type === 'written' && Boolean(revealedWritten[q.id]));

  const scoreInfo = sessionQuestions.reduce(
    (acc, item) => {
      if (item.type === 'mcq') {
        if (answers[item.id] === item.answer) acc.correct++;
        else if (answers[item.id]) acc.wrong++;
      } else {
        if (writtenSelfGrade[item.id] === 'correct') acc.correct++;
        else if (writtenSelfGrade[item.id] === 'wrong') acc.wrong++;
      }
      return acc;
    },
    { correct: 0, wrong: 0 }
  );

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
        <div className="flex items-center gap-3 text-xs font-extrabold">
          <span className="rounded-md bg-[#8F1A1D] px-2.5 py-1 text-white">
            سؤال {currentIdx + 1} من {sessionQuestions.length}
          </span>
          <span className="text-[var(--text-secondary)]">
            M{q.moduleNum} • {q.source} • {q.type === 'mcq' ? 'MCQ' : 'Written'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {secondsLeft !== null && (
            <span dir="ltr" className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs font-extrabold text-[#8F1A1D] dark:text-[#F06469]">
              ⏱ {formatClock(secondsLeft)}
            </span>
          )}
          <button
            type="button"
            onClick={() => setShowScratchpad((v) => !v)}
            className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
              showScratchpad
                ? 'bg-[#1E3A8A] text-white'
                : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)]'
            }`}
          >
            {showScratchpad ? 'إخفاء السبورة' : 'سبورة الحل'}
          </button>
          {!examSubmitted && (
            <button
              type="button"
              onClick={submitExam}
              className="rounded-lg bg-emerald-700 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-800"
            >
              إنهاء وتصحيح
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setSessionQuestions(null);
              setShowScratchpad(false);
              setExamSubmitted(false);
              setSecondsLeft(null);
            }}
            className="rounded-lg border border-[var(--border-subtle)] px-3 py-1 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            إعدادات جديدة
          </button>
        </div>
      </div>

      {/* Results Banner when submitted */}
      {examSubmitted && (
        <div className="rounded-2xl border border-emerald-600/30 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
            النتيجة المسجلة: {scoreInfo.correct} صحيح من {sessionQuestions.length} ({scoreInfo.wrong} خطأ)
          </div>
          <a href="/mistakes" className="rounded-lg bg-[#8F1A1D] px-3.5 py-1.5 text-xs font-bold text-white">
            مراجعة بنك الأخطاء ←
          </a>
        </div>
      )}

      {showScratchpad && <ScratchpadCanvas />}

      {/* Question Card */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 shadow-xs space-y-4">
        <div className="flex items-start justify-between gap-3">
          <span dir="ltr" className="rounded bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--text-muted)]">
            {q.id}
          </span>
          <div className="flex items-center gap-2">
            {q.hintHtml && (
              <button
                type="button"
                onClick={() => setShowHints((p) => ({ ...p, [q.id]: !p[q.id] }))}
                className="rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300"
              >
                {showHints[q.id] ? 'إخفاء التلميح' : 'تلميح 💡'}
              </button>
            )}
            <button
              type="button"
              onClick={() => toggleBookmark(q.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                bookmarkedIds.has(q.id)
                  ? 'border-[#8F1A1D] bg-[#FDF2F2] text-[#8F1A1D]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              {bookmarkedIds.has(q.id) ? 'محفوظ ★' : 'حفظ ☆'}
            </button>
          </div>
        </div>

        {/* Question Stem */}
        <div className="text-base font-bold leading-relaxed text-[var(--text-primary)]" dangerouslySetInnerHTML={{ __html: q.questionHtml }} />

        {/* Hint */}
        {showHints[q.id] && q.hintHtml && (
          <div className="rounded-xl border-r-4 border-amber-500 bg-amber-50/70 dark:bg-amber-950/25 p-3 text-xs font-semibold text-[var(--text-primary)]" dangerouslySetInnerHTML={{ __html: q.hintHtml }} />
        )}

        {/* MCQ Options */}
        {q.type === 'mcq' && (
          <div className="grid gap-2.5">
            {q.optionsHtml.map((opt) => {
              const selected = userAns === opt.key;
              const isCorrect = opt.key === q.answer;
              let cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#8F1A1D]';
              if (isRevealed) {
                if (isCorrect) cls = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30';
                else if (selected && !isCorrect) cls = 'border-red-600 bg-red-50 dark:bg-red-950/30';
              } else if (selected) {
                cls = 'border-[#8F1A1D] bg-[#FDF2F2] dark:bg-[#8F1A1D]/20';
              }
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => selectMcqOption(q, opt.key)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-right text-sm font-semibold transition ${cls}`}
                >
                  <span dir="ltr" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] font-mono text-xs font-extrabold">
                    {opt.key}
                  </span>
                  <span className="flex-1" dangerouslySetInnerHTML={{ __html: opt.html }} />
                </button>
              );
            })}
          </div>
        )}

        {/* Written Question Self-Reveal */}
        {q.type === 'written' && !isRevealed && (
          <button
            type="button"
            onClick={() => setRevealedWritten((p) => ({ ...p, [q.id]: true }))}
            className="rounded-xl bg-[#8F1A1D] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#6B1215]"
          >
            إظهار الإجابة والخطوات التفصيلية
          </button>
        )}

        {/* Solution & Self-Grading / Mistake Tagging */}
        {isRevealed && (
          <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
              الإجابة الصحيحة:{' '}
              <span className="text-sm text-[var(--text-primary)]" dangerouslySetInnerHTML={{ __html: q.answerHtml }} />
            </div>

            {q.stepsHtml.length > 0 && (
              <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-2.5 text-xs leading-relaxed">
                <div className="font-extrabold text-[var(--text-secondary)]">خطوات الحل:</div>
                {q.stepsHtml.map((sHtml, i) => (
                  <div key={i} className="rounded-lg bg-[var(--bg-canvas)] px-3 py-2" dangerouslySetInnerHTML={{ __html: sHtml }} />
                ))}
              </div>
            )}

            {q.type === 'written' && (
              <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-2.5">
                <span className="text-xs font-bold">تقييم حلك:</span>
                <button
                  type="button"
                  onClick={() => setWrittenSelfGrade((p) => ({ ...p, [q.id]: 'correct' }))}
                  className={`rounded-lg px-3 py-1 text-xs font-bold ${
                    writtenSelfGrade[q.id] === 'correct' ? 'bg-emerald-700 text-white' : 'border border-emerald-600 text-emerald-700'
                  }`}
                >
                  حلي صحيح ✓
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWrittenSelfGrade((p) => ({ ...p, [q.id]: 'wrong' }));
                    saveMistake(q, 'wrong');
                  }}
                  className={`rounded-lg px-3 py-1 text-xs font-bold ${
                    writtenSelfGrade[q.id] === 'wrong' ? 'bg-red-700 text-white' : 'border border-red-600 text-red-700'
                  }`}
                >
                  أخطأت (أضف لبنك الأخطاء) ✕
                </button>
              </div>
            )}

            {/* Mistake Tagging */}
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] pt-2.5">
              <span className="text-[11px] font-bold text-[var(--text-muted)]">تصنيف في بنك الأخطاء:</span>
              {MISTAKE_TAGS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => saveMistake(q, t.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                    savedMistakeIds[q.id] === t.id
                      ? 'bg-[#8F1A1D] text-white'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[#8F1A1D]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-bold disabled:opacity-40"
        >
          → السؤال السابق
        </button>

        <div className="flex flex-wrap justify-center gap-1">
          {sessionQuestions.slice(0, 25).map((item, idx) => {
            const answered = Boolean(answers[item.id] || writtenSelfGrade[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`h-7 w-7 rounded-md text-[11px] font-extrabold ${
                  idx === currentIdx
                    ? 'bg-[#8F1A1D] text-white'
                    : answered
                    ? 'bg-emerald-600/20 text-emerald-700 dark:text-emerald-300'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={currentIdx >= sessionQuestions.length - 1}
          onClick={() => setCurrentIdx((i) => Math.min(sessionQuestions.length - 1, i + 1))}
          className="rounded-xl bg-[#8F1A1D] px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
        >
          السؤال التالي ←
        </button>
      </div>
    </div>
  );
}
