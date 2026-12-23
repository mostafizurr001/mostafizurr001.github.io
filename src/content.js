// All site copy lives here. Text is carried over verbatim from the original index.html.

export const SCHOLAR = 'https://scholar.google.com/citations?user=XIoOgxQAAAAJ&hl=en';
export const GITHUB = 'https://github.com/mostafizurr001';
export const EMAIL = 'md.mostafizur.rahman.fahim@gmail.com';
export const CURRENT_PROJECT = 'https://github.com/mostafizurr001/ai-coding-agent-dependency-audit';

export const profile = {
  name: 'Md Mostafizur Rahman',
  roles: ['AI Engineer', 'Data Analyst', 'Independent Researcher'],
  location: 'Troy, Alabama, USA',
  lede:
    'I build machine-learning systems, data pipelines, and research tools — and I study whether the explanations AI agents give for their work can actually be trusted.',
  about:
    'AI Engineer and Data Analyst with a strong foundation in Python, machine learning, and database management. Master’s student in Computer Science at Troy University with publications in AI-driven decision support, deep-learning-based cybersecurity risk assessment, and bioinformatics tooling. Currently conducting independent, audit-driven research on evaluating declared step dependencies in AI coding-agent traces — with a focus on preregistration, full provenance, and honest reporting of limitations.',
};

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'publications', label: 'Publications' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const education = [
  {
    degree: 'Master of Science in Computer Science',
    school: 'Troy University, Troy, Alabama',
    period: 'Aug 2023 – Dec 2025',
    body: 'Research focus: Artificial Intelligence, Deep Learning, and System Security.',
  },
  {
    degree: 'Bachelor of Science in Computer Science and Engineering',
    school: 'BRAC University, Dhaka, Bangladesh',
    period: 'Jan 2018 – Aug 2022',
    body: 'Undergraduate thesis: Privacy-preserving healthcare data management system using blockchain technology.',
    link: { label: 'Repository record', href: 'https://dspace.bracu.ac.bd:8443/xmlui/handle/10361/24059' },
  },
];

export const publications = [
  {
    title: 'AI-Driven Decision Support Systems for Strategic Business Intelligence in SMEs',
    venue: 'Journal of Information Systems Engineering & Management (JISEM)',
    year: '2025',
    body: 'Designed an AI-driven decision support system integrating deep learning models and predictive analytics to help SMEs make data-driven strategic decisions with reduced latency. Stack: Python, TensorFlow, Scikit-learn, Power BI, SQL.',
    tags: ['Decision support', 'Predictive analytics', 'Business intelligence'],
  },
  {
    title: 'Shifting Correlative Trends of GC% Content and 3′ UTR Length',
    venue: 'Biomedical Journal of Scientific & Technical Research (BJSTR), Vol. 63, Issue 1',
    year: '2025',
    body: 'Co-authored study reporting a moderate positive correlation (r = 0.52) between low GC% content and 3′ UTR length, and a moderate negative correlation (r = −0.57) between high GC% content and 3′ UTR length. The findings are consistent with earlier work on the asymmetric distribution of microRNA target sites along the 3′ UTR and suggest nucleotide composition may influence cis-acting regulatory elements there.',
    tags: ['Bioinformatics', 'Genomics', 'Gene regulation'],
    href: 'https://ideas.repec.org/a/abf/journl/v63y2025i1p55174-55175.html',
  },
  {
    title: 'Cybersecurity Risk Assessment Framework for MIS Platforms Using Deep Learning Techniques',
    venue: 'International Journal of Communication Networks and Information Security (IJCNIS)',
    year: '2024',
    body: 'Developed a hybrid CNN-RNN architecture to evaluate and classify risk levels in management information systems, achieving 94.2% accuracy in detecting anomalies and potential breaches.',
    tags: ['Cybersecurity', 'CNN-RNN', 'Risk assessment'],
  },
  {
    title: 'SRNA and RMSE: Web Tools for Assessing Nucleotide Composition',
    venue: 'Biomedical Journal of Scientific & Technical Research (BJSTR)',
    year: '2023',
    body: 'Built two web-based tools (SRNA 1.0, RMSE 1.0) enabling batch retrieval of up to ~1,000 RefSeq nucleotide sequences and computation of composition metrics (GC%, AT%, Z-DNA propensity) with intra-gene fragmentation analysis. Stack: Python, Streamlit, Biopython, NCBI RefSeq API.',
    tags: ['Bioinformatics', 'Web tooling', 'Sequence analysis'],
  },
  {
    title: 'Self-Supervised Learning in AI: Transforming Data Efficiency and Model Generalization in Machine Learning',
    venue: 'S. Nahar, M. M. Rahman, M. M. Rahman, M. M. Rahman, M. Shafiq',
    year: '2023',
    // Google Scholar lists no venue or abstract for this entry, so none is shown here.
    tags: ['Self-supervised learning', 'Machine learning'],
    href: 'https://scholar.google.com/scholar?cluster=10193819645710541840&hl=en',
    linkLabel: 'View on Google Scholar',
  },
];

// group: 'featured' = main projects, 'research' = open research code and tools
export const projects = [
  {
    group: 'featured',
    title: 'AI-Powered Stock Analyzer',
    body: 'Interactive stock-market dashboard with real-time visualization (line, candlestick, OHLC, area charts), technical indicators, and ML price forecasting using Linear Regression, Random Forest, and XGBoost.',
    tags: ['Python', 'Data viz', 'XGBoost'],
  },
  {
    group: 'featured',
    title: 'Privacy-Preserving Healthcare Management (Blockchain)',
    body: 'Blockchain-based patient-data system aligned with HIPAA/GDPR: smart-contract access control, IPFS decentralized storage, zero-knowledge proofs, and on-chain audit trails.',
    tags: ['Blockchain', 'IPFS', 'ZKP'],
  },
  {
    group: 'featured',
    title: 'AutoML Platform',
    body: 'End-to-end AutoML framework: data ingestion, preprocessing, algorithm selection, and hyperparameter optimization (Optuna), deployed via FastAPI with Redis caching and Docker Compose microservices.',
    tags: ['FastAPI', 'Docker', 'Optuna'],
  },
  {
    group: 'featured',
    title: 'AI Coding-Agent Dependency Audit',
    body: 'Independent research project: a reproducible pilot and proposed preregistered study measuring whether AI agents’ declared step dependencies agree with blinded annotations and have behavioral consequences under interventions.',
    tags: ['AI safety', 'Evaluation', 'Open research'],
    href: 'https://github.com/mostafizurr001/ai-coding-agent-dependency-audit',
  },
  {
    group: 'research',
    title: 'Observability Ceiling for LLM-Agent Failure Monitors',
    body: 'Pre-registered measurement stack testing whether requiring agents to emit per-step commitment and dependency records raises how much failure evidence a trajectory prefix contains. The pipeline refuses to report anything its input data cannot support.',
    tags: ['LLM agents', 'Pre-registration', 'Evaluation'],
    href: 'https://github.com/mostafizurr001/obsceiling',
    status: 'Status: code validated on simulated data with planted ground truth; on public data the pipeline returns INCONCLUSIVE. No real-data result yet.',
  },
  {
    group: 'research',
    title: 'Stealth-Residue Forensics',
    body: 'Pre-registered study of whether the forensic signature left by watermark removal stays detectable against an attacker that is optimised to avoid leaving one, with distortion-matched controls and leave-one-remover-out evaluation.',
    tags: ['Image forensics', 'Watermarking', 'Pre-registration'],
    href: 'https://github.com/mostafizurr001/stealth-residue-forensics',
    status: 'Status: pipeline and tests run on a synthetic pilot corpus; the learned watermark schemes attach through adapters and are not bundled.',
  },
  {
    group: 'research',
    title: 'Lineage-Aware Auditing of AI-Generated Segmentation Labels',
    body: 'Tests whether using the training lineage of auditing models finds wrong AI-generated medical labels that naive consensus misses, checked against real expert references with a pre-specified decision rule.',
    tags: ['Medical imaging', 'Model auditing', 'Reproducibility'],
    href: 'https://github.com/mostafizurr001/lineage-audit',
    status: 'Status: code, configs, downloaders and tests are included; the repository contains no results yet.',
  },
  {
    group: 'research',
    title: 'QSR-ND: Precision Ceiling for Wearable AF Detection',
    body: 'Measures how much information real ECG recordings carry about atrial fibrillation, converts it into bounds on the accuracy any model could reach, and compares trained baselines against those bounds. Estimators are checked against known-answer channels before touching real data.',
    tags: ['Information theory', 'ECG / AF', 'Healthcare AI'],
    href: 'https://github.com/mostafizurr001/qsr-nd-precision-ceiling',
    status: 'Status: research code with a 17-test suite; the full real-data analysis is meant to be run from the included Colab notebook.',
  },
  {
    group: 'research',
    title: 'QSR-ND: Federated Conformal AF-Burden Estimation',
    body: 'Federated learning pipeline that estimates atrial-fibrillation burden with distribution-free coverage guarantees, stress-tested under client dropout and bandwidth-capped calibration reporting.',
    tags: ['Federated learning', 'Conformal prediction', 'Healthcare AI'],
    href: 'https://github.com/mostafizurr001/qsr-nd-federated-conformal',
    status: 'Status: pipeline implemented and tested on synthetic controls; the real PhysioNet cohort needs a separate download.',
  },
  {
    group: 'research',
    title: 'LOCAL_BOT (JARVIS)',
    body: 'Local AI agent for macOS with a voice and HUD interface. It plans and runs tools on the machine, logs every tool call before it runs, and queues irreversible actions for approval. The core needs only PyYAML and can fall back to offline models.',
    tags: ['AI agents', 'macOS', 'Audit logging'],
    href: 'https://github.com/mostafizurr001/local-bot',
    status: 'Status: core, machine, web, scheduling and voice interface done; the code-builder milestone is not started.',
  },
  {
    group: 'research',
    title: 'Personal_Agent',
    body: 'Human-in-the-loop assistant for finding PhD openings: an eligibility filter that flags unknown fields instead of guessing, extraction that must quote the source verbatim, approval-gated outreach drafts, and a safety scan before any GitHub sync.',
    tags: ['Automation', 'Human-in-the-loop', 'Python'],
    href: 'https://github.com/mostafizurr001/personal-agent',
    status: 'Status: logic tested with stubs and fake transports; live crawling, model extraction and email sending have not been run.',
  },
];

export const researchNote =
  'Each repository states what is validated and what is not. None of these claims a real-data result that the repository does not contain.';

export const experience = [
  {
    role: 'Jr. System Support Engineer',
    org: 'SMAC IT, Dhaka',
    period: 'Jun 2022 – Jul 2023',
    points: [
      'Monitored and optimized ESET Endpoint network security, reducing potential threats.',
      'Implemented a ticketing automation system that cut average issue-resolution time.',
      'Led cross-departmental workshops improving collaboration and technical problem-solving.',
    ],
  },
  {
    role: 'Data Analyst',
    org: 'Work Trooper (Remote)',
    period: 'Aug 2021 – Mar 2022',
    points: [
      'Developed predictive analytics pipelines improving data accuracy and reporting efficiency.',
      'Automated large-scale database workflows with Python and MySQL.',
      'Collaborated with cross-functional teams to improve business decision models.',
    ],
  },
  {
    role: 'Data Crawler',
    org: 'Work Trooper (Remote)',
    period: 'Jan 2021 – Jul 2021',
    points: [
      'Built Python-based web-scraping tools for automated lead generation.',
      'Implemented AJAX-based real-time data retrieval improving data accuracy.',
      'Reduced manual data-extraction effort by ~40% through task automation.',
    ],
  },
];

// Grouping only reorganizes the original flat skill list; no skill was added or removed.
export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'JavaScript', 'MATLAB', 'Shell'] },
  { group: 'Machine learning', items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras', 'OpenCV'] },
  { group: 'Data & analytics', items: ['Pandas', 'NumPy', 'Statistical modeling', 'Tableau', 'Power BI'] },
  { group: 'Databases', items: ['MySQL', 'MongoDB', 'PostgreSQL'] },
  { group: 'Systems & security', items: ['Docker', 'Linux', 'Cybersecurity', 'Blockchain'] },
  { group: 'Tooling', items: ['FastAPI', 'Redis', 'Git/GitHub', 'LaTeX'] },
];

export const interests = [
  'Deep learning & GANs',
  'AI decision support',
  'Cybersecurity risk',
  'Trustworthy & robust AI',
  'Data privacy & blockchain',
  'Quantum technology',
  'Biomedical engineering',
];
