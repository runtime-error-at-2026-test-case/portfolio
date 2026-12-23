export const profile = {
  name: 'Mashiyat Zahir Sudha',
  role: 'Computer Science and Engineering graduate · Emerging researcher',
  affiliation: 'Rajshahi University of Engineering & Technology (RUET)',
  location: 'Bangladesh',
  intro:
    'I am a computer science graduate interested in building reliable deep learning methods for visual recognition. My current research directions include Bangla handwritten character recognition and medical image analysis.',
  email: '',
  github: '',
  linkedin: '',
  scholar: '',
  cvPath: '/cv/mashiyat_zahir_sudha-resume.pdf',
};

export const researchInterests = [
  {
    number: '01',
    title: 'Computer vision',
    description: 'Visual recognition methods for handwritten text and medical imagery.',
    topics: ['Image understanding', 'Visual recognition'],
  },
  {
    number: '02',
    title: 'Deep learning',
    description: 'Neural architectures that combine useful features across multiple stages and scales.',
    topics: ['Convolutional networks', 'Attention mechanisms'],
  },
  {
    number: '03',
    title: 'Bangla OCR',
    description: 'Recognition of handwritten Bangla characters, including challenging isolated-character classes.',
    topics: ['Handwriting recognition', 'Multi-stage models'],
  },
  {
    number: '04',
    title: 'Medical image analysis',
    description: 'Segmentation and classification workflows for biomedical image data.',
    topics: ['Segmentation', 'Patient-level evaluation'],
  },
  {
    number: '05',
    title: 'Bangla sign language',
    description: 'Recognising Bangla signs from a webcam in real time, starting from methods tested on American Sign Language. Work in progress.',
    topics: ['MediaPipe landmarks', 'CNN-Transformer', 'Bidirectional LSTM', 'Transfer learning', 'PyTorch', 'OpenCV'],
  },
];

export const projects = [
  {
    slug: 'bangla-handwritten-character-recognition',
    number: '01',
    category: 'Computer vision · OCR',
    title: 'Bangla handwritten character recognition',
    summary:
      'A multi-stage deep learning direction for isolated Bangla character recognition, exploring multi-kernel feature extraction, feature fusion, and attention.',
    dataset: 'BanglaLekha-Isolated',
    methods: ['Multi-stage CNN', 'Multi-kernel branches', 'Feature fusion', 'Attention'],
  },
  {
    slug: 'resse-unet',
    number: '02',
    category: 'Computer vision · OCR',
    title: 'ResSE-U-Net',
    summary:
      'An architecture study for Bangla handwritten character recognition using residual and attention-related components.',
    dataset: '',
    methods: ['U-Net-inspired design', 'Residual components', 'Attention'],
  },
  {
    slug: 'brain-tumor-analysis',
    number: '03',
    category: 'Medical image analysis',
    title: 'Brain tumor image analysis',
    summary:
      'A medical image analysis workflow combining U-Net-based segmentation with ResNet and squeeze-and-excitation components for classification.',
    dataset: 'Cheng dataset',
    methods: ['U-Net segmentation', 'ResNet', 'Squeeze-and-excitation', 'Patient-grouped splits'],
  },
];

export const experience = [
  {
    period: 'Jun – Oct 2026',
    organization: 'Dream71 Bangladesh Ltd.',
    role: 'Software Engineer Intern · Quality Assurance',
  },
  {
    period: 'May 2024 – Jun 2025',
    organization: 'CoderPals',
    role: 'Coding Instructor',
  },
];

export const education = [
  {
    period: 'Graduate',
    organization: 'Rajshahi University of Engineering & Technology',
    degree: 'Computer Science and Engineering',
  },
];

export const skills = [
  { group: 'Research', items: ['Computer vision', 'Deep learning', 'OCR', 'Medical imaging'] },
  { group: 'Methods', items: ['CNNs', 'Attention', 'Image segmentation', 'Model evaluation'] },
];
