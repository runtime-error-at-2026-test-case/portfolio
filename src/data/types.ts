// Typed content contracts (CLD §6). Additive: profile.ts keeps its existing exports.
export type PublicationStatus =
  | 'published'
  | 'accepted'
  | 'under-review'
  | 'submitted'
  | 'in-preparation';

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  status: PublicationStatus;
  /** Only set when the owner supplies a real, verified URL. */
  url?: string;
  doi?: string;
}

export interface SocialLink {
  id: 'email' | 'github' | 'linkedin' | 'scholar';
  label: string;
  href: string;
}

export interface Award {
  title: string;
  organizer: string;
  date: string; // display string, e.g. "16–17 Apr 2025"
  location?: string;
  description: string;
  /** Verified public source page. Optional: some awards are verified from the owner's certificate only. */
  url?: string;
  /** Link text for `url`; defaults to "Source: RUET CSE news" (the original entry's label). */
  sourceLabel?: string;
  /** How the entry was verified, e.g. "Certificate". Shown when there is no public URL. */
  evidence?: string;
}

/** Training and professional certificates (SRS FR-10). Verified from the owner's certificates. */
export interface Certification {
  title: string;
  issuer: string;
  /** Display string. Optional: some entries come from the CV, which gives no date. */
  date?: string;
  detail?: string;
}

/** Leadership, service and extracurricular roles (Journey page). */
export interface Activity {
  period: string;
  role: string;
  organization: string;
  description?: string;
}

export interface NewsItem {
  title: string;
  date: string;
  summary: string;
  url?: string;
}

// Research detail pages (SRS FR-04). Every field is optional: a section renders only when present.
export interface ResearchFigure {
  /** Path under public/, e.g. /images/research/<slug>/figure-01.png (owner-supplied). */
  src: string;
  alt: string;
  caption: string;
}

export interface ResearchTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ResearchResult {
  metric: string;
  value: string;
  /** e.g. "test split". */
  note?: string;
}

export interface ResearchLink {
  label: string;
  href: string;
}

export interface ResearchDetail {
  problem?: string;
  motivation?: string;
  contributions?: string[];
  dataset?: string;
  preprocessing?: string;
  method?: string;
  setup?: string;
  metrics?: string[];
  /** Rendered only when `verified` is true (owner-confirmed). */
  results?: { verified: boolean; items: ResearchResult[]; summary?: string };
  limitations?: string;
  futureWork?: string;
  figures?: ResearchFigure[];
  tables?: ResearchTable[];
  links?: ResearchLink[];
}

/** FR-08 technical skill category (source: owner-approved CV). */
export interface SkillGroup {
  group: string;
  items: string[];
}

/** FR-07 detail for a Journey experience entry (source: owner-approved CV). */
export interface ExperienceDetail {
  organization: string; // must equal the entry's `organization` in profile.ts
  dates?: string; // exact dates, display string
  responsibilities: string[];
}

/** FR-02/FR-07 detail for an education entry (source: owner-approved CV). */
export interface EducationDetail {
  organization: string; // must equal the entry's `organization` in profile.ts
  qualification?: string;
  graduationYear?: string;
}

/** FR-06 software (engineering) project, kept separate from research projects. */
export interface SoftwareProject {
  name: string;
  /** What the project is, in one or two sentences. */
  summary: string;
  stack: string[];
  features: string[];
  /** Only set when the owner supplies a real repository URL. */
  repoUrl?: string;
  /** Only set when the owner supplies a real, live deployment URL. */
  liveUrl?: string;
}

/** FR-09 competitive-programming contest participation (source: owner-approved CV). */
export interface ContestParticipation {
  contest: string;
  years: string[];
}

/** FR-09 judge/platform handle. `url` only when the owner confirms the profile link (INPUTS #8). */
export interface ProgrammingProfile {
  platform: string;
  handle: string;
  url?: string;
}
