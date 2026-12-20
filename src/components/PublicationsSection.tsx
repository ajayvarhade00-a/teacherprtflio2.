import { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, ExternalLink, Search } from 'lucide-react';
import type { PublicationItem, PublicationType } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface PublicationsSectionProps {
  publications: PublicationItem[];
  onNotify: (message: string) => void;
}

const FILTERS: Array<'All' | PublicationType> = [
  'All',
  'Journal Article',
  'Conference Paper',
  'Book Chapter',
  'Monograph',
];

export function PublicationsSection({ publications, onNotify }: PublicationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | PublicationType>('All');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((pub) => {
      const matchesType = activeFilter === 'All' || pub.type === activeFilter;
      if (!matchesType) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.year.toLowerCase().includes(q) ||
        pub.doi.toLowerCase().includes(q)
      );
    });
  }, [publications, activeFilter, query]);

  const handleCopyCitation = async (pub: PublicationItem) => {
    const citation = `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}${
      pub.volumePages ? `, ${pub.volumePages}` : ''
    }.${pub.doi ? ` https://doi.org/${pub.doi}` : ''}`;

    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(pub.id);
      onNotify('Formatted citation copied to clipboard.');
      window.setTimeout(() => setCopiedId((curr) => (curr === pub.id ? null : curr)), 2000);
    } catch {
      onNotify('Unable to copy automatically. Please select the text manually.');
    }
  };

  const handleOpenLink = (pub: PublicationItem) => {
    const targetUrl =
      pub.url && /^https?:\/\//i.test(pub.url)
        ? pub.url
        : pub.doi && !pub.doi.includes('xxxx') && !pub.doi.includes('placeholder')
        ? `https://doi.org/${pub.doi}`
        : '';

    if (!targetUrl) {
      onNotify('Placeholder DOI/link detected. Add a verified URL in Edit Profile.');
      return;
    }
    const anchor = document.createElement('a');
    anchor.href = targetUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section
      id="publications"
      className="reveal-section py-20 lg:py-28 bg-slate-50/70 border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="04"
          label="Publications"
          title="Selected Publications & Scholarly Works"
          description="Peer-reviewed journal articles, conference proceedings, edited volumes, and DOI placeholders. Use filters or search to browse entries."
        />

        {/* Interactive Filter & Search Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-10">
          <div
            role="tablist"
            aria-label="Filter publications by type"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-700 ${
                    isSelected
                      ? 'bg-white text-royal-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, journal, year, DOI..."
              aria-label="Search publications"
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-royal-700 focus:ring-2 focus:ring-royal-100"
            />
          </div>
        </div>

        {/* Publication Cards */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <p className="font-serif text-lg text-slate-800">No publications match your filter.</p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search term or selecting “All” above.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                setQuery('');
              }}
              className="mt-5 px-4 py-2 text-xs font-semibold text-royal-900 border border-slate-300 rounded-md hover:border-royal-700 hover:bg-royal-50 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((pub) => {
              const isExpanded = expandedId === pub.id;
              const isCopied = copiedId === pub.id;

              return (
                <article
                  key={pub.id}
                  className="flex flex-col bg-white border border-slate-200 rounded-xl p-6 sm:p-7 hover:border-royal-200 hover:shadow-[0_14px_34px_-20px_rgba(30,58,138,0.18)] transition-all duration-200"
                >
                  {/* Clean unboxed metadata row */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-3">
                    <span className="font-medium text-royal-800">{pub.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{pub.year}</span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                    {pub.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600">{pub.authors}</p>

                  <p className="mt-1.5 text-sm text-slate-800">
                    <span className="italic font-medium">{pub.venue}</span>
                    {pub.volumePages && (
                      <span className="text-slate-500"> · {pub.volumePages}</span>
                    )}
                  </p>

                  <div className="mt-3 font-mono text-xs text-slate-500 break-all">
                    DOI: {pub.doi || 'Not provided'}
                  </div>

                  {isExpanded && pub.abstract && (
                    <p className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                      {pub.abstract}
                    </p>
                  )}

                  {/* Footer Actions */}
                  <div className="mt-auto pt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleOpenLink(pub)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-800 hover:text-royal-700 transition-colors"
                    >
                      <span>View DOI / Link</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyCitation(pub)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-royal-700" aria-hidden="true" />
                          <span className="text-royal-800">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Citation</span>
                        </>
                      )}
                    </button>

                    {pub.abstract && (
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : pub.id)}
                        className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                      >
                        <span>{isExpanded ? 'Hide Abstract' : 'Abstract'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
