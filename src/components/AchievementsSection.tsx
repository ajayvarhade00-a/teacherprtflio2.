import { useMemo, useState } from 'react';
import type { AchievementCategory, AchievementItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

const CATEGORIES: Array<'All' | AchievementCategory> = [
  'All',
  'Award',
  'Recognition',
  'Certification',
  'Academic Service',
];

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  const [selected, setSelected] = useState<'All' | AchievementCategory>('All');

  const items = useMemo(
    () =>
      selected === 'All'
        ? achievements
        : achievements.filter((item) => item.category === selected),
    [achievements, selected]
  );

  return (
    <section id="achievements" className="reveal-section py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="05"
          label="Achievements"
          title="Awards, Recognitions & Academic Service"
          description="Honors, fellowships, certifications, and institutional contributions. All items are placeholders ready to be customized."
          action={
            <div
              role="tablist"
              aria-label="Filter achievements by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              {CATEGORIES.map((category) => {
                const isActive = selected === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelected(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-700 ${
                      isActive
                        ? 'bg-white text-royal-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          }
        />

        {items.length === 0 ? (
          <div className="py-12 text-center border border-slate-200 rounded-xl bg-slate-50/50">
            <p className="text-sm text-slate-600">No entries recorded under “{selected}” yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {items.map((item) => (
              <article
                key={item.id}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-slate-50/60 transition-colors px-2 -mx-2 rounded-lg"
              >
                <div className="md:col-span-2 flex items-center gap-3 md:block">
                  <div className="font-mono text-sm font-medium text-royal-900 tabular-nums">
                    {item.year}
                  </div>
                  <div className="text-xs text-slate-500 md:mt-1">{item.category}</div>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-royal-800">{item.organization}</p>
                </div>

                <div className="md:col-span-6">
                  <p className="text-[15px] text-slate-600 leading-relaxed max-w-[60ch]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
