import React, { useState } from 'react';
import { Mafs, Coordinates, Circle, Line, Point, Plot, useMovablePoint } from 'mafs';

export default function UnitCircleLab() {
  const [tab, setTab] = useState<'unit' | 'inverse'>('unit');
  const [invFn, setInvFn] = useState<'asin' | 'acos' | 'atan'>('asin');

  const anglePt = useMovablePoint([Math.cos(Math.PI / 4), Math.sin(Math.PI / 4)], {
    constrain: ([x, y]) => {
      const len = Math.hypot(x, y) || 1;
      return [x / len, y / len];
    },
    color: '#8F1A1D',
  });

  const theta = Math.atan2(anglePt.y, anglePt.x);
  const thetaPos = theta < 0 ? theta + 2 * Math.PI : theta;
  const deg = (thetaPos * 180) / Math.PI;
  const quadrant =
    deg < 90 ? 'Q1 (All +)' : deg < 180 ? 'Q2 (Sin +)' : deg < 270 ? 'Q3 (Tan +)' : 'Q4 (Cos +)';

  return (
    <div className="p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2" dir="rtl">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab('unit')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              tab === 'unit'
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
            }`}
          >
            دائرة الوحدة والموجة (sin / cos)
          </button>
          <button
            type="button"
            onClick={() => setTab('inverse')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              tab === 'inverse'
                ? 'bg-[#8F1A1D] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
            }`}
          >
            الفروع الأساسية للدوال العكسية
          </button>
        </div>

        {tab === 'inverse' && (
          <div className="flex gap-1.5">
            {[
              { id: 'asin', label: 'sin⁻¹ x' },
              { id: 'acos', label: 'cos⁻¹ x' },
              { id: 'atan', label: 'tan⁻¹ x' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setInvFn(b.id as typeof invFn)}
                className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                  invFn === b.id
                    ? 'bg-[#1E3A8A] text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                }`}
              >
                <bdi dir="ltr">{b.label}</bdi>
              </button>
            ))}
          </div>
        )}
      </div>

      <figure dir="ltr" className="math-figure">
        {tab === 'unit' ? (
          <>
            <div className="grid sm:grid-cols-2 gap-1">
              <Mafs height={270} viewBox={{ x: [-1.5, 1.5], y: [-1.5, 1.5] }}>
                <Coordinates.Cartesian />
                <Circle center={[0, 0]} radius={1} color="#1E3A8A" fillOpacity={0.04} />
                <Line.Segment point1={[0, 0]} point2={anglePt.point} color="#8F1A1D" weight={2.5} />
                <Line.Segment point1={[anglePt.x, 0]} point2={anglePt.point} color="#047857" style="dashed" />
                <Line.Segment point1={[0, 0]} point2={[anglePt.x, 0]} color="#1E3A8A" weight={2} />
                {anglePt.element}
              </Mafs>

              <Mafs height={270} viewBox={{ x: [-0.2, 6.5], y: [-1.5, 1.5] }}>
                <Coordinates.Cartesian />
                <Plot.OfX y={(x) => Math.sin(x)} color="#047857" weight={2.2} />
                <Plot.OfX y={(x) => Math.cos(x)} color="#1E3A8A" style="dashed" weight={1.8} />
                <Point x={thetaPos} y={anglePt.y} color="#047857" />
                <Point x={thetaPos} y={anglePt.x} color="#1E3A8A" />
              </Mafs>
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-mono">
              <span>
                θ = {deg.toFixed(1)}° ({thetaPos.toFixed(2)} rad) | {quadrant}
              </span>
              <span className="font-bold text-[#8F1A1D] dark:text-[#F06469]">
                cos θ = {anglePt.x.toFixed(2)} | sin θ = {anglePt.y.toFixed(2)}
              </span>
            </figcaption>
          </>
        ) : (
          <>
            <Mafs height={290} viewBox={{ x: [-3.5, 3.5], y: [-2.2, 3.6] }}>
              <Coordinates.Cartesian />
              {invFn === 'asin' && (
                <Plot.OfX y={(x) => (x >= -1 && x <= 1 ? Math.asin(x) : NaN)} color="#8F1A1D" weight={3} />
              )}
              {invFn === 'acos' && (
                <Plot.OfX y={(x) => (x >= -1 && x <= 1 ? Math.acos(x) : NaN)} color="#8F1A1D" weight={3} />
              )}
              {invFn === 'atan' && (
                <>
                  <Plot.OfX y={(x) => Math.atan(x)} color="#8F1A1D" weight={3} />
                  <Line.ThroughPoints point1={[-4, Math.PI / 2]} point2={[4, Math.PI / 2]} style="dashed" color="#475569" />
                  <Line.ThroughPoints point1={[-4, -Math.PI / 2]} point2={[4, -Math.PI / 2]} style="dashed" color="#475569" />
                </>
              )}
            </Mafs>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2 text-xs font-mono">
              <span>
                {invFn === 'asin' && 'sin⁻¹(x): Domain [-1, 1], Range [-π/2, π/2]'}
                {invFn === 'acos' && 'cos⁻¹(x): Domain [-1, 1], Range [0, π]'}
                {invFn === 'atan' && 'tan⁻¹(x): Domain (-∞, ∞), Range (-π/2, π/2)'}
              </span>
            </figcaption>
          </>
        )}
      </figure>
    </div>
  );
}
