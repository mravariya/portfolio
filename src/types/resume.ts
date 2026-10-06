export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface Person {
  name: string;
  headline: string;
  contact: ContactInfo;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  start: string; // ISO format: YYYY-MM
  end: string | null;
  current: boolean;
  highlights: string[];
}

export interface EducationItem {
  qualification: string;
  institution: string;
  start: string;
  end: string | null;
  current?: boolean;
  grade?: string;
  highlights?: string[];
}

export interface SkillsCatalog {
  computer_science_education: string[];
  learning_design: string[];
  technology: string[];
  hands_on_learning: string[];
  training_facilitation: string[];
  educational_technology: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: number;
}

export interface ResumeData {
  person: Person;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillsCatalog;
  certifications: CertificationItem[];
}

