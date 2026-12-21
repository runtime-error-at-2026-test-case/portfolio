import type { ContestParticipation, ProgrammingProfile } from './types';

// Source: owner-approved CV ("Competitions" and "Competitive programming history").
// Handles are shown as text; profile links stay off until the owner confirms them (INPUTS #8).
// Ratings and solved counts change over time and are not published.
export const contests: ContestParticipation[] = [
  { contest: 'ICPC', years: ['2020', '2021', '2022', '2023'] },
  { contest: 'National Collegiate Programming Contest (NCPC)', years: ['2021', '2023'] },
  { contest: "National Girls' Programming Contest", years: ['2021', '2022'] },
  { contest: "Ada Lovelace National Girls' Programming Contest", years: ['2021', '2022'] },
];

export const programmingProfiles: ProgrammingProfile[] = [
  { platform: 'Codeforces', handle: '_Seeker__' },
  { platform: 'AtCoder', handle: 'Sudha_19' },
  { platform: 'Beecrowd', handle: 'SUDHA_19' },
  { platform: 'Toph', handle: 'Sudha_19' },
  { platform: 'VJudge', handle: 'Sudha_1903029' },
  { platform: 'LeetCode', handle: '_seeker__' },
];
