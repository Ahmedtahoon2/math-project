import React, { useState } from 'react';
import { Mafs, Coordinates, Plot, Circle, Line, Point, useMovablePoint } from 'mafs';

export default function VltParityLab() {
  const [mode, setMode] = useState<'vlt-func' | 'vlt-circle' | 'even' | 'odd'>('vlt-func');
  const vline = useMovablePoint([1.2, 0], {
    constrain: ([x]) => [Math.max(-3.5, Math.min(3.5, x)), 0],
    color: '#8F1A1D',
  });

  const cx = vline.x;
  const circleValid = Math.abs(cx) <= 2.5;
  const circleY = circleValid ? Math.sqrt(Math.max(0, 6.25 - cx * cx)) : 0;

  return (
    <div className="p-4">
      <div className="mb-3 flex flex-wrap gap-1.5" dir="rtl">
        {[
          { id: 'vlt-func', label: 'VLT: دالة y = x² - 1 (تقاطع واحد)' },
          { id: 'vlt-circle', label: 'VLT: دائرة x² + y² = 6.25 (ليست دالة)' },
          { id: 'even', label: 'دالة زوجية (تماثل حول y)' },
          { id: 'odd', label: 'دالة فردية (تماثل حول الأصل)' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setMode(btn.id as typeof mode)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
              mode === btn.id
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <figure dir="ltr" className="math-figure">
        <Mafs height={300} viewBox={{ x: [-4, 4], y: [-3.5, 3.5] }}>
          <Coordinates.Cartesian />

          {mode === 'vlt-func' && (
            <>
              <Plot.OfX y={(x) => x * x - 1} color="#1E3A8A" weight={2.5} />
              <Line.ThroughPoints point1={[cx, -4]} point2={[cx, 4]} color="#8F1A1D" style="dashed" />
              <Point x={cx} y={cx * cx - 1} color="#047857" />
            </>
          )}

          {mode === 'vlt-circle' && (
            <>
              <Circle center={[0, 0]} radius={2.5} color="#1E3A8A" fillOpacity={0.04} />
              <Line.ThroughPoints point1={[cx, -4]} point2={[cx, 4]} color="#8F1A1D" style="dashed" />
              {circleValid && (
                <>
                  <Point x={cx} y={circleY} color="#8F1A1D" />
                  <Point x={cx} y={-circleY} color="#8F1A1D" />
                </>
              )}
            </>
          )}

          {mode === 'even' && (
            <>
              <Plot.OfX y={(x) => 0.4 * x * x - 1} color="#1E3A8A" weight={2.5} />
              <Point x={cx} y={0.4 * cx * cx - 1} color="#8F1A1D" />
              <Point x={-cx} y={0.4 * cx * cx - 1} color="#047857" />
              <Line.Segment
                point1={[-cx, 0.4 * cx * cx - 1]}
                point2={[cx, 0.4 * cx * cx - 1]}
                style="dashed"
                color="#475569"
              />
            </>
          )}

          {mode === 'odd' && (
            <>
              <Plot.OfX y={(x) => 0.22 * x * x * x} color="#1E3A8A" weight={2.5} />
              <Point x={cx} y={0.22 * cx * cx * cx} color="#8F1A1D" />
              <Point x={-cx} y={-0.22 * cx * cx * cx} color="#047857" />
              <Line.Segment
                point1={[-cx, -0.22 * cx * cx * cx]}
                point2={[cx, 0.22 * cx * cx * cx]}
                style="dashed"
                color="#475569"
              />
            </>
          )}

          {vline.element}
        </Mafs>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-mono">
          <span>x = {cx.toFixed(2)}</span>
          <span className="font-bold text-[#8F1A1D] dark:text-[#F06469]">
            {mode === 'vlt-func' && '1 intersection → Valid Function'}
            {mode === 'vlt-circle' && (circleValid ? '2 intersections → NOT a Function!' : '0 intersections outside [-2.5, 2.5]')}
            {mode === 'even' && `f(${cx.toFixed(1)}) = f(${(-cx).toFixed(1)}) = ${(0.4 * cx * cx - 1).toFixed(2)}`}
            {mode === 'odd' && `f(${(-cx).toFixed(1)}) = -f(${cx.toFixed(1)})`}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
