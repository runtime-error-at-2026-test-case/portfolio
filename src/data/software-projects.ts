import type { SoftwareProject } from './types';

// FR-06 software projects (SRS §3.6, ROADMAP phase 2 P3).
// Source: owner-approved CV `public/cv/mashiyat_zahir_sudha-resume.pdf` ("Project Details"), read 19 Dec 2026.
// The name "Tidal" comes from SRS §3.6 ("Tidal - Full-stack social media application"); the CV calls it
// "Full-Stack Social Media Application". Descriptions, stacks and features are condensed from the CV; nothing added.
// No repository or live links: the CV shows only "github-link" placeholders, and the owner has not given URLs (INPUTS #12).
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
    name: 'Tidal — full-stack social media application',
    summary:
      'A full-stack web application with a Laravel RESTful API backend and a React.js frontend, with the whole application stack deployed.',
    stack: ['Laravel', 'React.js', 'REST API', 'JWT', 'Cloudinary', 'Tailwind CSS'],
    features: [
      'JWT authentication',
      'Polymorphic like and comment system',
      'Image uploads with Cloudinary',
      'Responsive UI built with Tailwind CSS',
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
  {
    name: 'Real-Time Sign Language Detection System',
    summary: 'A machine learning application that converts sign language to text instantly, for easier communication over live video.',
    stack: ['Python', 'LSTM', 'OpenCV', 'MediaPipe'],
    features: ['MediaPipe hand tracking and feature extraction', 'LSTM model for sign recognition', 'Real-time text output over live video'],
  },
];
