export type ArtKey =
  | 'geo'
  | 'bio'
  | 'splat'
  | 'othello'
  | 'retina'
  | 'vision'
  | 'robot'
  | 'query'
  | 'data'
  | 'nlp'
  | 'paper'
  | 'federated';

export type FilterKey =
  | 'all'
  | 'research'
  | 'ai'
  | 'vision'
  | 'nlp'
  | 'systems'
  | 'web'
  | 'pubs'
  | 'about';

export type EntryKind = 'project' | 'publication' | 'preprint';

export interface PortfolioEntry {
  id: string;
  kind: EntryKind;
  name: string;
  cat: string;
  tags: string;
  status: string;
  cats: FilterKey[];
  blurb: string;
  desc: string;
  features: string[];
  art: ArtKey;
  /** Date range shown on project and publication pages. */
  period?: string;
  technologies?: string[];
  venue?: string;
  authors?: string[];
  link?: string;
  linkLabel?: string;
}

export const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'ALL' },
  { key: 'research', label: 'RESEARCH' },
  { key: 'ai', label: 'AI / ML' },
  { key: 'vision', label: 'VISION' },
  { key: 'nlp', label: 'NLP' },
  { key: 'systems', label: 'SYSTEMS' },
  { key: 'web', label: 'WEB' },
  { key: 'pubs', label: 'PUBLICATIONS' },
  { key: 'about', label: 'ABOUT' },
];

/** The single list of work — the home index, /projects and /publications all read from it. */
export const entries: PortfolioEntry[] = [
  {
    id: 'geospatial-fm',
    kind: 'project',
    name: 'Geospatial Foundation Models for Urban Regression',
    cat: 'RESEARCH / FOUNDATION MODELS',
    tags: 'PRITHVI-EO 2.0 / DINOV2 / LORA',
    status: 'ONGOING — 2026',
    period: '2026 — PRESENT',
    cats: ['research', 'ai'],
    blurb:
      'Benchmarking geospatial foundation models on CityLens urban-regression tasks with a paired multimodal evaluation protocol.',
    desc:
      'Research with Dr. Fabio Persia at the University of L\u2019Aquila. I benchmark geospatial foundation models on CityLens urban-regression targets \u2014 GDP proxies, healthcare accessibility, building height and population indicators \u2014 and adapt Prithvi-EO 2.0 to RGB imagery with LoRA fine-tuning against DINOv2, CLIP-family models and ResNet baselines. The core contribution is methodological: a paired evaluation protocol that scores every model on identical held-out place IDs across satellite, street-view and multimodal inputs, with multi-seed runs to quantify experimental variability.',
    features: [
      'PRITHVI-EO 2.0 / LORA',
      'DINOV2 + CLIP BASELINES',
      'RESNET BASELINES',
      'PAIRED PLACE-ID PROTOCOL',
      'MULTI-SEED EVALUATION',
      'SATELLITE + STREET VIEW',
      'MULTIMODAL FUSION',
      'CITYLENS TASKS',
    ],
    technologies: ['Python', 'PyTorch', 'Prithvi-EO 2.0', 'LoRA', 'DINOv2'],
    link: 'https://github.com/wojackbro/GeoBench',
    linkLabel: 'VIEW GEOBENCH',
    art: 'geo',
  },
  {
    id: 'bio-benchmarks',
    kind: 'project',
    name: 'Are Biological Foundation Model Benchmarks Actually Trustworthy?',
    cat: 'RESEARCH / EVALUATION',
    tags: 'ESM-2 / PROGEN2 / CONTAMINATION',
    status: 'ONGOING — 2026',
    period: '2026 — PRESENT',
    cats: ['research', 'ai'],
    blurb:
      'Auditing train-test contamination in protein and RNA language models, and how much of reported SOTA is overlap.',
    desc:
      'A systematic audit of data contamination in biological foundation models. I adapt membership inference, n-gram overlap and slot-guessing probes to biological sequences, then quantify how much reported SOTA performance on benchmarks such as Rfam and ProteinGym is inflated by train-test overlap. The project proposes temporal-split and homology-aware decontamination protocols so future benchmark numbers mean what they claim.',
    features: [
      'MEMBERSHIP INFERENCE',
      'N-GRAM OVERLAP PROBES',
      'SLOT GUESSING',
      'RFAM / PROTEINGYM AUDIT',
      'TEMPORAL SPLITS',
      'HOMOLOGY-AWARE SPLITS',
      'ESM-2 / PROGEN2 / RNA-FM',
      'BIOINFORMATICS PIPELINES',
    ],
    technologies: ['Python', 'PyTorch', 'Transformers', 'Bioinformatics'],
    link: 'https://github.com/wojackbro/biomodel-contamination-audit',
    linkLabel: 'VIEW REPOSITORY',
    art: 'bio',
  },
  {
    id: 'predictive-minmax',
    kind: 'project',
    name: 'Predictive MinMax',
    cat: 'RESEARCH / GAME AI',
    tags: 'ALPHA-BETA / SELF-PLAY',
    status: 'COMPLETED — 2025',
    period: '2025',
    cats: ['research', 'ai'],
    blurb:
      'A self-learning Othello agent pairing alpha-beta search with a PyTorch evaluation network trained only on self-play.',
    desc:
      'Built an Othello agent that combines alpha-beta search with a PyTorch evaluation network trained purely on self-play game outcomes. The network is a 36 \u2192 128 \u2192 64 \u2192 32 \u2192 1 MLP trained from replay-buffer data with MSE loss. I compared four search-depth and search-width schedules; the best configuration beat a random player 90% of the time. Project with Dr. Pasquale Caianello.',
    features: [
      'ALPHA-BETA SEARCH',
      'PYTORCH EVALUATION NETWORK',
      'SELF-PLAY TRAINING',
      'REPLAY BUFFER',
      'MSE REGRESSION HEAD',
      'SEARCH SCHEDULE ABLATION',
      '90% VS RANDOM PLAYER',
      'OTHELLO ENGINE',
    ],
    technologies: ['Python', 'PyTorch', 'NumPy', 'Alpha-Beta Search'],
    art: 'othello',
  },
  {
    id: 'retinal-cnn',
    kind: 'project',
    name: 'Custom CNN for Retinal Disease Classification',
    cat: 'APPLIED ML / MEDICAL IMAGING',
    tags: 'CNN / GRAD-CAM / ABLATION',
    status: '94.13% TEST ACCURACY',
    period: 'AUG 2025 — PRESENT',
    cats: ['ai', 'vision'],
    blurb:
      'Custom 6\u201312 layer CNN architectures for 4-class retinal fundus classification with ablation studies and Grad-CAM.',
    desc:
      'Designed and evaluated custom CNN architectures between 6 and 12 layers (2.9M parameters) for 4-class retinal fundus image classification, reaching 94.13% test accuracy. I ran ablation studies over architectural components to isolate what actually moved accuracy, and implemented Grad-CAM so each prediction could be inspected rather than trusted blindly.',
    features: [
      'CUSTOM CNN 6\u201312 LAYERS',
      '2.9M PARAMETERS',
      '94.13% TEST ACCURACY',
      'ARCHITECTURE ABLATIONS',
      'GRAD-CAM INTERPRETABILITY',
      '4-CLASS FUNDUS DATA',
      'TENSORFLOW / KERAS',
      'MEDICAL IMAGING',
    ],
    technologies: ['Python', 'TensorFlow', 'CNN', 'Grad-CAM', 'Medical Imaging'],
    link:
      'https://github.com/wojackbro/Custom-Model-and-Ablation-Testing-for-Retinal-Disease--Journal-Publication-',
    linkLabel: 'VIEW REPOSITORY',
    art: 'retina',
  },
  {
    id: 'object-detection',
    kind: 'project',
    name: 'Real-Time Object Detection Pipeline',
    cat: 'COMPUTER VISION / SYSTEMS',
    tags: 'OPENCV / DOCKER / ASYNC',
    status: 'COMPLETED — 2025',
    period: 'NOV 2024 — MAR 2025',
    cats: ['ai', 'vision', 'systems'],
    blurb:
      'An asynchronous, containerised frame pipeline for real-time detection with live dimensional measurement.',
    desc:
      'Built and containerised an asynchronous frame-processing pipeline for real-time object detection, with dimensional measurement via camera calibration and focal-length-based depth estimation. Live camera input reports object classes with confidence scores, and I evaluated throughput and latency under real-time workloads to tune frame handling.',
    features: [
      'ASYNCHRONOUS FRAME PIPELINE',
      'DOCKER CONTAINERISATION',
      'CAMERA CALIBRATION',
      'FOCAL-LENGTH DEPTH ESTIMATION',
      'LIVE CAMERA INPUT',
      'THROUGHPUT / LATENCY TESTS',
      'OPENCV + DEEP LEARNING',
      'CLASS CONFIDENCE OUTPUT',
    ],
    technologies: ['Python', 'OpenCV', 'Deep Learning', 'Camera Calibration'],
    link:
      'https://github.com/wojackbro/Enhanced-Dimensional-Object-Detection-in-real-time-with-live-measurement-and-object-class',
    linkLabel: 'VIEW REPOSITORY',
    art: 'vision',
  },
  {
    id: 'distributed-robot',
    kind: 'project',
    name: 'Distributed Intelligent Robot',
    cat: 'ROBOTICS / DISTRIBUTED SYSTEMS',
    tags: 'COPPELIASIM / ZEROMQ',
    status: 'COMPLETED — 2025',
    period: '2025',
    cats: ['systems', 'ai'],
    blurb:
      'A simulated robot that detects lines and obstacles, picks up objects and delivers them along set routes.',
    desc:
      'A CoppeliaSim robot that detects lines and obstacles, picks up objects and delivers them along set routes, using a behaviour tree and ZeroMQ message passing between control modules. I implemented path recovery when the robot loses its route, then built a physical version to compare simulation behaviour against real hardware. Work with ISRLAB / Robotics Mhackeroni.',
    features: [
      'BEHAVIOUR TREE CONTROL',
      'ZEROMQ MESSAGE PASSING',
      'LINE + OBSTACLE DETECTION',
      'OBJECT PICK AND PLACE',
      'PATH RECOVERY',
      'COPPELIASIM SIMULATION',
      'PHYSICAL ROBOT BUILD',
      'SIM-TO-REAL COMPARISON',
    ],
    technologies: ['Python', 'CoppeliaSim', 'ZeroMQ', 'Behaviour Trees'],
    link: 'https://github.com/wojackbro/Optimised_Robot',
    linkLabel: 'VIEW REPOSITORY',
    art: 'robot',
  },
  {
    id: 'iseql',
    kind: 'project',
    name: 'ISEQL Interval Workbench',
    cat: 'SYSTEMS / QUERY ENGINES',
    tags: 'ALLEN ALGEBRA / SQLITE',
    status: 'COMPLETED — 2026',
    period: '2026',
    cats: ['systems', 'web'],
    blurb:
      'An interval-event query engine built on Allen\u2019s interval algebra with a compiler down to SQLite.',
    desc:
      'Implemented an interval-event query engine based on Allen\u2019s interval algebra, with parameterised temporal operators and a regex-style sequence extension for ordering events. The work included a compiler from the query language to SQLite and an SVG interface for constructing and viewing queries.',
    features: [
      'ALLEN INTERVAL ALGEBRA',
      'PARAMETERISED OPERATORS',
      'REGEX-STYLE SEQUENCES',
      'QUERY-TO-SQLITE COMPILER',
      'SVG QUERY BUILDER',
      'NODE.JS RUNTIME',
      'TEMPORAL INDEXING',
      'INTERVAL EVENT MODEL',
    ],
    technologies: ['JavaScript', 'Node.js', 'SQLite', 'SVG'],
    link: 'https://github.com/wojackbro/ISEQL_Regex',
    linkLabel: 'VIEW REPOSITORY',
    art: 'query',
  },
  {
    id: 'charity-system',
    kind: 'project',
    name: 'Charity Organization Management System',
    cat: 'FULL-STACK / DATABASES',
    tags: 'PHP / MYSQL / BOOTSTRAP',
    status: 'COMPLETED — 2024',
    period: '2024',
    cats: ['web', 'systems'],
    blurb:
      'A database-driven donor and receiver platform covering donations, requests, messaging and transactions.',
    desc:
      'A database-driven application for donor, receiver, donation, request, messaging and transaction workflows. I designed and integrated the relational schema, then implemented CRUD operations, role-based authentication, donation history, request management, search and in-app user communication.',
    features: [
      'RELATIONAL SCHEMA DESIGN',
      'ROLE-BASED AUTH',
      'DONATION + REQUEST FLOWS',
      'TRANSACTION HISTORY',
      'IN-APP MESSAGING',
      'SEARCH',
      'CRUD LAYER',
      'PHP / MYSQL / BOOTSTRAP',
    ],
    technologies: ['PHP', 'MySQL', 'Bootstrap', 'HTML/CSS'],
    link: 'https://github.com/wojackbro/charity_donation_website',
    linkLabel: 'VIEW REPOSITORY',
    art: 'data',
  },
  {
    id: 'bengali-sentiment',
    kind: 'project',
    name: 'Bengali Sentiment Classification',
    cat: 'NLP / LANGUAGE MODELS',
    tags: 'ROBERTA / TRANSFER LEARNING',
    status: 'UNDERGRADUATE THESIS',
    period: 'JUN 2024 — FEB 2025',
    cats: ['nlp', 'ai'],
    blurb:
      'A sentiment analysis system for Bengali text built on custom language models and transfer learning.',
    desc:
      'A machine learning system for sentiment analysis of Bengali text using custom language models and transfer-learning techniques. This was my undergraduate thesis at BRAC University, where a 1D CNN reached 87.3% accuracy on a custom corpus of about 21,000 Bangla food and restaurant reviews.',
    features: [
      'BENGALI TEXT PIPELINE',
      'ROBERTA FINE-TUNING',
      'TRANSFER LEARNING',
      'CUSTOM TOKENISATION',
      'SENTIMENT LABELLING',
      'HUGGINGFACE STACK',
      'THESIS PROJECT',
      'BRAC UNIVERSITY',
    ],
    technologies: ['Python', 'HuggingFace', 'RoBERTa', 'NLP', 'Transfer Learning'],
    link: 'https://github.com/wojackbro/Sentiment_Classification_Bengali_Text',
    linkLabel: 'VIEW REPOSITORY',
    art: 'nlp',
  },
  {
    id: 'bengali-ner',
    kind: 'project',
    name: 'NLP-Based Bengali Named Entity Recognition',
    cat: 'NLP / DATASETS',
    tags: 'BERT / TRANSFORMERS',
    status: 'COMPLETED — 2024',
    period: 'NOV 2023 — JAN 2024',
    cats: ['nlp', 'ai'],
    blurb:
      'A Bengali Named Entity Recognition dataset and transformer pipeline for low-resource entity tagging.',
    desc:
      'A Named Entity Recognition dataset and training pipeline for Bengali, built with transformer models and transfer learning. The work covers annotation, token alignment and evaluation for a low-resource language where off-the-shelf taggers do not transfer cleanly.',
    features: [
      'BENGALI NER DATASET',
      'ANNOTATION + ALIGNMENT',
      'BERT FINE-TUNING',
      'TRANSFER LEARNING',
      'LOW-RESOURCE NLP',
      'EVALUATION HARNESS',
      'PYTORCH + TRANSFORMERS',
      'ENTITY TAGGING',
    ],
    technologies: ['Python', 'PyTorch', 'Transformers', 'BERT', 'NLP'],
    link: 'https://github.com/wojackbro/NLP_projects',
    linkLabel: 'VIEW REPOSITORY',
    art: 'nlp',
  },
  {
    id: 'pub-federated',
    kind: 'publication',
    name: 'Privacy Preserving Federated Learning for Speech Emotion Recognition',
    cat: 'PUBLICATION / IEEE',
    tags: 'FEDERATED LEARNING',
    status: 'IEEE — 2024',
    period: '2024',
    venue: 'IEEE',
    authors: [
      'Chowdhury, M.R.Z.',
      'Afiat, M.',
      'Hore, A.',
      'Akhter, R.',
      'Sarker, A.',
      'Hossain, A.',
      'Mehedi, M.H.K.',
      'Rasel, A.A.',
    ],
    cats: ['pubs', 'ai'],
    blurb:
      'A federated learning approach that recognises speech emotion without centralising raw audio.',
    desc:
      'Peer-reviewed paper presenting a privacy-preserving federated learning approach for speech emotion recognition. Chowdhury, M.R.Z.; Afiat, M.; Hore, A.; Akhter, R.; Sarker, A.; Hossain, A.; Mehedi, M.H.K.; Rasel, A.A. Published by IEEE in 2024.',
    features: [
      'FEDERATED LEARNING',
      'SPEECH EMOTION RECOGNITION',
      'PRIVACY PRESERVATION',
      'PEER-REVIEWED / IEEE',
      'AUDIO FEATURE MODELLING',
      'DISTRIBUTED TRAINING',
      '2024',
      'IEEE XPLORE',
    ],
    link: 'https://ieeexplore.ieee.org/abstract/document/10441577',
    linkLabel: 'READ ON IEEE XPLORE',
    art: 'federated',
  },
  {
    id: 'pub-captioning',
    kind: 'publication',
    name: 'Automated Image Caption Generation using Deep Learning',
    cat: 'PUBLICATION / IEEE',
    tags: 'VISION + LANGUAGE',
    status: 'IEEE — 2024',
    period: '2024',
    venue: 'IEEE',
    authors: [
      'Hasan, M.',
      'Prithila, S.J.',
      'Ahasan, T.A.',
      'Hassan, M.',
      'Hossain, A.',
      'Bhuiyan, S.A.',
      'Rasel, A.A.',
    ],
    cats: ['pubs', 'vision'],
    blurb:
      'A deep learning pipeline that generates natural-language captions for images.',
    desc:
      'Peer-reviewed paper on automated image caption generation with deep learning, combining convolutional visual encoders with sequence decoders for natural-language description. Hasan, M.; Prithila, S.J.; Ahasan, T.A.; Hassan, M.; Hossain, A.; Bhuiyan, S.A.; Rasel, A.A. Published by IEEE in 2024.',
    features: [
      'IMAGE CAPTIONING',
      'CNN ENCODER',
      'SEQUENCE DECODER',
      'VISION + LANGUAGE',
      'PEER-REVIEWED / IEEE',
      'DATASET PIPELINE',
      '2024',
      'IEEE XPLORE',
    ],
    link: 'https://ieeexplore.ieee.org/abstract/document/10441058/',
    linkLabel: 'READ ON IEEE XPLORE',
    art: 'paper',
  },
  {
    id: 'pub-bengali-food',
    kind: 'publication',
    name: 'Sentiment Classification on Bengali Food and Restaurant Reviews',
    cat: 'THESIS / BRAC UNIVERSITY',
    tags: 'BANGLA NLP / DEEP LEARNING',
    status: 'BRAC UNIVERSITY — JANUARY 2024',
    period: 'JAN 2024',
    venue: 'BRAC UNIVERSITY',
    authors: [
      'Hossain, A.',
      'Sajin, T.H.',
      'Bhuiyan, M.H.',
      'Khan, F.A.',
      'Anka, S.',
    ],
    cats: ['pubs', 'nlp'],
    blurb:
      'A B.Sc. thesis comparing classical and deep models for Bangla review sentiment, where a 1D CNN reached 87.3% accuracy.',
    desc:
      'My undergraduate thesis at BRAC University: a custom dataset of roughly 21,000 Bangla food and restaurant reviews, used to compare Random Forest, KNN, kernel SVM, RNN, LSTM, CNN, GRU, BERT-base, RoBERTa and a custom model. The 1D CNN gave the best result at 87.3% accuracy. Authors: Hossain, A.; Sajin, T.H.; Bhuiyan, M.H.; Khan, F.A.; Anka, S. Submitted January 2024 and deposited in the BRAC University institutional repository.',
    features: [
      '~21,000 BANGLA REVIEWS',
      '1D CNN — 87.3% ACCURACY',
      'RANDOM FOREST / KNN / SVM',
      'RNN / LSTM / GRU / CNN',
      'BERT-BASE + ROBERTA',
      'CUSTOM MODEL',
      'FOOD + RESTAURANT DOMAIN',
      'BRAC UNIVERSITY — JAN 2024',
    ],
    link:
      'https://dspace.bracu.ac.bd/server/api/core/bitstreams/65e54386-bd86-42bb-8234-05147ba9ac19/content',
    linkLabel: 'READ THE THESIS',
    art: 'nlp',
  },
  {
    id: 'preprint-geospatial',
    kind: 'preprint',
    name: 'Adapting Geospatial Foundation Models for Urban Socioeconomic Indicators',
    cat: 'PREPRINT / UNDER REVIEW',
    tags: 'PAIRED MULTIMODAL EVALUATION',
    status: 'UNDER REVIEW',
    period: '2026',
    venue: 'UNDER REVIEW',
    authors: ['Hossain, A.'],
    cats: ['pubs', 'research', 'ai'],
    blurb:
      'A paired multimodal evaluation on CityLens: when fusion helps urban prediction, and when it only looks like it does.',
    desc:
      'Preprint reporting a paired multimodal evaluation of geospatial foundation models on CityLens urban socioeconomic indicators. Every model is scored on identical held-out place IDs across satellite, street-view and fused inputs, with multi-seed runs, so differences reflect modelling choices rather than evaluation artefacts. Hossain, A. Currently under review.',
    features: [
      'PREPRINT / UNDER REVIEW',
      'CITYLENS BENCHMARK',
      'PAIRED MULTIMODAL EVALUATION',
      'HELD-OUT PLACE IDS',
      'MULTI-SEED RUNS',
      'SATELLITE + STREET VIEW',
      'URBAN SOCIOECONOMIC TARGETS',
      '2026',
    ],
    link: 'https://scholar.google.com/citations?hl=en&user=9SFNxhMAAAAJ',
    linkLabel: 'VIEW ON GOOGLE SCHOLAR',
    art: 'geo',
  },
];

export const projects = entries.filter((entry) => entry.kind === 'project');
export const publications = entries.filter((entry) => entry.kind === 'publication');
export const preprints = entries.filter((entry) => entry.kind === 'preprint');

export interface ExperienceItem {
  role: string;
  org: string;
  place: string;
  period: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Software Engineer Intern',
    org: 'Reiss Romoli',
    place: 'L\u2019Aquila, Italy',
    period: 'OCT 2025 \u2014 FEB 2026',
    points: [
      'Automated system configuration and performance experiments with Ansible and Python, evaluating throughput and latency under varying workloads.',
      'Implemented M/M/1 and M/D/1 queueing simulations to study behaviour under different arrival and service conditions, comparing experiments against analytical expectations.',
      'Used Wireshark to inspect network traffic and isolate performance bottlenecks during experiments.',
    ],
  },
  {
    role: 'Adjunct Lecturer, Computer Science & Engineering',
    org: 'BRAC University',
    place: 'Dhaka, Bangladesh',
    period: 'APR 2024 \u2014 SEP 2024',
    points: [
      'Taught algorithms, operating systems and computer networks, and evaluated code and algorithmic implementations for 200+ undergraduate students.',
      'Reviewed programming assignments and projects for correctness, edge cases, algorithmic efficiency, modularity and maintainability.',
    ],
  },
];

export interface EducationItem {
  degree: string;
  school: string;
  place: string;
  period: string;
  detail: string;
}

export const education: EducationItem[] = [
  {
    degree: 'M.Sc. in Computer Science \u2014 AICoNDA',
    school: 'Universit\u00e0 degli Studi dell\u2019Aquila',
    place: 'L\u2019Aquila, Italy',
    period: 'SEP 2025 \u2014 OCT 2027 (EXPECTED)',
    detail:
      'Complex Networks, Data Analytics and Artificial Intelligence. Coursework: Machine Learning, Data Analytics, Parallel Computing, Distributed Systems, Computer Networks, Numerical Methods.',
  },
  {
    degree: 'B.Sc. in Computer Science & Engineering',
    school: 'BRAC University',
    place: 'Dhaka, Bangladesh',
    period: 'JUL 2020 \u2014 FEB 2025',
    detail:
      'GPA 3.92 / 4.00 \u2014 Highest Distinction. Vice Chancellor\u2019s and Dean\u2019s Lists in all semesters.',
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: 'AI / ML',
    items: [
      'PyTorch',
      'Deep Learning',
      'Foundation Models',
      'LoRA',
      'Fine-tuning',
      'RAG',
      'Agentic AI',
      'MCP',
      'Federated Learning',
      'Computer Vision',
      'NLP',
    ],
  },
  {
    label: 'PROGRAMMING',
    items: ['Python', 'C++', 'C', 'Java', 'MATLAB', 'JavaScript', 'TypeScript', 'PHP', 'SQL'],
  },
  {
    label: 'WEB + BACKEND',
    items: ['React', 'Laravel', 'Firebase', 'REST APIs', 'HTML/CSS', 'MySQL'],
  },
  {
    label: 'SYSTEMS + TOOLS',
    items: [
      'Linux',
      'Docker',
      'Ansible',
      'Distributed Systems',
      'Parallel Computing',
      'ZeroMQ',
      'Wireshark',
      'Git',
      'Hugging Face',
      'NumPy',
      'SQLite',
      'CoppeliaSim',
    ],
  },
];

export const awards: { title: string; issuer: string; date: string; detail?: string }[] = [
  { title: 'Highest Distinction, Dept. of CSE', issuer: 'BRAC University', date: 'FEB 2025' },
  { title: "Dean's List of Academic Excellence", issuer: 'BRAC University', date: '2020 — 2025' },
  {
    title: "Vice Chancellor's List of Academic Excellence",
    issuer: 'BRAC University',
    date: '2020 — 2025',
  },
  {
    title: 'Merit Scholarship Award Based on Academic Excellence',
    issuer: 'BRAC University',
    date: '2020 — 2025',
  },
  {
    title: 'Certificate of Highest Achievement',
    issuer: 'Pearson',
    date: 'NOV 2017',
    detail: "7 'A' grades (4A*) in International GCSE",
  },
];

export const certifications: { title: string; issuer: string; date: string }[] = [
  {
    title: 'Machine Learning for Time Series Data in Python',
    issuer: 'DataCamp',
    date: 'APR 2024',
  },
  {
    title: 'Feature Engineering for Machine Learning in Python',
    issuer: 'DataCamp',
    date: 'FEB 2023',
  },
];

export const languages =
  'English (C2) \u00b7 Italian (A2) \u00b7 Bengali (native) \u00b7 Hindi (C1) \u00b7 Urdu (C1)';

export const socialLinks = {
  github: 'https://github.com/wojackbro',
  linkedin: 'https://www.linkedin.com/in/abidanick',
  scholar: 'https://scholar.google.com/citations?hl=en&user=9SFNxhMAAAAJ',
  website: 'https://iabid.netlify.app',
  facebook: 'https://www.facebook.com/abid.hussen.anik',
  instagram: 'https://www.instagram.com/abid.krishnoborno',
};

export const contact = {
  email: 'abid.hossain@student.univaq.it',
  phone: '+39 329 897 7505',
  location: 'L\u2019Aquila, Italy',
  institution: 'Universit\u00e0 degli Studi dell\u2019Aquila',
  cvLink:
    'https://drive.google.com/file/d/1qNy4AoAJfYMqSzFmNC9e6A-1wbjNgbvL/view?usp=sharing',
  links: [
    { label: 'GITHUB', href: socialLinks.github },
    { label: 'LINKEDIN', href: socialLinks.linkedin },
    { label: 'GOOGLE SCHOLAR', href: socialLinks.scholar },
    {
      label: 'DOWNLOAD CV',
      href: 'https://drive.google.com/file/d/1qNy4AoAJfYMqSzFmNC9e6A-1wbjNgbvL/view?usp=sharing',
    },
  ],
};
