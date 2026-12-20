import type { ExperienceItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="reveal-section py-20 lg:py-28 bg-slate-50/70 border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="02"
          label="Experience"
          title="Academic Appointments & Teaching Timeline"
          description="Chronological record of current and previous faculty positions, institutional affiliations, and academic leadership."
        />

        <div className="relative max-w-4xl">
          {/* Vertical hairline track */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[167px] top-2 bottom-2 w-px bg-slate-300"
          />

          <div className="space-y-12">
            {experience.map((item) => (
              <article
                key={item.id}
                className="relative grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-4 sm:gap-12 items-start pl-8 sm:pl-0"
              >
                {/* Period column */}
                <div className="sm:text-right pt-0.5">
                  <span className="font-mono text-xs sm:text-[13px] font-medium text-royal-900 tabular-nums">
                    {item.period}
                  </span>
                  {item.isCurrent && (
                    <div className="mt-1 text-xs text-slate-500">Current Appointment</div>
                  )}
                </div>

                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 sm:left-[160px] top-1.5 w-[15px] h-[15px] rounded-full border-2 transition-colors ${
                    item.isCurrent
                      ? 'bg-royal-800 border-royal-100 ring-4 ring-royal-100/70'
                      : 'bg-white border-royal-700'
                  }`}
                />

                {/* Content card */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 hover:border-royal-200 hover:shadow-[0_12px_30px_-18px_rgba(30,58,138,0.16)] transition-all duration-200">
                  <h3 className="font-serif text-xl font-semibold text-slate-900 leading-snug">
                    {item.role}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
                    <span className="font-medium text-royal-900">{item.institution}</span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span>{item.department}</span>
                  </div>

                  <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                      {item.highlights.map((highlight, hIdx) => (
                        <li
                          key={hIdx}
                          className="text-sm text-slate-700 flex items-baseline gap-2.5"
                        >
                          <span className="font-mono text-xs text-royal-700 shrink-0">—</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
