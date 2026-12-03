import type { Publication, PublicationStatus } from './types';

// Add ONLY owner-verified entries. Empty = the Publications section stays hidden on the home page
// and the /publications/ page shows a truthful empty state. See docs/INPUTS-NEEDED.md #10.
export const publications: Publication[] = [];

export const statusLabels: Record<PublicationStatus, string> = {
  published: 'Published',
  accepted: 'Accepted',
  'under-review': 'Under review',
  submitted: 'Submitted',
  'in-preparation': 'In preparation',
};

export const hasPublications = publications.length > 0;
