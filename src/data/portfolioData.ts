import heroAbstractImg from '../assets/images/hero_abstract_systems_1798091904686.jpg';
import salesDashboardImg from '../assets/images/project_sales_dashboard_1798091906622.jpg';
import cyberTraceImg from '../assets/images/project_cybertrace_1798092590715.jpg';
import folioStudioImg from '../assets/images/project_folio_studio_1798092590039.jpg';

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
  src: heroAbstractImg,
  alt: 'Architectural composition of matte black aluminum planes and smoked optical glass with subtle amber edge lighting',
};

const RECIPIENT_EMAIL = 'yashpandey2211@gmail.com';

export const CONTACT_CONFIG = {
  // FormSubmit AJAX endpoint for static GitHub Pages delivery.
  // Recipient email must be verified once via FormSubmit's activation email link.
  recipientEmail: RECIPIENT_EMAIL,
  formSubmitEndpoint: `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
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
  headline: 'Building intelligent systems, security tools, and full-stack applications.',
  subHeadline:
    'Focused on applied AI/ML, cybersecurity tooling, data analytics, and clean web interfaces.',
  location: 'India',
  email: RECIPIENT_EMAIL,
  links: {
    github: 'https://github.com/Yash-pandey1208',
    linkedin: 'https://www.linkedin.com/in/yash-pandey-577106381/',
    leetcode: 'https://leetcode.com/u/YASH_2211/',
    email: `mailto:${RECIPIENT_EMAIL}`,
  },
  aboutParagraphs: [
    'I focus on Artificial Intelligence, Machine Learning, and practical software development—driven by solving real-world problems through data, intelligent systems, and usable interfaces.',
    'My work centers on Python pipelines, full-stack web applications, cybersecurity experimentation, and AI-assisted workflows. I prefer shipping concrete implementations that strengthen both architecture and reliability.',
    'I enjoy collaborating on technical projects, hackathons, and problem-solving initiatives where thoughtful design meets solid execution.',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Core & Machine Learning',
    category: 'core_ml',
    index: '01',
    description:
      'Numerical computing, exploratory data analysis, model workflows, and generative AI orchestration built primarily with Python.',
    skills: [
      { name: 'Python', role: 'Primary Language' },
      { name: 'Pandas', role: 'Data Processing' },
      { name: 'NumPy', role: 'Numerical Compute' },
      { name: 'Matplotlib', role: 'Visualization' },
      { name: 'LLM Workflows', role: 'Automation & GenAI' },
    ],
  },
  {
    title: 'Web & Database Systems',
    category: 'web_db',
    index: '02',
    description:
      'Responsive component-driven interfaces paired with serverless backends, relational schemas, and document stores.',
    skills: [
      { name: 'React', role: 'Frontend Architecture' },
      { name: 'Tailwind CSS', role: 'Design Systems' },
      { name: 'Supabase', role: 'Backend & PostgreSQL' },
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
      'Algorithmic problem solving, structured API design, ingestion pipelines, and accessible user interface architecture.',
    skills: [
      { name: 'Data Structures & Algorithms', role: 'Problem Solving' },
      { name: 'REST APIs', role: 'Service Integration' },
      { name: 'Data Pipelines', role: 'ETL & Orchestration' },
      { name: 'UI Design', role: 'Usability & Layout' },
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
      'An interactive sales analytics dashboard that presents SIM sales data through charts, metric cards, date filtering, and an AI insights panel.',
    problem:
      'Tracking revenue trends and top-performing products in static spreadsheets slows down decision-making and hides performance shifts across time windows.',
    implementationHighlights: [
      'Interactive visualizations built with Recharts including composed, revenue area, and revenue line charts alongside metric cards and top product rankings.',
      'Date-range filtering via a custom calendar picker, analytics views, and settings management connected to a Supabase backend.',
      'Includes an Express server layer (server.ts) and an AI insights panel powered by Google Gemini.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Recharts', 'Express', 'Gemini API'],
    githubUrl: 'https://github.com/Yash-pandey1208/Sales_Dashboard',
    liveUrl: 'https://sales-dashboard-topaz-tau.vercel.app/',
    image: salesDashboardImg,
    imageAlt: 'Layered smoked glass analytical panels with fine brass bar and line contours on obsidian slate',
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
      'A web-based cybersecurity threat analysis and explainability dashboard featuring interactive dataset visualizations, threat trace results, and SHAP feature-importance charts.',
    problem:
      'Threat detection outputs are difficult to trust and act on without structured trace results and transparent insight into which features influenced a model decision.',
    implementationHighlights: [
      'Guided workflow spanning overview (HomeView), structured threat trace outputs (ResultsView backed by threatTraceSchema), and dataset exploration (DatasetCharts).',
      'Model explainability dashboard (ExplainabilityView and ShapBarChart) visualizing SHAP (SHapley Additive exPlanations) feature importance scores.',
      'Built as a responsive React, TypeScript, and Vite application with Recharts visualizations and an Express service layer.',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'SHAP', 'Express', 'Gemini API'],
    githubUrl: 'https://github.com/Yash-pandey1208/Cybertrace',
    liveUrl: 'https://cybertrace-six.vercel.app/',
    image: cyberTraceImg,
    imageAlt: 'Architectural dark obsidian grid with smoked glass nodes and warm amber signal pathways representing CyberTrace',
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
      'An AI-assisted resume and developer portfolio generator with Gemini extraction, multi-format document parsing, live portfolio previews, and ATS-friendly PDF exports.',
    problem:
      'Transforming raw resume files or unstructured notes into both a clean web portfolio and a single-column ATS-ready resume typically requires repetitive manual editing.',
    implementationHighlights: [
      'Supports three input modes: in-memory server-side parsing for PDF (pdfjs-dist), DOCX (mammoth), TXT, and OCR images (tesseract.js) up to 8 MB; Google Gemini extraction (POST /api/gemini/extract) with local parser fallback; and direct structured editing.',
      'Renders live dark web portfolio previews, single-column ATS resume sheets, print/PDF exports, and downloadable structured JSON.',
      'Containerized Node.js and Express backend with Docker, validating file extensions, MIME types, and file header signatures in memory without persisting uploads to disk.',
    ],
    technologies: ['JavaScript', 'HTML5 / CSS3', 'Express', 'Gemini API', 'pdfjs-dist', 'mammoth', 'tesseract.js', 'Docker'],
    githubUrl: 'https://github.com/Yash-pandey1208/Folio-Studio',
    liveUrl: 'https://folio-studio-fcc9.onrender.com/',
    image: folioStudioImg,
    imageAlt: 'Matte charcoal resume and portfolio layout folios beneath a translucent grid sheet with brushed brass stylus',
  },
];

export const INTEREST_PILLARS: InterestPillar[] = [
  {
    id: 'ml-models',
    index: '01',
    title: 'ML & AI Workflows',
    description:
      'Building practical machine learning pipelines and AI-assisted automation around clear real-world problems.',
  },
  {
    id: 'data-pipelines',
    index: '02',
    title: 'Data Analytics & Systems',
    description:
      'Turning raw records into structured schemas, clean API layers, and responsive interactive dashboards.',
  },
  {
    id: 'security',
    index: '03',
    title: 'Cybersecurity Tooling',
    description:
      'Exploring structured investigation workflows and defensive software engineering practices.',
  },
  {
    id: 'hackathons',
    index: '04',
    title: 'Rapid Prototyping',
    description:
      'Shipping working applications under constraints while strengthening algorithmic and design fundamentals.',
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
