// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Elango K',
  fullName: 'Elango Kandhasamy',
  role: 'AI/ML Engineer',
  location: 'Erode, Tamil Nadu, India',
  email: 'elangokandhasamy284@gmail.com',
  phone: '+91 91235 78496',
  resume: '/Elango_K_Resume.pdf',
  links: {
    github: 'https://github.com/elan026',
    linkedin: 'https://linkedin.com/in/elango-kandhasamy',
    leetcode: 'https://leetcode.com/u/elan026',
  },
  headline: 'I build ML systems that hold up after the notebook closes.',
  summary:
    'AI/ML engineering intern and final-year B.Tech AI & Data Science student. I work on industrial predictive ML — feature engineering, ensemble regression, chronological validation and inference pipelines — and I build local-LLM developer tools that are safe by design.',
  status: 'AI/ML Engineer Intern @ LivNSense GreenOps',
  openTo: 'Open to full-time AI/ML Engineer roles from 2027',
};

export const stats = [
  { value: '96.86%', label: 'ROC-AUC on predictive-maintenance model' },
  { value: '8', label: 'CPC quality targets modelled in production work' },
  { value: '5', label: 'Ensemble model families benchmarked' },
  { value: '8.4', label: 'CGPA · B.Tech AI & Data Science' },
];

export const experience = [
  {
    role: 'AI/ML Engineer Intern',
    company: 'LivNSense GreenOps Pvt. Ltd.',
    place: 'Bengaluru',
    period: 'Aug 2026 — Present',
    current: true,
    points: [
      'Build industrial ML workflows that predict Calcined Petroleum Coke (CPC) quality from upstream Green Petroleum Coke measurements and rotary-kiln process data.',
      'Train and evaluate models for HGI, sulphur, moisture, VMC, coarse, fines, VBD and real density with Python, pandas, NumPy and scikit-learn.',
      'Benchmark Random Forest, Extra Trees, XGBoost, CatBoost and LightGBM; evaluate with MAE, RMSE, R² and feature-importance analysis.',
      'Use chronological validation and distribution-shift diagnostics to measure future-period generalisation instead of trusting random splits.',
      'Prepare inference workflows: feature mapping, engineered-feature dependencies, prediction checks, constraint comparisons and VMC unit conversion.',
    ],
    tags: ['scikit-learn', 'XGBoost', 'CatBoost', 'LightGBM', 'Time-series', 'Dataiku'],
  },
  {
    role: 'Data Analyst Intern',
    company: 'SAN Technovation Pvt. Ltd.',
    place: 'Perundurai',
    period: 'Jul 2025',
    points: [
      'Cleaned and analysed datasets with Python and SQL; built dashboards for visualisation and reporting.',
      'Summarised analysis into insights that supported business decisions.',
    ],
    tags: ['Python', 'SQL', 'Dashboards'],
  },
  {
    role: 'Project Intern',
    company: 'ShenAi Private Solutions',
    place: 'Erode',
    period: 'Aug 2024 — Oct 2024',
    points: [
      'Contributed to a real-time speech-to-text application built on deep-learning techniques.',
      'Supported audio preprocessing, model integration and Python pipeline development.',
    ],
    tags: ['Deep Learning', 'Speech', 'Audio'],
  },
];

// Add `live` / `repo` URLs where available — buttons only render when set.
export const projects = [
  {
    id: 'aegis',
    name: 'AEGIS',
    kind: 'AI Engineering · Agents',
    tagline: 'Safety-first AI coding agent running on local LLMs.',
    description:
      'A local-LLM coding agent with a bounded tool-calling loop, sandboxed execution and 10+ tools covering filesystem, code search, terminal, Python and Git. Every risky action is gated, and every "done" must be backed by test evidence.',
    highlights: [
      'Workspace path validation, permission levels, command allowlists, timeouts and output limits',
      'Approval-gated Git commits and automated repair handling',
      'Multi-step planning, structured reports and persistent project memory',
      'Offline benchmark harness scoring task completion, tests and unnecessary file changes',
    ],
    metrics: [
      { k: 'tools', v: '10+' },
      { k: 'runtime', v: 'Ollama' },
      { k: 'verify', v: 'test-evidence' },
    ],
    stack: ['Python', 'Ollama', 'Pydantic', 'PyYAML', 'pytest'],
    repo: '',
    live: '',
    featured: true,
  },
  {
    id: 'pdm',
    name: 'Predictive Maintenance & Model Monitoring',
    kind: 'Classical ML · MLOps',
    tagline: 'Real-time machine-failure risk with a live monitoring dashboard.',
    description:
      'Random Forest classifier trained on the AI4I 2020 dataset to estimate machine failure risk from temperature, rotational speed, torque and tool wear — served through Django REST and visualised in a React dashboard with live telemetry and simulation controls.',
    highlights: [
      'Threshold tuned to 0.30 to favour recall on costly failures',
      'Real-time inference API returning failure probabilities per reading',
      'Dashboard: machine health, telemetry, prediction history and alerts',
      'Sensor simulation workflow for demoing failure scenarios',
    ],
    metrics: [
      { k: 'ROC-AUC', v: '96.86%' },
      { k: 'recall', v: '78.43%' },
      { k: 'threshold', v: '0.30' },
    ],
    stack: ['scikit-learn', 'Django REST', 'React', 'PostgreSQL', 'Supabase', 'Render'],
    repo: '',
    live: 'https://ai-powered-predictive-maintenance-r.vercel.app/',
    featured: true,
  },
  {
    id: 'msand',
    name: 'M-Sand Quality Monitoring',
    kind: 'Computer Vision · IoT',
    tagline: 'AI-enabled industrial quality inspection for manufactured sand.',
    description:
      'End-to-end quality monitoring platform combining IoT capture, computer-vision classification and a Flask inference backend, with a React front end for operators.',
    highlights: [
      'Backend APIs for real-time image classification',
      'ML models integrated into production software',
      'Architecture designed for industrial deployment',
    ],
    metrics: [
      { k: 'task', v: 'image cls.' },
      { k: 'serving', v: 'Flask API' },
    ],
    stack: ['OpenCV', 'Flask', 'React', 'SQLite', 'IoT'],
    repo: '',
    live: '',
  },
  {
    id: 'urudhunai',
    name: 'Urudhunai',
    kind: 'Full-stack · Live',
    tagline: 'Hyperlocal community resource network.',
    description:
      'Production full-stack platform connecting communities with essential resources — secure auth, REST APIs and a responsive React front end, deployed cloud-native.',
    highlights: [
      'Secure authentication and RESTful APIs with Node.js and Express',
      'Deployed on Vercel and Render',
    ],
    metrics: [{ k: 'status', v: 'live' }],
    stack: ['React', 'Node.js', 'Express', 'Vercel', 'Render'],
    repo: '',
    live: 'https://uruthunaiplatform.vercel.app/',
  },
];

export const skills = [
  {
    group: 'Machine Learning',
    items: ['scikit-learn', 'XGBoost', 'CatBoost', 'LightGBM', 'Random Forest', 'Extra Trees', 'Ensemble learning', 'Regression'],
  },
  {
    group: 'Deep Learning & CV',
    items: ['PyTorch', 'TensorFlow', 'Keras', 'OpenCV', 'Computer vision'],
  },
  {
    group: 'Data & Evaluation',
    items: ['pandas', 'NumPy', 'Feature engineering', 'Time-series / process data', 'Chronological validation', 'Distribution-shift diagnostics', 'MAE · RMSE · R²'],
  },
  {
    group: 'LLM & AI Engineering',
    items: ['Ollama', 'Local LLMs', 'Tool calling', 'Agents', 'Pydantic'],
  },
  {
    group: 'Serving & Backend',
    items: ['FastAPI', 'Flask', 'Django REST', 'REST APIs', 'MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    group: 'Languages & Tools',
    items: ['Python', 'SQL', 'Java', 'Docker', 'Git', 'Linux', 'pytest', 'Jupyter', 'Dataiku'],
  },
];

export const education = {
  degree: 'B.Tech, Artificial Intelligence and Data Science',
  school: 'Nandha Engineering College, Erode',
  period: 'Sep 2023 — Apr 2027',
  score: 'CGPA 8.4 / 10',
};

// Add certificate URLs in `url` to make them clickable.
export const certifications = [
  { name: 'Python 101 for Data Science', by: 'Cognitive Class', url: 'https://courses.cognitiveclass.ai/certificates/d99341bca67041bba6aca2bf94ed0baa' },
  { name: 'AI for Everyone', by: 'DeepLearning.AI', url: 'https://www.coursera.org/account/accomplishments/verify/96J8L93CW6O6' },
  { name: 'Cloud Computing', by: 'NPTEL', url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs107/Course/NPTEL25CS107S45600079810481934.pdf' },
  { name: 'Python Problem Solving (Basic)', by: 'HackerRank', url: 'https://www.hackerrank.com/certificates/iframe/657d2ed794f6' },
  { name: 'GenAI Mastery Workshop', by: 'NxtWave', url: 'https://cdn1.ccbp.in/misc/Buildathon-CertificateOfAppreciation/RNIVW5CWQI.png' },
];
