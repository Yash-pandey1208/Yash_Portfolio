import heroWorkspaceImg from '../assets/images/hero_sunlit_desk_editorial_1798121065149.jpg';

export type ProjectCategory = 'Full-Stack' | 'Cybersecurity' | 'AI/ML';

export interface SkillItem {
  name: string;
  role: string;
}

export interface SkillCategory {
  title: string;
  category: 'core_ml' | 'web_db' | 'concepts';
  index: string;
  description: string;
  skills: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  categoryLabel: string;
  status: string;
  isDeployed: boolean;
  summary: string;
  problem: string;
  implementationHighlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
  imageAlt: string;
}

export interface Credential {
  id: string;
  title: string;
  examCode: string;
  issuer: string;
  domain: string;
  description: string;
  verifyUrl: string;
  badgeImageUrl: string;
  badgeImageFallbackUrl: string;
  badgeAlt: string;
}

export interface InterestPillar {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const HERO_VISUAL = {
  src: heroWorkspaceImg,
  alt: 'Warm sunlit oak study desk with a laptop, open cream notebook with pencil sketches, deep forest green ceramic mug, and small terracotta plant by a window',
};

export const ENGINEERING_NOTE = {
  label: 'Engineering Note',
  quote:
    'I prefer software that explains itself—clear schemas, readable code paths, and honest interfaces built for the people who depend on them.',
  attribution: 'Yash Pandey — Working principle',
};

const RECIPIENT_EMAIL = 'yashpandey2211@gmail.com';

export const CONTACT_CONFIG = {
  recipientEmail: RECIPIENT_EMAIL,
  subjectOptions: [
    'AI/ML Opportunity or Internship',
    'Software Engineering Collaboration',
    'Project Inquiry or Technical Discussion',
    'General Inquiry',
  ],
};

export const PERSONAL_INFO = {
  name: 'Yash Pandey',
  role: 'AI/ML & Software Developer',
  headline:
    'I build applied machine learning tools, security dashboards, and clear full-stack software.',
  location: 'India',
  email: RECIPIENT_EMAIL,
  links: {
    github: 'https://github.com/Yash-pandey1208',
    linkedin: 'https://www.linkedin.com/in/yash-pandey-577106381/',
    leetcode: 'https://leetcode.com/u/YASH_2211/',
    email: `mailto:${RECIPIENT_EMAIL}`,
  },
  aboutParagraphs: [
    'My work sits at the overlap of machine learning, data engineering, and practical web software. I start from concrete questions—how a team inspects sales shifts, traces a suspicious network flow, or turns a raw resume into a clean site.',
    'Most days that means writing Python pipelines, designing relational schemas in SQL and Supabase, and shipping React interfaces that keep technical decisions readable rather than hidden.',
    'I enjoy collaborating on thoughtful products, open-source tooling, and fast-moving engineering problems where careful structure makes the difference.',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Core & Machine Learning',
    category: 'core_ml',
    index: '01',
    description:
      'Numerical computing, exploratory analysis, model workflows, and structured language-model pipelines written in Python.',
    skills: [
      { name: 'Python', role: 'Primary Language' },
      { name: 'Pandas', role: 'Data Processing' },
      { name: 'NumPy', role: 'Numerical Compute' },
      { name: 'Matplotlib', role: 'Visualization' },
      { name: 'LLM Workflows', role: 'Structured Extraction' },
    ],
  },
  {
    title: 'Web & Database Systems',
    category: 'web_db',
    index: '02',
    description:
      'Component-driven web interfaces paired with Express APIs, relational tables, and document storage.',
    skills: [
      { name: 'React', role: 'Frontend UI' },
      { name: 'Tailwind CSS', role: 'Styling Systems' },
      { name: 'Supabase', role: 'Backend & Postgres' },
      { name: 'SQL', role: 'Querying & Joins' },
      { name: 'MySQL', role: 'Relational DBMS' },
      { name: 'MongoDB', role: 'Document Store' },
    ],
  },
  {
    title: 'Foundations',
    category: 'concepts',
    index: '03',
    description:
      'Algorithmic thinking, predictable REST boundaries, ingestion pipelines, and calm interface hierarchy.',
    skills: [
      { name: 'Data Structures & Algorithms', role: 'Problem Solving' },
      { name: 'REST APIs', role: 'Service Contracts' },
      { name: 'Data Pipelines', role: 'ETL & Parsing' },
      { name: 'UI Design', role: 'Clarity & Layout' },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'sales-dashboard',
    title: 'Sales Dashboard',
    subtitle: 'Interactive SIM Sales Analytics Dashboard',
    category: 'Full-Stack',
    secondaryCategories: ['AI/ML'],
    categoryLabel: 'Full-Stack / Data Analytics',
    status: 'Live Deployment',
    isDeployed: true,
    summary:
      'An interactive analytics dashboard for tracking SIM and eSIM revenue over time, with KPI summaries, date-range filtering, carrier metrics, and an AI insights panel.',
    problem:
      'Reading revenue trends and order velocity out of static spreadsheets slows down decisions and obscures shifts across shorter reporting windows.',
    implementationHighlights: [
      'Interactive Recharts time-series and composed revenue graphs paired with daily average readouts, sparklines, and peak single-day highlights.',
      'Date-range filtering via a custom calendar selector (7D / 30D windows), dedicated analytics views, and settings connected to a Supabase backend.',
      'Backed by an Express service layer (server.ts) and an AI insights panel powered by Google Gemini.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Recharts', 'Express', 'Gemini API'],
    githubUrl: 'https://github.com/Yash-pandey1208/Sales_Dashboard',
    liveUrl: 'https://sales-dashboard-topaz-tau.vercel.app/',
    image: './assets/aistudio/Screenshot_2026-12-24_192907_3afb5ef6.png',
    imageAlt: 'NexusSales telecom sales dashboard showing net revenue, order metrics, active customers, and continuous revenue-over-time line chart',
  },
  {
    id: 'cybertrace',
    title: 'CyberTrace',
    subtitle: 'Threat Analysis & Explainability Dashboard',
    category: 'Cybersecurity',
    secondaryCategories: ['AI/ML'],
    categoryLabel: 'Cybersecurity / AI & ML',
    status: 'Live Deployment',
    isDeployed: true,
    summary:
      'A cybersecurity threat analysis and explainability interface for ingesting network flow CSVs, inspecting threat trace outputs, and reading SHAP feature-importance charts.',
    problem:
      'Automated threat classifications are hard to trust without structured trace breakdowns and clear visibility into which flow features drove each alert.',
    implementationHighlights: [
      'Three-step workflow covering CSV traffic ingestion (65-column CICIDS2017 flow files or sample data), structured trace results (ResultsView backed by threatTraceSchema), and dataset charts.',
      'Explainability view (ExplainabilityView and ShapBarChart) plotting SHAP (SHapley Additive exPlanations) feature-importance contributions.',
      'Built as a responsive React, TypeScript, and Vite client with Recharts visualizations and an Express backend.',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'SHAP', 'Express', 'Gemini API'],
    githubUrl: 'https://github.com/Yash-pandey1208/Cybertrace',
    liveUrl: 'https://cybertrace-six.vercel.app/',
    image: './assets/aistudio/Screenshot_2026-12-24_192850_7896499d.png',
    imageAlt: 'ThreatTrace interface showing the Analyze Traffic step and CICIDS2017 CSV flow ingestion drop zone',
  },
  {
    id: 'folio-studio',
    title: 'Folio Studio',
    subtitle: 'AI-Assisted Resume & Portfolio Generator',
    category: 'AI/ML',
    secondaryCategories: ['Full-Stack'],
    categoryLabel: 'AI / Full-Stack Development',
    status: 'Live Deployment',
    isDeployed: true,
    summary:
      'A resume-to-portfolio workspace that parses PDF, DOCX, TXT, or OCR images, extracts structured data with Gemini, and previews both a web portfolio and an ATS resume sheet.',
    problem:
      'Keeping a personal developer site and a clean single-column ATS resume in sync usually means duplicating edits across tools and formatting by hand.',
    implementationHighlights: [
      'Three input paths: in-memory server-side parsing for PDF (pdfjs-dist), DOCX (mammoth), TXT, and OCR images (tesseract.js) up to 8 MB; Gemini extraction (POST /api/gemini/extract) with local parser fallback; and direct structured editing.',
      'Side-by-side live web portfolio preview, single-column ATS resume sheet, print-to-PDF export, and downloadable JSON output.',
      'Containerized Node.js and Express server using Docker that checks file extensions, MIME types, and header signatures in memory with no disk persistence.',
    ],
    technologies: ['JavaScript', 'HTML5 / CSS3', 'Express', 'Gemini API', 'pdfjs-dist', 'mammoth', 'tesseract.js', 'Docker'],
    githubUrl: 'https://github.com/Yash-pandey1208/Folio-Studio',
    liveUrl: 'https://folio-studio-1ax4.onrender.com',
    image: './assets/aistudio/Screenshot_2026-12-24_193123_2a1d03b1.png',
    imageAlt: 'Folio Studio interface showing resume file upload pane on the left and live dark web portfolio preview panel on the right',
  },
];

export const INTEREST_PILLARS: InterestPillar[] = [
  {
    id: 'ml-models',
    index: '01',
    title: 'Applied ML & Workflows',
    description:
      'Turning raw inputs into reproducible Python pipelines, structured extraction flows, and explainable outputs.',
  },
  {
    id: 'data-pipelines',
    index: '02',
    title: 'Data Systems & Interfaces',
    description:
      'Pairing clean SQL schemas and Express APIs with calm dashboards that make patterns easy to inspect.',
  },
  {
    id: 'security',
    index: '03',
    title: 'Security & Explainability',
    description:
      'Building investigation interfaces that show why a model flagged a record, not just the label it returned.',
  },
  {
    id: 'hackathons',
    index: '04',
    title: 'Thoughtful Prototyping',
    description:
      'Shipping working software under real constraints while sharpening algorithmic and editorial fundamentals.',
  },
];

export const CREDENTIALS: Credential[] = [
  {
    id: 'azure-az900',
    title: 'Microsoft Certified: Azure Fundamentals',
    examCode: 'AZ-900',
    issuer: 'Microsoft',
    domain: 'Cloud Fundamentals & Core Azure Workloads',
    description:
      'Validates foundational knowledge of cloud computing concepts, core Microsoft Azure services, architectural workloads, security, privacy, pricing, and support.',
    verifyUrl: 'https://www.credly.com/badges/e6ed7c18-f09a-4f1a-933f-09912db79c4f/public_url',
    badgeImageUrl:
      'https://images.credly.com/images/be8fcaeb-c769-4858-b567-ffaaa73ce8cf/image.png',
    badgeImageFallbackUrl:
      'https://images.credly.com/images/be8fcaeb-c769-4858-b567-ffaaa73ce8cf/linkedin_thumb_image.png',
    badgeAlt: 'Official Microsoft Certified: Azure Fundamentals (AZ-900) badge',
  },
];
