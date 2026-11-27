/**
 * Central portfolio data — written from Avinash's resume (Nov 2026) and technical portfolio.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Avinash Kumar Kashyap',
  displayName: 'Avinash Kashyap',
  firstName: 'AVINASH',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A KASHYAP ORIGINAL',
  role: 'Research Engineer',
  tagline: ['Research Engineer', 'Computer Vision', 'Physical AI', 'ML Systems'],
  intro:
    'I build perception systems end to end, from training the model to the GPU runtime that serves it. My work spans robust visual change reasoning, geometric and temporal perception, reproducible evaluation and multi-camera inference infrastructure.',
  location: 'Noida, India',
  email: 'avinashkumarkashyap594@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/avinash-kashyap-a8451122b',
    github: 'https://github.com/avinash064',
  },
  resumePdf: '/assets/Avinash_Kashyap_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Avinash Kashyap',
  },
  interests: [
    'Robust perception',
    'Physical AI',
    'Geometric & temporal vision',
    'Representation learning',
    'AI evaluation',
    'Efficient multi-task systems',
    'ML infrastructure',
    'Robot perception',
  ],
};

/** Short facts used by the hero, About and resume sections. */
export const highlights = {
  degree: 'B.S. Data Science & Engineering',
  primaryStack: 'PyTorch · TensorRT · DeepStream',
  focus: 'Computer Vision · Physical AI · ML Systems',
};

export const education = [
  {
    school: 'IISER Bhopal',
    place: 'Bhopal',
    degree: 'Bachelor of Science (B.S.) — Data Science and Engineering',
    period: '2021 – 2025',
    score: 'B.S. Thesis: deformable droplet tracking',
  },
];

export const experience = [
  {
    company: 'Bidaal Technology Pvt. Ltd.',
    role: 'ML/CV Engineer',
    place: 'India',
    period: 'May 2026 – Present',
    points: [
      'Architected and deployed an end-to-end fixed-camera Physical-AI monitoring system for skip-car operations and foreign-object detection, reusing one RF-DETR perception pass across semantic, unsupervised and physical-state reasoning branches.',
      'Designed multi-witness reasoning for robust physical change detection: local feature correspondence, SE(2)/Sim(2) motion, structural/Retinex evidence, robust calibration and context-conditioned normal references.',
      'Built Vision Inference Studio, a CV experimentation platform with typed workflow DAGs, heterogeneous model adapters, immutable benchmarks and packaged Linux and macOS releases.',
      'Built a Universal NVIDIA Inference Runtime for DeepStream/TensorRT reaching 115 FPS across four live streams with nvinfer p95 5.7 ms on an RTX 4050.',
      'Developed a memory-aware RF-DETR segmentation training system for 121,895 images and 1.5M annotations, cutting peak RAM from ~12 GB to 2.4 GB.',
    ],
  },
  {
    company: 'Wastefull Insights',
    role: 'ML/CV Engineer',
    place: 'Vadodara, India',
    period: 'Dec 2025 – May 2026',
    points: [
      'Developed real-time multi-class waste detection and segmentation pipelines with YOLO-based models, including fine-tuning on industrial datasets and systematic evaluation.',
      'Built automated annotation workflows and optimized deployment inference with ONNX and TensorRT.',
    ],
  },
  {
    company: 'Vinfotech',
    role: 'ML/CV Engineer (R&D)',
    place: 'Indore, India',
    period: 'Jul 2025 – Nov 2025',
    points: [
      'Built a production-grade CCTV face-recognition pipeline using graph-based clustering and learned projector networks to improve embedding discrimination.',
      'Developed and optimized YOLO- and diffusion-based CV pipelines with a focus on inference efficiency and deployment reliability.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'vision-inference-studio',
    title: 'Vision Inference Studio',
    year: '2026',
    genre: 'Desktop App • CV Platform • MLOps',
    logline: 'One reproducible desktop workflow for visual inference, data generation, training and deployment.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Electron', 'ONNX'],
    build: [
      'Typed React Flow canvas with backend graph validation, a model adapter registry and a bounded feature store. Supports detector → classifier and detector → SAM workflows, fan-out, fan-in and cached partial execution.',
      'Reproducible model lifecycle: fixed benchmark → experiment variants → immutable recipe → resumable auto-annotation → dataset snapshot → training → registered checkpoint → validated deployment export.',
    ],
    features: [
      'YOLO, RF-DETR, RT-DETR, DINOv3, Grounding DINO, SAM-family, OCR and generic ONNX',
      'Auto-annotation with canonical, COCO and YOLO export plus checksums',
      'Provider-neutral Local / GCS / S3 storage',
      'DeepStream export checked against the source model',
      'Versioned installers for Linux and Apple Silicon macOS',
    ],
    metrics: [
      { value: '0.7.11', label: 'public Linux release' },
      { value: '355', label: 'backend tests passing' },
      { value: '8+', label: 'model families supported' },
      { value: '2', label: 'platforms shipped' },
    ],
    github: 'https://github.com/avinash064/vision-inference-studio-releases',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'nvidia-runtime',
    title: 'Universal NVIDIA Inference Runtime',
    year: '2026',
    genre: 'ML Systems • GPU • Streaming',
    logline: 'Compiles declarative pipeline YAML into hardware-specific, multi-stream DeepStream/TensorRT graphs.',
    stack: ['C++', 'Python', 'DeepStream', 'TensorRT', 'GStreamer'],
    build: [
      'Compiles declarative pipeline YAML into hardware-specific multi-stream graphs and caches TensorRT engines by model, runtime and device identity.',
      'Handles static and dynamic RTSP sources with per-camera health, isolates source failures and adds or removes cameras without restarting the pipeline.',
    ],
    features: [
      'Declarative pipeline compiler',
      'Keyed TensorRT engine cache',
      'RTSP lifecycle and reconnect',
      'Dynamic source add / remove',
      'Normalized metadata and structured logging',
    ],
    metrics: [
      { value: '115 FPS', label: 'across four live streams' },
      { value: '5.7 ms', label: 'nvinfer p95 latency' },
      { value: 'RTX 4050', label: 'laptop GPU' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'tenants',
  },
  {
    id: 'physical-ai-monitoring',
    title: 'Physical-AI Camera Monitoring',
    year: '2026',
    genre: 'Physical AI • Change Detection • Production',
    logline: 'Auditable physical observations from fixed industrial cameras, from one shared perception pass.',
    stack: ['PyTorch', 'RF-DETR', 'RT-DETR', 'OpenCV', 'Parquet'],
    build: [
      'Runs exactly one RF-DETR forward pass per frame and shares it across independent person, foreign-object and geometry consumers, so new checks add no extra backbone cost.',
      'Separates semantic explanation, unsupervised feature change, physical geometry and local-normal context before calibrated fusion. Reference banks are immutable during inference and promoted with validation and rollback.',
    ],
    features: [
      'Whitened Mahalanobis feature residuals',
      'Hungarian tracking and temporal confirmation',
      'Bayesian persistence model for alerts',
      'Robust local normal references (median / MAD)',
      'Nuisance suppression for water and lighting changes',
    ],
    metrics: [
      { value: '1', label: 'shared forward pass, many consumers' },
      { value: '32–36%', label: 'latency cut from parallel decode' },
      { value: '~1.5 GB', label: 'peak GPU per process' },
    ],
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'rf-detr-training',
    title: 'Memory-Aware RF-DETR Training',
    year: '2026',
    genre: 'Training Systems • Transformers',
    logline: 'Training a segmentation transformer on a 5 GB COCO corpus without running out of host memory.',
    stack: ['PyTorch', 'RF-DETR', 'COCO', 'Python'],
    build: [
      'A cooperative streaming, chunked annotation pipeline limits host memory and coordinates data loading with VRAM-aware batching.',
      'Root-caused a silent DETR criterion bug: a missing group_detr=13 in SetCriterion made 1,300 queries match as one group. Eleven failure modes are documented in a technical manuscript.',
    ],
    features: [
      'Streaming / chunked COCO annotation loading',
      'VRAM-aware batching',
      'Fixes for file-descriptor and shared-memory leaks',
      'RFDETRSegNano, 33.3M parameters',
    ],
    metrics: [
      { value: '121,895', label: 'images' },
      { value: '1.51M', label: 'annotations' },
      { value: '12 → 2.4 GB', label: 'peak host RAM' },
      { value: '11', label: 'failure modes documented' },
    ],
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'tenants',
  },
  {
    id: 'tespor',
    title: 'TeSPoR',
    year: '2026',
    genre: 'Research • Tracking • Biomedical',
    logline: 'Temporally smoothened polygon regression for tracking deformable blood droplets.',
    stack: ['PyTorch', 'ResNet-18', 'GRU'],
    build: [
      'EWOD blood droplets deform as they move, so a bounding box is not enough. ResNet-18 features feed centroid and 64-vertex polygon regression branches, with GRU temporal smoothing and composite contour losses.',
      'Enables morphodynamic measurements such as centroid velocity, vertex motion, area and eccentricity. First-author manuscript submitted to IEEE Sensors Journal (Nov 2026).',
    ],
    features: [
      '64-vertex polygon contour regression',
      'GRU temporal smoothing',
      '15,436 annotated images from 2,564 hand-labeled 800 FPS frames',
      'B.S. thesis work at IISER Bhopal',
    ],
    metrics: [
      { value: '98.3%', label: 'mAP50' },
      { value: '0.82', label: 'mIoU' },
      { value: '0.87', label: 'Dice' },
      { value: '~33 FPS', label: 'tracking speed' },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'public-release',
    title: 'Shipped Public Software',
    org: 'Vision Inference Studio',
    detail: 'Versioned Linux and Apple Silicon macOS releases with release notes and SHA-256 checksums.',
    laurel: 'Public Release',
    link: 'https://github.com/avinash064/vision-inference-studio-releases',
  },
  {
    id: 'first-author',
    title: 'First-Author Manuscript',
    org: 'IEEE Sensors Journal',
    detail: 'TeSPoR, deformable droplet tracking, submitted November 2026.',
    laurel: 'Research',
  },
  {
    id: 'ram',
    title: '5× Less Memory',
    org: 'RF-DETR training',
    detail: 'Peak host RAM cut from an estimated ~12 GB out-of-memory path to 2.4 GB.',
    laurel: 'Systems',
  },
  {
    id: 'realtime',
    title: '115 FPS, 4 Live Streams',
    org: 'NVIDIA Inference Runtime',
    detail: 'nvinfer p95 of 5.7 ms on a single RTX 4050 laptop GPU.',
    laurel: 'Real-Time',
  },
  {
    id: 'internships',
    title: 'Three Research Internships',
    org: 'IISER Bhopal',
    detail: 'ASIP Lab, GeoAI4Cities Lab and i-Lab: signal processing, 3D LiDAR segmentation and medical imaging.',
    laurel: 'Research Labs',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Duke University', name: 'LLMOps' },
  { issuer: 'CU Boulder', name: 'Deep Learning for Computer Vision' },
  { issuer: 'CU Boulder', name: 'Modern AI Models for Vision & Multimodal Systems' },
  { issuer: 'IAI', name: 'Student Member, Institute of Actuaries of India' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'vision',
    title: 'Vision & Physical AI',
    subtitle: 'Models and methods',
    skills: [
      { name: 'RF-DETR', mono: 'Rf', note: 'Primary' },
      { name: 'RT-DETR', mono: 'Rt' },
      { name: 'YOLO', mono: 'Yo' },
      { name: 'DINOv3', mono: 'Dv' },
      { name: 'SAM-family', mono: 'Sa' },
      { name: 'Tracking', mono: 'Tr' },
      { name: 'Change detection', mono: 'Cd' },
      { name: 'Geometric correspondence', mono: 'Gc' },
    ],
  },
  {
    id: 'ml',
    title: 'Evaluation & ML',
    subtitle: 'Measure before you optimize',
    skills: [
      { name: 'PyTorch', mono: 'Pt' },
      { name: 'Transformers', mono: 'Tf' },
      { name: 'Calibration', mono: 'Ca' },
      { name: 'Ablation design', mono: 'Ab' },
      { name: 'Representation analysis', mono: 'Ra' },
      { name: 'Robust statistics', mono: 'Rs' },
    ],
  },
  {
    id: 'systems',
    title: 'ML Systems',
    subtitle: 'From GPU to product',
    skills: [
      { name: 'DeepStream', mono: 'Ds' },
      { name: 'TensorRT', mono: 'Trt' },
      { name: 'GStreamer', mono: 'Gs' },
      { name: 'ONNX Runtime', mono: 'Ox' },
      { name: 'Docker', mono: 'Dk' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'GPU/RAM profiling', mono: 'Pf' },
    ],
  },
  {
    id: 'apps',
    title: 'Apps & Data',
    subtitle: 'Shipping the tools',
    skills: [
      { name: 'React / TypeScript', mono: 'Re' },
      { name: 'Electron', mono: 'El' },
      { name: 'WebSockets', mono: 'Ws' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'FAISS', mono: 'Fs' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Python first',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'C++', mono: 'C+' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'Bash', mono: 'Sh' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects and experience.
 */
export const skillEvidence: Record<string, string[]> = {
  'RF-DETR': ['Physical-AI Camera Monitoring', 'Memory-Aware RF-DETR Training', 'Vision Inference Studio'],
  'RT-DETR': ['Physical-AI Camera Monitoring', 'Vision Inference Studio'],
  YOLO: ['Wastefull Insights', 'Vinfotech', 'Vision Inference Studio'],
  DINOv3: ['Vision Inference Studio', 'Representation research'],
  'SAM-family': ['Vision Inference Studio', 'SAM adapter on Apple Silicon'],
  Tracking: ['TeSPoR', 'Physical-AI Camera Monitoring'],
  'Change detection': ['Physical-AI Camera Monitoring'],
  'Geometric correspondence': ['Physical-AI Camera Monitoring'],
  PyTorch: ['TeSPoR', 'Memory-Aware RF-DETR Training'],
  Calibration: ['Physical-AI Camera Monitoring'],
  'Robust statistics': ['Physical-AI Camera Monitoring'],
  DeepStream: ['Universal NVIDIA Inference Runtime'],
  TensorRT: ['Universal NVIDIA Inference Runtime', 'Wastefull Insights'],
  GStreamer: ['Universal NVIDIA Inference Runtime'],
  'ONNX Runtime': ['Vision Inference Studio', 'Wastefull Insights'],
  FastAPI: ['Vision Inference Studio'],
  'GPU/RAM profiling': ['Memory-Aware RF-DETR Training'],
  'React / TypeScript': ['Vision Inference Studio'],
  Electron: ['Vision Inference Studio'],
  Python: ['Every project'],
  'C++': ['Universal NVIDIA Inference Runtime'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Lab Years',
    period: '2021 – 2025',
    synopsis: 'B.S. in Data Science and Engineering at IISER Bhopal, with three research internships along the way.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Medical Imager',
        description: 'i-Lab, IISER Bhopal: deep-learning pipelines for medical image classification and U-Net/OpenCV segmentation.',
        tags: ['U-Net', 'Medical AI'],
        runtime: 'May – Dec 2023',
        palette: crimson,
      },
      {
        code: 'S01 E02',
        title: 'Into 3D',
        description: 'GeoAI4Cities Lab: PointNeXt-based LiDAR semantic segmentation and density-aware processing on large point clouds.',
        tags: ['PointNeXt', 'LiDAR'],
        runtime: 'May – Jul 2024',
        palette: ocean,
      },
      {
        code: 'S01 E03',
        title: 'Signals & Images',
        description: 'ASIP Lab: CNN-based experimental pipelines for biomedical and industrial datasets.',
        tags: ['Signal processing', 'CNN'],
        runtime: 'Dec 2024 – Feb 2025',
        palette: jade,
      },
      {
        code: 'S01 E04',
        title: 'The Thesis',
        description: 'Deep-learning motion tracking of deformable EWOD blood droplets with polygon contours and temporal modelling.',
        tags: ['B.S. Thesis', 'Tracking'],
        runtime: '2025',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Into Industry',
    period: '2025 – 2026',
    synopsis: 'Applied computer vision in production: face recognition, then industrial waste detection.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Recognizer',
        description: 'Vinfotech R&D: a production CCTV face-recognition pipeline with graph-based clustering and learned projectors.',
        tags: ['Face recognition', 'YOLO', 'Diffusion'],
        runtime: 'Jul – Nov 2025',
        palette: amber,
      },
      {
        code: 'S02 E02',
        title: 'The Deployer',
        description: 'Wastefull Insights: real-time waste detection and segmentation, auto-annotation and ONNX/TensorRT deployment.',
        tags: ['YOLO', 'TensorRT', 'ONNX'],
        runtime: 'Dec 2025 – May 2026',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Physical AI',
    period: '2026 – Present',
    synopsis: 'At Bidaal Technology: perception systems, inference infrastructure and the tools to build them.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'One Forward Pass',
        description: 'A fixed-camera Physical-AI monitoring system that shares one RF-DETR pass across every downstream check.',
        tags: ['RF-DETR', 'Change detection'],
        runtime: 'May 2026 – Present',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'The Runtime',
        description: 'Universal NVIDIA Inference Runtime: 115 FPS across four live streams on a laptop GPU.',
        tags: ['DeepStream', 'TensorRT'],
        runtime: '2026',
        palette: jade,
      },
      {
        code: 'S03 E03',
        title: 'The Studio',
        description: 'Vision Inference Studio ships publicly for Linux and Apple Silicon macOS.',
        tags: ['Electron', 'FastAPI', 'React'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S03 E04',
        title: 'The Paper',
        description: 'TeSPoR submitted to IEEE Sensors Journal as first author.',
        tags: ['Research', 'IEEE'],
        runtime: 'Nov 2026',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Research engineer and senior ML roles in robust perception, Physical AI and ML systems.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Next Chapter',
        description: 'Robust perception, geometric and temporal vision, representation learning and robot perception.',
        tags: ['Research Engineer', 'Physical AI', 'ML Systems'],
        runtime: 'In production',
        palette: amber,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Public release', title: 'Vision Studio', detail: 'Linux 0.7.11 • macOS 0.7.10', palette: ocean },
  { label: 'Real-time', title: '115 FPS', detail: '4 live streams • p95 5.7 ms', palette: jade },
  { label: 'Memory win', title: '12 → 2.4 GB', detail: 'RF-DETR training host RAM', palette: amber },
  { label: 'Research', title: 'TeSPoR', detail: 'First author • IEEE Sensors Journal', palette: violet },
  { label: 'Scale', title: '1.51M', detail: 'annotations in one training corpus', palette: crimson },
  { label: 'Efficiency', title: 'One Forward', detail: 'Shared RF-DETR pass, many consumers', palette: ocean },
  { label: 'Debugging', title: 'group_detr=13', detail: 'A silent DETR matching bug, found and fixed', palette: amber },
  { label: 'Tests', title: '355 passing', detail: 'Vision Studio backend', palette: jade },
  { label: 'Labs', title: '3 Internships', detail: 'IISER Bhopal', palette: crimson },
  { label: 'Next', title: 'Physical AI', detail: 'Robust perception & ML systems', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.S. · IISER Bhopal',
    lines: ['Data Science and Engineering', 'Thesis: deformable droplet tracking'],
    chips: ['2025'],
  },
  {
    kicker: 'Skills',
    title: 'Model to metal.',
    lines: ['RF-DETR, RT-DETR, YOLO, DINOv3, SAM · PyTorch', 'DeepStream, TensorRT, GStreamer, ONNX · Python, C++'],
    chips: ['PyTorch', 'RF-DETR', 'TensorRT', 'DeepStream', 'C++'],
  },
  {
    kicker: 'Experience',
    title: 'Three Studios',
    lines: ['Bidaal Technology · May 2026 – Present', 'Wastefull Insights · Dec 2025 – May 2026', 'Vinfotech · Jul 2025 – Nov 2025'],
  },
  {
    kicker: 'Projects',
    title: `${projects.length} Originals`,
    lines: ['Vision Inference Studio — public desktop release', 'NVIDIA Runtime — 115 FPS on four live streams', 'RF-DETR training — 12 GB → 2.4 GB RAM'],
  },
  {
    kicker: 'Research',
    title: 'TeSPoR',
    lines: ['First-author manuscript, IEEE Sensors Journal', 'mAP50 98.3% · mIoU 0.82 · Dice 0.87'],
  },
  {
    kicker: 'Current mission',
    title: 'Now building',
    lines: ['Robust perception · Physical AI · ML systems'],
  },
];

export type ProfileId = 'avinash' | 'recruiter' | 'researcher' | 'engineer';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'avinash',
    name: 'Avinash',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, highlights & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'researcher',
    name: 'Researcher',
    blurb: 'Projects & research first',
    color: '#b98bff',
    order: ['originals', 'moments', 'journey', 'skills', 'about', 'picks', 'story'],
  },
  {
    id: 'engineer',
    name: 'Engineer',
    blurb: 'Systems, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'picks', 'journey', 'moments', 'about', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Profile & focus', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'Highlights', meta: `${achievements.length} Moments • ${certifications.length} Credentials`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
