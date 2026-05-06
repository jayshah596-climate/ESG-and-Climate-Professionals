// Core data types for the ESG & Climate Portfolio Hub

export type ExperienceLevel = 'Junior' | 'Mid-Level' | 'Senior' | 'Principal' | 'Executive';

export type ESGDomain =
  | 'Climate Risk'
  | 'Sustainable Finance'
  | 'Carbon Markets'
  | 'ESG Reporting'
  | 'Nature & Biodiversity'
  | 'Climate Tech'
  | 'Net Zero Strategy'
  | 'Sustainable Infrastructure'
  | 'Climate Data & Analytics';

export type Region =
  | 'Europe'
  | 'North America'
  | 'Asia Pacific'
  | 'Latin America'
  | 'Middle East & Africa'
  | 'Global';

export type ESGFramework =
  | 'TCFD'
  | 'ISSB'
  | 'GRI'
  | 'SASB'
  | 'EU Taxonomy'
  | 'CSRD'
  | 'CDP'
  | 'TNFD'
  | 'SBTi'
  | 'PRI';

export type ImpactArea =
  | 'Mitigation'
  | 'Adaptation'
  | 'Biodiversity'
  | 'Just Transition'
  | 'Circular Economy'
  | 'Water Security';

export type Industry =
  | 'Energy'
  | 'Finance'
  | 'Infrastructure'
  | 'Maritime'
  | 'Agriculture'
  | 'Real Estate'
  | 'Technology'
  | 'Manufacturing'
  | 'Consulting'
  | 'Public Sector';

export interface ExperienceEntry {
  role: string;
  organization: string;
  startYear: number;
  endYear: number | string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  outcome: string;
  tags: string[];
}

export interface Profile {
  id: string;
  name: string;
  title: string;
  bio: string;
  fullBio: string;
  location: string;
  region: Region;
  esgDomain: ESGDomain;
  experienceLevel: ExperienceLevel;
  skills: string[];
  frameworks: ESGFramework[];
  impactAreas: ImpactArea[];
  industries: Industry[];
  experience: ExperienceEntry[];
  projects: Project[];
  links: {
    portfolio?: string;
    linkedin?: string;
    github?: string;
    cv?: string;
  };
  image: string;
  featured: boolean;
  joinedDate: string;
}

export interface FilterState {
  search: string;
  domain: ESGDomain | '';
  level: ExperienceLevel | '';
  region: Region | '';
  framework: ESGFramework | '';
  impactArea: ImpactArea | '';
  industry: Industry | '';
}

export interface SubmissionFormData {
  name: string;
  role: string;
  esgDomain: string;
  bio: string;
  portfolio: string;
  linkedin: string;
  location: string;
  image: string;
}
