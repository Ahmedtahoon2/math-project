import React, { useState } from 'react';

type PresetKey = 'lt' | 'gt' | 'rational' | 'quad';

const PRESETS: Record<
  PresetKey,
  {
    label: string;
    formula: string;
    signs: { from: number; to: number; sign: '+' | '-'; active: boolean }[];
    points: { x: number; closed: boolean; label: string }[];
    intervalNotation: string;
  }
> = {
  lt: {
    label: '|x| < a (تقاطع)',
    formula: '|x| < 3  ⟺  -3 < x < 3',
    signs: [{ from: -3, to: 3, sign: '-', active: true }],
    points: [
      { x: -3, closed: false, label: '-3' },
      { x: 3, closed: false, label: '3' },
    ],
    intervalNotation: '(-3, 3)',
  },
  gt: {
    label: '|x| ≥ a (اتحاد)',
    formula: '|x| ≥ 2  ⟺  x ≤ -2  or  x ≥ 2',
    signs: [
      { from: -6, to: -2, sign: '+', active: true },
      { from: 2, to: 6, sign: '+', active: true },
    ],
    points: [
      { x: -2, closed: true, label: '-2' },
      { x: 2, closed: true, label: '2' },
    ],
    intervalNotation: '(-∞, -2] ∪ [2, ∞)',
  },
  rational: {
    label: '(x - 1)/(x + 2) ≥ 0',
    formula: '(x - 1)/(x + 2) ≥ 0  (Denominator ≠ 0)',
    signs: [
      { from: -6, to: -2, sign: '+', active: true },
      { from: -2, to: 1, sign: '-', active: false },
      { from: 1, to: 6, sign: '+', active: true },
    ],
    points: [
      { x: -2, closed: false, label: '-2 (مقام)' },
      { x: 1, closed: true, label: '1 (بسط)' },
    ],
    intervalNotation: '(-∞, -2) ∪ [1, ∞)',
  },
  quad: {
    label: 'x² - 4 < 0',
    formula: '(x - 2)(x + 2) < 0',
    signs: [
      { from: -6, to: -2, sign: '+', active: false },
      { from: -2, to: 2, sign: '-', active: true },
      { from: 2, to: 6, sign: '+', active: false },
    ],
    points: [
      { x: -2, closed: false, label: '-2' },
      { x: 2, closed: false, label: '2' },
    ],
    intervalNotation: '(-2, 2)',
  },
};

export default function NumberLineLab() {
  const [preset, setPreset] = useState<PresetKey>('rational');
  const [customA, setCustomA] = useState(3);

  const isCustomAbs = preset === 'lt' || preset === 'gt';
  const data = PRESETS[preset];

  const activePoints = isCustomAbs
    ? [
        { x: -customA, closed: preset === 'gt', label: String(-customA) },
        { x: customA, closed: preset === 'gt', label: String(customA) },
      ]
    : data.points;

  const activeSigns =
    preset === 'lt'
      ? [{ from: -customA, to: customA, sign: '-' as const, active: true }]
      : preset === 'gt'
      ? [
          { from: -6, to: -customA, sign: '+' as const, active: true },
          { from: customA, to: 6, sign: '+' as const, active: true },
        ]
      : data.signs;

  const activeFormula =
    preset === 'lt'
      ? `|x| < ${customA}  ⟺  -${customA} < x < ${customA}`
      : preset === 'gt'
      ? `|x| ≥ ${customA}  ⟺  x ≤ -${customA}  or  x ≥ ${customA}`
      : data.formula;

  const activeInterval =
    preset === 'lt'
      ? `(-${customA}, ${customA})`
      : preset === 'gt'
      ? `(-∞, -${customA}] ∪ [${customA}, ∞)`
      : data.intervalNotation;

  const toX = (val: number) => 300 + val * 42;

  return (
    <div className="p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2" dir="rtl">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                preset === key
                  ? 'bg-[#8F1A1D] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
              }`}
            >
              <bdi dir="ltr">{PRESETS[key].label}</bdi>
            </button>
          ))}
        </div>
        {isCustomAbs && (
          <label className="flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)]">
            <span>قيمة <bdi dir="ltr">a = {customA}</bdi></span>
            <input
              type="range"
              min={1}
              max={5}
              step={0.5}
              value={customA}
              onChange={(e) => setCustomA(Number(e.target.value))}
              className="accent-[#8F1A1D]"
            />
          </label>
        )}
      </div>

      <figure dir="ltr" className="math-figure p-3">
        <svg viewBox="0 0 600 175" className="w-full h-auto" role="img" aria-label="Number Line and Sign Chart">
          {/* Main axis */}
          <line x1="28" y1="88" x2="572" y2="88" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
          <polygon points="576,88 566,83 566,93" fill="currentColor" fillOpacity="0.45" />
          <polygon points="24,88 34,83 34,93" fill="currentColor" fillOpacity="0.45" />

          {/* Tick marks -5..5 */}
          {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((n) => (
            <g key={n}>
              <line x1={toX(n)} y1="82" x2={toX(n)} y2="94" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
              <text
                x={toX(n)}
                y="112"
                textAnchor="middle"
                fontSize="11"
                fill="currentColor"
                fillOpacity="0.7"
              >
                {n}
              </text>
            </g>
          ))}

          {/* Shaded solution intervals & sign badges */}
          {activeSigns.map((seg, idx) => {
            const x1 = Math.max(36, toX(seg.from));
            const x2 = Math.min(564, toX(seg.to));
            const mid = (x1 + x2) / 2;
            return (
              <g key={idx}>
                {seg.active && (
                  <line
                    x1={x1}
                    y1="88"
                    x2={x2}
                    y2="88"
                    stroke="#8F1A1D"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                )}
                <rect
                  x={mid - 14}
                  y="34"
                  width="28"
                  height="22"
                  rx="6"
                  fill={seg.sign === '+' ? '#ECFDF5' : '#FDF2F2'}
                  stroke={seg.sign === '+' ? '#047857' : '#8F1A1D'}
                  strokeWidth="1.5"
                />
                <text
                  x={mid}
                  y="49"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill={seg.sign === '+' ? '#047857' : '#8F1A1D'}
                >
                  {seg.sign}
                </text>
              </g>
            );
          })}

          {/* Critical points (open vs closed) */}
          {activePoints.map((pt, idx) => (
            <g key={idx}>
              <line
                x1={toX(pt.x)}
                y1="56"
                x2={toX(pt.x)}
                y2="88"
                stroke="#8F1A1D"
                strokeDasharray="3 3"
                strokeWidth="1.2"
              />
              <circle
                cx={toX(pt.x)}
                cy="88"
                r="6.5"
                fill={pt.closed ? '#8F1A1D' : '#FFFFFF'}
                stroke="#8F1A1D"
                strokeWidth="2.8"
              />
              <text x={toX(pt.x)} y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="#8F1A1D">
                {pt.label}
              </text>
            </g>
          ))}
        </svg>

        <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2 text-xs font-mono">
          <span className="font-bold text-[var(--text-primary)]">{activeFormula}</span>
          <span className="rounded bg-[#8F1A1D]/10 px-2 py-0.5 font-bold text-[#8F1A1D] dark:text-[#F06469]">
            Solution: {activeInterval}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
