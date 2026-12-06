import React, { useState } from 'react';
import { Mafs, Coordinates, Plot, Line, Point, useMovablePoint } from 'mafs';

type FnKey = 'cubic' | 'sqrt' | 'exp' | 'quad';

export default function InverseLab() {
  const [fn, setFn] = useState<FnKey>('cubic');
  const hLine = useMovablePoint([0, 1.5], {
    constrain: ([, y]) => [0, Math.max(-3.5, Math.min(3.5, y))],
    color: '#8F1A1D',
  });
  const y0 = hLine.y;

  return (
    <div className="p-4">
      <div className="mb-3 flex flex-wrap gap-1.5" dir="rtl">
        {[
          { id: 'cubic', label: 'f(x) = x³  ↔  f⁻¹(x) = ∛x' },
          { id: 'sqrt', label: 'f(x) = √x  ↔  f⁻¹(x) = x² (x ≥ 0)' },
          { id: 'exp', label: 'f(x) = eˣ  ↔  f⁻¹(x) = ln(x)' },
          { id: 'quad', label: 'f(x) = x² (تفشل HLT)' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setFn(btn.id as FnKey)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
              fn === btn.id
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
            }`}
          >
            <bdi dir="ltr">{btn.label}</bdi>
          </button>
        ))}
      </div>

      <figure dir="ltr" className="math-figure">
        <Mafs height={310} viewBox={{ x: [-4, 4], y: [-3.5, 3.5] }}>
          <Coordinates.Cartesian />
          {/* Mirror diagonal y = x */}
          <Plot.OfX y={(x) => x} color="#6B7280" style="dashed" weight={1.5} />

          {/* Horizontal Line Test */}
          <Line.ThroughPoints point1={[-4, y0]} point2={[4, y0]} color="#8F1A1D" style="dashed" />

          {fn === 'cubic' && (
            <>
              <Plot.OfX y={(x) => 0.35 * x * x * x} color="#1E3A8A" weight={2.5} />
              <Plot.OfX y={(x) => Math.cbrt(x / 0.35)} color="#047857" weight={2.5} />
            </>
          )}

          {fn === 'sqrt' && (
            <>
              <Plot.OfX y={(x) => (x >= 0 ? Math.sqrt(x) : NaN)} color="#1E3A8A" weight={2.5} />
              <Plot.OfX y={(x) => (x >= 0 ? x * x : NaN)} color="#047857" weight={2.5} />
            </>
          )}

          {fn === 'exp' && (
            <>
              <Plot.OfX y={(x) => Math.exp(x)} color="#1E3A8A" weight={2.5} />
              <Plot.OfX y={(x) => (x > 0.01 ? Math.log(x) : NaN)} color="#047857" weight={2.5} />
            </>
          )}

          {fn === 'quad' && (
            <>
              <Plot.OfX y={(x) => x * x} color="#1E3A8A" weight={2.5} />
              {y0 > 0 && (
                <>
                  <Point x={Math.sqrt(y0)} y={y0} color="#8F1A1D" />
                  <Point x={-Math.sqrt(y0)} y={y0} color="#8F1A1D" />
                </>
              )}
            </>
          )}

          {hLine.element}
        </Mafs>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-mono">
          <span>Horizontal line y = {y0.toFixed(2)} | Mirror: y = x (dashed)</span>
          <span className="font-bold text-[#8F1A1D] dark:text-[#F06469]">
            {fn === 'quad'
              ? y0 > 0
                ? 'HLT fails: 2 hits → NOT 1-to-1 on ℝ'
                : 'Drag y > 0 to see HLT fail'
              : 'Blue: f(x)  |  Green: f⁻¹(x)'}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
