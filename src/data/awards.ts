import type { Award } from './types';

// Only owner-supplied, source-verified entries.
export const awards: Award[] = [
  {
    title: 'Honorable Mention — National AI-Art-A-Thon 2025',
    organizer: 'Bangladesh Computer Council and ICT Division',
    date: '16–17 Apr 2025',
    location: 'Dhaka',
    description:
      'Team NOVELTY (RUET) received an Honorable Mention for creative and impactful AI design, reaching the final round of 20 teams from over 1,600 registered teams, as reported by the RUET CSE department.',
    url: 'https://www.cse.ruet.ac.bd/news-and-event/team-novelty-from-ruet-earns-honorable-mention-in-bangladeshs-first-national-ai-art-a-thon',
  },
  // Added 18 Dec 2026 from owner-supplied certificates (personal details such as roll and
  // registration numbers are intentionally not published).
  {
    title: 'Certificate of Excellence — National AI-Art-A-Thon',
    organizer: 'Department of Computer Science and Engineering, RUET',
    date: '24 Jun 2025',
    description:
      'Awarded by the Department of CSE for significant achievement in the National AI-Art-A-Thon (organized by BCC and UNDP), representing the department and Bangladesh.',
    evidence: 'Certificate',
  },
  {
    title: 'Second Runner-up — Regional Mathematical Olympiad 2019',
    organizer: '17th Bangladesh Mathematical Olympiad · Bangladesh Mathematical Olympiad Committee',
    date: '2019',
    description: 'Mymensingh Regional round, Higher Secondary category, representing Netrakona Government College.',
    evidence: 'Certificate',
  },
  {
    title: 'First Place in Science — Creative Talent Hunt 2018',
    organizer: 'Netrokona Sadar Upazila administration, Government of Bangladesh',
    date: '2018',
    location: 'Netrokona',
    description: 'Upazila-level Creative Talent Hunt (Srijonshil Medha Onneshon) 2018, Higher Secondary category, representing Netrokona Government College.',
    evidence: 'Certificate',
  },
  {
    title: 'Recognition — Countrywide Book-Reading Excellence Programme',
    organizer: 'Bishwo Shahitto Kendro',
    date: '2017',
    location: 'Netrokona',
    description: 'Recognised for achievement in the evaluation round of the national book-reading programme for school and college students, participating from Class XI at Netrokona Government College.',
    evidence: 'Certificate',
  },
];
