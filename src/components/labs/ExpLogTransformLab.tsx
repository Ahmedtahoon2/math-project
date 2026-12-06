import React, { useState } from 'react';
import { Mafs, Coordinates, Plot } from 'mafs';

export default function ExpLogTransformLab() {
  const [tab, setTab] = useState<'transform' | 'explog'>('transform');
  const [a, setA] = useState(1);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);

  return (
    <div className="p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2" dir="rtl">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab('transform')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              tab === 'transform'
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
            }`}
          >
            التحويلات الهندسية a·f(x - h) + k
          </button>
          <button
            type="button"
            onClick={() => setTab('explog')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              tab === 'explog'
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
            }`}
          >
            انعكاس eˣ و ln(x) حول y = x
          </button>
        </div>
      </div>

      {tab === 'transform' && (
        <div className="mb-3 grid gap-3 sm:grid-cols-3 text-xs font-bold" dir="rtl">
          <label className="flex flex-col gap-1">
            <span>التمدد الرأسي / الانعكاس (a = {a.toFixed(1)})</span>
            <input type="range" min={-2} max={2.5} step={0.5} value={a} onChange={(e) => setA(Number(e.target.value))} className="accent-[#8F1A1D]" />
          </label>
          <label className="flex flex-col gap-1">
            <span>الإزاحة الأفقية (h = {h.toFixed(1)})</span>
            <input type="range" min={-3} max={3} step={0.5} value={h} onChange={(e) => setH(Number(e.target.value))} className="accent-[#8F1A1D]" />
          </label>
          <label className="flex flex-col gap-1">
            <span>الإزاحة الرأسية (k = {k.toFixed(1)})</span>
            <input type="range" min={-3} max={3} step={0.5} value={k} onChange={(e) => setK(Number(e.target.value))} className="accent-[#8F1A1D]" />
          </label>
        </div>
      )}

      <figure dir="ltr" className="math-figure">
        <Mafs height={300} viewBox={{ x: [-5, 5], y: [-4, 4] }}>
          <Coordinates.Cartesian />
          {tab === 'transform' ? (
            <>
              <Plot.OfX y={(x) => x * x} color="#6B7280" style="dashed" weight={1.5} />
              <Plot.OfX y={(x) => a * (x - h) * (x - h) + k} color="#8F1A1D" weight={2.8} />
            </>
          ) : (
            <>
              <Plot.OfX y={(x) => x} color="#6B7280" style="dashed" weight={1.5} />
              <Plot.OfX y={(x) => Math.exp(x)} color="#8F1A1D" weight={2.5} />
              <Plot.OfX y={(x) => (x > 0.01 ? Math.log(x) : NaN)} color="#1E3A8A" weight={2.5} />
            </>
          )}
        </Mafs>
        <figcaption className="border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-mono">
          {tab === 'transform'
            ? `Dashed: y = x² | Solid Crimson: y = ${a}(x - ${h})² + ${k}`
            : 'Crimson: y = eˣ | Blue: y = ln(x) | Dashed: y = x'}
        </figcaption>
      </figure>
    </div>
  );
}
