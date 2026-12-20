import type { FacultyProfile } from '../types/portfolio';

interface FooterProps {
  identity: FacultyProfile['identity'];
  onNavigate: (id: string) => void;
  onOpenEditor: () => void;
}

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ identity, onNavigate, onOpenEditor }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="lg:col-span-5">
            <div className="font-serif text-2xl font-semibold text-white">
              {identity.name}
            </div>
            <p className="mt-2 text-sm text-slate-300">{identity.designation}</p>
            <p className="mt-1 text-sm text-slate-400">
              {identity.department} · {identity.institution}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="text-xs font-medium text-slate-400 mb-4">Quick Links</div>
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 flex lg:justify-end items-start">
            <button
              type="button"
              onClick={onOpenEditor}
              className="px-4 py-2 text-xs font-semibold text-white border border-slate-700 hover:border-royal-500 hover:bg-royal-900/40 rounded-md transition-colors whitespace-nowrap"
            >
              Edit Profile
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-400">
          <p>
            © <span className="font-mono tabular-nums">{year}</span> {identity.name}. All rights
            reserved.
          </p>
          <p>Editable Academic Faculty Portfolio · Changes save locally in your browser</p>
        </div>
      </div>
    </footer>
  );
}
