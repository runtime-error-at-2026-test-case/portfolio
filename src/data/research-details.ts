import type { ResearchDetail } from './types';

// Owner-verified detail per project slug (SRS FR-04). Empty until facts are supplied; nothing is invented.
// Results are published only with `results.verified: true`.
export const researchDetails: Record<string, ResearchDetail> = {
  'bangla-handwritten-character-recognition': {},
  'resse-unet': {},
  'brain-tumor-analysis': {},
};
