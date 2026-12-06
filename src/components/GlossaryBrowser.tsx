import React, { useMemo, useState } from 'react';

export interface GlossaryEntry {
  term: string;
  arTitle: string;
  explanation: string;
  moduleNum: number;
  moduleSlug: string;
}

export default function GlossaryBrowser({ terms }: { terms: GlossaryEntry[] }) {
  const [query, setQuery] = useState('');
  const [modFilter, setModFilter] = useState<number | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => {
      if (modFilter !== 'all' && t.moduleNum !== modFilter) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.arTitle.toLowerCase().includes(q) ||
        t.explanation.toLowerCase().includes(q)
      );
    });
  }, [terms, query, modFilter]);

  const grouped = useMemo(() => {
    const map = new Map<string, GlossaryEntry[]>();
    for (const item of filtered) {
      const letter = item.term[0]?.toUpperCase() || '#';
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(item);
    }
    return [...map.entries()];
  }, [filtered]);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:grid-cols-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث بالعربية أو الإنجليزية (مثلاً: Asymptote أو اتصال)..."
          className="sm:col-span-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm focus:border-[#8F1A1D] focus:outline-none"
        />
        <select
          value={modFilter}
          onChange={(e) => setModFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
          className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-bold"
        >
          <option value="all">جميع الوحدات ({terms.length} مصطلح)</option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((m) => (
            <option key={m} value={m}>
              الوحدة {String(m).padStart(2, '0')}
            </option>
          ))}
        </select>
      </div>

      <div className="text-xs font-bold text-[var(--text-muted)]">
        عدد النتائج المطابقة: {filtered.length}
      </div>

      {grouped.map(([letter, items]) => (
        <section key={letter} className="space-y-2.5">
          <div dir="ltr" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#8F1A1D] font-mono text-sm font-extrabold text-white">
            {letter}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item.term} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 dir="ltr" className="font-mono text-sm font-extrabold text-[var(--crimson-text)]">
                      {item.term}
                    </h3>
                    <span className="rounded bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-muted)]">
                      M{String(item.moduleNum).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="mt-0.5 text-sm font-extrabold text-[var(--text-primary)]">{item.arTitle}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{item.explanation}</p>
                </div>
                <a
                  href={`/modules/${item.moduleSlug}`}
                  className="mt-3 inline-block text-[11px] font-bold text-[var(--crimson-text)] hover:underline"
                >
                  مراجعة الوحدة {String(item.moduleNum).padStart(2, '0')} ←
                </a>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
