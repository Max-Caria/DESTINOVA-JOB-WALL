export interface Job {
  id: number | string;
  title_translated: string;
  title_official: string;
  organization: string;
  location: string;
  type: string;
  salary_range: string;
  tags: string[];
  posted_ago: string;
  destinova_tip: string;
  is_hot: boolean;
  source?: 'destinova' | 'linkedin' | 'indeed' | 'web';
  external_link?: string;
  is_premium?: boolean;
  // For saved drafts/jobs
  status?: 'published' | 'draft';
  created_at?: string;
}

export interface Candidate {
  id: number;
  name: string;
  role_target: string;
  experience_level: string;
  location: string;
  skills: string[];
  bio_short: string;
  available_from: string;
  verified: boolean;
}

export interface Experience {
  id: number | string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  id: number | string;
  degree: string;
  institution: string;
  year: string;
}

export interface UserProfile {
  id: string;
  role: 'talent' | 'dmo';
  name: string;
  email: string;
  // Subscription & Usage
  subscription_tier: 'free' | 'pro' | 'enterprise';
  usage_stats: {
    jobs_posted_month: number;
    web_searches_month: number;
  };
  // DMO specific
  organization?: string;
  my_jobs?: Job[];
  // Talent specific
  cv_file?: string;
  cv_template?: 'europass' | 'modern' | 'minimal';
  bio?: string;
  cover_letter?: string;
  skills?: string[];
  experience?: Experience[];
  education?: Education[];
  saved_jobs?: string[]; // IDs
}

export type UserType = 'talent' | 'dmo' | 'guest';