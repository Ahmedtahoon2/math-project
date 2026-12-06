import React, { useEffect, useState } from 'react';
import type { MistakeRecord, QuestionItem } from './ExamSimulator';

const TAG_LABELS: Record<MistakeRecord['tag'], string> = {
  wrong: 'إجابة خاطئة',
  'forgot-rule': 'نسيت القانون',
  'algebra-slip': 'غلطة جبرية',
};

export default function MistakeBank() {
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [tab, setTab] = useState<'mistakes' | 'bookmarks'>('mistakes');
  const [tagFilter, setTagFilter] = useState<'all' | MistakeRecord['tag']>('all');
  const [loading, setLoading] = useState(true);

  const loadLocal = () => {
    try {
      setMistakes(JSON.parse(localStorage.getItem('mat114_mistakes') || '[]'));
      setBookmarks(JSON.parse(localStorage.getItem('mat114_bookmarks') || '[]'));
    } catch {}
  };

  useEffect(() => {
    loadLocal();
    window.addEventListener('mat114-progress-updated', loadLocal);
    fetch('/data/questions.json')
      .then((r) => r.json())
      .then((data) => {
        setQuestions(data.questions || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    return () => window.removeEventListener('mat114-progress-updated', loadLocal);
  }, []);

  const qMap = new Map(questions.map((q) => [q.id, q]));

  const markMastered = (id: string) => {
    const next = mistakes.filter((m) => m.id !== id);
    setMistakes(next);
    localStorage.setItem('mat114_mistakes', JSON.stringify(next));
  };

  const removeBookmark = (id: string) => {
    const next = bookmarks.filter((b) => b !== id);
    setBookmarks(next);
    localStorage.setItem('mat114_bookmarks', JSON.stringify(next));
  };

  const printLightSheet = () => {
    const wasDark = document.documentElement.classList.contains('dark');
    if (wasDark) document.documentElement.classList.remove('dark');
    setTimeout(() => {
      window.print();
      if (wasDark) document.documentElement.classList.add('dark');
    }, 50);
  };

  const filteredMistakes = mistakes.filter((m) => tagFilter === 'all' || m.tag === tagFilter);

  if (loading) {
    return <div className="p-6 text-center text-sm font-bold">جارٍ تحميل بنك الأخطاء...</div>;
  }

  return (
    <div className="space-y-5">
      <div className="print-hide flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('mistakes')}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold ${
              tab === 'mistakes'
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
            }`}
          >
            بنك الأخطاء ({mistakes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('bookmarks')}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold ${
              tab === 'bookmarks'
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
            }`}
          >
            الأسئلة المحفوظة ({bookmarks.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {mistakes.length > 0 && (
            <a
              href="/exam?retest=mistakes"
              className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-800"
            >
              أعد اختبار أخطائي ({mistakes.length})
            </a>
          )}
          <button
            type="button"
            onClick={printLightSheet}
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-extrabold hover:border-[#8F1A1D]"
          >
            طباعة ورقة الأخطاء (Light)
          </button>
        </div>
      </div>

      {tab === 'mistakes' && (
        <>
          <div className="print-hide flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'wrong', label: 'إجابة خاطئة' },
              { id: 'forgot-rule', label: 'نسيت القانون' },
              { id: 'algebra-slip', label: 'غلطة جبرية' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setTagFilter(f.id as typeof tagFilter)}
                className={`rounded-lg px-3 py-1 text-xs font-bold ${
                  tagFilter === f.id
                    ? 'bg-[#8F1A1D] text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredMistakes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] p-8 text-center text-sm text-[var(--text-muted)]">
              لا توجد أخطاء مسجلة حالياً في هذا التصنيف. جرّب حل اختبار في <a href="/exam" className="font-bold text-[var(--crimson-text)] underline">محاكي الاختبارات</a>!
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMistakes.map((m) => {
                const q = qMap.get(m.id);
                if (!q) return null;
                return (
                  <div key={m.id} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span dir="ltr" className="rounded bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-xs font-bold">
                          {q.id}
                        </span>
                        <span className="rounded-full bg-[#FDF2F2] px-2.5 py-0.5 text-[11px] font-extrabold text-[#8F1A1D]">
                          {TAG_LABELS[m.tag]}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">Module {q.moduleNum}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => markMastered(m.id)}
                        className="print-hide rounded-lg border border-emerald-600 px-3 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-700 hover:text-white"
                      >
                        أتقنته (إزالة) ✓
                      </button>
                    </div>
                    <div className="text-sm font-bold" dangerouslySetInnerHTML={{ __html: q.questionHtml }} />
                    <div className="rounded-xl bg-[var(--bg-surface)] p-3 text-xs">
                      <span className="font-extrabold text-emerald-700 dark:text-emerald-400">الإجابة: </span>
                      <span dangerouslySetInnerHTML={{ __html: q.answerHtml }} />
                      {q.stepsHtml.length > 0 && (
                        <div className="mt-2 space-y-1 border-t border-[var(--border-subtle)] pt-2">
                          {q.stepsHtml.map((s, idx) => (
                            <div key={idx} dangerouslySetInnerHTML={{ __html: s }} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {tab === 'bookmarks' && (
        <div className="space-y-4">
          {bookmarks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] p-8 text-center text-sm text-[var(--text-muted)]">
              لم تحفظ أي أسئلة بعد.
            </div>
          ) : (
            bookmarks.map((id) => {
              const q = qMap.get(id);
              if (!q) return null;
              return (
                <div key={id} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span dir="ltr" className="font-mono text-xs font-bold">{q.id} — Module {q.moduleNum}</span>
                    <button
                      type="button"
                      onClick={() => removeBookmark(id)}
                      className="print-hide text-xs font-bold text-red-600 hover:underline"
                    >
                      إزالة الحفظ
                    </button>
                  </div>
                  <div className="text-sm font-bold" dangerouslySetInnerHTML={{ __html: q.questionHtml }} />
                  <div className="text-xs text-emerald-700 dark:text-emerald-400" dangerouslySetInnerHTML={{ __html: q.answerHtml }} />
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
