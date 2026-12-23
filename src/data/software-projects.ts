import type { SoftwareProject } from './types';

// FR-06 software projects (SRS §3.6, ROADMAP phase 2 P3).
// Source: owner-approved CV `public/cv/mashiyat_zahir_sudha-resume.pdf` ("Project Details"), read 19 Dec 2026.
// Descriptions, stacks and features are condensed from the CV; nothing added.
// "Tidal" (SRS §3.6; the CV's "Full-Stack Social Media Application") is an earlier version of Cosmos, so it is not
// listed separately (owner, 23 Dec 2026).
// Links appear only where the owner gave a URL (Letstalk); the CV shows only "github-link" placeholders (INPUTS #12).
// SRS §3.6 also lists Hall Dining Management System and Android bKash Clone; they are not on the CV, so they are
// left out until the owner describes them.
// Cosmos: source is the owner's technical report (COSMOS-TECHNICAL-REPORT.md, 23 Dec 2026), checked against the code.
// Its live link waits for the owner's OK (INPUTS #33).
export const softwareProjects: SoftwareProject[] = [
  {
    name: 'Cosmos — private social network',
    summary:
      'A space-themed social network where posts are visible only to people connected by an accepted follow request. A React frontend talks to a separate Laravel API backed by PostgreSQL.',
    stack: ['React.js', 'React Query', 'Tailwind CSS', 'Laravel', 'Sanctum', 'PostgreSQL', 'Cloudinary', 'Docker'],
    features: [
      'Follow requests that can be accepted or declined, with post privacy enforced on the server',
      'Posts with up to 10 pictures, likes and nested comment replies',
      'Picture cropping, and removal of hidden photo details such as location before upload (except GIFs)',
      'Temporary login lock after repeated wrong passwords',
      'Layouts for phone, tablet and desktop; deployed on Vercel, Render and Neon',
    ],
  },
  {
    name: 'Food Waste Management System',
    summary: 'A full-stack web application with a React.js frontend and a Django REST framework backend.',
    stack: ['React.js', 'Django REST framework', 'JWT', 'OAuth 2.0', 'Cloudinary', 'Tailwind CSS'],
    features: [
      'Secure JWT authentication with OAuth 2.0',
      'Role-based access control for Donor, NGO and Admin users',
      'Donation management with full CRUD operations',
      'Cloudinary image uploads and dynamic dashboards',
    ],
  },
  {
    name: 'RUET Medical Center Web Portal',
    summary:
      'A full-stack doctor appointment and medicine information system for students, teachers and staff, using PHP and MySQL on the server side and HTML/CSS on the client side.',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS'],
    features: [
      'Grew from a single-user login to a secure, multi-user login system for students, teachers and staff',
      'Doctor appointments and medicine information',
      'Dynamic content and responsive design',
    ],
  },
  // Source: owner's Letstalk report (23 Dec 2026). Update the accuracy when a newer model is confirmed by the owner.
  {
    name: 'Letstalk — real-time sign language detection',
    summary:
      'A course project (CSE3200, in progress) that recognises signs from an ordinary webcam and shows them as captions. The first model covers American Sign Language; I am now working on Bangla Sign Language.',
    stack: ['Python', 'PyTorch', 'MediaPipe', 'OpenCV', 'CNN-Transformer', 'LSTM'],
    features: [
      'Works from MediaPipe body, hand and face landmarks instead of raw video, so it runs on a laptop CPU',
      'CNN-Transformer compared with an LSTM baseline, using 94,477 clips of 250 signs (Google ISLR dataset)',
      'Current accuracy on recorded clips: 60.3% top-1 and 78.4% top-5, for 3 signers kept out of training (LSTM baseline: 56.6% top-1)',
      'Detects where each sign starts and ends in live video, and shows a word only when the model is confident enough',
      'Can read captions aloud and learn from user corrections',
    ],
    repoUrl: 'https://github.com/runtime-error-at-2026-test-case/Letstalk',
  },
];
