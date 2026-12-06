import React, { useState } from 'react';
import { Mafs, Coordinates, Plot, Line, Point } from 'mafs';

type DiscKind = 'removable' | 'jump' | 'asymptote';

export default function ContinuityAsymptotesLab() {
  const [kind, setKind] = useState<DiscKind>('asymptote');

  return (
    <div className="p-4">
      <div className="mb-3 flex flex-wrap gap-1.5" dir="rtl">
        {[
          { id: 'asymptote', label: 'دالة نسبية وخطوط التقارب (2x + 1)/(x - 1)' },
          { id: 'removable', label: 'انفصال قابل للإزالة (ثقب)' },
          { id: 'jump', label: 'انفصال قفزي (Jump)' },
        ].map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setKind(b.id as DiscKind)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
              kind === b.id
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <figure dir="ltr" className="math-figure">
        <Mafs height={310} viewBox={{ x: [-5, 6], y: [-5, 7] }}>
          <Coordinates.Cartesian />

          {kind === 'asymptote' && (
            <>
              <Plot.OfX y={(x) => (Math.abs(x - 1) < 0.04 ? NaN : (2 * x + 1) / (x - 1))} color="#1E3A8A" weight={2.5} />
              {/* V.A. x = 1 */}
              <Line.ThroughPoints point1={[1, -6]} point2={[1, 8]} color="#8F1A1D" style="dashed" weight={2} />
              {/* H.A. y = 2 */}
              <Line.ThroughPoints point1={[-6, 2]} point2={[7, 2]} color="#047857" style="dashed" weight={2} />
            </>
          )}

          {kind === 'removable' && (
            <>
              {/* removable hole: do NOT draw the curve through (2,2); white fill + BLACK edge */}
              <Plot.OfX y={(x) => (Math.abs(x - 2) < 0.0001 ? NaN : 0.5 * x + 1)} color="#1E3A8A" weight={2.5} />
              <Point x={2} y={2} color="#FFFFFF" svgCircleProps={{ stroke: '#000000', strokeWidth: 2, fill: '#FFFFFF' }} />
              <Point x={2} y={4} color="#8F1A1D" />
            </>
          )}

          {kind === 'jump' && (
            <>
              <Plot.OfX y={(x) => (x < 1 ? 0.5 * x + 0.5 : NaN)} color="#1E3A8A" weight={2.5} />
              <Plot.OfX y={(x) => (x >= 1 ? 0.5 * x + 2.5 : NaN)} color="#1E3A8A" weight={2.5} />
              <Point x={1} y={1} color="#FFFFFF" svgCircleProps={{ stroke: '#000000', strokeWidth: 2, fill: '#FFFFFF' }} />
              <Point x={1} y={3} color="#8F1A1D" />
            </>
          )}
        </Mafs>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-mono">
          {kind === 'asymptote' && 'Vertical Asymptote: x = 1 (Crimson) | Horizontal Asymptote: y = 2 (Emerald)'}
          {kind === 'removable' && 'Removable Discontinuity at x = 2: lim = 2, f(2) = 4'}
          {kind === 'jump' && 'Jump Discontinuity at x = 1: L.H.L = 1 ≠ R.H.L = 3'}
        </figcaption>
      </figure>
    </div>
  );
}
