import type { ReactNode } from 'react';
import { ColumnGuides, MeasureRule } from './clinic-art';

type Props = { children: ReactNode };

export function ChecklistSection({ children }: Props) {
  return <section className="wrap section-space relative isolate">
    <ColumnGuides className="-z-10" />
    {children}
  </section>;
}

export function AssessmentTimeline({ children }: Props) {
  return <div className="mt-6">
    <MeasureRule className="hidden md:block" minutes={{ end: 45, marks: [0, 10, 25, 40, 45] }} />
    <ol className="assessment-timeline grid gap-0 border-y border-line md:grid-cols-[2fr_3fr_3fr_1fr]">
      {children}
    </ol>
  </div>;
}

export function TimelineStep({ time, children }: Props & { time: ReactNode }) {
  return <li className="grid grid-cols-[4.65rem_1fr] gap-3 border-b border-line px-2 py-4 last:border-b-0 md:block md:border-r md:border-b-0 md:px-3 md:last:border-r-0 lg:px-5">
    <span className="mr-1 text-sm font-semibold whitespace-nowrap tabular-nums text-accent-ink">{time}</span>
    <h3 className="text-base leading-snug md:mt-2 md:text-[1.05rem]">{children}</h3>
  </li>;
}
