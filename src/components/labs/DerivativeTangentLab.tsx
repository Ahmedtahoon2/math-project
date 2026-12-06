import React, { useState } from 'react';
import { Mafs, Coordinates, Plot, Line, Point } from 'mafs';

export default function DerivativeTangentLab() {
  const [mode, setMode] = useState<'secant' | 'corner'>('secant');
  const [x0, setX0] = useState(1);
  const [h, setH] = useState(1.2);

  const f = (x: number) => 0.5 * x * x;
  const df = (x: number) => x;

  const y0 = f(x0);
  const x1 = x0 + h;
  const y1 = f(x1);
  const secSlope = Math.abs(h) < 1e-4 ? df(x0) : (y1 - y0) / h;
  const tanSlope = df(x0);
  const normSlope = Math.abs(tanSlope) < 1e-4 ? null : -1 / tanSlope;

  return (
    <div className="p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2" dir="rtl">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('secant')}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
              mode === 'secant'
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
            }`}
          >
            القاطع ← المماس والعمودي (f(x) = 0.5x²)
          </button>
          <button
            type="button"
            onClick={() => setMode('corner')}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
              mode === 'corner'
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
            }`}
          >
            الركن الحاد |x| (غير قابلة للاشتقاق عند 0)
          </button>
        </div>
      </div>

      {mode === 'secant' && (
        <div className="mb-3 grid gap-3 sm:grid-cols-2 text-xs font-bold" dir="rtl">
          <label className="flex flex-col gap-1">
            <span>نقطة التماس <bdi dir="ltr">x₀ = {x0.toFixed(1)}</bdi></span>
            <input type="range" min={-2} max={2.5} step={0.1} value={x0} onChange={(e) => setX0(Number(e.target.value))} className="accent-[#8F1A1D]" />
          </label>
          <label className="flex flex-col gap-1">
            <span>المسافة <bdi dir="ltr">h = {h.toFixed(2)}</bdi> (قرّبها إلى 0)</span>
            <input type="range" min={0.05} max={2} step={0.05} value={h} onChange={(e) => setH(Number(e.target.value))} className="accent-[#8F1A1D]" />
          </label>
        </div>
      )}

      <figure dir="ltr" className="math-figure">
        <Mafs height={310} viewBox={{ x: [-4, 4.5], y: [-1.5, 5.5] }}>
          <Coordinates.Cartesian />
          {mode === 'secant' ? (
            <>
              <Plot.OfX y={f} color="#1E3A8A" weight={2.5} />
              {/* Tangent */}
              <Plot.OfX y={(x) => tanSlope * (x - x0) + y0} color="#8F1A1D" weight={2.2} />
              {/* Secant */}
              <Line.ThroughPoints point1={[x0, y0]} point2={[x1, y1]} color="#B45309" style="dashed" weight={2} />
              {/* Normal */}
              {normSlope !== null && (
                <Plot.OfX y={(x) => normSlope * (x - x0) + y0} color="#047857" style="dashed" weight={1.6} />
              )}
              <Point x={x0} y={y0} color="#8F1A1D" />
              <Point x={x1} y={y1} color="#B45309" />
            </>
          ) : (
            <>
              <Plot.OfX y={(x) => Math.abs(x)} color="#1E3A8A" weight={2.8} />
              <Line.ThroughPoints point1={[-3, 3]} point2={[0, 0]} color="#8F1A1D" style="dashed" />
              <Line.ThroughPoints point1={[0, 0]} point2={[3, 3]} color="#047857" style="dashed" />
              <Point x={0} y={0} color="#8F1A1D" />
            </>
          )}
        </Mafs>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-mono">
          {mode === 'secant' ? (
            <>
              <span className="text-[#B45309]">Secant m = {secSlope.toFixed(3)}</span>
              <span className="font-bold text-[#8F1A1D] dark:text-[#F06469]">Tangent m_T = {tanSlope.toFixed(2)}</span>
              <span className="text-[#047857] dark:text-[#34D399]">
                Normal m_N = {normSlope === null ? 'Undefined' : normSlope.toFixed(2)}
              </span>
            </>
          ) : (
            <span>At x = 0: L.H.D = -1 ≠ R.H.D = +1 → Continuous, but NOT Differentiable!</span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
