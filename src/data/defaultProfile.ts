import type { FacultyProfile } from '../types/portfolio';

export const DEFAULT_PROFILE: FacultyProfile = {
  identity: {
    name: '[Professor Full Name]',
    shortMark: '[Professor Name]',
    designation: '[Academic Designation — e.g., Professor / Associate Professor]',
    department: '[Department Name]',
    institution: '[University / College Name]',
    qualifications: '[Highest Qualifications — e.g., Ph.D., M.Sc., B.Tech.]',
    headline: 'Advancing scholarship, mentorship, and rigorous inquiry in [Primary Discipline].',
    introduction:
      '[Add a concise 2–3 sentence academic introduction summarizing your primary research focus, years in higher education, and commitment to mentoring undergraduate, postgraduate, and doctoral scholars. Use "Edit Profile" to replace all bracketed placeholders.]',
    portraitUrl: '/src/assets/images/professor_portrait_1797756348118.jpg',
    portraitAlt: 'Editable faculty portrait placeholder in a modern university library setting',
    cvUrl: '',
  },
  stats: [
    {
      id: 'stat-exp',
      label: 'Years of Experience',
      value: null,
      suffix: '+',
      placeholderDisplay: '[XX]+',
      note: 'Set in Edit Profile',
    },
    {
      id: 'stat-pub',
      label: 'Publications',
      value: null,
      suffix: '+',
      placeholderDisplay: '[XX]+',
      note: 'Peer-reviewed works',
    },
    {
      id: 'stat-cit',
      label: 'Citations',
      value: null,
      suffix: '+',
      placeholderDisplay: '[XXX]+',
      note: 'Per Google Scholar',
    },
    {
      id: 'stat-phd',
      label: 'PhD Scholars Guided',
      value: null,
      suffix: '',
      placeholderDisplay: '[XX]',
      note: 'Completed & ongoing',
    },
  ],
  about: {
    biography: [
      '[Paragraph 1: Introduce your academic journey, current appointment at [University / College Name], and the foundational themes guiding your scholarly work in [Primary Discipline]. Describe your commitment to academic rigor, interdisciplinary collaboration, and institutional service.]',
      '[Paragraph 2: Outline your leadership across curriculum design, funded research programs, editorial boards, or departmental governance. Replace this placeholder text directly using the Edit Profile panel to present your authentic biography.]',
    ],
    teachingPhilosophy:
      '[Insert your teaching philosophy statement — e.g., describe how you cultivate critical thinking, connect theoretical foundations with empirical practice, and foster an inclusive, intellectually rigorous classroom environment.]',
    education: [
      {
        id: 'edu-1',
        degree: '[Doctoral Degree — e.g., Ph.D.]',
        field: '[Specialization / Discipline]',
        institution: '[Awarding University Name, City / Country]',
        year: '[Year]',
        detail: '[Dissertation Title or Research Area Placeholder]',
      },
      {
        id: 'edu-2',
        degree: '[Master’s Degree — e.g., M.Tech. / M.Sc. / M.A.]',
        field: '[Specialization / Discipline]',
        institution: '[Awarding University Name, City / Country]',
        year: '[Year]',
        detail: '[Thesis Topic or Academic Focus Placeholder]',
      },
      {
        id: 'edu-3',
        degree: '[Bachelor’s Degree — e.g., B.Tech. / B.Sc. / B.A.]',
        field: '[Major Subject]',
        institution: '[Awarding College / University Name]',
        year: '[Year]',
        detail: '[Academic Distinction or Specialization Placeholder]',
      },
    ],
    expertise: [
      '[Core Expertise Area 1]',
      '[Core Expertise Area 2]',
      '[Core Expertise Area 3]',
      '[Core Expertise Area 4]',
      '[Core Expertise Area 5]',
      '[Core Expertise Area 6]',
    ],
  },
  experience: [
    {
      id: 'exp-1',
      role: '[Current Academic Title — e.g., Professor / Head of Department]',
      institution: '[Current University / College Name]',
      department: '[Department Name]',
      period: '[Start Year] – Present',
      isCurrent: true,
      summary:
        '[Briefly describe your current teaching portfolio, doctoral supervision, research leadership, and administrative responsibilities.]',
      highlights: [
        '[Key responsibility or committee role — e.g., Curriculum Chair]',
        '[Graduate & undergraduate courses taught]',
      ],
    },
    {
      id: 'exp-2',
      role: '[Previous Academic Title — e.g., Associate Professor]',
      institution: '[Previous University / College Name]',
      department: '[Department Name]',
      period: '[Start Year] – [End Year]',
      isCurrent: false,
      summary:
        '[Summarize academic initiatives, laboratory development, sponsored projects, and student mentoring carried out in this appointment.]',
      highlights: [
        '[Academic contribution or program established]',
        '[Key courses coordinated]',
      ],
    },
    {
      id: 'exp-3',
      role: '[Earlier Academic Title — e.g., Assistant Professor / Lecturer]',
      institution: '[Institution Name]',
      department: '[Department Name]',
      period: '[Start Year] – [End Year]',
      isCurrent: false,
      summary:
        '[Outline foundational teaching experience, course material authorship, and early-career research collaborations.]',
      highlights: ['[Key course or lab development note]'],
    },
  ],
  research: {
    overview:
      '[Provide a concise overview of your laboratory, scholarly agenda, and collaborative research network addressing foundational and applied questions in [Primary Discipline].]',
    interests: [
      {
        id: 'res-1',
        title: '[Research Interest 1]',
        description:
          '[Describe the central research questions, methodologies, and scholarly relevance of this theme.]',
      },
      {
        id: 'res-2',
        title: '[Research Interest 2]',
        description:
          '[Outline key approaches, frameworks, or experimental techniques employed in this area.]',
      },
      {
        id: 'res-3',
        title: '[Research Interest 3]',
        description:
          '[Summarize interdisciplinary connections and real-world or theoretical impact of this research line.]',
      },
      {
        id: 'res-4',
        title: '[Research Interest 4]',
        description:
          '[Detail emerging directions, open problems, or collaborative investigations pursued with scholars.]',
      },
    ],
    specializations: [
      '[Specialization Domain 1]',
      '[Specialization Domain 2]',
      '[Specialization Domain 3]',
      '[Specialization Domain 4]',
    ],
    projects: [
      {
        id: 'proj-1',
        title: '[Funded Research Project Title Placeholder]',
        role: '[Principal Investigator / Co-PI]',
        fundingAgency: '[Funding Agency / Grant Body Placeholder]',
        duration: '[Start Year] – [End Year]',
        status: '[Ongoing / Completed]',
        description:
          '[Summarize the project objectives, grant scope, collaborative partners, and key scholarly deliverables.]',
      },
      {
        id: 'proj-2',
        title: '[Collaborative Research Project Title Placeholder]',
        role: '[Role Placeholder]',
        fundingAgency: '[Institutional / External Grant Placeholder]',
        duration: '[Start Year] – [End Year]',
        status: '[Ongoing / Completed]',
        description:
          '[Describe the methodology, research outcomes, datasets, or open-source scholarly contributions produced.]',
      },
    ],
    contributions: [
      '[Peer Reviewer / Editorial Board Member — Journal Name Placeholder]',
      '[Doctoral Examination Committee & Thesis Supervision]',
      '[Conference Program Committee & Session Chairing]',
      '[Curriculum Modernization & Academic Accreditation Advisory]',
    ],
  },
  publications: [
    {
      id: 'pub-1',
      type: 'Journal Article',
      title: '[Title of Peer-Reviewed Journal Article Placeholder]',
      authors: '[Author 1, Author 2, Professor Name]',
      venue: '[Journal Name Placeholder]',
      year: '[Year]',
      volumePages: '[Vol. X, Issue Y, pp. XX–XX]',
      doi: '10.xxxx/placeholder.0001',
      url: '',
      abstract:
        '[Optional concise abstract placeholder summarizing the research question, methodology, and principal findings.]',
    },
    {
      id: 'pub-2',
      type: 'Conference Paper',
      title: '[Title of International Conference Proceedings Paper Placeholder]',
      authors: '[Author 1, Professor Name]',
      venue: '[Conference / Proceedings Name Placeholder]',
      year: '[Year]',
      volumePages: '[Location, pp. XX–XX]',
      doi: '10.xxxx/placeholder.0002',
      url: '',
      abstract:
        '[Optional concise abstract placeholder describing the presented paper and its scholarly contribution.]',
    },
    {
      id: 'pub-3',
      type: 'Book Chapter',
      title: '[Title of Edited Volume or Book Chapter Placeholder]',
      authors: '[Professor Name, Co-Author]',
      venue: '[Book Title & Academic Publisher Placeholder]',
      year: '[Year]',
      volumePages: '[ISBN: XXX-X-XXXXX-XXX-X]',
      doi: '10.xxxx/placeholder.0003',
      url: '',
      abstract:
        '[Optional summary of the chapter scope, theoretical synthesis, and target academic readership.]',
    },
    {
      id: 'pub-4',
      type: 'Journal Article',
      title: '[Second Peer-Reviewed Journal Article Title Placeholder]',
      authors: '[Author List Placeholder]',
      venue: '[Indexed Journal Name Placeholder]',
      year: '[Year]',
      volumePages: '[Vol. X, pp. XX–XX]',
      doi: '10.xxxx/placeholder.0004',
      url: '',
      abstract:
        '[Optional concise summary placeholder. Edit or add unlimited publications via Edit Profile.]',
    },
  ],
  achievements: [
    {
      id: 'ach-1',
      category: 'Award',
      title: '[Academic Award or Fellowship Title Placeholder]',
      organization: '[Granting Society / University Name]',
      year: '[Year]',
      description:
        '[Brief description of the criterion, distinction, or scholarly contribution recognized by this award.]',
    },
    {
      id: 'ach-2',
      category: 'Recognition',
      title: '[Invited Keynote or Scholarly Recognition Placeholder]',
      organization: '[Conference / Institution Name]',
      year: '[Year]',
      description:
        '[Context regarding the invited lecture, visiting fellowship, or institutional commendation.]',
    },
    {
      id: 'ach-3',
      category: 'Certification',
      title: '[Professional Certification / FDP Title Placeholder]',
      organization: '[Certifying Academic Body]',
      year: '[Year]',
      description:
        '[Summary of pedagogical, methodological, or leadership credential completed.]',
    },
    {
      id: 'ach-4',
      category: 'Academic Service',
      title: '[Academic Board / Committee Contribution Placeholder]',
      organization: '[University Senate / Professional Association]',
      year: '[Year]',
      description:
        '[Contribution to accreditation, syllabus design, academic ethics, or national-level review panels.]',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      category: 'Conference',
      title: '[International Conference Keynote Placeholder]',
      eventDate: '[Month Year]',
      venue: '[Conference Hall / City Placeholder]',
      caption:
        '[Replace with a photograph and description from your keynote address or academic conference participation.]',
      imageUrl: '/src/assets/images/gallery_conference_1797756348617.jpg',
      aspect: 'wide',
    },
    {
      id: 'gal-2',
      category: 'Workshop',
      title: '[Research Methodology Workshop Placeholder]',
      eventDate: '[Month Year]',
      venue: '[Department Seminar Room Placeholder]',
      caption:
        '[Replace with a photo highlighting faculty-led workshops, doctoral colloquiums, or collaborative lab sessions.]',
      imageUrl: '/src/assets/images/gallery_workshop_1797756349685.jpg',
      aspect: 'standard',
    },
    {
      id: 'gal-3',
      category: 'Seminar',
      title: '[Academic Panel & Symposium Placeholder]',
      eventDate: '[Month Year]',
      venue: '[University Auditorium Placeholder]',
      caption:
        '[Replace with imagery from interdisciplinary symposia, panel discussions, or invited lectures.]',
      imageUrl: '/src/assets/images/gallery_seminar_1797756346741.jpg',
      aspect: 'wide',
    },
    {
      id: 'gal-4',
      category: 'Campus Activity',
      title: '[University Campus & Library Placeholder]',
      eventDate: '[Month Year]',
      venue: '[Institution Campus Placeholder]',
      caption:
        '[Replace with a photograph of your institution, department building, or academic event.]',
      imageUrl: '/src/assets/images/gallery_campus_1797756350796.jpg',
      aspect: 'standard',
    },
  ],
  contact: {
    email: '[faculty.email@university.edu]',
    phone: '[+XX XXX XXX XXXX]',
    address: '[Room / Building Name, Department Name, University / College Name, City, Postal Code]',
    officeHours: '[e.g., Tuesday & Thursday, 14:00 – 16:00 (or by appointment)]',
    linkedinUrl: '',
    googleScholarUrl: '',
    orcidUrl: '',
    scopusUrl: '',
  },
};

export const STORAGE_KEY = 'faculty_portfolio_profile_v1';

export function normalizeProfile(raw: unknown): FacultyProfile {
  const parsed = (raw && typeof raw === 'object' ? raw : {}) as Partial<FacultyProfile>;
  const parsedAbout = parsed.about ?? ({} as Partial<FacultyProfile['about']>);
  const parsedResearch = parsed.research ?? ({} as Partial<FacultyProfile['research']>);

  return {
    identity: { ...DEFAULT_PROFILE.identity, ...(parsed.identity ?? {}) },
    about: {
      biography: Array.isArray(parsedAbout.biography)
        ? parsedAbout.biography
        : DEFAULT_PROFILE.about.biography,
      teachingPhilosophy:
        typeof parsedAbout.teachingPhilosophy === 'string'
          ? parsedAbout.teachingPhilosophy
          : DEFAULT_PROFILE.about.teachingPhilosophy,
      education: Array.isArray(parsedAbout.education)
        ? parsedAbout.education
        : DEFAULT_PROFILE.about.education,
      expertise: Array.isArray(parsedAbout.expertise)
        ? parsedAbout.expertise
        : DEFAULT_PROFILE.about.expertise,
    },
    research: {
      overview:
        typeof parsedResearch.overview === 'string'
          ? parsedResearch.overview
          : DEFAULT_PROFILE.research.overview,
      interests: Array.isArray(parsedResearch.interests)
        ? parsedResearch.interests
        : DEFAULT_PROFILE.research.interests,
      specializations: Array.isArray(parsedResearch.specializations)
        ? parsedResearch.specializations
        : DEFAULT_PROFILE.research.specializations,
      projects: Array.isArray(parsedResearch.projects)
        ? parsedResearch.projects
        : DEFAULT_PROFILE.research.projects,
      contributions: Array.isArray(parsedResearch.contributions)
        ? parsedResearch.contributions
        : DEFAULT_PROFILE.research.contributions,
    },
    contact: { ...DEFAULT_PROFILE.contact, ...(parsed.contact ?? {}) },
    stats: Array.isArray(parsed.stats) ? parsed.stats : DEFAULT_PROFILE.stats,
    experience: Array.isArray(parsed.experience) ? parsed.experience : DEFAULT_PROFILE.experience,
    publications: Array.isArray(parsed.publications) ? parsed.publications : DEFAULT_PROFILE.publications,
    achievements: Array.isArray(parsed.achievements) ? parsed.achievements : DEFAULT_PROFILE.achievements,
    gallery: Array.isArray(parsed.gallery) ? parsed.gallery : DEFAULT_PROFILE.gallery,
  };
}

export function loadStoredProfile(): FacultyProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return normalizeProfile(JSON.parse(raw));
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveStoredProfile(profile: FacultyProfile): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
