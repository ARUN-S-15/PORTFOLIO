export interface ArchitectureNode {
  stage: string
  label: string
  detail: string
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: string
  description: string
  problemSolved: string
  highlights: string[]
  architecture: ArchitectureNode[]
  stack: string[]
  githubUrl?: string
  githubLabel?: string
  demoUrl?: string
  badge?: string
  featured: boolean
  accent: 'blue' | 'violet' | 'cyan' | 'emerald'
}

export interface SkillCategory {
  id: string
  title: string
  tag: string
  priority?: boolean
  skills: string[]
}

export interface CredentialItem {
  id: string
  category: 'internship' | 'hackathon' | 'publication' | 'certification' | 'education'
  title: string
  organization: string
  period: string
  typeLabel: string
  summary: string
  highlights?: string[]
}

export const SITE_CONFIG = {
  name: 'Arun S',
  initials: 'AS',
  roleTitle: 'AI Engineer | Machine Learning Engineer',
  availability: 'Open to AI/ML Opportunities',
  location: 'India',
  email: 'arunsubramaniyan323@gmail.com',
  githubUsername: 'ARUN-S-15',
  githubUrl: 'https://github.com/ARUN-S-15',
  linkedinUrl: 'https://linkedin.com/in/arun-s-17076a33a',
  leetcodeUsername: 'Aruns-06',
  leetcodeUrl: 'https://leetcode.com/u/Aruns-06/',
  resumePath: '/resume.pdf',
  resumeDownloadName: 'Arun_S_Resume.pdf',
} as const

export const HERO_ROLES = [
  'AI Engineer',
  'Machine Learning Engineer',
  'Generative AI Developer',
  'LLM & RAG Engineer',
]

export const HERO_COPY = {
  heading: 'Building Intelligent Systems with AI.',
  intro:
    "Hi, I'm Arun — an aspiring AI Engineer passionate about building intelligent applications that solve real-world problems. I work across Generative AI, RAG systems, LLM applications, and Computer Vision, transforming ideas into practical AI-powered solutions.",
}

export const ABOUT_DATA = {
  paragraphs: [
    "I'm a final-year Artificial Intelligence and Data Science undergraduate with a strong interest in developing intelligent software systems. My work focuses on Generative AI, Retrieval-Augmented Generation, Large Language Models, and Computer Vision.",
    'I enjoy taking ideas from concept to implementation — designing AI pipelines, integrating models, building APIs, evaluating outputs, and deploying applications.',
    'Rather than treating AI as isolated notebooks, I approach engineering end-to-end: combining clean backend architectures, retrieval pipelines, vision models, and reliable developer tooling to ship practical systems.',
  ],
  infoPanel: [
    { label: 'Degree', value: 'B.Tech Artificial Intelligence and Data Science' },
    { label: 'Institution', value: 'Sri Shakthi Institute of Engineering and Technology' },
    { label: 'Graduation', value: '2027' },
    { label: 'CGPA', value: '8.42/10' },
    { label: 'Location', value: 'India' },
    { label: 'GitHub', value: 'ARUN-S-15', href: 'https://github.com/ARUN-S-15' },
  ],
  principles: [
    {
      title: 'Pipeline-First Engineering',
      detail: 'Designing end-to-end flows from data ingestion and chunking to inference and evaluation.',
    },
    {
      title: 'Grounded & Verifiable AI',
      detail: 'Prioritizing retrieval relevance, context grounding, and measurable output quality.',
    },
    {
      title: 'Production-Minded APIs',
      detail: 'Wrapping ML and LLM capabilities inside typed FastAPI/Flask services and Docker containers.',
    },
  ],
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'genai',
    title: 'Generative AI & LLM Engineering',
    tag: 'CORE SPECIALIZATION',
    priority: true,
    skills: [
      'Retrieval-Augmented Generation (RAG)',
      'Large Language Models',
      'LangChain',
      'LangGraph',
      'OpenAI API',
      'Prompt Engineering',
      'AI Agents',
      'Grounded Generation',
      'Semantic Chunking',
    ],
  },
  {
    id: 'retrieval',
    title: 'Vector Databases & Information Retrieval',
    tag: 'RETRIEVAL',
    priority: true,
    skills: [
      'FAISS',
      'OpenAI Embeddings',
      'Similarity Search',
      'Vector Search',
      'Document Processing',
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning & Deep Learning',
    tag: 'MODELING',
    priority: true,
    skills: [
      'Machine Learning',
      'Deep Learning',
      'TensorFlow',
      'PyTorch',
      'Keras',
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'Matplotlib',
    ],
  },
  {
    id: 'cv',
    title: 'Computer Vision',
    tag: 'PERCEPTION',
    priority: true,
    skills: [
      'YOLO',
      'YOLOv8',
      'OpenCV',
      'Object Detection',
      'Image Processing',
      'Model Evaluation',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & API Development',
    tag: 'SYSTEMS',
    skills: [
      'FastAPI',
      'REST APIs',
      'Flask',
      'SQLAlchemy',
      'Authentication',
      'API Integration',
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    tag: 'FOUNDATIONS',
    skills: ['Python', 'C', 'SQL'],
  },
  {
    id: 'infra',
    title: 'Databases & Deployment',
    tag: 'INFRASTRUCTURE',
    skills: ['MongoDB', 'SQLite', 'MySQL', 'Docker', 'AWS', 'Render'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    tag: 'WORKFLOW',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Postman', 'pytest'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'medinsight',
    title: 'MEDINSIGHT',
    subtitle: 'Medical RAG Assistant',
    category: 'Generative AI | RAG | LLM Engineering',
    description:
      'A Retrieval-Augmented Generation application designed to answer medical knowledge questions using relevant retrieved document context and grounded generation.',
    problemSolved:
      'Reduces unsupported LLM responses in medical Q&A by grounding generation strictly in semantically retrieved chunks from ingested medical documents.',
    highlights: [
      'Document ingestion and semantic chunking pipeline',
      'OpenAI Embeddings indexed in FAISS for fast similarity search',
      'Grounded GPT-4 response synthesis with context attribution',
      'Retrieval relevance and answer quality evaluation workflow',
      'Containerized FastAPI service built for Render deployment',
    ],
    architecture: [
      {
        stage: '01 / INGEST',
        label: 'Medical Documents',
        detail: 'PDF ingestion, cleaning & metadata extraction',
      },
      {
        stage: '02 / CHUNK',
        label: 'Semantic Chunking',
        detail: 'Context-preserving segmentation & embedding prep',
      },
      {
        stage: '03 / RETRIEVE',
        label: 'OpenAI Embeddings + FAISS',
        detail: 'Dense vector indexing & top-k similarity search',
      },
      {
        stage: '04 / SYNTHESIZE',
        label: 'GPT-4 Grounded API',
        detail: 'Context-grounded answers, evaluation & FastAPI/Docker',
      },
    ],
    stack: ['Python', 'FastAPI', 'FAISS', 'OpenAI Embeddings', 'GPT-4', 'Docker', 'Render'],
    githubUrl: 'https://github.com/ARUN-S-15/RAG-HACK-A-CURE',
    githubLabel: 'View Repository',
    badge: 'Hack-A-Cure Project',
    featured: true,
    accent: 'cyan',
  },
  {
    id: 'codex',
    title: 'CODEX',
    subtitle: 'AI-Powered Online IDE',
    category: 'AI Engineering | Developer Tools | LLM Applications',
    description:
      'An intelligent browser-based coding platform combining a multi-language online compiler with LLM-powered code explanation, debugging, optimization, and execution analysis.',
    problemSolved:
      'Bridges isolated online code execution with real-time developer intelligence so programmers can compile, trace, debug, and optimize in one workspace.',
    highlights: [
      'Multi-language sandboxed execution powered by Judge0 and Node.js/Express',
      'Monaco Editor workspace with interactive execution tracing',
      'Dual-provider LLM assistance via Flask integrating Gemini and Groq APIs',
      'Automated error diagnostics, plain-English explanations & optimization hints',
    ],
    architecture: [
      {
        stage: '01 / EDITOR',
        label: 'React + Monaco IDE',
        detail: 'Syntax-aware workspace & execution trace viewer',
      },
      {
        stage: '02 / EXECUTE',
        label: 'Node.js / Express + Judge0',
        detail: 'Multi-language compilation & runtime capture',
      },
      {
        stage: '03 / REASON',
        label: 'Flask + Gemini / Groq',
        detail: 'Context-aware prompt routing with stderr & code state',
      },
      {
        stage: '04 / ASSIST',
        label: 'AI Debug & Optimize',
        detail: 'Structured explanation, error analysis & refactoring',
      },
    ],
    stack: ['React', 'Monaco Editor', 'Node.js', 'Express', 'Python', 'Flask', 'Judge0', 'Gemini API', 'Groq API'],
    githubUrl: 'https://github.com/ARUN-S-15/NEW_CODE-X',
    githubLabel: 'View Repository',
    badge: 'HBRP Published · Docket #108641',
    featured: true,
    accent: 'blue',
  },
  {
    id: 'mockmate',
    title: 'MOCKMATE',
    subtitle: 'AI Mock Interview & Communication Analyzer',
    category: 'AI Engineering | NLP | Computer Vision',
    description:
      'An AI-powered interview preparation platform evaluating candidates through resume analysis, automated question generation, answer evaluation, and visual emotion analysis.',
    problemSolved:
      'Combines structured technical interview evaluation with non-verbal visual cues so candidates get holistic feedback across content and delivery.',
    highlights: [
      'Resume parsing and ATS-style extraction using PyMuPDF and python-docx',
      'LLM-driven question generation and structured answer evaluation',
      'Facial emotion detection powered by a custom-trained YOLO model',
      'FastAPI backend with SQLAlchemy, SQLite persistence, and JWT authentication',
    ],
    architecture: [
      {
        stage: '01 / PARSE',
        label: 'PyMuPDF + python-docx',
        detail: 'Resume extraction & ATS-style skill parsing',
      },
      {
        stage: '02 / ORCHESTRATE',
        label: 'FastAPI + JWT Auth',
        detail: 'Session management & secure interview workflows',
      },
      {
        stage: '03 / EVALUATE',
        label: 'LLM + Custom YOLO',
        detail: 'Technical answer scoring & facial emotion inference',
      },
      {
        stage: '04 / ANALYTICS',
        label: 'SQLAlchemy + SQLite',
        detail: 'Interview history & performance dashboard in Docker',
      },
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'SQLAlchemy', 'JWT', 'PyMuPDF', 'python-docx', 'YOLO', 'Docker'],
    githubUrl: 'https://github.com/ARUN-S-15?tab=repositories',
    githubLabel: 'GitHub Profile',
    badge: 'FastAPI + Custom YOLO',
    featured: true,
    accent: 'violet',
  },
  {
    id: 'snapcount',
    title: 'SNAPCOUNT',
    subtitle: 'Real-Time Object Detection & Counting',
    category: 'Machine Learning | Deep Learning | Computer Vision',
    description:
      'A computer vision application built using YOLOv8 and OpenCV for detecting and counting objects across static images and real-time webcam video streams.',
    problemSolved:
      'Automates repetitive manual visual counting through a custom-trained object detection pipeline optimized for live frame processing.',
    highlights: [
      'Custom dataset preparation, labeling workflow, and augmentation',
      'YOLOv8 model training and evaluation across validation splits',
      'Real-time OpenCV video/webcam stream processing pipeline',
      'Live bounding-box rendering and automated object count aggregation',
    ],
    architecture: [
      {
        stage: '01 / DATA',
        label: 'Custom Dataset Prep',
        detail: 'Annotation formatting & train/val split pipeline',
      },
      {
        stage: '02 / TRAIN',
        label: 'YOLOv8 Model Training',
        detail: 'Deep learning weights optimization & evaluation',
      },
      {
        stage: '03 / STREAM',
        label: 'OpenCV Frame Engine',
        detail: 'Image & real-time webcam capture preprocessing',
      },
      {
        stage: '04 / INFER',
        label: 'Detection & Counting',
        detail: 'Bounding-box overlays & automated instance counts',
      },
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Deep Learning'],
    githubUrl: 'https://github.com/ARUN-S-15/SNAPCOUNT.git',
    githubLabel: 'View Repository',
    featured: true,
    accent: 'emerald',
  },
  {
    id: 'krishimitra',
    title: 'KrishiMitra',
    subtitle: 'AI Farming & Multilingual Advisory Dashboard',
    category: 'AI Applications | Full-Stack',
    description:
      'AI-powered farming management platform built for Kerala farmers featuring Malayalam/English multilingual support, weather forecasts, crop workflows, and a Groq-powered AI assistant.',
    problemSolved:
      'Delivers accessible, localized agricultural guidance and equipment/scheme discovery in a single multilingual interface.',
    highlights: [
      'Multilingual Malayalam & English interface with AI chatbot via Groq AI',
      'FastAPI backend paired with a responsive React + TypeScript frontend',
      'Crop management, weather insights, equipment rental, and scheme modules',
    ],
    architecture: [
      {
        stage: '01 / UI',
        label: 'React + TypeScript',
        detail: 'Bilingual Malayalam/English farmer dashboard',
      },
      {
        stage: '02 / API',
        label: 'FastAPI Backend',
        detail: 'Crop, weather & advisory endpoint orchestration',
      },
      {
        stage: '03 / LLM',
        label: 'Groq AI Assistant',
        detail: 'Low-latency agricultural Q&A responses',
      },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'Groq AI'],
    githubUrl: 'https://github.com/ARUN-S-15/KrishiMitra',
    githubLabel: 'View Repository',
    featured: false,
    accent: 'emerald',
  },
  {
    id: 'codsoft',
    title: 'CodSoft Python Suite',
    subtitle: 'Python Automation & CLI Applications',
    category: 'Python Engineering | Internship Work',
    description:
      'Collection of foundational Python applications developed during the CodSoft internship, focusing on modular logic, input validation, and clean CLI interactions.',
    problemSolved:
      'Demonstrates structured Python problem-solving, edge-case validation, and modular utility design.',
    highlights: [
      'Customizable password generator using randomized entropy controls',
      'Interactive score-tracked games and validated utility tools',
    ],
    architecture: [
      {
        stage: '01 / CORE',
        label: 'Python Modules',
        detail: 'Input validation, state tracking & CLI workflows',
      },
    ],
    stack: ['Python', 'Input Validation'],
    githubUrl: 'https://github.com/ARUN-S-15/CODSOFT',
    githubLabel: 'View Repository',
    featured: false,
    accent: 'blue',
  },
  {
    id: 'lms',
    title: 'Learning Management System',
    subtitle: 'Academic Course & Assignment Platform',
    category: 'Web Systems | Databases',
    description:
      'Web-based learning management system supporting course management, student enrollment, assignment tracking, and academic progress monitoring.',
    problemSolved:
      'Centralizes course administration and assignment tracking in a relational database-backed portal.',
    highlights: [
      'Relational MySQL schema for courses, enrollments, and submissions',
      'Server-side PHP workflows with structured student & course views',
    ],
    architecture: [
      {
        stage: '01 / WEB',
        label: 'HTML / CSS / JS',
        detail: 'Course & assignment portal views',
      },
      {
        stage: '02 / SERVER',
        label: 'PHP + MySQL',
        detail: 'Enrollment & progress persistence',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    githubUrl: 'https://github.com/ARUN-S-15/LMS',
    githubLabel: 'View Repository',
    featured: false,
    accent: 'violet',
  },
]

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'btech',
    category: 'education',
    title: 'B.Tech — Artificial Intelligence and Data Science',
    organization: 'Sri Shakthi Institute of Engineering and Technology',
    period: '2023 – 2027 (Final Year)',
    typeLabel: 'Undergraduate Degree',
    summary: 'Undergraduate specialization in AI, Machine Learning, Data Science, Deep Learning, and Software Engineering.',
    highlights: ['CGPA: 8.42 / 10'],
  },
  {
    id: 'hbrp-pub',
    category: 'publication',
    title: 'Research Publication — CODEX (Online Compiler)',
    organization: 'HBRP Publication',
    period: 'Published',
    typeLabel: 'Publication',
    summary: 'Published work documenting the architecture and AI-assisted multi-language compilation workflow of CODEX.',
    highlights: ['Docket Number: 108641'],
  },
  {
    id: 'hackacure',
    category: 'hackathon',
    title: 'Hack-A-Cure Hackathon — MedInSight Medical RAG',
    organization: 'Hack-A-Cure',
    period: 'Hackathon Build',
    typeLabel: 'Hackathon Project',
    summary: 'Engineered MedInSight, an end-to-end Medical RAG Assistant using FAISS, OpenAI Embeddings, and GPT-4 with context-grounding safeguards.',
    highlights: ['RAG Pipeline & Anti-Hallucination Grounding'],
  },
  {
    id: 'vit-hackathon',
    category: 'hackathon',
    title: '24-Hour Hackathon',
    organization: 'Vellore Institute of Technology (VIT), Chennai',
    period: 'Hackathon',
    typeLabel: 'Competition',
    summary: 'Collaborated under a 24-hour sprint to rapidly prototype and present a technical solution.',
  },
  {
    id: 'aws-intern',
    category: 'internship',
    title: 'AWS Cloud Intern',
    organization: 'Cloud Deployment Practice',
    period: 'Internship',
    typeLabel: 'Cloud Internship',
    summary: 'Gained hands-on experience working with AWS cloud deployments, infrastructure setup, and cloud-hosted application workflows.',
  },
  {
    id: 'codsoft-intern',
    category: 'internship',
    title: 'Python Developer Intern',
    organization: 'CodSoft (Virtual Internship)',
    period: 'Virtual Internship',
    typeLabel: 'Virtual Internship',
    summary: 'Completed structured Python engineering tasks covering modular programming, input validation, and CLI application design.',
  },
  {
    id: 'udemy-python',
    category: 'certification',
    title: 'Python Programming A-Z',
    organization: 'Udemy',
    period: 'Certification',
    typeLabel: 'Coursework',
    summary: 'Comprehensive Python programming certification covering core syntax, data structures, and practical problem solving.',
  },
  {
    id: 'udemy-c',
    category: 'certification',
    title: 'C Programming Course for Basic to Expert',
    organization: 'Udemy',
    period: 'Certification',
    typeLabel: 'Coursework',
    summary: 'Foundational systems programming certification in C covering memory, pointers, and algorithmic logic.',
  },
  {
    id: 'hslc',
    category: 'education',
    title: 'HSLC — Bio-Maths',
    organization: 'Govt. Hr. Sec. School',
    period: '2022 – 2023',
    typeLabel: 'Higher Secondary',
    summary: 'Completed higher secondary education in Biology & Mathematics.',
    highlights: ['Percentage: 81.5%'],
  },
]
