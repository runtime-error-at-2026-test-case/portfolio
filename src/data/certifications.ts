import type { Certification } from './types';

// Only owner-supplied, certificate-verified entries (certificates shared 18 Dec 2026).
// Certificate serial numbers are intentionally not published.
export const certifications: Certification[] = [
  {
    title: 'Python (Django) — 80-hour training',
    issuer: 'EDGE Project, Bangladesh Computer Council (ICT Division) · Department of CSE, RUET',
    date: 'May 2024 – Feb 2025',
    detail: 'Digital Skills for Students programme under the Enhancing Digital Government and Economy (EDGE) project. Certificate issued 17 Feb 2025.',
  },
  // Added 21 Dec 2026 from the owner-approved CV (no date given there).
  {
    title: 'Bootcamp — Cython Programming; DSA with C++ and Python',
    issuer: 'BongoDev',
  },
];
