import type { FacultyProfile } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface AboutSectionProps {
  about: FacultyProfile['about'];
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="reveal-section py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="01"
          label="About"
          title="Academic Biography & Teaching Philosophy"
          description="An overview of scholarly training, pedagogical principles, and core disciplinary areas."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Biography & Teaching Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5 text-[15px] sm:text-base text-slate-700 leading-[1.8] max-w-[65ch]">
              {about.biography.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-royal-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Pull quote with top/bottom hairlines — no thick left accent border */}
            <blockquote className="py-8 border-y border-slate-200 max-w-[65ch]">
              <div className="text-xs font-medium tracking-wide text-royal-800 mb-3">
                Teaching Philosophy
              </div>
              <p className="font-serif italic text-xl sm:text-2xl text-slate-900 leading-relaxed">
                “{about.teachingPhilosophy}”
              </p>
            </blockquote>

            {/* Areas of Expertise */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-slate-900 mb-5">
                Areas of Expertise
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-slate-200 pt-5">
                {about.expertise.map((area, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-3 text-sm sm:text-[15px] text-slate-700 py-1.5 border-b border-slate-100"
                  >
                    <span className="font-mono text-xs text-royal-700 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Academic Background */}
          <div className="lg:col-span-5">
            <div className="bg-slate-50/80 border border-slate-200/90 rounded-xl p-6 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-slate-900 mb-2">
                Academic Background
              </h3>
              <p className="text-sm text-slate-500 mb-6">
                Replace placeholder entries with verified degrees and institutions.
              </p>

              <dl className="divide-y divide-slate-200">
                {about.education.map((edu) => (
                  <div key={edu.id} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-semibold text-slate-900 text-[15px]">
                        {edu.degree}
                      </dt>
                      <span className="font-mono text-xs text-royal-800 tabular-nums whitespace-nowrap shrink-0">
                        {edu.year}
                      </span>
                    </div>
                    <dd className="mt-1 text-sm font-medium text-royal-900">
                      {edu.field}
                    </dd>
                    <dd className="mt-1 text-sm text-slate-600">{edu.institution}</dd>
                    {edu.detail && (
                      <dd className="mt-2 text-xs text-slate-500 leading-relaxed">
                        {edu.detail}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
