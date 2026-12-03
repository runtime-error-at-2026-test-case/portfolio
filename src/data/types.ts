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
