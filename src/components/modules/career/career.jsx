import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import {
  Sparkles,
  Compass,
  Map,
  BarChart3,
  Bot,
  Briefcase,
  LayoutDashboard,
  GraduationCap,
  Cpu,
  Zap,
  Building2,
  Scissors,
  TrendingUp,
  Scale,
  BookOpen,
  Calculator,
  Search,
  Sun,
  Moon,
  Bell,
  User,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Circle,
  Clock,
  Bookmark,
  BookmarkCheck,
  Award,
  Code2,
  Globe,
  Plus,
  Edit3,
  Send,
  FileText,
  Target,
  ArrowUpRight,
  Info,
  Trash2,
  GitCompare,
  PlayCircle,
  Check,
  FolderGit2,
  ExternalLink
} from 'lucide-react';

// ============================================================================
// 1. VERIFIED BUBT DEPARTMENTS, CAREERS, ROADMAP.SH TREES & DEMO DATASETS
// ============================================================================

const INITIAL_DEPARTMENTS = [
  {
    id: 'cse',
    code: 'CSE',
    name: 'Computer Science and Engineering',
    category: 'Engineering & Computing',
    iconName: 'Cpu',
    accent: 'from-violet-500 to-cyan-500',
    description:
      'Software engineering, artificial intelligence, data analytics, cybersecurity, cloud infrastructure, and full-stack web architecture.',
    careerCount: 28,
    opportunities: ['Data Analyst', 'Full Stack Developer', 'AI & ML Engineer', 'Cybersecurity Analyst'],
    popularSkills: ['Python', 'JavaScript/React', 'SQL', 'Power BI', 'System Design', 'Docker']
  },
  {
    id: 'eee',
    code: 'EEE',
    name: 'Electrical and Electronic Engineering',
    category: 'Engineering & Computing',
    iconName: 'Zap',
    accent: 'from-blue-500 to-cyan-400',
    description:
      'Power grids, embedded IoT hardware, microcontroller firmware, industrial PLC automation, and renewable solar energy engineering.',
    careerCount: 16,
    opportunities: ['Embedded Systems & IoT Engineer', 'Power & Renewable Energy Engineer', 'Automation Engineer'],
    popularSkills: ['Embedded C/C++', 'MATLAB', 'ESP32/STM32', 'PCB Design', 'SCADA & PLC']
  },
  {
    id: 'ce',
    code: 'CE',
    name: 'Civil Engineering',
    category: 'Engineering & Computing',
    iconName: 'Building2',
    accent: 'from-cyan-500 to-emerald-400',
    description:
      'Structural seismic design, smart urban infrastructure, geotechnical engineering, and 3D Revit BIM modeling for local & global firms.',
    careerCount: 14,
    opportunities: ['Structural & CAD/BIM Engineer', 'Construction Project Engineer', 'Transportation Planner'],
    popularSkills: ['AutoCAD', 'ETABS & SAFE', 'Autodesk Revit BIM', 'BNBC 2020', 'MS Project']
  },
  {
    id: 'te',
    code: 'TE',
    name: 'Textile Engineering',
    category: 'Engineering & Computing',
    iconName: 'Scissors',
    accent: 'from-fuchsia-500 to-purple-500',
    description:
      'Apparel manufacturing, wet processing, technical textiles, lean industrial engineering, and global sustainable fashion supply chains.',
    careerCount: 12,
    opportunities: ['Apparel Supply Chain & IE Specialist', 'Merchandiser', 'Quality Assurance Lead'],
    popularSkills: ['Lean Six Sigma', 'ERP Systems', 'Garment Costing', 'Sustainability', 'Fabric Testing']
  },
  {
    id: 'bba',
    code: 'BBA',
    name: 'Business Administration (Finance, Accounting, Marketing, HRM)',
    category: 'Business & Economics',
    iconName: 'TrendingUp',
    accent: 'from-indigo-500 to-blue-500',
    description:
      'Corporate finance, investment valuation, product & business analytics, digital marketing strategy, and talent management.',
    careerCount: 22,
    opportunities: ['Financial & Investment Analyst', 'Product & Business Analyst', 'Brand Strategist'],
    popularSkills: ['Financial Modeling', 'Excel & Power BI', 'SQL', 'Valuation', 'Market Analytics']
  },
  {
    id: 'eco',
    code: 'Economics',
    name: 'Department of Economics',
    category: 'Business & Economics',
    iconName: 'BarChart3',
    accent: 'from-emerald-500 to-teal-400',
    description:
      'Econometrics, quantitative policy research, banking credit risk analytics, macroeconomic forecasting, and development consulting.',
    careerCount: 10,
    opportunities: ['Economic & Policy Analyst', 'Data Analyst', 'Financial & Credit Risk Analyst'],
    popularSkills: ['Stata / R', 'Econometrics', 'SQL', 'Excel Modeling', 'Data Visualization']
  },
  {
    id: 'eng',
    code: 'English',
    name: 'Department of English',
    category: 'Arts, Law & Sciences',
    iconName: 'BookOpen',
    accent: 'from-pink-500 to-violet-500',
    description:
      'Technical developer documentation, SaaS UX content strategy, corporate communications, editorial leadership, and global SEO.',
    careerCount: 11,
    opportunities: ['Technical & UX Content Strategist', 'Corporate Communications Lead', 'Instructional Designer'],
    popularSkills: ['Technical Docs', 'UX Copywriting', 'SEO Strategy', 'Markdown', 'Content Analytics']
  },
  {
    id: 'law',
    code: 'Law',
    name: 'Department of Law & Justice',
    category: 'Arts, Law & Sciences',
    iconName: 'Scale',
    accent: 'from-amber-500 to-orange-500',
    description:
      'Corporate & commercial law, fintech regulatory compliance, cyber & data privacy governance, and intellectual property contracts.',
    careerCount: 9,
    opportunities: ['Corporate & Cyber Compliance Specialist', 'IP & Contract Counsel', 'Legal Advocate'],
    popularSkills: ['Contract Drafting', 'Cyber & Privacy Law', 'Corporate Compliance', 'Arbitration']
  },
  {
    id: 'math',
    code: 'Math & Stat',
    name: 'Department of Mathematics & Statistics',
    category: 'Arts, Law & Sciences',
    iconName: 'Calculator',
    accent: 'from-sky-500 to-indigo-500',
    description:
      'Applied statistical modeling, machine learning foundations, quantitative risk analysis, actuarial science, and data science.',
    careerCount: 13,
    opportunities: ['Data Analyst', 'AI & Machine Learning Engineer', 'Quantitative Risk Analyst'],
    popularSkills: ['Python & R', 'Statistical Inference', 'SQL', 'Linear Algebra', 'Predictive Modeling']
  }
];

const CAREERS_DATA = [
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    departmentIds: ['cse', 'bba', 'eco', 'math'],
    departmentTag: 'CSE / BBA / Economics / Math',
    workMode: 'Hybrid / Remote',
    experienceLevel: 'Entry to Mid',
    demandScore: 95,
    remoteScore: 92,
    growthScore: 91,
    difficulty: 'Moderate',
    learningMonths: 6,
    salaryBDT: '৳45,000 – ৳1,20,000 / mo',
    salaryRemoteUSD: '$2,200 – $5,500 / mo',
    salaryNumericEntry: 50,
    salaryNumericSenior: 135,
    roadmapKey: 'data-analyst',
    education: 'B.Sc. in CSE, Math & Stat, Economics, or BBA with SQL, Excel, and BI portfolio projects.',
    description:
      'Transform raw business and operational datasets into executive insights using SQL, Python, statistics, and interactive Power BI / Tableau dashboards.',
    beginnerSkills: ['Computer Fundamentals', 'Excel', 'Basic Mathematics', 'Statistics', 'SQL Fundamentals'],
    advancedSkills: ['Python (NumPy/Pandas)', 'Advanced SQL Queries', 'Power BI', 'Tableau', 'Statistical Analysis'],
    bdOutlook: 'High hiring across Dhaka fintechs (bKash, Nagad, ShopUp), telecoms, e-commerce, and RMG analytics teams.',
    remoteOutlook: 'Strong international demand for remote BI & SQL analysts across US, European, and APAC startups.'
  },
  {
    id: 'fullstack-dev',
    title: 'Full Stack Developer',
    departmentIds: ['cse'],
    departmentTag: 'CSE',
    workMode: 'Remote / Hybrid',
    experienceLevel: 'Entry to Senior',
    demandScore: 96,
    remoteScore: 95,
    growthScore: 93,
    difficulty: 'High',
    learningMonths: 8,
    salaryBDT: '৳55,000 – ৳1,80,000 / mo',
    salaryRemoteUSD: '$3,000 – $7,500 / mo',
    salaryNumericEntry: 60,
    salaryNumericSenior: 185,
    roadmapKey: 'fullstack-dev',
    education: 'B.Sc. in CSE or strong full-stack software engineering portfolio deployed on cloud.',
    description:
      'Architect, build, and deploy complete web applications spanning responsive React frontends, Node.js/PostgreSQL APIs, authentication, and CI/CD pipelines.',
    beginnerSkills: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'Git & GitHub', 'REST APIs'],
    advancedSkills: ['React & State Management', 'Node.js & Express', 'PostgreSQL & Prisma', 'Docker & Cloud'],
    bdOutlook: 'Top #1 volume hiring role across Bangladeshi software exporters (Brain Station 23, Therap, Cefalo, Enosis).',
    remoteOutlook: 'Abundant global remote roles on Wellfound, Turing, Arc, and European SaaS engineering teams.'
  },
  {
    id: 'ai-ml-engineer',
    title: 'AI & Machine Learning Engineer',
    departmentIds: ['cse', 'math'],
    departmentTag: 'CSE / Math & Stat',
    workMode: 'Remote / On-site',
    experienceLevel: 'Mid to Senior',
    demandScore: 98,
    remoteScore: 94,
    growthScore: 99,
    difficulty: 'Very High',
    learningMonths: 9,
    salaryBDT: '৳75,000 – ৳2,40,000 / mo',
    salaryRemoteUSD: '$4,500 – $10,000 / mo',
    salaryNumericEntry: 80,
    salaryNumericSenior: 240,
    roadmapKey: 'ai-ml-engineer',
    education: 'B.Sc. in CSE or Mathematics & Statistics with strong linear algebra, Python, and deep learning projects.',
    description:
      'Design intelligent LLM/RAG assistants, computer vision pipelines, predictive ML models, and production FastAPI/Docker inference services.',
    beginnerSkills: ['Linear Algebra & Calculus', 'Python Scientific Stack', 'Exploratory Data Analysis'],
    advancedSkills: ['Scikit-Learn & XGBoost', 'PyTorch Deep Learning', 'LLMs & RAG Pipelines', 'MLOps & Docker'],
    bdOutlook: 'Rapidly growing AI R&D teams in Dhaka building Bangla NLP, fintech fraud detection, and enterprise automation.',
    remoteOutlook: 'Explosive worldwide demand for applied AI engineers shipping LLM-powered SaaS products.'
  },
  {
    id: 'embedded-systems-eng',
    title: 'Embedded Systems & IoT Engineer',
    departmentIds: ['eee', 'cse'],
    departmentTag: 'EEE / CSE',
    workMode: 'On-site / Hybrid',
    experienceLevel: 'Entry to Senior',
    demandScore: 86,
    remoteScore: 76,
    growthScore: 88,
    difficulty: 'High',
    learningMonths: 7,
    salaryBDT: '৳45,000 – ৳1,45,000 / mo',
    salaryRemoteUSD: '$2,800 – $6,500 / mo',
    salaryNumericEntry: 48,
    salaryNumericSenior: 145,
    roadmapKey: 'embedded-systems',
    education: 'B.Sc. in Electrical and Electronic Engineering (EEE) with microcontroller & PCB prototyping portfolio.',
    description:
      'Develop bare-metal C/C++ firmware, STM32/ESP32 connected sensors, FreeRTOS multi-threaded controllers, and custom multi-layer PCBs.',
    beginnerSkills: ['Digital Logic & Circuits', 'Embedded C / C++', 'Arduino & ESP32'],
    advancedSkills: ['UART / SPI / I2C / CAN', 'MQTT Cloud IoT', 'FreeRTOS', 'KiCad PCB Layout'],
    bdOutlook: 'Strong demand in smart energy meters, Walton/Singer R&D, RMG industrial automation, and IoT startups.',
    remoteOutlook: 'Firmware engineering and PCB design consulting contracts with global hardware startups.'
  },
  {
    id: 'power-systems-eng',
    title: 'Power & Renewable Energy Engineer',
    departmentIds: ['eee'],
    departmentTag: 'EEE',
    workMode: 'On-site',
    experienceLevel: 'Entry to Senior',
    demandScore: 84,
    remoteScore: 64,
    growthScore: 86,
    difficulty: 'High',
    learningMonths: 7,
    salaryBDT: '৳45,000 – ৳1,50,000 / mo',
    salaryRemoteUSD: '$2,500 – $5,800 / mo',
    salaryNumericEntry: 45,
    salaryNumericSenior: 150,
    roadmapKey: 'embedded-systems',
    education: 'B.Sc. in EEE with specialization in power systems, substations, and solar PV design.',
    description:
      'Model high-voltage distribution networks, industrial substations, SCADA protection relays, and utility-scale solar microgrids.',
    beginnerSkills: ['Power System Fundamentals', 'AutoCAD Electrical', 'MATLAB/Simulink'],
    advancedSkills: ['ETAP Load Flow', 'SCADA & PLC Automation', 'Solar PV Design', 'Substation Protection'],
    bdOutlook: 'Steady hiring in PGCB, DESCO, DPDC, Summit Power, and commercial rooftop solar EPC firms.',
    remoteOutlook: 'Remote solar PV layout and electrical CAD drafting contracts for international engineering firms.'
  },
  {
    id: 'structural-bim-eng',
    title: 'Structural & CAD/BIM Engineer',
    departmentIds: ['ce'],
    departmentTag: 'Civil Engineering',
    workMode: 'On-site / Hybrid',
    experienceLevel: 'Entry to Senior',
    demandScore: 87,
    remoteScore: 80,
    growthScore: 86,
    difficulty: 'Moderate',
    learningMonths: 7,
    salaryBDT: '৳40,000 – ৳1,35,000 / mo',
    salaryRemoteUSD: '$2,400 – $5,500 / mo',
    salaryNumericEntry: 42,
    salaryNumericSenior: 135,
    roadmapKey: 'structural-bim',
    education: 'B.Sc. in Civil Engineering with BNBC 2020 seismic design mastery and 3D Revit BIM portfolio.',
    description:
      'Perform seismic and wind load analysis for high-rise buildings and deliver clash-free 3D Revit & Navisworks BIM models.',
    beginnerSkills: ['AutoCAD 2D/3D Drafting', 'BNBC 2020 & ACI Codes', 'Structural Mechanics'],
    advancedSkills: ['ETABS & SAFE Modeling', 'Autodesk Revit Structure', 'Navisworks Clash Detection', 'BOQ Scheduling'],
    bdOutlook: 'High demand in Dhaka real estate developers, mega-infrastructure consultancies, and steel structure firms.',
    remoteOutlook: 'Strong remote BIM outsourcing demand from Middle East, UK, and North American AEC consultancies.'
  },
  {
    id: 'financial-analyst',
    title: 'Financial & Investment Analyst',
    departmentIds: ['bba', 'eco'],
    departmentTag: 'BBA / Economics',
    workMode: 'Hybrid / On-site',
    experienceLevel: 'Entry to Senior',
    demandScore: 89,
    remoteScore: 82,
    growthScore: 89,
    difficulty: 'Moderate',
    learningMonths: 6,
    salaryBDT: '৳45,000 – ৳1,55,000 / mo',
    salaryRemoteUSD: '$2,600 – $6,200 / mo',
    salaryNumericEntry: 46,
    salaryNumericSenior: 155,
    roadmapKey: 'financial-analyst',
    education: 'BBA in Finance/Accounting or Economics; CFA Level 1 / ACCA progress adds strong leverage.',
    description:
      'Build 3-statement financial models, DCF valuations, FP&A variance dashboards, and investment memos for corporate leadership.',
    beginnerSkills: ['3-Statement Accounting', 'Financial Excel Modeling', 'Ratio & Trend Analysis'],
    advancedSkills: ['DCF & Comparable Valuation', 'SQL & Power BI for Finance', 'M&A & Risk Modeling', 'FP&A Strategy'],
    bdOutlook: 'Prime roles in merchant banks, asset management firms, MNCs (Unilever, BAT, GP), and fintechs.',
    remoteOutlook: 'Growing remote FP&A and financial modeling opportunities for international startups and advisory firms.'
  },
  {
    id: 'business-analyst',
    title: 'Product & Business Analyst',
    departmentIds: ['bba', 'cse', 'eco', 'te'],
    departmentTag: 'BBA / CSE / Economics / TE',
    workMode: 'Hybrid / Remote',
    experienceLevel: 'Entry to Mid',
    demandScore: 91,
    remoteScore: 89,
    growthScore: 92,
    difficulty: 'Moderate',
    learningMonths: 5,
    salaryBDT: '৳48,000 – ৳1,40,000 / mo',
    salaryRemoteUSD: '$2,500 – $6,000 / mo',
    salaryNumericEntry: 48,
    salaryNumericSenior: 140,
    roadmapKey: 'data-analyst',
    education: 'BBA, CSE, Economics, or Textile Engineering with SQL, Excel, and product KPI fluency.',
    description:
      'Bridge business strategy and engineering by translating stakeholder goals into product metrics, SQL cohort analyses, and BI dashboards.',
    beginnerSkills: ['Excel & KPI Trees', 'SQL Fundamentals', 'Agile & User Stories'],
    advancedSkills: ['Power BI & Tableau', 'A/B Experimentation', 'Cohort & Funnel Analytics', 'Product Strategy'],
    bdOutlook: 'High demand in Bangladeshi tech startups (Pathao, Chaldal, Shikho, 10 Minute School) and digital banks.',
    remoteOutlook: 'Strong remote roles as Product Analyst or Operations Analyst for global SaaS companies.'
  },
  {
    id: 'textile-supply-chain',
    title: 'Apparel Supply Chain & IE Specialist',
    departmentIds: ['te', 'bba'],
    departmentTag: 'Textile Engineering / BBA',
    workMode: 'On-site / Hybrid',
    experienceLevel: 'Entry to Senior',
    demandScore: 87,
    remoteScore: 68,
    growthScore: 84,
    difficulty: 'Moderate',
    learningMonths: 6,
    salaryBDT: '৳42,000 – ৳1,40,000 / mo',
    salaryRemoteUSD: '$2,200 – $5,000 / mo',
    salaryNumericEntry: 42,
    salaryNumericSenior: 140,
    roadmapKey: 'financial-analyst',
    education: 'B.Sc. in Textile Engineering or BBA in Supply Chain Management.',
    description:
      'Optimize RMG production efficiency, lean manufacturing lines, sustainable material sourcing, and international buyer merchandising.',
    beginnerSkills: ['Garment Costing & Specs', 'Excel & ERP Basics', 'Production Planning'],
    advancedSkills: ['Lean Six Sigma', 'SAP Supply Chain', 'ESG Green Compliance', 'Power BI Operations'],
    bdOutlook: 'Core pillar of Bangladesh’s $45B+ apparel export economy with rapid managerial advancement.',
    remoteOutlook: 'Remote sourcing coordination and ESG sustainability compliance consulting for global fashion brands.'
  },
  {
    id: 'ux-tech-writer',
    title: 'Technical & UX Content Strategist',
    departmentIds: ['eng', 'cse'],
    departmentTag: 'English / CSE',
    workMode: 'Remote / Hybrid',
    experienceLevel: 'Entry to Mid',
    demandScore: 83,
    remoteScore: 94,
    growthScore: 87,
    difficulty: 'Low to Moderate',
    learningMonths: 4,
    salaryBDT: '৳38,000 – ৳1,10,000 / mo',
    salaryRemoteUSD: '$2,000 – $4,800 / mo',
    salaryNumericEntry: 38,
    salaryNumericSenior: 110,
    roadmapKey: 'fullstack-dev',
    education: 'B.A. in English or interdisciplinary communication background with digital product literacy.',
    description:
      'Author crystal-clear API/developer documentation, SaaS UX microcopy, AI prompt guides, and organic SEO content engines.',
    beginnerSkills: ['Structured Technical Writing', 'Markdown & Docs', 'SEO & Editorial Research'],
    advancedSkills: ['API Documentation', 'UX Microcopy (Figma)', 'AI Content Workflows', 'Content Analytics'],
    bdOutlook: 'Growing demand among Dhaka software exporters, edtech platforms, and digital agencies.',
    remoteOutlook: 'One of the highest remote-accessible non-coding careers in global developer-tools startups.'
  },
  {
    id: 'tech-compliance-counsel',
    title: 'Corporate & Cyber Compliance Specialist',
    departmentIds: ['law'],
    departmentTag: 'Law & Justice',
    workMode: 'Hybrid / On-site',
    experienceLevel: 'Entry to Senior',
    demandScore: 84,
    remoteScore: 79,
    growthScore: 88,
    difficulty: 'Moderate',
    learningMonths: 6,
    salaryBDT: '৳45,000 – ৳1,45,000 / mo',
    salaryRemoteUSD: '$2,500 – $5,800 / mo',
    salaryNumericEntry: 45,
    salaryNumericSenior: 145,
    roadmapKey: 'financial-analyst',
    education: 'LL.B. (Hons) with specialization in commercial contracts, fintech regulation, and data privacy.',
    description:
      'Guide technology startups, banks, and international enterprises on SaaS licensing, IP protection, GDPR/data governance, and AML compliance.',
    beginnerSkills: ['Commercial Contract Drafting', 'Corporate Law', 'Legal Research & Audits'],
    advancedSkills: ['SaaS & IP Licensing', 'Data Privacy (GDPR)', 'Fintech Regulatory Compliance', 'Cross-Border Arbitration'],
    bdOutlook: 'High demand across Bangladeshi fintechs, telecoms, corporate chambers, and multinational subsidiaries.',
    remoteOutlook: 'Remote contract operations and legal-tech compliance advisory roles.'
  }
];

// ROADMAP.SH STYLE VISUAL TREE DATA (4 MILESTONE LEVELS + BRANCHED NODES + LEAF SUB-TOPICS)
const ROADMAPS_DATA = {
  'data-analyst': {
    id: 'data-analyst',
    title: 'Data Analyst Roadmap',
    badge: 'Flagship Track',
    subtitle: 'Interactive roadmap.sh-style visual skill tree from fundamentals to job-ready portfolio',
    totalHours: '260 hrs',
    duration: '5–6 Months',
    levels: [
      {
        level: 'LEVEL 01',
        tag: 'BEGINNER',
        title: 'Foundations & Data Literacy',
        accent: 'from-cyan-500 to-blue-500',
        nodes: [
          {
            id: 'da-1',
            name: 'Computer Fundamentals',
            hours: '12 hrs',
            subtopics: ['File Systems', 'CSV / JSON / Parquet', 'Cloud Workspaces', 'Analytical Mindset'],
            summary: 'Understand operating systems, structured vs. unstructured file formats, cloud drives, and analytical problem decomposition.',
            project: 'Build a structured multi-format dataset directory with clean metadata documentation.',
            resources: ['CS50 Understanding Technology (Free)', 'Google Data Analytics Foundations']
          },
          {
            id: 'da-2',
            name: 'Excel',
            hours: '20 hrs',
            subtopics: ['XLOOKUP & INDEX-MATCH', 'Pivot Tables', 'Conditional Formatting', 'Data Validation'],
            summary: 'Master spreadsheet formulas, lookup functions, Pivot Tables, charts, and error-free financial/operational sheets.',
            project: 'Create a BUBT Student Expense & GPA Analytics Workbook with interactive Pivot slicers.',
            resources: ['Microsoft Excel Official Training', 'ExcelIsFun Beginner Playlist']
          },
          {
            id: 'da-3',
            name: 'Basic Mathematics',
            hours: '15 hrs',
            subtopics: ['Ratios & Percentages', 'Weighted Averages', 'Growth Rates (YoY/MoM)', 'Linear Functions'],
            summary: 'Build fluency in business arithmetic, percentage changes, weighted metrics, and algebraic relationships.',
            project: 'Calculate cohort retention, churn rate, and revenue growth KPIs for a retail case study.',
            resources: ['Khan Academy Algebra Basics', 'Business Math for Analysts']
          },
          {
            id: 'da-4',
            name: 'Statistics',
            hours: '22 hrs',
            subtopics: ['Mean / Median / IQR', 'Normal Distribution', 'Hypothesis & A/B Testing', 'Correlation vs Causation'],
            summary: 'Apply descriptive statistics, probability distributions, p-values, confidence intervals, and A/B test evaluation.',
            project: 'Run a statistical A/B test significance evaluation on an e-commerce checkout funnel.',
            resources: ['StatQuest with Josh Starmer', 'Khan Academy Statistics & Probability']
          },
          {
            id: 'da-5',
            name: 'SQL Fundamentals',
            hours: '20 hrs',
            subtopics: ['SELECT & WHERE', 'GROUP BY & HAVING', 'ORDER BY & LIMIT', 'Relational Schemas'],
            summary: 'Write clean relational database queries to filter, aggregate, and summarize multi-thousand-row tables.',
            project: 'Query a 50,000-row Dhaka retail sales database to rank top product categories.',
            resources: ['SQLBolt Interactive Lessons', 'Mode Analytics SQL Tutorial']
          }
        ]
      },
      {
        level: 'LEVEL 02',
        tag: 'INTERMEDIATE',
        title: 'Programming & Data Wrangling',
        accent: 'from-blue-500 to-violet-500',
        nodes: [
          {
            id: 'da-6',
            name: 'Advanced Excel',
            hours: '16 hrs',
            subtopics: ['Power Query ETL', 'Power Pivot', 'Intro to DAX', 'Dynamic Arrays'],
            summary: 'Automate repetitive data cleaning pipelines with Power Query and build multi-table data models.',
            project: 'Automate monthly multi-branch sales consolidation without manual copy-paste.',
            resources: ['Leila Gharani Power Query Guide', 'Chandoo Advanced Excel']
          },
          {
            id: 'da-7',
            name: 'Python',
            hours: '24 hrs',
            subtopics: ['Data Structures', 'Functions & Loops', 'List Comprehensions', 'Jupyter Notebooks'],
            summary: 'Write modular Python scripts for data automation, file parsing, and reproducible notebook workflows.',
            project: 'Build a Python CLI tool that audits and summarizes messy survey CSV files.',
            resources: ['Python for Everybody (PY4E)', 'Kaggle Python Micro-Course']
          },
          {
            id: 'da-8',
            name: 'NumPy',
            hours: '10 hrs',
            subtopics: ['Vectorized Arrays', 'Broadcasting', 'Matrix Math', 'Statistical Aggregations'],
            summary: 'Perform high-speed numerical computing and vectorized transformations on multidimensional arrays.',
            project: 'Simulate 10,000 Monte Carlo revenue forecast scenarios using NumPy.',
            resources: ['NumPy Official Quickstart', 'freeCodeCamp Scientific Python']
          },
          {
            id: 'da-9',
            name: 'Pandas',
            hours: '24 hrs',
            subtopics: ['DataFrames & Series', 'GroupBy & Pivot', 'Merge & Join', 'Time-Series Resampling'],
            summary: 'Manipulate, join, reshape, and aggregate real-world tabular datasets effortlessly with Pandas.',
            project: 'Analyze 3 years of Bangladesh weather & agricultural yield trends in Pandas.',
            resources: ['Kaggle Pandas Course', 'Corey Schafer Pandas Series']
          },
          {
            id: 'da-10',
            name: 'SQL Queries',
            hours: '20 hrs',
            subtopics: ['INNER / LEFT JOINs', 'CTEs (WITH Clauses)', 'Window Functions', 'Subqueries & Indexing'],
            summary: 'Master complex multi-table joins, Common Table Expressions, and window functions (RANK, LAG, moving averages).',
            project: 'Solve 25 intermediate SQL interview challenges on customer retention & rolling revenue.',
            resources: ['DataLemur SQL Practice', 'StrataScratch SQL Challenges']
          },
          {
            id: 'da-11',
            name: 'Data Cleaning',
            hours: '14 hrs',
            subtopics: ['Missing Value Imputation', 'Deduplication', 'Outlier Detection', 'Regex Text Parsing'],
            summary: 'Transform noisy, inconsistent raw exports into trustworthy, schema-validated analytical datasets.',
            project: 'Clean a raw Dhaka apartment rental listing dataset into an analysis-ready table.',
            resources: ['Kaggle Data Cleaning Course', 'Data Wrangling Handbook']
          }
        ]
      },
      {
        level: 'LEVEL 03',
        tag: 'ADVANCED',
        title: 'Business Intelligence & Storytelling',
        accent: 'from-violet-500 to-purple-500',
        nodes: [
          {
            id: 'da-12',
            name: 'Power BI',
            hours: '22 hrs',
            subtopics: ['Star Schema Modeling', 'DAX Measures', 'Interactive Slicers', 'Drill-Through Reports'],
            summary: 'Design enterprise data models, write DAX KPI formulas, and publish interactive Power BI dashboards.',
            project: 'Build an Executive FinTech Transaction & Customer Churn Dashboard in Power BI.',
            resources: ['Microsoft Learn Power BI Path', 'Guy in a Cube YouTube']
          },
          {
            id: 'da-13',
            name: 'Tableau',
            hours: '16 hrs',
            subtopics: ['Calculated Fields', 'LOD Expressions', 'Geospatial Maps', 'Tableau Public Stories'],
            summary: 'Create expressive visual explorations, Level-of-Detail calculations, and shareable Tableau Public portfolios.',
            project: 'Publish an interactive Global Tech Salary & Remote Work dashboard on Tableau Public.',
            resources: ['Tableau Free Training Videos', 'Makeover Monday Datasets']
          },
          {
            id: 'da-14',
            name: 'Data Visualization',
            hours: '12 hrs',
            subtopics: ['Chart Selection', 'Color Accessibility', 'Decluttering', 'Executive Storytelling'],
            summary: 'Communicate insights clearly using visual hierarchy, cognitive load reduction, and persuasive annotations.',
            project: 'Redesign 3 cluttered corporate charts into crisp, executive-ready visual briefs.',
            resources: ['Storytelling with Data Guide', 'FT Visual Vocabulary']
          },
          {
            id: 'da-15',
            name: 'Statistical Analysis',
            hours: '15 hrs',
            subtopics: ['Linear & Logistic Regression', 'ANOVA', 'Time-Series Forecasting', 'RFM Segmentation'],
            summary: 'Apply predictive regression and customer segmentation models to uncover key business drivers.',
            project: 'Build a customer RFM segmentation and churn propensity scoring notebook in Python.',
            resources: ['StatQuest Regression Series', 'Applied Statistics in Python']
          },
          {
            id: 'da-16',
            name: 'Business Intelligence',
            hours: '12 hrs',
            subtopics: ['North Star Metrics', 'KPI Trees', 'Stakeholder Alignment', 'Automated Reporting'],
            summary: 'Translate vague executive questions into structured KPI frameworks and recurring BI workflows.',
            project: 'Author a complete BI KPI Framework & Metrics Dictionary for an e-commerce team.',
            resources: ['Reforge Metrics Guide', 'BI Architecture Fundamentals']
          }
        ]
      },
      {
        level: 'LEVEL 04',
        tag: 'PROFESSIONAL',
        title: 'Portfolio, Branding & Job Readiness',
        accent: 'from-emerald-500 to-cyan-500',
        nodes: [
          {
            id: 'da-17',
            name: 'Real World Projects',
            hours: '25 hrs',
            subtopics: ['End-to-End Case Studies', 'SQL + Python + BI', 'Quantified Impact', 'Domain Variety'],
            summary: 'Complete 3 full-lifecycle analytics projects solving realistic FinTech, Retail, and Operations problems.',
            project: 'Ship 3 end-to-end capstone projects with clear executive recommendations.',
            resources: ['Maven Analytics Data Playground', 'Kaggle Open Datasets']
          },
          {
            id: 'da-18',
            name: 'Portfolio',
            hours: '10 hrs',
            subtopics: ['Live Dashboard Embeds', 'Case Study Writeups', 'Problem-Method-Impact', 'Personal Site'],
            summary: 'Assemble a clean, recruiter-friendly online portfolio showcasing live dashboards and business outcomes.',
            project: 'Launch your Data Analytics portfolio page with embedded Power BI/Tableau links.',
            resources: ['GitHub Pages Portfolio Guide', 'CareerPath AI Portfolio Builder']
          },
          {
            id: 'da-19',
            name: 'GitHub',
            hours: '6 hrs',
            subtopics: ['Clean Repositories', 'Visual READMEs', 'SQL & Notebook Structure', 'Pinned Projects'],
            summary: 'Organize code, SQL queries, and dashboard screenshots on GitHub so technical interviewers can inspect your work.',
            project: 'Publish all 3 capstone repositories with architecture diagrams and key findings.',
            resources: ['GitHub Skills Official', 'Awesome README Templates']
          },
          {
            id: 'da-20',
            name: 'LinkedIn',
            hours: '5 hrs',
            subtopics: ['Keyword Headline', 'Featured Dashboards', 'Project Carousels', 'BUBT Alumni Networking'],
            summary: 'Optimize your LinkedIn profile for recruiter search and share visual breakdowns of your analytics projects.',
            project: 'Publish a visual carousel post highlighting insights from your flagship Power BI project.',
            resources: ['LinkedIn Optimization Checklist', 'BUBT Alumni Network']
          },
          {
            id: 'da-21',
            name: 'Interview Preparation',
            hours: '15 hrs',
            subtopics: ['Live SQL Challenges', 'Business Case Prompts', 'STAR Behavioral Stories', 'Take-Home Tests'],
            summary: 'Practice timed SQL whiteboard queries, metric debugging cases, and structured behavioral storytelling.',
            project: 'Complete 5 timed mock SQL + business case interviews.',
            resources: ['DataLemur Interview Prep', 'Exponent Analytics Guides']
          },
          {
            id: 'da-22',
            name: 'CV Building',
            hours: '5 hrs',
            subtopics: ['1-Page ATS Layout', 'Action Verbs & Metrics', 'Skills Matrix', 'BUBT Academic Honors'],
            summary: 'Craft a crisp, ATS-compliant 1-page CV emphasizing quantified project outcomes and core tools.',
            project: 'Generate and verify your 1-page Data Analyst CV in the Student Dashboard.',
            resources: ['Harvard Action Verbs List', 'CareerPath AI CV Generator']
          },
          {
            id: 'da-23',
            name: 'Job Applications',
            hours: 'Ongoing',
            subtopics: ['Dhaka FinTech & SaaS', 'Paid Internships', 'Global Remote Boards', 'Application Tracker'],
            summary: 'Execute a disciplined weekly application pipeline across Dhaka employers and remote job platforms.',
            project: 'Track 30 targeted applications with tailored project pitches and follow-ups.',
            resources: ['CareerPath AI Job Explorer', 'LinkedIn & Wellfound']
          }
        ]
      }
    ]
  },
  'fullstack-dev': {
    id: 'fullstack-dev',
    title: 'Full Stack Web Developer Roadmap',
    badge: 'High Demand',
    subtitle: 'Visual roadmap from HTML/JS fundamentals to React, Node.js, PostgreSQL & Cloud',
    totalHours: '340 hrs',
    duration: '7–8 Months',
    levels: [
      {
        level: 'LEVEL 01',
        tag: 'BEGINNER',
        title: 'Web & JavaScript Core',
        accent: 'from-cyan-500 to-blue-500',
        nodes: [
          {
            id: 'fs-1',
            name: 'HTML5, CSS3 & Tailwind',
            hours: '25 hrs',
            subtopics: ['Semantic HTML', 'Flexbox & Grid', 'Responsive Design', 'Tailwind Utilities'],
            summary: 'Build accessible, mobile-first web layouts using semantic markup, modern CSS Grid/Flexbox, and Tailwind CSS.',
            project: 'Create a responsive BUBT Tech Fest event website with dark/light mode.',
            resources: ['MDN Web Docs', 'Tailwind CSS Official Docs']
          },
          {
            id: 'fs-2',
            name: 'Modern JavaScript (ES6+)',
            hours: '40 hrs',
            subtopics: ['Closures & Scope', 'Promises & Async/Await', 'Array Methods', 'Fetch & DOM APIs'],
            summary: 'Master asynchronous JavaScript, functional array pipelines, ES modules, and browser APIs.',
            project: 'Build an interactive Study Planner & Pomodoro timer with localStorage.',
            resources: ['JavaScript.info', 'Eloquent JavaScript']
          },
          {
            id: 'fs-3',
            name: 'Git & GitHub Workflows',
            hours: '12 hrs',
            subtopics: ['Branching & Merging', 'Pull Requests', 'Conflict Resolution', 'Conventional Commits'],
            summary: 'Collaborate professionally using Git version control, feature branches, and code reviews.',
            project: 'Maintain a multi-branch team project repository on GitHub.',
            resources: ['Pro Git Book', 'GitHub Skills']
          }
        ]
      },
      {
        level: 'LEVEL 02',
        tag: 'INTERMEDIATE',
        title: 'Frontend Engineering with React',
        accent: 'from-blue-500 to-violet-500',
        nodes: [
          {
            id: 'fs-4',
            name: 'React Components & Hooks',
            hours: '45 hrs',
            subtopics: ['useState & useEffect', 'Custom Hooks', 'Component Patterns', 'Performance Memoization'],
            summary: 'Architect reusable, state-driven user interfaces with React hooks and clean component composition.',
            project: 'Build a real-time Dhaka Stock Exchange & Crypto tracker dashboard.',
            resources: ['React.dev Official Docs', 'FullStackOpen']
          },
          {
            id: 'fs-5',
            name: 'State, Routing & API Data',
            hours: '25 hrs',
            subtopics: ['Context & Zustand', 'TanStack Query', 'Form Validation', 'Error Boundaries'],
            summary: 'Manage global client state, server caching, optimistic UI updates, and resilient API integration.',
            project: 'Build a full-featured e-commerce storefront with cart and instant filtering.',
            resources: ['TanStack Query Docs', 'Zustand Documentation']
          }
        ]
      },
      {
        level: 'LEVEL 03',
        tag: 'ADVANCED',
        title: 'Backend APIs, Databases & Auth',
        accent: 'from-violet-500 to-purple-500',
        nodes: [
          {
            id: 'fs-6',
            name: 'Node.js & Express / NestJS',
            hours: '40 hrs',
            subtopics: ['REST API Architecture', 'Middleware & Validation', 'Rate Limiting', 'Error Handling'],
            summary: 'Design scalable, modular backend services with structured controllers, services, and input validation.',
            project: 'Build a REST API for a university mentorship & course scheduling system.',
            resources: ['Node.js Docs', 'Roadmap.sh Backend']
          },
          {
            id: 'fs-7',
            name: 'PostgreSQL, MongoDB & Prisma',
            hours: '35 hrs',
            subtopics: ['Relational Modeling', 'Indexing & Queries', 'Prisma ORM', 'Transactions'],
            summary: 'Model normalized relational schemas, write efficient SQL queries, and manage database migrations.',
            project: 'Design a multi-tenant SaaS database schema with automated seed scripts.',
            resources: ['PostgreSQL Tutorial', 'Prisma Docs']
          },
          {
            id: 'fs-8',
            name: 'Authentication & Web Security',
            hours: '20 hrs',
            subtopics: ['JWT & Refresh Tokens', 'OAuth2 Social Login', 'RBAC Permissions', 'OWASP Hardening'],
            summary: 'Secure user sessions, password hashing, CORS policies, and role-based access control.',
            project: 'Implement student/faculty RBAC authentication with protected API routes.',
            resources: ['OWASP Top 10 Guide', 'Auth0 Docs']
          }
        ]
      },
      {
        level: 'LEVEL 04',
        tag: 'PROFESSIONAL',
        title: 'DevOps, System Design & Launch',
        accent: 'from-emerald-500 to-cyan-500',
        nodes: [
          {
            id: 'fs-9',
            name: 'Docker, CI/CD & Cloud Hosting',
            hours: '25 hrs',
            subtopics: ['Docker Containers', 'GitHub Actions CI', 'Vercel / AWS / Railway', 'Environment Secrets'],
            summary: 'Containerize full-stack apps and automate testing and cloud deployment pipelines.',
            project: 'Deploy a Dockerized full-stack application with automated CI/CD checks.',
            resources: ['Docker Getting Started', 'GitHub Actions Docs']
          },
          {
            id: 'fs-10',
            name: 'SaaS Capstone & DSA Interviews',
            hours: '45 hrs',
            subtopics: ['NeetCode 150 DSA', 'System Design Basics', 'Live SaaS Portfolio', 'Technical Mockups'],
            summary: 'Combine strong algorithmic problem-solving with a live production SaaS capstone project.',
            project: 'Launch a live full-stack SaaS product and complete 100 core DSA problems.',
            resources: ['NeetCode.io', 'System Design Primer']
          }
        ]
      }
    ]
  },
  'ai-ml-engineer': {
    id: 'ai-ml-engineer',
    title: 'AI & Machine Learning Engineer Roadmap',
    badge: 'Fastest Growth',
    subtitle: 'From mathematical foundations to PyTorch deep learning, RAG systems & MLOps',
    totalHours: '380 hrs',
    duration: '8–10 Months',
    levels: [
      {
        level: 'LEVEL 01',
        tag: 'BEGINNER',
        title: 'Math & Scientific Python',
        accent: 'from-cyan-500 to-blue-500',
        nodes: [
          {
            id: 'ai-1',
            name: 'Linear Algebra, Calculus & Probability',
            hours: '35 hrs',
            subtopics: ['Vectors & Matrices', 'Gradients & Chain Rule', 'Bayes Theorem', 'Distributions'],
            summary: 'Build intuition for matrix operations, gradient descent optimization, and probabilistic reasoning.',
            project: 'Implement linear regression and gradient descent from scratch using NumPy.',
            resources: ['3Blue1Brown Linear Algebra', 'Mathematics for Machine Learning']
          },
          {
            id: 'ai-2',
            name: 'Python, NumPy, Pandas & EDA',
            hours: '35 hrs',
            subtopics: ['Vectorized Computing', 'Data Wrangling', 'Feature Engineering', 'Matplotlib/Seaborn'],
            summary: 'Master the Python data science stack for exploratory analysis and clean feature pipelines.',
            project: 'Perform end-to-end EDA and feature extraction on a healthcare dataset.',
            resources: ['Kaggle Learn Python & Pandas', 'Python Data Science Handbook']
          }
        ]
      },
      {
        level: 'LEVEL 02',
        tag: 'INTERMEDIATE',
        title: 'Classical Machine Learning',
        accent: 'from-blue-500 to-violet-500',
        nodes: [
          {
            id: 'ai-3',
            name: 'Scikit-Learn, XGBoost & Evaluation',
            hours: '45 hrs',
            subtopics: ['Supervised Models', 'Random Forest & XGBoost', 'Clustering & PCA', 'Cross-Validation'],
            summary: 'Train, tune, and validate tabular ML models using ROC-AUC, F1-score, and hyperparameter search.',
            project: 'Build a telecom churn & fintech fraud detector achieving >88% ROC-AUC.',
            resources: ['Andrew Ng ML Specialization', 'Scikit-Learn User Guide']
          }
        ]
      },
      {
        level: 'LEVEL 03',
        tag: 'ADVANCED',
        title: 'Deep Learning & Generative AI',
        accent: 'from-violet-500 to-purple-500',
        nodes: [
          {
            id: 'ai-4',
            name: 'Neural Networks & PyTorch',
            hours: '50 hrs',
            subtopics: ['Backpropagation', 'CNNs for Vision', 'Transformers', 'Transfer Learning'],
            summary: 'Build and fine-tune deep neural architectures for vision and natural language tasks.',
            project: 'Train a Bangla handwritten character or crop disease classifier in PyTorch.',
            resources: ['PyTorch Official Tutorials', 'Fast.ai Practical Deep Learning']
          },
          {
            id: 'ai-5',
            name: 'LLMs, Embeddings & RAG Systems',
            hours: '45 hrs',
            subtopics: ['Prompt Engineering', 'Vector Databases', 'RAG Chunking & Retrieval', 'LLM Evaluation'],
            summary: 'Architect context-aware AI assistants combining embeddings, vector search, and LLM orchestration.',
            project: 'Build a RAG AI study assistant indexed on BUBT academic syllabi.',
            resources: ['DeepLearning.AI Short Courses', 'Hugging Face NLP Course']
          }
        ]
      },
      {
        level: 'LEVEL 04',
        tag: 'PROFESSIONAL',
        title: 'MLOps & Production AI',
        accent: 'from-emerald-500 to-cyan-500',
        nodes: [
          {
            id: 'ai-6',
            name: 'FastAPI, Docker & Model Deployment',
            hours: '35 hrs',
            subtopics: ['FastAPI Inference', 'Dockerizing Models', 'Drift Monitoring', 'GitHub AI Portfolio'],
            summary: 'Package ML/LLM models as scalable REST microservices with latency and quality monitoring.',
            project: 'Deploy a containerized AI inference API with interactive frontend demo.',
            resources: ['Made With ML', 'Full Stack Deep Learning']
          }
        ]
      }
    ]
  },
  'embedded-systems': {
    id: 'embedded-systems',
    title: 'Embedded Systems & IoT Engineer Roadmap',
    badge: 'EEE Core',
    subtitle: 'From circuit design and bare-metal C to FreeRTOS & custom PCB hardware',
    totalHours: '290 hrs',
    duration: '6–8 Months',
    levels: [
      {
        level: 'LEVEL 01',
        tag: 'BEGINNER',
        title: 'Electronics & Embedded C',
        accent: 'from-cyan-500 to-blue-500',
        nodes: [
          {
            id: 'em-1',
            name: 'Digital Logic & Circuit Simulation',
            hours: '30 hrs',
            subtopics: ['MCU Architecture', 'Sensors & Actuators', 'ADC / PWM', 'Proteus & LTSpice'],
            summary: 'Read hardware datasheets, design signal conditioning circuits, and simulate microcontroller behavior.',
            project: 'Simulate a smart industrial energy metering circuit in Proteus.',
            resources: ['All About Circuits', 'EEE Fundamentals Lab']
          },
          {
            id: 'em-2',
            name: 'Embedded C/C++ & Registers',
            hours: '45 hrs',
            subtopics: ['Pointers & Bitwise Ops', 'Hardware Interrupts', 'Timers & Counters', 'Memory-Mapped I/O'],
            summary: 'Write deterministic, low-footprint C firmware interacting directly with microcontroller registers.',
            project: 'Develop interrupt-driven firmware on STM32/AVR without blocking delays.',
            resources: ['FastBit Embedded Academy', 'Embedded C Coding Standard']
          }
        ]
      },
      {
        level: 'LEVEL 02',
        tag: 'INTERMEDIATE',
        title: 'Communication Buses & IoT',
        accent: 'from-blue-500 to-violet-500',
        nodes: [
          {
            id: 'em-3',
            name: 'UART, SPI, I2C & CAN Protocols',
            hours: '35 hrs',
            subtopics: ['Serial Bus Timing', 'Logic Analyzer Debug', 'Multi-Sensor Interfacing', 'Industrial CAN'],
            summary: 'Interface displays, IMUs, and industrial sensors reliably over standard embedded buses.',
            project: 'Build a multi-sensor environmental telemetry node using SPI and I2C.',
            resources: ['STM32CubeIDE Tutorials', 'Phil’s Lab YouTube']
          },
          {
            id: 'em-4',
            name: 'ESP32 & Cloud IoT (MQTT)',
            hours: '35 hrs',
            subtopics: ['Wi-Fi & BLE Stacks', 'MQTT Brokers', 'OTA Firmware Updates', 'Live Dashboards'],
            summary: 'Connect edge devices securely to cloud IoT brokers with over-the-air update capabilities.',
            project: 'Build a BUBT Campus Smart Energy & Air Quality Monitor streaming live via MQTT.',
            resources: ['Random Nerd Tutorials', 'ESP-IDF Official Docs']
          }
        ]
      },
      {
        level: 'LEVEL 03',
        tag: 'ADVANCED',
        title: 'RTOS & Custom PCB Design',
        accent: 'from-violet-500 to-purple-500',
        nodes: [
          {
            id: 'em-5',
            name: 'FreeRTOS & Real-Time Firmware',
            hours: '35 hrs',
            subtopics: ['Tasks & Priorities', 'Semaphores & Mutexes', 'Message Queues', 'Deadlock Prevention'],
            summary: 'Architect concurrent, real-time embedded applications on ARM Cortex-M microcontrollers.',
            project: 'Design a multi-tasking industrial motor controller powered by FreeRTOS.',
            resources: ['Mastering the FreeRTOS Kernel', 'DigiKey RTOS Series']
          },
          {
            id: 'em-6',
            name: 'KiCad / Altium PCB Layout',
            hours: '35 hrs',
            subtopics: ['Schematic Capture', '2–4 Layer Routing', 'EMI/EMC Grounding', 'Gerber & BOM Export'],
            summary: 'Design manufacturable custom printed circuit boards from schematic to JLCPCB fabrication files.',
            project: 'Route a custom STM32 + LoRa wireless sensor PCB with complete BOM.',
            resources: ['Phil’s Lab KiCad Course', 'IPC PCB Design Guidelines']
          }
        ]
      },
      {
        level: 'LEVEL 04',
        tag: 'PROFESSIONAL',
        title: 'Hardware Portfolio & R&D Readiness',
        accent: 'from-emerald-500 to-cyan-500',
        nodes: [
          {
            id: 'em-7',
            name: 'Hardware Demos, GitHub & R&D CV',
            hours: '25 hrs',
            subtopics: ['Prototype Video Demos', 'Schematic Repos', 'Firmware Documentation', 'R&D Interviews'],
            summary: 'Showcase working hardware prototypes, PCB renders, and clean firmware repositories to employers.',
            project: 'Publish 3 documented hardware + firmware prototypes on GitHub & LinkedIn.',
            resources: ['Hackaday.io', 'CareerPath AI Portfolio Builder']
          }
        ]
      }
    ]
  },
  'structural-bim': {
    id: 'structural-bim',
    title: 'Structural & CAD/BIM Engineer Roadmap',
    badge: 'Civil Core',
    subtitle: 'From AutoCAD drafting to BNBC seismic analysis & 3D Revit BIM coordination',
    totalHours: '270 hrs',
    duration: '6–7 Months',
    levels: [
      {
        level: 'LEVEL 01',
        tag: 'BEGINNER',
        title: 'Drafting & Structural Codes',
        accent: 'from-cyan-500 to-blue-500',
        nodes: [
          {
            id: 'ce-1',
            name: 'AutoCAD 2D/3D Structural Drafting',
            hours: '35 hrs',
            subtopics: ['Architectural Plans', 'Column & Beam Layouts', 'Rebar Detailing', 'Layer Standards'],
            summary: 'Produce accurate architectural floor plans and reinforced concrete structural detailing sheets.',
            project: 'Draft complete structural working drawings for a 6-story residential building.',
            resources: ['Autodesk AutoCAD Learning', 'Civil Drafting Standards']
          },
          {
            id: 'ce-2',
            name: 'BNBC 2020 & ACI 318 Codes',
            hours: '30 hrs',
            subtopics: ['Gravity & Wind Loads', 'Dhaka Seismic Zones', 'RC Beam/Column Design', 'Load Combinations'],
            summary: 'Apply Bangladesh National Building Code (BNBC 2020) and ACI 318 safety standards.',
            project: 'Build a BNBC 2020 seismic & wind load calculation spreadsheet.',
            resources: ['BNBC 2020 Reference', 'ACI Concrete Design Guide']
          }
        ]
      },
      {
        level: 'LEVEL 02',
        tag: 'INTERMEDIATE',
        title: 'Structural Analysis Software',
        accent: 'from-blue-500 to-violet-500',
        nodes: [
          {
            id: 'ce-3',
            name: 'ETABS & SAFE Multi-Story Modeling',
            hours: '45 hrs',
            subtopics: ['3D Frame Modeling', 'Response Spectrum', 'Story Drift Checks', 'Mat & Pile Foundations'],
            summary: 'Analyze high-rise lateral stability in ETABS and design mat/pile foundations in CSI SAFE.',
            project: 'Model, analyze, and design a 12-story commercial RC building in ETABS & SAFE.',
            resources: ['CSI ETABS Official Tutorials', 'Structural Engineering Workshops']
          }
        ]
      },
      {
        level: 'LEVEL 03',
        tag: 'ADVANCED',
        title: '3D BIM & Construction Coordination',
        accent: 'from-violet-500 to-purple-500',
        nodes: [
          {
            id: 'ce-4',
            name: 'Autodesk Revit Structure & Navisworks',
            hours: '45 hrs',
            subtopics: ['LOD 350 BIM Models', 'Parametric Families', 'Clash Detection', 'Automated BOQ'],
            summary: 'Create clash-free 3D Building Information Models and extract automated quantity schedules.',
            project: 'Deliver a coordinated LOD 350 Revit structural model with Navisworks clash report.',
            resources: ['Autodesk Revit BIM Curriculum', 'BIM Coordinators Hub']
          }
        ]
      },
      {
        level: 'LEVEL 04',
        tag: 'PROFESSIONAL',
        title: 'Design Portfolio & Global BIM Careers',
        accent: 'from-emerald-500 to-cyan-500',
        nodes: [
          {
            id: 'ce-5',
            name: 'Calculation Book, BIM Renders & CV',
            hours: '25 hrs',
            subtopics: ['Structural Design Report', 'Revit 3D Walkthroughs', 'IEB Membership', 'Remote BIM Roles'],
            summary: 'Compile structural calculation reports and 3D BIM visuals for local & international AEC firms.',
            project: 'Publish a visual Structural & BIM Portfolio PDF + LinkedIn showcase.',
            resources: ['CareerPath AI Portfolio Builder', 'IEB Bangladesh']
          }
        ]
      }
    ]
  },
  'financial-analyst': {
    id: 'financial-analyst',
    title: 'Financial & Business Analyst Roadmap',
    badge: 'BBA / Economics',
    subtitle: 'Master 3-statement modeling, DCF valuation, SQL/Power BI & corporate strategy',
    totalHours: '240 hrs',
    duration: '5–6 Months',
    levels: [
      {
        level: 'LEVEL 01',
        tag: 'BEGINNER',
        title: 'Accounting & Financial Excel',
        accent: 'from-cyan-500 to-blue-500',
        nodes: [
          {
            id: 'fn-1',
            name: 'Financial Accounting & 3-Statement Links',
            hours: '30 hrs',
            subtopics: ['Income Statement', 'Balance Sheet', 'Cash Flow Statement', 'IFRS / BAS Basics'],
            summary: 'Understand how operational transactions flow across all three core corporate financial statements.',
            project: 'Analyze 5-year audited statements of a DSE-listed Bangladeshi company.',
            resources: ['Corporate Finance Institute (CFI)', 'Damodaran Accounting']
          },
          {
            id: 'fn-2',
            name: 'Dynamic Financial Excel Modeling',
            hours: '30 hrs',
            subtopics: ['XLOOKUP & INDEX-MATCH', 'NPV / IRR / XIRR', 'Sensitivity Tables', 'Scenario Switches'],
            summary: 'Build clean, auditable, keyboard-driven 5-year forecast models in Microsoft Excel.',
            project: 'Construct a dynamic 5-year revenue & working capital forecast model.',
            resources: ['CFI Excel Crash Course', 'Wall Street Prep Guides']
          }
        ]
      },
      {
        level: 'LEVEL 02',
        tag: 'INTERMEDIATE',
        title: 'Valuation & Quantitative BI',
        accent: 'from-blue-500 to-violet-500',
        nodes: [
          {
            id: 'fn-3',
            name: 'DCF Valuation & Equity Research',
            hours: '35 hrs',
            subtopics: ['WACC & Cost of Capital', 'Free Cash Flow (FCFF)', 'EV/EBITDA Multiples', 'Research Reports'],
            summary: 'Value companies using Discounted Cash Flow models and comparable trading multiples.',
            project: 'Write an Equity Research Initiation Report on a Dhaka bank or telecom.',
            resources: ['Damodaran Valuation Lectures', 'Investopedia Valuation']
          },
          {
            id: 'fn-4',
            name: 'SQL & Power BI for Finance',
            hours: '35 hrs',
            subtopics: ['ERP Ledger SQL Queries', 'DAX Variance Measures', 'Budget vs Actuals', 'CFO Dashboards'],
            summary: 'Query financial databases directly and automate monthly FP&A variance reporting.',
            project: 'Build an interactive CFO Budget vs. Actuals Power BI Dashboard.',
            resources: ['Microsoft Learn Power BI', 'SQL for Financial Analysts']
          }
        ]
      },
      {
        level: 'LEVEL 03',
        tag: 'ADVANCED',
        title: 'FP&A, Risk & Corporate Strategy',
        accent: 'from-violet-500 to-purple-500',
        nodes: [
          {
            id: 'fn-5',
            name: 'Corporate Budgeting, M&A & Risk',
            hours: '30 hrs',
            subtopics: ['Capital Budgeting', 'Credit & Liquidity Risk', 'M&A Accretion/Dilution', 'Treasury KPIs'],
            summary: 'Evaluate capital allocation decisions, corporate mergers, and financial risk sensitivities.',
            project: 'Model a corporate acquisition sensitivity and payback case study.',
            resources: ['CFI FP&A Specialization', 'CFA Institute Foundations']
          }
        ]
      },
      {
        level: 'LEVEL 04',
        tag: 'PROFESSIONAL',
        title: 'Case Competitions, CV & Interviews',
        accent: 'from-emerald-500 to-cyan-500',
        nodes: [
          {
            id: 'fn-6',
            name: 'Valuation Portfolio, Case Prep & CV',
            hours: '25 hrs',
            subtopics: ['Model Showcase', 'Business Case Decks', 'MNC & Bank Interviews', 'ATS Finance CV'],
            summary: 'Present institutional-grade financial models and excel in MNC/merchant banking interviews.',
            project: 'Compile a portfolio of 3 valuation workbooks + 1 executive presentation deck.',
            resources: ['BUBT Business Club Case Prep', 'Mergers & Inquisitions']
          }
        ]
      }
    ]
  }
};

const MARKET_TREND_DATA = [
  { quarter: 'Q1 2025', techAI: 68, dataBI: 62, engineering: 54, businessFin: 58 },
  { quarter: 'Q2 2025', techAI: 74, dataBI: 69, engineering: 57, businessFin: 61 },
  { quarter: 'Q3 2025', techAI: 81, dataBI: 75, engineering: 60, businessFin: 65 },
  { quarter: 'Q4 2025', techAI: 87, dataBI: 82, engineering: 63, businessFin: 68 },
  { quarter: 'Q1 2026', techAI: 93, dataBI: 88, engineering: 67, businessFin: 72 },
  { quarter: 'Q2 2026', techAI: 98, dataBI: 94, engineering: 71, businessFin: 76 }
];

const SALARY_COMPARISON_DATA = [
  { role: 'AI / ML Eng', entryBDT: 75, seniorBDT: 220 },
  { role: 'Full Stack', entryBDT: 58, seniorBDT: 175 },
  { role: 'Data Analyst', entryBDT: 48, seniorBDT: 130 },
  { role: 'Cybersecurity', entryBDT: 55, seniorBDT: 160 },
  { role: 'Financial Analyst', entryBDT: 46, seniorBDT: 150 },
  { role: 'Embedded/EEE', entryBDT: 45, seniorBDT: 140 },
  { role: 'Structural BIM', entryBDT: 42, seniorBDT: 132 }
];

const WORK_MODE_DATA = [
  { name: 'Hybrid (Dhaka Tech/Corp)', value: 42, color: '#8B5CF6' },
  { name: 'Full Remote (Global/Local)', value: 33, color: '#06B6D4' },
  { name: 'On-Site (Engineering/Industry)', value: 25, color: '#3B82F6' }
];

const SAMPLE_JOBS = [
  {
    id: 'job-1',
    title: 'Junior Data & BI Analyst',
    company: 'ShopUp / FinTech Analytics Hub (Sample)',
    department: 'CSE / BBA / Math',
    category: 'Fresher Jobs',
    location: 'Dhaka (Hybrid)',
    salary: '৳50,000 – ৳65,000 / mo',
    experience: '0–1 Years (Freshers Welcome)',
    deadline: 'Dec 18, 2026',
    skills: ['SQL', 'Python', 'Power BI', 'Excel'],
    remote: false
  },
  {
    id: 'job-2',
    title: 'Frontend React Developer (Remote)',
    company: 'NordicCloud SaaS Labs (Sample)',
    department: 'CSE',
    category: 'Remote Jobs',
    location: 'Remote (Global / GMT+6 Friendly)',
    salary: '$2,400 – $3,200 / mo',
    experience: '1–2 Years',
    deadline: 'Dec 22, 2026',
    skills: ['React', 'Tailwind CSS', 'JavaScript', 'REST APIs'],
    remote: true
  },
  {
    id: 'job-3',
    title: 'Software Engineering Intern (AI & Backend)',
    company: 'Brain Station 23 / Dhaka R&D (Sample)',
    department: 'CSE',
    category: 'Internship',
    location: 'Mohakhali, Dhaka',
    salary: '৳20,000 – ৳25,000 / mo (Paid)',
    experience: 'Final Year BUBT Student',
    deadline: 'Dec 14, 2026',
    skills: ['Python', 'Node.js', 'Git', 'SQL'],
    remote: false
  },
  {
    id: 'job-4',
    title: 'Trainee Embedded & IoT Systems Engineer',
    company: 'Bengal Smart Grid & Automation (Sample)',
    department: 'EEE',
    category: 'Full-Time Jobs',
    location: 'Gazipur / Dhaka',
    salary: '৳45,000 – ৳58,000 / mo',
    experience: '0–1 Years',
    deadline: 'Dec 25, 2026',
    skills: ['Embedded C', 'ESP32/STM32', 'PCB Design', 'MQTT'],
    remote: false
  },
  {
    id: 'job-5',
    title: 'Junior Revit BIM & Structural Modeler',
    company: 'Apex Infrastructure Consultants (Sample)',
    department: 'Civil Engineering',
    category: 'Full-Time Jobs',
    location: 'Banani, Dhaka (Hybrid)',
    salary: '৳42,000 – ৳55,000 / mo',
    experience: '0–2 Years',
    deadline: 'Dec 20, 2026',
    skills: ['Revit BIM', 'ETABS', 'AutoCAD', 'BNBC 2020'],
    remote: false
  },
  {
    id: 'job-6',
    title: 'Management Trainee – Corporate Finance & FP&A',
    company: 'Prime Horizon Consumer Group (Sample)',
    department: 'BBA / Economics',
    category: 'Fresher Jobs',
    location: 'Gulshan, Dhaka',
    salary: '৳55,000 – ৳70,000 / mo',
    experience: 'Fresh Graduate',
    deadline: 'Dec 28, 2026',
    skills: ['Financial Modeling', 'Excel', 'Power BI', 'Accounting'],
    remote: false
  }
];

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'departments', label: 'Departments' },
  { id: 'careers', label: 'Careers' },
  { id: 'roadmap', label: 'Roadmaps' },
  { id: 'analytics', label: 'Job Analytics' },
  { id: 'advisor', label: 'AI Advisor' },
  { id: 'jobs', label: 'Find Jobs' },
  { id: 'dashboard', label: 'My Dashboard' }
];

const SUGGESTED_AI_PROMPTS = [
  'What career is best for my department?',
  'How can I become a Data Analyst?',
  'Which skills should I learn first?',
  'How can I get a remote job?',
  'Create a 6-month career roadmap.'
];

// ============================================================================
// 2. REUSABLE UI HELPERS
// ============================================================================

const DepartmentIcon = ({ name, className = 'w-6 h-6' }) => {
  const icons = {
    Cpu,
    Zap,
    Building2,
    Scissors,
    TrendingUp,
    BarChart3,
    BookOpen,
    Scale,
    Calculator
  };
  const IconComp = icons[name] || GraduationCap;
  return <IconComp className={className} />;
};

const AnimatedCounter = ({ end, suffix = '+' }) => {
  const [count, setCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(end);
      return;
    }
    let start = 0;
    const duration = 1100;
    const stepTime = 24;
    const steps = Math.ceil(duration / stepTime);
    const increment = end / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [end, prefersReducedMotion]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

// ============================================================================
// 3. MAIN APPLICATION COMPONENT (MULTI-VIEW STATE MACHINE — NO LONG SCROLL)
// ============================================================================

export default function App() {
  // Primary View Switcher State: 'home' | 'departments' | 'careers' | 'roadmap' | 'analytics' | 'advisor' | 'jobs' | 'dashboard'
  const [activeView, setActiveView] = useState('home');

  // Theme State (Persisted)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_ai_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Departments State (Editable + Persisted)
  const [departments, setDepartments] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_ai_departments_v2');
      return saved ? JSON.parse(saved) : INITIAL_DEPARTMENTS;
    } catch {
      return INITIAL_DEPARTMENTS;
    }
  });
  const [deptSearch, setDeptSearch] = useState('');
  const [deptCategory, setDeptCategory] = useState('All');
  const [selectedDeptId, setSelectedDeptId] = useState('cse');
  const [deptEditorOpen, setDeptEditorOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);

  // Careers State
  const [careerSearch, setCareerSearch] = useState('');
  const [selectedCareerModal, setSelectedCareerModal] = useState(null);
  const [showComparator, setShowComparator] = useState(false);
  const [compareCareerIds, setCompareCareerIds] = useState(['data-analyst', 'fullstack-dev', 'ai-ml-engineer']);

  // Roadmap.sh Interactive Skill Tree State (Status map: 'pending' | 'in-progress' | 'completed')
  const [activeRoadmapKey, setActiveRoadmapKey] = useState(() => {
    try {
      return localStorage.getItem('cp_ai_active_roadmap') || 'data-analyst';
    } catch {
      return 'data-analyst';
    }
  });

  const [nodeStatusMap, setNodeStatusMap] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_ai_node_status');
      return saved
        ? JSON.parse(saved)
        : {
            'da-1': 'completed',
            'da-2': 'completed',
            'da-3': 'completed',
            'da-4': 'in-progress',
            'da-5': 'completed',
            'fs-1': 'completed',
            'fs-2': 'in-progress'
          };
    } catch {
      return { 'da-1': 'completed', 'da-2': 'completed', 'da-4': 'in-progress' };
    }
  });

  const [selectedRoadmapNode, setSelectedRoadmapNode] = useState(null);

  // Analytics Filters
  const [analyticsDeptFilter, setAnalyticsDeptFilter] = useState('All');

  // AI Advisor State
  const [chatMessages, setChatMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Assalamu Alaikum! Welcome to CareerPath AI for BUBT students. Ask me which career fits your department, how to become a Data Analyst, or request a 6-month roadmap.',
      recommendedRoadmap: null
    }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Jobs State
  const [jobCategory, setJobCategory] = useState('All');
  const [jobSearch, setJobSearch] = useState('');
  const [savedJobIds, setSavedJobIds] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_ai_saved_jobs');
      return saved ? JSON.parse(saved) : ['job-1', 'job-2'];
    } catch {
      return ['job-1', 'job-2'];
    }
  });
  const [applyModalJob, setApplyModalJob] = useState(null);

  // Student Profile & Portfolio State (Persisted)
  const [studentProfile, setStudentProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('cp_ai_profile');
      return saved
        ? JSON.parse(saved)
        : {
            name: 'Tanvir Ahmed',
            studentId: 'BUBT-CSE-21225103',
            department: 'Computer Science and Engineering (CSE)',
            targetRole: 'Data Analyst',
            bio: 'Final-year BUBT CSE student passionate about SQL, Python analytics, and turning complex data into business insights.',
            github: 'https://github.com/tanvir-bubt',
            linkedin: 'https://linkedin.com/in/tanvir-bubt',
            projects: [
              {
                id: 'p1',
                title: 'Dhaka E-Commerce Sales & Churn BI Dashboard',
                tech: 'SQL, Python, Power BI'
              },
              {
                id: 'p2',
                title: 'BUBT Campus Smart Energy Analytics',
                tech: 'Python, Pandas, Streamlit'
              }
            ]
          };
    } catch {
      return {
        name: 'Tanvir Ahmed',
        studentId: 'BUBT-CSE-21225103',
        department: 'Computer Science and Engineering (CSE)',
        targetRole: 'Data Analyst',
        bio: 'BUBT student building job-ready skills.',
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        projects: []
      };
    }
  });

  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectTech, setNewProjectTech] = useState('');
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('cp_ai_theme', darkMode ? 'dark' : 'light');
    } catch {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('cp_ai_departments_v2', JSON.stringify(departments));
    } catch {}
  }, [departments]);

  useEffect(() => {
    try {
      localStorage.setItem('cp_ai_active_roadmap', activeRoadmapKey);
    } catch {}
  }, [activeRoadmapKey]);

  useEffect(() => {
    try {
      localStorage.setItem('cp_ai_node_status', JSON.stringify(nodeStatusMap));
    } catch {}
  }, [nodeStatusMap]);

  useEffect(() => {
    try {
      localStorage.setItem('cp_ai_saved_jobs', JSON.stringify(savedJobIds));
    } catch {}
  }, [savedJobIds]);

  useEffect(() => {
    try {
      localStorage.setItem('cp_ai_profile', JSON.stringify(studentProfile));
    } catch {}
  }, [studentProfile]);

  // Toast helper
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  // Switch active view cleanly & scroll to top
  const navigateToView = (viewId) => {
    setActiveView(viewId);
    setMobileMenuOpen(false);
    setSelectedRoadmapNode(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ============================================================================
  // 4. DERIVED DATA & METRICS
  // ============================================================================

  const selectedDepartmentObj = useMemo(
    () => departments.find((d) => d.id === selectedDeptId) || departments[0],
    [departments, selectedDeptId]
  );

  const filteredDepartments = useMemo(() => {
    return departments.filter((dept) => {
      const matchesCat = deptCategory === 'All' || dept.category === deptCategory;
      const q = deptSearch.toLowerCase();
      const matchesSearch =
        dept.name.toLowerCase().includes(q) ||
        dept.code.toLowerCase().includes(q) ||
        dept.popularSkills.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [departments, deptCategory, deptSearch]);

  const filteredCareers = useMemo(() => {
    return CAREERS_DATA.filter((c) => {
      const matchesDept = selectedDeptId === 'all' || c.departmentIds.includes(selectedDeptId);
      const q = careerSearch.toLowerCase();
      const matchesQuery =
        c.title.toLowerCase().includes(q) ||
        c.departmentTag.toLowerCase().includes(q) ||
        c.beginnerSkills.some((s) => s.toLowerCase().includes(q)) ||
        c.advancedSkills.some((s) => s.toLowerCase().includes(q));
      return matchesDept && matchesQuery;
    });
  }, [selectedDeptId, careerSearch]);

  const currentRoadmap = ROADMAPS_DATA[activeRoadmapKey] || ROADMAPS_DATA['data-analyst'];

  const roadmapProgress = useMemo(() => {
    const allNodes = currentRoadmap.levels.flatMap((l) => l.nodes);
    const completed = allNodes.filter((n) => nodeStatusMap[n.id] === 'completed').length;
    const inProgress = allNodes.filter((n) => nodeStatusMap[n.id] === 'in-progress').length;
    const total = allNodes.length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { allNodes, completed, inProgress, total, percent };
  }, [currentRoadmap, nodeStatusMap]);

  const updateNodeStatus = (nodeId, status) => {
    setNodeStatusMap((prev) => ({
      ...prev,
      [nodeId]: status
    }));
    const labelMap = {
      completed: 'Marked Completed ✓',
      'in-progress': 'Marked In Progress ⏳',
      pending: 'Reset to Pending'
    };
    triggerToast(labelMap[status] || 'Progress updated');
  };

  const comparedCareers = useMemo(
    () => CAREERS_DATA.filter((c) => compareCareerIds.includes(c.id)),
    [compareCareerIds]
  );

  const radarData = useMemo(() => {
    const dims = [
      { metric: 'Job Demand', key: 'demandScore' },
      { metric: 'Remote Ready', key: 'remoteScore' },
      { metric: 'Growth Rate', key: 'growthScore' },
      { metric: 'Entry Pay', key: 'salaryNumericEntry' },
      { metric: 'Senior Pay', key: 'salaryNumericSenior' }
    ];
    return dims.map((d) => {
      const row = { metric: d.metric };
      comparedCareers.forEach((c) => {
        row[c.title] = d.key === 'salaryNumericSenior' ? Math.min(100, Math.round(c[d.key] / 2.4)) : c[d.key];
      });
      return row;
    });
  }, [comparedCareers]);

  const filteredJobs = useMemo(() => {
    return SAMPLE_JOBS.filter((job) => {
      const matchesCat = jobCategory === 'All' || job.category === jobCategory;
      const q = jobSearch.toLowerCase();
      const matchesQuery =
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [jobCategory, jobSearch]);

  const readinessScore = useMemo(() => {
    const projectBonus = Math.min(30, studentProfile.projects.length * 15);
    return Math.min(100, Math.round(roadmapProgress.percent * 0.7 + projectBonus));
  }, [roadmapProgress.percent, studentProfile.projects.length]);

  // ============================================================================
  // 5. AI ADVISOR & DEPARTMENT EDITOR HANDLERS
  // ============================================================================

  const handleSendAiPrompt = (customText) => {
    const query = (customText ?? chatInput).trim();
    if (!query) return;

    setChatMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: query }]);
    if (!customText) setChatInput('');

    const q = query.toLowerCase();
    let reply = '';
    let recRoadmap = null;

    if (q.includes('department') || q.includes('best')) {
      reply = `Top career tracks by BUBT Department:\n• CSE / Math: Data Analyst, Full Stack Developer, AI & ML Engineer.\n• EEE: Embedded Systems & IoT Engineer, Power & Renewable Energy Engineer.\n• Civil (CE): Structural & 3D Revit BIM Engineer.\n• BBA / Economics: Financial & Investment Analyst, Product & Business Analyst.\n• English / Law: Technical & UX Content Strategist, Corporate & Cyber Compliance Specialist.`;
      recRoadmap = 'data-analyst';
    } else if (q.includes('data analyst')) {
      reply = `Data Analyst Execution Blueprint (5–6 Months):\n• Level 01 (Beginner): Computer Fundamentals, Excel, Basic Math, Statistics & SQL Fundamentals.\n• Level 02 (Intermediate): Advanced Excel, Python, NumPy, Pandas, SQL Queries & Data Cleaning.\n• Level 03 (Advanced): Power BI, Tableau, Data Visualization & Statistical Analysis.\n• Level 04 (Professional): 3 Real-World Projects, GitHub, LinkedIn, CV & Interviews.`;
      recRoadmap = 'data-analyst';
    } else if (q.includes('first') || q.includes('which skills')) {
      reply = `Start with high-leverage foundational skills:\n1. Structured Problem Solving & Git/GitHub.\n2. SQL & Excel Data Literacy (high ROI across CSE, BBA, Economics & TE).\n3. Core specialization tool: Python/React (CSE), Embedded C (EEE), AutoCAD/ETABS (CE), or Financial Modeling (BBA).`;
      recRoadmap = activeRoadmapKey;
    } else if (q.includes('remote')) {
      reply = `How BUBT students land international remote jobs:\n• Focus on global-remote friendly stacks: React Full Stack, Python/Data Analytics, Revit BIM modeling, or Technical Writing.\n• Publish 3 live projects on GitHub with clear case-study READMEs.\n• Apply on Wellfound, Turing, Arc, Remotive, and LinkedIn Remote filters.`;
      recRoadmap = 'fullstack-dev';
    } else if (q.includes('6-month') || q.includes('roadmap')) {
      reply = `Your 6-Month BUBT Career Sprint:\n• Months 1–2: Complete Level 01 & Level 02 nodes on your interactive roadmap.\n• Months 3–4: Master Level 03 advanced tools + build 2 mini-projects.\n• Month 5: Ship 1 flagship capstone project on GitHub & LinkedIn.\n• Month 6: Generate ATS CV, practice mock interviews & apply to 30 roles.`;
      recRoadmap = 'data-analyst';
    } else {
      reply = `For "${query}", I recommend following a structured 4-level roadmap paired with 2–3 portfolio projects. You have completed ${roadmapProgress.percent}% of the ${currentRoadmap.title}. Open the visual skill tree below to continue!`;
      recRoadmap = activeRoadmapKey;
    }

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { id: `ai-${Date.now()}`, sender: 'ai', text: reply, recommendedRoadmap: recRoadmap }
      ]);
    }, 260);
  };

  const openAddDeptModal = () => {
    setEditingDept({
      id: '',
      code: '',
      name: '',
      category: 'Engineering & Computing',
      iconName: 'GraduationCap',
      accent: 'from-violet-500 to-cyan-500',
      description: '',
      careerCount: 10,
      opportunitiesText: 'Specialist Role, Research Analyst',
      skillsText: 'Data Analysis, Problem Solving',
      isNew: true
    });
    setDeptEditorOpen(true);
  };

  const openEditDeptModal = (e, dept) => {
    e.stopPropagation();
    setEditingDept({
      ...dept,
      opportunitiesText: dept.opportunities.join(', '),
      skillsText: dept.popularSkills.join(', '),
      isNew: false
    });
    setDeptEditorOpen(true);
  };

  const saveDepartment = (e) => {
    e.preventDefault();
    if (!editingDept.code.trim() || !editingDept.name.trim()) return;
    const opps = editingDept.opportunitiesText.split(',').map((s) => s.trim()).filter(Boolean);
    const skills = editingDept.skillsText.split(',').map((s) => s.trim()).filter(Boolean);

    if (editingDept.isNew) {
      const created = {
        id: `${editingDept.code.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
        code: editingDept.code.trim(),
        name: editingDept.name.trim(),
        category: editingDept.category,
        iconName: 'GraduationCap',
        accent: 'from-violet-500 to-cyan-500',
        description: editingDept.description.trim() || 'Academic department at BUBT.',
        careerCount: Number(editingDept.careerCount) || 10,
        opportunities: opps.length ? opps : ['Industry Specialist'],
        popularSkills: skills.length ? skills : ['Core Fundamentals']
      };
      setDepartments((prev) => [...prev, created]);
      triggerToast(`Added ${created.code} department`);
    } else {
      setDepartments((prev) =>
        prev.map((d) =>
          d.id === editingDept.id
            ? {
                ...d,
                code: editingDept.code.trim(),
                name: editingDept.name.trim(),
                category: editingDept.category,
                description: editingDept.description,
                opportunities: opps,
                popularSkills: skills
              }
            : d
        )
      );
      triggerToast(`Updated ${editingDept.code}`);
    }
    setDeptEditorOpen(false);
  };

  // ============================================================================
  // 6. THEME & STYLING TOKENS
  // ============================================================================

  const bgMain = darkMode ? 'bg-[#070913] text-slate-100' : 'bg-slate-50 text-slate-900';
  const textMuted = darkMode ? 'text-slate-400' : 'text-slate-600';
  const borderSubtle = darkMode ? 'border-slate-800/80' : 'border-slate-200';
  const cardSurface = darkMode
    ? 'bg-slate-900/75 border-slate-800/90 backdrop-blur-xl'
    : 'bg-white/90 border-slate-200/90 backdrop-blur-xl shadow-sm';
  const inputStyle = darkMode
    ? 'bg-slate-900 border-slate-700/80 text-slate-100 placeholder-slate-500 focus:border-violet-500'
    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-violet-600';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${bgMain}`}>
      {/* Subtle Futuristic Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute -top-36 -left-36 w-96 h-96 rounded-full blur-3xl ${
            darkMode ? 'bg-violet-600/16' : 'bg-violet-400/20'
          }`}
        />
        <div
          className={`absolute top-1/3 -right-36 w-96 h-96 rounded-full blur-3xl ${
            darkMode ? 'bg-cyan-500/14' : 'bg-cyan-400/20'
          }`}
        />
      </div>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-xs font-bold shadow-2xl border border-white/20"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================
          STICKY TOP NAVBAR (SWITCHES VIEWS INSTANTLY — NO LONG SCROLLING)
         ======================================================================== */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b ${
          darkMode ? 'bg-[#070913]/85 border-slate-800/80' : 'bg-white/85 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={() => navigateToView('home')}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-blue-600 to-cyan-400 p-[1px] shadow-lg shadow-violet-500/25">
              <div className="w-full h-full rounded-[11px] bg-slate-950 flex items-center justify-center">
                <Compass className="w-5 h-5 text-cyan-400 group-hover:rotate-45 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-sm sm:text-base bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                CAREERPATH AI
              </div>
              <div className={`text-[10px] font-semibold uppercase tracking-wider ${textMuted}`}>
                BUBT Career Platform
              </div>
            </div>
          </button>

          {/* Desktop View Tabs */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateToView(item.id)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'text-white'
                      : darkMode
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeViewPill"
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 -z-10 shadow-md"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Theme"
              className={`p-2 rounded-xl border transition-colors ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:border-violet-500/50'
                  : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                aria-label="Notifications"
                className={`p-2 rounded-xl border transition-colors ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-violet-500/50'
                    : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-cyan-400 text-[9px] font-extrabold text-slate-950 flex items-center justify-center">
                  2
                </span>
              </button>

              {notifOpen && (
                <div
                  className={`absolute right-0 mt-2 w-72 rounded-2xl border p-4 shadow-2xl z-50 text-xs space-y-2.5 ${
                    darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="font-bold text-sm">BUBT Updates</div>
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-violet-500/10 border-violet-500/30' : 'bg-violet-50 border-violet-200'}`}>
                    <div className="font-semibold">Roadmap Progress Saved</div>
                    <p className={`mt-0.5 ${textMuted}`}>
                      You are {roadmapProgress.percent}% through {currentRoadmap.title}.
                    </p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-slate-800/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-semibold">New Sample Internships</div>
                    <p className={`mt-0.5 ${textMuted}`}>Check Find Jobs for Dhaka & Remote roles.</p>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => navigateToView('dashboard')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-semibold shadow-md"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{studentProfile.name.split(' ')[0]}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Mobile Menu"
              className={`lg:hidden p-2 rounded-xl border ${
                darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className={`lg:hidden overflow-hidden border-t px-4 py-3 ${
                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigateToView(item.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left ${
                      activeView === item.id
                        ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                        : darkMode
                        ? 'bg-slate-900 text-slate-300'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guided Breadcrumb Bar for the Core Flow: Home -> Departments -> Careers -> Roadmap */}
        {['departments', 'careers', 'roadmap'].includes(activeView) && (
          <div
            className={`border-t px-4 sm:px-6 lg:px-8 py-2 text-xs ${
              darkMode ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-100/80 border-slate-200'
            }`}
          >
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => navigateToView('home')}
                  className="hover:text-cyan-400 font-semibold transition-colors"
                >
                  Home
                </button>
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                <button
                  onClick={() => navigateToView('departments')}
                  className={`font-semibold transition-colors ${
                    activeView === 'departments' ? 'text-cyan-400' : 'hover:text-cyan-400'
                  }`}
                >
                  Departments
                </button>
                {(activeView === 'careers' || activeView === 'roadmap') && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                    <button
                      onClick={() => navigateToView('careers')}
                      className={`font-semibold transition-colors ${
                        activeView === 'careers' ? 'text-cyan-400' : 'hover:text-cyan-400'
                      }`}
                    >
                      {selectedDeptId === 'all' ? 'All Careers' : `${selectedDepartmentObj?.code} Careers`}
                    </button>
                  </>
                )}
                {activeView === 'roadmap' && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                    <span className="text-violet-400 font-bold">{currentRoadmap.title}</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                {activeView === 'careers' && (
                  <button
                    onClick={() => navigateToView('departments')}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:underline"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> Change Department
                  </button>
                )}
                {activeView === 'roadmap' && (
                  <button
                    onClick={() => navigateToView('careers')}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:underline"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> Back to Careers
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================================
          DYNAMIC VIEW CONTAINER (ONLY THE SELECTED VIEW RENDERS)
         ======================================================================== */}
      <main className="relative z-10 flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {/* ====================================================================
              VIEW 1: HOME (CLEAN HERO ONLY — NO CLUTTER BELOW)
             ==================================================================== */}
          {activeView === 'home' && (
            <motion.section
              key="view-home"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
            >
              <div className="grid lg:grid-cols-12 gap-12 items-center w-full">
                {/* Left Column: Hero Copy & Flow Triggers */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/35 bg-violet-500/10 text-violet-400 text-xs font-semibold">
                    <GraduationCap className="w-4 h-4 text-cyan-400" />
                    <span>BUBT Career Intelligence • One Platform. Every Career. One Roadmap.</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                    Discover Your Future.{' '}
                    <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      Build Your Career.
                    </span>
                  </h1>

                  <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${textMuted}`}>
                    Start by choosing your BUBT academic department, explore high-demand career
                    roles, and follow an interactive <span className="text-cyan-400 font-semibold">roadmap.sh</span>-style
                    skill tree from beginner to job-ready professional.
                  </p>

                  {/* Primary Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3.5 pt-1">
                    <button
                      onClick={() => navigateToView('departments')}
                      className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-violet-600/25 flex items-center gap-2 transition-transform active:scale-95"
                    >
                      <GraduationCap className="w-4 h-4" />
                      Explore Departments
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => navigateToView('roadmap')}
                      className={`px-6 py-3.5 rounded-xl border font-bold text-sm flex items-center gap-2 transition-all active:scale-95 ${
                        darkMode
                          ? 'bg-slate-900/90 border-violet-500/40 text-white hover:bg-violet-500/15'
                          : 'bg-white border-violet-300 text-slate-900 hover:bg-violet-50'
                      }`}
                    >
                      <Map className="w-4 h-4 text-cyan-400" />
                      View Skill Roadmaps
                    </button>

                    <button
                      onClick={() => navigateToView('advisor')}
                      className={`px-5 py-3.5 rounded-xl border font-semibold text-sm flex items-center gap-2 transition-all ${
                        darkMode
                          ? 'bg-slate-900/50 border-slate-800 text-slate-300 hover:border-cyan-500/40'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <Bot className="w-4 h-4 text-violet-400" />
                      AI Career Advisor
                    </button>
                  </div>

                  {/* Demo Statistics */}
                  <div className="pt-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: 'Academic Departments', value: 13, color: 'text-violet-400' },
                        { label: 'Career Paths', value: 100, color: 'text-blue-400' },
                        { label: 'Learning Resources', value: 500, color: 'text-cyan-400' },
                        { label: 'Skills & Opportunities', value: 1000, color: 'text-emerald-400' }
                      ].map((stat) => (
                        <div key={stat.label} className={`p-3.5 rounded-2xl border ${cardSurface}`}>
                          <div className={`text-2xl font-extrabold ${stat.color}`}>
                            <AnimatedCounter end={stat.value} />
                          </div>
                          <div className={`text-[11px] font-medium mt-0.5 ${textMuted}`}>
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className={`text-[11px] mt-2 flex items-center gap-1.5 ${textMuted}`}>
                      <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      Illustrative demo statistics for BUBT student career planning.
                    </p>
                  </div>
                </div>

                {/* Right Column: Interactive 3-Step Visual Constellation Card */}
                <div className="lg:col-span-5">
                  <div className={`p-6 sm:p-8 rounded-3xl border relative overflow-hidden ${cardSurface}`}>
                    <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-gradient-to-br from-violet-600/25 to-cyan-500/25 blur-2xl pointer-events-none" />

                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-400">
                        3-Step Career Launchpad
                      </span>
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-500/15 text-emerald-400">
                        Interactive Flow
                      </span>
                    </div>

                    {/* Visual Connected Steps */}
                    <div className="space-y-4 relative">
                      <button
                        onClick={() => navigateToView('departments')}
                        className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                          darkMode
                            ? 'bg-slate-950/75 border-slate-800 hover:border-violet-500/60'
                            : 'bg-slate-50 border-slate-200 hover:border-violet-400'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white font-extrabold text-xs flex items-center justify-center shadow-md">
                            01
                          </div>
                          <div>
                            <div className="font-bold text-sm group-hover:text-violet-400 transition-colors">
                              Select Your BUBT Department
                            </div>
                            <div className={`text-xs ${textMuted}`}>
                              CSE, EEE, Civil, Textile, BBA, English, Law & more
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                      </button>

                      <button
                        onClick={() => navigateToView('careers')}
                        className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                          darkMode
                            ? 'bg-slate-950/75 border-slate-800 hover:border-blue-500/60'
                            : 'bg-slate-50 border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold text-xs flex items-center justify-center shadow-md">
                            02
                          </div>
                          <div>
                            <div className="font-bold text-sm group-hover:text-blue-400 transition-colors">
                              Discover Tailored Career Roles
                            </div>
                            <div className={`text-xs ${textMuted}`}>
                              Compare BDT & Global Remote salaries + required skills
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                      </button>

                      <button
                        onClick={() => navigateToView('roadmap')}
                        className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                          darkMode
                            ? 'bg-slate-950/75 border-slate-800 hover:border-cyan-500/60'
                            : 'bg-slate-50 border-slate-200 hover:border-cyan-400'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 text-white font-extrabold text-xs flex items-center justify-center shadow-md">
                            03
                          </div>
                          <div>
                            <div className="font-bold text-sm group-hover:text-cyan-400 transition-colors">
                              Follow Interactive Skill Roadmap
                            </div>
                            {/* <div className={`text-xs ${textMuted}`}>
                              Track Beginner → Professional nodes ({roadmapProgress.percent}% done)
                            </div> */}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>

                    {/* Active Progress Pill */}
                    <div className={`mt-6 pt-4 border-t flex items-center justify-between text-xs ${borderSubtle}`}>
                      <span className={textMuted}>Current Track: {currentRoadmap.title}</span>
                      <span className="font-extrabold text-cyan-400">
                        {roadmapProgress.completed}/{roadmapProgress.total} Nodes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* ====================================================================
              VIEW 2: DEPARTMENTS ONLY (CLICKING A DEPT OPENS ITS CAREERS)
             ==================================================================== */}
          {activeView === 'departments' && (
            <motion.section
              key="view-departments"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Step 01 • BUBT Faculties
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Select Your Academic Department
                  </h2>
                  <p className={`text-sm mt-1.5 max-w-2xl ${textMuted}`}>
                    Click any BUBT department card below to view its tailored job roles and
                    interactive career roadmaps.
                  </p>
                </div>

                <button
                  onClick={openAddDeptModal}
                  className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-violet-600/15 hover:bg-violet-600/25 border border-violet-500/40 text-violet-400 text-xs font-bold flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add / Edit Department
                </button>
              </div>

              {/* Search & Faculty Filter */}
              <div className="flex flex-col sm:flex-row gap-3 mb-7">
                <div className="relative flex-1">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${textMuted}`} />
                  <input
                    type="text"
                    value={deptSearch}
                    onChange={(e) => setDeptSearch(e.target.value)}
                    placeholder="Search BUBT department (CSE, EEE, Civil, Textile, BBA, English, Law)..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Engineering & Computing', 'Business & Economics', 'Arts, Law & Sciences'].map(
                    (cat) => (
                      <button
                        key={cat}
                        onClick={() => setDeptCategory(cat)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          deptCategory === cat
                            ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent'
                            : darkMode
                            ? 'bg-slate-900 border-slate-800 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Department Cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDepartments.map((dept) => (
                  <motion.div
                    key={dept.id}
                    whileHover={{ y: -4 }}
                    onClick={() => {
                      setSelectedDeptId(dept.id);
                      navigateToView('careers');
                    }}
                    className={`cursor-pointer rounded-2xl border p-6 flex flex-col justify-between transition-all hover:border-cyan-400/60 ${cardSurface}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${dept.accent} flex items-center justify-center text-white shadow-lg`}
                          >
                            <DepartmentIcon name={dept.iconName} className="w-6 h-6" />
                          </div>
                          <div>
                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-400">
                              {dept.code}
                            </span>
                            <h3 className="font-bold text-base leading-snug">{dept.name}</h3>
                          </div>
                        </div>
                        <button
                          onClick={(e) => openEditDeptModal(e, dept)}
                          title="Edit department"
                          className={`p-1.5 rounded-lg border ${
                            darkMode
                              ? 'border-slate-800 text-slate-400 hover:text-white'
                              : 'border-slate-200 text-slate-500'
                          }`}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className={`text-xs leading-relaxed mb-4 ${textMuted}`}>{dept.description}</p>

                      <div className="mb-4">
                        <div className="text-[10px] font-bold uppercase tracking-wider opacity-75 mb-1.5">
                          Career Opportunities
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {dept.opportunities.map((opp) => (
                            <span
                              key={opp}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                                darkMode
                                  ? 'bg-violet-500/15 text-violet-300 border border-violet-500/25'
                                  : 'bg-violet-50 text-violet-700 border border-violet-200'
                              }`}
                            >
                              {opp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={`pt-4 border-t flex items-center justify-between ${borderSubtle}`}>
                      <span className={`text-xs font-semibold ${textMuted}`}>
                        {dept.careerCount}+ Roles
                      </span>
                      <span className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md">
                        Explore Careers
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* ====================================================================
              VIEW 3: CAREERS FOR SELECTED DEPARTMENT (OPENS ROADMAP.SH TREE)
             ==================================================================== */}
          {activeView === 'careers' && (
            <motion.section
              key="view-careers"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                    Step 02 • Career Opportunities
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    {selectedDeptId === 'all'
                      ? 'All BUBT Career Roles'
                      : `${selectedDepartmentObj?.name} (${selectedDepartmentObj?.code})`}
                  </h2>
                  <p className={`text-sm mt-1.5 max-w-2xl ${textMuted}`}>
                    Select a career role to launch its interactive <span className="text-cyan-400 font-semibold">roadmap.sh</span> skill
                    tree, or inspect salary ranges and skill requirements.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setShowComparator(!showComparator)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                      showComparator
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : darkMode
                        ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-cyan-500/50'
                        : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    <GitCompare className="w-4 h-4" />
                    {showComparator ? 'Hide Career Comparator' : 'Compare Roles'}
                  </button>
                </div>
              </div>

              {/* Quick Department Filter Pills + Search */}
              <div className="flex flex-col md:flex-row gap-3 mb-8">
                <div className="flex flex-wrap gap-1.5 flex-1">
                  <button
                    onClick={() => setSelectedDeptId('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      selectedDeptId === 'all'
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : darkMode
                        ? 'bg-slate-900 border-slate-800 text-slate-300'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    All
                  </button>
                  {departments.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDeptId(d.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                        selectedDeptId === d.id
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                          : darkMode
                          ? 'bg-slate-900 border-slate-800 text-slate-300'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {d.code}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-72">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${textMuted}`} />
                  <input
                    type="text"
                    value={careerSearch}
                    onChange={(e) => setCareerSearch(e.target.value)}
                    placeholder="Filter roles or skills..."
                    className={`w-full pl-10 pr-4 py-2 rounded-xl border text-xs outline-none ${inputStyle}`}
                  />
                </div>
              </div>

              {/* Optional Collapsible Career Comparator */}
              <AnimatePresence>
                {showComparator && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden mb-8"
                  >
                    <div className={`p-6 rounded-3xl border ${cardSurface}`}>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <h3 className="font-extrabold text-base">Side-by-Side Role Benchmark</h3>
                        <div className="flex flex-wrap gap-1.5">
                          {CAREERS_DATA.slice(0, 7).map((c) => {
                            const active = compareCareerIds.includes(c.id);
                            return (
                              <button
                                key={c.id}
                                onClick={() =>
                                  setCompareCareerIds((prev) =>
                                    prev.includes(c.id)
                                      ? prev.length > 2
                                        ? prev.filter((id) => id !== c.id)
                                        : prev
                                      : prev.length >= 3
                                      ? [...prev.slice(1), c.id]
                                      : [...prev, c.id]
                                  )
                                }
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                                  active
                                    ? 'bg-violet-600 text-white border-violet-500'
                                    : darkMode
                                    ? 'bg-slate-950 border-slate-800 text-slate-400'
                                    : 'bg-slate-100 border-slate-200 text-slate-600'
                                }`}
                              >
                                {active ? '✓ ' : '+ '}
                                {c.title}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-7 grid sm:grid-cols-3 gap-3">
                          {comparedCareers.map((c) => (
                            <div
                              key={c.id}
                              className={`p-4 rounded-2xl border text-xs space-y-2 ${
                                darkMode ? 'bg-slate-950/75 border-slate-800' : 'bg-slate-50 border-slate-200'
                              }`}
                            >
                              <div className="font-extrabold text-sm text-cyan-400">{c.title}</div>
                              <div className="flex justify-between">
                                <span className={textMuted}>Duration:</span>
                                <span className="font-bold">{c.learningMonths} Months</span>
                              </div>
                              <div className="flex justify-between">
                                <span className={textMuted}>Demand:</span>
                                <span className="font-bold text-emerald-400">{c.demandScore}/100</span>
                              </div>
                              <div className="flex justify-between">
                                <span className={textMuted}>Remote:</span>
                                <span className="font-bold">{c.remoteScore}/100</span>
                              </div>
                              <div className="pt-1 border-t border-slate-800/60 font-bold">{c.salaryBDT}</div>
                            </div>
                          ))}
                        </div>
                        <div className="lg:col-span-5 h-60 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={radarData}>
                              <PolarGrid stroke={darkMode ? '#334155' : '#cbd5e1'} />
                              <PolarAngleAxis
                                dataKey="metric"
                                tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 10 }}
                              />
                              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                              {comparedCareers[0] && (
                                <Radar
                                  name={comparedCareers[0].title}
                                  dataKey={comparedCareers[0].title}
                                  stroke="#8B5CF6"
                                  fill="#8B5CF6"
                                  fillOpacity={0.35}
                                />
                              )}
                              {comparedCareers[1] && (
                                <Radar
                                  name={comparedCareers[1].title}
                                  dataKey={comparedCareers[1].title}
                                  stroke="#06B6D4"
                                  fill="#06B6D4"
                                  fillOpacity={0.3}
                                />
                              )}
                              {comparedCareers[2] && (
                                <Radar
                                  name={comparedCareers[2].title}
                                  dataKey={comparedCareers[2].title}
                                  stroke="#3B82F6"
                                  fill="#3B82F6"
                                  fillOpacity={0.25}
                                />
                              )}
                              <Legend wrapperStyle={{ fontSize: '10px' }} />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Career Role Cards Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCareers.map((career) => (
                  <motion.div
                    key={career.id}
                    whileHover={{ y: -4 }}
                    className={`rounded-2xl border p-6 flex flex-col justify-between transition-all hover:border-violet-500/50 ${cardSurface}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/15 text-cyan-400">
                          {career.departmentTag}
                        </span>
                        <span className={`text-[11px] font-semibold ${textMuted}`}>
                          {career.workMode}
                        </span>
                      </div>

                      <h3 className="text-xl font-extrabold mb-2">{career.title}</h3>
                      <p className={`text-xs leading-relaxed mb-4 ${textMuted}`}>{career.description}</p>

                      <div
                        className={`p-3 rounded-xl border mb-4 space-y-1.5 text-xs ${
                          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex justify-between">
                          <span className={textMuted}>Bangladesh Est.:</span>
                          <span className="font-bold text-emerald-400">{career.salaryBDT}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className={textMuted}>Global Remote Est.:</span>
                          <span className="font-bold text-cyan-400">{career.salaryRemoteUSD}</span>
                        </div>
                      </div>

                      <div className="mb-5">
                        <div className="text-[10px] font-bold uppercase tracking-wider opacity-75 mb-1.5">
                          Core Tech & Domain Skills
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {[...career.beginnerSkills.slice(0, 2), ...career.advancedSkills.slice(0, 2)].map(
                            (sk) => (
                              <span
                                key={sk}
                                className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium ${
                                  darkMode
                                    ? 'bg-violet-500/15 text-violet-300 border border-violet-500/25'
                                    : 'bg-violet-50 text-violet-700 border border-violet-200'
                                }`}
                              >
                                {sk}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    <div className={`pt-4 border-t flex items-center gap-2 ${borderSubtle}`}>
                      <button
                        onClick={() => {
                          setActiveRoadmapKey(career.roadmapKey);
                          setStudentProfile((prev) => ({ ...prev, targetRole: career.title }));
                          navigateToView('roadmap');
                        }}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                      >
                        <Map className="w-3.5 h-3.5" />
                        Open Roadmap →
                      </button>
                      <button
                        onClick={() => setSelectedCareerModal(career)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-semibold ${
                          darkMode
                            ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-violet-500/50'
                            : 'bg-slate-100 border-slate-300 text-slate-800'
                        }`}
                      >
                        Details
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* ====================================================================
              VIEW 4: ROADMAP.SH-STYLE INTERACTIVE SKILL TREE (FLAGSHIP VIEW)
             ==================================================================== */}
          {activeView === 'roadmap' && (
            <motion.section
              key="view-roadmap"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 relative"
            >
              {/* Roadmap Switcher Pills */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Step 03 • Interactive Skill Tree (roadmap.sh Edition)
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    {currentRoadmap.title}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {Object.values(ROADMAPS_DATA).map((rm) => {
                    const active = activeRoadmapKey === rm.id;
                    return (
                      <button
                        key={rm.id}
                        onClick={() => {
                          setActiveRoadmapKey(rm.id);
                          setSelectedRoadmapNode(null);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                          active
                            ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-transparent shadow-md'
                            : darkMode
                            ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-violet-500/50'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {rm.title.replace(' Roadmap', '')}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sticky Progress & Legend Bar (roadmap.sh inspired) */}
              <div className={`p-5 rounded-2xl border mb-12 ${cardSurface}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 font-bold border border-emerald-500/30">
                      ✓ {roadmapProgress.completed} Completed
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400 font-bold border border-amber-500/30">
                      ⏳ {roadmapProgress.inProgress} In Progress
                    </span>
                    <span className={`px-2.5 py-1 rounded-lg border font-semibold ${borderSubtle} ${textMuted}`}>
                      {roadmapProgress.total - roadmapProgress.completed - roadmapProgress.inProgress} Pending
                    </span>
                    <span className={`hidden sm:inline ${textMuted}`}>
                      • Est. {currentRoadmap.duration} ({currentRoadmap.totalHours})
                    </span>
                  </div>

                  <div className="text-sm font-extrabold text-cyan-400">
                    {roadmapProgress.percent}% Done
                  </div>
                </div>

                <div className="w-full h-2.5 rounded-full bg-slate-800/40 overflow-hidden">
                  <motion.div
                    animate={{ width: `${roadmapProgress.percent}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-violet-500 via-blue-500 to-emerald-400 rounded-full"
                  />
                </div>
                <p className={`text-[11px] mt-2.5 ${textMuted}`}>
                  💡 <strong>Tip:</strong> Click any skill node in the tree below to inspect
                  resources, project ideas, and mark it <strong>In Progress</strong> or{' '}
                  <strong>Completed</strong>.
                </p>
              </div>

              {/* ================================================================
                  ROADMAP.SH VISUAL FLOWCHART TREE (CENTRAL SPINE + BRANCHED NODES)
                 ================================================================ */}
              <div className="relative pb-12">
                {/* Central Vertical Spine Line (Desktop Center, Mobile Left) */}
                <div
                  className={`absolute top-4 bottom-4 left-6 md:left-1/2 md:-translate-x-1/2 w-1 rounded-full ${
                    darkMode ? 'bg-slate-800' : 'bg-slate-300'
                  }`}
                >
                  <motion.div
                    animate={{ height: `${roadmapProgress.percent}%` }}
                    transition={{ duration: 0.6 }}
                    className="w-full rounded-full bg-gradient-to-b from-cyan-400 via-violet-500 to-emerald-400"
                  />
                </div>

                {/* Levels & Branched Skill Nodes */}
                <div className="space-y-14 relative">
                  {currentRoadmap.levels.map((lvl) => (
                    <div key={lvl.level} className="relative">
                      {/* Central Level Milestone Banner Node */}
                      <div className="flex items-center md:justify-center pl-14 md:pl-0 mb-8 relative">
                        {/* Spine Checkpoint Dot */}
                        <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-400 ring-4 ring-slate-950 shadow-lg" />

                        <div
                          className={`px-5 py-2.5 rounded-2xl bg-gradient-to-r ${lvl.accent} text-white shadow-xl flex items-center gap-3 z-10`}
                        >
                          <span className="px-2 py-0.5 rounded-md bg-black/25 text-[10px] font-extrabold tracking-wider">
                            {lvl.level}: {lvl.tag}
                          </span>
                          <span className="font-extrabold text-sm sm:text-base">{lvl.title}</span>
                        </div>
                      </div>

                      {/* Alternating Left / Right Branched Topic Nodes */}
                      <div className="space-y-6">
                        {lvl.nodes.map((node, idx) => {
                          const isLeft = idx % 2 === 0;
                          const status = nodeStatusMap[node.id] || 'pending';
                          const isSelected = selectedRoadmapNode?.id === node.id;

                          const statusStyles =
                            status === 'completed'
                              ? darkMode
                                ? 'bg-emerald-950/45 border-emerald-500/70 shadow-[0_0_24px_rgba(16,185,129,0.16)]'
                                : 'bg-emerald-50 border-emerald-500'
                              : status === 'in-progress'
                              ? darkMode
                                ? 'bg-amber-950/35 border-amber-400/70 shadow-[0_0_24px_rgba(251,191,36,0.14)]'
                                : 'bg-amber-50 border-amber-400'
                              : darkMode
                              ? 'bg-slate-900/90 border-slate-700/90 hover:border-cyan-400'
                              : 'bg-white border-slate-300 hover:border-violet-500';

                          return (
                            <div
                              key={node.id}
                              className={`relative flex items-center pl-14 md:pl-0 ${
                                isLeft ? 'md:justify-start' : 'md:justify-end'
                              }`}
                            >
                              {/* Spine Connector Node Dot */}
                              <div
                                className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 z-10 ${
                                  status === 'completed'
                                    ? 'bg-emerald-400 border-emerald-200'
                                    : status === 'in-progress'
                                    ? 'bg-amber-400 border-amber-200'
                                    : darkMode
                                    ? 'bg-slate-900 border-cyan-400'
                                    : 'bg-white border-violet-600'
                                }`}
                              />

                              {/* Horizontal Dashed Connector Branch (Desktop) */}
                              <div
                                className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[6%] border-t-2 border-dashed ${
                                  status === 'completed'
                                    ? 'border-emerald-400'
                                    : status === 'in-progress'
                                    ? 'border-amber-400'
                                    : darkMode
                                    ? 'border-slate-700'
                                    : 'border-slate-300'
                                } ${isLeft ? 'left-[44%]' : 'right-[44%]'}`}
                              />

                              {/* Mobile Horizontal Dashed Branch */}
                              <div
                                className={`md:hidden absolute left-6 top-1/2 -translate-y-1/2 w-8 border-t-2 border-dashed ${
                                  darkMode ? 'border-slate-700' : 'border-slate-300'
                                }`}
                              />

                              {/* Interactive Topic Node Card */}
                              <motion.div
                                whileHover={{ scale: 1.015 }}
                                onClick={() => setSelectedRoadmapNode({ ...node, levelBadge: lvl.tag })}
                                className={`w-full md:w-[44%] cursor-pointer rounded-2xl border-2 p-4 transition-all ${statusStyles} ${
                                  isSelected ? 'ring-2 ring-cyan-400' : ''
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2 mb-2">
                                  <div className="flex items-center gap-2">
                                    {status === 'completed' ? (
                                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                    ) : status === 'in-progress' ? (
                                      <PlayCircle className="w-5 h-5 text-amber-400 shrink-0" />
                                    ) : (
                                      <Circle className="w-5 h-5 text-cyan-400 shrink-0" />
                                    )}
                                    <h4 className="font-extrabold text-sm sm:text-base">{node.name}</h4>
                                  </div>

                                  <span
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                                      darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    {node.hours}
                                  </span>
                                </div>

                                {/* Leaf Sub-Topic Chips (Signature roadmap.sh look) */}
                                <div className="flex flex-wrap gap-1.5 mt-2.5">
                                  {node.subtopics.map((sub) => (
                                    <span
                                      key={sub}
                                      className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                                        status === 'completed'
                                          ? darkMode
                                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                                            : 'bg-emerald-100/70 border-emerald-300 text-emerald-900'
                                          : darkMode
                                          ? 'bg-slate-950/70 border-slate-800 text-slate-300'
                                          : 'bg-slate-50 border-slate-200 text-slate-700'
                                      }`}
                                    >
                                      {sub}
                                    </span>
                                  ))}
                                </div>
                              </motion.div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ================================================================
                  ROADMAP.SH RIGHT-SIDE SLIDE-OVER TOPIC DETAIL DRAWER
                 ================================================================ */}
              <AnimatePresence>
                {selectedRoadmapNode && (
                  <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs">
                    <motion.div
                      initial={{ x: '100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '100%' }}
                      transition={{ type: 'spring', damping: 28, stiffness: 280 }}
                      className={`w-full max-w-md h-full overflow-y-auto border-l p-6 sm:p-7 shadow-2xl flex flex-col justify-between ${
                        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="space-y-6">
                        {/* Drawer Header */}
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-violet-500/15 text-violet-400">
                              {selectedRoadmapNode.levelBadge} • {selectedRoadmapNode.hours}
                            </span>
                            <h3 className="text-2xl font-extrabold mt-2">{selectedRoadmapNode.name}</h3>
                          </div>
                          <button
                            onClick={() => setSelectedRoadmapNode(null)}
                            className="p-2 rounded-xl border border-slate-700/50 hover:bg-slate-800/50"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Status Selector Buttons (Pending / In Progress / Completed) */}
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider mb-2 opacity-75">
                            Learning Status
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { id: 'pending', label: 'Pending', activeCls: 'bg-slate-700 text-white' },
                              {
                                id: 'in-progress',
                                label: 'In Progress',
                                activeCls: 'bg-amber-500 text-slate-950 font-extrabold'
                              },
                              {
                                id: 'completed',
                                label: 'Completed ✓',
                                activeCls: 'bg-emerald-500 text-slate-950 font-extrabold'
                              }
                            ].map((st) => {
                              const currentSt = nodeStatusMap[selectedRoadmapNode.id] || 'pending';
                              return (
                                <button
                                  key={st.id}
                                  onClick={() => updateNodeStatus(selectedRoadmapNode.id, st.id)}
                                  className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition-all ${
                                    currentSt === st.id
                                      ? `${st.activeCls} border-transparent shadow-md`
                                      : darkMode
                                      ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                                      : 'bg-slate-100 border-slate-200 text-slate-600'
                                  }`}
                                >
                                  {st.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Overview */}
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                            Topic Overview
                          </div>
                          <p className={`text-sm leading-relaxed ${textMuted}`}>
                            {selectedRoadmapNode.summary}
                          </p>
                        </div>

                        {/* Key Subtopics */}
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80">
                            Core Concepts to Master
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedRoadmapNode.subtopics.map((sub) => (
                              <span
                                key={sub}
                                className="px-3 py-1 rounded-lg text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
                              >
                                {sub}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Hands-on Project */}
                        <div
                          className={`p-4 rounded-2xl border ${
                            darkMode
                              ? 'bg-violet-950/25 border-violet-500/30'
                              : 'bg-violet-50 border-violet-200'
                          }`}
                        >
                          <div className="text-xs font-extrabold text-violet-400 uppercase tracking-wider mb-1">
                            Hands-On Practice Project
                          </div>
                          <p className="text-xs leading-relaxed">{selectedRoadmapNode.project}</p>
                        </div>

                        {/* Free Curated Resources */}
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80">
                            Recommended Free Resources
                          </div>
                          <div className="space-y-2">
                            {selectedRoadmapNode.resources.map((res) => (
                              <div
                                key={res}
                                className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                                  darkMode
                                    ? 'bg-slate-950/70 border-slate-800 text-cyan-300'
                                    : 'bg-slate-50 border-slate-200 text-blue-700'
                                }`}
                              >
                                <span className="flex items-center gap-2">
                                  <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" />
                                  {res}
                                </span>
                                <span className="text-[10px] uppercase opacity-70">Free Guide</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 mt-6 border-t border-slate-800/60">
                        <button
                          onClick={() => {
                            updateNodeStatus(selectedRoadmapNode.id, 'completed');
                            setSelectedRoadmapNode(null);
                          }}
                          className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-extrabold text-xs shadow-lg"
                        >
                          Mark Completed & Close Drawer
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </motion.section>
          )}

          {/* ====================================================================
              VIEW 5: JOB MARKET ANALYTICS
             ==================================================================== */}
          {activeView === 'analytics' && (
            <motion.section
              key="view-analytics"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                    Career Market Intelligence
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Job Market & Salary Trends
                  </h2>
                </div>

                <select
                  value={analyticsDeptFilter}
                  onChange={(e) => setAnalyticsDeptFilter(e.target.value)}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-semibold outline-none ${inputStyle}`}
                >
                  <option value="All">All BUBT Faculties</option>
                  <option value="Tech">CSE & Data Track</option>
                  <option value="Eng">EEE & Civil Engineering</option>
                  <option value="Bus">BBA & Economics</option>
                </select>
              </div>

              <div
                className={`mb-8 px-4 py-3 rounded-2xl border flex items-center gap-2 text-xs ${
                  darkMode
                    ? 'bg-cyan-950/25 border-cyan-500/30 text-cyan-200'
                    : 'bg-cyan-50 border-cyan-200 text-cyan-900'
                }`}
              >
                <Info className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  <strong>Illustrative Demo Data:</strong> Modeled salary benchmarks (BDT ‘000/mo)
                  and hiring momentum indices for BUBT student guidance—not a live market feed.
                </span>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className={`p-6 rounded-3xl border ${cardSurface}`}>
                  <h3 className="font-bold text-base mb-4">Industry Hiring Momentum Index</h3>
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MARKET_TREND_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1e293b' : '#e2e8f0'} />
                        <XAxis dataKey="quarter" tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 11 }} />
                        <YAxis tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 11 }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                            borderColor: darkMode ? '#334155' : '#e2e8f0',
                            borderRadius: '12px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: '11px' }} />
                        <Area type="monotone" dataKey="techAI" name="Software & AI" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.25} />
                        <Area type="monotone" dataKey="dataBI" name="Data & BI" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.25} />
                        <Area type="monotone" dataKey="businessFin" name="Finance & BBA" stroke="#3B82F6" fillOpacity={0} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className={`p-6 rounded-3xl border ${cardSurface}`}>
                  <h3 className="font-bold text-base mb-4">Entry vs. Senior Salary (BDT ‘000 / mo)</h3>
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={SALARY_COMPARISON_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1e293b' : '#e2e8f0'} />
                        <XAxis dataKey="role" tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 10 }} />
                        <YAxis tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 11 }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                            borderColor: darkMode ? '#334155' : '#e2e8f0',
                            borderRadius: '12px',
                            fontSize: '12px'
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: '11px' }} />
                        <Bar dataKey="entryBDT" name="Entry Level (৳k)" fill="#06B6D4" radius={[6, 6, 0, 0]} />
                        <Bar dataKey="seniorBDT" name="Senior Level (৳k)" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className={`p-6 rounded-3xl border lg:col-span-2 ${cardSurface}`}>
                  <h3 className="font-bold text-base mb-2">Graduate Work Mode Split</h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={WORK_MODE_DATA} cx="50%" cy="50%" innerRadius={58} outerRadius={90} paddingAngle={5} dataKey="value">
                          {WORK_MODE_DATA.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* ====================================================================
              VIEW 6: AI CAREER ADVISOR
             ==================================================================== */}
          {activeView === 'advisor' && (
            <motion.section
              key="view-advisor"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10"
            >
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Interactive Guidance
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    AI Career Advisor
                  </h2>
                  <p className={`text-sm leading-relaxed ${textMuted}`}>
                    Ask department-specific career questions or generate a 6-month roadmap. Click a
                    suggested prompt to test immediately.
                  </p>

                  <div className="space-y-2">
                    {SUGGESTED_AI_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        onClick={() => handleSendAiPrompt(prompt)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition-all ${
                          darkMode
                            ? 'bg-slate-900 border-slate-800 hover:border-cyan-500/50 text-slate-200'
                            : 'bg-white border-slate-200 hover:border-violet-400 text-slate-800'
                        }`}
                      >
                        <span>{prompt}</span>
                        <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`lg:col-span-7 rounded-3xl border overflow-hidden flex flex-col ${cardSurface}`}>
                  <div className={`px-6 py-4 border-b flex items-center justify-between ${borderSubtle}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">CareerPath AI Mentor</div>
                        <div className="text-[11px] text-emerald-400">BUBT Career Guidance Demo</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-4 h-96 overflow-y-auto">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                            msg.sender === 'user'
                              ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                              : darkMode
                              ? 'bg-slate-800/90 text-slate-100 border border-slate-700'
                              : 'bg-slate-100 text-slate-900 border border-slate-200'
                          }`}
                        >
                          {msg.text}
                          {msg.recommendedRoadmap && (
                            <div className="mt-3 pt-2 border-t border-white/15">
                              <button
                                onClick={() => {
                                  setActiveRoadmapKey(msg.recommendedRoadmap);
                                  navigateToView('roadmap');
                                }}
                                className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5"
                              >
                                <Map className="w-3.5 h-3.5" />
                                Open Recommended Roadmap →
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendAiPrompt();
                    }}
                    className={`p-4 border-t flex gap-2 ${borderSubtle}`}
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask about your BUBT department, skills, or roadmap..."
                      className={`flex-1 px-4 py-2.5 rounded-xl border text-sm outline-none ${inputStyle}`}
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-xs flex items-center gap-1.5"
                    >
                      <Send className="w-4 h-4" />
                      Send
                    </button>
                  </form>
                </div>
              </div>
            </motion.section>
          )}

          {/* ====================================================================
              VIEW 7: JOB & INTERNSHIP EXPLORER
             ==================================================================== */}
          {activeView === 'jobs' && (
            <motion.section
              key="view-jobs"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                    Opportunities Board
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Sample Jobs & Internships
                  </h2>
                </div>

                <div className="relative w-full md:w-72">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${textMuted}`} />
                  <input
                    type="text"
                    value={jobSearch}
                    onChange={(e) => setJobSearch(e.target.value)}
                    placeholder="Search roles or skills..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs outline-none ${inputStyle}`}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {['All', 'Fresher Jobs', 'Internship', 'Remote Jobs', 'Full-Time Jobs'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setJobCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                      jobCategory === cat
                        ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent'
                        : darkMode
                        ? 'bg-slate-900 border-slate-800 text-slate-300'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => {
                  const isSaved = savedJobIds.includes(job.id);
                  return (
                    <div key={job.id} className={`rounded-2xl border p-6 flex flex-col justify-between ${cardSurface}`}>
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/15 text-cyan-400">
                            {job.category}
                          </span>
                          <button
                            onClick={() => {
                              setSavedJobIds((prev) =>
                                isSaved ? prev.filter((id) => id !== job.id) : [...prev, job.id]
                              );
                              triggerToast(isSaved ? 'Removed from saved jobs' : 'Job bookmarked!');
                            }}
                            className={`p-2 rounded-xl border ${
                              isSaved
                                ? 'bg-amber-500/15 border-amber-400/40 text-amber-400'
                                : 'border-slate-800 text-slate-400'
                            }`}
                          >
                            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>

                        <h3 className="text-lg font-extrabold mb-1">{job.title}</h3>
                        <div className={`text-xs font-semibold mb-3 ${textMuted}`}>{job.company}</div>

                        <div className="space-y-1.5 text-xs mb-4">
                          <div className="flex justify-between">
                            <span className={textMuted}>Salary:</span>
                            <span className="font-bold text-emerald-400">{job.salary}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={textMuted}>Location:</span>
                            <span>{job.location}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={textMuted}>Deadline:</span>
                            <span className="text-amber-400 font-semibold">{job.deadline}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {job.skills.map((s) => (
                            <span
                              key={s}
                              className={`px-2.5 py-0.5 rounded-md text-[11px] ${
                                darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => setApplyModalJob(job)}
                        className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                      >
                        Quick Apply (Demo)
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* ====================================================================
              VIEW 8: STUDENT DASHBOARD & PORTFOLIO BUILDER
             ==================================================================== */}
          {activeView === 'dashboard' && (
            <motion.section
              key="view-dashboard"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    BUBT Student Command Center
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    My Dashboard & Portfolio
                  </h2>
                </div>

                <button
                  onClick={() => setCvPreviewOpen(true)}
                  className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold flex items-center gap-2 shadow-lg"
                >
                  <FileText className="w-4 h-4" />
                  Preview Generated CV
                </button>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                  <div className={`text-xs font-semibold ${textMuted}`}>Career Readiness</div>
                  <div className="text-3xl font-extrabold text-cyan-400 mt-1">{readinessScore}%</div>
                </div>
                <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                  <div className={`text-xs font-semibold ${textMuted}`}>Roadmap Completion</div>
                  <div className="text-3xl font-extrabold text-violet-400 mt-1">
                    {roadmapProgress.percent}%
                  </div>
                </div>
                <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                  <div className={`text-xs font-semibold ${textMuted}`}>Portfolio Projects</div>
                  <div className="text-3xl font-extrabold text-emerald-400 mt-1">
                    {studentProfile.projects.length}
                  </div>
                </div>
                <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                  <div className={`text-xs font-semibold ${textMuted}`}>Saved Jobs</div>
                  <div className="text-3xl font-extrabold text-blue-400 mt-1">{savedJobIds.length}</div>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                {/* Left Profile & Projects */}
                <div className={`lg:col-span-7 p-6 rounded-3xl border space-y-5 ${cardSurface}`}>
                  <h3 className="text-lg font-extrabold">BUBT Student Profile (Auto-Saved)</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[11px] font-bold uppercase mb-1 ${textMuted}`}>
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={studentProfile.name}
                        onChange={(e) => setStudentProfile({ ...studentProfile, name: e.target.value })}
                        className={`w-full px-3.5 py-2 rounded-xl border text-sm outline-none ${inputStyle}`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[11px] font-bold uppercase mb-1 ${textMuted}`}>
                        BUBT Student ID
                      </label>
                      <input
                        type="text"
                        value={studentProfile.studentId}
                        onChange={(e) =>
                          setStudentProfile({ ...studentProfile, studentId: e.target.value })
                        }
                        className={`w-full px-3.5 py-2 rounded-xl border text-sm outline-none ${inputStyle}`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[11px] font-bold uppercase mb-1 ${textMuted}`}>
                        Department
                      </label>
                      <input
                        type="text"
                        value={studentProfile.department}
                        onChange={(e) =>
                          setStudentProfile({ ...studentProfile, department: e.target.value })
                        }
                        className={`w-full px-3.5 py-2 rounded-xl border text-sm outline-none ${inputStyle}`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[11px] font-bold uppercase mb-1 ${textMuted}`}>
                        Target Career
                      </label>
                      <input
                        type="text"
                        value={studentProfile.targetRole}
                        onChange={(e) =>
                          setStudentProfile({ ...studentProfile, targetRole: e.target.value })
                        }
                        className={`w-full px-3.5 py-2 rounded-xl border text-sm outline-none ${inputStyle}`}
                      />
                    </div>
                  </div>

                  {/* Add Project */}
                  <div className={`pt-4 border-t ${borderSubtle}`}>
                    <div className="font-bold text-sm mb-3">Portfolio Projects</div>
                    <div className="space-y-2 mb-3">
                      {studentProfile.projects.map((p) => (
                        <div
                          key={p.id}
                          className={`p-3 rounded-xl border flex items-center justify-between ${
                            darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div>
                            <div className="font-bold text-xs">{p.title}</div>
                            <div className="text-[11px] text-cyan-400">{p.tech}</div>
                          </div>
                          <button
                            onClick={() =>
                              setStudentProfile({
                                ...studentProfile,
                                projects: studentProfile.projects.filter((item) => item.id !== p.id)
                              })
                            }
                            className="text-slate-400 hover:text-rose-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={newProjectTitle}
                        onChange={(e) => setNewProjectTitle(e.target.value)}
                        placeholder="Project title..."
                        className={`flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${inputStyle}`}
                      />
                      <input
                        type="text"
                        value={newProjectTech}
                        onChange={(e) => setNewProjectTech(e.target.value)}
                        placeholder="Tech stack..."
                        className={`sm:w-44 px-3 py-2 rounded-xl border text-xs outline-none ${inputStyle}`}
                      />
                      <button
                        onClick={() => {
                          if (!newProjectTitle.trim()) return;
                          setStudentProfile({
                            ...studentProfile,
                            projects: [
                              ...studentProfile.projects,
                              {
                                id: `p-${Date.now()}`,
                                title: newProjectTitle.trim(),
                                tech: newProjectTech.trim() || 'Capstone'
                              }
                            ]
                          });
                          setNewProjectTitle('');
                          setNewProjectTech('');
                          triggerToast('Project added!');
                        }}
                        className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Saved Jobs & Quick Resume Roadmap */}
                <div className="lg:col-span-5 space-y-6">
                  <div className={`p-6 rounded-3xl border ${cardSurface}`}>
                    <h3 className="font-bold text-base mb-2">Active Roadmap Progress</h3>
                    <div className="text-xs font-semibold text-cyan-400 mb-3">
                      {currentRoadmap.title} • {roadmapProgress.completed}/{roadmapProgress.total}{' '}
                      Skills Completed
                    </div>
                    <button
                      onClick={() => navigateToView('roadmap')}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold"
                    >
                      Continue Interactive Roadmap →
                    </button>
                  </div>

                  <div className={`p-6 rounded-3xl border ${cardSurface}`}>
                    <h3 className="font-bold text-base mb-3">Saved Jobs ({savedJobIds.length})</h3>
                    <div className="space-y-2">
                      {SAMPLE_JOBS.filter((j) => savedJobIds.includes(j.id)).map((job) => (
                        <div
                          key={job.id}
                          className={`p-3 rounded-xl border flex items-center justify-between ${
                            darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div>
                            <div className="font-bold text-xs">{job.title}</div>
                            <div className={`text-[11px] ${textMuted}`}>{job.salary}</div>
                          </div>
                          <button
                            onClick={() => setApplyModalJob(job)}
                            className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-400 text-[11px] font-bold"
                          >
                            Apply
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* ========================================================================
          MODALS (CAREER DETAIL, DEPARTMENT EDITOR, QUICK APPLY, CV PREVIEW)
         ======================================================================== */}
      <AnimatePresence>
        {selectedCareerModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`w-full max-w-xl rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-cyan-400">{selectedCareerModal.departmentTag}</span>
                  <h3 className="text-2xl font-extrabold mt-1">{selectedCareerModal.title}</h3>
                </div>
                <button onClick={() => setSelectedCareerModal(null)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className={`text-xs leading-relaxed ${textMuted}`}>{selectedCareerModal.description}</p>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className={`p-3 rounded-xl border ${borderSubtle}`}>
                  <div className="font-bold text-emerald-400">Bangladesh Salary Est.</div>
                  <div className="font-extrabold mt-0.5">{selectedCareerModal.salaryBDT}</div>
                </div>
                <div className={`p-3 rounded-xl border ${borderSubtle}`}>
                  <div className="font-bold text-cyan-400">Remote Salary Est.</div>
                  <div className="font-extrabold mt-0.5">{selectedCareerModal.salaryRemoteUSD}</div>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setSelectedCareerModal(null)}
                  className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-semibold"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setActiveRoadmapKey(selectedCareerModal.roadmapKey);
                    setSelectedCareerModal(null);
                    navigateToView('roadmap');
                  }}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold"
                >
                  Open Interactive Roadmap →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deptEditorOpen && editingDept && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.form
              onSubmit={saveDepartment}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold">
                  {editingDept.isNew ? 'Add BUBT Department' : `Edit ${editingDept.code}`}
                </h3>
                <button type="button" onClick={() => setDeptEditorOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  required
                  type="text"
                  value={editingDept.code}
                  onChange={(e) => setEditingDept({ ...editingDept, code: e.target.value })}
                  placeholder="Code (CSE)"
                  className={`px-3 py-2 rounded-xl border text-xs ${inputStyle}`}
                />
                <input
                  required
                  type="text"
                  value={editingDept.name}
                  onChange={(e) => setEditingDept({ ...editingDept, name: e.target.value })}
                  placeholder="Department Full Name"
                  className={`col-span-2 px-3 py-2 rounded-xl border text-xs ${inputStyle}`}
                />
              </div>
              <textarea
                rows={2}
                value={editingDept.description}
                onChange={(e) => setEditingDept({ ...editingDept, description: e.target.value })}
                placeholder="Description"
                className={`w-full px-3 py-2 rounded-xl border text-xs ${inputStyle}`}
              />
              <input
                type="text"
                value={editingDept.opportunitiesText}
                onChange={(e) => setEditingDept({ ...editingDept, opportunitiesText: e.target.value })}
                placeholder="Career roles (comma-separated)"
                className={`w-full px-3 py-2 rounded-xl border text-xs ${inputStyle}`}
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDeptEditorOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-700 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold"
                >
                  Save
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {applyModalJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.form
              onSubmit={(e) => {
                e.preventDefault();
                setApplyModalJob(null);
                triggerToast(`Demo application sent for ${applyModalJob.title}!`);
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold">Quick Apply (Demo)</h3>
                <button type="button" onClick={() => setApplyModalJob(null)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="text-xs font-bold text-cyan-400">
                {applyModalJob.title} — {applyModalJob.company}
              </div>
              <input
                required
                type="text"
                defaultValue={studentProfile.name}
                className={`w-full px-3 py-2 rounded-xl border text-xs ${inputStyle}`}
              />
              <input
                required
                type="text"
                defaultValue={studentProfile.github}
                className={`w-full px-3 py-2 rounded-xl border text-xs ${inputStyle}`}
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setApplyModalJob(null)}
                  className="px-4 py-2 rounded-xl border border-slate-700 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold"
                >
                  Submit Application
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cvPreviewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl rounded-3xl bg-white text-slate-900 p-7 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between border-b pb-3">
                <div>
                  <h3 className="text-xl font-extrabold">{studentProfile.name}</h3>
                  <p className="text-xs text-violet-600 font-bold">
                    {studentProfile.targetRole} • {studentProfile.department}
                  </p>
                </div>
                <button onClick={() => setCvPreviewOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-slate-600">{studentProfile.bio}</p>
              <div>
                <div className="text-xs font-extrabold uppercase mb-1">Completed Roadmap Skills</div>
                <div className="flex flex-wrap gap-1.5">
                  {roadmapProgress.allNodes
                    .filter((n) => nodeStatusMap[n.id] === 'completed')
                    .map((n) => (
                      <span
                        key={n.id}
                        className="px-2 py-0.5 rounded bg-violet-50 text-violet-700 text-[11px] font-bold"
                      >
                        {n.name}
                      </span>
                    ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                >
                  Print / Save PDF
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}