import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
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
  GraduationCap,
  Briefcase,
  BookOpen,
  HelpCircle,
  CheckCircle2,
  Circle,
  Code2,
  Building2,
  Bot,
  BarChart3,
  Award,
  Search,
  Sun,
  Moon,
  Bell,
  User,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Clock,
  Bookmark,
  BookmarkCheck,
  Target,
  Cpu,
  Zap,
  Scissors,
  TrendingUp,
  Scale,
  Calculator,
  FileText,
  Layers,
  Send,
  Play,
  RotateCcw,
  Plus,
  Edit3,
  Trash2,
  Info,
  Check,
  AlertCircle,
  Terminal,
  Lightbulb,
  Flame,
  ShieldCheck,
  PieChart
} from 'lucide-react';

// ============================================================================
// 1. VERIFIED BUBT DEPARTMENTS & 82 JOB ROLES DATASET
// ============================================================================

const INITIAL_DEPARTMENTS = [
  {
    id: 'cse',
    code: 'CSE',
    name: 'Computer Science & Engineering (CSE)',
    faculty: 'Engineering & Applied Sciences',
    iconName: 'Cpu',
    accent: 'from-violet-600 to-cyan-500',
    description:
      'Software engineering, full-stack web architecture, artificial intelligence, data science, cybersecurity, cloud infrastructure, and networking.',
    popularRoles: ['Software Engineer', 'Full Stack Developer', 'Data Analyst', 'AI Engineer', 'Cybersecurity Analyst'],
    roles: [
      { title: 'Software Engineer', difficulty: 'Intermediate', category: 'Software & Web', tools: ['Git', 'Java/Python/C++', 'Docker', 'SQL', 'REST APIs'], salaryBDT: '৳55,000 – ৳1,70,000 / mo', salaryRemote: '$2,800 – $7,000 / mo' },
      { title: 'Frontend Developer', difficulty: 'Beginner', category: 'Software & Web', tools: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'Vite', 'Figma'], salaryBDT: '৳45,000 – ৳1,40,000 / mo', salaryRemote: '$2,400 – $6,000 / mo' },
      { title: 'Backend Developer', difficulty: 'Intermediate', category: 'Software & Web', tools: ['Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Express/NestJS'], salaryBDT: '৳55,000 – ৳1,65,000 / mo', salaryRemote: '$2,800 – $6,800 / mo' },
      { title: 'Full Stack Developer', difficulty: 'Intermediate', category: 'Software & Web', tools: ['React', 'Node.js', 'PostgreSQL', 'Prisma', 'AWS'], salaryBDT: '৳60,000 – ৳1,85,000 / mo', salaryRemote: '$3,000 – $7,500 / mo' },
      { title: 'Data Analyst', difficulty: 'Beginner', category: 'Data & AI', tools: ['SQL', 'Excel', 'Python (Pandas)', 'Power BI', 'Tableau'], salaryBDT: '৳45,000 – ৳1,25,000 / mo', salaryRemote: '$2,200 – $5,500 / mo' },
      { title: 'Data Scientist', difficulty: 'Advanced', category: 'Data & AI', tools: ['Python', 'Scikit-Learn', 'SQL', 'Statistics', 'Jupyter'], salaryBDT: '৳70,000 – ৳2,10,000 / mo', salaryRemote: '$3,800 – $8,800 / mo' },
      { title: 'AI Engineer', difficulty: 'Advanced', category: 'Data & AI', tools: ['Python', 'PyTorch', 'LLMs & RAG', 'FastAPI', 'Vector DBs'], salaryBDT: '৳75,000 – ৳2,40,000 / mo', salaryRemote: '$4,200 – $9,800 / mo' },
      { title: 'Machine Learning Engineer', difficulty: 'Advanced', category: 'Data & AI', tools: ['PyTorch', 'XGBoost', 'Docker', 'MLflow', 'AWS SageMaker'], salaryBDT: '৳75,000 – ৳2,30,000 / mo', salaryRemote: '$4,000 – $9,500 / mo' },
      { title: 'Cybersecurity Analyst', difficulty: 'Intermediate', category: 'Security & Cloud', tools: ['Wireshark', 'Nmap', 'Burp Suite', 'SIEM', 'Linux'], salaryBDT: '৳55,000 – ৳1,75,000 / mo', salaryRemote: '$3,000 – $7,200 / mo' },
      { title: 'DevOps Engineer', difficulty: 'Advanced', category: 'Security & Cloud', tools: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'Linux'], salaryBDT: '৳70,000 – ৳2,10,000 / mo', salaryRemote: '$3,800 – $8,500 / mo' },
      { title: 'Cloud Engineer', difficulty: 'Advanced', category: 'Security & Cloud', tools: ['AWS', 'Azure', 'IAM', 'Terraform', 'Serverless'], salaryBDT: '৳68,000 – ৳2,00,000 / mo', salaryRemote: '$3,600 – $8,200 / mo' },
      { title: 'QA Engineer', difficulty: 'Beginner', category: 'Software & Web', tools: ['Selenium', 'Playwright', 'Postman', 'JIRA', 'Jest'], salaryBDT: '৳40,000 – ৳1,15,000 / mo', salaryRemote: '$2,000 – $4,800 / mo' },
      { title: 'Database Administrator', difficulty: 'Intermediate', category: 'Data & AI', tools: ['PostgreSQL', 'MySQL', 'Oracle DB', 'Query Tuning', 'Backup/HA'], salaryBDT: '৳55,000 – ৳1,60,000 / mo', salaryRemote: '$2,800 – $6,500 / mo' },
      { title: 'Mobile App Developer', difficulty: 'Intermediate', category: 'Software & Web', tools: ['React Native', 'Flutter', 'Firebase', 'REST APIs', 'Git'], salaryBDT: '৳50,000 – ৳1,55,000 / mo', salaryRemote: '$2,600 – $6,400 / mo' },
      { title: 'Network Engineer', difficulty: 'Intermediate', category: 'Security & Cloud', tools: ['Cisco IOS', 'BGP/OSPF', 'VLANs', 'Firewalls', 'Wireshark'], salaryBDT: '৳45,000 – ৳1,40,000 / mo', salaryRemote: '$2,400 – $5,600 / mo' }
    ]
  },
  {
    id: 'eee',
    code: 'EEE',
    name: 'Electrical & Electronic Engineering (EEE)',
    faculty: 'Engineering & Applied Sciences',
    iconName: 'Zap',
    accent: 'from-blue-600 to-cyan-400',
    description:
      'Power systems, high-voltage substations, embedded IoT microcontrollers, industrial PLC automation, telecommunications, and renewable solar grids.',
    popularRoles: ['Electrical Engineer', 'Embedded Systems Engineer', 'Power Systems Engineer', 'Automation Engineer'],
    roles: [
      { title: 'Electrical Engineer', difficulty: 'Beginner', category: 'Core Electrical', tools: ['AutoCAD Electrical', 'ETAP', 'MATLAB', 'Multimeter/Scope', 'BNBC'], salaryBDT: '৳42,000 – ৳1,35,000 / mo', salaryRemote: '$2,200 – $5,200 / mo' },
      { title: 'Electronics Engineer', difficulty: 'Intermediate', category: 'Electronics & IoT', tools: ['Altium/KiCad', 'LTSpice', 'Oscilloscope', 'SMD Soldering', 'Datasheets'], salaryBDT: '৳45,000 – ৳1,40,000 / mo', salaryRemote: '$2,400 – $5,500 / mo' },
      { title: 'Power Systems Engineer', difficulty: 'Advanced', category: 'Core Electrical', tools: ['ETAP', 'PSS/E', 'MATLAB/Simulink', 'SCADA', 'Protection Relays'], salaryBDT: '৳50,000 – ৳1,60,000 / mo', salaryRemote: '$2,800 – $6,400 / mo' },
      { title: 'Embedded Systems Engineer', difficulty: 'Intermediate', category: 'Electronics & IoT', tools: ['Embedded C/C++', 'STM32/ESP32', 'FreeRTOS', 'UART/SPI/I2C', 'KiCad'], salaryBDT: '৳48,000 – ৳1,50,000 / mo', salaryRemote: '$2,800 – $6,500 / mo' },
      { title: 'Automation Engineer', difficulty: 'Intermediate', category: 'Industrial Control', tools: ['Siemens TIA Portal', 'PLC Ladder Logic', 'SCADA/HMI', 'VFDs', 'Modbus'], salaryBDT: '৳48,000 – ৳1,45,000 / mo', salaryRemote: '$2,600 – $6,000 / mo' },
      { title: 'Renewable Energy Engineer', difficulty: 'Intermediate', category: 'Core Electrical', tools: ['PVsyst', 'AutoCAD', 'Solar Inverters', 'Battery BESS', 'Grid Tie'], salaryBDT: '৳45,000 – ৳1,40,000 / mo', salaryRemote: '$2,500 – $5,800 / mo' },
      { title: 'Telecom Engineer', difficulty: 'Intermediate', category: 'Communications', tools: ['4G/5G RF Planning', 'Fiber Optics', 'Atoll', 'IP Networking', 'BTS Ops'], salaryBDT: '৳45,000 – ৳1,45,000 / mo', salaryRemote: '$2,400 – $5,600 / mo' },
      { title: 'Control Systems Engineer', difficulty: 'Advanced', category: 'Industrial Control', tools: ['MATLAB/Simulink', 'PID Tuning', 'LabVIEW', 'PLC', 'State-Space'], salaryBDT: '৳52,000 – ৳1,55,000 / mo', salaryRemote: '$2,800 – $6,400 / mo' },
      { title: 'Instrumentation Engineer', difficulty: 'Intermediate', category: 'Industrial Control', tools: ['P&ID Diagrams', 'HART Protocol', 'Calibration', 'DCS', 'Sensors'], salaryBDT: '৳44,000 – ৳1,35,000 / mo', salaryRemote: '$2,300 – $5,400 / mo' },
      { title: 'Electrical Maintenance Engineer', difficulty: 'Beginner', category: 'Core Electrical', tools: ['Preventive Maintenance', 'Switchgear', 'Transformers', 'Generators', 'Safety LOTO'], salaryBDT: '৳38,000 – ৳1,15,000 / mo', salaryRemote: '$2,000 – $4,600 / mo' }
    ]
  },
  {
    id: 'ce',
    code: 'CE',
    name: 'Civil Engineering',
    faculty: 'Engineering & Applied Sciences',
    iconName: 'Building2',
    accent: 'from-cyan-500 to-emerald-500',
    description:
      'Structural seismic design, 3D Revit BIM modeling, construction project management, geotechnical foundations, transportation, and environmental infrastructure.',
    popularRoles: ['Civil Engineer', 'Structural Engineer', 'BIM Engineer', 'Site Engineer', 'Project Engineer'],
    roles: [
      { title: 'Civil Engineer', difficulty: 'Beginner', category: 'Infrastructure', tools: ['AutoCAD', 'MS Excel', 'BNBC 2020', 'Surveying', 'MS Project'], salaryBDT: '৳38,000 – ৳1,20,000 / mo', salaryRemote: '$2,100 – $4,800 / mo' },
      { title: 'Structural Engineer', difficulty: 'Advanced', category: 'Structural & BIM', tools: ['ETABS', 'CSI SAFE', 'STAAD.Pro', 'AutoCAD', 'BNBC 2020'], salaryBDT: '৳48,000 – ৳1,55,000 / mo', salaryRemote: '$2,600 – $6,200 / mo' },
      { title: 'Site Engineer', difficulty: 'Beginner', category: 'Construction', tools: ['Bar Bending Schedule', 'Total Station', 'Concrete Mix QA', 'AutoCAD', 'Site Logs'], salaryBDT: '৳35,000 – ৳1,05,000 / mo', salaryRemote: '$1,900 – $4,200 / mo' },
      { title: 'Construction Engineer', difficulty: 'Intermediate', category: 'Construction', tools: ['Primavera P6', 'MS Project', 'BOQ Estimation', 'AutoCAD', 'Safety QA'], salaryBDT: '৳42,000 – ৳1,30,000 / mo', salaryRemote: '$2,200 – $5,000 / mo' },
      { title: 'Transportation Engineer', difficulty: 'Intermediate', category: 'Infrastructure', tools: ['Civil 3D', 'VISSIM', 'Pavement Design', 'GIS', 'Traffic Modeling'], salaryBDT: '৳45,000 – ৳1,35,000 / mo', salaryRemote: '$2,400 – $5,400 / mo' },
      { title: 'Geotechnical Engineer', difficulty: 'Advanced', category: 'Infrastructure', tools: ['PLAXIS 2D/3D', 'GeoStudio', 'SPT Borehole Logs', 'Pile Design', 'Excel'], salaryBDT: '৳46,000 – ৳1,45,000 / mo', salaryRemote: '$2,500 – $5,800 / mo' },
      { title: 'Environmental Engineer', difficulty: 'Intermediate', category: 'Infrastructure', tools: ['EPANET', 'AutoCAD', 'ETP/WTP Design', 'EIA Reports', 'GIS'], salaryBDT: '৳42,000 – ৳1,28,000 / mo', salaryRemote: '$2,300 – $5,200 / mo' },
      { title: 'Quantity Surveyor', difficulty: 'Beginner', category: 'Construction', tools: ['PlanSwift', 'Bluebeam', 'MS Excel BOQ', 'Rate Analysis', 'FIDIC Contracts'], salaryBDT: '৳40,000 – ৳1,25,000 / mo', salaryRemote: '$2,300 – $5,400 / mo' },
      { title: 'BIM Engineer', difficulty: 'Intermediate', category: 'Structural & BIM', tools: ['Autodesk Revit', 'Navisworks', 'BIM 360', 'Dynamo', 'AutoCAD'], salaryBDT: '৳45,000 – ৳1,45,000 / mo', salaryRemote: '$2,600 – $6,000 / mo' },
      { title: 'Project Engineer', difficulty: 'Intermediate', category: 'Construction', tools: ['Primavera P6', 'MS Project', 'Cost Control', 'Vendor Management', 'Excel'], salaryBDT: '৳48,000 – ৳1,50,000 / mo', salaryRemote: '$2,500 – $5,800 / mo' }
    ]
  },
  {
    id: 'te',
    code: 'TE',
    name: 'Textile Engineering',
    faculty: 'Engineering & Applied Sciences',
    iconName: 'Scissors',
    accent: 'from-fuchsia-600 to-purple-500',
    description:
      'Apparel production engineering, wet dyeing & finishing, fabric technology, lean industrial engineering (IE), buyer merchandising, and green factory compliance.',
    popularRoles: ['Textile Engineer', 'Merchandiser', 'Industrial Engineer', 'Quality Control Officer'],
    roles: [
      { title: 'Textile Engineer', difficulty: 'Beginner', category: 'Manufacturing', tools: ['Fabric Testing', 'GSM/Yarn Specs', 'ERP Systems', 'MS Excel', 'Lean Basics'], salaryBDT: '৳36,000 – ৳1,15,000 / mo', salaryRemote: '$2,000 – $4,500 / mo' },
      { title: 'Production Officer', difficulty: 'Beginner', category: 'Manufacturing', tools: ['Line Balancing', 'SMV Tracking', 'ERP Production', 'Excel', 'KPI Dashboards'], salaryBDT: '৳35,000 – ৳1,05,000 / mo', salaryRemote: '$1,900 – $4,200 / mo' },
      { title: 'Quality Control Officer', difficulty: 'Beginner', category: 'Quality & Compliance', tools: ['AQL 2.5 Inspection', '4-Point System', 'Color Spectrophotometer', 'Lab Testing', 'Excel'], salaryBDT: '৳34,000 – ৳1,00,000 / mo', salaryRemote: '$1,900 – $4,200 / mo' },
      { title: 'Merchandiser', difficulty: 'Intermediate', category: 'Supply Chain & Buying', tools: ['Garment Costing', 'Tech Pack Analysis', 'TNA Calendar', 'Buyer Negotiation', 'ERP'], salaryBDT: '৳42,000 – ৳1,45,000 / mo', salaryRemote: '$2,200 – $5,200 / mo' },
      { title: 'Fabric Technologist', difficulty: 'Intermediate', category: 'Manufacturing', tools: ['Knit/Woven Structures', 'GSM & Shrinkage', 'Fiber Blends', 'CAD Fabric', 'Testing'], salaryBDT: '৳40,000 – ৳1,25,000 / mo', salaryRemote: '$2,100 – $4,800 / mo' },
      { title: 'Industrial Engineer', difficulty: 'Intermediate', category: 'Manufacturing', tools: ['GSD / SMV', 'Lean Six Sigma', 'Time & Motion Study', 'Capacity Planning', 'Power BI'], salaryBDT: '৳42,000 – ৳1,35,000 / mo', salaryRemote: '$2,200 – $5,000 / mo' },
      { title: 'Compliance Officer', difficulty: 'Intermediate', category: 'Quality & Compliance', tools: ['BSCI / WRAP / SEDEX', 'ZDHC Chemical Safety', 'ESG Audits', 'Labor Law', 'Excel'], salaryBDT: '৳40,000 – ৳1,25,000 / mo', salaryRemote: '$2,100 – $4,800 / mo' },
      { title: 'Dyeing Engineer', difficulty: 'Intermediate', category: 'Manufacturing', tools: ['Reactive/Disperse Dyes', 'Recipe Formulation', 'Spectrophotometer', 'ETP Control', 'Lab Dip'], salaryBDT: '৳38,000 – ৳1,20,000 / mo', salaryRemote: '$2,000 – $4,500 / mo' },
      { title: 'Garments Technologist', difficulty: 'Intermediate', category: 'Quality & Compliance', tools: ['Pattern Grading', 'Gerber/Lectra CAD', 'Fit Evaluation', 'Seam Engineering', 'Tech Packs'], salaryBDT: '৳40,000 – ৳1,30,000 / mo', salaryRemote: '$2,100 – $4,800 / mo' },
      { title: 'Supply Chain Executive', difficulty: 'Intermediate', category: 'Supply Chain & Buying', tools: ['SAP / ERP', 'LC & Commercial Docs', 'Vendor Sourcing', 'Inventory Forecasting', 'Excel'], salaryBDT: '৳40,000 – ৳1,25,000 / mo', salaryRemote: '$2,100 – $4,800 / mo' }
    ]
  },
  {
    id: 'bba',
    code: 'BBA',
    name: 'Business Administration',
    faculty: 'Business & Social Sciences',
    iconName: 'Briefcase',
    accent: 'from-indigo-600 to-blue-500',
    description:
      'Interdisciplinary corporate leadership, business analysis, management trainee programs, operations strategy, HR talent management, and commercial growth.',
    popularRoles: ['Business Analyst', 'Management Trainee', 'Operations Executive', 'HR Executive'],
    roles: [
      { title: 'Business Analyst', difficulty: 'Intermediate', category: 'Strategy & Analytics', tools: ['SQL', 'Excel & Pivot', 'Power BI', 'Agile/JIRA', 'Process Mapping'], salaryBDT: '৳48,000 – ৳1,45,000 / mo', salaryRemote: '$2,500 – $6,000 / mo' },
      { title: 'Management Trainee', difficulty: 'Intermediate', category: 'Leadership', tools: ['Excel Modeling', 'PowerPoint Decks', 'Cross-Functional KPIs', 'ERP', 'Case Analysis'], salaryBDT: '৳50,000 – ৳1,30,000 / mo', salaryRemote: '$2,200 – $5,000 / mo' },
      { title: 'Operations Executive', difficulty: 'Beginner', category: 'Operations', tools: ['SOP Design', 'Excel Dashboards', 'ERP / CRM', 'Logistics Tracking', 'Lean Ops'], salaryBDT: '৳38,000 – ৳1,15,000 / mo', salaryRemote: '$2,000 – $4,500 / mo' },
      { title: 'Business Development Executive', difficulty: 'Beginner', category: 'Commercial', tools: ['HubSpot/Salesforce CRM', 'B2B Pitch Decks', 'LinkedIn Sales Nav', 'Excel', 'Negotiation'], salaryBDT: '৳38,000 – ৳1,25,000 / mo', salaryRemote: '$2,200 – $5,500 / mo' },
      { title: 'HR Executive', difficulty: 'Beginner', category: 'People & Culture', tools: ['HRIS Software', 'LinkedIn Recruiter', 'Bangladesh Labor Act', 'KPI Appraisals', 'Excel'], salaryBDT: '৳36,000 – ৳1,10,000 / mo', salaryRemote: '$2,000 – $4,500 / mo' },
      { title: 'Sales Executive', difficulty: 'Beginner', category: 'Commercial', tools: ['CRM Pipeline', 'Territory Forecasting', 'Key Account Mgmt', 'Excel', 'Presentation'], salaryBDT: '৳35,000 – ৳1,15,000 / mo', salaryRemote: '$2,000 – $4,800 / mo' }
    ]
  },
  {
    id: 'accounting',
    code: 'Accounting',
    name: 'Accounting',
    faculty: 'Business & Social Sciences',
    iconName: 'Calculator',
    accent: 'from-emerald-600 to-teal-500',
    description:
      'IFRS/IAS financial reporting, statutory external & internal auditing, Bangladesh Income Tax & VAT compliance, and ERP ledger governance.',
    popularRoles: ['Accountant', 'Auditor', 'Tax Consultant'],
    roles: [
      { title: 'Accountant', difficulty: 'Beginner', category: 'Finance & Audit', tools: ['Tally / QuickBooks', 'SAP FI', 'MS Excel', 'IFRS / IAS', 'Bank Reconciliation'], salaryBDT: '৳38,000 – ৳1,20,000 / mo', salaryRemote: '$2,100 – $4,800 / mo' },
      { title: 'Auditor', difficulty: 'Intermediate', category: 'Finance & Audit', tools: ['ISA Audit Standards', 'Excel Sampling', 'Internal Controls', 'Risk Matrix', 'ERP Audit'], salaryBDT: '৳42,000 – ৳1,40,000 / mo', salaryRemote: '$2,300 – $5,400 / mo' },
      { title: 'Tax Consultant', difficulty: 'Intermediate', category: 'Finance & Audit', tools: ['Income Tax Act 2023', 'VAT & SD Act', 'NBR e-Return', 'Excel Tax Models', 'Transfer Pricing'], salaryBDT: '৳44,000 – ৳1,45,000 / mo', salaryRemote: '$2,300 – $5,200 / mo' }
    ]
  },
  {
    id: 'finance',
    code: 'Finance',
    name: 'Finance',
    faculty: 'Business & Social Sciences',
    iconName: 'TrendingUp',
    accent: 'from-sky-600 to-indigo-500',
    description:
      'Corporate finance, 3-statement valuation modeling, commercial & investment banking, credit risk underwriting, and capital markets.',
    popularRoles: ['Financial Analyst', 'Banking Officer', 'Investment Analyst'],
    roles: [
      { title: 'Financial Analyst', difficulty: 'Intermediate', category: 'Corporate Finance', tools: ['3-Statement Excel', 'DCF Valuation', 'Power BI', 'SQL', 'FP&A Budgeting'], salaryBDT: '৳48,000 – ৳1,55,000 / mo', salaryRemote: '$2,600 – $6,200 / mo' },
      { title: 'Banking Officer', difficulty: 'Beginner', category: 'Banking & Risk', tools: ['Core Banking CBS', 'Credit Appraisal', 'LC & Trade Finance', 'KYC/AML', 'Excel'], salaryBDT: '৳42,000 – ৳1,35,000 / mo', salaryRemote: '$2,100 – $4,800 / mo' },
      { title: 'Investment Analyst', difficulty: 'Advanced', category: 'Capital Markets', tools: ['DCF & Comps', 'DSE Equity Research', 'Bloomberg/Refinitiv', 'Python/Excel', 'Portfolio Risk'], salaryBDT: '৳55,000 – ৳1,75,000 / mo', salaryRemote: '$3,000 – $7,000 / mo' }
    ]
  },
  {
    id: 'marketing',
    code: 'Marketing',
    name: 'Marketing',
    faculty: 'Business & Social Sciences',
    iconName: 'Sparkles',
    accent: 'from-pink-600 to-rose-500',
    description:
      'Performance digital marketing, brand positioning, Meta & Google Ads attribution, GA4 growth funnels, and consumer market research.',
    popularRoles: ['Marketing Executive', 'Digital Marketing Specialist', 'Brand Strategist'],
    roles: [
      { title: 'Marketing Executive', difficulty: 'Beginner', category: 'Brand & Growth', tools: ['Campaign Planning', 'Market Research', 'Excel', 'Canva/Meta Suite', 'CRM'], salaryBDT: '৳36,000 – ৳1,15,000 / mo', salaryRemote: '$2,000 – $4,600 / mo' },
      { title: 'Digital Marketing Specialist', difficulty: 'Intermediate', category: 'Digital Growth', tools: ['Google Ads', 'Meta Ads Manager', 'GA4 Analytics', 'SEO/Ahrefs', 'Email Funnels'], salaryBDT: '৳40,000 – ৳1,30,000 / mo', salaryRemote: '$2,200 – $5,500 / mo' },
      { title: 'Brand Strategist', difficulty: 'Intermediate', category: 'Brand & Growth', tools: ['Brand Architecture', 'Consumer Insights', 'Go-To-Market', 'Social Listening', 'Deck Design'], salaryBDT: '৳45,000 – ৳1,40,000 / mo', salaryRemote: '$2,400 – $5,600 / mo' }
    ]
  },
  {
    id: 'management',
    code: 'Management',
    name: 'Management',
    faculty: 'Business & Social Sciences',
    iconName: 'Layers',
    accent: 'from-violet-600 to-indigo-500',
    description:
      'End-to-end supply chain optimization, inventory demand planning, agile project coordination, and enterprise resource planning.',
    popularRoles: ['Supply Chain Analyst', 'Project Coordinator'],
    roles: [
      { title: 'Supply Chain Analyst', difficulty: 'Intermediate', category: 'Operations & Logistics', tools: ['SAP SCM', 'Excel Forecasting', 'SQL', 'Power BI', 'Inventory EOQ'], salaryBDT: '৳44,000 – ৳1,35,000 / mo', salaryRemote: '$2,300 – $5,400 / mo' },
      { title: 'Project Coordinator', difficulty: 'Beginner', category: 'Project Management', tools: ['JIRA / Trello', 'MS Project', 'Notion', 'Agile Scrum', 'Stakeholder Logs'], salaryBDT: '৳40,000 – ৳1,20,000 / mo', salaryRemote: '$2,200 – $5,000 / mo' }
    ]
  },
  {
    id: 'economics',
    code: 'Economics',
    name: 'Economics',
    faculty: 'Business & Social Sciences',
    iconName: 'BarChart3',
    accent: 'from-teal-500 to-cyan-500',
    description:
      'Econometric modeling, macroeconomic policy evaluation, development sector research, and quantitative socio-economic data analysis.',
    popularRoles: ['Economic Research Analyst', 'Policy Analyst', 'Development Program Officer'],
    roles: [
      { title: 'Economic Research Analyst', difficulty: 'Intermediate', category: 'Research & Policy', tools: ['Stata', 'R / Python', 'Econometrics', 'Excel', 'World Bank Data'], salaryBDT: '৳45,000 – ৳1,35,000 / mo', salaryRemote: '$2,400 – $5,500 / mo' },
      { title: 'Policy Analyst', difficulty: 'Intermediate', category: 'Research & Policy', tools: ['Policy Briefs', 'Cost-Benefit Analysis', 'Stata/R', 'Survey Design', 'Data Viz'], salaryBDT: '৳46,000 – ৳1,40,000 / mo', salaryRemote: '$2,500 – $5,800 / mo' },
      { title: 'Development Program Officer', difficulty: 'Beginner', category: 'NGO & Development', tools: ['M&E Frameworks', 'KoboToolbox', 'LogFrames', 'Grant Reporting', 'Excel'], salaryBDT: '৳42,000 – ৳1,25,000 / mo', salaryRemote: '$2,200 – $5,000 / mo' }
    ]
  },
  {
    id: 'english',
    code: 'English',
    name: 'English',
    faculty: 'Arts & Humanities',
    iconName: 'BookOpen',
    accent: 'from-purple-600 to-pink-500',
    description:
      'SaaS technical documentation, editorial strategy, SEO content marketing, corporate communications, translation, and IELTS academic instruction.',
    popularRoles: ['Technical Writer', 'Content Writer', 'Corporate Communication Executive', 'IELTS Instructor'],
    roles: [
      { title: 'Content Writer', difficulty: 'Beginner', category: 'Content & Media', tools: ['SEO Writing', 'WordPress/CMS', 'Grammarly', 'Google Docs', 'Keyword Research'], salaryBDT: '৳32,000 – ৳95,000 / mo', salaryRemote: '$1,800 – $4,200 / mo' },
      { title: 'Editor', difficulty: 'Intermediate', category: 'Content & Media', tools: ['AP/Chicago Style', 'Editorial Calendars', 'Fact-Checking', 'CMS', 'Content QA'], salaryBDT: '৳38,000 – ৳1,10,000 / mo', salaryRemote: '$2,100 – $4,800 / mo' },
      { title: 'Technical Writer', difficulty: 'Intermediate', category: 'Tech & SaaS Docs', tools: ['Markdown', 'Git/Docs-as-Code', 'Swagger/OpenAPI', 'Notion', 'Figma'], salaryBDT: '৳45,000 – ৳1,35,000 / mo', salaryRemote: '$2,500 – $6,000 / mo' },
      { title: 'English Instructor', difficulty: 'Beginner', category: 'Education', tools: ['Lesson Planning', 'LMS Platforms', 'Phonetics', 'Assessment Rubrics', 'Zoom/Slides'], salaryBDT: '৳35,000 – ৳95,000 / mo', salaryRemote: '$1,800 – $4,000 / mo' },
      { title: 'Translator', difficulty: 'Beginner', category: 'Content & Media', tools: ['CAT Tools (Trados)', 'Bilingual Localization', 'Glossary Mgmt', 'Subtitling', 'QA'], salaryBDT: '৳34,000 – ৳98,000 / mo', salaryRemote: '$1,900 – $4,400 / mo' },
      { title: 'Corporate Communication Executive', difficulty: 'Intermediate', category: 'Corporate PR', tools: ['Press Releases', 'Internal Comms', 'Crisis Messaging', 'LinkedIn PR', 'Canva'], salaryBDT: '৳40,000 – ৳1,20,000 / mo', salaryRemote: '$2,100 – $4,800 / mo' },
      { title: 'Copywriter', difficulty: 'Beginner', category: 'Content & Media', tools: ['Ad Copy (AIDA/PAS)', 'Landing Pages', 'A/B Headlines', 'Figma', 'Email Sequences'], salaryBDT: '৳36,000 – ৳1,10,000 / mo', salaryRemote: '$2,000 – $4,800 / mo' },
      { title: 'IELTS Instructor', difficulty: 'Intermediate', category: 'Education', tools: ['IELTS Band Descriptors', 'Mock Evaluation', 'Academic Writing', 'Speaking Rubrics', 'LMS'], salaryBDT: '৳40,000 – ৳1,15,000 / mo', salaryRemote: '$2,000 – $4,500 / mo' }
    ]
  },
  {
    id: 'law',
    code: 'Law',
    name: 'Law',
    faculty: 'Law',
    iconName: 'Scale',
    accent: 'from-amber-500 to-orange-500',
    description:
      'Corporate & commercial legal practice, contract drafting, regulatory compliance, intellectual property, cyber law, and human rights research.',
    popularRoles: ['Legal Associate', 'Corporate Legal Officer', 'Compliance Officer', 'Legal Researcher'],
    roles: [
      { title: 'Legal Associate', difficulty: 'Intermediate', category: 'Litigation & Chambers', tools: ['Pleading Drafting', 'Case Law Research', 'CPC/CrPC', 'Contract Review', 'BD Laws'], salaryBDT: '৳40,000 – ৳1,35,000 / mo', salaryRemote: '$2,200 – $5,000 / mo' },
      { title: 'Corporate Legal Officer', difficulty: 'Intermediate', category: 'Corporate & FinTech', tools: ['Companies Act 1994', 'MSA/NDA Drafting', 'RJSC Filings', 'IP Trademarks', 'Board Minutes'], salaryBDT: '৳48,000 – ৳1,50,000 / mo', salaryRemote: '$2,500 – $5,800 / mo' },
      { title: 'Legal Researcher', difficulty: 'Beginner', category: 'Research & Policy', tools: ['LexisNexis / Manupatra', 'Statutory Analysis', 'Legal Memos', 'Citations', 'Policy Review'], salaryBDT: '৳36,000 – ৳1,05,000 / mo', salaryRemote: '$2,000 – $4,600 / mo' },
      { title: 'Compliance Officer', difficulty: 'Intermediate', category: 'Corporate & FinTech', tools: ['AML / KYC Rules', 'Data Privacy (GDPR)', 'Regulatory Audits', 'Risk Registers', 'Bangladesh Bank'], salaryBDT: '৳46,000 – ৳1,45,000 / mo', salaryRemote: '$2,400 – $5,600 / mo' },
      { title: 'Legal Consultant', difficulty: 'Advanced', category: 'Corporate & FinTech', tools: ['Cross-Border Contracts', 'Arbitration', 'SaaS Licensing', 'M&A Due Diligence', 'Fintech Law'], salaryBDT: '৳55,000 – ৳1,70,000 / mo', salaryRemote: '$2,800 – $6,500 / mo' },
      { title: 'Human Rights Researcher', difficulty: 'Intermediate', category: 'Research & Policy', tools: ['International Conventions', 'Field Documentation', 'UN Advocacy Briefs', 'Qualitative Analysis'], salaryBDT: '৳40,000 – ৳1,18,000 / mo', salaryRemote: '$2,200 – $4,800 / mo' }
    ]
  },
  {
    id: 'math-stat',
    code: 'Math & Stat',
    name: 'Mathematics & Statistics',
    faculty: 'Engineering & Applied Sciences',
    iconName: 'PieChart',
    accent: 'from-blue-500 to-violet-600',
    description:
      'Applied statistical inference, stochastic modeling, actuarial risk pricing, survey sampling design, and quantitative machine learning foundations.',
    popularRoles: ['Statistical Analyst', 'Actuarial Analyst', 'Quantitative Research Assistant'],
    roles: [
      { title: 'Statistical Analyst', difficulty: 'Intermediate', category: 'Quantitative & Data', tools: ['R / Python', 'SPSS / SAS', 'SQL', 'Hypothesis Testing', 'Regression'], salaryBDT: '৳45,000 – ৳1,35,000 / mo', salaryRemote: '$2,400 – $5,600 / mo' },
      { title: 'Actuarial Analyst', difficulty: 'Advanced', category: 'Risk & Insurance', tools: ['Excel Actuarial Models', 'R / Python', 'Survival Analysis', 'Loss Reserving', 'Probability'], salaryBDT: '৳52,000 – ৳1,65,000 / mo', salaryRemote: '$2,800 – $6,500 / mo' },
      { title: 'Quantitative Research Assistant', difficulty: 'Intermediate', category: 'Quantitative & Data', tools: ['Python (NumPy/SciPy)', 'Linear Algebra', 'Time-Series', 'LaTeX', 'Monte Carlo'], salaryBDT: '৳45,000 – ৳1,40,000 / mo', salaryRemote: '$2,500 – $5,800 / mo' }
    ]
  }
];

// ============================================================================
// 2. DYNAMIC JOB DETAILS, 10 QUESTIONS PER ROLE & 10 MCQS PER ROLE BUILDERS
// ============================================================================

const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const buildAllJobsMap = (departments) => {
  const list = [];
  departments.forEach((dept) => {
    dept.roles.forEach((r) => {
      const id = `${dept.id}-${slugify(r.title)}`;
      const t0 = r.tools[0] || 'Core Domain Tools';
      const t1 = r.tools[1] || 'Analytical Frameworks';
      const t2 = r.tools[2] || 'Reporting & Documentation';
      const t3 = r.tools[3] || 'Workflow Automation';

      list.push({
        id,
        deptId: dept.id,
        deptCode: dept.code,
        deptName: dept.name,
        title: r.title,
        difficulty: r.difficulty,
        category: r.category,
        tools: r.tools,
        salaryBDT: r.salaryBDT,
        salaryRemote: r.salaryRemote,
        description: `As a ${r.title} (${dept.code} track), you apply core principles of ${dept.name.toLowerCase()} to solve real-world operational, analytical, and engineering challenges using ${t0}, ${t1}, and ${t2}.`,
        responsibilities: [
          `Design, execute, and validate end-to-end deliverables for ${r.title} workflows using ${t0} and ${t1}.`,
          `Collaborate with cross-functional teams to translate stakeholder requirements into measurable KPIs and clean documentation.`,
          `Perform quality assurance, troubleshooting, and continuous optimization across ${t2} and ${t3} pipelines.`,
          `Present data-backed insights, technical trade-offs, and progress reports to team leads and clients.`
        ],
        education: `Bachelor's degree in ${dept.name} (BUBT) or closely related discipline with hands-on academic/capstone project portfolio.`,
        technicalSkills: [...r.tools, 'Problem Decomposition', 'Documentation & QA'],
        softSkills: ['Structured Communication', 'STAR Storytelling', 'Analytical Thinking', 'Team Collaboration', 'Time Management'],
        beginnerSkills: [t0, 'Domain Fundamentals', 'Structured Problem Solving', 'Professional Communication'],
        advancedSkills: [t1, t2, t3, 'System / Process Optimization'],
        careerOpportunities: `High hiring potential across Dhaka enterprise teams, BUBT alumni-led companies, consulting firms, and global remote organizations.`,
        expectedTopics: [
          `${t0} & ${t1} Core Architecture`,
          `Practical ${r.title} Case Scenarios`,
          `Quality Assurance, Trade-offs & Troubleshooting`,
          `STAR Behavioral & BUBT Capstone Walkthrough`
        ],
        careerGrowth: `Junior ${r.title} (0–2 yrs) → Mid-Level ${r.title} (2–4 yrs) → Senior / Lead ${r.title} (4–7 yrs) → Principal / Department Manager (7+ yrs).`
      });
    });
  });
  return list;
};

// Generates 10 rich, role-tailored interview questions for ANY selected job role
const generateQuestionsForJob = (job) => {
  const t0 = job.tools[0] || 'Core Tools';
  const t1 = job.tools[1] || 'Domain Frameworks';
  const t2 = job.tools[2] || 'Analytics & QA';
  const t3 = job.tools[3] || 'Enterprise Workflows';

  return [
    {
      id: `${job.id}-q1`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'HR Questions',
      difficulty: 'Beginner',
      title: `Tell me about yourself and why you chose ${job.title}.`,
      description: `Present a crisp 60–90 second pitch connecting your BUBT ${job.deptCode} background, hands-on ${t0} projects, and motivation for the ${job.title} role.`,
      expectedPoints: [
        `Current academic standing in ${job.deptName} at BUBT`,
        `1–2 concrete projects or labs built using ${t0} and ${t1}`,
        `Clear alignment between your strengths and the ${job.title} responsibilities`
      ],
      sampleAnswer: `I am a ${job.deptCode} graduate from BUBT with a strong foundation in ${t0} and ${t1}. During my final year, I applied these skills to build a practical capstone project where I solved real workflow bottlenecks and improved accuracy. I am excited about this ${job.title} role because it allows me to combine structured ${job.deptCode} problem-solving with collaborative product delivery.`,
      explanation: `Interviewers use this opener to evaluate communication clarity, confidence, and whether your background genuinely fits the ${job.title} track.`,
      relatedSkills: ['Self-Introduction', t0, 'Communication']
    },
    {
      id: `${job.id}-q2`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'Technical Questions',
      difficulty: 'Beginner',
      title: `Explain the core workflow and best practices of ${t0} in a ${job.title} role.`,
      description: `Walk through how you structure, validate, and maintain high-quality output when working with ${t0} on a production task.`,
      expectedPoints: [
        `Clear definition of ${t0}'s role in ${job.category}`,
        `Step-by-step workflow from setup/input to verification`,
        `Common mistakes beginners make and how you prevent them`
      ],
      sampleAnswer: `In a ${job.title} workflow, ${t0} serves as the backbone for reliable execution. I always begin by validating inputs and defining clear modular standards before implementation. Next, I verify edge cases using ${t2} checkpoints and document assumptions so teammates can audit or extend the work cleanly.`,
      explanation: `Demonstrating repeatable engineering/analytical discipline with ${t0} separates job-ready candidates from passive learners.`,
      relatedSkills: [t0, t2, 'Quality Assurance']
    },
    {
      id: `${job.id}-q3`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'Technical Questions',
      difficulty: 'Intermediate',
      title: `How do you integrate ${t1} with ${t2} to solve complex ${job.title} problems?`,
      description: `Describe a technical or analytical scenario where combining ${t1} and ${t2} produces superior accuracy, speed, or scalability.`,
      expectedPoints: [
        `Architectural or analytical bridge between ${t1} and ${t2}`,
        `Handling data/signal/process handoffs without bottlenecks`,
        `Measurable impact on performance or decision quality`
      ],
      sampleAnswer: `When tackling complex ${job.title} tasks, I use ${t1} to handle core processing logic and pair it with ${t2} for validation and insight visibility. By standardizing schemas and automating repetitive checks between the two layers, we eliminate manual errors and cut turnaround time significantly.`,
      explanation: `Employers look for candidates who understand how tools work together in an end-to-end pipeline rather than in isolation.`,
      relatedSkills: [t1, t2, 'System Integration']
    },
    {
      id: `${job.id}-q4`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'Job-Specific Questions',
      difficulty: 'Intermediate',
      title: `Walk through your BUBT capstone or practical project relevant to ${job.title}.`,
      description: `Explain the problem statement, your methodology using ${t0}/${t1}, obstacles faced, and final measurable outcomes.`,
      expectedPoints: [
        `Clear problem statement and real-world relevance`,
        `Why you selected ${t0} and ${t1} over alternatives`,
        `Specific challenge overcome and quantified result`
      ],
      sampleAnswer: `For my BUBT ${job.deptCode} project, I addressed a real operational bottleneck by designing a structured solution in ${t0} and ${t1}. Mid-way through, we encountered noisy inputs and edge-case failures, which I resolved by introducing automated validation rules in ${t2}. The final deliverable improved reliability by over 30% and was documented cleanly for peer review.`,
      explanation: `Project deep-dives test true ownership. Always highlight your individual contribution and quantifiable impact.`,
      relatedSkills: ['Project Walkthrough', t0, t1]
    },
    {
      id: `${job.id}-q5`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'Behavioral Questions',
      difficulty: 'Intermediate',
      title: `Describe a time a deadline or requirement changed unexpectedly. How did you respond?`,
      description: `Use the STAR method (Situation, Task, Action, Result) to demonstrate adaptability under pressure.`,
      expectedPoints: [
        `Situation & Task clearly framed in 2 sentences`,
        `Proactive Action: reprioritizing scope and communicating early`,
        `Positive, measurable Result delivered on time`
      ],
      sampleAnswer: `Situation: During our final-year BUBT team presentation week, core requirements shifted 48 hours before submission. Task: As the lead responsible for ${t0} deliverables, I had to adapt our workflow without sacrificing quality. Action: I broke the changes into must-have vs. nice-to-have tasks, reallocated responsibilities, and ran rapid validation checks. Result: We delivered all critical features on schedule and earned top marks from the evaluation panel.`,
      explanation: `The STAR framework keeps behavioral answers structured, credible, and focused on your personal actions.`,
      relatedSkills: ['STAR Method', 'Adaptability', 'Prioritization']
    },
    {
      id: `${job.id}-q6`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'Situational Questions',
      difficulty: 'Intermediate',
      title: `Suppose you discover a critical flaw in a ${t2} deliverable right before client/manager review. What do you do?`,
      description: `Evaluate how you balance transparency, root-cause diagnosis, and stakeholder trust in a ${job.title} role.`,
      expectedPoints: [
        `Immediate containment and transparent notification`,
        `Rapid root-cause isolation rather than guesswork`,
        `Presenting a clear remediation timeline alongside the issue`
      ],
      sampleAnswer: `First, I would immediately flag the discrepancy to my team lead before incorrect decisions are made from it. Second, I would isolate the root cause in ${t2}, verify the scope of impact, and prepare a concrete fix with an exact ETA. Bringing both the problem and a verified solution builds long-term professional trust.`,
      explanation: `Hiring managers strongly prefer proactive ownership over hiding mistakes until review.`,
      relatedSkills: ['Risk Management', t2, 'Professional Ethics']
    },
    {
      id: `${job.id}-q7`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'Technical Questions',
      difficulty: 'Advanced',
      title: `How do you optimize performance, cost, or accuracy in ${t3} for large-scale workloads?`,
      description: `Discuss bottlenecks, trade-offs, and systematic profiling techniques relevant to senior ${job.title} standards.`,
      expectedPoints: [
        `Measuring baseline bottlenecks before optimizing`,
        `Specific optimization levers in ${t3} and ${t1}`,
        `Trade-off analysis (speed vs. cost vs. maintainability)`
      ],
      sampleAnswer: `Before optimizing ${t3}, I establish baseline metrics to locate the true bottleneck rather than guessing. Depending on the constraint, I apply caching, batching, indexing, or algorithmic pruning in ${t1}, then validate that accuracy and maintainability remain intact under load.`,
      explanation: `Senior-level thinking is defined by measuring first and explicitly articulating engineering/business trade-offs.`,
      relatedSkills: [t3, t1, 'Optimization']
    },
    {
      id: `${job.id}-q8`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'Company-Based Questions',
      difficulty: 'Beginner',
      title: `How would you explain a complex ${job.title} finding to a non-technical manager?`,
      description: `Demonstrate executive communication by translating ${t0}/${t2} details into business value.`,
      expectedPoints: [
        `Leading with the business outcome or risk first`,
        `Avoiding unnecessary jargon while staying accurate`,
        `Using clear visual or structured comparisons`
      ],
      sampleAnswer: `I start with the headline impact—how the finding affects cost, speed, or customer experience—before mentioning technical tools like ${t0}. Using a simple visual comparison and two clear recommended next steps helps non-technical stakeholders make confident decisions quickly.`,
      explanation: `Cross-functional communication is one of the highest-rated skills in both Dhaka corporate teams and remote startups.`,
      relatedSkills: ['Executive Communication', 'Stakeholder Alignment']
    },
    {
      id: `${job.id}-q9`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'Fresher Questions',
      difficulty: 'Beginner',
      title: `What is your biggest technical or professional weakness, and how are you improving it?`,
      description: `Frame a genuine growth area constructively with evidence of active self-improvement.`,
      expectedPoints: [
        `Honest, non-fatal skill gap (not a cliché)`,
        `Concrete learning plan and weekly practice habit`,
        `Recent measurable progress`
      ],
      sampleAnswer: `Early in my BUBT studies, I spent too much time perfecting internal details before sharing early drafts for feedback. To improve, I adopted iterative milestone check-ins and started using ${t3} checklists to validate core requirements early. This habit has made my teamwork much faster and more aligned.`,
      explanation: `Self-awareness paired with a concrete improvement system demonstrates maturity.`,
      relatedSkills: ['Self-Awareness', 'Continuous Learning']
    },
    {
      id: `${job.id}-q10`,
      jobId: job.id,
      jobTitle: job.title,
      deptCode: job.deptCode,
      category: 'Advanced Questions',
      difficulty: 'Advanced',
      title: `Where do you see the ${job.title} role evolving over the next 3 years with AI and automation?`,
      description: `Show industry foresight and how you plan to stay ahead in the ${job.deptName} domain.`,
      expectedPoints: [
        `Awareness of AI/automation trends affecting ${job.tools.join(', ')}`,
        `Why human judgment, domain validation, and architecture remain essential`,
        `Your personal upskilling roadmap`
      ],
      sampleAnswer: `Routine execution in ${t0} is increasingly accelerated by AI copilots, which shifts the ${job.title}'s core value toward problem framing, rigorous verification in ${t2}, and domain-specific decision-making. By mastering both fundamentals and modern automation tools, I aim to deliver higher-leverage outcomes for my team.`,
      explanation: `Forward-looking answers show employers that you will grow with the company rather than become obsolete.`,
      relatedSkills: ['Industry Foresight', 'AI Literacy', job.title]
    }
  ];
};

// Generates 10 structured MCQs for ANY selected job role
const generateMcqsForJob = (job) => {
  const t0 = job.tools[0] || 'Core Tool';
  const t1 = job.tools[1] || 'Framework';
  const t2 = job.tools[2] || 'Validation Tool';
  const t3 = job.tools[3] || 'Workflow Tool';

  return [
    {
      id: `${job.id}-m1`,
      jobId: job.id,
      type: 'Technical MCQ',
      difficulty: 'Beginner',
      topic: t0,
      question: `In a standard ${job.title} workflow, what is the primary purpose of ${t0}?`,
      options: [
        `Executing core ${job.category.toLowerCase()} deliverables reliably and reproducibly`,
        `Replacing all stakeholder requirement gathering`,
        `Eliminating the need for quality verification`,
        `Managing office payroll exclusively`
      ],
      correctIndex: 0,
      explanation: `${t0} is a foundational tool in ${job.title} roles used to build, analyze, or execute core ${job.category} workflows accurately.`
    },
    {
      id: `${job.id}-m2`,
      jobId: job.id,
      type: 'Technical MCQ',
      difficulty: 'Intermediate',
      topic: t1,
      question: `When combining ${t0} and ${t1} in a production environment, which practice best prevents downstream failures?`,
      options: [
        `Skipping documentation to ship faster`,
        `Validating input schemas, boundary conditions, and version control before integration`,
        `Hardcoding credentials directly into shared files`,
        `Testing only after final client delivery`
      ],
      correctIndex: 1,
      explanation: `Schema validation, edge-case checks, and version control prevent cascading integration errors between ${t0} and ${t1}.`
    },
    {
      id: `${job.id}-m3`,
      jobId: job.id,
      type: 'HR MCQ',
      difficulty: 'Beginner',
      topic: 'STAR Method',
      question: `In behavioral interviews, what does the "R" in the STAR method stand for?`,
      options: [
        `Randomization of tasks`,
        `Result — the measurable outcome and impact of your actions`,
        `Recruiter background`,
        `Repetition of the job description`
      ],
      correctIndex: 1,
      explanation: `STAR stands for Situation, Task, Action, and Result. Quantifying the Result makes your answer memorable.`
    },
    {
      id: `${job.id}-m4`,
      jobId: job.id,
      type: 'Job-Specific MCQ',
      difficulty: 'Intermediate',
      topic: t2,
      question: `Why is ${t2} critical during the verification stage of a ${job.title} project?`,
      options: [
        `It ensures outputs meet accuracy, compliance, and performance benchmarks before release`,
        `It automatically writes your CV`,
        `It removes the need for peer review`,
        `It is only used for graphic logos`
      ],
      correctIndex: 0,
      explanation: `${t2} provides structured verification, diagnostics, and quality assurance for ${job.title} deliverables.`
    },
    {
      id: `${job.id}-m5`,
      jobId: job.id,
      type: 'Logical Reasoning',
      difficulty: 'Beginner',
      topic: 'Analytical Logic',
      question: `A ${job.title} team reduces task cycle time from 40 hours to 25 hours after automating ${t3}. What is the percentage reduction?`,
      options: ['25.0%', '37.5%', '40.0%', '62.5%'],
      correctIndex: 1,
      explanation: `Reduction = (40 - 25) / 40 = 15 / 40 = 0.375 = 37.5%.`
    },
    {
      id: `${job.id}-m6`,
      jobId: job.id,
      type: 'Aptitude',
      difficulty: 'Intermediate',
      topic: 'Prioritization',
      question: `You have 3 tasks: (A) Production blocker affecting users now, (B) Report due next week, (C) Optional UI polish. What is the optimal order?`,
      options: ['C → B → A', 'B → C → A', 'A → B → C', 'C → A → B'],
      correctIndex: 2,
      explanation: `Urgent, high-impact production blockers (A) always take top priority, followed by scheduled deliverables (B), then optional polish (C).`
    },
    {
      id: `${job.id}-m7`,
      jobId: job.id,
      type: 'Technical MCQ',
      difficulty: 'Advanced',
      topic: t3,
      question: `What is the FIRST step an experienced ${job.title} takes before optimizing a slow ${t3} process?`,
      options: [
        `Rewrite the entire system from scratch immediately`,
        `Measure and profile baseline performance to pinpoint the actual bottleneck`,
        `Delete historical logs`,
        `Ignore resource constraints`
      ],
      correctIndex: 1,
      explanation: `Profiling and measuring baseline metrics ensures optimization efforts target real bottlenecks rather than assumptions.`
    },
    {
      id: `${job.id}-m8`,
      jobId: job.id,
      type: 'HR MCQ',
      difficulty: 'Beginner',
      topic: 'Interview Etiquette',
      question: `What is the most effective way to answer "What is your greatest weakness?" in an interview?`,
      options: [
        `Say "I have no weaknesses at all"`,
        `Name a real, manageable skill gap and explain the concrete steps you are taking to improve it`,
        `List a core requirement of the job as something you dislike`,
        `Blame former classmates or professors`
      ],
      correctIndex: 1,
      explanation: `Honest self-reflection combined with active improvement shows coachability and professional maturity.`
    },
    {
      id: `${job.id}-m9`,
      jobId: job.id,
      type: 'Job-Specific MCQ',
      difficulty: 'Intermediate',
      topic: 'Stakeholder Comms',
      question: `When presenting ${job.title} findings to non-technical executives, what should you lead with?`,
      options: [
        `Raw configuration files and low-level syntax`,
        `The business impact, key metric change, and actionable recommendation`,
        `Every failed experiment in chronological order`,
        `Unexplained acronyms`
      ],
      correctIndex: 1,
      explanation: `Executives need clear business impact and actionable options upfront, backed by technical details if requested.`
    },
    {
      id: `${job.id}-m10`,
      jobId: job.id,
      type: 'Logical Reasoning',
      difficulty: 'Advanced',
      topic: 'Root Cause Analysis',
      question: `If Metric X drops every Monday morning right after a scheduled Sunday night batch update, what is the strongest hypothesis?`,
      options: [
        `The Sunday night batch update is introducing a regression or stale cache`,
        `The office chairs are uncomfortable on Mondays`,
        `Correlation never warrants investigation`,
        `The metric is permanently broken`
      ],
      correctIndex: 0,
      explanation: `Consistent temporal alignment right after a scheduled deployment points directly to the batch job as the primary suspect for root-cause testing.`
    }
  ];
};

// ============================================================================
// 3. 10 COMPREHENSIVE INTERVIEW PREPARATION MODULES
// ============================================================================

const PREPARATION_MODULES = [
  {
    num: 'MODULE 01',
    id: 'mod-1',
    title: 'Interview Fundamentals',
    subtitle: 'Formats, etiquette, "Tell me about yourself" & pre-interview checklist',
    duration: '35 mins',
    topics: ['Interview Basics & Formats', 'Professional Etiquette', '60-Second Pitch Formula', 'Pre-Interview Checklist'],
    content: [
      'Modern hiring pipelines typically span 3 to 4 stages: CV/Portfolio Screening, Aptitude/Technical Assessment, Core Technical & Case Interview, and HR/Culture Fit Round.',
      'Use the Present → Past → Future formula for "Tell me about yourself": Start with your current BUBT degree & focus, highlight 1–2 quantified projects, and connect directly to the target role.',
      'Prepare 3 thoughtful questions to ask the interviewer at the end regarding team workflows, onboarding expectations, and key 90-day goals.'
    ],
    exampleQA: {
      q: 'How should a BUBT fresher open an interview confidently?',
      a: 'Keep it under 75 seconds: mention your BUBT department, your strongest technical/domain toolkit, one concrete project outcome, and why this company’s mission excites you.'
    },
    tips: ['Test your audio/internet 15 mins early for online rounds.', 'Keep a 1-page printed CV and notebook ready.', 'Smile and maintain calm pacing.']
  },
  {
    num: 'MODULE 02',
    id: 'mod-2',
    title: 'HR Interview Preparation',
    subtitle: 'Personal questions, strengths/weaknesses, career goals & conflict resolution',
    duration: '40 mins',
    topics: ['Strengths & Weaknesses', '3-Year Career Goals', 'Teamwork & Leadership', 'Conflict Resolution'],
    content: [
      'HR interviews assess reliability, coachability, cultural alignment, and long-term motivation.',
      'When discussing weaknesses, never claim perfection; choose a genuine area where you have already built a corrective habit.',
      'Frame conflict resolution around active listening, objective facts, and shared team goals rather than personal ego.'
    ],
    exampleQA: {
      q: 'Why should we hire you over other fresh graduates?',
      a: 'Combine your verified BUBT academic foundation with self-driven portfolio execution—demonstrate that you can contribute from week one with minimal hand-holding.'
    },
    tips: ['Research salary ranges beforehand so you give an informed range.', 'Never speak negatively about past teammates or institutions.']
  },
  {
    num: 'MODULE 03',
    id: 'mod-3',
    title: 'Technical Interview Preparation',
    subtitle: 'Role-specific fundamentals, advanced architecture & practical scenarios',
    duration: '60 mins',
    topics: ['Core Fundamental Concepts', 'Advanced Domain Depth', 'Practical Troubleshooting', 'Explaining Trade-offs'],
    content: [
      'Technical interviewers care as much about how you think aloud as the final answer. Always clarify assumptions and constraints before diving in.',
      'Structure technical explanations from high-level concept → real-world use case → pros/cons & edge cases.',
      'When stuck, break the problem into smaller sub-components and state what you know clearly.'
    ],
    exampleQA: {
      q: 'What if you do not know an exact syntax or niche formula during a technical interview?',
      a: 'State the underlying concept and logic honestly, explain how you would verify the exact specification in official documentation, and propose a clean pseudocode approach.'
    },
    tips: ['Review every single tool listed on your CV—anything on your resume is fair game.', 'Explain "why" you chose a tool, not just "what" it does.']
  },
  {
    num: 'MODULE 04',
    id: 'mod-4',
    title: 'Behavioral Interview Preparation',
    subtitle: 'Mastering the STAR method for leadership, teamwork & decision-making',
    duration: '45 mins',
    topics: ['STAR Framework Mastery', 'Problem-Solving Stories', 'Leadership Under Pressure', 'Decision-Making'],
    content: [
      'STAR stands for Situation (15%), Task (15%), Action (50%), and Result (20%). Most candidates spend too long on Situation and rush the Action.',
      'Prepare a "Story Bank" of 5 versatile experiences from your BUBT capstone, club leadership, internships, or competitions.',
      'Use "I" instead of "we" when describing your specific actions so interviewers know your exact contribution.'
    ],
    exampleQA: {
      q: 'Tell me about a time you solved a difficult problem in a team.',
      a: 'Use STAR: define the blocker, your specific diagnostic & execution steps, and the quantified improvement (e.g., reduced errors by 35%).'
    },
    tips: ['Quantify results with percentages, hours saved, or grades/rankings.', 'Keep each STAR story around 90–120 seconds.']
  },
  {
    num: 'MODULE 05',
    id: 'mod-5',
    title: 'Job-Specific Interview Preparation',
    subtitle: 'Deep alignment with your selected role’s responsibilities, tools & KPIs',
    duration: '50 mins',
    topics: ['Role Responsibilities', 'Industry Standards', 'Core Tool Mastery', 'Day-in-the-Life Scenarios'],
    content: [
      'Map every bullet point of the target job description to a concrete skill or project from your portfolio.',
      'Understand the core KPIs that measure success in your target role (e.g., latency & test coverage for engineers; accuracy & turnaround for analysts; safety & BOQ precision for civil engineers).',
      'Prepare a 30-60-90 day learning and contribution vision tailored to the role.'
    ],
    exampleQA: {
      q: 'What will your first 30 days look like in this role?',
      a: 'Days 1–10: Master internal codebases/SOPs and tools. Days 11–20: Ship first scoped tasks with mentor review. Days 21–30: Take independent ownership of recurring deliverables.'
    },
    tips: ['Use the Job Details tab to review your selected role’s exact tools and responsibilities.']
  },
  {
    num: 'MODULE 06',
    id: 'mod-6',
    title: 'Communication Skills',
    subtitle: 'English fluency, structured answers, clarity & executive vocabulary',
    duration: '35 mins',
    topics: ['Answer Signposting', 'Professional English Fluency', 'Concise Framing', 'Active Listening'],
    content: [
      'Use "Signposting" to make your answers effortless to follow: "There are three main reasons for this: First..., Second..., Third..."',
      'Pause for 2 seconds before answering complex questions—structured silence sounds thoughtful and confident.',
      'Avoid filler loops; conclude every answer with a crisp summary sentence.'
    ],
    exampleQA: {
      q: 'How do you keep a technical explanation concise?',
      a: 'Use the BLUF rule (Bottom Line Up Front): state your conclusion in sentence one, then provide two supporting technical points.'
    },
    tips: ['Practice speaking your written answers aloud to refine pacing and clarity.']
  },
  {
    num: 'MODULE 07',
    id: 'mod-7',
    title: 'Problem-Solving Practice',
    subtitle: 'Logical reasoning, analytical decomposition & real-world case studies',
    duration: '50 mins',
    topics: ['First-Principles Breakdown', 'Hypothesis Testing', 'Root-Cause Analysis', 'Case Study Frameworks'],
    content: [
      'Great problem solvers clarify the goal, segment the problem into mutually exclusive branches (MECE), and test the highest-probability hypothesis first.',
      'In business/operations cases, always check both revenue/output drivers and cost/bottleneck constraints.',
      'In engineering debugging, isolate whether the fault originates in inputs, processing logic, dependencies, or environment.'
    ],
    exampleQA: {
      q: 'How do you approach an unfamiliar problem with incomplete data?',
      a: 'State explicit assumptions, establish reasonable upper/lower bounds, solve the simplified core case first, and explain what data you would collect next.'
    },
    tips: ['Never freeze on unfamiliar questions—walk the interviewer through your logical steps.']
  },
  {
    num: 'MODULE 08',
    id: 'mod-8',
    title: 'Company-Based Preparation',
    subtitle: 'Researching Bangladesh & global employers, culture & hiring bars',
    duration: '40 mins',
    topics: ['Product & Business Model Research', 'Culture & Values Fit', 'Bangladesh Tech/Corp Landscape', 'Global Remote Standards'],
    content: [
      'Before any interview, spend 30 minutes studying the company’s core products, recent news, customer base, and engineering/business blog.',
      'Tailor your examples to match the company’s operating style—fast iteration for startups vs. compliance, scale, and documentation for enterprises.',
      'Explore the Companies tab in this platform for structured sample prep guides.'
    ],
    exampleQA: {
      q: 'Why do you want to work at our company specifically?',
      a: 'Reference a specific product feature, market expansion, or engineering/business challenge they are solving and link it to your relevant skills.'
    },
    tips: ['Check LinkedIn for BUBT alumni working at the company to understand team culture.']
  },
  {
    num: 'MODULE 09',
    id: 'mod-9',
    title: 'Resume & Portfolio Interview',
    subtitle: 'Defending your CV, BUBT thesis/capstone & GitHub/live portfolio',
    duration: '40 mins',
    topics: ['1-Page ATS CV Walkthrough', 'BUBT Capstone Defense', 'Live Portfolio Demo', 'Explaining Employment/Study Gaps'],
    content: [
      'Every bullet on your CV should follow: Action Verb + Task/Tool + Quantified Result.',
      'Prepare a 3-minute architecture/methodology walkthrough of your top 2 projects, including what you would improve in version 2.0.',
      'Ensure all GitHub READMEs, live links, or design portfolios load cleanly without broken images.'
    ],
    exampleQA: {
      q: 'What would you improve if you rebuilt your capstone project today?',
      a: 'Mention adding automated test coverage, cleaner modularization, or scalability optimizations—this proves continuous engineering growth.'
    },
    tips: ['Keep a clean, public GitHub or portfolio link at the top of your CV.']
  },
  {
    num: 'MODULE 10',
    id: 'mod-10',
    title: 'Final Interview Simulation',
    subtitle: 'Timed mixed HR + Technical written assessment & readiness report',
    duration: '45 mins',
    topics: ['Mixed HR + Technical Prompts', 'Timed Written Execution', 'Rubric Self-Audit', 'Final Readiness Sign-Off'],
    content: [
      'Simulate real interview pressure by answering mixed HR, Behavioral, and Technical prompts without looking at notes.',
      'Use the Question Bank "Solve & Evaluate Answer" studio to score your written responses across Relevance, Technical Accuracy, Clarity, Completeness, and Communication.',
      'Combine a 75%+ Quiz score with completed modules to reach peak interview readiness.'
    ],
    exampleQA: {
      q: 'How do you stay calm right before the final interview round?',
      a: 'Review your 3 core STAR stories, breathe steadily, and treat the conversation as a collaborative problem-solving discussion between peers.'
    },
    tips: ['Head to the Question Bank or Quiz Practice tab right after finishing Module 10!']
  }
];

// ============================================================================
// 4. CODING INTERVIEW PRACTICE DATASET (C++, JAVA, PYTHON, JS, DSA, SQL)
// ============================================================================

const CODING_PROBLEMS = [
  {
    id: 'code-1',
    title: 'Two Sum — Optimal Hash Map Lookup',
    language: 'Python',
    topic: 'DSA / Arrays & Hashing',
    difficulty: 'Beginner',
    description:
      'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`. Assume each input has exactly one solution, and you may not use the same element twice.',
    examples: 'Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1] (Because nums[0] + nums[1] == 9)',
    constraints: '2 <= nums.length <= 10^4 | -10^9 <= nums[i], target <= 10^9',
    complexity: 'Time: O(n) single pass | Space: O(n) hash map',
    starterCode: `def two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in seen:\n            return [seen[complement], i]\n        seen[num] = i\n    return []`,
    solution: `def two_sum(nums, target):\n    seen = {}  # maps value -> index\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return []`,
    explanation:
      'Instead of a nested O(n²) loop, store each visited number and its index in a hash dictionary. For every element, check in O(1) average time whether `target - num` has already been seen.',
    keywords: ['seen', 'target', 'return']
  },
  {
    id: 'code-2',
    title: 'Top 3 Highest-Paid Employees per Department',
    language: 'SQL',
    topic: 'SQL / Window Functions',
    difficulty: 'Intermediate',
    description:
      'Write a SQL query using a Common Table Expression (CTE) and `DENSE_RANK()` to find employees who earn one of the top 3 unique salaries in each department.',
    examples: 'Columns: Employee(id, name, salary, departmentId), Department(id, name)\nOutput: Department, Employee, Salary',
    constraints: 'Handle ties using DENSE_RANK() so equal salaries share the same rank.',
    complexity: 'Time: O(n log n) sort partition | Space: O(n)',
    starterCode: `WITH RankedSalaries AS (\n  SELECT \n    d.name AS Department,\n    e.name AS Employee,\n    e.salary AS Salary,\n    DENSE_RANK() OVER (PARTITION BY e.departmentId ORDER BY e.salary DESC) AS rnk\n  FROM Employee e\n  JOIN Department d ON e.departmentId = d.id\n)\nSELECT Department, Employee, Salary\nFROM RankedSalaries\nWHERE rnk <= 3;`,
    solution: `WITH RankedSalaries AS (\n  SELECT \n    d.name AS Department,\n    e.name AS Employee,\n    e.salary AS Salary,\n    DENSE_RANK() OVER (\n      PARTITION BY e.departmentId \n      ORDER BY e.salary DESC\n    ) AS rnk\n  FROM Employee e\n  JOIN Department d ON e.departmentId = d.id\n)\nSELECT Department, Employee, Salary\nFROM RankedSalaries\nWHERE rnk <= 3;`,
    explanation:
      '`PARTITION BY e.departmentId` resets the ranking per department, while `DENSE_RANK()` ensures tied top salaries do not skip rank numbers.',
    keywords: ['dense_rank', 'partition by', 'where']
  },
  {
    id: 'code-3',
    title: 'Valid Parentheses Stack Validator',
    language: 'JavaScript',
    topic: 'DSA / Stacks',
    difficulty: 'Beginner',
    description:
      'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string has valid, properly nested brackets.',
    examples: 'Input: s = "({[]})"\nOutput: true\n\nInput: s = "([)]"\nOutput: false',
    constraints: '1 <= s.length <= 10^4',
    complexity: 'Time: O(n) | Space: O(n) stack',
    starterCode: `function isValid(s) {\n  const stack = [];\n  const map = { ')': '(', '}': '{', ']': '[' };\n  for (const ch of s) {\n    if (map[ch]) {\n      if (stack.pop() !== map[ch]) return false;\n    } else {\n      stack.push(ch);\n    }\n  }\n  return stack.length === 0;\n}`,
    solution: `function isValid(s) {\n  const stack = [];\n  const pairs = { ')': '(', '}': '{', ']': '[' };\n  for (const ch of s) {\n    if (pairs[ch]) {\n      if (stack.pop() !== pairs[ch]) return false;\n    } else {\n      stack.push(ch);\n    }\n  }\n  return stack.length === 0;\n}`,
    explanation:
      'Push opening brackets onto a LIFO stack. Whenever a closing bracket appears, pop the top element and verify it matches the expected opening pair.',
    keywords: ['stack', 'push', 'pop']
  },
  {
    id: 'code-4',
    title: 'Binary Search in Rotated Sorted Array',
    language: 'C++',
    topic: 'Algorithms / Binary Search',
    difficulty: 'Intermediate',
    description:
      'Given an integer array `nums` sorted in ascending order (with distinct values) that has been rotated at an unknown pivot, return the index of `target` in O(log n) runtime, or -1 if not found.',
    examples: 'Input: nums = [4,5,6,7,0,1,2], target = 0\nOutput: 4',
    constraints: '1 <= nums.length <= 5000 | Must achieve O(log n) time complexity.',
    complexity: 'Time: O(log n) | Space: O(1)',
    starterCode: `int searchRotated(vector<int>& nums, int target) {\n    int left = 0, right = nums.size() - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[left] <= nums[mid]) {\n            if (target >= nums[left] && target < nums[mid]) right = mid - 1;\n            else left = mid + 1;\n        } else {\n            if (target > nums[mid] && target <= nums[right]) left = mid + 1;\n            else right = mid - 1;\n        }\n    }\n    return -1;\n}`,
    solution: `int searchRotated(vector<int>& nums, int target) {\n    int left = 0, right = nums.size() - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[left] <= nums[mid]) {\n            if (target >= nums[left] && target < nums[mid]) right = mid - 1;\n            else left = mid + 1;\n        } else {\n            if (target > nums[mid] && target <= nums[right]) left = mid + 1;\n            else right = mid - 1;\n        }\n    }\n    return -1;\n}`,
    explanation:
      'At every midpoint in a rotated sorted array, at least one half (`[left..mid]` or `[mid..right]`) is guaranteed to be strictly sorted. Check if `target` lies within the sorted half to discard half the search space each iteration.',
    keywords: ['mid', 'left', 'right']
  },
  {
    id: 'code-5',
    title: 'Longest Substring Without Repeating Characters',
    language: 'Java',
    topic: 'DSA / Sliding Window',
    difficulty: 'Advanced',
    description:
      'Given a string `s`, find the length of the longest contiguous substring without duplicate characters.',
    examples: 'Input: s = "abcabcbb"\nOutput: 3 ("abc")',
    constraints: '0 <= s.length <= 5 * 10^4',
    complexity: 'Time: O(n) sliding window | Space: O(min(n, charset))',
    starterCode: `public int lengthOfLongestSubstring(String s) {\n    Map<Character, Integer> lastSeen = new HashMap<>();\n    int maxLen = 0, left = 0;\n    for (int right = 0; right < s.length(); right++) {\n        char c = s.charAt(right);\n        if (lastSeen.containsKey(c)) {\n            left = Math.max(left, lastSeen.get(c) + 1);\n        }\n        lastSeen.put(c, right);\n        maxLen = Math.max(maxLen, right - left + 1);\n    }\n    return maxLen;\n}`,
    solution: `public int lengthOfLongestSubstring(String s) {\n    Map<Character, Integer> lastSeen = new HashMap<>();\n    int maxLen = 0, left = 0;\n    for (int right = 0; right < s.length(); right++) {\n        char c = s.charAt(right);\n        if (lastSeen.containsKey(c)) {\n            left = Math.max(left, lastSeen.get(c) + 1);\n        }\n        lastSeen.put(c, right);\n        maxLen = Math.max(maxLen, right - left + 1);\n    }\n    return maxLen;\n}`,
    explanation:
      'Maintain a dynamic `[left, right]` window and a map of each character’s most recent index. When a duplicate appears inside the active window, jump `left` past the previous occurrence.',
    keywords: ['left', 'right', 'max']
  }
];

// ============================================================================
// 5. COMPANY-BASED INTERVIEW PREPARATION GUIDES (COMMUNITY-STYLE SAMPLES)
// ============================================================================

const COMPANY_GUIDES = [
  {
    id: 'bd-tech',
    name: 'Bangladesh Leading Tech & FinTech (bKash, Pathao, Brain Station 23, Enosis)',
    region: 'Dhaka, Bangladesh',
    badge: 'Top BUBT Hiring Destination',
    overview:
      'Leading Dhaka software exporters and digital financial platforms evaluate strong core fundamentals (OOP, SQL, Data Structures, REST APIs) alongside clean communication and practical project ownership.',
    roles: ['Software Engineer', 'Full Stack Developer', 'Data Analyst', 'QA Engineer', 'Business Analyst'],
    stages: ['1. CV & GitHub Screen', '2. Written / Online Coding & SQL Test', '3. Technical Panel Interview', '4. HR & Culture Fit'],
    commonTopics: ['SQL Joins & Indexing', 'OOP & SOLID Principles', 'REST API Design', 'Time Complexity', 'BUBT Capstone Walkthrough'],
    checklist: [
      'Prepare a 3-minute walkthrough of your BUBT thesis/capstone project',
      'Revise SQL INNER/LEFT JOINs, GROUP BY, and basic normalization',
      'Practice 25 core array, string, and hash-map coding problems'
    ],
    sampleQuestions: [
      'Explain the difference between INNER JOIN and LEFT JOIN with a transaction table example.',
      'How do you secure a REST API against unauthorized access?',
      'Walk us through a bug you debugged in your final-year project.'
    ]
  },
  {
    id: 'bd-corp',
    name: 'Bangladesh Engineering & Corporate Leaders (Walton, Square, Summit, MGH)',
    region: 'Dhaka & Industrial Hubs',
    badge: 'EEE / CE / TE / BBA Core',
    overview:
      'Major Bangladeshi manufacturing, power, infrastructure, and FMCG conglomerates recruit BUBT EEE, Civil, Textile, and BBA graduates for management trainee and engineering roles.',
    roles: ['Electrical Engineer', 'Site Engineer', 'Industrial Engineer', 'Management Trainee', 'Financial Analyst'],
    stages: ['1. Aptitude & Analytical MCQ', '2. Technical / Case Assessment', '3. Department Head Panel', '4. Executive HR Interview'],
    commonTopics: ['BNBC / IEC / ISO Standards', 'Lean Manufacturing & KPIs', 'Financial Ratios & Excel', 'Safety & Quality Control'],
    checklist: [
      'Review core domain standards (BNBC 2020, IEEE/IEC, AQL 2.5, or IFRS basics)',
      'Prepare STAR stories demonstrating leadership in BUBT clubs or lab teams',
      'Practice numerical & analytical aptitude speed tests'
    ],
    sampleQuestions: [
      'How do you balance cost, quality, and deadline constraints on a live project?',
      'Explain how you use Excel or analytical tools to track operational KPIs.',
      'Describe a time you resolved a disagreement inside a project team.'
    ]
  },
  {
    id: 'google',
    name: 'Google',
    region: 'Global',
    badge: 'Community-Style Prep Guide',
    overview:
      'Evaluates algorithmic problem-solving, clean code readability, system scalability, and "Googleyness" (collaborative humility and navigating ambiguity).',
    roles: ['Software Engineer', 'Data Scientist', 'Cloud Engineer', 'AI Engineer'],
    stages: ['1. Online Assessment', '2. Technical Phone Screen', '3. 4x Onsite/Virtual Rounds (DSA + System Design)', '4. Hiring Committee'],
    commonTopics: ['Graphs & Dynamic Programming', 'Trees & Hash Maps', 'Big-O Optimization', 'Distributed Systems', 'Behavioral Leadership'],
    checklist: [
      'Communicate thought process aloud before writing code',
      'Always analyze Time & Space complexity and test edge cases',
      'Prepare structured STAR stories around ambiguity and teamwork'
    ],
    sampleQuestions: [
      'Design an autocomplete search suggestion service for millions of queries.',
      'Find the shortest path in a weighted graph with dynamic edge updates.',
      'Tell me about a time you influenced a team decision without formal authority.'
    ]
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    region: 'Global',
    badge: 'Community-Style Prep Guide',
    overview:
      'Focuses on growth mindset, clean object-oriented & modular design, practical debugging, and customer-obsessed product engineering.',
    roles: ['Software Engineer', 'Full Stack Developer', 'Cloud Engineer', 'Data Analyst'],
    stages: ['1. Recruiter & Coding Screen', '2. 3–4 Technical & Design Loops', '3. As-Appropriate (AA) Final Round'],
    commonTopics: ['Trees, Linked Lists & Strings', 'OOP & Design Patterns', 'Cloud Architecture (Azure)', 'API Reliability'],
    checklist: [
      'Demonstrate growth mindset—show how you learn from feedback',
      'Write clean, modular helper functions rather than monolithic blocks',
      'Review basic cloud scalability and caching concepts'
    ],
    sampleQuestions: [
      'How would you design a collaborative document version-history system?',
      'Implement an LRU Cache with O(1) get and put operations.',
      'Describe a project where user feedback changed your technical design.'
    ]
  },
  {
    id: 'amazon',
    name: 'Amazon',
    region: 'Global',
    badge: 'Community-Style Prep Guide',
    overview:
      'Heavily anchors every round on Amazon’s Leadership Principles (Customer Obsession, Ownership, Dive Deep, Deliver Results) paired with practical DSA & system design.',
    roles: ['Software Development Engineer', 'Business Analyst', 'DevOps Engineer', 'Supply Chain Analyst'],
    stages: ['1. Online Coding + Work Style Assessment', '2. Phone Screen', '3. 4–5 Loop Rounds (incl. Bar Raiser)'],
    commonTopics: ['Leadership Principles STAR Stories', 'Sliding Window & Trees', 'Scalable Microservices', 'Data-Driven Metrics'],
    checklist: [
      'Prepare 2 quantified STAR stories per core Leadership Principle',
      'Include hard metrics in every behavioral Result statement',
      'Practice clean, edge-case-safe coding under 35-minute timers'
    ],
    sampleQuestions: [
      'Tell me about a time you took ownership of an issue outside your assigned scope.',
      'Design a high-throughput order tracking notification pipeline.',
      'Describe a time you had to make a fast decision with only 70% of the data.'
    ]
  },
  {
    id: 'meta',
    name: 'Meta',
    region: 'Global',
    badge: 'Community-Style Prep Guide',
    overview:
      'Emphasizes high-velocity coding execution (often 2 problems in 45 minutes), product architecture sense, and data-informed impact.',
    roles: ['Frontend Developer', 'Software Engineer', 'Machine Learning Engineer', 'Data Scientist'],
    stages: ['1. Technical Coding Screen', '2. 2x Coding + 1x Product/System Design + 1x Behavioral'],
    commonTopics: ['Arrays, Strings & Graphs', 'React & Frontend Performance', 'Newsfeed / Ranking Architecture', 'Product Metrics'],
    checklist: [
      'Practice solving medium coding problems cleanly in 18–20 minutes each',
      'Dry-run your code manually with a small test case before finishing',
      'Connect technical choices to user engagement and latency metrics'
    ],
    sampleQuestions: [
      'Design a real-time live reactions & comment feed for a global social app.',
      'Merge overlapping intervals and return the minimal disjoint schedule.',
      'Tell me about a time you shipped an MVP quickly and iterated from metrics.'
    ]
  },
  {
    id: 'ibm-oracle-accenture',
    name: 'IBM, Samsung, Oracle & Accenture',
    region: 'Global & Regional R&D',
    badge: 'Community-Style Prep Guide',
    overview:
      'Global enterprise technology and consulting leaders (including Samsung R&D Institute Bangladesh) assess core computer science/engineering fundamentals, SQL/database depth, and structured consulting problem-solving.',
    roles: ['Software Engineer', 'Database Administrator', 'Embedded Systems Engineer', 'Business Analyst'],
    stages: ['1. Cognitive & Coding Aptitude', '2. Core Technical & Domain Interview', '3. Managerial & HR Round'],
    commonTopics: ['C/C++/Java Memory & Pointers', 'Relational DBs & ACID', 'Enterprise Consulting Cases', 'Agile Delivery'],
    checklist: [
      'Revise Operating Systems, DBMS ACID properties, and Networking basics',
      'For Samsung R&D: practice C/C++ pointers, recursion, and graph traversal',
      'For Accenture/IBM: practice structured client case communication'
    ],
    sampleQuestions: [
      'Explain ACID properties in relational databases and when isolation levels matter.',
      'Compare stack vs. heap memory allocation in C++ / Java.',
      'How would you help a legacy retail client migrate to a cloud analytics platform?'
    ]
  }
];

// ============================================================================
// 6. TRANSPARENT DEMO RULE-BASED ANSWER EVALUATOR (API-READY ARCHITECTURE)
// ============================================================================

const evaluateWrittenAnswer = (userText, question) => {
  const clean = (userText || '').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  if (wordCount < 8) {
    return {
      overall: 28,
      breakdown: {
        relevance: 35,
        technicalAccuracy: 25,
        clarity: 30,
        completeness: 20,
        communication: 30
      },
      strengths: ['Attempted the prompt directly.'],
      weaknesses: [
        'Response is too brief (under 8 words) to demonstrate depth or concrete examples.',
        'Missing role-specific terminology and measurable outcomes.'
      ],
      suggestions: [
        'Aim for 50–120 words structured into Context → Technical/Domain Action → Measurable Result.',
        `Incorporate key concepts such as: ${question.relatedSkills.join(', ')}.`
      ]
    };
  }

  const lower = clean.toLowerCase();
  const matchedKeywords = question.relatedSkills.filter((sk) =>
    lower.includes(sk.toLowerCase().split(' ')[0])
  );
  const hasStructure =
    /\b(first|second|situation|task|action|result|because|therefore|for example|project|bubt|improved|reduced|increased)\b/i.test(
      clean
    );
  const hasMetrics = /\d+%|\d+\s*(hours|days|weeks|users|rows|times|x)/i.test(clean);

  const lengthScore = Math.min(96, 48 + Math.min(48, Math.floor(wordCount * 0.65)));
  const keywordScore = Math.min(98, 52 + matchedKeywords.length * 16);
  const clarityScore = hasStructure ? Math.min(95, 76 + Math.floor(wordCount / 12)) : 64;
  const completenessScore = Math.min(
    96,
    50 + matchedKeywords.length * 12 + (hasMetrics ? 18 : 0) + (wordCount >= 45 ? 14 : 0)
  );
  const commScore = Math.min(95, hasStructure ? 82 : 68);

  const overall = Math.round(
    (lengthScore + keywordScore + clarityScore + completenessScore + commScore) / 5
  );

  const strengths = [];
  if (wordCount >= 40) strengths.push('Solid explanation length with clear supporting context.');
  if (matchedKeywords.length > 0)
    strengths.push(`Incorporated relevant domain terms (${matchedKeywords.join(', ')}).`);
  if (hasStructure) strengths.push('Used logical transition markers that make the answer easy to follow.');
  if (hasMetrics) strengths.push('Included concrete numbers/metrics to substantiate impact.');
  if (strengths.length === 0) strengths.push('Clear, readable sentence structure.');

  const weaknesses = [];
  if (matchedKeywords.length < 2)
    weaknesses.push(`Could reference more role-specific concepts (${question.relatedSkills.join(', ')}).`);
  if (!hasMetrics)
    weaknesses.push('No quantified metric found—adding percentages, time saved, or scale strengthens credibility.');
  if (wordCount < 35)
    weaknesses.push('Slightly short; expanding on "how" and "why" will boost completeness.');

  const suggestions = [
    `Verify that you covered all expected points: ${question.expectedPoints.join(' • ')}.`,
    'End with a 1-sentence takeaway linking your answer back to team or business value.'
  ];

  return {
    overall,
    breakdown: {
      relevance: lengthScore,
      technicalAccuracy: keywordScore,
      clarity: clarityScore,
      completeness: completenessScore,
      communication: commScore
    },
    strengths,
    weaknesses,
    suggestions
  };
};

// ============================================================================
// 7. LIGHTWEIGHT THREE.JS NEURAL ORB COMPONENT (WITH SAFE FALLBACK)
// ============================================================================

const HeroThreeVisual = ({ darkMode }) => {
  const mountRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    let frameId;
    try {
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 320;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 4.6;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      // Outer Wireframe Icosahedron
      const outerGeo = new THREE.IcosahedronGeometry(1.45, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: darkMode ? 0x8b5cf6 : 0x6d28d9,
        wireframe: true,
        transparent: true,
        opacity: 0.45
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      group.add(outerMesh);

      // Inner Glowing Octahedron Core
      const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        wireframe: true,
        transparent: true,
        opacity: 0.75
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      group.add(innerMesh);

      // Orbiting Particle Ring
      const particleCount = 90;
      const posArray = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2;
        const radius = 1.9 + (i % 3) * 0.18;
        posArray[i * 3] = Math.cos(angle) * radius;
        posArray[i * 3 + 1] = Math.sin(angle * 2) * 0.45;
        posArray[i * 3 + 2] = Math.sin(angle) * radius;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.055,
        transparent: true,
        opacity: 0.85
      });
      const particles = new THREE.Points(pGeo, pMat);
      group.add(particles);

      const animate = () => {
        if (!prefersReducedMotion) {
          outerMesh.rotation.y += 0.004;
          outerMesh.rotation.x += 0.002;
          innerMesh.rotation.y -= 0.007;
          particles.rotation.y += 0.003;
        }
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };
      animate();

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 320;
        const h = container.clientHeight || 320;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        if (frameId) cancelAnimationFrame(frameId);
        outerGeo.dispose();
        outerMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        pGeo.dispose();
        pMat.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglSupported(false);
    }
  }, [darkMode, prefersReducedMotion]);

  if (!webglSupported) {
    return (
      <div className="w-64 h-64 mx-auto rounded-full bg-gradient-to-tr from-violet-600/30 via-blue-500/20 to-cyan-400/30 border border-cyan-400/40 flex items-center justify-center">
        <Sparkles className="w-14 h-14 text-cyan-400" />
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-64 sm:h-72 mx-auto" />;
};

// ============================================================================
// 8. REUSABLE UI HELPERS & NAVIGATION CONSTANTS
// ============================================================================

const DeptIcon = ({ name, className = 'w-6 h-6' }) => {
  const map = {
    Cpu,
    Zap,
    Building2,
    Scissors,
    Briefcase,
    Calculator,
    TrendingUp,
    Sparkles,
    Layers,
    BarChart3,
    BookOpen,
    Scale,
    PieChart
  };
  const Comp = map[name] || GraduationCap;
  return <Comp className={className} />;
};

const AnimatedNumber = ({ value, suffix = '' }) => {
  const [display, setDisplay] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    let current = 0;
    const steps = 32;
    const stepVal = value / steps;
    const timer = setInterval(() => {
      current += stepVal;
      if (current >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(current));
      }
    }, 22);
    return () => clearInterval(timer);
  }, [value, prefersReducedMotion]);

  return (
    <span>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

const NAV_TABS = [
  { id: 'home', label: 'Home' },
  { id: 'departments', label: 'Departments' },
  { id: 'jobs', label: 'Explore Jobs' },
  { id: 'preparation', label: 'Interview Prep' },
  { id: 'question-bank', label: 'Question Bank' },
  { id: 'quiz', label: 'Quiz Practice' },
  { id: 'coding', label: 'Coding Practice' },
  { id: 'companies', label: 'Companies' },
  { id: 'assistant', label: 'AI Assistant' },
  { id: 'progress', label: 'My Progress' }
];

const WEEKLY_ACTIVITY_DATA = [
  { day: 'Sat', questions: 6, quizScore: 74 },
  { day: 'Sun', questions: 9, quizScore: 78 },
  { day: 'Mon', questions: 12, quizScore: 82 },
  { day: 'Tue', questions: 8, quizScore: 80 },
  { day: 'Wed', questions: 15, quizScore: 86 },
  { day: 'Thu', questions: 11, quizScore: 84 },
  { day: 'Fri', questions: 14, quizScore: 90 }
];

const CATEGORY_ACCURACY_DATA = [
  { category: 'Technical', accuracy: 82 },
  { category: 'HR & Fit', accuracy: 90 },
  { category: 'Behavioral', accuracy: 85 },
  { category: 'Aptitude', accuracy: 76 },
  { category: 'Role Cases', accuracy: 80 }
];

// ============================================================================
// 9. MAIN APPLICATION COMPONENT (INTERVIEWPRO AI — SINGLE FILE SPA)
// ============================================================================

export default function App() {
  // Primary View State: 'home' | 'departments' | 'jobs' | 'job-details' | 'preparation' | 'question-bank' | 'quiz' | 'coding' | 'companies' | 'assistant' | 'progress'
  const [activeTab, setActiveTab] = useState('home');

  // Theme State (Dark default, persisted)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('ip_ai_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Departments State (Editable + Persisted)
  const [departments, setDepartments] = useState(() => {
    try {
      const saved = localStorage.getItem('ip_ai_departments');
      return saved ? JSON.parse(saved) : INITIAL_DEPARTMENTS;
    } catch {
      return INITIAL_DEPARTMENTS;
    }
  });
  const [deptSearch, setDeptSearch] = useState('');
  const [deptFacultyFilter, setDeptFacultyFilter] = useState('All');
  const [selectedDeptId, setSelectedDeptId] = useState('cse');
  const [deptModalOpen, setDeptModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);

  // Build full 82-role dataset dynamically from departments
  const allJobs = useMemo(() => buildAllJobsMap(departments), [departments]);

  // Selected Job Role State
  const [selectedJobId, setSelectedJobId] = useState('cse-software-engineer');
  const selectedJob = useMemo(
    () => allJobs.find((j) => j.id === selectedJobId) || allJobs[0],
    [allJobs, selectedJobId]
  );

  // Job Explorer Filters
  const [jobSearch, setJobSearch] = useState('');
  const [jobDifficultyFilter, setJobDifficultyFilter] = useState('All');
  const [savedJobIds, setSavedJobIds] = useState(() => {
    try {
      const saved = localStorage.getItem('ip_ai_saved_jobs');
      return saved ? JSON.parse(saved) : ['cse-software-engineer', 'cse-data-analyst'];
    } catch {
      return ['cse-software-engineer', 'cse-data-analyst'];
    }
  });

  // 10 Preparation Modules State
  const [selectedModuleId, setSelectedModuleId] = useState('mod-1');
  const [completedModuleIds, setCompletedModuleIds] = useState(() => {
    try {
      const saved = localStorage.getItem('ip_ai_completed_modules');
      return saved ? JSON.parse(saved) : ['mod-1', 'mod-2'];
    } catch {
      return ['mod-1', 'mod-2'];
    }
  });

  // Question Bank & Solve Answer Studio State
  const [qCategoryFilter, setQCategoryFilter] = useState('All');
  const [qDifficultyFilter, setQDifficultyFilter] = useState('All');
  const [qSearch, setQSearch] = useState('');
  const [expandedQuestionId, setExpandedQuestionId] = useState(null);
  const [activeSolverIndex, setActiveSolverIndex] = useState(0);
  const [writtenAnswer, setWrittenAnswer] = useState('');
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [showSampleInSolver, setShowSampleInSolver] = useState(false);

  const [practicedQuestionIds, setPracticedQuestionIds] = useState(() => {
    try {
      const saved = localStorage.getItem('ip_ai_practiced_q');
      return saved ? JSON.parse(saved) : ['cse-software-engineer-q1', 'cse-software-engineer-q2'];
    } catch {
      return ['cse-software-engineer-q1', 'cse-software-engineer-q2'];
    }
  });

  const [savedQuestionIds, setSavedQuestionIds] = useState(() => {
    try {
      const saved = localStorage.getItem('ip_ai_saved_q');
      return saved ? JSON.parse(saved) : ['cse-software-engineer-q1'];
    } catch {
      return ['cse-software-engineer-q1'];
    }
  });

  // Quiz & MCQ Practice Engine State
  const [quizTopicFilter, setQuizTopicFilter] = useState('All');
  const [quizDifficultyFilter, setQuizDifficultyFilter] = useState('All');
  const [quizCountSetting, setQuizCountSetting] = useState(10);
  const [quizMinutesSetting, setQuizMinutesSetting] = useState(10);
  const [quizPhase, setQuizPhase] = useState('setup'); // 'setup' | 'active' | 'results'
  const [activeQuizQuestions, setActiveQuizQuestions] = useState([]);
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [userQuizAnswers, setUserQuizAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [quizTimeTaken, setQuizTimeTaken] = useState(0);
  const [quizHistory, setQuizHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('ip_ai_quiz_history');
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: 'qh-1',
              jobTitle: 'Software Engineer',
              score: 8,
              total: 10,
              percent: 80,
              date: 'Nov 28, 2026'
            }
          ];
    } catch {
      return [];
    }
  });

  // Coding Interview Practice State
  const [codingLangFilter, setCodingLangFilter] = useState('All');
  const [codingDiffFilter, setCodingDiffFilter] = useState('All');
  const [selectedCodingId, setSelectedCodingId] = useState('code-1');
  const [userCodeMap, setUserCodeMap] = useState({});
  const [showCodeSolution, setShowCodeSolution] = useState(false);
  const [codeCheckOutput, setCodeCheckOutput] = useState(null);
  const [solvedCodingIds, setSolvedCodingIds] = useState(() => {
    try {
      const saved = localStorage.getItem('ip_ai_solved_code');
      return saved ? JSON.parse(saved) : ['code-1'];
    } catch {
      return ['code-1'];
    }
  });

  // Company Prep State
  const [selectedCompanyId, setSelectedCompanyId] = useState('bd-tech');

  // AI Interview Assistant State
  const [assistantMessages, setAssistantMessages] = useState([
    {
      id: 'init-1',
      sender: 'ai',
      text: `Assalamu Alaikum! I am your INTERVIEWPRO AI study coach for BUBT students. Currently selected role: ${'Software Engineer'} (CSE). Ask me how to prepare, explain SQL joins, practice STAR answers, or generate a 4-week preparation plan.`
    }
  ]);
  const [assistantInput, setAssistantInput] = useState('');

  // Personal Goals State
  const [personalGoals, setPersonalGoals] = useState(() => {
    try {
      const saved = localStorage.getItem('ip_ai_goals');
      return saved
        ? JSON.parse(saved)
        : [
            { id: 'g1', text: 'Complete 5 Interview Preparation Modules', done: true },
            { id: 'g2', text: 'Score 80%+ on Role Technical & HR Quiz', done: false },
            { id: 'g3', text: 'Write & evaluate 10 written interview answers', done: false }
          ];
    } catch {
      return [];
    }
  });
  const [newGoalText, setNewGoalText] = useState('');

  // Persist states to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ip_ai_theme', darkMode ? 'dark' : 'light');
      localStorage.setItem('ip_ai_departments', JSON.stringify(departments));
      localStorage.setItem('ip_ai_saved_jobs', JSON.stringify(savedJobIds));
      localStorage.setItem('ip_ai_completed_modules', JSON.stringify(completedModuleIds));
      localStorage.setItem('ip_ai_practiced_q', JSON.stringify(practicedQuestionIds));
      localStorage.setItem('ip_ai_saved_q', JSON.stringify(savedQuestionIds));
      localStorage.setItem('ip_ai_quiz_history', JSON.stringify(quizHistory));
      localStorage.setItem('ip_ai_solved_code', JSON.stringify(solvedCodingIds));
      localStorage.setItem('ip_ai_goals', JSON.stringify(personalGoals));
    } catch {}
  }, [
    darkMode,
    departments,
    savedJobIds,
    completedModuleIds,
    practicedQuestionIds,
    savedQuestionIds,
    quizHistory,
    solvedCodingIds,
    personalGoals
  ]);

  // Quiz Countdown Timer Effect
  useEffect(() => {
    if (quizPhase !== 'active') return;
    if (secondsLeft <= 0) {
      handleSubmitQuiz();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [quizPhase, secondsLeft]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const switchView = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ============================================================================
  // 10. DERIVED DATA FOR CURRENTLY SELECTED DEPARTMENT & JOB ROLE
  // ============================================================================

  const selectedDeptObj = useMemo(
    () => departments.find((d) => d.id === selectedDeptId) || departments[0],
    [departments, selectedDeptId]
  );

  const filteredDepartments = useMemo(() => {
    return departments.filter((d) => {
      const matchFaculty = deptFacultyFilter === 'All' || d.faculty === deptFacultyFilter;
      const q = deptSearch.toLowerCase();
      const matchSearch =
        d.name.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.popularRoles.some((r) => r.toLowerCase().includes(q));
      return matchFaculty && matchSearch;
    });
  }, [departments, deptFacultyFilter, deptSearch]);

  const filteredJobs = useMemo(() => {
    return allJobs.filter((job) => {
      const matchDept = selectedDeptId === 'all' || job.deptId === selectedDeptId;
      const matchDiff = jobDifficultyFilter === 'All' || job.difficulty === jobDifficultyFilter;
      const q = jobSearch.toLowerCase();
      const matchSearch =
        job.title.toLowerCase().includes(q) ||
        job.deptCode.toLowerCase().includes(q) ||
        job.tools.some((t) => t.toLowerCase().includes(q));
      return matchDept && matchDiff && matchSearch;
    });
  }, [allJobs, selectedDeptId, jobDifficultyFilter, jobSearch]);

  // 10 Dynamic Questions for the Selected Job Role
  const currentJobQuestions = useMemo(() => generateQuestionsForJob(selectedJob), [selectedJob]);

  const filteredJobQuestions = useMemo(() => {
    return currentJobQuestions.filter((q) => {
      const matchCat = qCategoryFilter === 'All' || q.category === qCategoryFilter;
      const matchDiff = qDifficultyFilter === 'All' || q.difficulty === qDifficultyFilter;
      const searchLower = qSearch.toLowerCase();
      const matchSearch =
        q.title.toLowerCase().includes(searchLower) ||
        q.description.toLowerCase().includes(searchLower) ||
        q.relatedSkills.some((s) => s.toLowerCase().includes(searchLower));
      return matchCat && matchDiff && matchSearch;
    });
  }, [currentJobQuestions, qCategoryFilter, qDifficultyFilter, qSearch]);

  const activeSolverQuestion =
    currentJobQuestions[activeSolverIndex] || currentJobQuestions[0];

  // 10 Dynamic MCQs for the Selected Job Role
  const currentJobMcqs = useMemo(() => generateMcqsForJob(selectedJob), [selectedJob]);

  // Coding Problems Filtered
  const filteredCodingProblems = useMemo(() => {
    return CODING_PROBLEMS.filter((p) => {
      const matchLang = codingLangFilter === 'All' || p.language === codingLangFilter;
      const matchDiff = codingDiffFilter === 'All' || p.difficulty === codingDiffFilter;
      return matchLang && matchDiff;
    });
  }, [codingLangFilter, codingDiffFilter]);

  const activeCodingProblem =
    CODING_PROBLEMS.find((p) => p.id === selectedCodingId) || CODING_PROBLEMS[0];

  const activeCompany =
    COMPANY_GUIDES.find((c) => c.id === selectedCompanyId) || COMPANY_GUIDES[0];

  const activeModule =
    PREPARATION_MODULES.find((m) => m.id === selectedModuleId) || PREPARATION_MODULES[0];

  // Analytics Metrics
  const moduleCompletionPct = Math.round(
    (completedModuleIds.length / PREPARATION_MODULES.length) * 100
  );
  const quizAveragePct = useMemo(() => {
    if (!quizHistory.length) return 0;
    const sum = quizHistory.reduce((acc, item) => acc + item.percent, 0);
    return Math.round(sum / quizHistory.length);
  }, [quizHistory]);

  const overallReadinessScore = Math.min(
    100,
    Math.round(
      moduleCompletionPct * 0.4 +
        quizAveragePct * 0.35 +
        Math.min(25, practicedQuestionIds.length * 2.5)
    )
  );

  const radarSkillsData = useMemo(
    () => [
      { subject: 'Modules', score: moduleCompletionPct },
      { subject: 'Quiz Avg', score: quizAveragePct || 65 },
      { subject: 'HR & STAR', score: completedModuleIds.includes('mod-4') ? 90 : 62 },
      { subject: 'Tech Depth', score: Math.min(95, 55 + practicedQuestionIds.length * 4) },
      { subject: 'Coding/SQL', score: Math.min(95, 50 + solvedCodingIds.length * 12) },
      { subject: 'CV Ready', score: completedModuleIds.includes('mod-9') ? 88 : 60 }
    ],
    [moduleCompletionPct, quizAveragePct, completedModuleIds, practicedQuestionIds.length, solvedCodingIds.length]
  );

  // ============================================================================
  // 11. QUIZ & AI ASSISTANT HANDLERS
  // ============================================================================

  const handleStartQuiz = () => {
    let pool = currentJobMcqs.filter((m) => {
      const matchTopic = quizTopicFilter === 'All' || m.type === quizTopicFilter;
      const matchDiff = quizDifficultyFilter === 'All' || m.difficulty === quizDifficultyFilter;
      return matchTopic && matchDiff;
    });
    if (pool.length === 0) pool = currentJobMcqs;
    const selected = pool.slice(0, Math.min(quizCountSetting, pool.length));
    setActiveQuizQuestions(selected);
    setCurrentQuizIdx(0);
    setUserQuizAnswers({});
    setSecondsLeft(quizMinutesSetting * 60);
    setQuizPhase('active');
  };

  const handleSubmitQuiz = () => {
    const total = activeQuizQuestions.length;
    let correct = 0;
    activeQuizQuestions.forEach((q, idx) => {
      if (userQuizAnswers[idx] === q.correctIndex) correct += 1;
    });
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    const elapsed = Math.max(5, quizMinutesSetting * 60 - secondsLeft);
    setQuizTimeTaken(elapsed);
    setQuizPhase('results');
    setQuizHistory((prev) => [
      {
        id: `qh-${Date.now()}`,
        jobTitle: selectedJob.title,
        score: correct,
        total,
        percent,
        date: 'Today'
      },
      ...prev
    ]);
    showToast(`Quiz Submitted! Score: ${correct}/${total} (${percent}%)`);
  };

  const handleSendAssistantMessage = (presetPrompt) => {
    const text = (presetPrompt ?? assistantInput).trim();
    if (!text) return;

    setAssistantMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text }]);
    if (!presetPrompt) setAssistantInput('');

    const q = text.toLowerCase();
    let reply = '';

    if (q.includes('tell me about yourself')) {
      reply = `Use the 3-Part Formula for ${selectedJob.title} (${selectedJob.deptCode}):\n1. PRESENT: "I am a ${selectedJob.deptName} graduate from BUBT specializing in ${selectedJob.tools.slice(0, 2).join(' and ')}."\n2. PAST: "In my final-year project, I built a practical solution using ${selectedJob.tools[0]} that improved accuracy and workflow speed."\n3. FUTURE: "I am excited to bring this structured problem-solving mindset to your ${selectedJob.title} team."`;
    } else if (q.includes('sql') || q.includes('join')) {
      reply = `SQL Joins Quick Interview Guide:\n• INNER JOIN: Returns only rows with matching keys in both tables.\n• LEFT JOIN: Returns all rows from the left table + matched rows from the right (NULL if unmatched)—essential for finding "customers with zero orders".\n• Pro Tip: Always mention indexing on join keys to prevent full table scans!`;
    } else if (q.includes('star')) {
      reply = `STAR Method Blueprint:\n• S (Situation - 15%): Brief context (e.g., BUBT final-year capstone or internship).\n• T (Task - 15%): Your specific responsibility or deadline.\n• A (Action - 50%): Step-by-step actions YOU took using ${selectedJob.tools[0]}.\n• R (Result - 20%): Quantified impact (e.g., "reduced processing time by 35%").`;
    } else if (q.includes('10 hr') || q.includes('hr interview')) {
      reply = `Top 10 HR Interview Questions to Master:\n1. Tell me about yourself.\n2. Why did you choose ${selectedJob.deptCode} at BUBT?\n3. What are your top 2 strengths for a ${selectedJob.title}?\n4. What is your biggest growth area/weakness?\n5. Describe a team conflict and how you resolved it.\n6. Why do you want to join our company?\n7. Tell me about a failure and what you learned.\n8. How do you handle tight deadlines?\n9. Where do you see yourself in 3 years?\n10. What are your salary expectations?`;
    } else if (q.includes('plan') || q.includes('4-week') || q.includes('prepare')) {
      reply = `4-Week BUBT Preparation Plan for ${selectedJob.title}:\n• Week 1: Complete Modules 01–03 & revise ${selectedJob.tools.slice(0, 2).join(', ')} fundamentals.\n• Week 2: Solve all 10 role questions in the Question Bank using the Answer Evaluator.\n• Week 3: Take 3 timed MCQs in Quiz Practice (aim for 80%+) & polish your BUBT capstone walkthrough.\n• Week 4: Complete Module 10 Final Simulation & review Company-Based Prep guides.`;
    } else if (q.includes('improve')) {
      reply = `To upgrade any interview answer immediately:\n1. Lead with the conclusion first (BLUF principle).\n2. Name the exact tool or framework (${selectedJob.tools.join(', ')}).\n3. End with a quantified metric or concrete business outcome.\nTip: Paste your draft inside the Question Bank "Solve & Evaluate Answer" studio for an instant 5-axis rubric score!`;
    } else {
      reply = `For the ${selectedJob.title} role (${selectedJob.deptCode}), focus on mastering ${selectedJob.tools.join(', ')}. You have completed ${completedModuleIds.length}/10 preparation modules and practiced ${practicedQuestionIds.length} questions. Open the Question Bank or Quiz Practice tab to test yourself!`;
    }

    setTimeout(() => {
      setAssistantMessages((prev) => [
        ...prev,
        { id: `ai-${Date.now()}`, sender: 'ai', text: reply }
      ]);
    }, 240);
  };

  // Department Add/Edit Modal Handlers
  const openAddDept = () => {
    setEditingDept({
      isNew: true,
      code: '',
      name: '',
      faculty: 'Engineering & Applied Sciences',
      description: '',
      rolesText: 'Associate Specialist, Research Analyst'
    });
    setDeptModalOpen(true);
  };

  const openEditDept = (e, dept) => {
    e.stopPropagation();
    setEditingDept({
      isNew: false,
      id: dept.id,
      code: dept.code,
      name: dept.name,
      faculty: dept.faculty,
      description: dept.description,
      rolesText: dept.roles.map((r) => r.title).join(', ')
    });
    setDeptModalOpen(true);
  };

  const handleSaveDept = (e) => {
    e.preventDefault();
    if (!editingDept.code.trim() || !editingDept.name.trim()) return;
    const roleNames = editingDept.rolesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingDept.isNew) {
      const newDept = {
        id: `${slugify(editingDept.code)}-${Date.now()}`,
        code: editingDept.code.trim(),
        name: editingDept.name.trim(),
        faculty: editingDept.faculty,
        iconName: 'GraduationCap',
        accent: 'from-violet-600 to-cyan-500',
        description: editingDept.description.trim() || 'Verified BUBT academic department.',
        popularRoles: roleNames.slice(0, 3),
        roles: (roleNames.length ? roleNames : ['Graduate Trainee']).map((title) => ({
          title,
          difficulty: 'Beginner',
          category: 'Core Track',
          tools: ['Domain Fundamentals', 'MS Excel', 'Analytical Reporting', 'Communication'],
          salaryBDT: '৳40,000 – ৳1,20,000 / mo',
          salaryRemote: '$2,000 – $4,800 / mo'
        }))
      };
      setDepartments((prev) => [...prev, newDept]);
      showToast(`Added ${newDept.code} department!`);
    } else {
      setDepartments((prev) =>
        prev.map((d) =>
          d.id === editingDept.id
            ? {
                ...d,
                code: editingDept.code.trim(),
                name: editingDept.name.trim(),
                faculty: editingDept.faculty,
                description: editingDept.description
              }
            : d
        )
      );
      showToast(`Updated ${editingDept.code}`);
    }
    setDeptModalOpen(false);
  };

  // ============================================================================
  // 12. THEME TOKENS
  // ============================================================================

  const bgRoot = darkMode ? 'bg-[#060812] text-slate-100' : 'bg-slate-50 text-slate-900';
  const textMuted = darkMode ? 'text-slate-400' : 'text-slate-600';
  const borderSubtle = darkMode ? 'border-slate-800/80' : 'border-slate-200';
  const cardGlass = darkMode
    ? 'bg-slate-900/75 border-slate-800/90 backdrop-blur-xl'
    : 'bg-white/90 border-slate-200/90 backdrop-blur-xl shadow-sm';
  const inputCls = darkMode
    ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-violet-500'
    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-violet-600';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${bgRoot}`}>
      {/* Ambient Gradient Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute -top-40 -left-40 w-[28rem] h-[28rem] rounded-full blur-3xl ${
            darkMode ? 'bg-violet-600/15' : 'bg-violet-400/20'
          }`}
        />
        <div
          className={`absolute top-1/3 -right-40 w-[28rem] h-[28rem] rounded-full blur-3xl ${
            darkMode ? 'bg-cyan-500/12' : 'bg-cyan-400/20'
          }`}
        />
      </div>

      {/* Floating Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold shadow-2xl border border-white/20"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================
          STICKY NAVBAR
         ======================================================================== */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl ${
          darkMode ? 'bg-[#060812]/85 border-slate-800/80' : 'bg-white/85 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <button
            onClick={() => switchView('home')}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-blue-600 to-cyan-400 p-[1px] shadow-lg shadow-violet-500/25">
              <div className="w-full h-full rounded-[11px] bg-slate-950 flex items-center justify-center">
                <Compass className="w-5 h-5 text-cyan-400 group-hover:rotate-45 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-sm sm:text-base bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                INTERVIEWPRO AI
              </div>
              <div className={`text-[10px] font-semibold tracking-wider uppercase ${textMuted}`}>
                BUBT Interview Suite
              </div>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {NAV_TABS.map((tab) => {
              const isActive =
                activeTab === tab.id || (tab.id === 'jobs' && activeTab === 'job-details');
              return (
                <button
                  key={tab.id}
                  onClick={() => switchView(tab.id)}
                  className={`relative px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'text-white'
                      : darkMode
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navPill"
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 -z-10 shadow-md"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setGlobalSearchOpen(true)}
              aria-label="Search Roles"
              className={`p-2 rounded-xl border transition-colors ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-cyan-500/50'
                  : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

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
                  className={`absolute right-0 mt-2 w-72 rounded-2xl border p-4 shadow-2xl z-50 text-xs space-y-2 ${
                    darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="font-bold text-sm">Study Reminders</div>
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-violet-500/10 border-violet-500/30' : 'bg-violet-50 border-violet-200'}`}>
                    <div className="font-semibold">Active Target: {selectedJob.title}</div>
                    <p className={`mt-0.5 ${textMuted}`}>
                      {completedModuleIds.length}/10 Prep Modules completed.
                    </p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-slate-800/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-semibold">Daily Practice Streak: 5 Days</div>
                    <p className={`mt-0.5 ${textMuted}`}>Complete 1 quiz today to keep your streak.</p>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => switchView('progress')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-bold shadow-md"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">BUBT Student</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
              className={`xl:hidden p-2 rounded-xl border ${
                darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className={`xl:hidden overflow-hidden border-t px-4 py-3 ${
                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {NAV_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => switchView(tab.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                        : darkMode
                        ? 'bg-slate-900 text-slate-300'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Context Bar showing current Department -> Job Role flow */}
        <div
          className={`border-t px-4 sm:px-6 lg:px-8 py-2 text-xs ${
            darkMode ? 'bg-slate-950/70 border-slate-800/80' : 'bg-slate-100/80 border-slate-200'
          }`}
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={textMuted}>Active Track:</span>
              <button
                onClick={() => switchView('departments')}
                className="font-bold text-cyan-400 hover:underline"
              >
                {selectedJob.deptCode}
              </button>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              <button
                onClick={() => switchView('job-details')}
                className="font-bold text-violet-400 hover:underline"
              >
                {selectedJob.title}
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => switchView('preparation')}
                className="text-[11px] font-bold text-emerald-400 hover:underline"
              >
                10 Modules ({completedModuleIds.length}/10)
              </button>
              <button
                onClick={() => switchView('quiz')}
                className="text-[11px] font-bold text-cyan-400 hover:underline"
              >
                Take Role Quiz →
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================================
          MAIN DYNAMIC CONTENT AREA
         ======================================================================== */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <AnimatePresence mode="wait">
          {/* ====================================================================
              1. HOME DASHBOARD
             ==================================================================== */}
          {activeTab === 'home' && (
            <motion.div
              key="tab-home"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-10"
            >
              {/* Hero Section */}
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/35 bg-violet-500/10 text-violet-400 text-xs font-bold">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <span>INTERVIEWPRO AI • Prepare Smarter. Practice Better. Get Hired.</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                    Master Your Interview.{' '}
                    <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      Build Your Future.
                    </span>
                  </h1>

                  <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${textMuted}`}>
                    Prepare for your dream career with department-based interview questions,
                    technical assessments, quizzes and AI-powered learning tailored for all BUBT
                    departments.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      onClick={() => switchView('departments')}
                      className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-violet-600/25 flex items-center gap-2"
                    >
                      <GraduationCap className="w-4 h-4" />
                      Explore Departments
                    </button>
                    <button
                      onClick={() => {
                        setSelectedDeptId('all');
                        switchView('jobs');
                      }}
                      className={`px-6 py-3.5 rounded-xl border font-bold text-sm flex items-center gap-2 ${
                        darkMode
                          ? 'bg-slate-900 border-violet-500/40 text-white hover:bg-violet-500/15'
                          : 'bg-white border-violet-300 text-slate-900'
                      }`}
                    >
                      <Briefcase className="w-4 h-4 text-cyan-400" />
                      Explore Job Roles
                    </button>
                    <button
                      onClick={() => switchView('preparation')}
                      className={`px-5 py-3.5 rounded-xl border font-bold text-sm flex items-center gap-2 ${
                        darkMode
                          ? 'bg-slate-900/60 border-slate-800 text-emerald-400 hover:border-emerald-500/50'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      }`}
                    >
                      <BookOpen className="w-4 h-4" />
                      Start Preparation
                    </button>
                  </div>
                </div>

                {/* Right 3D Visual + Live Readiness Card */}
                <div className="lg:col-span-5">
                  <div className={`p-6 rounded-3xl border relative overflow-hidden ${cardGlass}`}>
                    <HeroThreeVisual darkMode={darkMode} />
                    <div className="mt-2 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs">
                      <div>
                        <div className={textMuted}>Current Target Role</div>
                        <div className="font-extrabold text-sm text-cyan-400">
                          {selectedJob.title} ({selectedJob.deptCode})
                        </div>
                      </div>
                      <button
                        onClick={() => switchView('job-details')}
                        className="px-3.5 py-2 rounded-xl bg-violet-600 text-white font-bold"
                      >
                        Role Details →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Demo Statistics Row */}
              <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  {[
                    { label: 'Total Departments', val: departments.length, suffix: '', color: 'text-violet-400' },
                    { label: 'Available Job Roles', val: allJobs.length, suffix: '+', color: 'text-blue-400' },
                    { label: 'Interview Questions', val: allJobs.length * 10, suffix: '+', color: 'text-cyan-400' },
                    { label: 'Practice Quizzes', val: allJobs.length * 10, suffix: ' MCQs', color: 'text-emerald-400' },
                    { label: 'Completed Assessments', val: quizHistory.length + solvedCodingIds.length, suffix: '', color: 'text-amber-400' }
                  ].map((st) => (
                    <div key={st.label} className={`p-4 rounded-2xl border ${cardGlass}`}>
                      <div className={`text-2xl sm:text-3xl font-extrabold ${st.color}`}>
                        <AnimatedNumber value={st.val} suffix={st.suffix} />
                      </div>
                      <div className={`text-xs font-medium mt-1 ${textMuted}`}>{st.label}</div>
                    </div>
                  ))}
                </div>
                <p className={`text-[11px] mt-2 flex items-center gap-1.5 ${textMuted}`}>
                  <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  Illustrative demo statistics for BUBT student interview readiness.
                </p>
              </div>

              {/* Dashboard Widgets Grid */}
              <div className="grid lg:grid-cols-12 gap-6">
                {/* Daily Practice Goals & Preparation Progress */}
                <div className={`lg:col-span-5 p-6 rounded-3xl border space-y-5 ${cardGlass}`}>
                  <div className="flex items-center justify-between">
                    <h2 className="font-extrabold text-base flex items-center gap-2">
                      <Target className="w-4 h-4 text-cyan-400" />
                      Preparation Progress & Daily Goals
                    </h2>
                    <span className="text-xs font-extrabold text-emerald-400">
                      {overallReadinessScore}% Ready
                    </span>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className={textMuted}>10-Module Curriculum</span>
                      <span className="font-bold">{completedModuleIds.length}/10 Completed</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-800/50 overflow-hidden">
                      <div
                        style={{ width: `${moduleCompletionPct}%` }}
                        className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {personalGoals.map((g) => (
                      <button
                        key={g.id}
                        onClick={() =>
                          setPersonalGoals((prev) =>
                            prev.map((item) => (item.id === g.id ? { ...item, done: !item.done } : item))
                          )
                        }
                        className={`w-full p-3 rounded-xl border text-left text-xs flex items-center gap-2.5 ${
                          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        {g.done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                        <span className={g.done ? 'line-through opacity-65' : 'font-medium'}>
                          {g.text}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Popular Interview Categories */}
                  <div className="pt-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider mb-2 opacity-75">
                      Popular Interview Categories
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Technical Questions',
                        'HR Questions',
                        'Behavioral (STAR)',
                        'SQL & Coding',
                        'Company-Based'
                      ].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => switchView('question-bank')}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/25 hover:border-cyan-400"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recommended Job Roles & Recently Practiced Questions */}
                <div className="lg:col-span-7 space-y-6">
                  <div className={`p-6 rounded-3xl border ${cardGlass}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-extrabold text-base">Recommended Job Roles for BUBT</h2>
                      <button
                        onClick={() => switchView('departments')}
                        className="text-xs font-bold text-cyan-400 hover:underline"
                      >
                        All 13 Departments →
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {allJobs
                        .filter((j) =>
                          [
                            'cse-software-engineer',
                            'cse-data-analyst',
                            'eee-embedded-systems-engineer',
                            'bba-business-analyst'
                          ].includes(j.id)
                        )
                        .map((job) => (
                          <div
                            key={job.id}
                            onClick={() => {
                              setSelectedDeptId(job.deptId);
                              setSelectedJobId(job.id);
                              switchView('job-details');
                            }}
                            className={`cursor-pointer p-4 rounded-2xl border transition-all hover:border-cyan-400/60 ${
                              darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <div className="flex items-center justify-between text-[11px] font-bold text-cyan-400 mb-1">
                              <span>{job.deptCode}</span>
                              <span>{job.difficulty}</span>
                            </div>
                            <div className="font-bold text-sm">{job.title}</div>
                            <div className={`text-[11px] mt-1 ${textMuted}`}>{job.salaryBDT}</div>
                          </div>
                        ))}
                    </div>
                  </div>

                  <div className={`p-6 rounded-3xl border ${cardGlass}`}>
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="font-extrabold text-base">Recently Practiced Questions</h2>
                      <button
                        onClick={() => switchView('question-bank')}
                        className="text-xs font-bold text-violet-400 hover:underline"
                      >
                        Open Question Bank →
                      </button>
                    </div>
                    <div className="space-y-2">
                      {currentJobQuestions.slice(0, 3).map((q) => (
                        <div
                          key={q.id}
                          onClick={() => switchView('question-bank')}
                          className={`cursor-pointer p-3 rounded-xl border flex items-center justify-between gap-3 ${
                            darkMode ? 'bg-slate-950/60 border-slate-800 hover:border-violet-500/50' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div>
                            <div className="font-bold text-xs">{q.title}</div>
                            <div className={`text-[11px] ${textMuted}`}>
                              {q.category} • {q.difficulty}
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ====================================================================
              2. DEPARTMENT EXPLORER (13 BUBT DEPARTMENTS — EDITABLE)
             ==================================================================== */}
          {activeTab === 'departments' && (
            <motion.div
              key="tab-departments"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Step 01 • BUBT Academic Faculties
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Select Your Department
                  </h2>
                  <p className={`text-sm mt-1 ${textMuted}`}>
                    Choose from all 13 verified BUBT departments to explore tailored career roles
                    and interview preparation tracks.
                  </p>
                </div>

                <button
                  onClick={openAddDept}
                  className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-violet-600/15 hover:bg-violet-600/25 border border-violet-500/40 text-violet-400 text-xs font-bold flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add / Edit Department
                </button>
              </div>

              {/* Search & Faculty Filter */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${textMuted}`} />
                  <input
                    type="text"
                    value={deptSearch}
                    onChange={(e) => setDeptSearch(e.target.value)}
                    placeholder="Search department (CSE, EEE, Civil, Textile, BBA, Finance, English, Law...)"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none ${inputCls}`}
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'All',
                    'Engineering & Applied Sciences',
                    'Business & Social Sciences',
                    'Arts & Humanities',
                    'Law'
                  ].map((fac) => (
                    <button
                      key={fac}
                      onClick={() => setDeptFacultyFilter(fac)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border ${
                        deptFacultyFilter === fac
                          ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent'
                          : darkMode
                          ? 'bg-slate-900 border-slate-800 text-slate-300'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {fac}
                    </button>
                  ))}
                </div>
              </div>

              {/* Department Cards Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDepartments.map((dept) => (
                  <motion.div
                    key={dept.id}
                    whileHover={{ y: -4 }}
                    onClick={() => {
                      setSelectedDeptId(dept.id);
                      if (dept.roles[0]) {
                        setSelectedJobId(`${dept.id}-${slugify(dept.roles[0].title)}`);
                      }
                      switchView('jobs');
                    }}
                    className={`cursor-pointer rounded-2xl border p-6 flex flex-col justify-between transition-all hover:border-cyan-400/60 ${cardGlass}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${dept.accent} flex items-center justify-center text-white shadow-lg`}
                          >
                            <DeptIcon name={dept.iconName} className="w-6 h-6" />
                          </div>
                          <div>
                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-400">
                              {dept.code}
                            </span>
                            <h3 className="font-bold text-base leading-snug">{dept.name}</h3>
                          </div>
                        </div>
                        <button
                          onClick={(e) => openEditDept(e, dept)}
                          title="Edit Department"
                          className={`p-1.5 rounded-lg border ${
                            darkMode ? 'border-slate-800 text-slate-400 hover:text-white' : 'border-slate-200 text-slate-500'
                          }`}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className={`text-xs leading-relaxed mb-4 ${textMuted}`}>{dept.description}</p>

                      <div className="mb-4">
                        <div className="text-[10px] font-bold uppercase tracking-wider opacity-75 mb-1.5">
                          Popular Job Roles
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {dept.popularRoles.map((roleName) => (
                            <span
                              key={roleName}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                                darkMode
                                  ? 'bg-violet-500/15 text-violet-300 border border-violet-500/25'
                                  : 'bg-violet-50 text-violet-700 border border-violet-200'
                              }`}
                            >
                              {roleName}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={`pt-4 border-t flex items-center justify-between ${borderSubtle}`}>
                      <span className={`text-xs font-semibold ${textMuted}`}>
                        {dept.roles.length} Career Options
                      </span>
                      <span className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md">
                        Explore Jobs
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ====================================================================
              3. JOB ROLE EXPLORER
             ==================================================================== */}
          {activeTab === 'jobs' && (
            <motion.div
              key="tab-jobs"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                    Step 02 • Career Opportunities
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    {selectedDeptId === 'all'
                      ? `All BUBT Job Roles (${filteredJobs.length})`
                      : `${selectedDeptObj.name} Roles (${filteredJobs.length})`}
                  </h2>
                </div>

                <button
                  onClick={() => switchView('departments')}
                  className="self-start md:self-auto text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to Departments
                </button>
              </div>

              {/* Department Switcher Pills + Search + Difficulty */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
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
                    All ({allJobs.length})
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
                      {d.code} ({d.roles.length})
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${textMuted}`} />
                    <input
                      type="text"
                      value={jobSearch}
                      onChange={(e) => setJobSearch(e.target.value)}
                      placeholder="Search job title or tool (e.g., React, SQL, ETABS, Audit, IELTS)..."
                      className={`w-full pl-10 pr-4 py-2 rounded-xl border text-xs outline-none ${inputCls}`}
                    />
                  </div>
                  <div className="flex gap-1.5">
                    {['All', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
                      <button
                        key={diff}
                        onClick={() => setJobDifficultyFilter(diff)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border ${
                          jobDifficultyFilter === diff
                            ? 'bg-violet-600 text-white border-transparent'
                            : darkMode
                            ? 'bg-slate-900 border-slate-800 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Job Cards Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => {
                  const isSaved = savedJobIds.includes(job.id);
                  return (
                    <motion.div
                      key={job.id}
                      whileHover={{ y: -4 }}
                      className={`rounded-2xl border p-6 flex flex-col justify-between transition-all hover:border-violet-500/50 ${cardGlass}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/15 text-cyan-400">
                            {job.deptCode} • {job.category}
                          </span>
                          <button
                            onClick={() => {
                              setSavedJobIds((prev) =>
                                isSaved ? prev.filter((id) => id !== job.id) : [...prev, job.id]
                              );
                              showToast(isSaved ? 'Removed from saved roles' : `Saved ${job.title}`);
                            }}
                            className={`p-1.5 rounded-lg border ${
                              isSaved
                                ? 'bg-amber-500/15 border-amber-400/40 text-amber-400'
                                : 'border-slate-800 text-slate-400'
                            }`}
                          >
                            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>

                        <h3 className="text-lg font-extrabold mb-1.5">{job.title}</h3>
                        <p className={`text-xs leading-relaxed mb-4 line-clamp-2 ${textMuted}`}>
                          {job.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {job.tools.slice(0, 4).map((tool) => (
                            <span
                              key={tool}
                              className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${
                                darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className={`pt-4 border-t space-y-2.5 ${borderSubtle}`}>
                        <div className="flex justify-between text-[11px]">
                          <span className={textMuted}>Est. BD Salary:</span>
                          <span className="font-bold text-emerald-400">{job.salaryBDT}</span>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedJobId(job.id);
                            setSelectedDeptId(job.deptId);
                            switchView('job-details');
                          }}
                          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                        >
                          View Job Details & Prep
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ====================================================================
              4. COMPLETE JOB DETAILS VIEW
             ==================================================================== */}
          {activeTab === 'job-details' && (
            <motion.div
              key="tab-job-details"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <button
                  onClick={() => switchView('jobs')}
                  className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to {selectedJob.deptCode} Job Roles
                </button>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-500/15 text-violet-400 border border-violet-500/30">
                  Interview Difficulty: {selectedJob.difficulty}
                </span>
              </div>

              {/* Main Job Details Card */}
              <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${cardGlass}`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800/60">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-400">
                      {selectedJob.deptName} • {selectedJob.category}
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">{selectedJob.title}</h2>
                    <p className={`text-sm mt-2 max-w-3xl leading-relaxed ${textMuted}`}>
                      {selectedJob.description}
                    </p>
                  </div>

                  {/* Primary Action Buttons */}
                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <button
                      onClick={() => switchView('preparation')}
                      className="px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white text-xs font-extrabold shadow-lg flex items-center gap-1.5"
                    >
                      <BookOpen className="w-4 h-4" />
                      Start Interview Preparation
                    </button>
                    <button
                      onClick={() => switchView('question-bank')}
                      className={`px-4 py-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
                        darkMode
                          ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-400'
                          : 'bg-slate-100 border-slate-300 text-slate-800'
                      }`}
                    >
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      View Question Bank (10)
                    </button>
                    <button
                      onClick={() => {
                        setQuizPhase('setup');
                        switchView('quiz');
                      }}
                      className={`px-4 py-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
                        darkMode
                          ? 'bg-slate-900 border-slate-700 text-emerald-400 hover:border-emerald-400'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Practice Quiz (10 MCQs)
                    </button>
                    <button
                      onClick={() => {
                        const exists = savedJobIds.includes(selectedJob.id);
                        setSavedJobIds((prev) =>
                          exists ? prev.filter((id) => id !== selectedJob.id) : [...prev, selectedJob.id]
                        );
                        showToast(exists ? 'Removed from Saved Jobs' : 'Saved Job Role!');
                      }}
                      className={`px-4 py-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
                        savedJobIds.includes(selectedJob.id)
                          ? 'bg-amber-500/15 border-amber-400/50 text-amber-400'
                          : 'border-slate-700 text-slate-400'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                      {savedJobIds.includes(selectedJob.id) ? 'Saved' : 'Save Job'}
                    </button>
                  </div>
                </div>

                {/* Structured Job Specifications Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
                  {/* Responsibilities */}
                  <div className={`p-5 rounded-2xl border space-y-2.5 ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-extrabold text-sm text-cyan-400">Core Responsibilities</div>
                    <ul className="space-y-2">
                      {selectedJob.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2 leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills Matrix */}
                  <div className={`p-5 rounded-2xl border space-y-3 ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-extrabold text-sm text-violet-400">Skills & Tools</div>
                    <div>
                      <div className="font-bold opacity-75 mb-1">Beginner Skills</div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedJob.beginnerSkills.map((s) => (
                          <span key={s} className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-400 font-semibold">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="font-bold opacity-75 mb-1">Advanced Skills & Tools</div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedJob.advancedSkills.map((s) => (
                          <span key={s} className="px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 font-semibold">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="font-bold opacity-75 mb-1">Required Soft Skills</div>
                      <p className={textMuted}>{selectedJob.softSkills.join(' • ')}</p>
                    </div>
                  </div>

                  {/* Education, Expected Topics & Salary Estimate */}
                  <div className={`p-5 rounded-2xl border space-y-3 ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-extrabold text-sm text-emerald-400">
                      Eligibility, Topics & Salary Estimate
                    </div>
                    <div>
                      <div className="font-bold opacity-75">Educational Requirements</div>
                      <p className={`mt-0.5 ${textMuted}`}>{selectedJob.education}</p>
                    </div>
                    <div>
                      <div className="font-bold opacity-75">Expected Interview Topics</div>
                      <p className={`mt-0.5 ${textMuted}`}>{selectedJob.expectedTopics.join(' • ')}</p>
                    </div>
                    <div>
                      <div className="font-bold opacity-75">Career Growth Trajectory</div>
                      <p className={`mt-0.5 ${textMuted}`}>{selectedJob.careerGrowth}</p>
                    </div>
                    <div className="pt-2 border-t border-slate-800/60">
                      <div className="font-bold text-emerald-400">
                        BD Estimate: {selectedJob.salaryBDT}
                      </div>
                      <div className="font-bold text-cyan-400">
                        Remote Estimate: {selectedJob.salaryRemote}
                      </div>
                      <div className="text-[10px] opacity-70 mt-0.5">
                        *Illustrative salary estimate only — not a guaranteed compensation figure.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ====================================================================
              5. 10-MODULE INTERVIEW PREPARATION WORKSPACE
             ==================================================================== */}
          {activeTab === 'preparation' && (
            <motion.div
              key="tab-prep"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Structured 10-Module Curriculum
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Interview Preparation: {selectedJob.title}
                  </h2>
                </div>

                {/* Role Switcher inside Preparation */}
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={selectedJobId}
                    onChange={(e) => setSelectedJobId(e.target.value)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold outline-none ${inputCls}`}
                  >
                    {allJobs.map((j) => (
                      <option key={j.id} value={j.id}>
                        {j.deptCode} — {j.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Overall Module Progress Bar */}
              <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${cardGlass}`}>
                <div className="text-xs font-bold">
                  Curriculum Progress: {completedModuleIds.length} of 10 Modules Completed ({moduleCompletionPct}%)
                </div>
                <div className="w-full sm:w-64 h-2.5 rounded-full bg-slate-800/50 overflow-hidden">
                  <div
                    style={{ width: `${moduleCompletionPct}%` }}
                    className="h-full bg-gradient-to-r from-violet-500 to-emerald-400 rounded-full"
                  />
                </div>
              </div>

              {/* Master-Detail Layout: Left 10 Modules List, Right Module Content */}
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-4 space-y-2">
                  {PREPARATION_MODULES.map((mod) => {
                    const isDone = completedModuleIds.includes(mod.id);
                    const isSelected = selectedModuleId === mod.id;
                    return (
                      <button
                        key={mod.id}
                        onClick={() => setSelectedModuleId(mod.id)}
                        className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
                          isSelected
                            ? 'bg-gradient-to-r from-violet-600/20 to-cyan-500/15 border-cyan-400'
                            : cardGlass
                        }`}
                      >
                        <div>
                          <div className="text-[10px] font-extrabold text-cyan-400">{mod.num}</div>
                          <div className="font-bold text-xs sm:text-sm">{mod.title}</div>
                        </div>
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Active Module Workspace */}
                <div className={`lg:col-span-8 p-6 sm:p-8 rounded-3xl border space-y-6 ${cardGlass}`}>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/60 pb-4">
                    <div>
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-violet-500/15 text-violet-400">
                        {activeModule.num} • Est. {activeModule.duration}
                      </span>
                      <h3 className="text-2xl font-extrabold mt-2">{activeModule.title}</h3>
                      <p className={`text-xs mt-1 ${textMuted}`}>{activeModule.subtitle}</p>
                    </div>

                    <button
                      onClick={() => {
                        const done = completedModuleIds.includes(activeModule.id);
                        setCompletedModuleIds((prev) =>
                          done ? prev.filter((id) => id !== activeModule.id) : [...prev, activeModule.id]
                        );
                        showToast(
                          done ? 'Marked module incomplete' : `Completed ${activeModule.title}!`
                        );
                      }}
                      className={`px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 ${
                        completedModuleIds.includes(activeModule.id)
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {completedModuleIds.includes(activeModule.id)
                        ? 'Completed ✓'
                        : 'Mark Module Completed'}
                    </button>
                  </div>

                  {/* Key Topics */}
                  <div className="flex flex-wrap gap-1.5">
                    {activeModule.topics.map((tp) => (
                      <span
                        key={tp}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/25"
                      >
                        {tp}
                      </span>
                    ))}
                  </div>

                  {/* Core Learning Materials */}
                  <div className="space-y-3">
                    <div className="font-extrabold text-sm">
                      Role-Tailored Learning Guide ({selectedJob.title})
                    </div>
                    {activeModule.content.map((para, i) => (
                      <div
                        key={i}
                        className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
                          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        {para}
                      </div>
                    ))}
                  </div>

                  {/* Sample Example & Pro Tips */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-violet-950/25 border-violet-500/30' : 'bg-violet-50 border-violet-200'}`}>
                      <div className="text-xs font-extrabold text-violet-400 uppercase mb-1">
                        Sample Example
                      </div>
                      <div className="font-bold text-xs mb-1">Q: {activeModule.exampleQA.q}</div>
                      <p className={`text-xs leading-relaxed ${textMuted}`}>{activeModule.exampleQA.a}</p>
                    </div>

                    <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-emerald-50 border-emerald-200'}`}>
                      <div className="text-xs font-extrabold text-emerald-400 uppercase mb-1">
                        Actionable Tips
                      </div>
                      <ul className="space-y-1.5 text-xs">
                        {activeModule.tips.map((tip) => (
                          <li key={tip} className="flex items-start gap-1.5">
                            <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Direct Practice CTAs */}
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={() => switchView('question-bank')}
                      className="px-4 py-2.5 rounded-xl bg-violet-600 text-white text-xs font-bold"
                    >
                      Practice Written Questions for {selectedJob.title} →
                    </button>
                    <button
                      onClick={() => {
                        setQuizPhase('setup');
                        switchView('quiz');
                      }}
                      className="px-4 py-2.5 rounded-xl border border-cyan-500/40 text-cyan-400 text-xs font-bold"
                    >
                      Take Timed Role Quiz →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ====================================================================
              6. QUESTION BANK & INTERACTIVE ANSWER-WRITING SOLVER STUDIO
             ==================================================================== */}
          {activeTab === 'question-bank' && (
            <motion.div
              key="tab-qbank"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                    10 Role-Specific Questions + Answer Evaluation Studio
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Question Bank: {selectedJob.title}
                  </h2>
                </div>

                <select
                  value={selectedJobId}
                  onChange={(e) => {
                    setSelectedJobId(e.target.value);
                    setActiveSolverIndex(0);
                    setWrittenAnswer('');
                    setEvaluationResult(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-bold outline-none ${inputCls}`}
                >
                  {allJobs.map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.deptCode} — {j.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* DEDICATED ANSWER-WRITING & RUBRIC EVALUATION STUDIO */}
              <div className={`p-6 sm:p-7 rounded-3xl border space-y-5 ${cardGlass}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/15 text-cyan-400">
                      Solve Question {activeSolverIndex + 1} of {currentJobQuestions.length} •{' '}
                      {activeSolverQuestion.category}
                    </span>
                    <h3 className="text-xl font-extrabold mt-2">{activeSolverQuestion.title}</h3>
                    <p className={`text-xs mt-1 ${textMuted}`}>{activeSolverQuestion.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setActiveSolverIndex((prev) =>
                          prev > 0 ? prev - 1 : currentJobQuestions.length - 1
                        );
                        setWrittenAnswer('');
                        setEvaluationResult(null);
                        setShowSampleInSolver(false);
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-700 text-xs font-bold"
                    >
                      ← Prev
                    </button>
                    <button
                      onClick={() => {
                        setActiveSolverIndex((prev) =>
                          prev < currentJobQuestions.length - 1 ? prev + 1 : 0
                        );
                        setWrittenAnswer('');
                        setEvaluationResult(null);
                        setShowSampleInSolver(false);
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-700 text-xs font-bold"
                    >
                      Next →
                    </button>
                  </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-6">
                  {/* Left: Student Answer Input */}
                  <div className="lg:col-span-7 space-y-3">
                    <textarea
                      rows={5}
                      value={writtenAnswer}
                      onChange={(e) => setWrittenAnswer(e.target.value)}
                      placeholder={`Write your structured interview answer for "${activeSolverQuestion.title}" here (aim for 50–120 words with concrete tools and metrics)...`}
                      className={`w-full p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed outline-none ${inputCls}`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-[11px] ${textMuted}`}>
                        Word count: {writtenAnswer.trim().split(/\s+/).filter(Boolean).length} words
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setShowSampleInSolver(!showSampleInSolver)}
                          className="px-3.5 py-2 rounded-xl border border-violet-500/40 text-violet-400 text-xs font-bold"
                        >
                          {showSampleInSolver ? 'Hide Sample Answer' : 'Compare Sample Answer'}
                        </button>
                        <button
                          onClick={() => {
                            const res = evaluateWrittenAnswer(writtenAnswer, activeSolverQuestion);
                            setEvaluationResult(res);
                            if (!practicedQuestionIds.includes(activeSolverQuestion.id)) {
                              setPracticedQuestionIds((prev) => [...prev, activeSolverQuestion.id]);
                            }
                            showToast(`Answer Evaluated: ${res.overall}/100`);
                          }}
                          className="px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-extrabold shadow-md"
                        >
                          Evaluate My Answer
                        </button>
                      </div>
                    </div>

                    {showSampleInSolver && (
                      <div className={`p-4 rounded-2xl border text-xs space-y-2 ${darkMode ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-emerald-50 border-emerald-200'}`}>
                        <div className="font-extrabold text-emerald-400">Reference Sample Answer:</div>
                        <p className="leading-relaxed">{activeSolverQuestion.sampleAnswer}</p>
                        <div className="font-bold pt-1">Expected Key Points:</div>
                        <ul className="list-disc pl-4 space-y-1">
                          {activeSolverQuestion.expectedPoints.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Right: Rubric Evaluation Report */}
                  <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-3 ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-400">
                        Rubric Feedback Report
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        Demo Heuristic Evaluator
                      </span>
                    </div>

                    {!evaluationResult ? (
                      <div className={`text-xs py-8 text-center space-y-2 ${textMuted}`}>
                        <Bot className="w-8 h-8 mx-auto text-violet-400 opacity-80" />
                        <p>
                          Write your answer on the left and click <strong>Evaluate My Answer</strong>{' '}
                          to get a 5-axis score, strengths, and improvement tips.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold">Overall Rubric Score</span>
                          <span className="text-2xl font-extrabold text-emerald-400">
                            {evaluationResult.overall}/100
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                          <div>Relevance: {evaluationResult.breakdown.relevance}%</div>
                          <div>Tech Accuracy: {evaluationResult.breakdown.technicalAccuracy}%</div>
                          <div>Clarity: {evaluationResult.breakdown.clarity}%</div>
                          <div>Completeness: {evaluationResult.breakdown.completeness}%</div>
                        </div>

                        <div>
                          <div className="font-bold text-emerald-400 mb-1">Strengths:</div>
                          <ul className="list-disc pl-4 space-y-0.5">
                            {evaluationResult.strengths.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <div className="font-bold text-amber-400 mb-1">Areas to Improve:</div>
                          <ul className="list-disc pl-4 space-y-0.5">
                            {evaluationResult.weaknesses.map((w) => (
                              <li key={w}>{w}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Filterable Collapsible Question List */}
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${textMuted}`} />
                    <input
                      type="text"
                      value={qSearch}
                      onChange={(e) => setQSearch(e.target.value)}
                      placeholder="Filter questions by keyword or skill..."
                      className={`w-full pl-10 pr-4 py-2 rounded-xl border text-xs outline-none ${inputCls}`}
                    />
                  </div>
                  <select
                    value={qCategoryFilter}
                    onChange={(e) => setQCategoryFilter(e.target.value)}
                    className={`px-3 py-2 rounded-xl border text-xs font-semibold outline-none ${inputCls}`}
                  >
                    <option value="All">All Categories</option>
                    <option value="HR Questions">HR Questions</option>
                    <option value="Technical Questions">Technical Questions</option>
                    <option value="Behavioral Questions">Behavioral Questions</option>
                    <option value="Situational Questions">Situational Questions</option>
                    <option value="Job-Specific Questions">Job-Specific Questions</option>
                    <option value="Company-Based Questions">Company-Based Questions</option>
                    <option value="Fresher Questions">Fresher Questions</option>
                    <option value="Advanced Questions">Advanced Questions</option>
                  </select>
                  <select
                    value={qDifficultyFilter}
                    onChange={(e) => setQDifficultyFilter(e.target.value)}
                    className={`px-3 py-2 rounded-xl border text-xs font-semibold outline-none ${inputCls}`}
                  >
                    <option value="All">All Difficulties</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div className="space-y-3">
                  {filteredJobQuestions.map((q, idx) => {
                    const isExpanded = expandedQuestionId === q.id;
                    const isPracticed = practicedQuestionIds.includes(q.id);
                    const isSaved = savedQuestionIds.includes(q.id);

                    return (
                      <div key={q.id} className={`rounded-2xl border overflow-hidden ${cardGlass}`}>
                        <div
                          onClick={() => setExpandedQuestionId(isExpanded ? null : q.id)}
                          className="cursor-pointer p-5 flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-[11px]">
                              <span className="px-2 py-0.5 rounded bg-violet-500/15 text-violet-400 font-bold">
                                {q.category}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-400 font-bold">
                                {q.difficulty}
                              </span>
                              {isPracticed && (
                                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold">
                                  ✓ Practiced
                                </span>
                              )}
                            </div>
                            <h4 className="font-bold text-sm sm:text-base">{q.title}</h4>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSolverIndex(idx);
                                setWrittenAnswer('');
                                setEvaluationResult(null);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="px-3 py-1.5 rounded-lg bg-cyan-500/15 text-cyan-400 text-[11px] font-bold"
                            >
                              Solve
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSavedQuestionIds((prev) =>
                                  isSaved ? prev.filter((id) => id !== q.id) : [...prev, q.id]
                                );
                                showToast(isSaved ? 'Unsaved question' : 'Question bookmarked!');
                              }}
                              className={`p-1.5 rounded-lg border ${
                                isSaved ? 'text-amber-400 border-amber-400/40' : 'text-slate-400 border-slate-800'
                              }`}
                            >
                              <Bookmark className="w-4 h-4" />
                            </button>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            />
                          </div>
                        </div>

                        {isExpanded && (
                          <div className={`px-5 pb-5 pt-3 border-t text-xs space-y-3 ${borderSubtle}`}>
                            <p className={textMuted}>{q.description}</p>
                            <div>
                              <div className="font-bold text-cyan-400 mb-1">Expected Answer Points:</div>
                              <ul className="list-disc pl-4 space-y-1">
                                {q.expectedPoints.map((pt) => (
                                  <li key={pt}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                            <div className={`p-3.5 rounded-xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                              <div className="font-bold text-emerald-400 mb-1">Sample Answer:</div>
                              <p className="leading-relaxed">{q.sampleAnswer}</p>
                            </div>
                            <div className="flex items-center justify-between pt-1">
                              <span className={textMuted}>
                                <strong>Why Interviewers Ask This:</strong> {q.explanation}
                              </span>
                              <button
                                onClick={() => {
                                  if (!isPracticed) {
                                    setPracticedQuestionIds((prev) => [...prev, q.id]);
                                    showToast('Marked as Practiced ✓');
                                  }
                                }}
                                className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 font-bold shrink-0 ml-2"
                              >
                                {isPracticed ? 'Practiced ✓' : 'Mark Practiced'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* ====================================================================
              7. INTERACTIVE QUIZ & MCQ PRACTICE ENGINE
             ==================================================================== */}
          {activeTab === 'quiz' && (
            <motion.div
              key="tab-quiz"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Timed Assessment Engine
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                  Quiz & MCQ Practice: {selectedJob.title}
                </h2>
              </div>

              {/* QUIZ PHASE 1: SETUP */}
              {quizPhase === 'setup' && (
                <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${cardGlass}`}>
                  <div className="grid sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-bold uppercase mb-1.5 opacity-75">
                        Select Department & Job Role
                      </label>
                      <select
                        value={selectedJobId}
                        onChange={(e) => setSelectedJobId(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border font-bold outline-none ${inputCls}`}
                      >
                        {allJobs.map((j) => (
                          <option key={j.id} value={j.id}>
                            {j.deptCode} — {j.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold uppercase mb-1.5 opacity-75">
                        Quiz Type / Topic
                      </label>
                      <select
                        value={quizTopicFilter}
                        onChange={(e) => setQuizTopicFilter(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border font-bold outline-none ${inputCls}`}
                      >
                        <option value="All">Mixed Assessment (All Types)</option>
                        <option value="Technical MCQ">Technical MCQ</option>
                        <option value="HR MCQ">HR MCQ</option>
                        <option value="Job-Specific MCQ">Job-Specific MCQ</option>
                        <option value="Logical Reasoning">Logical Reasoning</option>
                        <option value="Aptitude">Aptitude</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold uppercase mb-1.5 opacity-75">
                        Difficulty Level
                      </label>
                      <select
                        value={quizDifficultyFilter}
                        onChange={(e) => setQuizDifficultyFilter(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border font-bold outline-none ${inputCls}`}
                      >
                        <option value="All">All Levels</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-bold uppercase mb-1.5 opacity-75">
                          Questions
                        </label>
                        <select
                          value={quizCountSetting}
                          onChange={(e) => setQuizCountSetting(Number(e.target.value))}
                          className={`w-full px-3 py-2.5 rounded-xl border font-bold outline-none ${inputCls}`}
                        >
                          <option value={5}>5 MCQs</option>
                          <option value={10}>10 MCQs</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold uppercase mb-1.5 opacity-75">
                          Time Limit
                        </label>
                        <select
                          value={quizMinutesSetting}
                          onChange={(e) => setQuizMinutesSetting(Number(e.target.value))}
                          className={`w-full px-3 py-2.5 rounded-xl border font-bold outline-none ${inputCls}`}
                        >
                          <option value={5}>5 Mins</option>
                          <option value={10}>10 Mins</option>
                          <option value={15}>15 Mins</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleStartQuiz}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white font-extrabold text-sm shadow-xl flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    Start Timed Quiz ({quizCountSetting} Questions)
                  </button>
                </div>
              )}

              {/* QUIZ PHASE 2: ACTIVE */}
              {quizPhase === 'active' && activeQuizQuestions[currentQuizIdx] && (
                <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${cardGlass}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/60">
                    <div className="text-xs font-extrabold text-cyan-400">
                      Question {currentQuizIdx + 1} of {activeQuizQuestions.length} •{' '}
                      {activeQuizQuestions[currentQuizIdx].type}
                    </div>
                    <div className="px-3 py-1 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-400/30 text-xs font-extrabold flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {Math.floor(secondsLeft / 60)}:
                      {String(secondsLeft % 60).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Question Navigator Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {activeQuizQuestions.map((_, i) => {
                      const answered = userQuizAnswers[i] !== undefined;
                      return (
                        <button
                          key={i}
                          onClick={() => setCurrentQuizIdx(i)}
                          className={`w-8 h-8 rounded-lg text-xs font-bold border ${
                            currentQuizIdx === i
                              ? 'bg-violet-600 text-white border-violet-400'
                              : answered
                              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                              : 'border-slate-800 text-slate-400'
                          }`}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                    {activeQuizQuestions[currentQuizIdx].question}
                  </h3>

                  <div className="space-y-2.5">
                    {activeQuizQuestions[currentQuizIdx].options.map((opt, optIdx) => {
                      const selected = userQuizAnswers[currentQuizIdx] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() =>
                            setUserQuizAnswers((prev) => ({ ...prev, [currentQuizIdx]: optIdx }))
                          }
                          className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-medium flex items-center gap-3 transition-all ${
                            selected
                              ? 'bg-violet-600/20 border-cyan-400 text-white font-bold'
                              : darkMode
                              ? 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                              : 'bg-slate-50 border-slate-200 hover:border-violet-400'
                          }`}
                        >
                          <span className="w-7 h-7 rounded-lg bg-slate-800 text-cyan-400 font-extrabold text-xs flex items-center justify-center shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-800/60">
                    <button
                      disabled={currentQuizIdx === 0}
                      onClick={() => setCurrentQuizIdx((prev) => Math.max(0, prev - 1))}
                      className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-bold disabled:opacity-40"
                    >
                      ← Previous
                    </button>

                    {currentQuizIdx < activeQuizQuestions.length - 1 ? (
                      <button
                        onClick={() => setCurrentQuizIdx((prev) => prev + 1)}
                        className="px-5 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold"
                      >
                        Next Question →
                      </button>
                    ) : (
                      <button
                        onClick={handleSubmitQuiz}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 text-xs font-extrabold shadow-lg"
                      >
                        Submit Quiz
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* QUIZ PHASE 3: RESULTS */}
              {quizPhase === 'results' && (
                <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${cardGlass}`}>
                  {(() => {
                    const total = activeQuizQuestions.length;
                    const correct = activeQuizQuestions.filter(
                      (q, idx) => userQuizAnswers[idx] === q.correctIndex
                    ).length;
                    const wrong = total - correct;
                    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

                    return (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/60 pb-5">
                          <div>
                            <span className="text-xs font-bold text-emerald-400 uppercase">
                              Assessment Complete
                            </span>
                            <h3 className="text-3xl font-extrabold mt-1">
                              Score: {correct} / {total} ({pct}%)
                            </h3>
                            <p className={`text-xs mt-1 ${textMuted}`}>
                              Time Taken: {Math.floor(quizTimeTaken / 60)}m {quizTimeTaken % 60}s •{' '}
                              {pct >= 80
                                ? 'Interview Ready Performance!'
                                : 'Review explanations below to strengthen weak concepts.'}
                            </p>
                          </div>
                          <button
                            onClick={() => setQuizPhase('setup')}
                            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold flex items-center gap-1.5"
                          >
                            <RotateCcw className="w-4 h-4" />
                            Retake Quiz
                          </button>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-center text-xs">
                          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
                            <div className="text-xl font-extrabold text-emerald-400">{correct}</div>
                            <div>Correct</div>
                          </div>
                          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30">
                            <div className="text-xl font-extrabold text-rose-400">{wrong}</div>
                            <div>Incorrect</div>
                          </div>
                          <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/30">
                            <div className="text-xl font-extrabold text-cyan-400">{pct}%</div>
                            <div>Accuracy</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="font-extrabold text-sm">Detailed Answer Explanations</div>
                          {activeQuizQuestions.map((q, idx) => {
                            const userChoice = userQuizAnswers[idx];
                            const isRight = userChoice === q.correctIndex;
                            return (
                              <div
                                key={q.id}
                                className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
                                  isRight
                                    ? 'border-emerald-500/40 bg-emerald-950/15'
                                    : 'border-rose-500/40 bg-rose-950/15'
                                }`}
                              >
                                <div className="font-bold">
                                  {idx + 1}. {q.question}
                                </div>
                                <div>
                                  Your Answer:{' '}
                                  <span className={isRight ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                                    {userChoice !== undefined ? q.options[userChoice] : 'Not Answered'}
                                  </span>
                                </div>
                                {!isRight && (
                                  <div>
                                    Correct Answer:{' '}
                                    <span className="text-emerald-400 font-bold">
                                      {q.options[q.correctIndex]}
                                    </span>
                                  </div>
                                )}
                                <p className={textMuted}>
                                  <strong>Explanation:</strong> {q.explanation}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </motion.div>
          )}

          {/* ====================================================================
              8. CODING INTERVIEW PRACTICE STUDIO
             ==================================================================== */}
          {activeTab === 'coding' && (
            <motion.div
              key="tab-coding"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    CSE & Technical Assessment Studio
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Coding & SQL Interview Practice
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  <select
                    value={codingLangFilter}
                    onChange={(e) => setCodingLangFilter(e.target.value)}
                    className={`px-3 py-2 rounded-xl border text-xs font-bold outline-none ${inputCls}`}
                  >
                    <option value="All">All Languages (Python, SQL, JS, C++, Java)</option>
                    <option value="Python">Python</option>
                    <option value="SQL">SQL</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="C++">C++</option>
                    <option value="Java">Java</option>
                  </select>
                  <select
                    value={codingDiffFilter}
                    onChange={(e) => setCodingDiffFilter(e.target.value)}
                    className={`px-3 py-2 rounded-xl border text-xs font-bold outline-none ${inputCls}`}
                  >
                    <option value="All">All Difficulties</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6 items-start">
                {/* Problem Selector List */}
                <div className="lg:col-span-4 space-y-2.5">
                  {filteredCodingProblems.map((prob) => {
                    const solved = solvedCodingIds.includes(prob.id);
                    const active = selectedCodingId === prob.id;
                    return (
                      <button
                        key={prob.id}
                        onClick={() => {
                          setSelectedCodingId(prob.id);
                          setShowCodeSolution(false);
                          setCodeCheckOutput(null);
                        }}
                        className={`w-full p-4 rounded-2xl border text-left transition-all ${
                          active ? 'border-cyan-400 bg-violet-600/15' : cardGlass
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="font-extrabold text-cyan-400">
                            {prob.language} • {prob.difficulty}
                          </span>
                          {solved && <span className="text-emerald-400 font-bold">✓ Solved</span>}
                        </div>
                        <div className="font-bold text-sm">{prob.title}</div>
                        <div className={`text-[11px] mt-0.5 ${textMuted}`}>{prob.topic}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Problem Workspace & Code Editor */}
                <div className={`lg:col-span-8 p-6 rounded-3xl border space-y-5 ${cardGlass}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-violet-500/15 text-violet-400">
                        {activeCodingProblem.language} • {activeCodingProblem.topic}
                      </span>
                      <h3 className="text-xl font-extrabold mt-2">{activeCodingProblem.title}</h3>
                    </div>

                    <button
                      onClick={() => {
                        const isSolved = solvedCodingIds.includes(activeCodingProblem.id);
                        setSolvedCodingIds((prev) =>
                          isSolved
                            ? prev.filter((id) => id !== activeCodingProblem.id)
                            : [...prev, activeCodingProblem.id]
                        );
                        showToast(isSolved ? 'Unmarked problem' : 'Problem Marked Solved ✓');
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                        solvedCodingIds.includes(activeCodingProblem.id)
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-800 text-slate-200'
                      }`}
                    >
                      {solvedCodingIds.includes(activeCodingProblem.id) ? 'Solved ✓' : 'Mark Solved'}
                    </button>
                  </div>

                  <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>
                    {activeCodingProblem.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <pre className="p-3.5 rounded-xl bg-slate-950 text-cyan-300 border border-slate-800 overflow-x-auto font-mono">
                      {activeCodingProblem.examples}
                    </pre>
                    <div className={`p-3.5 rounded-xl border space-y-1.5 ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div>
                        <strong>Constraints:</strong> {activeCodingProblem.constraints}
                      </div>
                      <div className="text-emerald-400 font-semibold">
                        <strong>Target Complexity:</strong> {activeCodingProblem.complexity}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Code Editor Area */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold flex items-center gap-1.5">
                        <Terminal className="w-4 h-4 text-cyan-400" />
                        Code Editor ({activeCodingProblem.language})
                      </span>
                      <span className="text-[10px] opacity-70">
                        Syntax Dry-Run Mode (No live remote execution backend)
                      </span>
                    </div>
                    <textarea
                      rows={9}
                      spellCheck={false}
                      value={userCodeMap[activeCodingProblem.id] ?? activeCodingProblem.starterCode}
                      onChange={(e) =>
                        setUserCodeMap((prev) => ({
                          ...prev,
                          [activeCodingProblem.id]: e.target.value
                        }))
                      }
                      className="w-full p-4 rounded-2xl bg-[#090d16] text-emerald-300 border border-slate-800 font-mono text-xs leading-relaxed outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        const code = (
                          userCodeMap[activeCodingProblem.id] ?? activeCodingProblem.starterCode
                        ).toLowerCase();
                        const passed = activeCodingProblem.keywords.every((kw) =>
                          code.includes(kw)
                        );
                        setCodeCheckOutput(
                          passed
                            ? '✓ Static Structure Check Passed: Key algorithmic constructs detected. Review complexity & edge cases below.'
                            : '⚠ Hint: Ensure your logic covers core lookup/partition constructs shown in the sample explanation.'
                        );
                      }}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold"
                    >
                      Run Structure Check (Demo)
                    </button>
                    <button
                      onClick={() => setShowCodeSolution(!showCodeSolution)}
                      className="px-4 py-2.5 rounded-xl border border-violet-500/40 text-violet-400 text-xs font-bold"
                    >
                      {showCodeSolution ? 'Hide Solution & Explanation' : 'View Optimal Solution'}
                    </button>
                  </div>

                  {codeCheckOutput && (
                    <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/40 text-xs text-cyan-300 font-semibold">
                      {codeCheckOutput}
                    </div>
                  )}

                  {showCodeSolution && (
                    <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-2 text-xs">
                      <div className="font-extrabold text-emerald-400">Optimal Reference Solution:</div>
                      <pre className="text-slate-200 font-mono overflow-x-auto">
                        {activeCodingProblem.solution}
                      </pre>
                      <p className="text-slate-400 pt-1">
                        <strong>Explanation:</strong> {activeCodingProblem.explanation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* ====================================================================
              9. COMPANY-BASED INTERVIEW PREPARATION
             ==================================================================== */}
          {activeTab === 'companies' && (
            <motion.div
              key="tab-companies"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                  Employer-Focused Guides
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                  Company-Based Interview Preparation
                </h2>
                <p className={`text-xs mt-1 ${textMuted}`}>
                  *Community-style practice guides and sample questions for educational preparation
                  — not confidential company leaks.
                </p>
              </div>

              {/* Company Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {COMPANY_GUIDES.map((comp) => (
                  <button
                    key={comp.id}
                    onClick={() => setSelectedCompanyId(comp.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedCompanyId === comp.id
                        ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-transparent shadow-md'
                        : darkMode
                        ? 'bg-slate-900 border-slate-800 text-slate-300'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {comp.name.split(' (')[0]}
                  </button>
                ))}
              </div>

              <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${cardGlass}`}>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/60 pb-4">
                  <div>
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/15 text-cyan-400">
                      {activeCompany.region} • {activeCompany.badge}
                    </span>
                    <h3 className="text-2xl font-extrabold mt-2">{activeCompany.name}</h3>
                    <p className={`text-xs sm:text-sm mt-1.5 max-w-3xl leading-relaxed ${textMuted}`}>
                      {activeCompany.overview}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-5 text-xs">
                  <div className={`p-4 rounded-2xl border space-y-2 ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-extrabold text-sm text-cyan-400">Typical Interview Stages</div>
                    {activeCompany.stages.map((st) => (
                      <div key={st} className="font-semibold">
                        {st}
                      </div>
                    ))}
                  </div>

                  <div className={`p-4 rounded-2xl border space-y-2 ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-extrabold text-sm text-violet-400">Common Focus Topics</div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeCompany.commonTopics.map((tp) => (
                        <span key={tp} className="px-2.5 py-1 rounded bg-violet-500/15 text-violet-300 font-semibold">
                          {tp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`p-4 rounded-2xl border space-y-2 ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-extrabold text-sm text-emerald-400">Preparation Checklist</div>
                    <ul className="space-y-1.5">
                      {activeCompany.checklist.map((chk) => (
                        <li key={chk} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{chk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <div className="font-extrabold text-sm mb-2.5">
                    Community-Style Sample Practice Questions
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {activeCompany.sampleQuestions.map((sq, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                          darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <span className="text-cyan-400 font-extrabold">Sample Q{idx + 1}: </span>
                        {sq}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ====================================================================
              10. AI INTERVIEW ASSISTANT
             ==================================================================== */}
          {activeTab === 'assistant' && (
            <motion.div
              key="tab-assistant"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Conversational Study Coach
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight">AI Interview Assistant</h2>
                <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>
                  Get instant structured guidance tailored to <strong>{selectedJob.title}</strong> (
                  {selectedJob.deptCode}). Powered by a transparent demo knowledge engine ready for
                  live LLM API integration.
                </p>

                <div className="space-y-2">
                  {[
                    `How do I prepare for a ${selectedJob.title} interview?`,
                    'How do I answer Tell me about yourself?',
                    'Explain SQL joins for interviews.',
                    'Give me 10 HR interview questions.',
                    'Explain the STAR method.',
                    'Create a 4-week BUBT preparation plan.'
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleSendAssistantMessage(prompt)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition-all ${
                        darkMode
                          ? 'bg-slate-900 border-slate-800 hover:border-cyan-400 text-slate-200'
                          : 'bg-white border-slate-200 hover:border-violet-500 text-slate-800'
                      }`}
                    >
                      <span>{prompt}</span>
                      <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              <div className={`lg:col-span-7 rounded-3xl border overflow-hidden flex flex-col ${cardGlass}`}>
                <div className={`px-6 py-4 border-b flex items-center justify-between ${borderSubtle}`}>
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">INTERVIEWPRO AI Coach</div>
                      <div className="text-[11px] text-emerald-400">
                        Demo Knowledge Engine • API-Ready Architecture
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 space-y-3.5 h-96 overflow-y-auto">
                  {assistantMessages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                          m.sender === 'user'
                            ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                            : darkMode
                            ? 'bg-slate-800/90 text-slate-100 border border-slate-700'
                            : 'bg-slate-100 text-slate-900 border border-slate-200'
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendAssistantMessage();
                  }}
                  className={`p-4 border-t flex gap-2 ${borderSubtle}`}
                >
                  <input
                    type="text"
                    value={assistantInput}
                    onChange={(e) => setAssistantInput(e.target.value)}
                    placeholder="Ask an interview question or request a study plan..."
                    className={`flex-1 px-4 py-2.5 rounded-xl border text-xs sm:text-sm outline-none ${inputCls}`}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Send className="w-4 h-4" />
                    Send
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* ====================================================================
              11. PERFORMANCE ANALYTICS & MY PROGRESS
             ==================================================================== */}
          {activeTab === 'progress' && (
            <motion.div
              key="tab-progress"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Analytics & Learning History
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                  My Interview Readiness & Progress
                </h2>
              </div>

              {/* KPI Summary Row */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <div className={`p-4 rounded-2xl border ${cardGlass}`}>
                  <div className={`text-xs ${textMuted}`}>Readiness Score</div>
                  <div className="text-2xl font-extrabold text-cyan-400 mt-1">
                    {overallReadinessScore}%
                  </div>
                </div>
                <div className={`p-4 rounded-2xl border ${cardGlass}`}>
                  <div className={`text-xs ${textMuted}`}>Questions Practiced</div>
                  <div className="text-2xl font-extrabold text-violet-400 mt-1">
                    {practicedQuestionIds.length}
                  </div>
                </div>
                <div className={`p-4 rounded-2xl border ${cardGlass}`}>
                  <div className={`text-xs ${textMuted}`}>Quiz Average</div>
                  <div className="text-2xl font-extrabold text-emerald-400 mt-1">
                    {quizAveragePct}%
                  </div>
                </div>
                <div className={`p-4 rounded-2xl border ${cardGlass}`}>
                  <div className={`text-xs ${textMuted}`}>Modules Done</div>
                  <div className="text-2xl font-extrabold text-blue-400 mt-1">
                    {completedModuleIds.length}/10
                  </div>
                </div>
                <div className={`p-4 rounded-2xl border ${cardGlass}`}>
                  <div className={`text-xs ${textMuted}`}>Learning Streak</div>
                  <div className="text-2xl font-extrabold text-amber-400 mt-1 flex items-center gap-1">
                    <Flame className="w-5 h-5" /> 5 Days
                  </div>
                </div>
              </div>

              {/* Recharts Analytics Row */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className={`p-5 rounded-3xl border ${cardGlass}`}>
                  <h3 className="font-bold text-sm mb-3">Weekly Practice Activity</h3>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={WEEKLY_ACTIVITY_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1e293b' : '#e2e8f0'} />
                        <XAxis dataKey="day" tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 11 }} />
                        <YAxis tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 11 }} />
                        <Tooltip />
                        <Line type="monotone" dataKey="questions" name="Questions" stroke="#8B5CF6" strokeWidth={2.5} />
                        <Line type="monotone" dataKey="quizScore" name="Quiz %" stroke="#06B6D4" strokeWidth={2.5} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className={`p-5 rounded-3xl border ${cardGlass}`}>
                  <h3 className="font-bold text-sm mb-3">Category Accuracy (%)</h3>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={CATEGORY_ACCURACY_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1e293b' : '#e2e8f0'} />
                        <XAxis dataKey="category" tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 10 }} />
                        <YAxis domain={[0, 100]} tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="accuracy" fill="#06B6D4" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className={`p-5 rounded-3xl border ${cardGlass}`}>
                  <h3 className="font-bold text-sm mb-3">6-Axis Readiness Radar</h3>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarSkillsData}>
                        <PolarGrid stroke={darkMode ? '#334155' : '#cbd5e1'} />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 10 }} />
                        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar dataKey="score" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Saved Jobs, Quiz History & Personal Goals */}
              <div className="grid lg:grid-cols-3 gap-6 text-xs">
                <div className={`p-5 rounded-3xl border space-y-3 ${cardGlass}`}>
                  <div className="font-extrabold text-sm">Saved Job Roles ({savedJobIds.length})</div>
                  {allJobs
                    .filter((j) => savedJobIds.includes(j.id))
                    .map((job) => (
                      <div
                        key={job.id}
                        className={`p-3 rounded-xl border flex items-center justify-between ${
                          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div>
                          <div className="font-bold">{job.title}</div>
                          <div className="text-[11px] text-cyan-400">{job.deptCode}</div>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedJobId(job.id);
                            switchView('job-details');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-violet-600 text-white font-bold"
                        >
                          Open
                        </button>
                      </div>
                    ))}
                </div>

                <div className={`p-5 rounded-3xl border space-y-3 ${cardGlass}`}>
                  <div className="font-extrabold text-sm">Quiz History ({quizHistory.length})</div>
                  {quizHistory.map((h) => (
                    <div
                      key={h.id}
                      className={`p-3 rounded-xl border flex items-center justify-between ${
                        darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div>
                        <div className="font-bold">{h.jobTitle}</div>
                        <div className={textMuted}>{h.date}</div>
                      </div>
                      <span className="font-extrabold text-emerald-400">
                        {h.score}/{h.total} ({h.percent}%)
                      </span>
                    </div>
                  ))}
                </div>

                <div className={`p-5 rounded-3xl border space-y-3 ${cardGlass}`}>
                  <div className="font-extrabold text-sm">Personal Preparation Goals</div>
                  <div className="space-y-2">
                    {personalGoals.map((g) => (
                      <div
                        key={g.id}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <button
                          onClick={() =>
                            setPersonalGoals((prev) =>
                              prev.map((item) => (item.id === g.id ? { ...item, done: !item.done } : item))
                            )
                          }
                          className="flex items-center gap-2 text-left"
                        >
                          {g.done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <span className={g.done ? 'line-through opacity-65' : ''}>{g.text}</span>
                        </button>
                        <button
                          onClick={() =>
                            setPersonalGoals((prev) => prev.filter((item) => item.id !== g.id))
                          }
                          className="text-slate-400 hover:text-rose-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newGoalText.trim()) return;
                      setPersonalGoals((prev) => [
                        ...prev,
                        { id: `g-${Date.now()}`, text: newGoalText.trim(), done: false }
                      ]);
                      setNewGoalText('');
                    }}
                    className="flex gap-2 pt-1"
                  >
                    <input
                      type="text"
                      value={newGoalText}
                      onChange={(e) => setNewGoalText(e.target.value)}
                      placeholder="Add new goal..."
                      className={`flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${inputCls}`}
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 rounded-xl bg-violet-600 text-white font-bold"
                    >
                      +
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ========================================================================
          GLOBAL SEARCH MODAL & DEPARTMENT EDITOR MODAL
         ======================================================================== */}
      <AnimatePresence>
        {globalSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className={`w-full max-w-lg rounded-3xl border p-5 shadow-2xl space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2 border-b border-slate-800/60 pb-3">
                <Search className="w-4 h-4 text-cyan-400" />
                <input
                  autoFocus
                  type="text"
                  value={globalSearchQuery}
                  onChange={(e) => setGlobalSearchQuery(e.target.value)}
                  placeholder="Jump to any of 82 BUBT job roles..."
                  className="flex-1 bg-transparent text-sm outline-none"
                />
                <button onClick={() => setGlobalSearchOpen(false)}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto space-y-1.5 text-xs">
                {allJobs
                  .filter(
                    (j) =>
                      j.title.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
                      j.deptCode.toLowerCase().includes(globalSearchQuery.toLowerCase())
                  )
                  .slice(0, 12)
                  .map((job) => (
                    <button
                      key={job.id}
                      onClick={() => {
                        setSelectedDeptId(job.deptId);
                        setSelectedJobId(job.id);
                        setGlobalSearchOpen(false);
                        switchView('job-details');
                      }}
                      className={`w-full p-2.5 rounded-xl flex items-center justify-between text-left ${
                        darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-bold">{job.title}</span>
                      <span className="text-cyan-400 font-bold">{job.deptCode}</span>
                    </button>
                  ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deptModalOpen && editingDept && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.form
              onSubmit={handleSaveDept}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className={`w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold">
                  {editingDept.isNew ? 'Add BUBT Department' : `Edit ${editingDept.code}`}
                </h3>
                <button type="button" onClick={() => setDeptModalOpen(false)}>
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
                  className={`px-3 py-2 rounded-xl border text-xs ${inputCls}`}
                />
                <input
                  required
                  type="text"
                  value={editingDept.name}
                  onChange={(e) => setEditingDept({ ...editingDept, name: e.target.value })}
                  placeholder="Department Name"
                  className={`col-span-2 px-3 py-2 rounded-xl border text-xs ${inputCls}`}
                />
              </div>
              <textarea
                rows={2}
                value={editingDept.description}
                onChange={(e) => setEditingDept({ ...editingDept, description: e.target.value })}
                placeholder="Short description..."
                className={`w-full px-3 py-2 rounded-xl border text-xs ${inputCls}`}
              />
              {editingDept.isNew && (
                <input
                  type="text"
                  value={editingDept.rolesText}
                  onChange={(e) => setEditingDept({ ...editingDept, rolesText: e.target.value })}
                  placeholder="Job roles (comma-separated)"
                  className={`w-full px-3 py-2 rounded-xl border text-xs ${inputCls}`}
                />
              )}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDeptModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-700 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold"
                >
                  Save Department
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}