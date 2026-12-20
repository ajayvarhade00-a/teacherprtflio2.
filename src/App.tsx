import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { EditDrawer } from './components/EditDrawer';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PublicationsSection } from './components/PublicationsSection';
import { ResearchSection } from './components/ResearchSection';
import {
  DEFAULT_PROFILE,
  loadStoredProfile,
  saveStoredProfile,
} from './data/defaultProfile';
import type { FacultyProfile } from './types/portfolio';

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'research',
  'publications',
  'achievements',
  'gallery',
  'contact',
] as const;

export default function App() {
  const [profile, setProfile] = useState<FacultyProfile>(() => loadStoredProfile());
  const [activeSection, setActiveSection] = useState<string>('home');
  const [editorOpen, setEditorOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleUpdateProfile = useCallback((next: FacultyProfile) => {
    setProfile(next);
    saveStoredProfile(next);
  }, []);

  const handleResetProfile = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    saveStoredProfile(DEFAULT_PROFILE);
    notify('Portfolio reset to default placeholder template.');
  }, [notify]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Scroll-spy for active navigation underline
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    SECTION_IDS.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  // Subtle entrance reveal observer for sections below the fold
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      sections.forEach((s) => s.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar
        shortMark={profile.identity.shortMark}
        activeSection={activeSection}
        onOpenEditor={() => setEditorOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          identity={profile.identity}
          stats={profile.stats}
          onNavigate={scrollToSection}
          onOpenEditor={() => setEditorOpen(true)}
        />
        <AboutSection about={profile.about} />
        <ExperienceSection experience={profile.experience} />
        <ResearchSection research={profile.research} />
        <PublicationsSection
          publications={profile.publications}
          onNotify={notify}
        />
        <AchievementsSection achievements={profile.achievements} />
        <GallerySection gallery={profile.gallery} />
        <ContactSection contact={profile.contact} onNotify={notify} />
      </main>

      <Footer
        identity={profile.identity}
        onNavigate={scrollToSection}
        onOpenEditor={() => setEditorOpen(true)}
      />

      <EditDrawer
        open={editorOpen}
        profile={profile}
        onChange={handleUpdateProfile}
        onReset={handleResetProfile}
        onClose={() => setEditorOpen(false)}
        onNotify={notify}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-medium shadow-lg border border-slate-700"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
