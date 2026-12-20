import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import type { AcademicStat, FacultyProfile } from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  identity: FacultyProfile['identity'];
  stats: AcademicStat[];
  onNavigate: (id: string) => void;
  onOpenEditor: () => void;
}

function AnimatedStatValue({ stat }: { stat: AcademicStat }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (stat.value === null) return;
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(stat.value);
      return;
    }

    let frameId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const target = stat.value ?? 0;
          const duration = 900;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(eased * target));
            if (progress < 1) {
              frameId = requestAnimationFrame(step);
            }
          };
          frameId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [stat.value, hasAnimated]);

  useEffect(() => {
    if (stat.value !== null && hasAnimated) {
      setDisplayValue(stat.value);
    }
  }, [stat.value, hasAnimated]);

  return (
    <div ref={ref} className="font-mono text-3xl sm:text-4xl font-medium tracking-tight text-royal-900 tabular-nums">
      {stat.value === null ? (
        <span className="text-slate-400">{stat.placeholderDisplay}</span>
      ) : (
        <span>
          {displayValue.toLocaleString()}
          {stat.suffix}
        </span>
      )}
    </div>
  );
}

export function HeroSection({ identity, stats, onNavigate, onOpenEditor }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-gradient-to-b from-slate-50/70 via-white to-white academic-grid-pattern border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Academic Identity & Headline */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium text-royal-800 mb-5">
              <span>{identity.designation}</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-slate-600">{identity.department}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-slate-900 leading-[1.08]">
              {identity.name}
            </h1>

            <p className="mt-3 text-sm sm:text-base font-medium text-slate-700">
              {identity.qualifications}
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              <span className="text-slate-600 font-normal">{identity.institution}</span>
            </p>

            <div className="w-14 h-[2px] bg-royal-700 my-7" aria-hidden="true" />

            <p className="font-serif text-xl sm:text-2xl text-slate-800 leading-snug max-w-2xl">
              {identity.headline}
            </p>

            <p className="mt-5 text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-[62ch]">
              {identity.introduction}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-royal-900 hover:bg-royal-800 rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-700 focus-visible:ring-offset-2"
              >
                <span>View Profile</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-royal-900 bg-white border border-slate-300 hover:border-royal-700 hover:bg-royal-50/50 rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-700 focus-visible:ring-offset-2"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>
          </div>

          {/* Right: Editorial Rounded Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] lg:max-w-[420px]">
              {/* Subtle offset royal blue framing hairline */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 translate-x-3 translate-y-3 rounded-[28px] border border-royal-200/90 bg-gradient-to-br from-royal-50/60 to-transparent"
              />

              <div className="relative rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/90 shadow-[0_20px_50px_-20px_rgba(30,58,138,0.18)] aspect-[3/4]">
                <SafeImage
                  src={identity.portraitUrl}
                  alt={identity.portraitAlt}
                  fallbackTitle={identity.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-500 px-1">
                <span>Faculty Portrait Placeholder</span>
                <button
                  type="button"
                  onClick={onOpenEditor}
                  className="text-royal-800 hover:text-royal-700 font-medium underline underline-offset-4 decoration-royal-200 hover:decoration-royal-700 transition-colors"
                >
                  Replace photo
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Animated Academic Statistics Strip */}
        <div className="mt-16 pt-10 border-t border-slate-200">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:gap-x-0 lg:divide-x lg:divide-slate-200">
            {stats.map((stat, idx) => (
              <div
                key={stat.id}
                className={`flex flex-col ${idx === 0 ? 'lg:pr-8' : 'lg:px-8'} ${
                  idx === stats.length - 1 ? 'lg:pr-0' : ''
                }`}
              >
                <AnimatedStatValue stat={stat} />
                <span className="mt-2 text-sm font-semibold text-slate-900">
                  {stat.label}
                </span>
                <span className="mt-0.5 text-xs text-slate-500">{stat.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
