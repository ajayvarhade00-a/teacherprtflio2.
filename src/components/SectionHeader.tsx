import type { ReactNode } from 'react';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({ index, label, title, description, action }: SectionHeaderProps) {
  return (
    <div className="pb-8 mb-12 border-b border-slate-200 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-royal-800 mb-3">
          <span className="font-mono tabular-nums">{index}</span>
          <span className="text-slate-300" aria-hidden="true">/</span>
          <span>{label}</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[65ch]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
