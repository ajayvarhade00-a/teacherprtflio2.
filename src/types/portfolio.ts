export type PublicationType = 'Journal Article' | 'Conference Paper' | 'Book Chapter' | 'Monograph';

export type AchievementCategory = 'Award' | 'Recognition' | 'Certification' | 'Academic Service';

export type GalleryCategory = 'Conference' | 'Seminar' | 'Workshop' | 'Campus Activity';

export interface AcademicStat {
  id: string;
  label: string;
  /** Numeric value for animated counter. Set to null to display the honest placeholder token. */
  value: number | null;
  suffix: string;
  placeholderDisplay: string;
  note: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  year: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  institution: string;
  department: string;
  period: string;
  isCurrent: boolean;
  summary: string;
  highlights: string[];
}

export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  role: string;
  fundingAgency: string;
  duration: string;
  status: string;
  description: string;
}

export interface PublicationItem {
  id: string;
  type: PublicationType;
  title: string;
  authors: string;
  venue: string;
  year: string;
  volumePages: string;
  doi: string;
  url: string;
  abstract: string;
}

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  title: string;
  organization: string;
  year: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  eventDate: string;
  venue: string;
  caption: string;
  imageUrl: string;
  aspect: 'wide' | 'standard';
}

export interface FacultyProfile {
  identity: {
    name: string;
    shortMark: string;
    designation: string;
    department: string;
    institution: string;
    qualifications: string;
    headline: string;
    introduction: string;
    portraitUrl: string;
    portraitAlt: string;
    cvUrl: string;
  };
  stats: AcademicStat[];
  about: {
    biography: string[];
    teachingPhilosophy: string;
    education: EducationItem[];
    expertise: string[];
  };
  experience: ExperienceItem[];
  research: {
    overview: string;
    interests: ResearchInterest[];
    specializations: string[];
    projects: ResearchProject[];
    contributions: string[];
  };
  publications: PublicationItem[];
  achievements: AchievementItem[];
  gallery: GalleryItem[];
  contact: {
    email: string;
    phone: string;
    address: string;
    officeHours: string;
    linkedinUrl: string;
    googleScholarUrl: string;
    orcidUrl: string;
    scopusUrl: string;
  };
}
