// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update the site.
// Content aligned with the updated December 2026 resume.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Elango',
  fullName: 'Elango Kandhasamy',
  title: 'AI/ML Engineer',
  keywords: 'Industrial AI/ML • Predictive Modeling • Feature Engineering • Ensemble Learning • Time-series & Process Data • Local LLMs • Python',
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
    'AI/ML Engineer Intern and B.Tech Artificial Intelligence and Data Science student with hands-on experience developing machine learning workflows for industrial applications in petroleum refining. Skilled in Python, data preprocessing, feature engineering, ensemble learning, model evaluation, and time-series/process data analysis. At LivNSense GreenOps, I work on CPC quality prediction and DCU heater fouling monitoring and energy-optimization workflows using multi-year industrial historian data. I also build AI-powered applications and local-LLM developer tools, including AEGIS, a safety-first AI coding agent.',
};

export const stats = [
  { value: '96.86%', label: 'ROC-AUC\npredictive maintenance' },
  { value: '04+', label: 'Featured\nprojects' },
  { value: '03', label: 'Industry\ninternships' },
];

// Levels are self-ratings (0–100) — adjust freely.
export const skills = [
  {
    group: 'Machine Learning',
    note: 'Core focus',
    icon: 'brain',
    items: [
      ['Regression & Classification', 90],
      ['Ensemble Learning', 90],
      ['Feature Engineering', 88],
      ['Model Evaluation & Validation', 88],
      ['Time-series / Process Data Analysis', 82],
    ],
  },
  {
    group: 'ML Frameworks & Models',
    note: 'Applied modelling',
    icon: 'layers',
    items: [
      ['scikit-learn', 90],
      ['XGBoost · CatBoost · LightGBM', 85],
      ['Random Forest · Extra Trees', 88],
      ['TensorFlow · PyTorch · Keras', 75],
      ['OpenCV', 78],
    ],
  },
  {
    group: 'AI Engineering',
    note: 'LLMs & agent tooling',
    icon: 'spark',
    items: [
      ['Ollama & Local LLMs', 85],
      ['Tool Calling & Agents', 85],
      ['Pydantic / Structured Output', 80],
    ],
  },
  {
    group: 'Programming & Data Analysis',
    note: 'Languages & libraries',
    icon: 'code',
    items: [
      ['Python', 92],
      ['SQL', 82],
      ['Java', 65],
      ['pandas · NumPy', 92],
    ],
  },
  {
    group: 'Backend & Databases',
    note: 'APIs & application development',
    icon: 'server',
    items: [
      ['Flask · FastAPI · Django', 85],
      ['REST APIs', 85],
      ['MySQL · MongoDB · SQLite', 78],
    ],
  },
  {
    group: 'Tools & Platforms',
    note: 'Development workflow',
    icon: 'tool',
    items: [
      ['Dataiku DSS · Jupyter', 82],
      ['Git · Linux · Docker', 80],
      ['pytest', 78],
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
      'Developing industrial AI/ML workflows across petroleum-refining applications, with a focus on Calcined Petroleum Coke (CPC) quality prediction and Delayed Coker Unit (DCU) heater fouling monitoring and energy optimization.',
    projects: [
      {
        title: 'CPC Quality Prediction',
        icon: 'chart',
        text: 'Developing predictive models for HGI, sulphur, moisture, VMC, coarse, fines, VBD and real density using upstream Green Petroleum Coke (GPC) measurements and rotary-kiln process data.',
        tags: ['Regression', 'CPC / GPC', 'Process Data'],
      },
      {
        title: 'Ensemble Model Benchmarking',
        icon: 'layers',
        text: 'Benchmarking Random Forest, Extra Trees, XGBoost, CatBoost and LightGBM with MAE, RMSE, R² and feature-importance analysis using Python, pandas, NumPy and scikit-learn.',
        tags: ['Random Forest', 'XGBoost', 'CatBoost', 'LightGBM'],
      },
      {
        title: 'DCU Heater Data Engineering',
        icon: 'layers',
        text: 'Processing 2021–2026 historian datasets with 5-minute operating data across six heater passes, including flow, pressure, COT, TMT, fuel-gas consumption and combustion parameters. Preparing ML-ready data through PI tag standardization, data-quality assessment and missing-value imputation using Dataiku DSS and Python.',
        tags: ['Dataiku DSS', 'Historian Data', 'Data Quality'],
      },
      {
        title: 'Heater Fouling & Thermal Analysis',
        icon: 'chart',
        text: 'Performing pass-wise thermal and operating-condition analysis, engineering tube-metal temperature differentials, and using Pearson, Spearman and quantile-based correlation analysis to investigate heater performance and fouling behavior.',
        tags: ['Feature Engineering', 'Correlation Analysis', 'Thermal Analysis'],
      },
      {
        title: 'Predictive Monitoring Methodologies',
        icon: 'chart',
        text: 'Developing ML methodologies for heater fouling severity estimation, anomaly detection, run-length forecasting and fuel-consumption prediction, with operating-condition normalization and chronological validation.',
        tags: ['Anomaly Detection', 'Forecasting', 'Chronological Validation'],
      },
      {
        title: 'Model Inference Preparation',
        icon: 'flow',
        text: 'Designing inference workflows covering feature mapping, engineered-feature dependencies, prediction validation, operating constraints and CPC-specific VMC unit conversion.',
        tags: ['Inference', 'Validation', 'Deployment Readiness'],
      },
    ],
  },
  {
    company: 'SAN Technovation Pvt. Ltd.',
    role: 'Data Analyst Intern',
    period: 'Jun 2025 – Jul 2025',
    place: 'Perundurai',
    summary:
      'Gained practical exposure to data preparation, business reporting, dashboard development and recruitment operations analytics.',
    projects: [
      {
        title: 'Data Analysis & Preparation',
        icon: 'chart',
        text: 'Performed data preparation, cleaning, filtering and analysis using Microsoft Excel to support business reporting workflows.',
        tags: ['Microsoft Excel', 'Data Cleaning', 'Analysis'],
      },
      {
        title: 'Power BI Reporting',
        icon: 'chart',
        text: 'Built interactive Power BI dashboards and applied DAX formulas to calculate business metrics and support analytical reporting.',
        tags: ['Power BI', 'DAX', 'Dashboards'],
      },
      {
        title: 'Recruitment Operations Workflow',
        icon: 'tool',
        text: 'Explored Ceipal ATS workflows covering applicant data management, interview tracking, vendor data sharing and operational reporting, along with data modeling and relationships across tables.',
        tags: ['Ceipal ATS', 'Data Modeling', 'Reporting'],
      },
    ],
  },
  {
    company: 'ShenAi Private Solutions',
    role: 'AI/ML Engineer Intern',
    period: 'Aug 2024 – Oct 2024',
    place: 'Erode',
    summary:
      'Contributed to the development of a Speech-to-Text application through speech-recognition research, audio dataset preparation and ML/DL model experimentation.',
    projects: [
      {
        title: 'Speech-to-Text Application',
        icon: 'wave',
        text: 'Collected and preprocessed raw audio datasets, converted samples into WAV format, and participated in model training and testing using Python, PyTorch and Keras.',
        tags: ['Speech Recognition', 'PyTorch', 'Keras'],
      },
      {
        title: 'Model Evaluation & Application Workflow',
        icon: 'chart',
        text: 'Evaluated model performance, investigated transcription errors and contributed to iterative model refinement and Python-based speech-processing workflows involving Flask and Streamlit.',
        tags: ['Model Evaluation', 'Flask', 'Streamlit'],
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
  {
    title: 'Python 101 for Data Science',
    place: 'Cognitive Class',
    url: 'https://courses.cognitiveclass.ai/certificates/d99341bca67041bba6aca2bf94ed0baa',
  },
  {
    title: 'AI for Everyone',
    place: 'DeepLearning.AI',
    url: 'https://www.coursera.org/account/accomplishments/verify/96J8L93CW6O6',
  },
  {
    title: 'Cloud Computing',
    place: 'NPTEL',
    url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs107/Course/NPTEL25CS107S45600079810481934.pdf',
  },
  {
    title: 'Python Problem Solving (Basic)',
    place: 'HackerRank',
    url: 'https://www.hackerrank.com/certificates/iframe/657d2ed794f6',
  },
  {
    title: 'GenAI Mastery Workshop',
    place: 'NxtWave',
    url: 'https://cdn1.ccbp.in/misc/Buildathon-CertificateOfAppreciation/RNIVW5CWQI.png',
  },
];

// `image`: optional screenshot in public/ (e.g. '/projects/aegis.png'). A styled cover shows otherwise.
export const projects = [
  {
    title: 'AEGIS — Safety-First AI Coding Agent',
    text: 'Built a local-LLM coding agent with a bounded tool-calling loop, sandboxed execution and 10+ tools for filesystem, code search, terminal, Python and Git workflows. Includes workspace path validation, permission levels, approval-gated Git commits, command allowlists, execution timeouts, output limits, test-evidence-based task verification, automated repair handling, multi-step planning, persistent project memory and an offline benchmark harness.',
    tags: ['Python', 'Ollama', 'Pydantic', 'PyYAML', 'pytest'],
    cover: 'AEGIS',
    image: '',
    live: '',
    repo: 'https://github.com/elan026/AI-Coding-Agent',
  },
  {
    title: 'Predictive Maintenance & Real-Time ML Monitoring',
    text: 'Developed a Random Forest model using the AI4I 2020 Predictive Maintenance dataset to estimate industrial machine failure risk from temperature, rotational speed, torque and tool wear. Achieved 96.86% ROC-AUC and 78.43% recall on the test dataset at a 0.30 classification threshold. Integrated inference through Django REST APIs and built a React dashboard for machine health, telemetry, prediction history, alerts and simulation controls.',
    tags: ['Python', 'scikit-learn', 'Random Forest', 'Django REST', 'React', 'PostgreSQL'],
    cover: 'PdM',
    image: '',
    live: 'https://ai-powered-predictive-maintenance-r.vercel.app/',
    repo: 'https://github.com/elan026/AI-Powered-Predictive-Maintenance-Real-Time-CNC-Machine-Health-Monitoring-System',
  },
  {
    title: 'Urudhunai — Hyperlocal Community Resource Network',
    text: 'Designed and developed a full-stack platform connecting communities with essential resources. Implemented secure authentication and RESTful APIs using Node.js and Express, built a responsive React frontend, and deployed the application using Vercel and Render.',
    tags: ['React', 'Node.js', 'Express', 'REST APIs'],
    cover: 'UR',
    image: '',
    live: 'https://uruthunaiplatform.vercel.app/',
    repo: 'https://github.com/elan026/uruthunai-hyperlocal-resource-network',
  },
  {
    title: 'AI-Powered IoT M-Sand Quality Monitoring System',
    text: 'Developed an IoT-enabled prototype for M-Sand quality monitoring using ESP32 sensors and a Flask backend. Integrated DHT22, capacitive moisture and HX711 load-cell sensors for collecting operational readings and transmitting them to the backend. Implemented a real-time dashboard with SQLite storage and a MobileNetV2-based regression workflow for fineness modulus prediction from images.',
    tags: ['Python', 'Flask', 'TensorFlow', 'MobileNetV2', 'ESP32', 'IoT', 'Computer Vision', 'SQLite'],
    cover: 'IOT',
    image: '',
    live: '',
    repo: 'https://github.com/elan026/msand_project',
  },
  {
    title: 'Hospital Management System (HMS) Dashboard',
    text: 'Developed a full-stack Hospital Management System using React, Node.js, Express.js and MySQL. Built a centralized dashboard to manage hospital operations, integrate backend REST APIs, and organize patient and administrative data. Containerized the application using Docker and explored Kubernetes-based deployment for scalable application management.',
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST APIs', 'Docker', 'Kubernetes'],
    cover: 'HMS',
    image: '',
    live: 'https://hms-dashboard-one.vercel.app',
    repo: 'https://github.com/elan026/hms_dashboard',
  },

  {
    title: 'Multilingual Speech-to-Text Web Application',
    text: 'Developed a speech-to-text application supporting real-time transcription in multiple Indian languages, including Tamil, Hindi, Telugu, Kannada and Malayalam. Implemented microphone-based speech recognition, audio upload and transcription workflows, with an additional Whisper-based transcription pipeline using Hugging Face. Integrated language selection, transcript translation and downloadable transcription documents through web interfaces.',
    tags: ['Python', 'Flask', 'Streamlit', 'Whisper', 'Hugging Face', 'Speech Recognition', 'NLP'],
    cover: 'S2T',
    image: '',
    live: 'https://spch-2-txt.streamlit.app/',
    repo: 'https://github.com/elan026/S2T',
  },

  {
    title: 'Resource-Aware ETA Prediction — Guideline Layer',
    text: 'Implemented a research-oriented proof of concept for a resource-aware monitoring layer that operates alongside ETA prediction models. Developed monitoring, threshold checking, warning and logging modules to track CPU, memory, battery and bandwidth usage during inference. Built a closed-loop orchestration workflow with model comparison, resource profiling, alerts, JSONL logging, experiment reports and an interactive FastAPI dashboard for live simulation.',
    tags: ['Python', 'Machine Learning', 'FastAPI', 'scikit-learn', 'XGBoost', 'Resource Monitoring', 'Data Visualization'],
    cover: 'ETA',
    image: '',
    live: '',
    repo: 'https://github.com/elan026/research_experiment',
  },

  {
    title: 'Student360 — Comprehensive Student Management System',
    text: 'Developed a full-stack educational management platform with dedicated Admin, Faculty and Student applications. Implemented role-based access control, student and faculty onboarding, academic progress tracking and dynamic dashboards. Built the backend using Node.js and Express with MySQL, JWT authentication and Joi validation, with Redis caching and Docker-based deployment support.',
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'JWT', 'RBAC', 'Redis', 'Docker', 'Kubernetes'],
    cover: 'S360',
    image: '',
    live: '',
    repo: 'https://github.com/elan026/student-360',
  },

  {
    title: 'RAG-Based AI Document Assistant',
    text: 'Built a Retrieval-Augmented Generation chatbot that allows users to upload PDF documents and ask context-aware questions. Implemented document text extraction, text chunking, embedding generation and FAISS vector indexing, with Ollama-powered LLaMA models for answering questions using retrieved document context. Developed an interactive Streamlit interface for document-based question answering.',
    tags: ['Python', 'RAG', 'LangChain', 'FAISS', 'Ollama', 'LLaMA', 'Streamlit'],
    cover: 'RAG',
    image: '',
    live: '',
    repo: 'https://github.com/elan026/RAG_AI_Chatbot',
  },

  {
    title: 'Geospatial File Measurement API',
    text: 'Developed a FastAPI-based geospatial processing service that accepts zipped ESRI Shapefiles and KML files, extracts geographic features and calculates spatial measurements. Implemented coordinate reference system handling and dynamic UTM projection to calculate polygon areas in square meters and line lengths in meters. Designed modular file parsers, metadata storage, validation, structured API responses and automated tests.',
    tags: ['Python', 'FastAPI', 'Geospatial', 'Shapefile', 'KML', 'CRS', 'Pydantic', 'Docker'],
    cover: 'GIS',
    image: '',
    live: '',
    repo: 'https://github.com/elan026/Geospatial-File-Measurement-API',
  },
];

export const services = [
  {
    title: 'Predictive ML\nModelling',
    icon: 'chart',
    points: [
      'Regression & classification on tabular and industrial process data',
      'Ensemble benchmarking (Random Forest, Extra Trees, XGBoost, CatBoost, LightGBM)',
      'Feature engineering with domain and operating constraints',
      'Chronological validation, model diagnostics and distribution-shift analysis',
    ],
  },
  {
    title: 'LLM Agents &\nAI Tooling',
    icon: 'spark',
    points: [
      'Local-LLM applications with Ollama',
      'Tool-calling agents with sandboxing and safety guardrails',
      'Structured outputs and validation with Pydantic',
      'Task verification and offline evaluation harnesses',
    ],
  },
  {
    title: 'Model Deployment\n& APIs',
    icon: 'server',
    points: [
      'Inference APIs with FastAPI, Flask or Django REST',
      'ML integration into dashboards and software applications',
      'Dockerised services and development workflows on Linux',
      'Computer-vision pipelines for industrial applications',
    ],
  },
];