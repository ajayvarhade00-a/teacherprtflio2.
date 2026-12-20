import { useEffect, useState, type ChangeEvent } from 'react';
import {
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { normalizeProfile } from '../data/defaultProfile';
import type {
  AchievementCategory,
  FacultyProfile,
  GalleryCategory,
  PublicationType,
} from '../types/portfolio';

interface EditDrawerProps {
  open: boolean;
  profile: FacultyProfile;
  onChange: (next: FacultyProfile) => void;
  onReset: () => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}

type EditorTab =
  | 'identity'
  | 'about'
  | 'experience'
  | 'research'
  | 'publications'
  | 'achievements'
  | 'gallery'
  | 'contact';

const TABS: Array<{ id: EditorTab; label: string }> = [
  { id: 'identity', label: 'Hero & Stats' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

const inputCls =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-royal-700 focus:ring-2 focus:ring-royal-100';
const labelCls = 'block text-xs font-medium text-slate-700 mb-1';

export function EditDrawer({
  open,
  profile,
  onChange,
  onReset,
  onClose,
  onNotify,
}: EditDrawerProps) {
  const [tab, setTab] = useState<EditorTab>('identity');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleImageFile = (
    e: ChangeEvent<HTMLInputElement>,
    applyUrl: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('Please select a valid image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        applyUrl(reader.result);
        onNotify('Photo updated locally.');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'faculty-portfolio.json';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Portfolio JSON exported.');
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<FacultyProfile>;
        if (parsed && typeof parsed === 'object' && parsed.identity && parsed.about) {
          onChange(normalizeProfile(parsed));
          onNotify('Portfolio imported successfully.');
        } else {
          onNotify('Invalid portfolio JSON structure.');
        }
      } catch {
        onNotify('Could not read JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit Faculty Portfolio Content"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col border-l border-slate-200"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="font-serif text-xl font-semibold text-slate-900">
              Edit Portfolio Content
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Changes apply live and save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-9 h-9 rounded-md border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="px-6 py-2.5 border-b border-slate-200 bg-slate-50 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1 min-w-max">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  tab === t.id
                    ? 'bg-royal-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {tab === 'identity' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Full Name</label>
                  <input
                    className={inputCls}
                    value={profile.identity.name}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        identity: { ...profile.identity, name: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Navbar Display Name</label>
                  <input
                    className={inputCls}
                    value={profile.identity.shortMark}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        identity: { ...profile.identity, shortMark: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Designation</label>
                  <input
                    className={inputCls}
                    value={profile.identity.designation}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        identity: { ...profile.identity, designation: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Department</label>
                  <input
                    className={inputCls}
                    value={profile.identity.department}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        identity: { ...profile.identity, department: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Institution</label>
                  <input
                    className={inputCls}
                    value={profile.identity.institution}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        identity: { ...profile.identity, institution: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Qualifications</label>
                  <input
                    className={inputCls}
                    value={profile.identity.qualifications}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        identity: { ...profile.identity, qualifications: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Hero Headline</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={profile.identity.headline}
                  onChange={(e) =>
                    onChange({
                      ...profile,
                      identity: { ...profile.identity, headline: e.target.value },
                    })
                  }
                />
              </div>

              <div>
                <label className={labelCls}>Short Introduction</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={profile.identity.introduction}
                  onChange={(e) =>
                    onChange({
                      ...profile,
                      identity: { ...profile.identity, introduction: e.target.value },
                    })
                  }
                />
              </div>

              <div className="pt-4 border-t border-slate-200">
                <label className={labelCls}>Faculty Portrait Photo</label>
                <div className="flex flex-wrap items-center gap-3 mt-1">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-royal-900 bg-royal-50 hover:bg-royal-100 rounded-md cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Portrait</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        handleImageFile(e, (url) =>
                          onChange({
                            ...profile,
                            identity: { ...profile.identity, portraitUrl: url },
                          })
                        )
                      }
                    />
                  </label>
                  <input
                    className={`${inputCls} flex-1 min-w-[200px]`}
                    placeholder="Or paste image URL..."
                    value={profile.identity.portraitUrl.startsWith('data:') ? '' : profile.identity.portraitUrl}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        identity: { ...profile.identity, portraitUrl: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  Academic Statistics (leave blank to show placeholder)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {profile.stats.map((stat, idx) => (
                    <div key={stat.id} className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                      <div className="text-xs font-semibold text-slate-700">{stat.label}</div>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          min={0}
                          placeholder="e.g. 15"
                          className={inputCls}
                          value={stat.value === null ? '' : stat.value}
                          onChange={(e) => {
                            const nextStats = [...profile.stats];
                            const raw = e.target.value.trim();
                            const numeric = Number(raw);
                            nextStats[idx] = {
                              ...stat,
                              value:
                                raw === '' || !Number.isFinite(numeric)
                                  ? null
                                  : Math.max(0, numeric),
                            };
                            onChange({ ...profile, stats: nextStats });
                          }}
                        />
                        <input
                          placeholder="+"
                          aria-label="Suffix"
                          className={`${inputCls} w-16`}
                          value={stat.suffix}
                          onChange={(e) => {
                            const nextStats = [...profile.stats];
                            nextStats[idx] = { ...stat, suffix: e.target.value };
                            onChange({ ...profile, stats: nextStats });
                          }}
                        />
                      </div>
                      <input
                        placeholder="Caption note"
                        className={inputCls}
                        value={stat.note}
                        onChange={(e) => {
                          const nextStats = [...profile.stats];
                          nextStats[idx] = { ...stat, note: e.target.value };
                          onChange({ ...profile, stats: nextStats });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'about' && (
            <>
              <div className="space-y-3">
                <label className={labelCls}>Biography Paragraphs (one per box)</label>
                {profile.about.biography.map((para, idx) => (
                  <div key={idx} className="flex gap-2 items-start">
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={para}
                      onChange={(e) => {
                        const next = [...profile.about.biography];
                        next[idx] = e.target.value;
                        onChange({ ...profile, about: { ...profile.about, biography: next } });
                      }}
                    />
                    {profile.about.biography.length > 1 && (
                      <button
                        type="button"
                        aria-label="Remove paragraph"
                        onClick={() =>
                          onChange({
                            ...profile,
                            about: {
                              ...profile.about,
                              biography: profile.about.biography.filter((_, i) => i !== idx),
                            },
                          })
                        }
                        className="p-2 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      about: {
                        ...profile.about,
                        biography: [...profile.about.biography, '[New biography paragraph]'],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-800 hover:text-royal-700"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Paragraph
                </button>
              </div>

              <div>
                <label className={labelCls}>Teaching Philosophy</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={profile.about.teachingPhilosophy}
                  onChange={(e) =>
                    onChange({
                      ...profile,
                      about: { ...profile.about, teachingPhilosophy: e.target.value },
                    })
                  }
                />
              </div>

              <div>
                <label className={labelCls}>Areas of Expertise (comma-separated)</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={profile.about.expertise.join(', ')}
                  onChange={(e) =>
                    onChange({
                      ...profile,
                      about: {
                        ...profile.about,
                        expertise: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                />
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900">Academic Background</h3>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...profile,
                        about: {
                          ...profile.about,
                          education: [
                            ...profile.about.education,
                            {
                              id: makeId('edu'),
                              degree: '[Degree]',
                              field: '[Field of Study]',
                              institution: '[University Name]',
                              year: '[Year]',
                              detail: '',
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-royal-800"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Degree
                  </button>
                </div>

                {profile.about.education.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-slate-600">
                        Degree {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...profile,
                            about: {
                              ...profile.about,
                              education: profile.about.education.filter((e) => e.id !== edu.id),
                            },
                          })
                        }
                        className="text-xs text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        className={inputCls}
                        placeholder="Degree"
                        value={edu.degree}
                        onChange={(e) => {
                          const next = [...profile.about.education];
                          next[idx] = { ...edu, degree: e.target.value };
                          onChange({ ...profile, about: { ...profile.about, education: next } });
                        }}
                      />
                      <input
                        className={inputCls}
                        placeholder="Year"
                        value={edu.year}
                        onChange={(e) => {
                          const next = [...profile.about.education];
                          next[idx] = { ...edu, year: e.target.value };
                          onChange({ ...profile, about: { ...profile.about, education: next } });
                        }}
                      />
                      <input
                        className={inputCls}
                        placeholder="Field"
                        value={edu.field}
                        onChange={(e) => {
                          const next = [...profile.about.education];
                          next[idx] = { ...edu, field: e.target.value };
                          onChange({ ...profile, about: { ...profile.about, education: next } });
                        }}
                      />
                      <input
                        className={inputCls}
                        placeholder="Institution"
                        value={edu.institution}
                        onChange={(e) => {
                          const next = [...profile.about.education];
                          next[idx] = { ...edu, institution: e.target.value };
                          onChange({ ...profile, about: { ...profile.about, education: next } });
                        }}
                      />
                    </div>
                    <input
                      className={inputCls}
                      placeholder="Dissertation / Focus note"
                      value={edu.detail}
                      onChange={(e) => {
                        const next = [...profile.about.education];
                        next[idx] = { ...edu, detail: e.target.value };
                        onChange({ ...profile, about: { ...profile.about, education: next } });
                      }}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'experience' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">Academic Positions</h3>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      experience: [
                        {
                          id: makeId('exp'),
                          role: '[Position Title]',
                          institution: '[Institution Name]',
                          department: '[Department]',
                          period: '[Start Year] – [End Year]',
                          isCurrent: false,
                          summary: '[Summary of responsibilities]',
                          highlights: [],
                        },
                        ...profile.experience,
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-royal-800"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Position
                </button>
              </div>

              {profile.experience.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={exp.isCurrent}
                        onChange={(e) => {
                          const next = [...profile.experience];
                          next[idx] = { ...exp, isCurrent: e.target.checked };
                          onChange({ ...profile, experience: next });
                        }}
                      />
                      Current Appointment
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...profile,
                          experience: profile.experience.filter((x) => x.id !== exp.id),
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      className={inputCls}
                      placeholder="Role / Title"
                      value={exp.role}
                      onChange={(e) => {
                        const next = [...profile.experience];
                        next[idx] = { ...exp, role: e.target.value };
                        onChange({ ...profile, experience: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="Years (e.g., 2020 – Present)"
                      value={exp.period}
                      onChange={(e) => {
                        const next = [...profile.experience];
                        next[idx] = { ...exp, period: e.target.value };
                        onChange({ ...profile, experience: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="Institution"
                      value={exp.institution}
                      onChange={(e) => {
                        const next = [...profile.experience];
                        next[idx] = { ...exp, institution: e.target.value };
                        onChange({ ...profile, experience: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="Department"
                      value={exp.department}
                      onChange={(e) => {
                        const next = [...profile.experience];
                        next[idx] = { ...exp, department: e.target.value };
                        onChange({ ...profile, experience: next });
                      }}
                    />
                  </div>
                  <textarea
                    rows={2}
                    className={inputCls}
                    placeholder="Summary"
                    value={exp.summary}
                    onChange={(e) => {
                      const next = [...profile.experience];
                      next[idx] = { ...exp, summary: e.target.value };
                      onChange({ ...profile, experience: next });
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'research' && (
            <div className="space-y-6">
              <div>
                <label className={labelCls}>Research Overview</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={profile.research.overview}
                  onChange={(e) =>
                    onChange({
                      ...profile,
                      research: { ...profile.research, overview: e.target.value },
                    })
                  }
                />
              </div>

              <div>
                <label className={labelCls}>Specializations (one per line)</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={profile.research.specializations.join('\n')}
                  onChange={(e) =>
                    onChange({
                      ...profile,
                      research: {
                        ...profile.research,
                        specializations: e.target.value.split('\n').filter(Boolean),
                      },
                    })
                  }
                />
              </div>

              <div>
                <label className={labelCls}>Areas of Academic Contribution (one per line)</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={profile.research.contributions.join('\n')}
                  onChange={(e) =>
                    onChange({
                      ...profile,
                      research: {
                        ...profile.research,
                        contributions: e.target.value.split('\n').filter(Boolean),
                      },
                    })
                  }
                />
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900">Research Projects</h3>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...profile,
                        research: {
                          ...profile.research,
                          projects: [
                            ...profile.research.projects,
                            {
                              id: makeId('proj'),
                              title: '[Project Title]',
                              role: '[PI / Co-PI]',
                              fundingAgency: '[Funding Agency]',
                              duration: '[Year] – [Year]',
                              status: 'Ongoing',
                              description: '[Brief description]',
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-royal-800"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Project
                  </button>
                </div>

                {profile.research.projects.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-slate-600">
                        Project {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...profile,
                            research: {
                              ...profile.research,
                              projects: profile.research.projects.filter((p) => p.id !== proj.id),
                            },
                          })
                        }
                        className="text-xs text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      className={inputCls}
                      placeholder="Project Title"
                      value={proj.title}
                      onChange={(e) => {
                        const next = [...profile.research.projects];
                        next[idx] = { ...proj, title: e.target.value };
                        onChange({
                          ...profile,
                          research: { ...profile.research, projects: next },
                        });
                      }}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        className={inputCls}
                        placeholder="Funding Agency"
                        value={proj.fundingAgency}
                        onChange={(e) => {
                          const next = [...profile.research.projects];
                          next[idx] = { ...proj, fundingAgency: e.target.value };
                          onChange({
                            ...profile,
                            research: { ...profile.research, projects: next },
                          });
                        }}
                      />
                      <input
                        className={inputCls}
                        placeholder="Duration"
                        value={proj.duration}
                        onChange={(e) => {
                          const next = [...profile.research.projects];
                          next[idx] = { ...proj, duration: e.target.value };
                          onChange({
                            ...profile,
                            research: { ...profile.research, projects: next },
                          });
                        }}
                      />
                      <input
                        className={inputCls}
                        placeholder="Role"
                        value={proj.role}
                        onChange={(e) => {
                          const next = [...profile.research.projects];
                          next[idx] = { ...proj, role: e.target.value };
                          onChange({
                            ...profile,
                            research: { ...profile.research, projects: next },
                          });
                        }}
                      />
                      <input
                        className={inputCls}
                        placeholder="Status"
                        value={proj.status}
                        onChange={(e) => {
                          const next = [...profile.research.projects];
                          next[idx] = { ...proj, status: e.target.value };
                          onChange({
                            ...profile,
                            research: { ...profile.research, projects: next },
                          });
                        }}
                      />
                    </div>
                    <textarea
                      rows={2}
                      className={inputCls}
                      placeholder="Description"
                      value={proj.description}
                      onChange={(e) => {
                        const next = [...profile.research.projects];
                        next[idx] = { ...proj, description: e.target.value };
                        onChange({
                          ...profile,
                          research: { ...profile.research, projects: next },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'publications' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">Publications List</h3>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      publications: [
                        {
                          id: makeId('pub'),
                          type: 'Journal Article',
                          title: '[New Publication Title]',
                          authors: '[Author Names]',
                          venue: '[Journal / Conference Name]',
                          year: '[Year]',
                          volumePages: '',
                          doi: '',
                          url: '',
                          abstract: '',
                        },
                        ...profile.publications,
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-royal-800"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Publication
                </button>
              </div>

              {profile.publications.map((pub, idx) => (
                <div
                  key={pub.id}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3"
                >
                  <div className="flex justify-between items-center gap-3">
                    <select
                      className={`${inputCls} w-auto`}
                      value={pub.type}
                      onChange={(e) => {
                        const next = [...profile.publications];
                        next[idx] = { ...pub, type: e.target.value as PublicationType };
                        onChange({ ...profile, publications: next });
                      }}
                    >
                      <option value="Journal Article">Journal Article</option>
                      <option value="Conference Paper">Conference Paper</option>
                      <option value="Book Chapter">Book Chapter</option>
                      <option value="Monograph">Monograph</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...profile,
                          publications: profile.publications.filter((p) => p.id !== pub.id),
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    className={inputCls}
                    placeholder="Title"
                    value={pub.title}
                    onChange={(e) => {
                      const next = [...profile.publications];
                      next[idx] = { ...pub, title: e.target.value };
                      onChange({ ...profile, publications: next });
                    }}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      className={inputCls}
                      placeholder="Journal / Venue"
                      value={pub.venue}
                      onChange={(e) => {
                        const next = [...profile.publications];
                        next[idx] = { ...pub, venue: e.target.value };
                        onChange({ ...profile, publications: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="Year"
                      value={pub.year}
                      onChange={(e) => {
                        const next = [...profile.publications];
                        next[idx] = { ...pub, year: e.target.value };
                        onChange({ ...profile, publications: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="DOI (e.g., 10.1000/xyz)"
                      value={pub.doi}
                      onChange={(e) => {
                        const next = [...profile.publications];
                        next[idx] = { ...pub, doi: e.target.value };
                        onChange({ ...profile, publications: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="External URL (https://...)"
                      value={pub.url}
                      onChange={(e) => {
                        const next = [...profile.publications];
                        next[idx] = { ...pub, url: e.target.value };
                        onChange({ ...profile, publications: next });
                      }}
                    />
                  </div>
                  <input
                    className={inputCls}
                    placeholder="Authors"
                    value={pub.authors}
                    onChange={(e) => {
                      const next = [...profile.publications];
                      next[idx] = { ...pub, authors: e.target.value };
                      onChange({ ...profile, publications: next });
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'achievements' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">Achievements</h3>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      achievements: [
                        {
                          id: makeId('ach'),
                          category: 'Award',
                          title: '[Award / Recognition Title]',
                          organization: '[Organization Name]',
                          year: '[Year]',
                          description: '[Brief description]',
                        },
                        ...profile.achievements,
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-royal-800"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Achievement
                </button>
              </div>

              {profile.achievements.map((ach, idx) => (
                <div
                  key={ach.id}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3"
                >
                  <div className="flex justify-between items-center gap-3">
                    <select
                      className={`${inputCls} w-auto`}
                      value={ach.category}
                      onChange={(e) => {
                        const next = [...profile.achievements];
                        next[idx] = {
                          ...ach,
                          category: e.target.value as AchievementCategory,
                        };
                        onChange({ ...profile, achievements: next });
                      }}
                    >
                      <option value="Award">Award</option>
                      <option value="Recognition">Recognition</option>
                      <option value="Certification">Certification</option>
                      <option value="Academic Service">Academic Service</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...profile,
                          achievements: profile.achievements.filter((a) => a.id !== ach.id),
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      className={inputCls}
                      placeholder="Title"
                      value={ach.title}
                      onChange={(e) => {
                        const next = [...profile.achievements];
                        next[idx] = { ...ach, title: e.target.value };
                        onChange({ ...profile, achievements: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="Year"
                      value={ach.year}
                      onChange={(e) => {
                        const next = [...profile.achievements];
                        next[idx] = { ...ach, year: e.target.value };
                        onChange({ ...profile, achievements: next });
                      }}
                    />
                  </div>
                  <input
                    className={inputCls}
                    placeholder="Organization"
                    value={ach.organization}
                    onChange={(e) => {
                      const next = [...profile.achievements];
                      next[idx] = { ...ach, organization: e.target.value };
                      onChange({ ...profile, achievements: next });
                    }}
                  />
                  <textarea
                    rows={2}
                    className={inputCls}
                    placeholder="Description"
                    value={ach.description}
                    onChange={(e) => {
                      const next = [...profile.achievements];
                      next[idx] = { ...ach, description: e.target.value };
                      onChange({ ...profile, achievements: next });
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'gallery' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">Gallery Photographs</h3>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      gallery: [
                        ...profile.gallery,
                        {
                          id: makeId('gal'),
                          category: 'Conference',
                          title: '[Event Title]',
                          eventDate: '[Month Year]',
                          venue: '[Venue / Institution]',
                          caption: '[Description of event photograph]',
                          imageUrl: '',
                          aspect: 'standard',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-royal-800"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Photo
                </button>
              </div>

              {profile.gallery.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3"
                >
                  <div className="flex justify-between items-center gap-3">
                    <select
                      className={`${inputCls} w-auto`}
                      value={item.category}
                      onChange={(e) => {
                        const next = [...profile.gallery];
                        next[idx] = { ...item, category: e.target.value as GalleryCategory };
                        onChange({ ...profile, gallery: next });
                      }}
                    >
                      <option value="Conference">Conference</option>
                      <option value="Seminar">Seminar</option>
                      <option value="Workshop">Workshop</option>
                      <option value="Campus Activity">Campus Activity</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...profile,
                          gallery: profile.gallery.filter((g) => g.id !== item.id),
                        })
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      className={inputCls}
                      placeholder="Event Title"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...profile.gallery];
                        next[idx] = { ...item, title: e.target.value };
                        onChange({ ...profile, gallery: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="Date"
                      value={item.eventDate}
                      onChange={(e) => {
                        const next = [...profile.gallery];
                        next[idx] = { ...item, eventDate: e.target.value };
                        onChange({ ...profile, gallery: next });
                      }}
                    />
                  </div>
                  <input
                    className={inputCls}
                    placeholder="Venue"
                    value={item.venue}
                    onChange={(e) => {
                      const next = [...profile.gallery];
                      next[idx] = { ...item, venue: e.target.value };
                      onChange({ ...profile, gallery: next });
                    }}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-royal-900 bg-royal-50 hover:bg-royal-100 rounded-md cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> Upload
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          handleImageFile(e, (url) => {
                            const next = [...profile.gallery];
                            next[idx] = { ...item, imageUrl: url };
                            onChange({ ...profile, gallery: next });
                          })
                        }
                      />
                    </label>
                    <input
                      className={`${inputCls} flex-1 min-w-[180px]`}
                      placeholder="Or paste image URL..."
                      value={item.imageUrl.startsWith('data:') ? '' : item.imageUrl}
                      onChange={(e) => {
                        const next = [...profile.gallery];
                        next[idx] = { ...item, imageUrl: e.target.value };
                        onChange({ ...profile, gallery: next });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'contact' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Institutional Email</label>
                  <input
                    className={inputCls}
                    value={profile.contact.email}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        contact: { ...profile.contact, email: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Phone</label>
                  <input
                    className={inputCls}
                    value={profile.contact.phone}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        contact: { ...profile.contact, phone: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Institutional Address</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={profile.contact.address}
                  onChange={(e) =>
                    onChange({
                      ...profile,
                      contact: { ...profile.contact, address: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Office Hours</label>
                <input
                  className={inputCls}
                  value={profile.contact.officeHours}
                  onChange={(e) =>
                    onChange({
                      ...profile,
                      contact: { ...profile.contact, officeHours: e.target.value },
                    })
                  }
                />
              </div>

              <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>LinkedIn URL</label>
                  <input
                    className={inputCls}
                    placeholder="https://linkedin.com/in/..."
                    value={profile.contact.linkedinUrl}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        contact: { ...profile.contact, linkedinUrl: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Google Scholar URL</label>
                  <input
                    className={inputCls}
                    placeholder="https://scholar.google.com/..."
                    value={profile.contact.googleScholarUrl}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        contact: { ...profile.contact, googleScholarUrl: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>ORCID URL</label>
                  <input
                    className={inputCls}
                    placeholder="https://orcid.org/..."
                    value={profile.contact.orcidUrl}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        contact: { ...profile.contact, orcidUrl: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Scopus URL</label>
                  <input
                    className={inputCls}
                    placeholder="https://scopus.com/..."
                    value={profile.contact.scopusUrl}
                    onChange={(e) =>
                      onChange({
                        ...profile,
                        contact: { ...profile.contact, scopusUrl: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Utility Bar */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:border-royal-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>

            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:border-royal-700 cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Import</span>
              <input
                type="file"
                accept="application/json"
                className="sr-only"
                onChange={handleImport}
              />
            </label>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white bg-royal-900 hover:bg-royal-800 rounded-md transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
