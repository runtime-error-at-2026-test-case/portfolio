import { profile } from './profile';
import type { SocialLink } from './types';

// Derived from profile.ts; entries with blank values are dropped (never show dead links).
const candidates: SocialLink[] = [
  { id: 'email', label: 'Email', href: profile.email ? `mailto:${profile.email}` : '' },
  { id: 'github', label: 'GitHub', href: profile.github },
  { id: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  { id: 'scholar', label: 'Google Scholar', href: profile.scholar },
];

export const socialLinks: SocialLink[] = candidates.filter((l) => l.href.trim() !== '');
