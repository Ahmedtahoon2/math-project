import React, { useState } from 'react';
import { Mafs, Coordinates, Line, Plot, useMovablePoint, Text } from 'mafs';

export default function SlopeLab() {
  const [relation, setRelation] = useState<'none' | 'parallel' | 'perp'>('parallel');
  const p1 = useMovablePoint([-2, -1], { color: '#8F1A1D' });
  const p2 = useMovablePoint([2, 2], { color: '#8F1A1D' });

  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const isVertical = Math.abs(dx) < 0.05;
  const m = isVertical ? null : dy / dx;
  const thetaDeg = isVertical ? 90 : (Math.atan(m!) * 180) / Math.PI;

  const refSlope = m === null ? null : relation === 'parallel' ? m : m === 0 ? null : -1 / m;

  return (
    <div className="p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2" dir="rtl">
        <div className="text-xs font-bold text-[var(--text-secondary)]">
          اسحب النقطتين الأحمرين لاستكشاف الميل وزاوية الميل والتوازي والتعامد
        </div>
        <div className="flex gap-1.5">
          {[
            { id: 'none', label: 'المستقيم فقط' },
            { id: 'parallel', label: 'مستقيم موازٍ (m₁ = m₂)' },
            { id: 'perp', label: 'مستقيم عمودي (m₁·m₂ = -1)' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setRelation(btn.id as typeof relation)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                relation === btn.id
                  ? 'bg-[#8F1A1D] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <figure dir="ltr" className="math-figure">
        <Mafs height={310} viewBox={{ x: [-5, 5], y: [-4, 4] }}>
          <Coordinates.Cartesian />
          <Line.ThroughPoints point1={p1.point} point2={p2.point} color="#8F1A1D" weight={2.5} />

          {/* Delta x and Delta y triangle */}
          <Line.Segment point1={p1.point} point2={[p2.x, p1.y]} style="dashed" color="#475569" />
          <Line.Segment point1={[p2.x, p1.y]} point2={p2.point} style="dashed" color="#475569" />
          <Text x={(p1.x + p2.x) / 2} y={p1.y - 0.35} size={13}>
            {`Δx = ${dx.toFixed(1)}`}
          </Text>
          <Text x={p2.x + 0.55} y={(p1.y + p2.y) / 2} size={13}>
            {`Δy = ${dy.toFixed(1)}`}
          </Text>

          {relation !== 'none' && refSlope !== null && (
            <Plot.OfX y={(x) => refSlope * x + 1} color="#1E3A8A" style="dashed" weight={2} />
          )}
          {relation === 'perp' && m === 0 && (
            <Line.ThroughPoints point1={[0, -4]} point2={[0, 4]} color="#1E3A8A" style="dashed" weight={2} />
          )}
          {relation === 'parallel' && isVertical && (
            <Line.ThroughPoints point1={[1, -4]} point2={[1, 4]} color="#1E3A8A" style="dashed" weight={2} />
          )}

          {p1.element}
          {p2.element}
        </Mafs>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-mono">
          <span>
            P₁({p1.x.toFixed(1)}, {p1.y.toFixed(1)}), P₂({p2.x.toFixed(1)}, {p2.y.toFixed(1)})
          </span>
          <span className="font-bold text-[#8F1A1D] dark:text-[#F06469]">
            {m === null ? 'm = Undefined (Vertical)' : `m = ${m.toFixed(2)} | θ = ${thetaDeg.toFixed(1)}°`}
          </span>
          {relation !== 'none' && (
            <span className="font-bold text-[#1E3A8A] dark:text-[#60A5FA]">
              {refSlope === null ? 'm₂ = Undefined' : `m₂ = ${refSlope.toFixed(2)}`}
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
