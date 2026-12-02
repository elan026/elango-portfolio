// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Elango',
  fullName: 'Elango Kandhasamy',
  title: 'AI/ML Engineer — Predictive ML • LLM Agents • Computer Vision',
  keywords: 'Ensemble Models • Feature Engineering • Time-series • Local LLMs • Tool Calling • FastAPI • Python',
  location: 'Erode, Tamil Nadu, India',
  email: 'elangokandhasamy284@gmail.com',
  phone: '+91 91235 78496',
  resume: '/Elango_K_Resume.pdf',
  // Hero uses photo1, About uses photo2 (files in public/). Initials show if missing.
  photo1: '/profile1.jpg',
  photo2: '/profile2.jpg',
  links: {
    github: 'https://github.com/elan026',
    linkedin: 'https://linkedin.com/in/elango-kandhasamy',
    leetcode: 'https://leetcode.com/u/elan026',
  },
  about:
    'AI/ML engineering intern and final-year B.Tech AI & Data Science student. At LivNSense GreenOps I build industrial ML workflows that predict calcined petroleum coke quality from upstream and kiln process data — feature engineering, ensemble regression, chronological validation and inference preparation. Outside work I build local-LLM developer tools like AEGIS, a safety-first coding agent, and ship ML models inside real software.',
};

export const stats = [
  { value: '96.8%', label: 'ROC-AUC\nbest model' },
  { value: '04+', label: 'Shipped\nprojects' },
  { value: '03', label: 'Industry\ninternships' },
];

// Levels are self-ratings (0–100) — adjust freely.
export const skills = [
  {
    group: 'Machine Learning',
    note: 'Core focus',
    icon: 'brain',
    items: [
      ['Regression & Ensemble Models', 90],
      ['Feature Engineering', 88],
      ['Model Evaluation & Validation', 88],
      ['Time-series / Process Data', 82],
      ['XGBoost · CatBoost · LightGBM', 85],
    ],
  },
  {
    group: 'Deep Learning & CV',
    note: 'Applied',
    icon: 'eye',
    items: [
      ['PyTorch', 75],
      ['TensorFlow / Keras', 75],
      ['OpenCV & Computer Vision', 78],
    ],
  },
  {
    group: 'LLM & AI Engineering',
    note: 'Agents & tools',
    icon: 'spark',
    items: [
      ['Ollama & Local LLMs', 85],
      ['Tool Calling & Agents', 85],
      ['Pydantic / Structured Output', 80],
    ],
  },
  {
    group: 'Programming',
    note: 'Daily drivers',
    icon: 'code',
    items: [
      ['Python', 92],
      ['SQL', 82],
      ['Java', 65],
    ],
  },
  {
    group: 'Backend & Data',
    note: 'Serving models',
    icon: 'server',
    items: [
      ['FastAPI / Flask', 85],
      ['Django REST', 78],
      ['MySQL · PostgreSQL · MongoDB', 78],
    ],
  },
  {
    group: 'Tools & Platforms',
    note: 'Workflow',
    icon: 'tool',
    items: [
      ['pandas · NumPy · scikit-learn', 92],
      ['Git · Linux · Docker', 80],
      ['Jupyter · Dataiku · pytest', 82],
    ],
  },
];

export const experience = [
  {
    company: 'LivNSense GreenOps Pvt. Ltd.',
    role: 'AI/ML Engineer Intern',
    period: 'Aug 2026 – Present',
    place: 'Bengaluru',
    summary:
      'Industrial ML workflows predicting Calcined Petroleum Coke (CPC) quality from upstream Green Petroleum Coke measurements and rotary-kiln process data.',
    projects: [
      {
        title: 'CPC Quality Prediction',
        icon: 'chart',
        text: 'Models for HGI, sulphur, moisture, VMC, coarse, fines, VBD and real density using Python, pandas, NumPy and scikit-learn.',
        tags: ['Regression', 'scikit-learn', 'Process Data'],
      },
      {
        title: 'Ensemble Benchmarking',
        icon: 'layers',
        text: 'Benchmarked Random Forest, Extra Trees, XGBoost, CatBoost and LightGBM with MAE, RMSE, R² and feature-importance analysis.',
        tags: ['XGBoost', 'CatBoost', 'LightGBM'],
      },
      {
        title: 'Chronological Validation',
        icon: 'clock',
        text: 'Time-ordered validation and distribution-shift diagnostics to measure future-period generalisation instead of trusting random splits.',
        tags: ['Validation', 'Drift', 'Diagnostics'],
      },
      {
        title: 'Inference Workflow',
        icon: 'flow',
        text: 'Feature mapping, engineered-feature dependencies, prediction checks, constraint comparisons and VMC unit conversion for deployment.',
        tags: ['Inference', 'Pipelines', 'Dataiku'],
      },
    ],
  },
  {
    company: 'SAN Technovation Pvt. Ltd.',
    role: 'Data Analyst Intern',
    period: 'Jul 2025',
    place: 'Perundurai',
    projects: [
      {
        title: 'Data Analysis & Dashboards',
        icon: 'chart',
        text: 'Cleaned and analysed datasets with Python and SQL; built dashboards and summarised insights to support business decisions.',
        tags: ['Python', 'SQL', 'Dashboards'],
      },
    ],
  },
  {
    company: 'ShenAi Private Solutions',
    role: 'Project Intern',
    period: 'Aug 2024 – Oct 2024',
    place: 'Erode',
    projects: [
      {
        title: 'Real-time Speech-to-Text',
        icon: 'wave',
        text: 'Contributed to a deep-learning speech-to-text application — audio preprocessing, model integration and Python pipeline development.',
        tags: ['Deep Learning', 'Audio', 'Python'],
      },
    ],
  },
];

export const education = [
  {
    title: 'B.Tech — Artificial Intelligence and Data Science',
    place: 'Nandha Engineering College, Erode',
    period: 'Sep 2023 – Apr 2027',
    note: 'CGPA 8.4 / 10',
  },
];

export const certifications = [
  { title: 'Python 101 for Data Science', place: 'Cognitive Class', url: 'https://courses.cognitiveclass.ai/certificates/d99341bca67041bba6aca2bf94ed0baa' },
  { title: 'AI for Everyone', place: 'DeepLearning.AI', url: 'https://www.coursera.org/account/accomplishments/verify/96J8L93CW6O6' },
  { title: 'Cloud Computing', place: 'NPTEL', url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs107/Course/NPTEL25CS107S45600079810481934.pdf' },
  { title: 'Python Problem Solving (Basic)', place: 'HackerRank', url: 'https://www.hackerrank.com/certificates/iframe/657d2ed794f6' },
  { title: 'GenAI Mastery Workshop', place: 'NxtWave', url: 'https://cdn1.ccbp.in/misc/Buildathon-CertificateOfAppreciation/RNIVW5CWQI.png' },
];

// `image`: optional screenshot in public/ (e.g. '/projects/aegis.png'). A styled cover shows otherwise.
export const projects = [
  {
    title: 'AEGIS — Safety-First AI Coding Agent',
    text: 'Local-LLM coding agent with a bounded tool-calling loop, sandboxed execution and 10+ tools for filesystem, code search, terminal, Python and Git. Permission levels, command allowlists, approval-gated commits, test-evidence verification and an offline benchmark harness.',
    tags: ['Python', 'Ollama', 'Pydantic', 'pytest'],
    cover: 'AEGIS',
    image: '',
    live: '',
    repo: '',
  },
  {
    title: 'Predictive Maintenance & ML Monitoring',
    text: 'Random Forest on the AI4I 2020 dataset predicting machine failure from temperature, speed, torque and tool wear — 96.86% ROC-AUC, 78.43% recall at a 0.30 threshold. Django REST inference with a React live-telemetry dashboard.',
    tags: ['scikit-learn', 'Django REST', 'React', 'PostgreSQL'],
    cover: 'PdM',
    image: '',
    live: 'https://ai-powered-predictive-maintenance-r.vercel.app/',
    repo: '',
  },
  {
    title: 'M-Sand Quality Monitoring (AI + IoT)',
    text: 'End-to-end industrial quality-monitoring platform with computer-vision image classification, Flask inference APIs, SQLite storage and a React operator UI.',
    tags: ['OpenCV', 'Flask', 'React', 'IoT'],
    cover: 'CV',
    image: '',
    live: '',
    repo: '',
  },
  {
    title: 'Urudhunai — Hyperlocal Resource Network',
    text: 'Production full-stack platform connecting communities with essential resources — secure auth, REST APIs with Node/Express and a responsive React front end on Vercel and Render.',
    tags: ['React', 'Node.js', 'Express'],
    cover: 'UR',
    image: '',
    live: 'https://uruthunaiplatform.vercel.app/',
    repo: '',
  },
];

export const services = [
  {
    title: 'Predictive ML\nModelling',
    icon: 'chart',
    points: [
      'Regression & classification on tabular / process data',
      'Ensemble benchmarking (RF, XGBoost, CatBoost, LightGBM)',
      'Feature engineering with domain constraints',
      'Chronological validation & drift diagnostics',
    ],
  },
  {
    title: 'LLM Agents &\nAI Tooling',
    icon: 'spark',
    points: [
      'Local-LLM apps with Ollama',
      'Tool-calling agents with safety guardrails',
      'Structured outputs with Pydantic',
      'Evaluation harnesses for agent tasks',
    ],
  },
  {
    title: 'Model Deployment\n& APIs',
    icon: 'server',
    points: [
      'Inference APIs with FastAPI, Flask or Django REST',
      'Monitoring dashboards for model predictions',
      'Dockerised services on Linux',
      'Computer-vision pipelines into production apps',
    ],
  },
];
