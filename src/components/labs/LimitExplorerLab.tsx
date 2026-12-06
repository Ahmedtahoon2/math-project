import React, { useState } from 'react';
import { Mafs, Coordinates, Plot, Point, Line } from 'mafs';

type LimitPreset = 'hole' | 'sinc' | 'jump';

export default function LimitExplorerLab() {
  const [preset, setPreset] = useState<LimitPreset>('hole');
  const [delta, setDelta] = useState(0.6);

  const a = preset === 'hole' ? 2 : 0;
  const f = (x: number): number => {
    if (preset === 'hole') return Math.abs(x - 2) < 0.001 ? NaN : (x * x - 4) / (x - 2);
    if (preset === 'sinc') return Math.abs(x) < 0.001 ? NaN : Math.sin(x) / x;
    return x < 0 ? x - 1 : x + 1.5;
  };

  const xLeft = a - delta;
  const xRight = a + delta;
  const yLeft = f(xLeft);
  const yRight = f(xRight);

  return (
    <div className="p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2" dir="rtl">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'hole', label: 'ثقب قابل للإزالة (x²-4)/(x-2) عند x→2' },
            { id: 'sinc', label: 'نهاية sin(x)/x عند x→0' },
            { id: 'jump', label: 'نهاية غير موجودة (قفزة عند x→0)' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setPreset(b.id as LimitPreset)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                preset === b.id
                  ? 'bg-[#8F1A1D] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs font-bold">
          <span>الاقتراب <bdi dir="ltr">δ = {delta.toFixed(2)}</bdi></span>
          <input type="range" min={0.05} max={1.5} step={0.05} value={delta} onChange={(e) => setDelta(Number(e.target.value))} className="accent-[#8F1A1D]" />
        </label>
      </div>

      <figure dir="ltr" className="math-figure">
        <Mafs height={300} viewBox={{ x: [a - 3.5, a + 3.5], y: [-2, 6] }}>
          <Coordinates.Cartesian />
          <Line.ThroughPoints point1={[a, -3]} point2={[a, 7]} style="dashed" color="#6B7280" />

          {preset === 'hole' && (
            <>
              {/* removable hole at (2,4): break curve; white fill + BLACK edge */}
              <Plot.OfX y={(x) => (Math.abs(x - 2) < 0.0001 ? NaN : x + 2)} color="#1E3A8A" weight={2.5} />
              <Point x={2} y={4} color="#FFFFFF" svgCircleProps={{ stroke: '#000000', strokeWidth: 2, fill: '#FFFFFF' }} />
            </>
          )}
          {preset === 'sinc' && <Plot.OfX y={(x) => (Math.abs(x) < 1e-4 ? 1 : Math.sin(x) / x)} color="#1E3A8A" weight={2.5} />}
          {preset === 'jump' && (
            <>
              <Plot.OfX y={(x) => (x < 0 ? x - 1 : NaN)} color="#1E3A8A" weight={2.5} />
              <Plot.OfX y={(x) => (x >= 0 ? x + 1.5 : NaN)} color="#1E3A8A" weight={2.5} />
            </>
          )}

          {Number.isFinite(yLeft) && <Point x={xLeft} y={yLeft} color="#8F1A1D" />}
          {Number.isFinite(yRight) && <Point x={xRight} y={yRight} color="#047857" />}
        </Mafs>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-mono">
          <span className="text-[#8F1A1D] dark:text-[#F06469]">L.H.L: f({xLeft.toFixed(2)}) = {yLeft.toFixed(3)}</span>
          <span className="text-[#047857] dark:text-[#34D399]">R.H.L: f({xRight.toFixed(2)}) = {yRight.toFixed(3)}</span>
          <span className="font-bold">
            {preset === 'hole' && 'lim = 4 (Hole at x = 2)'}
            {preset === 'sinc' && 'lim = 1'}
            {preset === 'jump' && 'L.H.L (-1) ≠ R.H.L (1.5) → D.N.E'}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
