import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import type { FacultyProfile } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ContactSectionProps {
  contact: FacultyProfile['contact'];
  onNotify: (message: string) => void;
}

export function ContactSection({ contact, onNotify }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const hasValidEmail =
    contact.email &&
    !contact.email.includes('[') &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify('Inquiry prepared. You can also launch your email client directly.');
  };

  const handleProfileLink = (label: string, url: string) => {
    if (!url || !/^https?:\/\//i.test(url)) {
      onNotify(`No verified ${label} URL configured yet. Add it in Edit Profile.`);
      return;
    }
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  const mailtoDraft = hasValidEmail
    ? `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(
        subject || `Academic Inquiry from ${name}`
      )}&body=${encodeURIComponent(`${message}\n\n— ${name}\n${email}`)}`
    : '';

  return (
    <section id="contact" className="reveal-section py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="07"
          label="Contact"
          title="Academic Inquiries & Collaboration"
          description="For research collaborations, doctoral supervision inquiries, keynote invitations, or student office hours, please use the form or institutional details below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Institutional Details & Scholar Links */}
          <div className="lg:col-span-5 space-y-10">
            <dl className="divide-y divide-slate-200 border-t border-b border-slate-200">
              <div className="py-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-royal-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-slate-500">Institutional Email</dt>
                  <dd className="mt-1 text-[15px] font-medium text-slate-900 break-all">
                    {hasValidEmail ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="hover:text-royal-800 transition-colors"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <span>{contact.email}</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-royal-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-slate-500">Telephone</dt>
                  <dd className="mt-1 font-mono text-sm text-slate-900 tabular-nums">
                    {contact.phone}
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-royal-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-slate-500">Institutional Address</dt>
                  <dd className="mt-1 text-[15px] text-slate-800 leading-relaxed">
                    {contact.address}
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-royal-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-slate-500">Office Hours</dt>
                  <dd className="mt-1 text-[15px] text-slate-800">{contact.officeHours}</dd>
                </div>
              </div>
            </dl>

            <div>
              <h3 className="font-serif text-lg font-semibold text-slate-900 mb-4">
                Academic Profiles
              </h3>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {[
                  { label: 'LinkedIn', url: contact.linkedinUrl },
                  { label: 'Google Scholar', url: contact.googleScholarUrl },
                  { label: 'ORCID', url: contact.orcidUrl },
                  { label: 'Scopus', url: contact.scopusUrl },
                ].map((profile) => (
                  <button
                    key={profile.label}
                    type="button"
                    onClick={() => handleProfileLink(profile.label, profile.url)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-royal-900 hover:text-royal-700 border-b border-royal-200 hover:border-royal-700 pb-0.5 transition-colors"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50/80 border border-slate-200 rounded-2xl p-6 sm:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    className="w-10 h-10 text-royal-800 mx-auto mb-4 stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-2xl font-semibold text-slate-900">
                    Inquiry Ready
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, {name}. Your message has been recorded locally in this standalone
                    portfolio interface.{' '}
                    {hasValidEmail
                      ? 'Use the button below to send it via your email client.'
                      : 'Configure an institutional email address in Edit Profile to enable direct mail drafts.'}
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    {mailtoDraft && (
                      <a
                        href={mailtoDraft}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-royal-900 hover:bg-royal-800 rounded-md transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:border-royal-700 rounded-md transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Dr. / Prof. / Student Name"
                        required
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-royal-700 focus:ring-2 focus:ring-royal-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@institution.edu"
                        required
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-royal-700 focus:ring-2 focus:ring-royal-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-slate-700 mb-2"
                    >
                      Subject / Affiliation
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Research collaboration, keynote invitation, doctoral inquiry..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-royal-700 focus:ring-2 focus:ring-royal-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your academic inquiry here..."
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-royal-700 focus:ring-2 focus:ring-royal-100 resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
                    <span className="text-xs text-slate-500">
                      Fields marked with * are required.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-royal-900 hover:bg-royal-800 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-700 focus-visible:ring-offset-2"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
