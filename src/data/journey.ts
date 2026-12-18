import type { EducationDetail, ExperienceDetail } from './types';

// Source: owner-approved CV `public/cv/mashiyat_zahir_sudha-resume.pdf` (ROADMAP phase 2, P2).
// Keyed by the `organization` string of the matching entry in `profile.ts` (that file is frozen).

export const experienceDetails: ExperienceDetail[] = [
  {
    organization: 'Dream71 Bangladesh Ltd.',
    dates: '17 June 2026 – 17 October 2026',
    responsibilities: [
      'Executed manual, functional, regression and API (Postman) testing on live government and enterprise web applications, logged reproducible defects in Jira, and wrote MySQL queries to verify data.',
      'Designed UI/UX mockups and process-flow diagrams in draw.io, and communicated directly with clients to gather feedback, relaying it with business logic to developers during User Acceptance Testing (UAT).',
    ],
  },
  {
    organization: 'CoderPals',
    dates: '1 May 2024 – 30 June 2025',
    responsibilities: [
      'Taught block-based programming (ScratchJr, Scratch, Code.org) to children, building their logic and problem-solving skills.',
      'Guided students in building their own interactive games, explaining concepts in clear, age-appropriate language.',
    ],
  },
];

export const educationDetails: EducationDetail[] = [
  {
    organization: 'Rajshahi University of Engineering & Technology',
    qualification: 'Bachelor of Science (B.Sc.)',
    graduationYear: '2025',
  },
];

export const experienceDetailFor = (organization: string) =>
  experienceDetails.find((d) => d.organization === organization);

export const educationDetailFor = (organization: string) =>
  educationDetails.find((d) => d.organization === organization);
