import React, { useMemo, useState } from 'react';
import { Mafs, Coordinates, Plot, Point, Line, useMovablePoint } from 'mafs';
import { compile, derivative } from 'mathjs';

const PRESETS = [
  { label: 'x^2 - 4', expr: 'x^2 - 4', a: 2 },
  { label: 'sin(x)/x', expr: 'sin(x) / x', a: 0 },
  { label: '(x^2 - 1)/(x - 1)', expr: '(x^2 - 1) / (x - 1)', a: 1 },
  { label: 'e^x', expr: 'exp(x)', a: 0 },
  { label: 'ln(x)', expr: 'log(x)', a: 1 },
  { label: '|x|', expr: 'abs(x)', a: 0 },
];

export default function FunctionSandbox() {
  const [exprInput, setExprInput] = useState('x^2 - 2*x');
  const [showDerivative, setShowDerivative] = useState(true);
  const [limitA, setLimitA] = useState(1);

  const pt = useMovablePoint([1, 0], {
    constrain: ([x]) => [Math.max(-6, Math.min(6, x)), 0],
    color: '#8F1A1D',
  });

  const { fn, derivFn, derivExprText, parseError } = useMemo(() => {
    try {
      const normalized = exprInput.replace(/\bln\(/g, 'log(');
      const compiled = compile(normalized);
      const evalFn = (x: number): number => {
        try {
          const val = compiled.evaluate({ x });
          return typeof val === 'number' && Number.isFinite(val) ? val : NaN;
        } catch {
          return NaN;
        }
      };
      // Verify at x = 1.23
      evalFn(1.23);

      let derivEval: (x: number) => number;
      let dText = 'Numerical central difference';
      try {
        const dNode = derivative(normalized, 'x');
        dText = dNode.toString();
        const dComp = dNode.compile();
        derivEval = (x: number) => {
          try {
            const v = dComp.evaluate({ x });
            return typeof v === 'number' && Number.isFinite(v) ? v : NaN;
          } catch {
            return NaN;
          }
        };
      } catch {
        const h = 1e-4;
        derivEval = (x: number) => (evalFn(x + h) - evalFn(x - h)) / (2 * h);
      }

      return { fn: evalFn, derivFn: derivEval, derivExprText: dText, parseError: '' };
    } catch (e) {
      return {
        fn: () => NaN,
        derivFn: () => NaN,
        derivExprText: '',
        parseError: e instanceof Error ? e.message : 'صيغة غير صالحة',
      };
    }
  }, [exprInput]);

  const x0 = pt.x;
  const y0 = fn(x0);
  const mTan = derivFn(x0);
  const mNorm = Number.isFinite(mTan) && Math.abs(mTan) > 1e-4 ? -1 / mTan : null;

  const deltas = [0.1, 0.01, 0.001, 0.0001];

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs font-extrabold text-[var(--text-primary)] mb-1.5">
              اكتب الدالة <bdi dir="ltr" className="en-term">f(x)</bdi> (باستخدام mathjs)
            </label>
            <input
              dir="ltr"
              type="text"
              value={exprInput}
              onChange={(e) => setExprInput(e.target.value)}
              placeholder="e.g. x^3 - 3*x"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 font-mono text-sm text-[var(--text-primary)] focus:border-[#8F1A1D] focus:outline-none"
            />
            {parseError && <p className="mt-1 text-xs font-bold text-red-600">{parseError}</p>}
          </div>

          <div className="flex flex-col justify-between gap-2">
            <div className="text-xs font-extrabold text-[var(--text-primary)]">أمثلة جاهزة من المنهج:</div>
            <div className="flex flex-wrap gap-1.5" dir="ltr">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setExprInput(p.expr);
                    setLimitA(p.a);
                  }}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-mono font-bold hover:border-[#8F1A1D] hover:text-[#8F1A1D]"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
            <input
              type="checkbox"
              checked={showDerivative}
              onChange={(e) => setShowDerivative(e.target.checked)}
              className="accent-[#8F1A1D]"
            />
            <span>إظهار منحنى المشتقة <bdi dir="ltr">f'(x)</bdi></span>
            {showDerivative && derivExprText && (
              <span dir="ltr" className="rounded bg-[#1E3A8A]/10 px-2 py-0.5 font-mono text-[11px] text-[#1E3A8A] dark:text-[#60A5FA]">
                f'(x) = {derivExprText}
              </span>
            )}
          </label>

          <label className="flex items-center gap-2 text-xs font-bold">
            <span>نقطة فحص النهاية <bdi dir="ltr">a =</bdi></span>
            <input
              dir="ltr"
              type="number"
              step="0.5"
              value={limitA}
              onChange={(e) => setLimitA(Number(e.target.value) || 0)}
              className="w-20 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2 py-1 text-center font-mono text-xs"
            />
          </label>
        </div>
      </div>

      {/* Mafs Canvas */}
      <figure dir="ltr" className="math-figure">
        <Mafs height={380} viewBox={{ x: [-6, 6], y: [-5, 5] }}>
          <Coordinates.Cartesian />
          <Plot.OfX y={fn} color="#8F1A1D" weight={2.8} />
          {showDerivative && <Plot.OfX y={derivFn} color="#1E3A8A" style="dashed" weight={2} />}

          {/* Tangent & Normal at x0 */}
          {Number.isFinite(y0) && Number.isFinite(mTan) && (
            <>
              <Plot.OfX y={(x) => mTan * (x - x0) + y0} color="#047857" weight={1.8} />
              {mNorm !== null && (
                <Plot.OfX y={(x) => mNorm * (x - x0) + y0} color="#B45309" style="dashed" weight={1.5} />
              )}
              <Point x={x0} y={y0} color="#8F1A1D" />
            </>
          )}
          <Line.ThroughPoints point1={[limitA, -6]} point2={[limitA, 6]} color="#6B7280" style="dashed" />
          {pt.element}
        </Mafs>

        <figcaption className="grid gap-2 border-t border-[var(--border-subtle)] px-4 py-3 text-xs font-mono sm:grid-cols-3">
          <div>
            <strong>Point:</strong> ({x0.toFixed(2)}, {Number.isFinite(y0) ? y0.toFixed(3) : 'Undef'})
          </div>
          <div className="text-[#047857] dark:text-[#34D399]">
            <strong>Tangent:</strong>{' '}
            {Number.isFinite(y0) && Number.isFinite(mTan)
              ? `y = ${mTan.toFixed(2)}(x - ${x0.toFixed(2)}) + ${y0.toFixed(2)}`
              : 'Undefined'}
          </div>
          <div className="text-[#B45309] dark:text-[#FBBF24]">
            <strong>Normal:</strong>{' '}
            {Number.isFinite(y0) && mNorm !== null
              ? `y = ${mNorm.toFixed(2)}(x - ${x0.toFixed(2)}) + ${y0.toFixed(2)}`
              : 'Vertical / Undefined'}
          </div>
        </figcaption>
      </figure>

      {/* Numerical Limit Explorer Table */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <h3 className="mb-3 text-sm font-extrabold text-[var(--crimson-text)]">
          جدول استكشاف النهاية عددياً عند <bdi dir="ltr">x → {limitA}</bdi>
        </h3>
        <div className="grid gap-4 sm:grid-cols-2" dir="ltr">
          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <div className="bg-[#8F1A1D] px-3 py-1.5 text-xs font-bold text-white">
              Left-Hand Limit (x → {limitA}⁻)
            </div>
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-left">
                  <th className="px-3 py-1.5">x</th>
                  <th className="px-3 py-1.5">f(x)</th>
                </tr>
              </thead>
              <tbody>
                {deltas.map((d) => {
                  const xv = limitA - d;
                  const yv = fn(xv);
                  return (
                    <tr key={d} className="border-b border-[var(--border-subtle)] last:border-0">
                      <td className="px-3 py-1.5">{xv.toFixed(4)}</td>
                      <td className="px-3 py-1.5 font-bold">
                        {Number.isFinite(yv) ? yv.toFixed(5) : 'Undefined'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <div className="bg-[#1E3A8A] px-3 py-1.5 text-xs font-bold text-white">
              Right-Hand Limit (x → {limitA}⁺)
            </div>
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-left">
                  <th className="px-3 py-1.5">x</th>
                  <th className="px-3 py-1.5">f(x)</th>
                </tr>
              </thead>
              <tbody>
                {deltas.map((d) => {
                  const xv = limitA + d;
                  const yv = fn(xv);
                  return (
                    <tr key={d} className="border-b border-[var(--border-subtle)] last:border-0">
                      <td className="px-3 py-1.5">{xv.toFixed(4)}</td>
                      <td className="px-3 py-1.5 font-bold">
                        {Number.isFinite(yv) ? yv.toFixed(5) : 'Undefined'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
