import type { FacultyProfile } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ResearchSectionProps {
  research: FacultyProfile['research'];
}

export function ResearchSection({ research }: ResearchSectionProps) {
  return (
    <section id="research" className="reveal-section py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="03"
          label="Research"
          title="Research Agenda, Projects & Contributions"
          description={research.overview}
        />

        {/* Research Interests: clean numbered editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pb-16 border-b border-slate-200">
          {research.interests.map((interest, idx) => (
            <div key={interest.id} className="group">
              <div className="font-mono text-xs font-medium text-royal-800 tabular-nums mb-2">
                {String(idx + 1).padStart(2, '0')}.
              </div>
              <h3 className="font-serif text-xl font-semibold text-slate-900 group-hover:text-royal-900 transition-colors">
                {interest.title}
              </h3>
              <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed max-w-[58ch]">
                {interest.description}
              </p>
            </div>
          ))}
        </div>

        {/* Projects & Specializations split */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Research Projects */}
          <div className="lg:col-span-8">
            <h3 className="font-serif text-2xl font-semibold text-slate-900 mb-6">
              Research Projects
            </h3>
            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {research.projects.map((project) => (
                <article key={project.id} className="py-7">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
                    <span className="font-medium text-royal-800">{project.status}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                    {project.title}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    Funding: {project.fundingAgency}
                  </p>
                  <p className="mt-3 text-[15px] text-slate-600 leading-relaxed max-w-[65ch]">
                    {project.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Specializations & Academic Contributions */}
          <div className="lg:col-span-4 space-y-10">
            <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-6 sm:p-7">
              <h3 className="font-serif text-lg font-semibold text-slate-900 mb-4">
                Specializations
              </h3>
              <ul className="divide-y divide-slate-200">
                {research.specializations.map((spec, idx) => (
                  <li key={idx} className="py-2.5 text-sm text-slate-700">
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-slate-900 mb-4">
                Academic Contributions
              </h3>
              <ul className="space-y-3 border-t border-slate-200 pt-4">
                {research.contributions.map((contrib, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-2.5 text-sm text-slate-600 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-royal-700 shrink-0">—</span>
                    <span>{contrib}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
