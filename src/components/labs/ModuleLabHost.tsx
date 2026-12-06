import React from 'react';
import NumberLineLab from './NumberLineLab';
import SlopeLab from './SlopeLab';
import VltParityLab from './VltParityLab';
import InverseLab from './InverseLab';
import UnitCircleLab from './UnitCircleLab';
import ExpLogTransformLab from './ExpLogTransformLab';
import LimitExplorerLab from './LimitExplorerLab';
import ContinuityAsymptotesLab from './ContinuityAsymptotesLab';
import DerivativeTangentLab from './DerivativeTangentLab';

interface Props {
  labId: string;
  labTitleAr: string;
}

export default function ModuleLabHost({ labId, labTitleAr }: Props) {
  return (
    <section className="print-hide my-8 rounded-2xl border border-[var(--crimson-primary)]/30 bg-[var(--bg-surface)] shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#8F1A1D]"></span>
          <h2 className="text-sm font-extrabold text-[var(--crimson-text)] sm:text-base">
            {labTitleAr}
          </h2>
        </div>
        <span className="rounded-full bg-[var(--crimson-tint)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--crimson-text)]">
          مختبر تفاعلي
        </span>
      </div>

      {labId === 'number-line' && <NumberLineLab />}
      {labId === 'slope-lab' && <SlopeLab />}
      {labId === 'vlt-parity' && <VltParityLab />}
      {labId === 'inverse-lab' && <InverseLab />}
      {labId === 'unit-circle' && <UnitCircleLab />}
      {labId === 'exp-log-transform' && <ExpLogTransformLab />}
      {labId === 'limit-explorer' && <LimitExplorerLab />}
      {labId === 'continuity-asymptotes' && <ContinuityAsymptotesLab />}
      {labId === 'derivative-tangent' && <DerivativeTangentLab />}
    </section>
  );
}
