import type { ReactNode } from 'react';
import { ColumnGuides, MatPrint, MeasureRule, PressureContours } from './clinic-art';

type Props = { children: ReactNode };
const positions = ['16%', '38%', '59%', '78%'] as const;

function PageHeading({ children, step, note }: Props & { step: 1 | 2 | 3 | 4; note?: ReactNode }) {
  return <header className="relative isolate overflow-hidden border-b border-line bg-surface paper-texture">
    <div aria-hidden="true" className="mat-grid-bg print-hide absolute inset-0 -z-20 [--fade-at:100%_0%]" />
    <PressureContours foot={step % 2 ? 'right' : 'left'}
      className="print-hide absolute -top-[30%] right-[-6%] -z-10 w-[min(62vw,34rem)] rotate-[24deg] md:-top-[55%]" />
    <div className="wrap relative pt-[clamp(3rem,8vw,6.6rem)] pb-12 md:pb-15">
      <ColumnGuides className="-z-10" />
      {children}
    </div>
    <div className="wrap relative">
      <div className="relative mr-[calc((100%_-_100vw)/2)]">
        <MeasureRule />
        <MatOnRule step={step} />
      </div>
      {note && <div className="pb-3 text-sm font-semibold tabular-nums text-accent-ink">{note}</div>}
    </div>
  </header>;
}

function MatOnRule({ step }: { step: 1 | 2 | 3 | 4 }) {
  return <span className="print-hide pointer-events-none absolute bottom-5 -translate-x-1/2 rotate-[26deg]"
    style={{ left: positions[step - 1] }}>
    <MatPrint size={41} foot={step % 2 ? 'left' : 'right'} />
  </span>;
}

function Title({ children }: Props) {
  return <h1 className="max-w-[19ch] text-[clamp(2.75rem,7.4vw,6.25rem)] leading-[1.08]">{children}</h1>;
}

function Lead({ children }: Props) {
  return <p className="mt-5 max-w-[53ch] text-lg leading-snug text-muted md:text-xl">{children}</p>;
}

export const PageHead = Object.assign(PageHeading, { Title, Lead });
