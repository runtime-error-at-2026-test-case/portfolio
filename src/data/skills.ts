import type { SkillGroup } from './types';

// FR-08 technical skills, grouped per SRS §3.8 / ROADMAP P1.
// Source: owner-approved CV `public/cv/mashiyat_zahir_sudha-resume.pdf` ("Skills" section), read 18 Dec 2026.
// Items and their grouping are copied from the CV as written; nothing added.
// The research skill tags in `profile.ts` (`skills`) are kept separately and unchanged.
export const technicalSkills: SkillGroup[] = [
  { group: 'Languages', items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'PHP', 'SQL'] },
  { group: 'Web & frameworks', items: ['HTML', 'CSS', 'Django', 'Laravel', 'React', 'RESTful APIs'] },
  { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'WordPress'] },
  { group: 'Machine learning', items: ['PyTorch', 'TensorFlow'] },
  {
    group: 'Testing & QA',
    items: ['Manual testing', 'Functional and regression testing', 'API testing', 'User acceptance testing (UAT)', 'Defect tracking'],
  },
  { group: 'Tools', items: ['Jira', 'Postman', 'Git', 'GitHub', 'draw.io', 'LaTeX', 'Microsoft Office'] },
];
