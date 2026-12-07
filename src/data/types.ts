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
  /** Verified source page. */
  url: string;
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
