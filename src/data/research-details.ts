import type { ResearchDetail } from './types';

// Detail per project slug (SRS FR-04). Source: owner-approved CV ("Undergraduate Thesis" and "Research Project"),
// class count also in SRS 3.4. Nothing is invented; fields the CV does not cover stay unset and are hidden.
// The two OCR projects are separate efforts (SRS 3.4): never copy facts from one entry to the other.
// Results are published only with `results.verified: true`. Only `results` is gated, so never put a
// performance figure in any other field. Accuracy values wait for the owner (docs/INPUTS-NEEDED.md #9).
export const researchDetails: Record<string, ResearchDetail> = {
  'bangla-handwritten-character-recognition': {
    problem:
      'Recognising isolated handwritten Bangla characters across 84 character classes. This work was carried out as an undergraduate thesis.',
    dataset: 'BanglaLekha-Isolated: 84 classes and about 166,000 images.',
    preprocessing: 'Morphological preprocessing for noise reduction and feature enhancement.',
    method:
      'A deep convolutional neural network that combines multi-kernel branching, residual connections and squeeze-and-excitation (SE) attention blocks.',
    contributions: [
      'Developed a multi-stage CNN with multi-kernel branching, residual connections and SE attention for Bangla character recognition.',
      'Explored lightweight deployment for real-world OCR applications.',
    ],
    metrics: ['Test accuracy', 'F1-score', 'Confusion matrix', 'Class-wise metrics', 'Computational complexity analysis'],
    results: { verified: false, items: [] },
  },
  'resse-unet': {
    problem: 'Recognising handwritten Bangla characters from noisy handwritten data, with improved feature extraction.',
    dataset: 'BanglaLekha-Isolated: 84 classes and more than 140,000 images.',
    preprocessing: 'A pipeline of morphological operations (opening and closing) for noisy handwritten data.',
    method:
      'A hybrid CNN that combines residual learning, squeeze-and-excitation (SE) attention and a U-Net-style encoder-decoder. It has about 8.2 million parameters.',
    setup:
      'End-to-end training in TensorFlow/Keras with data augmentation, stratified splitting and AdamW optimization. Batch Normalization, Dropout and He initialization are used for training stability and efficiency.',
    contributions: [
      'Designed a hybrid architecture that joins residual learning, SE attention and a U-Net-style encoder-decoder.',
      'Developed a morphological preprocessing pipeline for noisy handwritten data.',
      'Implemented an end-to-end training system.',
    ],
    metrics: ['Validation accuracy'],
    results: { verified: false, items: [] },
  },
  'brain-tumor-analysis': {},
};
