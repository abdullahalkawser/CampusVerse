import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard, UserPlus, GraduationCap, ShieldCheck, UserCog, Users,
  MessageSquare, Briefcase, Award, MessageCircle, Building2, Calendar,
  Trophy, HeartHandshake, Bell, ShieldAlert, Settings, HelpCircle, Lock,
  Sun, Moon, LogOut, Search, Plus, CheckCircle2, XCircle, Clock, MapPin,
  Filter, ChevronRight, ChevronLeft, ChevronDown, ExternalLink, Bookmark,
  Share2, Flag, Send, Paperclip, FileText, Download, Printer, Sparkles,
  TrendingUp, Star, Eye, Edit3, Trash2, Check, X, Menu, Globe, Gift,
  Link, Mail, Phone, Hash, QrCode, RefreshCw, AlertTriangle, Info,
  ThumbsUp, SlidersHorizontal, ArrowUpRight, UserCheck, Building, DollarSign
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  Tooltip as RechartsTooltip, CartesianGrid, PieChart, Pie, Cell
} from 'recharts';

// ============================================================================
// 1. CONSTANTS, THEME TOKENS & HELPER UTILITIES
// ============================================================================

const STORAGE_KEY = 'bubt_connect_demo_state_v1';

const BUBT_DEPARTMENTS = [
  'CSE (Computer Science & Engineering)',
  'EEE (Electrical & Electronic Engineering)',
  'BBA (Bachelor of Business Administration)',
  'Economics',
  'English',
  'LLB (Law & Justice)',
  'Textile Engineering',
  'Mathematics & Statistics'
];

const COVER_GRADIENTS = [
  'from-indigo-600 via-violet-600 to-cyan-500',
  'from-blue-600 via-indigo-600 to-purple-700',
  'from-emerald-500 via-teal-600 to-cyan-600',
  'from-fuchsia-600 via-purple-600 to-indigo-600',
  'from-amber-500 via-orange-600 to-rose-600',
  'from-cyan-500 via-sky-600 to-indigo-700'
];

// Deterministic SVG Avatar generator so zero external image URLs ever fail
const getAvatarSvg = (name = 'BUBT User', seed = 0) => {
  const palettes = [
    ['#6366F1', '#8B5CF6'],
    ['#06B6D4', '#3B82F6'],
    ['#10B981', '#059669'],
    ['#F59E0B', '#EA580C'],
    ['#EC4899', '#8B5CF6'],
    ['#4F46E5', '#06B6D4']
  ];
  const [c1, c2] = palettes[Math.abs(seed) % palettes.length];
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('') || 'BU';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="28" fill="url(#g)"/>
    <circle cx="96" cy="24" r="26" fill="rgba(255,255,255,0.12)"/>
    <circle cx="20" cy="104" r="30" fill="rgba(255,255,255,0.08)"/>
    <text x="60" y="69" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="42">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

// ============================================================================
// 2. COMPREHENSIVE FICTIONAL BUBT DEMO DATABASE
// ============================================================================

const generateInitialDatabase = () => {
  const alumniSeedData = [
    { name: 'Tanvir Ahmed Chowdhury', dept: 'CSE (Computer Science & Engineering)', intake: 36, grad: 2020, role: 'Senior Software Engineer', company: 'Brain Station 23', loc: 'Dhaka, Bangladesh', skills: ['React', 'Node.js', 'AWS', 'System Design'], verified: true, featured: true, mentor: true, story: 'Led the core fintech payment gateway architecture serving 4M+ users in Bangladesh.' },
    { name: 'Nusrat Jahan Mim', dept: 'CSE (Computer Science & Engineering)', intake: 38, grad: 2021, role: 'Product Manager', company: 'bKash Limited', loc: 'Dhaka, Bangladesh', skills: ['Product Strategy', 'Agile', 'FinTech', 'Data Analytics'], verified: true, featured: true, mentor: true, story: 'Spearheaded merchant micro-lending UX improvements for over 350,000 SMEs.' },
    { name: 'Mahmudul Hasan Rafi', dept: 'CSE (Computer Science & Engineering)', intake: 32, grad: 2018, role: 'Staff Backend Engineer', company: 'Grab', loc: 'Singapore', skills: ['Go', 'Distributed Systems', 'Kubernetes', 'Kafka'], verified: true, featured: true, mentor: true, story: 'From BUBT Mirpur campus programming club to building high-throughput mobility systems in Singapore.' },
    { name: 'Sadia Afrin Tisha', dept: 'BBA (Bachelor of Business Administration)', intake: 35, grad: 2019, role: 'Brand & Growth Lead', company: 'Grameenphone', loc: 'Dhaka, Bangladesh', skills: ['Digital Marketing', 'Brand Strategy', 'Growth Hacking'], verified: true, featured: true, mentor: true, story: 'Launched youth digital literacy campaigns reaching 1.8 million students across Bangladesh.' },
    { name: 'Farhan Sadik Khan', dept: 'EEE (Electrical & Electronic Engineering)', intake: 34, grad: 2019, role: 'Embedded Systems Engineer', company: 'Tesla Energy Partner Lab', loc: 'Berlin, Germany', skills: ['Embedded C', 'IoT', 'PCB Design', 'Power Electronics'], verified: true, featured: true, mentor: true, story: 'Completed MSc in Germany after graduating from BUBT EEE; now builds smart grid telemetry.' },
    { name: 'Tasnim Tabassum', dept: 'CSE (Computer Science & Engineering)', intake: 40, grad: 2022, role: 'Frontend & Design Systems Engineer', company: 'Pathao', loc: 'Dhaka, Bangladesh', skills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'], verified: true, featured: false, mentor: true, story: 'Built Pathao Courier unified merchant design system.' },
    { name: 'Rezaul Karim Shuvo', dept: 'BBA (Bachelor of Business Administration)', intake: 31, grad: 2017, role: 'Founder & CEO', company: 'DhakaCart Logistics', loc: 'Dhaka, Bangladesh', skills: ['Entrepreneurship', 'Supply Chain', 'Venture Capital'], verified: true, featured: true, mentor: true, story: 'Founded a hyperlocal e-commerce logistics startup employing 140+ team members including 18 BUBT graduates.' },
    { name: 'Maliha Rahman', dept: 'Economics', intake: 37, grad: 2021, role: 'Economic Research Analyst', company: 'Policy Research Institute (PRI)', loc: 'Dhaka, Bangladesh', skills: ['Econometrics', 'Stata', 'Python', 'Macroeconomics'], verified: true, featured: false, mentor: true, story: 'Published research on SME digital transformation in post-pandemic Bangladesh.' },
    { name: 'Ariful Islam Sajib', dept: 'CSE (Computer Science & Engineering)', intake: 33, grad: 2018, role: 'Machine Learning Engineer', company: 'Shopify', loc: 'Toronto, Canada', skills: ['PyTorch', 'LLMs', 'Recommendation Systems', 'Python'], verified: true, featured: true, mentor: true, story: 'BUBT ICPC regionalist now working on merchant AI assistants in Toronto.' },
    { name: 'Jannatul Ferdous', dept: 'LLB (Law & Justice)', intake: 36, grad: 2020, role: 'Corporate Legal Counsel', company: 'Apex Law Chambers', loc: 'Dhaka, Bangladesh', skills: ['Corporate Law', 'IP Rights', 'Tech Compliance'], verified: true, featured: false, mentor: true, story: 'Advises Bangladeshi tech startups on cross-border incorporation and IP protection.' },
    { name: 'Mehedi Hasan Nayem', dept: 'Textile Engineering', intake: 35, grad: 2019, role: 'Sustainability & Apparel Manager', company: 'DBL Group', loc: 'Gazipur, Bangladesh', skills: ['Lean Manufacturing', 'Green Textile', 'Supply Chain'], verified: true, featured: false, mentor: true, story: 'Implemented zero-discharge water recycling initiatives across two RMG units.' },
    { name: 'Samira Akter', dept: 'English', intake: 39, grad: 2022, role: 'Senior Content & UX Writer', company: '10 Minute School', loc: 'Dhaka, Bangladesh', skills: ['UX Writing', 'EdTech', 'Curriculum Design', 'SEO'], verified: true, featured: false, mentor: true, story: 'Crafted interactive English communication modules for over 500,000 learners.' }
  ];

  const extraNames = [
    'Rakibul Hasan', 'Fariha Sultana', 'Nayeem Uddin', 'Sabrina Yasmin', 'Tariqul Islam',
    'Moushumi Akter', 'Shafiqul Alam', 'Rumana Parvin', 'Kamrul Hasan', 'Nadia Islam',
    'Zahidul Islam', 'Sharmin Akter', 'Asif Mahmud', 'Tania Rahman', 'Imran Hossain',
    'Farhana Yasmin', 'Sabbir Ahmed', 'Roksana Begum', 'Monirul Islam', 'Lubna Jahan',
    'Saiful Islam', 'Naznin Nahar', 'Habibur Rahman', 'Sumaiya Akter', 'Mizanur Rahman',
    'Ishrat Jahan', 'Touhidul Islam', 'Sonia Akter'
  ];

  const companiesPool = ['Brain Station 23', 'bKash Limited', 'Selise Digital', 'Enosis Solutions', 'TigerIT Bangladesh', 'Cefalo', 'Optimizely', 'Therap BD', 'Chaldal', 'Shohoz', 'Robi Axiata', 'BRAC Bank', 'Eastern Bank PLC', 'Square Pharmaceuticals'];
  const rolesPool = ['Software Engineer', 'QA Automation Engineer', 'DevOps Specialist', 'Business Analyst', 'UI/UX Designer', 'Network Engineer', 'Financial Analyst', 'HR & Talent Partner', 'Data Engineer', 'Project Coordinator'];
  const locationsPool = ['Dhaka, Bangladesh', 'Chattogram, Bangladesh', 'Sylhet, Bangladesh', 'London, UK', 'Berlin, Germany', 'Toronto, Canada', 'Sydney, Australia', 'Kuala Lumpur, Malaysia'];
  const skillsPool = ['JavaScript', 'React', 'Python', 'Java', 'SQL', 'Docker', 'Figma', 'Excel', 'Project Management', 'Cloud Computing', 'Cybersecurity', 'Data Science'];

  // Build 40 Alumni
  const alumni = [];
  alumniSeedData.forEach((item, idx) => {
    alumni.push({
      id: `ALM-${1001 + idx}`,
      roleType: 'Alumni',
      name: item.name,
      studentId: `1617${1103000 + idx}`,
      email: `${item.name.toLowerCase().replace(/[^a-z]/g, '.').replace(/\.\./g, '.')}@alumni.bubt.demo`,
      department: item.dept,
      intake: item.intake,
      section: (idx % 4) + 1,
      graduationYear: item.grad,
      profession: item.role,
      company: item.company,
      location: item.loc,
      skills: item.skills,
      verified: item.verified,
      featured: item.featured,
      isMentor: item.mentor,
      avatar: getAvatarSvg(item.name, idx),
      coverGradient: COVER_GRADIENTS[idx % COVER_GRADIENTS.length],
      bio: `${item.role} at ${item.company}. Proud BUBT ${item.dept.split(' ')[0]} Intake ${item.intake} alumnus passionate about mentoring current students and building impactful products.`,
      story: item.story,
      linkedin: `https://linkedin.com/in/bubt-demo-${idx + 1}`,
      github: `https://github.com/bubt-demo-${idx + 1}`,
      portfolio: `https://bubt-alumni-demo-${idx + 1}.example.com`,
      connectionsCount: 140 + idx * 17,
      rating: (4.7 + (idx % 4) * 0.1).toFixed(1),
      sessionsCompleted: 12 + idx * 3,
      availability: idx % 2 === 0 ? 'Weekends (8 PM - 10 PM BST)' : 'Thu & Fri (7 PM - 9 PM BST)'
    });
  });

  extraNames.forEach((name, i) => {
    const idx = alumniSeedData.length + i;
    const dept = BUBT_DEPARTMENTS[idx % BUBT_DEPARTMENTS.length];
    const intake = 28 + (idx % 20);
    const grad = 2015 + (idx % 10);
    const company = companiesPool[idx % companiesPool.length];
    const profession = rolesPool[idx % rolesPool.length];
    const location = locationsPool[idx % locationsPool.length];
    alumni.push({
      id: `ALM-${1001 + idx}`,
      roleType: 'Alumni',
      name,
      studentId: `1516${2103000 + idx}`,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@alumni.bubt.demo`,
      department: dept,
      intake,
      section: (idx % 5) + 1,
      graduationYear: grad,
      profession,
      company,
      location,
      skills: [skillsPool[idx % skillsPool.length], skillsPool[(idx + 3) % skillsPool.length], skillsPool[(idx + 6) % skillsPool.length]],
      verified: idx % 5 !== 0,
      featured: false,
      isMentor: false,
      avatar: getAvatarSvg(name, idx + 3),
      coverGradient: COVER_GRADIENTS[idx % COVER_GRADIENTS.length],
      bio: `${profession} at ${company}. BUBT ${dept.split(' ')[0]} Graduate (Intake ${intake}). Open to networking and industry referrals.`,
      story: '',
      linkedin: `https://linkedin.com/in/bubt-alumni-${idx}`,
      github: `https://github.com/bubt-alumni-${idx}`,
      portfolio: '',
      connectionsCount: 65 + (idx * 9) % 210,
      rating: '4.8',
      sessionsCompleted: 5,
      availability: 'Saturdays'
    });
  });

  // Build 30 Current Students
  const studentNames = [
    'Arafat Hossain', 'Mimma Akter', 'Samiul Alim', 'Nusrat Jahan Riya', 'Tahmid Hasan',
    'Fabiha Bushra', 'Rafiul Islam', 'Sanjida Akter', 'Nafis Fuad', 'Tasfia Tasnim',
    'Mahir Faisal', 'Jannatul Maowa', 'Shadman Sakib', 'Humayra Kabir', 'Ziadul Karim',
    'Anika Tabassum', 'Redwan Ahmed', 'Sadia Islam', 'Fahim Shahriar', 'Raisa Nawar',
    'Tanvir Mahtab', 'Nabila Chowdhury', 'Istiak Ahmed', 'Lamia Akter', 'Sajibur Rahman',
    'Farzana Yeasmin', 'Hasibul Hasan', 'Mehnaz Tabassum', 'Rashedul Islam', 'Tamanna Akter'
  ];

  const students = studentNames.map((name, idx) => {
    const dept = BUBT_DEPARTMENTS[idx % BUBT_DEPARTMENTS.length];
    const intake = 47 + (idx % 6);
    const semester = ((idx % 8) + 1);
    return {
      id: `STU-${2001 + idx}`,
      roleType: 'Student',
      name,
      studentId: `21225103${String(101 + idx).padStart(3, '0')}`,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@student.bubt.demo`,
      department: dept,
      intake,
      section: (idx % 4) + 1,
      semester: `${semester}${semester === 1 ? 'st' : semester === 2 ? 'nd' : semester === 3 ? 'rd' : 'th'} Semester`,
      graduationYear: 2026 + (idx % 3),
      profession: `Undergraduate Student (${dept.split(' ')[0]})`,
      company: 'BUBT Campus, Rupnagar, Mirpur-2',
      location: 'Dhaka, Bangladesh',
      skills: [skillsPool[idx % skillsPool.length], skillsPool[(idx + 2) % skillsPool.length], 'Problem Solving'],
      verified: idx % 3 !== 0,
      avatar: getAvatarSvg(name, idx + 15),
      coverGradient: COVER_GRADIENTS[(idx + 2) % COVER_GRADIENTS.length],
      bio: `Current ${dept.split(' ')[0]} student at BUBT (Intake ${intake}). Actively participating in BUBT IT Club, research seminars, and seeking internship mentorship.`,
      linkedin: `https://linkedin.com/in/bubt-student-${idx}`,
      github: `https://github.com/bubt-student-${idx}`,
      portfolio: '',
      connectionsCount: 34 + idx * 4
    };
  });

  // 15 Companies
  const companies = [
    { id: 'CMP-1', name: 'Brain Station 23', industry: 'Software & IT Services', location: 'Mohakhali, Dhaka', employees: '750+', alumniCount: 34, verified: true, foundedByAlumni: false, desc: 'Leading global software outsourcing and enterprise digital transformation company in Bangladesh.', openRoles: 4 },
    { id: 'CMP-2', name: 'bKash Limited', industry: 'FinTech & Mobile Banking', location: 'Gulshan, Dhaka', employees: '2,500+', alumniCount: 28, verified: true, foundedByAlumni: false, desc: 'Largest mobile financial service provider empowering financial inclusion across Bangladesh.', openRoles: 3 },
    { id: 'CMP-3', name: 'DhakaCart Logistics', industry: 'E-Commerce & Supply Chain', location: 'Mirpur, Dhaka', employees: '140+', alumniCount: 18, verified: true, foundedByAlumni: true, desc: 'Founded by BUBT BBA Alumnus Rezaul Karim Shuvo; providing next-day SME fulfillment.', openRoles: 2 },
    { id: 'CMP-4', name: 'Pathao Ltd.', industry: 'Mobility & SuperApp', location: 'Gulshan-2, Dhaka', employees: '600+', alumniCount: 21, verified: true, foundedByAlumni: false, desc: 'On-demand ride-sharing, food delivery, and e-commerce logistics platform.', openRoles: 2 },
    { id: 'CMP-5', name: 'Enosis Solutions', industry: 'Enterprise Software', location: 'Gulshan, Dhaka', employees: '400+', alumniCount: 19, verified: true, foundedByAlumni: false, desc: 'Custom software engineering partner for North American enterprise SaaS products.', openRoles: 2 },
    { id: 'CMP-6', name: 'Grameenphone Ltd.', industry: 'Telecommunications & Digital', location: 'Bashundhara, Dhaka', employees: '2,000+', alumniCount: 25, verified: true, foundedByAlumni: false, desc: 'Leading telecommunications and digital connectivity service provider in Bangladesh.', openRoles: 1 },
    { id: 'CMP-7', name: 'NexGen Cloud BD', industry: 'Cloud & DevOps', location: 'Banani, Dhaka', employees: '65+', alumniCount: 14, verified: true, foundedByAlumni: true, desc: 'Co-founded by BUBT CSE Intake 34 alumni specializing in Kubernetes and cloud migration.', openRoles: 2 },
    { id: 'CMP-8', name: 'Selise Digital Platforms', industry: 'Digital Engineering', location: 'Dhanmondi, Dhaka', employees: '500+', alumniCount: 16, verified: true, foundedByAlumni: false, desc: 'Swiss-Bangladeshi software engineering and digital strategy powerhouse.', openRoles: 1 },
    { id: 'CMP-9', name: 'DBL Group', industry: 'Textiles & Sustainability', location: 'Gazipur & Dhaka', employees: '35,000+', alumniCount: 22, verified: true, foundedByAlumni: false, desc: 'Diversified conglomerate with award-winning green textile manufacturing.', openRoles: 1 },
    { id: 'CMP-10', name: '10 Minute School', industry: 'EdTech', location: 'DOHS Mohakhali, Dhaka', employees: '350+', alumniCount: 15, verified: true, foundedByAlumni: false, desc: 'Bangladesh’s largest online educational platform democratizing quality learning.', openRoles: 1 },
    { id: 'CMP-11', name: 'Cefalo Bangladesh', industry: 'Software Consulting', location: 'Dhanmondi, Dhaka', employees: '220+', alumniCount: 12, verified: true, foundedByAlumni: false, desc: 'Norwegian-owned software development center building high-scale media & SaaS apps.', openRoles: 1 },
    { id: 'CMP-12', name: 'Mirpur FinLabs', industry: 'AI & Financial Analytics', location: 'Mirpur-10, Dhaka', employees: '45+', alumniCount: 11, verified: true, foundedByAlumni: true, desc: 'Startup incubated by BUBT alumni building credit-scoring APIs for local banks.', openRoles: 1 },
    { id: 'CMP-13', name: 'Therap (BD) Ltd.', industry: 'Healthcare IT', location: 'Banani, Dhaka', employees: '600+', alumniCount: 17, verified: true, foundedByAlumni: false, desc: 'Global leader in electronic documentation for human services and healthcare.', openRoles: 0 },
    { id: 'CMP-14', name: 'Apex Law Chambers', industry: 'Corporate & Tech Law', location: 'Motijheel, Dhaka', employees: '55+', alumniCount: 8, verified: true, foundedByAlumni: false, desc: 'Full-service corporate law firm specializing in fintech regulation and IP.', openRoles: 0 },
    { id: 'CMP-15', name: 'GreenThread Apparels', industry: 'Eco-Fashion Export', location: 'Uttara, Dhaka', employees: '320+', alumniCount: 13, verified: false, foundedByAlumni: true, desc: 'Founded by BUBT Textile alumni exporting organic knitwear to Europe.', openRoles: 0 }
  ];

  // 20 Jobs
  const jobTemplates = [
    { title: 'Frontend Engineer (React / Next.js)', company: 'Brain Station 23', loc: 'Dhaka (Hybrid)', salary: 'BDT 65,000 - 95,000', type: 'Full-time', level: 'Mid-Level', category: 'Software Engineering', postedBy: 'Tanvir Ahmed Chowdhury', skills: ['React', 'JavaScript', 'Tailwind CSS'] },
    { title: 'Software Engineer Intern (Frontend & UI)', company: 'Pathao', loc: 'Dhaka (On-site)', salary: 'BDT 20,000 - 25,000', type: 'Internship', level: 'Entry / Student', category: 'Internship', postedBy: 'Tasnim Tabassum', skills: ['HTML/CSS', 'React', 'Git'] },
    { title: 'Associate Product Manager (FinTech)', company: 'bKash Limited', loc: 'Dhaka (On-site)', salary: 'BDT 75,000 - 110,000', type: 'Full-time', level: 'Mid-Level', category: 'Product & Business', postedBy: 'Nusrat Jahan Mim', skills: ['Product Analytics', 'SQL', 'User Research'] },
    { title: 'Junior Backend Developer (Node.js / Go)', company: 'NexGen Cloud BD', loc: 'Mirpur, Dhaka', salary: 'BDT 45,000 - 65,000', type: 'Full-time', level: 'Fresher / Junior', category: 'Software Engineering', postedBy: 'Mahmudul Hasan Rafi', skills: ['Node.js', 'PostgreSQL', 'Docker'] },
    { title: 'Supply Chain & Operations Executive', company: 'DhakaCart Logistics', loc: 'Mirpur, Dhaka', salary: 'BDT 38,000 - 52,000', type: 'Full-time', level: 'Fresher / Junior', category: 'Business & Operations', postedBy: 'Rezaul Karim Shuvo', skills: ['Excel', 'Operations', 'ERP'] },
    { title: 'Brand Marketing Intern', company: 'Grameenphone', loc: 'Bashundhara, Dhaka', salary: 'BDT 22,000', type: 'Internship', level: 'Entry / Student', category: 'Marketing & Growth', postedBy: 'Sadia Afrin Tisha', skills: ['Social Media', 'Copywriting', 'Canva'] },
    { title: 'QA Automation Engineer', company: 'Enosis Solutions', loc: 'Gulshan, Dhaka', salary: 'BDT 55,000 - 80,000', type: 'Full-time', level: 'Mid-Level', category: 'Software Engineering', postedBy: 'Rakibul Hasan', skills: ['Selenium', 'Cypress', 'JavaScript'] },
    { title: 'Industrial & Sustainability Trainee', company: 'DBL Group', loc: 'Gazipur', salary: 'BDT 35,000 - 45,000', type: 'Full-time', level: 'Fresher / Junior', category: 'Textile & Engineering', postedBy: 'Mehedi Hasan Nayem', skills: ['Lean Six Sigma', 'Textile QA'] },
    { title: 'Junior UX & Content Writer', company: '10 Minute School', loc: 'Dhaka (Hybrid)', salary: 'BDT 35,000 - 48,000', type: 'Full-time', level: 'Fresher / Junior', category: 'Content & Design', postedBy: 'Samira Akter', skills: ['UX Writing', 'English', 'Research'] },
    { title: 'Corporate Legal Intern', company: 'Apex Law Chambers', loc: 'Motijheel, Dhaka', salary: 'BDT 18,000', type: 'Internship', level: 'Entry / Student', category: 'Law & Compliance', postedBy: 'Jannatul Ferdous', skills: ['Legal Drafting', 'Corporate Law'] },
    { title: 'Data & Econometrics Research Assistant', company: 'Policy Research Institute (PRI)', loc: 'Banani, Dhaka', salary: 'BDT 42,000 - 55,000', type: 'Contract', level: 'Fresher / Junior', category: 'Data & Research', postedBy: 'Maliha Rahman', skills: ['Python', 'Stata', 'Data Visualization'] },
    { title: 'DevOps & Cloud Engineer', company: 'Selise Digital Platforms', loc: 'Dhaka (Remote-First)', salary: 'BDT 90,000 - 135,000', type: 'Full-time', level: 'Senior', category: 'Cloud & Infrastructure', postedBy: 'Tanvir Ahmed Chowdhury', skills: ['AWS', 'Kubernetes', 'Terraform'] },
    { title: 'Junior UI/UX Designer', company: 'Cefalo Bangladesh', loc: 'Dhanmondi, Dhaka', salary: 'BDT 50,000 - 70,000', type: 'Full-time', level: 'Fresher / Junior', category: 'Content & Design', postedBy: 'Tasnim Tabassum', skills: ['Figma', 'Design Systems', 'Prototyping'] },
    { title: 'AI / NLP Research Intern', company: 'Mirpur FinLabs', loc: 'Mirpur-10, Dhaka', salary: 'BDT 25,000', type: 'Internship', level: 'Entry / Student', category: 'Data & Research', postedBy: 'Ariful Islam Sajib', skills: ['Python', 'PyTorch', 'NLP'] },
    { title: 'Embedded Firmware Developer', company: 'NexGen Cloud BD', loc: 'Dhaka', salary: 'BDT 60,000 - 85,000', type: 'Full-time', level: 'Mid-Level', category: 'Textile & Engineering', postedBy: 'Farhan Sadik Khan', skills: ['C/C++', 'RTOS', 'MQTT'] },
    { title: 'Junior Financial Analyst', company: 'DhakaCart Logistics', loc: 'Mirpur, Dhaka', salary: 'BDT 40,000 - 55,000', type: 'Full-time', level: 'Fresher / Junior', category: 'Product & Business', postedBy: 'Rezaul Karim Shuvo', skills: ['Financial Modeling', 'Excel'] },
    { title: 'Full-Stack MERN Developer', company: 'Brain Station 23', loc: 'Dhaka (Hybrid)', salary: 'BDT 70,000 - 105,000', type: 'Full-time', level: 'Mid-Level', category: 'Software Engineering', postedBy: 'Tanvir Ahmed Chowdhury', skills: ['MongoDB', 'Express', 'React', 'Node.js'] },
    { title: 'Customer Experience Analyst', company: 'bKash Limited', loc: 'Dhaka', salary: 'BDT 48,000 - 65,000', type: 'Full-time', level: 'Fresher / Junior', category: 'Product & Business', postedBy: 'Nusrat Jahan Mim', skills: ['CRM', 'Data Analysis', 'Communication'] },
    { title: 'Technical Support & Network Trainee', company: 'Grameenphone', loc: 'Dhaka', salary: 'BDT 32,000', type: 'Internship', level: 'Entry / Student', category: 'Cloud & Infrastructure', postedBy: 'Farhan Sadik Khan', skills: ['Networking', 'Linux', 'CCNA'] },
    { title: 'Export Merchandising Executive', company: 'GreenThread Apparels', loc: 'Uttara, Dhaka', salary: 'BDT 42,000 - 60,000', type: 'Full-time', level: 'Fresher / Junior', category: 'Textile & Engineering', postedBy: 'Mehedi Hasan Nayem', skills: ['Merchandising', 'Costing', 'Buyer Communication'] }
  ];

  const jobs = jobTemplates.map((j, idx) => ({
    id: `JOB-${301 + idx}`,
    ...j,
    deadline: `2026-12-${String(10 + (idx % 18)).padStart(2, '0')}`,
    postedAgo: `${(idx % 6) + 1}d ago`,
    applicantsCount: 14 + idx * 3,
    description: `Exciting opportunity at ${j.company} referred directly by BUBT Alumni (${j.postedBy}). Ideal for motivated BUBT students and graduates looking to build high-impact solutions in a collaborative engineering & business environment.`
  }));

  // 12 Community Posts
  const posts = [
    {
      id: 'POST-1',
      authorId: 'ALM-1001',
      authorName: 'Tanvir Ahmed Chowdhury',
      authorRole: 'Senior Software Engineer @ Brain Station 23 • CSE Intake 36',
      authorAvatar: getAvatarSvg('Tanvir Ahmed Chowdhury', 0),
      verified: true,
      category: 'Career & Hiring',
      timeAgo: '2 hours ago',
      content: 'We are expanding our React & Node.js engineering pods at Brain Station 23! I am happy to refer 5 final-year BUBT CSE students or recent graduates who have strong fundamentals in JavaScript, Data Structures, and clean GitHub projects. Drop your portfolio focus in the comments!',
      hashtags: ['#BUBTAlumni', '#Hiring', '#ReactJS', '#SoftwareEngineering'],
      likes: 84,
      likedByMe: false,
      bookmarked: false,
      comments: [
        { id: 'C-1', author: 'Arafat Hossain (CSE Intake 48)', text: 'Thank you vaiya! Just built a full-stack campus transit tracker using React and PostgreSQL. Would love your feedback.', time: '1h ago' },
        { id: 'C-2', author: 'Tasnim Tabassum (CSE Intake 40)', text: 'Awesome initiative Tanvir vai! BUBT devs are doing great work across Dhaka tech teams.', time: '42m ago' }
      ]
    },
    {
      id: 'POST-2',
      authorId: 'ALM-1002',
      authorName: 'Nusrat Jahan Mim',
      authorRole: 'Product Manager @ bKash Limited • CSE Intake 38',
      authorAvatar: getAvatarSvg('Nusrat Jahan Mim', 1),
      verified: true,
      category: 'Industry Insights',
      timeAgo: '5 hours ago',
      content: 'Transitioning from a Software Engineering background at BUBT to Product Management at bKash taught me one golden rule: fall in love with the user problem before writing a single line of code. Hosting a 45-minute AMA session this Friday for BUBT juniors interested in APM roles!',
      hashtags: ['#ProductManagement', '#FinTech', '#BUBTConnect', '#CareerGrowth'],
      likes: 112,
      likedByMe: true,
      bookmarked: true,
      comments: [
        { id: 'C-3', author: 'Mimma Akter (BBA Intake 49)', text: 'Registered! Can BBA students also break into Associate Product Manager roles?', time: '3h ago' },
        { id: 'C-4', author: 'Nusrat Jahan Mim', text: '100% yes Mimma! Business acumen + basic SQL/analytics is a superpower in PM.', time: '2h ago' }
      ]
    },
    {
      id: 'POST-3',
      authorId: 'ALM-1007',
      authorName: 'Rezaul Karim Shuvo',
      authorRole: 'Founder & CEO @ DhakaCart Logistics • BBA Intake 31',
      authorAvatar: getAvatarSvg('Rezaul Karim Shuvo', 6),
      verified: true,
      category: 'Entrepreneurship',
      timeAgo: '1 day ago',
      content: 'Seven years ago, we sketched our first delivery route map at the BUBT Mirpur canteen. Today DhakaCart crossed 1.2 million completed merchant deliveries with 18 BUBT alumni leading operations, finance, and engineering. Never underestimate what starts on our campus!',
      hashtags: ['#StartupBD', '#BUBTEntrepreneurs', '#BBA', '#SuccessStory'],
      likes: 165,
      likedByMe: false,
      bookmarked: false,
      comments: [
        { id: 'C-5', author: 'Sadia Afrin Tisha (BBA Intake 35)', text: 'So inspiring Shuvo vai! Proud of what you have built.', time: '20h ago' }
      ]
    },
    {
      id: 'POST-4',
      authorId: 'ALM-1003',
      authorName: 'Mahmudul Hasan Rafi',
      authorRole: 'Staff Backend Engineer @ Grab (Singapore) • CSE Intake 32',
      authorAvatar: getAvatarSvg('Mahmudul Hasan Rafi', 2),
      verified: true,
      category: 'Technical Q&A',
      timeAgo: '1 day ago',
      content: 'For BUBT students preparing for international remote or relocation interviews: focus deeply on Concurrency, Database Indexing, Caching strategies, and clear system trade-offs. Feel free to ask any system design question below!',
      hashtags: ['#SystemDesign', '#Backend', '#BUBTCSE', '#TechInterviews'],
      likes: 97,
      likedByMe: false,
      bookmarked: false,
      comments: []
    },
    {
      id: 'POST-5',
      authorId: 'STU-2001',
      authorName: 'Arafat Hossain',
      authorRole: 'CSE Student (Intake 48) • BUBT Campus',
      authorAvatar: getAvatarSvg('Arafat Hossain', 15),
      verified: true,
      category: 'Academic & Research',
      timeAgo: '2 days ago',
      content: 'Our final-year thesis group is researching Bengali Natural Language Processing for automated legal document summarization. Are there any BUBT CSE or LLB alumni working in LegalTech or NLP who could spare 15 minutes to review our dataset approach?',
      hashtags: ['#NLP', '#BengaliAI', '#ThesisHelp', '#BUBTResearch'],
      likes: 43,
      likedByMe: false,
      bookmarked: false,
      comments: [
        { id: 'C-6', author: 'Ariful Islam Sajib (CSE Intake 33)', text: 'DM me your abstract Arafat, happy to share pointers on transformer fine-tuning for Bangla.', time: '1d ago' }
      ]
    },
    {
      id: 'POST-6',
      authorId: 'ALM-1005',
      authorName: 'Farhan Sadik Khan',
      authorRole: 'Embedded Systems Engineer (Berlin) • EEE Intake 34',
      authorAvatar: getAvatarSvg('Farhan Sadik Khan', 4),
      verified: true,
      category: 'Higher Studies',
      timeAgo: '3 days ago',
      content: 'Quick guide for BUBT EEE & CSE students aiming for tuition-free Masters in Germany: start preparing your SOP, IELTS/TOEFL, and APS documentation at least 9 months before the winter intake deadline. Happy to review 3 SOP drafts this month!',
      hashtags: ['#StudyInGermany', '#BUBTEEE', '#HigherStudies', '#Mentorship'],
      likes: 129,
      likedByMe: false,
      bookmarked: true,
      comments: []
    }
  ];

  // 10 Upcoming Events
  const events = [
    { id: 'EVT-1', title: 'BUBT Grand Alumni Reunion & Gala Night 2026', category: 'Alumni Reunion', date: '2026-12-18', time: '04:00 PM - 10:00 PM', venue: 'BUBT Permanent Campus Auditorium, Rupnagar, Mirpur-2', seats: 500, registeredCount: 412, isRegistered: true, badge: 'In 18 Days', gradient: 'from-indigo-600 to-purple-700', desc: 'Annual flagship gathering bringing together 500+ BUBT alumni, faculty members, and student leaders for networking, cultural showcase, and dinner.' },
    { id: 'EVT-2', title: 'Tech Career Bootcamp & On-Spot CV Clinic', category: 'Career Seminar', date: '2026-12-08', time: '10:30 AM - 02:30 PM', venue: 'Hall Room 2, Building 2, BUBT Campus', seats: 180, registeredCount: 154, isRegistered: false, badge: 'In 8 Days', gradient: 'from-cyan-600 to-blue-700', desc: '1-on-1 resume reviews and mock technical/HR interviews conducted by senior BUBT alumni from Brain Station 23, bKash, and Pathao.' },
    { id: 'EVT-3', title: 'CSE Intake 30–40 Decade Batch Meetup', category: 'Batch Reunion', date: '2026-12-24', time: '05:30 PM - 09:30 PM', venue: 'Lakeshore Hotel Banquet, Gulshan-2, Dhaka', seats: 120, registeredCount: 98, isRegistered: false, badge: 'In 24 Days', gradient: 'from-violet-600 to-fuchsia-600', desc: 'Exclusive evening reunion for CSE graduates from Intakes 30 to 40 to reconnect and launch the CSE Student Scholarship Endowment.' },
    { id: 'EVT-4', title: 'BBA & Economics FinTech & Startup Summit', category: 'Industry Workshop', date: '2027-01-09', time: '11:00 AM - 04:00 PM', venue: 'BUBT International Conference Hall', seats: 250, registeredCount: 176, isRegistered: false, badge: 'Upcoming', gradient: 'from-emerald-600 to-teal-700', desc: 'Panel discussions with BUBT alumni founders, venture capitalists, and corporate banking leaders.' },
    { id: 'EVT-5', title: 'Global Higher Studies & Scholarship Webinar', category: 'Networking Event', date: '2026-12-12', time: '08:30 PM - 10:00 PM (BST)', venue: 'Online Interactive Livestream (Zoom + BUBT Connect)', seats: 400, registeredCount: 289, isRegistered: true, badge: 'In 12 Days', gradient: 'from-blue-600 to-indigo-600', desc: 'BUBT alumni studying and working in Canada, Germany, UK, USA, and Australia share funding and admission roadmaps.' },
    { id: 'EVT-6', title: 'EEE & Textile Sustainable Innovation Expo', category: 'Department Reunion', date: '2027-01-16', time: '10:00 AM - 03:00 PM', venue: 'BUBT Engineering Lab Plaza', seats: 200, registeredCount: 112, isRegistered: false, badge: 'Upcoming', gradient: 'from-amber-500 to-orange-600', desc: 'Student hardware & green textile prototypes evaluated by alumni industry leaders from DBL Group and power sector.' },
    { id: 'EVT-7', title: 'Women in Tech & Leadership BUBT Meetup', category: 'Networking Event', date: '2027-01-22', time: '03:00 PM - 06:00 PM', venue: 'BUBT Seminar Hall 1', seats: 150, registeredCount: 119, isRegistered: false, badge: 'Upcoming', gradient: 'from-pink-600 to-rose-600', desc: 'Empowering female BUBT students through mentorship circles led by accomplished women alumni.' },
    { id: 'EVT-8', title: 'Law & Corporate Governance Symposium', category: 'Department Reunion', date: '2027-02-04', time: '02:00 PM - 05:30 PM', venue: 'BUBT Moot Court Auditorium', seats: 140, registeredCount: 88, isRegistered: false, badge: 'Upcoming', gradient: 'from-slate-700 to-indigo-800', desc: 'Insights on corporate practice, judiciary preparation, and technology law from LLB alumni.' }
  ];

  // 15 Notifications
  const notifications = [
    { id: 'NOTIF-1', type: 'connection', title: 'New Connection Request', desc: 'Tasnim Tabassum (Product Designer @ Pathao) wants to connect with you.', time: '10m ago', read: false },
    { id: 'NOTIF-2', type: 'job', title: 'Alumni Referral Match', desc: 'Tanvir Ahmed Chowdhury posted "Frontend Engineer (React / Next.js)" at Brain Station 23.', time: '1h ago', read: false },
    { id: 'NOTIF-3', type: 'mentorship', title: 'Mentorship Session Confirmed', desc: 'Your 1-on-1 Career Roadmap session with Nusrat Jahan Mim is scheduled for Friday 8:00 PM.', time: '3h ago', read: false },
    { id: 'NOTIF-4', type: 'verification', title: 'Verified Badge Active', desc: 'Your BUBT Demo Profile verification badge is active across the network.', time: '5h ago', read: true },
    { id: 'NOTIF-5', type: 'event', title: 'Event Pass Ready', desc: 'Your QR Digital Pass for BUBT Grand Alumni Reunion 2026 is ready to download.', time: '1d ago', read: true },
    { id: 'NOTIF-6', type: 'message', title: 'New Direct Message', desc: 'Mahmudul Hasan Rafi replied to your message about system design resources.', time: '1d ago', read: false },
    { id: 'NOTIF-7', type: 'community', title: 'Post Milestone', desc: 'Your discussion post reached 50+ likes from BUBT students & alumni.', time: '2d ago', read: true },
    { id: 'NOTIF-8', type: 'job', title: 'Application Under Review', desc: 'Your demo application for Software Engineer Intern at Pathao moved to Under Review.', time: '2d ago', read: true }
  ];

  // 10 Pending Verification Requests (for Admin Panel)
  const verificationRequests = [
    { id: 'VER-101', name: 'Kazi Tanvirul Islam', type: 'Alumni', studentId: '17182103089', dept: 'CSE (Computer Science & Engineering)', intake: 39, gradYear: 2022, company: 'Cefalo Bangladesh', status: 'Pending', submittedAt: '2026-11-30 14:20', docName: 'BUBT_Provisional_Cert_17182103089.pdf' },
    { id: 'VER-102', name: 'Nusrat Sharmin', type: 'Alumni', studentId: '16171103044', dept: 'BBA (Bachelor of Business Administration)', intake: 36, gradYear: 2020, company: 'BRAC Bank PLC', status: 'Pending', submittedAt: '2026-11-30 12:05', docName: 'Convocation_Certificate_BBA36.pdf' },
    { id: 'VER-103', name: 'Samiul Alim', type: 'Student', studentId: '22235103114', dept: 'CSE (Computer Science & Engineering)', intake: 50, gradYear: 2027, company: 'Current Student (5th Sem)', status: 'Pending', submittedAt: '2026-11-29 19:40', docName: 'BUBT_Student_ID_Card_FrontBack.jpg' },
    { id: 'VER-104', name: 'Farhana Akter Rupa', type: 'Alumni', studentId: '15162103012', dept: 'EEE (Electrical & Electronic Engineering)', intake: 34, gradYear: 2019, company: 'DESCO', status: 'Under Review', submittedAt: '2026-11-29 16:15', docName: 'EEE_Transcript_15162103012.pdf' },
    { id: 'VER-105', name: 'Mahfuzur Rahman', type: 'Alumni', studentId: '18192103105', dept: 'English', intake: 41, gradYear: 2023, company: 'British Council BD', status: 'Pending', submittedAt: '2026-11-29 11:30', docName: 'BUBT_ID_and_Degree_Scan.pdf' },
    { id: 'VER-106', name: 'Tanjila Tabassum', type: 'Student', studentId: '23245103077', dept: 'LLB (Law & Justice)', intake: 52, gradYear: 2028, company: 'Current Student (3rd Sem)', status: 'Pending', submittedAt: '2026-11-28 21:10', docName: 'Semester_Registration_Slip.pdf' },
    { id: 'VER-107', name: 'Shakhawat Hossain', type: 'Alumni', studentId: '14151103028', dept: 'Textile Engineering', intake: 32, gradYear: 2018, company: 'Viyellatex Group', status: 'Verified', submittedAt: '2026-11-28 15:00', docName: 'Textile_Graduation_Cert.pdf' },
    { id: 'VER-108', name: 'Rukaiya Binte Karim', type: 'Alumni', studentId: '17181103063', dept: 'Economics', intake: 38, gradYear: 2022, company: 'Standard Chartered BD', status: 'Pending', submittedAt: '2026-11-28 10:45', docName: 'Economics_Degree_Verification.pdf' }
  ];

  // Donation Campaigns (Simulated)
  const donationCampaigns = [
    { id: 'DON-1', title: 'BUBT Merit & Need-Based Student Scholarship Fund', category: 'Scholarship Contribution', raised: 1850000, goal: 2500000, donors: 142, desc: 'Supporting brilliant BUBT students facing financial hardship so no talent drops out due to tuition challenges.' },
    { id: 'DON-2', title: 'Student Innovation, Robotics & AI Lab Grant', category: 'Research Funding', raised: 920000, goal: 1500000, donors: 86, desc: 'Funding GPU workstations, IoT kits, and international hackathon travel grants for BUBT student teams.' },
    { id: 'DON-3', title: 'Emergency Student Medical & Welfare Support', category: 'Student Financial Support', raised: 640000, goal: 800000, donors: 95, desc: 'Rapid community response fund managed transparently by alumni volunteers for urgent student medical needs.' }
  ];

  // Initial Chat Conversations
  const chats = {
    'ALM-1001': [
      { id: 'm1', sender: 'them', text: 'Assalamu Alaikum! Saw your profile on BUBT Connect. How is your final year going?', time: '10:15 AM' },
      { id: 'm2', sender: 'me', text: 'Walaikum Assalam Tanvir vai! Going great, currently building a full-stack React project and preparing for internships.', time: '10:18 AM' },
      { id: 'm3', sender: 'them', text: 'That is awesome. Share your GitHub link whenever ready—we are opening junior frontend roles next month.', time: '10:20 AM' }
    ],
    'ALM-1002': [
      { id: 'm4', sender: 'them', text: 'Hi! Looking forward to our mentorship session this Friday.', time: 'Yesterday' }
    ]
  };

  return {
    alumni,
    students,
    companies,
    jobs,
    posts,
    events,
    notifications,
    verificationRequests,
    donationCampaigns,
    chats,
    connectedIds: ['ALM-1001', 'ALM-1002', 'ALM-1007', 'STU-2001'],
    pendingOutgoingIds: ['ALM-1003'],
    incomingRequests: ['ALM-1006', 'STU-2004'],
    followedIds: ['ALM-1001', 'ALM-1002', 'ALM-1003', 'ALM-1005'],
    favoriteAlumniIds: ['ALM-1001', 'ALM-1002', 'ALM-1003'],
    savedJobIds: ['JOB-301', 'JOB-303'],
    applications: [
      { id: 'APP-1', jobId: 'JOB-302', jobTitle: 'Software Engineer Intern (Frontend & UI)', company: 'Pathao', status: 'Under Review', appliedDate: '2026-11-26', resumeName: 'Arafat_Hossain_CV_2026.pdf' },
      { id: 'APP-2', jobId: 'JOB-304', jobTitle: 'Junior Backend Developer (Node.js / Go)', company: 'NexGen Cloud BD', status: 'Shortlisted', appliedDate: '2026-11-22', resumeName: 'Arafat_Hossain_CV_2026.pdf' }
    ],
    mentorshipSessions: [
      { id: 'SES-1', mentorId: 'ALM-1002', mentorName: 'Nusrat Jahan Mim', mentorRole: 'Product Manager @ bKash Limited', topic: 'Breaking into FinTech Product Management & Resume Review', date: '2026-12-04', slot: '08:00 PM BST', status: 'Confirmed' },
      { id: 'SES-2', mentorId: 'ALM-1001', mentorName: 'Tanvir Ahmed Chowdhury', mentorRole: 'Senior Software Engineer @ Brain Station 23', topic: 'React Architecture & Technical Interview Prep', date: '2026-11-20', slot: '09:00 PM BST', status: 'Completed' }
    ],
    achievements: [
      { id: 'ACH-1', name: 'Mahmudul Hasan Rafi', dept: 'CSE Intake 32', badge: 'Global Tech Leader', title: 'Staff Engineer at Grab Singapore & Open Source Contributor', year: '2025', bookmarked: true, summary: 'Architected high-availability real-time dispatch microservices handling millions of daily rides across Southeast Asia.' },
      { id: 'ACH-2', name: 'Rezaul Karim Shuvo', dept: 'BBA Intake 31', badge: 'Entrepreneur of the Year', title: 'Scaled DhakaCart Logistics to 140+ Employees', year: '2026', bookmarked: false, summary: 'Recognized among top emerging Dhaka startup founders creating direct employment for BUBT graduates.' },
      { id: 'ACH-3', name: 'Ariful Islam Sajib', dept: 'CSE Intake 33', badge: 'AI Research & Innovation', title: 'Published 4 Papers on Multilingual NLP & Joined Shopify AI', year: '2025', bookmarked: true, summary: 'Pioneered low-resource Bengali language modeling techniques before joining Shopify in Canada.' },
      { id: 'ACH-4', name: 'Mehedi Hasan Nayem', dept: 'Textile Intake 35', badge: 'Sustainability Pioneer', title: 'Green Manufacturing Excellence Award in Bangladesh RMG', year: '2026', bookmarked: false, summary: 'Reduced industrial water footprint by 42% across export-oriented textile production lines.' }
    ],
    donationsHistory: [
      { id: 'RCP-8801', campaign: 'BUBT Merit & Need-Based Student Scholarship Fund', amount: 5000, date: '2026-11-15', donor: 'Tanvir Ahmed Chowdhury', method: 'Simulated Demo Pledge' },
      { id: 'RCP-8802', campaign: 'Student Innovation, Robotics & AI Lab Grant', amount: 3000, date: '2026-10-28', donor: 'Arafat Hossain', method: 'Simulated Demo Pledge' }
    ],
    reports: [
      { id: 'REP-1', targetType: 'Post', targetSummary: 'External promotional link posted in Academic Q&A', reportedBy: 'Nusrat Jahan Mim', reason: 'Off-topic promotional spam', status: 'Open', date: '2026-11-30' },
      { id: 'REP-2', targetType: 'User Profile', targetSummary: 'Unverified duplicate alumni account claim', reportedBy: 'System Demo Check', reason: 'Duplicate Student ID claim', status: 'Open', date: '2026-11-29' }
    ]
  };
};

// ============================================================================
// 3. REUSABLE UI COMPONENTS (ANIMATED COUNTER, BADGES, MODAL, BRAND LOGO)
// ============================================================================

const AnimatedCounter = ({ value, prefix = '', suffix = '' }) => {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = Number(value) || 0;
    if (end === 0) {
      setDisplay(0);
      return;
    }
    const duration = 650;
    const stepTime = 20;
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const increment = end / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplay(end);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

const BubtConnectLogo = ({ collapsed = false }) => (
  <div className="flex items-center gap-3 select-none">
    <div className="relative flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-cyan-500 p-0.5 shadow-lg shadow-indigo-500/25">
      <div className="w-full h-full rounded-[10px] bg-slate-950/90 flex items-center justify-center">
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
          <path d="M8 9H19C22.3137 9 25 11.4624 25 14.5C25 16.38 23.97 18.04 22.4 19C24.53 19.91 26 21.96 26 24.35C26 27.47 23.31 30 20 30H8V9Z" stroke="url(#bubtGrad)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 15.5H18.5M13 23.5H19.5" stroke="#06B6D4" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="28" cy="9" r="3" fill="#10B981" />
          <defs>
            <linearGradient id="bubtGrad" x1="8" y1="9" x2="26" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366F1" />
              <stop offset="0.5" stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
    {!collapsed && (
      <div className="overflow-hidden">
        <div className="flex items-center gap-1.5">
          <span className="font-extrabold tracking-tight text-base bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
            BUBT CONNECT
          </span>
        </div>
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
          Student & Alumni Network
        </p>
      </div>
    )}
  </div>
);

const VerifiedBadge = ({ label = 'Verified', size = 'sm' }) => (
  <span
    title={`${label} (Fictional Demo Verification)`}
    className={`inline-flex items-center gap-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 font-semibold ${
      size === 'xs' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-xs'
    }`}
  >
    <CheckCircle2 className={size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
    {label}
  </span>
);

const Modal = ({ isOpen, onClose, title, subtitle, children, maxWidth = 'max-w-2xl' }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-fadeIn">
      <div
        className={`w-full ${maxWidth} max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden`}
      >
        <div className="flex items-start justify-between px-6 py-4 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto space-y-4 text-slate-700 dark:text-slate-200">
          {children}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Theme & Layout State
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModule, setActiveModule] = useState('overview');

  // Demo Session Role State ('Student' | 'Alumni' | 'Mentor' | 'Admin')
  const [demoRole, setDemoRole] = useState('Student');
  const [isAuthenticatedDemo, setIsAuthenticatedDemo] = useState(true);

  // Main Persisted Demo Database
  const [db, setDb] = useState(() => generateInitialDatabase());
  const [hydrated, setHydrated] = useState(false);

  // Toast Notification Queue
  const [toasts, setToasts] = useState([]);

  // Global Search & Topbar Popovers
  const [globalSearch, setGlobalSearch] = useState('');
  const [showGlobalSearchResults, setShowGlobalSearchResults] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Interactive Modals State
  const [selectedPersonModal, setSelectedPersonModal] = useState(null);
  const [createPostModalOpen, setCreatePostModalOpen] = useState(false);
  const [applyJobModal, setApplyJobModal] = useState(null);
  const [postJobModalOpen, setPostJobModalOpen] = useState(false);
  const [bookMentorModal, setBookMentorModal] = useState(null);
  const [becomeMentorModalOpen, setBecomeMentorModalOpen] = useState(false);
  const [selectedCompanyModal, setSelectedCompanyModal] = useState(null);
  const [registerCompanyModalOpen, setRegisterCompanyModalOpen] = useState(false);
  const [eventPassModal, setEventPassModal] = useState(null);
  const [submitAchievementModalOpen, setSubmitAchievementModalOpen] = useState(false);
  const [donateModalCampaign, setDonateModalCampaign] = useState(null);
  const [receiptModal, setReceiptModal] = useState(null);
  const [reportModalTarget, setReportModalTarget] = useState(null);
  const [utilityModal, setUtilityModal] = useState(null); // 'settings' | 'help' | 'privacy'

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.db) setDb(parsed.db);
        if (typeof parsed.darkMode === 'boolean') setDarkMode(parsed.darkMode);
        if (parsed.demoRole) setDemoRole(parsed.demoRole);
      }
    } catch (err) {
      console.error('LocalStorage load error:', err);
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ db, darkMode, demoRole }));
    } catch (err) {
      console.error('LocalStorage save error:', err);
    }
  }, [db, darkMode, demoRole, hydrated]);

  // Toast helper
  const notify = (title, description = '', variant = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  // Current Active Demo User Profile derived from selected Demo Role
  const currentUser = useMemo(() => {
    if (demoRole === 'Alumni' || demoRole === 'Mentor') {
      return {
        ...db.alumni[0],
        roleBadge: demoRole === 'Mentor' ? 'Verified Alumni Mentor' : 'Verified Alumni'
      };
    }
    if (demoRole === 'Admin') {
      return {
        id: 'ADM-001',
        roleType: 'Admin',
        roleBadge: 'Community Moderator (Demo)',
        name: 'Dr. Shahriar Kabir (Demo Admin)',
        studentId: 'FAC-BUBT-09',
        email: 'admin.demo@bubt.connect.demo',
        department: 'CSE & Alumni Relations Cell',
        intake: 'Faculty',
        graduationYear: 'Coordinator',
        profession: 'Community & Alumni Relations Lead',
        company: 'BUBT Connect Demo Portal',
        location: 'Mirpur-2, Dhaka',
        verified: true,
        avatar: getAvatarSvg('Shahriar Kabir', 9),
        coverGradient: 'from-indigo-700 via-purple-700 to-cyan-600',
        bio: 'Managing fictional student & alumni verification workflows, community guidelines, and career events on BUBT Connect.',
        skills: ['Community Governance', 'Academic Advising', 'Alumni Relations'],
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        portfolio: 'https://bubt-demo.example.com'
      };
    }
    return {
      ...db.students[0],
      roleBadge: 'Verified Current Student'
    };
  }, [demoRole, db.alumni, db.students]);

  // Combined People List (40 Alumni + 30 Students)
  const allPeople = useMemo(() => [...db.alumni, ...db.students], [db.alumni, db.students]);

  // Unread Notifications Count
  const unreadNotifCount = useMemo(
    () => db.notifications.filter((n) => !n.read).length,
    [db.notifications]
  );

  // Global Search Results
  const globalMatches = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return { people: [], jobs: [], events: [], companies: [] };
    return {
      people: allPeople
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.department.toLowerCase().includes(q) ||
            p.company.toLowerCase().includes(q) ||
            String(p.intake).includes(q)
        )
        .slice(0, 4),
      jobs: db.jobs
        .filter((j) => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q))
        .slice(0, 3),
      events: db.events.filter((e) => e.title.toLowerCase().includes(q)).slice(0, 2),
      companies: db.companies.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 2)
    };
  }, [globalSearch, allPeople, db.jobs, db.events, db.companies]);

  // Navigation Definition (All 16 Modules)
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'student-reg', label: 'Student Registration', icon: UserPlus },
    { id: 'alumni-reg', label: 'Alumni Registration', icon: GraduationCap },
    { id: 'auth-verify', label: 'Auth & Verification', icon: ShieldCheck },
    { id: 'profile', label: 'Profile Management', icon: UserCog },
    { id: 'directory', label: 'Alumni Directory', icon: Users, badge: db.alumni.length },
    { id: 'networking', label: 'Networking & Chat', icon: MessageSquare, badge: db.incomingRequests.length },
    { id: 'jobs', label: 'Career & Jobs', icon: Briefcase, badge: db.jobs.length },
    { id: 'mentorship', label: 'Mentorship Program', icon: Award },
    { id: 'community', label: 'Community Forum', icon: MessageCircle },
    { id: 'companies', label: 'Company Network', icon: Building2 },
    { id: 'events', label: 'Events & Reunions', icon: Calendar },
    { id: 'achievements', label: 'Alumni Achievement', icon: Trophy },
    { id: 'donations', label: 'Donation & Aid', icon: HeartHandshake },
    { id: 'notifications', label: 'Notification Center', icon: Bell, badge: unreadNotifCount },
    { id: 'admin', label: 'Admin Management', icon: ShieldAlert }
  ];

  // Shared Interactive Actions
  const handleConnectToggle = (person) => {
    if (db.connectedIds.includes(person.id)) {
      notify('Already Connected', `You are already connected with ${person.name}.`, 'info');
      return;
    }
    if (db.pendingOutgoingIds.includes(person.id)) {
      setDb((prev) => ({
        ...prev,
        pendingOutgoingIds: prev.pendingOutgoingIds.filter((id) => id !== person.id)
      }));
      notify('Request Withdrawn', `Cancelled connection request to ${person.name}.`, 'info');
      return;
    }
    setDb((prev) => ({
      ...prev,
      pendingOutgoingIds: [...prev.pendingOutgoingIds, person.id]
    }));
    notify('Connection Request Sent', `Demo invitation sent to ${person.name}.`);
  };

  const handleAcceptIncoming = (personId) => {
    const person = allPeople.find((p) => p.id === personId);
    setDb((prev) => ({
      ...prev,
      incomingRequests: prev.incomingRequests.filter((id) => id !== personId),
      connectedIds: Array.from(new Set([...prev.connectedIds, personId]))
    }));
    notify('Connection Accepted', `You are now connected with ${person?.name || 'member'}.`);
  };

  const handleRejectIncoming = (personId) => {
    setDb((prev) => ({
      ...prev,
      incomingRequests: prev.incomingRequests.filter((id) => id !== personId)
    }));
    notify('Request Declined', 'Incoming connection request removed.', 'info');
  };

  const handleToggleFollow = (personId, name) => {
    const isFollowing = db.followedIds.includes(personId);
    setDb((prev) => ({
      ...prev,
      followedIds: isFollowing
        ? prev.followedIds.filter((id) => id !== personId)
        : [...prev.followedIds, personId]
    }));
    notify(isFollowing ? 'Unfollowed' : 'Following', `${isFollowing ? 'Unfollowed' : 'Following'} ${name}.`, 'info');
  };

  const handleToggleFavoriteAlumni = (alumniId, name) => {
    const isFav = db.favoriteAlumniIds.includes(alumniId);
    setDb((prev) => ({
      ...prev,
      favoriteAlumniIds: isFav
        ? prev.favoriteAlumniIds.filter((id) => id !== alumniId)
        : [...prev.favoriteAlumniIds, alumniId]
    }));
    notify(isFav ? 'Removed from Favorites' : 'Saved to Favorites', `${name} ${isFav ? 'removed from' : 'added to'} your saved alumni list.`);
  };

  const handleResetDemoData = () => {
    const fresh = generateInitialDatabase();
    setDb(fresh);
    setDemoRole('Student');
    localStorage.removeItem(STORAGE_KEY);
    notify('Demo Data Reset', 'All fictional BUBT Connect records restored to defaults.', 'info');
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'Role', 'Department', 'Intake', 'Graduation Year', 'Company', 'Profession', 'Location', 'Verified'];
    const rows = allPeople.map((p) => [
      p.id,
      `"${p.name}"`,
      p.roleType,
      `"${p.department}"`,
      p.intake,
      p.graduationYear,
      `"${p.company}"`,
      `"${p.profession}"`,
      `"${p.location}"`,
      p.verified ? 'Yes' : 'No'
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BUBT_Connect_Demo_Directory.csv';
    a.click();
    URL.revokeObjectURL(url);
    notify('CSV Exported', 'Downloaded fictional BUBT Connect directory CSV.');
  };

  const navigateTo = (moduleId) => {
    setActiveModule(moduleId);
    setMobileMenuOpen(false);
    setShowGlobalSearchResults(false);
    setShowNotifDropdown(false);
    setShowProfileDropdown(false);
  };

  // ==========================================================================
  // RENDER MODULE ROUTER
  // ==========================================================================

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'overview':
        return (
          <OverviewModule
            currentUser={currentUser}
            db={db}
            allPeople={allPeople}
            navigateTo={navigateTo}
            onSelectPerson={setSelectedPersonModal}
            onConnect={handleConnectToggle}
            onOpenCreatePost={() => setCreatePostModalOpen(true)}
            onApplyJob={setApplyJobModal}
            onBookMentor={setBookMentorModal}
            onOpenEventPass={setEventPassModal}
          />
        );
      case 'student-reg':
        return <StudentRegistrationModule db={db} setDb={setDb} notify={notify} navigateTo={navigateTo} />;
      case 'alumni-reg':
        return <AlumniRegistrationModule db={db} setDb={setDb} notify={notify} navigateTo={navigateTo} />;
      case 'auth-verify':
        return (
          <AuthVerificationModule
            demoRole={demoRole}
            setDemoRole={setDemoRole}
            isAuthenticatedDemo={isAuthenticatedDemo}
            setIsAuthenticatedDemo={setIsAuthenticatedDemo}
            currentUser={currentUser}
            notify={notify}
          />
        );
      case 'profile':
        return (
          <ProfileManagementModule
            currentUser={currentUser}
            demoRole={demoRole}
            db={db}
            setDb={setDb}
            notify={notify}
          />
        );
      case 'directory':
        return (
          <AlumniDirectoryModule
            db={db}
            onSelectPerson={setSelectedPersonModal}
            onConnect={handleConnectToggle}
            onToggleFavorite={handleToggleFavoriteAlumni}
          />
        );
      case 'networking':
        return (
          <NetworkingModule
            db={db}
            setDb={setDb}
            allPeople={allPeople}
            onConnect={handleConnectToggle}
            onAccept={handleAcceptIncoming}
            onReject={handleRejectIncoming}
            onToggleFollow={handleToggleFollow}
            onSelectPerson={setSelectedPersonModal}
            notify={notify}
          />
        );
      case 'jobs':
        return (
          <CareerJobsModule
            db={db}
            setDb={setDb}
            onApplyJob={setApplyJobModal}
            onOpenPostJob={() => setPostJobModalOpen(true)}
            notify={notify}
          />
        );
      case 'mentorship':
        return (
          <MentorshipModule
            db={db}
            setDb={setDb}
            onBookMentor={setBookMentorModal}
            onOpenBecomeMentor={() => setBecomeMentorModalOpen(true)}
            onSelectPerson={setSelectedPersonModal}
            notify={notify}
          />
        );
      case 'community':
        return (
          <CommunityForumModule
            db={db}
            setDb={setDb}
            currentUser={currentUser}
            onOpenCreatePost={() => setCreatePostModalOpen(true)}
            onReport={setReportModalTarget}
            notify={notify}
          />
        );
      case 'companies':
        return (
          <CompanyNetworkModule
            db={db}
            allPeople={allPeople}
            onSelectCompany={setSelectedCompanyModal}
            onOpenRegisterCompany={() => setRegisterCompanyModalOpen(true)}
          />
        );
      case 'events':
        return (
          <EventsModule
            db={db}
            setDb={setDb}
            onOpenEventPass={setEventPassModal}
            notify={notify}
          />
        );
      case 'achievements':
        return (
          <AchievementsModule
            db={db}
            setDb={setDb}
            onOpenSubmitAchievement={() => setSubmitAchievementModalOpen(true)}
            notify={notify}
          />
        );
      case 'donations':
        return (
          <DonationsModule
            db={db}
            onOpenDonate={setDonateModalCampaign}
            onOpenReceipt={setReceiptModal}
            notify={notify}
          />
        );
      case 'notifications':
        return <NotificationsModule db={db} setDb={setDb} notify={notify} />;
      case 'admin':
        return (
          <AdminManagementModule
            db={db}
            setDb={setDb}
            allPeople={allPeople}
            onExportCSV={handleExportCSV}
            notify={notify}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-800 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-indigo-500 selection:text-white">
        {/* Decorative Ambient Gradient Orbs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-3xl" />
          <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-violet-500/10 dark:bg-violet-500/15 blur-3xl" />
        </div>

        {/* Mobile Drawer Backdrop */}
        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          />
        )}

        {/* ====================================================================
            LEFT SIDEBAR (Desktop Collapsible + Mobile Slide-Over Drawer)
           ==================================================================== */}
        <aside
          className={`fixed lg:sticky top-0 left-0 z-40 h-screen flex flex-col bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border-r border-slate-200/80 dark:border-slate-800/80 transition-all duration-300 ${
            sidebarCollapsed ? 'w-20' : 'w-72'
          } ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between px-4 h-16 border-b border-slate-200/70 dark:border-slate-800/70">
            <button onClick={() => navigateTo('overview')} className="text-left focus:outline-none">
              <BubtConnectLogo collapsed={sidebarCollapsed} />
            </button>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
              className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Demo Data Watermark Pill */}
          {!sidebarCollapsed && (
            <div className="mx-3 mt-3 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Fictional Demo Mode
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-800 dark:text-amber-300">
                {demoRole}
              </span>
            </div>
          )}

          {/* Main 16 Navigation Modules */}
          <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1 scrollbar-thin">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 text-white shadow-md shadow-indigo-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/90 dark:hover:bg-slate-800/80 hover:text-indigo-600 dark:hover:text-indigo-400'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110 ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-500'
                      }`}
                    />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!sidebarCollapsed && item.badge > 0 && (
                    <span
                      className={`ml-2 px-2 py-0.5 text-[10px] font-bold rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Bottom Sidebar Utilities */}
          <div className="p-3 border-t border-slate-200/70 dark:border-slate-800/70 space-y-1 bg-slate-50/50 dark:bg-slate-900/50">
            <div className={`grid ${sidebarCollapsed ? 'grid-cols-1 gap-1' : 'grid-cols-3 gap-1'}`}>
              <button
                onClick={() => setUtilityModal('settings')}
                title="Settings"
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
              >
                <Settings className="w-3.5 h-3.5" />
                {!sidebarCollapsed && <span>Settings</span>}
              </button>
              <button
                onClick={() => setUtilityModal('help')}
                title="Help Center"
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {!sidebarCollapsed && <span>Help</span>}
              </button>
              <button
                onClick={() => setUtilityModal('privacy')}
                title="Privacy Policy"
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition"
              >
                <Lock className="w-3.5 h-3.5" />
                {!sidebarCollapsed && <span>Privacy</span>}
              </button>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => setDarkMode(!darkMode)}
                title="Toggle Light/Dark Theme"
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-500/15 hover:text-indigo-600 transition"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-600" />}
                {!sidebarCollapsed && <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>}
              </button>
              {!sidebarCollapsed && (
                <button
                  onClick={handleResetDemoData}
                  title="Reset Demo Data"
                  className="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Compact Current User Footer */}
            <div
              onClick={() => navigateTo('profile')}
              className="mt-1 flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 cursor-pointer hover:border-indigo-500/50 transition"
            >
              <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-lg flex-shrink-0" />
              {!sidebarCollapsed && (
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold truncate text-slate-900 dark:text-white">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{currentUser.roleBadge}</p>
                </div>
              )}
              {!sidebarCollapsed && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateTo('auth-verify');
                    notify('Demo Session Switched', 'Opened Auth & Role Switcher module.', 'info');
                  }}
                  title="Switch Role / Logout Demo"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* ====================================================================
            MAIN WORKSPACE (Sticky Top Navbar + Dynamic Module Viewport)
           ==================================================================== */}
        <div className="flex-1 flex flex-col min-w-0 relative z-10">
          {/* TOP NAVBAR */}
          <header className="sticky top-0 z-30 h-16 px-4 lg:px-8 flex items-center justify-between gap-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80">
            {/* Left: Mobile Drawer Button + Breadcrumb */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">BUBT Connect</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-slate-900 dark:text-white font-semibold capitalize">
                  {navItems.find((n) => n.id === activeModule)?.label || 'Dashboard'}
                </span>
              </div>
            </div>

            {/* Center: Global Instant Search */}
            <div className="relative flex-1 max-w-md">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={globalSearch}
                  onFocus={() => setShowGlobalSearchResults(true)}
                  onChange={(e) => {
                    setGlobalSearch(e.target.value);
                    setShowGlobalSearchResults(true);
                  }}
                  placeholder="Search BUBT alumni, students, intake, jobs, companies..."
                  className="w-full pl-10 pr-8 py-2 rounded-xl text-xs sm:text-sm bg-slate-100/90 dark:bg-slate-800/90 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition"
                />
                {globalSearch && (
                  <button
                    onClick={() => setGlobalSearch('')}
                    className="absolute right-2.5 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Instant Search Results Dropdown */}
              {showGlobalSearchResults && globalSearch.trim() !== '' && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-3 space-y-3 z-50">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase text-slate-400 px-2">
                    <span>Instant Search Results</span>
                    <button onClick={() => setShowGlobalSearchResults(false)} className="text-indigo-500 hover:underline">
                      Close
                    </button>
                  </div>
                  {globalMatches.people.length === 0 &&
                  globalMatches.jobs.length === 0 &&
                  globalMatches.events.length === 0 &&
                  globalMatches.companies.length === 0 ? (
                    <p className="text-xs text-slate-500 px-2 py-3 text-center">No matching demo records found.</p>
                  ) : (
                    <>
                      {globalMatches.people.length > 0 && (
                        <div>
                          <p className="text-[10px] font-bold uppercase text-indigo-500 px-2 mb-1">Members</p>
                          {globalMatches.people.map((p) => (
                            <button
                              key={p.id}
                              onClick={() => {
                                setSelectedPersonModal(p);
                                setShowGlobalSearchResults(false);
                              }}
                              className="w-full flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
                            >
                              <img src={p.avatar} alt={p.name} className="w-7 h-7 rounded-lg" />
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold truncate">{p.name}</p>
                                <p className="text-[10px] text-slate-500 truncate">
                                  {p.roleType} • Intake {p.intake} • {p.company}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                      {globalMatches.jobs.length > 0 && (
                        <div>
                          <p className="text-[10px] font-bold uppercase text-cyan-500 px-2 mb-1">Opportunities</p>
                          {globalMatches.jobs.map((j) => (
                            <button
                              key={j.id}
                              onClick={() => {
                                navigateTo('jobs');
                              }}
                              className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
                            >
                              <span className="text-xs font-semibold truncate">{j.title}</span>
                              <span className="text-[10px] text-slate-400">{j.company}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Right: Quick Role Pill, Create Post, Messages, Notifications, Theme, Profile */}
            <div className="flex items-center gap-2">
              {/* Interactive Demo Role Selector */}
              <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                <span className="text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">Role:</span>
                <select
                  value={demoRole}
                  onChange={(e) => {
                    setDemoRole(e.target.value);
                    notify('Demo Role Switched', `Active session switched to ${e.target.value} Demo View.`);
                  }}
                  className="bg-transparent text-xs font-bold text-slate-800 dark:text-white outline-none cursor-pointer"
                >
                  <option value="Student" className="bg-white dark:bg-slate-900">Student</option>
                  <option value="Alumni" className="bg-white dark:bg-slate-900">Alumni</option>
                  <option value="Mentor" className="bg-white dark:bg-slate-900">Mentor</option>
                  <option value="Admin" className="bg-white dark:bg-slate-900">Admin</option>
                </select>
              </div>

              <button
                onClick={() => setCreatePostModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-md shadow-indigo-500/20 transition active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create Post</span>
              </button>

              <button
                onClick={() => navigateTo('networking')}
                title="Direct Messages"
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 relative transition"
              >
                <MessageSquare className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500" />
              </button>

              {/* Notification Bell Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifDropdown(!showNotifDropdown);
                    setShowProfileDropdown(false);
                  }}
                  title="Notifications"
                  className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 relative transition"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>
                {showNotifDropdown && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-3 z-50">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-bold">Notifications ({unreadNotifCount} unread)</span>
                      <button
                        onClick={() => navigateTo('notifications')}
                        className="text-[11px] font-semibold text-indigo-500 hover:underline"
                      >
                        View All
                      </button>
                    </div>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {db.notifications.slice(0, 4).map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            setDb((prev) => ({
                              ...prev,
                              notifications: prev.notifications.map((item) =>
                                item.id === n.id ? { ...item, read: true } : item
                              )
                            }));
                          }}
                          className={`p-2.5 rounded-xl text-xs cursor-pointer transition ${
                            n.read
                              ? 'bg-slate-50/70 dark:bg-slate-800/40 text-slate-500'
                              : 'bg-indigo-500/10 border border-indigo-500/20 text-slate-800 dark:text-slate-100'
                          }`}
                        >
                          <p className="font-bold">{n.title}</p>
                          <p className="text-[11px] opacity-80 mt-0.5 line-clamp-2">{n.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                title="Switch Theme"
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
              </button>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowProfileDropdown(!showProfileDropdown);
                    setShowNotifDropdown(false);
                  }}
                  className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <img src={currentUser.avatar} alt={currentUser.name} className="w-7 h-7 rounded-lg" />
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>
                {showProfileDropdown && (
                  <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 text-xs">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{currentUser.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                    </div>
                    <button
                      onClick={() => navigateTo('profile')}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 mt-1 font-medium"
                    >
                      My Profile & Portfolio
                    </button>
                    <button
                      onClick={() => navigateTo('auth-verify')}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
                    >
                      Switch Demo Role ({demoRole})
                    </button>
                    <button
                      onClick={() => navigateTo('admin')}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
                    >
                      Admin & Moderation Demo
                    </button>
                    <button
                      onClick={handleResetDemoData}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-500/10 text-rose-600 font-semibold mt-1"
                    >
                      Reset Fictional Demo Data
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* DYNAMIC MODULE CONTENT */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
            {renderActiveModule()}
          </main>

          {/* PLATFORM FOOTER DISCLAIMER */}
          <footer className="px-6 py-4 border-t border-slate-200/70 dark:border-slate-800/70 text-center text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">BUBT CONNECT</span> — Student & Alumni Network Platform (Interactive Frontend SaaS Demo). All profiles, statistics, job circulars, and verification badges are fictional demo data and not connected to official Bangladesh University of Business and Technology (BUBT) databases.
          </footer>
        </div>

        {/* ====================================================================
            GLOBAL MODALS & TOAST NOTIFICATIONS
           ==================================================================== */}

        {/* Person Details Modal */}
        <Modal
          isOpen={!!selectedPersonModal}
          onClose={() => setSelectedPersonModal(null)}
          title={selectedPersonModal?.name || 'Member Profile'}
          subtitle={`${selectedPersonModal?.roleType} • ${selectedPersonModal?.department}`}
        >
          {selectedPersonModal && (
            <div className="space-y-5">
              <div className={`h-28 rounded-2xl bg-gradient-to-r ${selectedPersonModal.coverGradient || COVER_GRADIENTS[0]} relative`}>
                <img
                  src={selectedPersonModal.avatar}
                  alt={selectedPersonModal.name}
                  className="w-20 h-20 rounded-2xl border-4 border-white dark:border-slate-900 shadow-lg absolute -bottom-8 left-6"
                />
              </div>
              <div className="pt-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">{selectedPersonModal.name}</h4>
                    {selectedPersonModal.verified && <VerifiedBadge label={`Verified ${selectedPersonModal.roleType}`} />}
                  </div>
                  <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {selectedPersonModal.profession} • {selectedPersonModal.company}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-3 flex-wrap">
                    <span>Intake {selectedPersonModal.intake}</span>
                    <span>•</span>
                    <span>Class of {selectedPersonModal.graduationYear}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {selectedPersonModal.location}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleConnectToggle(selectedPersonModal)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition"
                  >
                    {db.connectedIds.includes(selectedPersonModal.id)
                      ? 'Connected ✓'
                      : db.pendingOutgoingIds.includes(selectedPersonModal.id)
                      ? 'Request Sent'
                      : 'Connect'}
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPersonModal(null);
                      navigateTo('networking');
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  >
                    Message
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-sm leading-relaxed">
                {selectedPersonModal.bio}
              </div>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Skills & Expertise</h5>
                <div className="flex flex-wrap gap-2">
                  {(selectedPersonModal.skills || []).map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                <a href={selectedPersonModal.linkedin || '#'} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:text-indigo-500">
                  <Link className="w-4 h-4 text-blue-600" /> LinkedIn Profile
                </a>
                <a href={selectedPersonModal.github || '#'} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:text-indigo-500">
                  <Gift className="w-4 h-4" /> GitHub Profile
                </a>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500">
                  <Users className="w-4 h-4 text-emerald-500" /> {selectedPersonModal.connectionsCount} Demo Connections
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Create Community Post Modal */}
        <CreatePostModal
          isOpen={createPostModalOpen}
          onClose={() => setCreatePostModalOpen(false)}
          currentUser={currentUser}
          onSubmit={(newPost) => {
            setDb((prev) => ({ ...prev, posts: [newPost, ...prev.posts] }));
            setCreatePostModalOpen(false);
            notify('Post Published', 'Your discussion post is live on the BUBT Connect feed.');
          }}
        />

        {/* Apply Job Modal */}
        <ApplyJobModal
          job={applyJobModal}
          onClose={() => setApplyJobModal(null)}
          onSubmit={(application) => {
            setDb((prev) => ({
              ...prev,
              applications: [application, ...prev.applications]
            }));
            setApplyJobModal(null);
            notify('Application Submitted (Demo)', `Applied to ${application.jobTitle} at ${application.company}.`);
          }}
        />

        {/* Post Job Circular Modal */}
        <PostJobModal
          isOpen={postJobModalOpen}
          onClose={() => setPostJobModalOpen(false)}
          currentUser={currentUser}
          onSubmit={(newJob) => {
            setDb((prev) => ({ ...prev, jobs: [newJob, ...prev.jobs] }));
            setPostJobModalOpen(false);
            notify('Job Circular Posted', `${newJob.title} is now listed on Career Portal.`);
          }}
        />

        {/* Book Mentorship Session Modal */}
        <BookMentorModal
          mentor={bookMentorModal}
          onClose={() => setBookMentorModal(null)}
          onSubmit={(session) => {
            setDb((prev) => ({
              ...prev,
              mentorshipSessions: [session, ...prev.mentorshipSessions]
            }));
            setBookMentorModal(null);
            notify('Mentorship Session Requested', `Booked slot with ${session.mentorName}.`);
          }}
        />

        {/* Become a Mentor Registration Modal */}
        <BecomeMentorModal
          isOpen={becomeMentorModalOpen}
          onClose={() => setBecomeMentorModalOpen(false)}
          currentUser={currentUser}
          onSubmit={(mentorProfile) => {
            setDb((prev) => ({
              ...prev,
              alumni: [mentorProfile, ...prev.alumni]
            }));
            setBecomeMentorModalOpen(false);
            notify('Mentor Profile Active', 'You are now listed in the BUBT Alumni Mentorship Directory.');
          }}
        />

        {/* Company Details Modal */}
        <Modal
          isOpen={!!selectedCompanyModal}
          onClose={() => setSelectedCompanyModal(null)}
          title={selectedCompanyModal?.name || 'Company Profile'}
          subtitle={`${selectedCompanyModal?.industry} • ${selectedCompanyModal?.location}`}
        >
          {selectedCompanyModal && (
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  {selectedCompanyModal.verified && <VerifiedBadge label="Verified Partner" />}
                  {selectedCompanyModal.foundedByAlumni && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/15 text-violet-600 dark:text-violet-400">
                      Alumni-Founded Startup
                    </span>
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  Team Size: {selectedCompanyModal.employees} • {selectedCompanyModal.alumniCount} BUBT Alumni
                </span>
              </div>
              <p className="text-sm leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl">
                {selectedCompanyModal.desc}
              </p>
              <div>
                <h5 className="text-xs font-bold uppercase text-slate-400 mb-2">BUBT Alumni Working Here (Demo)</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {db.alumni
                    .filter((a) => a.company.toLowerCase().includes(selectedCompanyModal.name.split(' ')[0].toLowerCase()))
                    .slice(0, 4)
                    .map((alum) => (
                      <div key={alum.id} className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                        <img src={alum.avatar} alt={alum.name} className="w-9 h-9 rounded-lg" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">{alum.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{alum.profession} (Intake {alum.intake})</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    setSelectedCompanyModal(null);
                    navigateTo('jobs');
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500"
                >
                  Explore Open Roles ({selectedCompanyModal.openRoles})
                </button>
              </div>
            </div>
          )}
        </Modal>

        {/* Register Demo Company Modal */}
        <RegisterCompanyModal
          isOpen={registerCompanyModalOpen}
          onClose={() => setRegisterCompanyModalOpen(false)}
          onSubmit={(comp) => {
            setDb((prev) => ({ ...prev, companies: [comp, ...prev.companies] }));
            setRegisterCompanyModalOpen(false);
            notify('Company Registered (Demo)', `${comp.name} added to Company & Professional Network.`);
          }}
        />

        {/* Digital QR Event Pass Modal */}
        <Modal
          isOpen={!!eventPassModal}
          onClose={() => setEventPassModal(null)}
          title="Digital QR Event Pass (Demo)"
          subtitle="Present this demo pass at BUBT Campus check-in"
          maxWidth="max-w-md"
        >
          {eventPassModal && (
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold">BUBT CONNECT PASS</p>
                    <h4 className="font-extrabold text-base mt-0.5">{eventPassModal.title}</h4>
                  </div>
                  <QrCode className="w-8 h-8 text-cyan-400 flex-shrink-0" />
                </div>
                <div className="py-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Attendee:</span>
                    <span className="font-bold">{currentUser.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">ID / Intake:</span>
                    <span className="font-mono">{currentUser.studentId} • Intake {currentUser.intake}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date & Time:</span>
                    <span>{eventPassModal.date} • {eventPassModal.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Venue:</span>
                    <span className="text-right max-w-[190px]">{eventPassModal.venue}</span>
                  </div>
                </div>
                {/* Geometric SVG QR Code Representation */}
                <div className="mt-2 p-4 rounded-xl bg-white flex flex-col items-center justify-center text-slate-900">
                  <svg viewBox="0 0 100 100" className="w-28 h-28">
                    <rect width="100" height="100" fill="#ffffff" />
                    <rect x="8" y="8" width="24" height="24" fill="#0f172a" />
                    <rect x="12" y="12" width="16" height="16" fill="#ffffff" />
                    <rect x="15" y="15" width="10" height="10" fill="#4f46e5" />
                    <rect x="68" y="8" width="24" height="24" fill="#0f172a" />
                    <rect x="72" y="12" width="16" height="16" fill="#ffffff" />
                    <rect x="75" y="15" width="10" height="10" fill="#4f46e5" />
                    <rect x="8" y="68" width="24" height="24" fill="#0f172a" />
                    <rect x="12" y="72" width="16" height="16" fill="#ffffff" />
                    <rect x="15" y="75" width="10" height="10" fill="#4f46e5" />
                    <rect x="40" y="12" width="8" height="8" fill="#0f172a" />
                    <rect x="52" y="20" width="8" height="16" fill="#0f172a" />
                    <rect x="40" y="40" width="20" height="20" rx="4" fill="#4f46e5" />
                    <rect x="16" y="44" width="16" height="8" fill="#0f172a" />
                    <rect x="68" y="44" width="20" height="8" fill="#0f172a" />
                    <rect x="44" y="68" width="8" height="20" fill="#0f172a" />
                    <rect x="64" y="72" width="24" height="12" fill="#0f172a" />
                  </svg>
                  <span className="text-[10px] font-mono font-bold mt-1 text-slate-600">
                    PASS-{eventPassModal.id}-{currentUser.id}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500"
                >
                  <Printer className="w-4 h-4" /> Print / Save PDF Pass
                </button>
              </div>
            </div>
          )}
        </Modal>

        {/* Submit Alumni Achievement Modal */}
        <SubmitAchievementModal
          isOpen={submitAchievementModalOpen}
          onClose={() => setSubmitAchievementModalOpen(false)}
          currentUser={currentUser}
          onSubmit={(ach) => {
            setDb((prev) => ({ ...prev, achievements: [ach, ...prev.achievements] }));
            setSubmitAchievementModalOpen(false);
            notify('Achievement Submitted', 'Added to BUBT Alumni Hall of Fame showcase.');
          }}
        />

        {/* Simulated Donation Pledge Modal */}
        <DonatePledgeModal
          campaign={donateModalCampaign}
          currentUser={currentUser}
          onClose={() => setDonateModalCampaign(null)}
          onSubmit={(pledge) => {
            setDb((prev) => ({
              ...prev,
              donationCampaigns: prev.donationCampaigns.map((c) =>
                c.id === pledge.campaignId
                  ? { ...c, raised: c.raised + pledge.amount, donors: c.donors + 1 }
                  : c
              ),
              donationsHistory: [pledge.receipt, ...prev.donationsHistory]
            }));
            setDonateModalCampaign(null);
            setReceiptModal(pledge.receipt);
            notify('Simulated Pledge Recorded', 'No real payment was processed. Sample receipt generated.');
          }}
        />

        {/* Sample Contribution Receipt Modal */}
        <Modal
          isOpen={!!receiptModal}
          onClose={() => setReceiptModal(null)}
          title="Sample Contribution Certificate (Simulated Demo)"
          subtitle="Demonstration record only — no financial transaction occurred"
          maxWidth="max-w-lg"
        >
          {receiptModal && (
            <div className="space-y-4">
              <div className="p-6 rounded-2xl border-2 border-dashed border-indigo-500/40 bg-gradient-to-br from-indigo-500/5 via-violet-500/5 to-cyan-500/5 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                  BUBT Connect Alumni Welfare & Scholarship Demo
                </p>
                <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Certificate of Appreciation
                </h4>
                <p className="text-xs text-slate-500">Awarded to</p>
                <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{receiptModal.donor}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                  For a simulated community pledge of <strong>BDT {receiptModal.amount.toLocaleString()}</strong> toward{' '}
                  <strong>{receiptModal.campaign}</strong>.
                </p>
                <div className="pt-3 flex justify-between text-[11px] text-slate-400 border-t border-slate-200 dark:border-slate-800">
                  <span>Receipt ID: {receiptModal.id}</span>
                  <span>Date: {receiptModal.date}</span>
                </div>
              </div>
              <button
                onClick={() => window.print()}
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500 flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> Print / Save Certificate
              </button>
            </div>
          )}
        </Modal>

        {/* Report Content Modal */}
        <ReportContentModal
          target={reportModalTarget}
          currentUser={currentUser}
          onClose={() => setReportModalTarget(null)}
          onSubmit={(rep) => {
            setDb((prev) => ({ ...prev, reports: [rep, ...prev.reports] }));
            setReportModalTarget(null);
            notify('Report Logged', 'Content flagged for Admin & Community Moderation review.', 'warning');
          }}
        />

        {/* Utility Modal (Settings / Help Center / Privacy Policy) */}
        <Modal
          isOpen={!!utilityModal}
          onClose={() => setUtilityModal(null)}
          title={
            utilityModal === 'settings'
              ? 'Platform Settings (Demo)'
              : utilityModal === 'help'
              ? 'BUBT Connect Help Center'
              : 'Privacy & Demo Data Policy'
          }
        >
          {utilityModal === 'settings' && (
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                <div>
                  <p className="font-bold">Appearance Theme</p>
                  <p className="text-xs text-slate-500">Switch between Light (#F8FAFC) and Dark (#0B1120) modes</p>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white"
                >
                  {darkMode ? 'Switch to Light' : 'Switch to Dark'}
                </button>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                <div>
                  <p className="font-bold">Reset LocalStorage Demo State</p>
                  <p className="text-xs text-slate-500">Restore all initial fictional profiles, posts, and jobs</p>
                </div>
                <button
                  onClick={() => {
                    handleResetDemoData();
                    setUtilityModal(null);
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white"
                >
                  Reset Data
                </button>
              </div>
            </div>
          )}
          {utilityModal === 'help' && (
            <div className="space-y-3 text-xs leading-relaxed">
              <p className="font-bold text-sm text-indigo-600 dark:text-indigo-400">Welcome to the BUBT Connect Interactive Guide</p>
              <p>• <strong>Role Switcher:</strong> Use the top navbar Role dropdown or Auth & Verification module to preview Student, Alumni, Mentor, and Admin workflows.</p>
              <p>• <strong>Alumni Directory & Networking:</strong> Search 40 fictional BUBT alumni across intakes 28–47, send connection requests, and chat in real time.</p>
              <p>• <strong>Career & Mentorship:</strong> Apply to alumni-referred jobs, post circulars, and book 1-on-1 mentorship slots.</p>
              <p>• <strong>Persistence:</strong> All changes save automatically to your browser LocalStorage.</p>
            </div>
          )}
          {utilityModal === 'privacy' && (
            <div className="space-y-3 text-xs leading-relaxed">
              <p className="font-bold text-sm text-amber-600">Important Demo Disclaimer</p>
              <p>BUBT Connect is an interactive frontend prototype created for demonstration purposes. It does not connect to official Bangladesh University of Business and Technology (BUBT) servers or student registries.</p>
              <p>Do not submit real passwords, national ID documents, or banking credentials into any form in this demo environment.</p>
            </div>
          )}
        </Modal>

        {/* Floating Toast Stack */}
        <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="pointer-events-auto flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/95 dark:bg-slate-800/95 text-white border border-white/10 shadow-2xl backdrop-blur-md transition-all"
            >
              <div
                className={`p-1.5 rounded-lg mt-0.5 ${
                  t.variant === 'warning'
                    ? 'bg-amber-500/20 text-amber-400'
                    : t.variant === 'info'
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'bg-emerald-500/20 text-emerald-400'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold">{t.title}</p>
                {t.description && <p className="text-[11px] text-slate-300 mt-0.5">{t.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. MODULE 1: OVERVIEW / HOME DASHBOARD
// ============================================================================

function OverviewModule({
  currentUser,
  db,
  allPeople,
  navigateTo,
  onSelectPerson,
  onConnect,
  onOpenCreatePost,
  onApplyJob,
  onBookMentor,
  onOpenEventPass
}) {
  const stats = [
    { label: 'Registered Students', value: 4280 + db.students.length, desc: 'Active across 8 BUBT depts', icon: Users, gradient: 'from-indigo-500 to-blue-600' },
    { label: 'Registered Alumni', value: 3150 + db.alumni.length, desc: 'Bangladesh & 24 countries', icon: GraduationCap, gradient: 'from-violet-500 to-purple-600' },
    { label: 'Verified Alumni', value: 2490 + db.alumni.filter((a) => a.verified).length, desc: 'Demo badge authenticated', icon: ShieldCheck, gradient: 'from-cyan-500 to-teal-600' },
    { label: 'Your Connections', value: db.connectedIds.length, desc: 'Active direct network', icon: UserCheck, gradient: 'from-emerald-500 to-green-600' },
    { label: 'Active Mentors', value: db.alumni.filter((a) => a.isMentor).length, desc: '1-on-1 career & thesis guides', icon: Award, gradient: 'from-amber-500 to-orange-600' },
    { label: 'Available Jobs', value: db.jobs.length, desc: 'Alumni referrals & internships', icon: Briefcase, gradient: 'from-pink-500 to-rose-600' },
    { label: 'Upcoming Events', value: db.events.length, desc: 'Reunions, bootcamps & seminars', icon: Calendar, gradient: 'from-blue-600 to-indigo-700' },
    { label: 'Partner Companies', value: db.companies.length, desc: 'Hiring BUBT talent', icon: Building2, gradient: 'from-fuchsia-600 to-violet-700' }
  ];

  const quickActions = [
    { label: 'Register as Alumni', icon: GraduationCap, action: () => navigateTo('alumni-reg'), color: 'text-violet-600 bg-violet-500/10' },
    { label: 'Find Alumni', icon: Search, action: () => navigateTo('directory'), color: 'text-indigo-600 bg-indigo-500/10' },
    { label: 'Connect with Senior', icon: Users, action: () => navigateTo('networking'), color: 'text-cyan-600 bg-cyan-500/10' },
    { label: 'Find a Mentor', icon: Award, action: () => navigateTo('mentorship'), color: 'text-amber-600 bg-amber-500/10' },
    { label: 'Explore Jobs', icon: Briefcase, action: () => navigateTo('jobs'), color: 'text-emerald-600 bg-emerald-500/10' },
    { label: 'Create Post', icon: Plus, action: onOpenCreatePost, color: 'text-pink-600 bg-pink-500/10' },
    { label: 'Register for Events', icon: Calendar, action: () => navigateTo('events'), color: 'text-blue-600 bg-blue-500/10' },
    { label: 'Update Profile', icon: UserCog, action: () => navigateTo('profile'), color: 'text-teal-600 bg-teal-500/10' }
  ];

  const featuredAlumni = db.alumni.filter((a) => a.featured).slice(0, 4);
  const recommendedStudents = db.students.slice(0, 4);

  return (
    <div className="space-y-8">
      {/* HERO WELCOME BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 p-6 sm:p-8 text-white shadow-xl shadow-indigo-500/20">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute right-24 -bottom-20 w-56 h-56 rounded-full bg-cyan-300/20 blur-2xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Bangladesh University of Business and Technology • Community Portal (Demo)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Welcome to BUBT Connect, {currentUser.name.split(' ')[0]}!
            </h1>
            <p className="text-sm sm:text-base text-indigo-100">
              Your University Network, Your Career, Your Community. Connect with verified BUBT seniors, discover alumni job referrals, and grow together.
            </p>
          </div>

          {/* Active User Summary Card */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/30 backdrop-blur-md border border-white/15 min-w-[280px]">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-16 h-16 rounded-2xl border-2 border-white/40 flex-shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <p className="font-bold text-sm truncate">{currentUser.name}</p>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400/20 text-emerald-200 border border-emerald-300/30">
                  Verified
                </span>
              </div>
              <p className="text-xs text-cyan-200 font-medium truncate mt-0.5">{currentUser.profession}</p>
              <p className="text-[11px] text-indigo-100/85 mt-1">
                {currentUser.department.split(' ')[0]} • Intake {currentUser.intake} • Class of {currentUser.graduationYear}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 8 ANIMATED STATISTICS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{stat.label}</p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                    <AnimatedCounter value={stat.value} />
                  </p>
                </div>
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.gradient} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-3 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-emerald-500" /> {stat.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* QUICK ACTIONS BAR */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Quick Actions
          </h2>
          <span className="text-[11px] text-slate-400">Instant module shortcuts</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {quickActions.map((qa) => {
            const Icon = qa.icon;
            return (
              <button
                key={qa.label}
                onClick={qa.action}
                className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-500/40 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition text-center group"
              >
                <div className={`p-2.5 rounded-xl ${qa.color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-tight">{qa.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN TWO-COLUMN OVERVIEW GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Community Feed + Latest Jobs + Success Stories */}
        <div className="lg:col-span-2 space-y-6">
          {/* Community Activity Feed Preview */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Recent Community Activity</h3>
                <p className="text-xs text-slate-500">Latest hiring referrals, insights & discussions from BUBT members</p>
              </div>
              <button
                onClick={() => navigateTo('community')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                Open Forum <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {db.posts.slice(0, 3).map((post) => (
                <div key={post.id} className="p-4 rounded-xl bg-slate-50/90 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img src={post.authorAvatar} alt={post.authorName} className="w-9 h-9 rounded-xl" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold truncate">{post.authorName}</p>
                          {post.verified && <VerifiedBadge label="Verified" size="xs" />}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate">{post.authorRole} • {post.timeAgo}</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      {post.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed line-clamp-3">
                    {post.content}
                  </p>
                  <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
                        <ThumbsUp className="w-3.5 h-3.5" /> {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5" /> {post.comments.length} Comments
                      </span>
                    </div>
                    <button onClick={() => navigateTo('community')} className="text-indigo-500 font-semibold hover:underline">
                      Join Discussion
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Job Opportunities */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Latest Alumni-Referred Jobs</h3>
                <p className="text-xs text-slate-500">Direct internships & career roles posted by BUBT seniors</p>
              </div>
              <button
                onClick={() => navigateTo('jobs')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                All {db.jobs.length} Jobs <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {db.jobs.slice(0, 4).map((job) => (
                <div key={job.id} className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500/40 transition space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{job.title}</h4>
                      <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{job.company}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      {job.type}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">{job.loc} • {job.salary}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] text-slate-400">Ref: {job.postedBy.split(' ')[0]}</span>
                    <button
                      onClick={() => onApplyJob(job)}
                      className="px-3 py-1 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500 transition"
                    >
                      Quick Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alumni Success Stories */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Alumni Success Stories</h3>
              <button onClick={() => navigateTo('achievements')} className="text-xs font-bold text-indigo-500 hover:underline">
                Hall of Fame
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {featuredAlumni.slice(0, 2).map((alum) => (
                <div key={alum.id} className="p-4 rounded-xl bg-gradient-to-br from-indigo-500/5 via-violet-500/5 to-cyan-500/5 border border-indigo-500/20 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <img src={alum.avatar} alt={alum.name} className="w-10 h-10 rounded-xl" />
                    <div>
                      <p className="text-xs font-bold">{alum.name}</p>
                      <p className="text-[11px] text-indigo-600 dark:text-indigo-400">{alum.profession} @ {alum.company}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 italic">"{alum.story}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Featured Alumni, Mentors, Upcoming Events, Recommended Students */}
        <div className="space-y-6">
          {/* Featured & Recommended Alumni */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">Featured Alumni</h3>
              <button onClick={() => navigateTo('directory')} className="text-xs font-bold text-indigo-500 hover:underline">
                Directory
              </button>
            </div>
            <div className="space-y-3">
              {featuredAlumni.map((alum) => (
                <div key={alum.id} className="flex items-center justify-between gap-2 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition">
                  <div
                    onClick={() => onSelectPerson(alum)}
                    className="flex items-center gap-2.5 min-w-0 cursor-pointer"
                  >
                    <img src={alum.avatar} alt={alum.name} className="w-10 h-10 rounded-xl flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate hover:text-indigo-500">{alum.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{alum.profession} • {alum.company}</p>
                      <p className="text-[10px] text-cyan-600 dark:text-cyan-400">Intake {alum.intake} • {alum.location}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onConnect(alum)}
                    className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white transition flex-shrink-0"
                  >
                    {db.connectedIds.includes(alum.id) ? 'Connected' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Available Mentorship Programs */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">Available Mentors</h3>
              <button onClick={() => navigateTo('mentorship')} className="text-xs font-bold text-indigo-500 hover:underline">
                All Mentors
              </button>
            </div>
            <div className="space-y-2.5">
              {db.alumni
                .filter((a) => a.isMentor)
                .slice(0, 3)
                .map((m) => (
                  <div key={m.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <img src={m.avatar} alt={m.name} className="w-8 h-8 rounded-lg" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">{m.name}</p>
                          <p className="text-[10px] text-slate-500 truncate">{m.company}</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-amber-500 flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-400" /> {m.rating}
                      </span>
                    </div>
                    <button
                      onClick={() => onBookMentor(m)}
                      className="w-full py-1.5 rounded-lg text-xs font-bold bg-violet-600/10 text-violet-600 dark:text-violet-400 hover:bg-violet-600 hover:text-white transition"
                    >
                      Book 1-on-1 Session
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">Upcoming Events</h3>
              <button onClick={() => navigateTo('events')} className="text-xs font-bold text-indigo-500 hover:underline">
                Events Hub
              </button>
            </div>
            <div className="space-y-3">
              {db.events.slice(0, 2).map((evt) => (
                <div key={evt.id} className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    {evt.badge} • {evt.category}
                  </span>
                  <h4 className="text-xs font-bold leading-snug">{evt.title}</h4>
                  <p className="text-[11px] text-slate-500">{evt.date} • {evt.venue}</p>
                  {evt.isRegistered ? (
                    <button
                      onClick={() => onOpenEventPass(evt)}
                      className="w-full py-1.5 rounded-lg text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    >
                      View QR Event Pass
                    </button>
                  ) : (
                    <button
                      onClick={() => navigateTo('events')}
                      className="w-full py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500"
                    >
                      Register Free
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Students */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
            <h3 className="text-base font-extrabold">Active Campus Students</h3>
            {recommendedStudents.map((stu) => (
              <div key={stu.id} className="flex items-center justify-between gap-2">
                <div onClick={() => onSelectPerson(stu)} className="flex items-center gap-2 min-w-0 cursor-pointer">
                  <img src={stu.avatar} alt={stu.name} className="w-8 h-8 rounded-lg" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{stu.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{stu.department.split(' ')[0]} • Intake {stu.intake}</p>
                  </div>
                </div>
                <button
                  onClick={() => onConnect(stu)}
                  className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  {db.connectedIds.includes(stu.id) ? 'Connected' : '+ Connect'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. MODULE 2: STUDENT REGISTRATION (MULTI-STEP + VALIDATION + STATUS TRACKER)
// ============================================================================

function StudentRegistrationModule({ db, setDb, notify, navigateTo }) {
  const [step, setStep] = useState(1);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [form, setForm] = useState({
    fullName: '',
    studentId: '',
    uniEmail: '',
    personalEmail: '',
    phone: '',
    dob: '',
    gender: 'Prefer not to say',
    department: BUBT_DEPARTMENTS[0],
    intake: '51',
    section: '1',
    semester: '4th Semester',
    enrollmentYear: '2024',
    avatarSeed: 12,
    password: '',
    confirmPassword: '',
    agreed: false
  });
  const [errors, setErrors] = useState({});

  const passwordStrength = useMemo(() => {
    const p = form.password;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  }, [form.password]);

  const validateStep = (s) => {
    const errs = {};
    if (s === 1) {
      if (!form.fullName.trim()) errs.fullName = 'Full name is required';
      if (!form.studentId.trim() || form.studentId.length < 6) {
        errs.studentId = 'Valid BUBT demo Student ID (e.g., 22235103999) is required';
      } else if (
        db.students.some((st) => st.studentId === form.studentId.trim()) ||
        db.alumni.some((al) => al.studentId === form.studentId.trim())
      ) {
        errs.studentId = 'Duplicate Student ID detected in demo database!';
      }
      if (!form.uniEmail.includes('@')) errs.uniEmail = 'Valid university demo email required';
      if (!form.personalEmail.includes('@')) errs.personalEmail = 'Valid personal email required';
      if (!form.phone.trim()) errs.phone = 'Phone number is required';
    }
    if (s === 2) {
      if (!form.intake.trim()) errs.intake = 'Intake number is required';
      if (!form.enrollmentYear.trim()) errs.enrollmentYear = 'Enrollment year is required';
    }
    if (s === 3) {
      if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
      if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
      if (!form.agreed) errs.agreed = 'Please agree to the demo terms & privacy notice';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    const newStudent = {
      id: `STU-${Date.now()}`,
      roleType: 'Student',
      name: form.fullName,
      studentId: form.studentId.trim(),
      email: form.uniEmail,
      department: form.department,
      intake: Number(form.intake) || 51,
      section: Number(form.section) || 1,
      semester: form.semester,
      graduationYear: Number(form.enrollmentYear) + 4,
      profession: `Undergraduate Student (${form.department.split(' ')[0]})`,
      company: 'BUBT Campus, Mirpur-2, Dhaka',
      location: 'Dhaka, Bangladesh',
      skills: ['Academic Research', 'Teamwork'],
      verified: false,
      avatar: getAvatarSvg(form.fullName, form.avatarSeed),
      coverGradient: COVER_GRADIENTS[0],
      bio: `New BUBT ${form.department.split(' ')[0]} student (Intake ${form.intake}) registered via BUBT Connect Demo.`,
      connectionsCount: 1
    };

    const newVerReq = {
      id: `VER-${Math.floor(200 + Math.random() * 800)}`,
      name: form.fullName,
      type: 'Student',
      studentId: form.studentId.trim(),
      dept: form.department,
      intake: form.intake,
      gradYear: Number(form.enrollmentYear) + 4,
      company: `Current Student (${form.semester})`,
      status: 'Pending',
      submittedAt: 'Just now',
      docName: `Student_Demo_Enrollment_${form.studentId}.pdf`
    };

    setDb((prev) => ({
      ...prev,
      students: [newStudent, ...prev.students],
      verificationRequests: [newVerReq, ...prev.verificationRequests]
    }));
    setSubmittedRecord(newVerReq);
    notify('Student Registration Submitted', 'Your demo application is now queued for verification review.');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3 text-xs text-amber-800 dark:text-amber-300">
        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <p>
          <strong>Demo Verification Notice:</strong> Frontend validation in this form simulates BUBT Student ID checks locally and does not represent official Bangladesh University of Business and Technology (BUBT) registrar verification.
        </p>
      </div>

      {submittedRecord ? (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-5 shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-extrabold">Student Registration Received!</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Welcome to BUBT Connect, <strong>{submittedRecord.name}</strong>. Your profile has been added to the student community and sent to the Admin Verification queue.
          </p>

          {/* Status Tracker */}
          <div className="grid grid-cols-4 gap-2 max-w-lg mx-auto pt-2">
            {['Pending', 'Under Review', 'Approved', 'Rejected'].map((st) => (
              <div
                key={st}
                className={`p-2.5 rounded-xl border text-xs font-bold ${
                  submittedRecord.status === st
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-400'
                }`}
              >
                {st}
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3 pt-4">
            <button
              onClick={() => navigateTo('admin')}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500"
            >
              Inspect in Admin Queue
            </button>
            <button
              onClick={() => {
                setSubmittedRecord(null);
                setStep(1);
              }}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800"
            >
              Register Another Student
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-extrabold">Current Student Registration</h2>
              <p className="text-xs text-slate-500">Step {step} of 3 • Join 4,280+ BUBT students on the network</p>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold transition ${
                    step === s
                      ? 'bg-indigo-600 text-white'
                      : step > s
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  {step > s ? <Check className="w-4 h-4" /> : s}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="e.g., Tanvir Hasan Chowdhury"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500"
                  />
                  {errors.fullName && <p className="text-[11px] text-rose-500 mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">BUBT Student ID *</label>
                  <input
                    type="text"
                    value={form.studentId}
                    onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                    placeholder="e.g., 22235103456"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500"
                  />
                  {errors.studentId && <p className="text-[11px] text-rose-500 mt-1">{errors.studentId}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">University Email *</label>
                  <input
                    type="email"
                    value={form.uniEmail}
                    onChange={(e) => setForm({ ...form, uniEmail: e.target.value })}
                    placeholder="name@student.bubt.demo"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500"
                  />
                  {errors.uniEmail && <p className="text-[11px] text-rose-500 mt-1">{errors.uniEmail}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Personal Email *</label>
                  <input
                    type="email"
                    value={form.personalEmail}
                    onChange={(e) => setForm({ ...form, personalEmail: e.target.value })}
                    placeholder="name@gmail.com"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500"
                  />
                  {errors.personalEmail && <p className="text-[11px] text-rose-500 mt-1">{errors.personalEmail}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Phone Number *</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+880 17XX-XXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500"
                  />
                  {errors.phone && <p className="text-[11px] text-rose-500 mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Date of Birth & Gender</label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={form.dob}
                      onChange={(e) => setForm({ ...form, dob: e.target.value })}
                      className="flex-1 px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    />
                    <select
                      value={form.gender}
                      onChange={(e) => setForm({ ...form, gender: e.target.value })}
                      className="px-2.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    >
                      <option>Prefer not to say</option>
                      <option>Female</option>
                      <option>Male</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">BUBT Department *</label>
                  <select
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500"
                  >
                    {BUBT_DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Intake Number *</label>
                  <input
                    type="number"
                    value={form.intake}
                    onChange={(e) => setForm({ ...form, intake: e.target.value })}
                    placeholder="e.g., 51"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                  {errors.intake && <p className="text-[11px] text-rose-500 mt-1">{errors.intake}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Section</label>
                  <input
                    type="text"
                    value={form.section}
                    onChange={(e) => setForm({ ...form, section: e.target.value })}
                    placeholder="e.g., 2"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Current Semester</label>
                  <select
                    value={form.semester}
                    onChange={(e) => setForm({ ...form, semester: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    {['1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester', 'Final Thesis Semester'].map((sem) => (
                      <option key={sem}>{sem}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Enrollment Year *</label>
                  <input
                    type="number"
                    value={form.enrollmentYear}
                    onChange={(e) => setForm({ ...form, enrollmentYear: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                  <img
                    src={getAvatarSvg(form.fullName || 'Student', form.avatarSeed)}
                    alt="Preview"
                    className="w-16 h-16 rounded-2xl shadow"
                  />
                  <div>
                    <p className="text-xs font-bold">Profile Avatar Preview</p>
                    <p className="text-[11px] text-slate-500">Choose avatar theme color:</p>
                    <div className="flex gap-2 mt-2">
                      {[0, 1, 2, 3, 4, 5].map((seed) => (
                        <button
                          type="button"
                          key={seed}
                          onClick={() => setForm({ ...form, avatarSeed: seed })}
                          className={`w-6 h-6 rounded-full border-2 ${
                            form.avatarSeed === seed ? 'border-slate-900 dark:border-white scale-110' : 'border-transparent'
                          }`}
                          style={{ background: ['#6366F1', '#06B6D4', '#10B981', '#F59E0B', '#EC4899', '#4F46E5'][seed] }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Create Demo Password *</label>
                    <input
                      type="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="Min 6 characters"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    />
                    <div className="flex gap-1 mt-1.5">
                      {[1, 2, 3, 4].map((lvl) => (
                        <div
                          key={lvl}
                          className={`h-1.5 flex-1 rounded-full ${
                            passwordStrength >= lvl
                              ? passwordStrength <= 1
                                ? 'bg-rose-500'
                                : passwordStrength <= 2
                                ? 'bg-amber-500'
                                : 'bg-emerald-500'
                              : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    {errors.password && <p className="text-[11px] text-rose-500 mt-1">{errors.password}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Confirm Password *</label>
                    <input
                      type="password"
                      value={form.confirmPassword}
                      onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                      placeholder="Re-enter password"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    />
                    {errors.confirmPassword && <p className="text-[11px] text-rose-500 mt-1">{errors.confirmPassword}</p>}
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={form.agreed}
                    onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
                    className="mt-0.5 rounded text-indigo-600"
                  />
                  <span>
                    I understand this is a fictional BUBT Connect frontend demo and agree to follow community networking guidelines.
                  </span>
                </label>
                {errors.agreed && <p className="text-[11px] text-rose-500">{errors.agreed}</p>}
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
                >
                  Previous Step
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (validateStep(step)) setStep(step + 1);
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg"
                >
                  Submit Student Registration
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. MODULE 3: ALUMNI REGISTRATION (MULTI-STEP + DRAFT + DOCUMENT SIMULATION)
// ============================================================================

function AlumniRegistrationModule({ db, setDb, notify, navigateTo }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    prevStudentId: '',
    uniEmail: '',
    personalEmail: '',
    phone: '',
    department: BUBT_DEPARTMENTS[0],
    intake: '39',
    section: '1',
    degree: 'B.Sc. Engineering / Honors',
    enrollmentYear: '2018',
    graduationYear: '2022',
    passingSemester: 'Fall 2022',
    company: '',
    jobPosition: '',
    industry: 'Software & IT',
    linkedin: '',
    github: '',
    portfolio: '',
    location: 'Dhaka, Bangladesh',
    experienceYears: '3 Years',
    skills: 'React, Node.js, Cloud Architecture',
    docFileName: 'BUBT_Graduation_Certificate_Demo.pdf'
  });

  const handleSaveDraft = () => {
    localStorage.setItem('bubt_alumni_reg_draft', JSON.stringify(form));
    notify('Draft Saved Locally', 'Your alumni registration progress has been saved in browser storage.', 'info');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.company.trim() || !form.jobPosition.trim()) {
      notify('Missing Required Fields', 'Please provide your Full Name, Current Company, and Job Position.', 'warning');
      return;
    }

    const newAlumnus = {
      id: `ALM-${Date.now()}`,
      roleType: 'Alumni',
      name: form.fullName,
      studentId: form.prevStudentId || '18192103999',
      email: form.personalEmail || 'alumni@bubt.demo',
      department: form.department,
      intake: Number(form.intake) || 39,
      section: Number(form.section) || 1,
      graduationYear: Number(form.graduationYear) || 2022,
      profession: form.jobPosition,
      company: form.company,
      location: form.location,
      skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      verified: false,
      featured: false,
      isMentor: false,
      avatar: getAvatarSvg(form.fullName, 7),
      coverGradient: COVER_GRADIENTS[1],
      bio: `${form.jobPosition} at ${form.company} (${form.experienceYears}). Proud BUBT ${form.department.split(' ')[0]} Intake ${form.intake} graduate.`,
      linkedin: form.linkedin,
      github: form.github,
      portfolio: form.portfolio,
      connectionsCount: 1
    };

    const verItem = {
      id: `VER-${Math.floor(300 + Math.random() * 699)}`,
      name: form.fullName,
      type: 'Alumni',
      studentId: form.prevStudentId || '18192103999',
      dept: form.department,
      intake: form.intake,
      gradYear: form.graduationYear,
      company: form.company,
      status: 'Pending Verification',
      submittedAt: 'Just now',
      docName: form.docFileName || 'Alumni_Certificate_Demo.pdf'
    };

    setDb((prev) => ({
      ...prev,
      alumni: [newAlumnus, ...prev.alumni],
      verificationRequests: [verItem, ...prev.verificationRequests]
    }));
    setSubmitted(true);
    notify('Alumni Verification Requested', 'Your alumni profile has been added to the directory and queued for admin badge approval.');
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-5 shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-violet-500/15 text-violet-600 flex items-center justify-center mx-auto">
          <GraduationCap className="w-9 h-9" />
        </div>
        <h2 className="text-2xl font-extrabold">Alumni Verification Request Submitted!</h2>
        <p className="text-sm text-slate-500">
          Thank you, <strong>{form.fullName}</strong> ({form.jobPosition} at {form.company}). Status: <span className="font-bold text-amber-500">Pending Verification</span>.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <button onClick={() => navigateTo('directory')} className="px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white">
            View in Alumni Directory
          </button>
          <button onClick={() => navigateTo('admin')} className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">
            Review in Admin Demo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-extrabold">BUBT Alumni Registration & Verification</h2>
          <p className="text-xs text-slate-500">Connect with fellow graduates, mentor juniors, and post career referrals</p>
        </div>
        <div className="flex items-center gap-2">
          {['1. Personal', '2. Academic', '3. Career & Docs'].map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(idx + 1)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                step === idx + 1
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="e.g., Farhan Sadik Khan"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Previous BUBT Student ID</label>
              <input
                type="text"
                value={form.prevStudentId}
                onChange={(e) => setForm({ ...form, prevStudentId: e.target.value })}
                placeholder="e.g., 16171103055"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Personal / Professional Email *</label>
              <input
                type="email"
                required
                value={form.personalEmail}
                onChange={(e) => setForm({ ...form, personalEmail: e.target.value })}
                placeholder="farhan@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Phone Number</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+880 18XX-XXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">Graduated Department</label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                {BUBT_DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Intake</label>
              <input
                type="number"
                value={form.intake}
                onChange={(e) => setForm({ ...form, intake: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Degree Completed</label>
              <input
                type="text"
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Graduation Year</label>
              <input
                type="number"
                value={form.graduationYear}
                onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Passing Semester</label>
              <input
                type="text"
                value={form.passingSemester}
                onChange={(e) => setForm({ ...form, passingSemester: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Current Company *</label>
              <input
                type="text"
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="e.g., Brain Station 23 / Google"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Current Job Position *</label>
              <input
                type="text"
                required
                value={form.jobPosition}
                onChange={(e) => setForm({ ...form, jobPosition: e.target.value })}
                placeholder="e.g., Senior Software Engineer"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Current City & Country</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">LinkedIn Profile URL</label>
              <input
                type="text"
                value={form.linkedin}
                onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                placeholder="https://linkedin.com/in/..."
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">Skills & Expertise (comma-separated)</label>
              <input
                type="text"
                value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div className="sm:col-span-2 p-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40">
              <label className="block text-xs font-bold mb-1">Supporting Document Upload Simulation (Provisional Cert / Alumni ID)</label>
              <input
                type="file"
                onChange={(e) =>
                  setForm({
                    ...form,
                    docFileName: e.target.files?.[0]?.name || 'BUBT_Certificate_Demo.pdf'
                  })
                }
                className="text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-indigo-600 file:text-white"
              />
              <p className="text-[11px] text-slate-500 mt-1.5">Selected demo file: {form.docFileName} (Do not upload real sensitive documents)</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
          >
            Save Draft Locally
          </button>
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800"
              >
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500"
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 shadow-lg"
              >
                Submit Verification Request
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// 8. MODULE 4: AUTHENTICATION & VERIFICATION (DEMO MODE)
// ============================================================================

function AuthVerificationModule({
  demoRole,
  setDemoRole,
  isAuthenticatedDemo,
  setIsAuthenticatedDemo,
  currentUser,
  notify
}) {
  const [loginTab, setLoginTab] = useState('student');
  const [otpInput, setOtpInput] = useState('482910');
  const [otpVerified, setOtpVerified] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [accountSuspendedDemo, setAccountSuspendedDemo] = useState(false);

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Authentication, Role Switcher & Verification Center — DEMO MODE
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              All login states, OTP codes, and badges are simulated in browser localStorage for demonstration only.
            </p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
          DEMO SANDBOX
        </span>
      </div>

      {/* Role Switcher Cards */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <h3 className="text-base font-extrabold">Instant Demo Role Switcher</h3>
        <p className="text-xs text-slate-500">
          Switch your active persona to test how BUBT Connect adapts across Student, Alumni, Mentor, and Admin views:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { role: 'Student', desc: 'Current BUBT CSE Intake 48 student applying for internships & mentors', badge: 'Verified Student Badge' },
            { role: 'Alumni', desc: 'Senior Software Engineer at Brain Station 23 posting referrals', badge: 'Verified Alumni Badge' },
            { role: 'Mentor', desc: 'Approved Alumni Mentor hosting 1-on-1 career guidance slots', badge: 'Verified Mentor Badge' },
            { role: 'Admin', desc: 'Community Moderator approving accounts & managing analytics', badge: 'Admin Demo Controls' }
          ].map((item) => (
            <button
              key={item.role}
              onClick={() => {
                setDemoRole(item.role);
                setIsAuthenticatedDemo(true);
                notify('Demo Persona Activated', `Now browsing BUBT Connect as ${item.role}.`);
              }}
              className={`p-4 rounded-2xl border text-left transition-all ${
                demoRole === item.role
                  ? 'border-indigo-600 bg-indigo-500/10 shadow-md'
                  : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-extrabold">{item.role}</span>
                {demoRole === item.role && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">{item.desc}</p>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                {item.badge}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Login Simulation & OTP / 2FA Verification */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">Simulated Portal Login</h3>
            <div className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
              <button
                onClick={() => setLoginTab('student')}
                className={`px-3 py-1 rounded-lg ${loginTab === 'student' ? 'bg-white dark:bg-slate-900 shadow' : ''}`}
              >
                Student Login
              </button>
              <button
                onClick={() => setLoginTab('alumni')}
                className={`px-3 py-1 rounded-lg ${loginTab === 'alumni' ? 'bg-white dark:bg-slate-900 shadow' : ''}`}
              >
                Alumni Login
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold mb-1">
                {loginTab === 'student' ? 'BUBT Student ID / Demo Email' : 'Alumni Email / Student ID'}
              </label>
              <input
                type="text"
                defaultValue={loginTab === 'student' ? '21225103101' : 'tanvir.ahmed@alumni.bubt.demo'}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Demo Password</label>
              <input
                type="password"
                defaultValue="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => notify('Password Reset Email Sent (Demo)', 'Simulated reset link dispatched to your demo inbox.', 'info')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Forgot / Reset Password Demo?
              </button>
              <button
                type="button"
                onClick={() => {
                  setDemoRole(loginTab === 'student' ? 'Student' : 'Alumni');
                  setIsAuthenticatedDemo(true);
                  notify('Demo Login Successful', `Authenticated as ${loginTab === 'student' ? 'Student' : 'Alumni'}.`);
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500"
              >
                Simulate Sign In
              </button>
            </div>
          </div>
        </div>

        {/* OTP, 2FA & Account Status Controls */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h3 className="text-base font-extrabold">OTP, Two-Factor & Account Status</h3>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">OTP Verification Simulation</span>
              <span className={`text-[11px] font-bold ${otpVerified ? 'text-emerald-500' : 'text-amber-500'}`}>
                {otpVerified ? 'OTP Verified ✓' : 'Awaiting OTP'}
              </span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                maxLength={6}
                className="w-32 px-3 py-1.5 rounded-lg text-sm font-mono tracking-widest bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              />
              <button
                onClick={() => {
                  setOtpVerified(true);
                  notify('OTP Verified (Demo)', '6-digit demo verification code confirmed.');
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white"
              >
                Verify OTP
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
            <div>
              <p className="text-xs font-bold">Two-Factor Authentication (2FA UI)</p>
              <p className="text-[11px] text-slate-500">Extra security layer for verified alumni accounts</p>
            </div>
            <button
              onClick={() => {
                setTwoFactorEnabled(!twoFactorEnabled);
                notify('2FA Setting Updated', `Demo 2FA ${!twoFactorEnabled ? 'Enabled' : 'Disabled'}.`, 'info');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                twoFactorEnabled ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              {twoFactorEnabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold">Account Status Preview</p>
              <p className="text-[11px] text-slate-500">
                Current: {accountSuspendedDemo ? 'Suspended (UI Demo)' : `Active • ${currentUser.roleBadge}`}
              </p>
            </div>
            <button
              onClick={() => setAccountSuspendedDemo(!accountSuspendedDemo)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                accountSuspendedDemo
                  ? 'bg-emerald-500/15 text-emerald-600'
                  : 'bg-rose-500/15 text-rose-600'
              }`}
            >
              {accountSuspendedDemo ? 'Restore Active' : 'Preview Suspension UI'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. MODULE 5: PROFILE MANAGEMENT
// ============================================================================

function ProfileManagementModule({ currentUser, demoRole, db, setDb, notify }) {
  const [name, setName] = useState(currentUser.name);
  const [profession, setProfession] = useState(currentUser.profession);
  const [company, setCompany] = useState(currentUser.company);
  const [location, setLocation] = useState(currentUser.location);
  const [bio, setBio] = useState(currentUser.bio);
  const [coverIdx, setCoverIdx] = useState(0);
  const [avatarSeed, setAvatarSeed] = useState(0);
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState(currentUser.skills || []);
  const [visibilityPublic, setVisibilityPublic] = useState(true);

  useEffect(() => {
    setName(currentUser.name);
    setProfession(currentUser.profession);
    setCompany(currentUser.company);
    setLocation(currentUser.location);
    setBio(currentUser.bio);
    setSkills(currentUser.skills || []);
  }, [currentUser]);

  const handleAddSkill = () => {
    if (!skillInput.trim()) return;
    if (!skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
    }
    setSkillInput('');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updatedFields = {
      name,
      profession,
      company,
      location,
      bio,
      skills,
      coverGradient: COVER_GRADIENTS[coverIdx],
      avatar: getAvatarSvg(name, avatarSeed)
    };

    if (demoRole === 'Alumni' || demoRole === 'Mentor') {
      setDb((prev) => ({
        ...prev,
        alumni: prev.alumni.map((a, i) => (i === 0 ? { ...a, ...updatedFields } : a))
      }));
    } else if (demoRole === 'Student') {
      setDb((prev) => ({
        ...prev,
        students: prev.students.map((s, i) => (i === 0 ? { ...s, ...updatedFields } : s))
      }));
    }
    notify('Profile Saved Locally', 'Your updated profile, skills, and cover theme are saved in LocalStorage.');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Live Profile Preview Card */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm h-fit">
        <div className={`h-32 bg-gradient-to-r ${COVER_GRADIENTS[coverIdx]} relative`}>
          <img
            src={getAvatarSvg(name, avatarSeed)}
            alt={name}
            className="w-20 h-20 rounded-2xl border-4 border-white dark:border-slate-900 shadow-lg absolute -bottom-8 left-6"
          />
        </div>
        <div className="pt-11 p-6 space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-extrabold">{name}</h3>
            <VerifiedBadge label="Verified" size="xs" />
          </div>
          <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
            {profession} • {company}
          </p>
          <p className="text-xs text-slate-500">
            {currentUser.department} • Intake {currentUser.intake} • {location}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
            {bio}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {skills.map((sk) => (
              <span key={sk} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                {sk}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Form */}
      <form
        onSubmit={handleSaveProfile}
        className="lg:col-span-2 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5 shadow-sm"
      >
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-extrabold">Profile & Portfolio Management</h2>
            <p className="text-xs text-slate-500">Customize your BUBT Connect identity, cover banner, and skills</p>
          </div>
          <button
            type="button"
            onClick={() => setVisibilityPublic(!visibilityPublic)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5 text-indigo-500" />
            {visibilityPublic ? 'Public to BUBT' : 'Connections Only'}
          </button>
        </div>

        {/* Cover Banner & Avatar Theme Pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-2">Cover Banner Gradient</label>
            <div className="flex gap-2">
              {COVER_GRADIENTS.map((g, i) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setCoverIdx(i)}
                  className={`h-8 flex-1 rounded-xl bg-gradient-to-r ${g} border-2 ${
                    coverIdx === i ? 'border-slate-900 dark:border-white scale-105' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold mb-2">Avatar Palette</label>
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setAvatarSeed(s)}
                  className={`w-8 h-8 rounded-xl border-2 ${
                    avatarSeed === s ? 'border-slate-900 dark:border-white scale-105' : 'border-transparent'
                  }`}
                  style={{ background: ['#6366F1', '#06B6D4', '#10B981', '#F59E0B', '#EC4899', '#4F46E5'][s] }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Current Title / Role</label>
            <input
              type="text"
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Company / Campus Unit</label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Current Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold mb-1">Professional Biography</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold mb-1">Skills & Expertise</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                placeholder="Add a skill (e.g., Next.js, Financial Modeling)..."
                className="flex-1 px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white"
              >
                Add Skill
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800">
                  {s}
                  <button type="button" onClick={() => setSkills(skills.filter((item) => item !== s))} className="text-slate-400 hover:text-rose-500">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 shadow-lg"
          >
            Save Profile Changes
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// 10. MODULE 6: ALUMNI DIRECTORY (SEARCH, MULTI-FILTER, SORT, PAGINATION)
// ============================================================================

function AlumniDirectoryModule({ db, onSelectPerson, onConnect, onToggleFavorite }) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [intakeFilter, setIntakeFilter] = useState('');
  const [gradYearFilter, setGradYearFilter] = useState('All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [page, setPage] = useState(1);
  const pageSize = 9;

  const filteredAlumni = useMemo(() => {
    return db.alumni
      .filter((a) => {
        const q = search.trim().toLowerCase();
        const matchSearch =
          !q ||
          a.name.toLowerCase().includes(q) ||
          a.company.toLowerCase().includes(q) ||
          a.profession.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q) ||
          a.skills.some((s) => s.toLowerCase().includes(q));
        const matchDept = deptFilter === 'All' || a.department === deptFilter;
        const matchIntake = !intakeFilter || String(a.intake) === intakeFilter.trim();
        const matchGrad = gradYearFilter === 'All' || String(a.graduationYear) === gradYearFilter;
        const matchVer = !verifiedOnly || a.verified;
        const matchFav = !favoritesOnly || db.favoriteAlumniIds.includes(a.id);
        return matchSearch && matchDept && matchIntake && matchGrad && matchVer && matchFav;
      })
      .sort((a, b) => {
        if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        if (sortBy === 'grad-desc') return b.graduationYear - a.graduationYear;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [db.alumni, db.favoriteAlumniIds, search, deptFilter, intakeFilter, gradYearFilter, verifiedOnly, favoritesOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAlumni.length / pageSize));
  const paginated = filteredAlumni.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">BUBT Alumni Directory</h2>
          <p className="text-xs text-slate-500">
            Explore {db.alumni.length} fictional BUBT graduates across software, finance, telecom, textiles, law & global tech
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setFavoritesOnly(!favoritesOnly);
              setPage(1);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
              favoritesOnly
                ? 'bg-amber-500 text-white border-amber-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <Star className="w-3.5 h-3.5" /> Saved ({db.favoriteAlumniIds.length})
          </button>
          <button
            onClick={() => {
              setVerifiedOnly(!verifiedOnly);
              setPage(1);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
              verifiedOnly
                ? 'bg-cyan-600 text-white border-cyan-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Verified Only
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="lg:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, company, role, city, or skill..."
            className="w-full pl-10 pr-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-indigo-500"
          />
        </div>
        <select
          value={deptFilter}
          onChange={(e) => {
            setDeptFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
        >
          <option value="All">All Departments</option>
          {BUBT_DEPARTMENTS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <div className="flex gap-2">
          <input
            type="number"
            value={intakeFilter}
            onChange={(e) => {
              setIntakeFilter(e.target.value);
              setPage(1);
            }}
            placeholder="Intake (e.g. 36)"
            className="w-1/2 px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
          <select
            value={gradYearFilter}
            onChange={(e) => {
              setGradYearFilter(e.target.value);
              setPage(1);
            }}
            className="w-1/2 px-2.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            <option value="All">Grad Year</option>
            {[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015].map((y) => (
              <option key={y} value={String(y)}>{y}</option>
            ))}
          </select>
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
        >
          <option value="featured">Sort: Featured First</option>
          <option value="grad-desc">Sort: Latest Graduates</option>
          <option value="name">Sort: Name (A-Z)</option>
        </select>
      </div>

      {/* Alumni Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {paginated.map((alum) => {
          const isFav = db.favoriteAlumniIds.includes(alum.id);
          const isConnected = db.connectedIds.includes(alum.id);
          const isPending = db.pendingOutgoingIds.includes(alum.id);
          return (
            <div
              key={alum.id}
              className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className={`h-20 bg-gradient-to-r ${alum.coverGradient} relative`}>
                <button
                  onClick={() => onToggleFavorite(alum.id, alum.name)}
                  title="Save Favorite Alumni"
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-950/35 text-white hover:bg-slate-950/60 backdrop-blur-xs"
                >
                  <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`} />
                </button>
                <img
                  src={alum.avatar}
                  alt={alum.name}
                  onClick={() => onSelectPerson(alum)}
                  className="w-16 h-16 rounded-2xl border-4 border-white dark:border-slate-900 shadow-md absolute -bottom-7 left-5 cursor-pointer"
                />
              </div>
              <div className="pt-9 p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3
                      onClick={() => onSelectPerson(alum)}
                      className="text-base font-extrabold text-slate-900 dark:text-white hover:text-indigo-500 cursor-pointer"
                    >
                      {alum.name}
                    </h3>
                    {alum.verified && <VerifiedBadge label="Verified" size="xs" />}
                  </div>
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {alum.profession}
                  </p>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{alum.company}</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {alum.department.split(' ')[0]} • Intake {alum.intake} • Class of {alum.graduationYear}
                  </p>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" /> {alum.location}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {alum.skills.slice(0, 3).map((sk) => (
                      <span key={sk} className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => onConnect(alum)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
                      isConnected
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : isPending
                        ? 'bg-amber-500/15 text-amber-600'
                        : 'bg-indigo-600 text-white hover:bg-indigo-500'
                    }`}
                  >
                    {isConnected ? 'Connected ✓' : isPending ? 'Pending' : 'Connect'}
                  </button>
                  <button
                    onClick={() => onSelectPerson(alum)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    Profile
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between pt-2">
        <p className="text-xs text-slate-500">
          Showing {paginated.length} of {filteredAlumni.length} matching alumni
        </p>
        <div className="flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 disabled:opacity-40"
          >
            Prev
          </button>
          <span className="text-xs font-bold px-2">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 11. MODULE 7: STUDENT & ALUMNI NETWORKING + REAL-TIME CHAT SIMULATION
// ============================================================================

function NetworkingModule({
  db,
  setDb,
  allPeople,
  onConnect,
  onAccept,
  onReject,
  onToggleFollow,
  onSelectPerson,
  notify
}) {
  const [tab, setTab] = useState('chat'); // 'chat' | 'connections' | 'discover'
  const [selectedChatId, setSelectedChatId] = useState('ALM-1001');
  const [messageText, setMessageText] = useState('');

  const myConnections = allPeople.filter((p) => db.connectedIds.includes(p.id));
  const incomingPeople = allPeople.filter((p) => db.incomingRequests.includes(p.id));
  const suggestedPeople = allPeople.filter((p) => !db.connectedIds.includes(p.id)).slice(0, 12);

  const activeChatPartner = allPeople.find((p) => p.id === selectedChatId) || myConnections[0];
  const currentMessages = (activeChatPartner && db.chats[activeChatPartner.id]) || [];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim() || !activeChatPartner) return;
    const msg = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text: messageText.trim(),
      time: 'Just now'
    };
    setDb((prev) => ({
      ...prev,
      chats: {
        ...prev.chats,
        [activeChatPartner.id]: [...(prev.chats[activeChatPartner.id] || []), msg]
      }
    }));
    setMessageText('');

    // Simulated auto-reply after 900ms
    setTimeout(() => {
      setDb((prev) => ({
        ...prev,
        chats: {
          ...prev.chats,
          [activeChatPartner.id]: [
            ...(prev.chats[activeChatPartner.id] || []),
            {
              id: `reply-${Date.now()}`,
              sender: 'them',
              text: `Thanks for reaching out via BUBT Connect! Happy to connect and help fellow BUBT members.`,
              time: 'Just now'
            }
          ]
        }
      }));
    }, 900);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Networking & Direct Messaging</h2>
          <p className="text-xs text-slate-500">Manage connection invitations, follow alumni leaders, and message directly</p>
        </div>
        <div className="flex gap-1.5 p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            onClick={() => setTab('chat')}
            className={`px-4 py-2 rounded-xl transition ${tab === 'chat' ? 'bg-indigo-600 text-white' : ''}`}
          >
            Direct Messages
          </button>
          <button
            onClick={() => setTab('connections')}
            className={`px-4 py-2 rounded-xl transition ${tab === 'connections' ? 'bg-indigo-600 text-white' : ''}`}
          >
            My Network ({myConnections.length})
          </button>
          <button
            onClick={() => setTab('discover')}
            className={`px-4 py-2 rounded-xl transition ${tab === 'discover' ? 'bg-indigo-600 text-white' : ''}`}
          >
            Discover & Groups
          </button>
        </div>
      </div>

      {/* Incoming Requests Banner */}
      {incomingPeople.length > 0 && (
        <div className="rounded-2xl bg-indigo-500/10 border border-indigo-500/20 p-4 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Incoming Connection Invitations ({incomingPeople.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {incomingPeople.map((person) => (
              <div key={person.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={person.avatar} alt={person.name} className="w-10 h-10 rounded-xl" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{person.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{person.profession} • Intake {person.intake}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onAccept(person.id)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => onReject(person.id)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-500"
                  >
                    Ignore
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden min-h-[480px] shadow-sm">
          {/* Conversation List */}
          <div className="border-r border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <p className="text-xs font-extrabold uppercase text-slate-400 px-2 pb-1">Connected Members</p>
            {myConnections.map((person) => (
              <button
                key={person.id}
                onClick={() => setSelectedChatId(person.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-2xl text-left transition ${
                  activeChatPartner?.id === person.id
                    ? 'bg-indigo-600 text-white'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <img src={person.avatar} alt={person.name} className="w-10 h-10 rounded-xl flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold truncate">{person.name}</p>
                  <p className={`text-[11px] truncate ${activeChatPartner?.id === person.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                    {person.profession}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Active Chat Pane */}
          <div className="lg:col-span-2 flex flex-col">
            {activeChatPartner ? (
              <>
                <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={activeChatPartner.avatar} alt={activeChatPartner.name} className="w-10 h-10 rounded-xl" />
                    <div>
                      <p className="text-sm font-extrabold">{activeChatPartner.name}</p>
                      <p className="text-xs text-emerald-500 font-semibold">● Online in BUBT Connect Demo</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onSelectPerson(activeChatPartner)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800"
                  >
                    View Profile
                  </button>
                </div>

                <div className="flex-1 p-6 space-y-3 overflow-y-auto max-h-[340px] bg-slate-50/50 dark:bg-slate-950/30">
                  {currentMessages.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-12">
                      Start a professional conversation with {activeChatPartner.name}!
                    </p>
                  ) : (
                    currentMessages.map((m) => (
                      <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div
                          className={`max-w-md px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                            m.sender === 'me'
                              ? 'bg-indigo-600 text-white rounded-br-none'
                              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-bl-none'
                          }`}
                        >
                          <p>{m.text}</p>
                          <p className={`text-[10px] mt-1 ${m.sender === 'me' ? 'text-indigo-200' : 'text-slate-400'}`}>
                            {m.time}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-2">
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={`Message ${activeChatPartner.name}...`}
                    className="flex-1 px-4 py-2.5 rounded-xl text-xs bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Send
                  </button>
                </form>
              </>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500">Select a connection to chat.</div>
            )}
          </div>
        </div>
      )}

      {tab === 'connections' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myConnections.map((person) => (
            <div key={person.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <div onClick={() => onSelectPerson(person)} className="flex items-center gap-3 min-w-0 cursor-pointer">
                <img src={person.avatar} alt={person.name} className="w-12 h-12 rounded-xl" />
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{person.name}</p>
                  <p className="text-xs text-slate-500 truncate">{person.profession}</p>
                  <p className="text-[11px] text-indigo-500">Intake {person.intake}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedChatId(person.id);
                  setTab('chat');
                }}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white transition"
              >
                Chat
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === 'discover' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {suggestedPeople.map((person) => (
              <div key={person.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-3">
                  <img src={person.avatar} alt={person.name} className="w-11 h-11 rounded-xl" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{person.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{person.profession}</p>
                    <p className="text-[10px] text-cyan-600">{person.department.split(' ')[0]} • Intake {person.intake}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onConnect(person)}
                    className="flex-1 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500"
                  >
                    {db.pendingOutgoingIds.includes(person.id) ? 'Request Sent' : 'Connect'}
                  </button>
                  <button
                    onClick={() => onToggleFollow(person.id, person.name)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800"
                  >
                    {db.followedIds.includes(person.id) ? 'Following' : 'Follow'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Alumni Interest Groups */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h3 className="text-base font-extrabold">BUBT Alumni & Student Interest Circles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: 'BUBT Software & AI Engineers', members: 840, dept: 'CSE & IT' },
                { name: 'BUBT Founders & Startup Circle', members: 310, dept: 'All Intakes' },
                { name: 'BUBT Global Higher Studies Hub', members: 620, dept: 'International' }
              ].map((grp) => (
                <div key={grp.name} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold">{grp.name}</p>
                    <p className="text-[11px] text-slate-500">{grp.members} demo members • {grp.dept}</p>
                  </div>
                  <button
                    onClick={() => notify('Joined Community Circle', `You joined ${grp.name}.`)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white"
                  >
                    Join
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 12. MODULE 8: CAREER & JOB OPPORTUNITIES
// ============================================================================

function CareerJobsModule({ db, setDb, onApplyJob, onOpenPostJob, notify }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [expLevel, setExpLevel] = useState('All');
  const [tab, setTab] = useState('browse'); // 'browse' | 'saved' | 'applications'

  const filteredJobs = useMemo(() => {
    return db.jobs.filter((j) => {
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.skills.some((s) => s.toLowerCase().includes(q));
      const matchCat = category === 'All' || j.category === category;
      const matchExp = expLevel === 'All' || j.level === expLevel;
      const matchSaved = tab !== 'saved' || db.savedJobIds.includes(j.id);
      return matchQ && matchCat && matchExp && matchSaved;
    });
  }, [db.jobs, db.savedJobIds, search, category, expLevel, tab]);

  const toggleSaveJob = (jobId, title) => {
    const saved = db.savedJobIds.includes(jobId);
    setDb((prev) => ({
      ...prev,
      savedJobIds: saved ? prev.savedJobIds.filter((id) => id !== jobId) : [...prev.savedJobIds, jobId]
    }));
    notify(saved ? 'Job Unsaved' : 'Job Bookmarked', title, 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Career & Alumni Job Portal</h2>
          <p className="text-xs text-slate-500">Exclusive internships, entry-level roles, and alumni referral circulars</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button onClick={() => setTab('browse')} className={`px-3 py-1.5 rounded-lg ${tab === 'browse' ? 'bg-indigo-600 text-white' : ''}`}>
              All Jobs ({db.jobs.length})
            </button>
            <button onClick={() => setTab('saved')} className={`px-3 py-1.5 rounded-lg ${tab === 'saved' ? 'bg-indigo-600 text-white' : ''}`}>
              Saved ({db.savedJobIds.length})
            </button>
            <button onClick={() => setTab('applications')} className={`px-3 py-1.5 rounded-lg ${tab === 'applications' ? 'bg-indigo-600 text-white' : ''}`}>
              My Applications ({db.applications.length})
            </button>
          </div>
          <button
            onClick={onOpenPostJob}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" /> Post a Job
          </button>
        </div>
      </div>

      {tab === 'applications' ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h3 className="text-base font-extrabold">Application Status Tracker (Demo)</h3>
          <div className="space-y-3">
            {db.applications.map((app) => (
              <div key={app.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold">{app.jobTitle}</h4>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{app.company}</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Applied: {app.appliedDate} • Resume: {app.resumeName}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Filters */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search role, company, or skill..."
                className="w-full pl-10 pr-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <option value="All">All Categories</option>
              {['Software Engineering', 'Internship', 'Product & Business', 'Business & Operations', 'Marketing & Growth', 'Textile & Engineering', 'Content & Design', 'Data & Research', 'Cloud & Infrastructure', 'Law & Compliance'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={expLevel}
              onChange={(e) => setExpLevel(e.target.value)}
              className="px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <option value="All">All Experience Levels</option>
              <option value="Entry / Student">Entry / Student</option>
              <option value="Fresher / Junior">Fresher / Junior</option>
              <option value="Mid-Level">Mid-Level</option>
              <option value="Senior">Senior</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJobs.map((job) => {
              const isSaved = db.savedJobIds.includes(job.id);
              const alreadyApplied = db.applications.some((a) => a.jobId === job.id);
              return (
                <div key={job.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-lg transition flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                          {job.category} • {job.level}
                        </span>
                        <h3 className="text-base font-extrabold mt-1.5">{job.title}</h3>
                        <p className="text-xs font-bold text-cyan-600 dark:text-cyan-400">{job.company} • {job.loc}</p>
                      </div>
                      <button
                        onClick={() => toggleSaveJob(job.id, job.title)}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:text-indigo-500"
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-indigo-500 text-indigo-500' : ''}`} />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{job.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {job.skills.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div className="text-[11px] text-slate-500">
                      <p className="font-bold text-slate-700 dark:text-slate-200">{job.salary}</p>
                      <p>Alumni Ref: {job.postedBy} • Deadline {job.deadline}</p>
                    </div>
                    <button
                      onClick={() => onApplyJob(job)}
                      disabled={alreadyApplied}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                        alreadyApplied
                          ? 'bg-emerald-500/15 text-emerald-600 cursor-default'
                          : 'bg-indigo-600 text-white hover:bg-indigo-500'
                      }`}
                    >
                      {alreadyApplied ? 'Applied ✓' : 'Apply Now'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================================
// 13. MODULE 9: ALUMNI MENTORSHIP PROGRAM
// ============================================================================

function MentorshipModule({ db, setDb, onBookMentor, onOpenBecomeMentor, onSelectPerson, notify }) {
  const [search, setSearch] = useState('');
  const [feedbackInput, setFeedbackInput] = useState({});

  const mentors = useMemo(() => {
    const q = search.trim().toLowerCase();
    return db.alumni.filter(
      (a) =>
        a.isMentor &&
        (!q ||
          a.name.toLowerCase().includes(q) ||
          a.department.toLowerCase().includes(q) ||
          a.company.toLowerCase().includes(q) ||
          a.skills.some((s) => s.toLowerCase().includes(q)))
    );
  }, [db.alumni, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">BUBT Alumni Mentorship Program</h2>
          <p className="text-xs text-slate-500">Book 1-on-1 career guidance, thesis reviews, and mock interviews with verified BUBT seniors</p>
        </div>
        <button
          onClick={onOpenBecomeMentor}
          className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 shadow-md flex items-center gap-1.5"
        >
          <Award className="w-4 h-4" /> Become a Mentor
        </button>
      </div>

      {/* Booked Sessions Tracker */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
          Your Mentorship Sessions ({db.mentorshipSessions.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {db.mentorshipSessions.map((ses) => (
            <div key={ses.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{ses.mentorName}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  ses.status === 'Confirmed' ? 'bg-emerald-500/15 text-emerald-600' : 'bg-slate-200 dark:bg-slate-700'
                }`}>
                  {ses.status}
                </span>
              </div>
              <p className="text-xs font-semibold">{ses.topic}</p>
              <p className="text-[11px] text-slate-500">{ses.date} • {ses.slot}</p>
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={feedbackInput[ses.id] || ''}
                  onChange={(e) => setFeedbackInput({ ...feedbackInput, [ses.id]: e.target.value })}
                  placeholder="Leave session feedback..."
                  className="flex-1 px-2.5 py-1 rounded-lg text-[11px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />
                <button
                  onClick={() => {
                    if (!feedbackInput[ses.id]?.trim()) return;
                    notify('Mentor Review Submitted', `Feedback recorded for ${ses.mentorName}.`);
                    setFeedbackInput({ ...feedbackInput, [ses.id]: '' });
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-600 text-white"
                >
                  Rate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mentor Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search mentors by expertise, department, or company..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        />
      </div>

      {/* Mentor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {mentors.map((mentor) => (
          <div key={mentor.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-xl transition flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div onClick={() => onSelectPerson(mentor)} className="flex items-center gap-3 cursor-pointer">
                  <img src={mentor.avatar} alt={mentor.name} className="w-12 h-12 rounded-2xl" />
                  <div>
                    <h4 className="text-sm font-extrabold hover:text-indigo-500">{mentor.name}</h4>
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{mentor.profession}</p>
                    <p className="text-[11px] text-slate-500">{mentor.company}</p>
                  </div>
                </div>
                <span className="px-2 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-extrabold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {mentor.rating}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{mentor.bio}</p>
              <div className="text-[11px] text-slate-500 space-y-1">
                <p><strong>Department:</strong> {mentor.department.split(' ')[0]} (Intake {mentor.intake})</p>
                <p><strong>Availability:</strong> {mentor.availability}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {mentor.skills.map((sk) => (
                  <span key={sk} className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-violet-500/10 text-violet-600 dark:text-violet-400">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => onBookMentor(mentor)}
              className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow"
            >
              Book 1-on-1 Mentorship Session
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 14. MODULE 10: COMMUNITY & DISCUSSION FORUM
// ============================================================================

function CommunityForumModule({ db, setDb, currentUser, onOpenCreatePost, onReport, notify }) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [hashtagFilter, setHashtagFilter] = useState('');
  const [commentDrafts, setCommentDrafts] = useState({});

  const categories = ['All', 'Career & Hiring', 'Industry Insights', 'Entrepreneurship', 'Technical Q&A', 'Academic & Research', 'Higher Studies'];

  const filteredPosts = useMemo(() => {
    return db.posts.filter((p) => {
      const matchCat = categoryFilter === 'All' || p.category === categoryFilter;
      const matchTag = !hashtagFilter || p.hashtags.some((h) => h.toLowerCase() === hashtagFilter.toLowerCase());
      return matchCat && matchTag;
    });
  }, [db.posts, categoryFilter, hashtagFilter]);

  const toggleLike = (postId) => {
    setDb((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? { ...p, likedByMe: !p.likedByMe, likes: p.likedByMe ? p.likes - 1 : p.likes + 1 }
          : p
      )
    }));
  };

  const toggleBookmark = (postId) => {
    setDb((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === postId ? { ...p, bookmarked: !p.bookmarked } : p))
    }));
    notify('Bookmark Updated', 'Saved posts list updated.', 'info');
  };

  const handleAddComment = (postId) => {
    const text = (commentDrafts[postId] || '').trim();
    if (!text) return;
    setDb((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: `c-${Date.now()}`, author: `${currentUser.name} (${currentUser.roleType})`, text, time: 'Just now' }
              ]
            }
          : p
      )
    }));
    setCommentDrafts({ ...commentDrafts, [postId]: '' });
    notify('Reply Posted', 'Your comment was added to the thread.');
  };

  const handleDeletePost = (postId) => {
    setDb((prev) => ({ ...prev, posts: prev.posts.filter((p) => p.id !== postId) }));
    notify('Post Removed', 'Your post has been deleted.', 'info');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Main Feed */}
      <div className="lg:col-span-3 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold">Community & Discussion Forum</h2>
            <p className="text-xs text-slate-500">Knowledge sharing, career Q&A, research collaboration & alumni stories</p>
          </div>
          <button
            onClick={onOpenCreatePost}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" /> Create Discussion Post
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                categoryFilter === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {hashtagFilter && (
          <div className="flex items-center gap-2 text-xs">
            <span>Filtering by tag:</span>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-600 font-bold">{hashtagFilter}</span>
            <button onClick={() => setHashtagFilter('')} className="text-rose-500 hover:underline">Clear</button>
          </div>
        )}

        {/* Posts List */}
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <div key={post.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={post.authorAvatar} alt={post.authorName} className="w-11 h-11 rounded-xl" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-extrabold">{post.authorName}</h4>
                      {post.verified && <VerifiedBadge label="Verified" size="xs" />}
                    </div>
                    <p className="text-xs text-slate-500">{post.authorRole} • {post.timeAgo}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    {post.category}
                  </span>
                  {post.authorId === currentUser.id && (
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      title="Delete Own Post"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => onReport(post)}
                    title="Report Inappropriate Content"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-amber-500"
                  >
                    <Flag className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                {post.content}
              </p>

              <div className="flex flex-wrap gap-2">
                {post.hashtags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setHashtagFilter(tag)}
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Action Bar */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 font-bold transition ${
                      post.likedByMe ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-indigo-500'
                    }`}
                  >
                    <ThumbsUp className={`w-4 h-4 ${post.likedByMe ? 'fill-indigo-500' : ''}`} />
                    <span>{post.likes} Likes</span>
                  </button>
                  <span className="flex items-center gap-1.5 text-slate-500 font-semibold">
                    <MessageCircle className="w-4 h-4" /> {post.comments.length} Comments
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleBookmark(post.id)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                  >
                    <Bookmark className={`w-4 h-4 ${post.bookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
                  </button>
                  <button
                    onClick={() => notify('Demo Share Link Copied', `https://bubt-connect.demo/post/${post.id}`, 'info')}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Comments Thread */}
              <div className="space-y-2.5 bg-slate-50/80 dark:bg-slate-800/40 p-3.5 rounded-xl">
                {post.comments.map((c) => (
                  <div key={c.id} className="text-xs space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{c.author}</span>
                      <span className="text-[10px] text-slate-400">{c.time}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{c.text}</p>
                  </div>
                ))}
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={commentDrafts[post.id] || ''}
                    onChange={(e) => setCommentDrafts({ ...commentDrafts, [post.id]: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                    placeholder="Write a helpful reply..."
                    className="flex-1 px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                  />
                  <button
                    onClick={() => handleAddComment(post.id)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white"
                  >
                    Reply
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar: Trending Hashtags */}
      <div className="space-y-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">Trending BUBT Tags</h3>
          <div className="flex flex-wrap gap-2">
            {['#BUBTAlumni', '#Hiring', '#ReactJS', '#FinTech', '#SystemDesign', '#StudyInGermany', '#BUBTEntrepreneurs', '#NLP'].map((tag) => (
              <button
                key={tag}
                onClick={() => setHashtagFilter(tag)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white transition"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 15. MODULE 11: COMPANY & PROFESSIONAL NETWORK
// ============================================================================

function CompanyNetworkModule({ db, onSelectCompany, onOpenRegisterCompany }) {
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('All');

  const industries = ['All', ...Array.from(new Set(db.companies.map((c) => c.industry)))];

  const filtered = db.companies.filter((c) => {
    const q = search.trim().toLowerCase();
    const matchQ = !q || c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
    const matchInd = industry === 'All' || c.industry === industry;
    return matchQ && matchInd;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Company & Alumni Startup Network</h2>
          <p className="text-xs text-slate-500">Discover companies founded by BUBT entrepreneurs or employing strong BUBT alumni teams</p>
        </div>
        <button
          onClick={onOpenRegisterCompany}
          className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Register Demo Company
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies or startups..."
            className="w-full pl-10 pr-3 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
          />
        </div>
        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        >
          {industries.map((ind) => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((comp) => (
          <div key={comp.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-xl transition flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white font-extrabold text-lg flex items-center justify-center">
                  {comp.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex flex-col items-end gap-1">
                  {comp.verified && <VerifiedBadge label="Verified" size="xs" />}
                  {comp.foundedByAlumni && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/15 text-violet-600 dark:text-violet-400">
                      Alumni Founded
                    </span>
                  )}
                </div>
              </div>
              <div>
                <h3 className="text-base font-extrabold">{comp.name}</h3>
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{comp.industry}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{comp.location} • {comp.employees} employees</p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{comp.desc}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {comp.alumniCount} BUBT Alumni
              </span>
              <button
                onClick={() => onSelectCompany(comp)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white transition"
              >
                Company Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 16. MODULE 12: ALUMNI EVENTS & REUNIONS
// ============================================================================

function EventsModule({ db, setDb, onOpenEventPass, notify }) {
  const [filter, setFilter] = useState('All');

  const toggleEventRegistration = (evt) => {
    const nextReg = !evt.isRegistered;
    setDb((prev) => ({
      ...prev,
      events: prev.events.map((e) =>
        e.id === evt.id
          ? {
              ...e,
              isRegistered: nextReg,
              registeredCount: nextReg ? e.registeredCount + 1 : e.registeredCount - 1
            }
          : e
      )
    }));
    notify(
      nextReg ? 'Event Registration Confirmed' : 'Registration Cancelled',
      nextReg ? `Your Digital QR Pass for ${evt.title} is ready.` : `Cancelled registration for ${evt.title}.`,
      nextReg ? 'success' : 'info'
    );
  };

  const filtered = db.events.filter((e) =>
    filter === 'All' ? true : filter === 'Registered' ? e.isRegistered : e.category === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Alumni Events, Reunions & Seminars</h2>
          <p className="text-xs text-slate-500">RSVP for campus reunions, career clinics, and generate your Digital QR Pass</p>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {['All', 'Registered', 'Alumni Reunion', 'Career Seminar', 'Batch Reunion', 'Networking Event'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filter === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((evt) => (
          <div key={evt.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className={`h-24 bg-gradient-to-r ${evt.gradient} p-5 flex items-start justify-between text-white`}>
                <span className="px-2.5 py-1 rounded-lg bg-black/25 backdrop-blur-xs text-[11px] font-bold">
                  {evt.category}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white/20 backdrop-blur-xs text-[11px] font-extrabold">
                  {evt.badge}
                </span>
              </div>
              <div className="p-5 space-y-2.5">
                <h3 className="text-base font-extrabold">{evt.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{evt.desc}</p>
                <div className="text-xs text-slate-500 space-y-1 pt-1">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" /> {evt.date} • {evt.time}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-500" /> {evt.venue}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-5 py-4 bg-slate-50/70 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500">
                {evt.registeredCount} / {evt.seats} seats filled
              </span>
              <div className="flex items-center gap-2">
                {evt.isRegistered && (
                  <button
                    onClick={() => onOpenEventPass(evt)}
                    className="px-3 py-2 rounded-xl text-xs font-bold bg-cyan-600 text-white hover:bg-cyan-500 flex items-center gap-1"
                  >
                    <QrCode className="w-3.5 h-3.5" /> QR Pass
                  </button>
                )}
                <button
                  onClick={() => toggleEventRegistration(evt)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    evt.isRegistered
                      ? 'bg-rose-500/15 text-rose-600 hover:bg-rose-500/25'
                      : 'bg-indigo-600 text-white hover:bg-indigo-500'
                  }`}
                >
                  {evt.isRegistered ? 'Cancel RSVP' : 'Register Now'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 17. MODULE 13: ALUMNI ACHIEVEMENT & HALL OF FAME
// ============================================================================

function AchievementsModule({ db, setDb, onOpenSubmitAchievement, notify }) {
  const toggleBookmark = (id) => {
    setDb((prev) => ({
      ...prev,
      achievements: prev.achievements.map((a) => (a.id === id ? { ...a, bookmarked: !a.bookmarked } : a))
    }));
    notify('Hall of Fame Bookmark Updated', 'Saved achievement updated.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Alumni Achievement & Hall of Fame</h2>
          <p className="text-xs text-slate-500">Celebrating global tech leaders, startup founders, researchers & innovators from BUBT</p>
        </div>
        <button
          onClick={onOpenSubmitAchievement}
          className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 shadow-md flex items-center gap-1.5"
        >
          <Trophy className="w-4 h-4" /> Submit Achievement
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {db.achievements.map((ach, idx) => (
          <div key={ach.id} className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4 relative overflow-hidden">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={getAvatarSvg(ach.name, idx)} alt={ach.name} className="w-14 h-14 rounded-2xl shadow" />
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    🏆 {ach.badge} • {ach.year}
                  </span>
                  <h3 className="text-base font-extrabold mt-1">{ach.name}</h3>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{ach.dept}</p>
                </div>
              </div>
              <button
                onClick={() => toggleBookmark(ach.id)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800"
              >
                <Bookmark className={`w-4 h-4 ${ach.bookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
              </button>
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{ach.title}</h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{ach.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 18. MODULE 14: ALUMNI DONATION & CONTRIBUTION (SIMULATED DEMO ONLY)
// ============================================================================

function DonationsModule({ db, onOpenDonate, onOpenReceipt, notify }) {
  const [volunteerInterest, setVolunteerInterest] = useState('Scholarship Review Committee');

  return (
    <div className="space-y-6">
      {/* Mandatory Clear Simulated Banner */}
      <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex items-start gap-3 text-xs text-rose-700 dark:text-rose-300">
        <ShieldAlert className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-extrabold">SIMULATED DONATION DEMO — NO REAL PAYMENTS OR BANKING DETAILS</p>
          <p className="mt-0.5">
            Every contribution pledge in this module is 100% simulated for UI demonstration. Never enter real credit card, bKash/Nagad PIN, or bank account numbers.
          </p>
        </div>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {db.donationCampaigns.map((camp) => {
          const pct = Math.min(100, Math.round((camp.raised / camp.goal) * 100));
          return (
            <div key={camp.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  {camp.category}
                </span>
                <h3 className="text-base font-extrabold">{camp.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{camp.desc}</p>
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-emerald-600 dark:text-emerald-400">BDT {camp.raised.toLocaleString()}</span>
                    <span className="text-slate-400">Goal: BDT {camp.goal.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500">{pct}% funded • {camp.donors} simulated pledges</p>
                </div>
              </div>
              <button
                onClick={() => onOpenDonate(camp)}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow"
              >
                Pledge Simulated Contribution
              </button>
            </div>
          );
        })}
      </div>

      {/* Volunteer Registration & Transparent Simulated Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <h3 className="text-base font-extrabold">Alumni Volunteer Registration</h3>
          <p className="text-xs text-slate-500">Contribute your time to mentor scholars or organize BUBT welfare drives.</p>
          <select
            value={volunteerInterest}
            onChange={(e) => setVolunteerInterest(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            <option>Scholarship Review Committee</option>
            <option>Career Clinic CV Reviewer</option>
            <option>Campus Tech & Robotics Judge</option>
            <option>Reunion Organizing Volunteer</option>
          </select>
          <button
            onClick={() => notify('Volunteer Interest Registered', `Registered for ${volunteerInterest} (Demo).`)}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500"
          >
            Register as Volunteer
          </button>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h3 className="text-base font-extrabold">Simulated Pledge Ledger & Sample Receipts</h3>
          <div className="space-y-2.5">
            {db.donationsHistory.map((item) => (
              <div key={item.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-bold">{item.donor} • BDT {item.amount.toLocaleString()}</p>
                  <p className="text-[11px] text-slate-500">{item.campaign} ({item.date})</p>
                </div>
                <button
                  onClick={() => onOpenReceipt(item)}
                  className="px-3 py-1.5 rounded-lg font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white transition"
                >
                  View Sample Receipt
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 19. MODULE 15: NOTIFICATION CENTER
// ============================================================================

function NotificationsModule({ db, setDb, notify }) {
  const [filter, setFilter] = useState('all');

  const markAllRead = () => {
    setDb((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true }))
    }));
    notify('All Notifications Read', 'Marked all alerts as read.', 'info');
  };

  const deleteNotif = (id) => {
    setDb((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== id)
    }));
  };

  const filtered = db.notifications.filter((n) => (filter === 'all' ? true : filter === 'unread' ? !n.read : n.type === filter));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Notification Center</h2>
          <p className="text-xs text-slate-500">Connection invites, alumni job matches, mentorship updates & verification alerts</p>
        </div>
        <button
          onClick={markAllRead}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500"
        >
          Mark All as Read
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all', 'unread', 'connection', 'job', 'mentorship', 'event', 'verification'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize ${
              filter === f
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((n) => (
          <div
            key={n.id}
            onClick={() =>
              setDb((prev) => ({
                ...prev,
                notifications: prev.notifications.map((item) => (item.id === n.id ? { ...item, read: true } : item))
              }))
            }
            className={`p-4 rounded-2xl border flex items-start justify-between gap-4 cursor-pointer transition ${
              n.read
                ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                : 'bg-indigo-500/10 border-indigo-500/30'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {!n.read && <span className="w-2 h-2 rounded-full bg-indigo-600" />}
                <h4 className="text-sm font-bold">{n.title}</h4>
                <span className="text-[11px] text-slate-400">• {n.time}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">{n.desc}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteNotif(n.id);
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 20. MODULE 16: ADMIN & COMMUNITY MANAGEMENT (ANALYTICS, APPROVALS, CSV)
// ============================================================================

function AdminManagementModule({ db, setDb, allPeople, onExportCSV, notify }) {
  const [adminTab, setAdminTab] = useState('verifications'); // 'verifications' | 'analytics' | 'reports'
  const [previewDoc, setPreviewDoc] = useState(null);

  const chartData = [
    { month: 'Jun', students: 3400, alumni: 2510 },
    { month: 'Jul', students: 3620, alumni: 2680 },
    { month: 'Aug', students: 3810, alumni: 2820 },
    { month: 'Sep', students: 3990, alumni: 2950 },
    { month: 'Oct', students: 4140, alumni: 3060 },
    { month: 'Nov', students: 4280 + db.students.length, alumni: 3150 + db.alumni.length }
  ];

  const handleVerificationDecision = (reqItem, decision) => {
    setDb((prev) => ({
      ...prev,
      verificationRequests: prev.verificationRequests.map((r) =>
        r.id === reqItem.id ? { ...r, status: decision } : r
      )
    }));
    notify(
      `Account ${decision}`,
      `${reqItem.name} (${reqItem.type}) marked as ${decision} in Demo Registry.`,
      decision === 'Verified' ? 'success' : 'warning'
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Admin & Community Management (Demo)</h2>
          <p className="text-xs text-slate-500">Approve student/alumni verification documents, moderate reports & export directory CSV</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button onClick={() => setAdminTab('verifications')} className={`px-3 py-1.5 rounded-lg ${adminTab === 'verifications' ? 'bg-indigo-600 text-white' : ''}`}>
              Verifications ({db.verificationRequests.length})
            </button>
            <button onClick={() => setAdminTab('analytics')} className={`px-3 py-1.5 rounded-lg ${adminTab === 'analytics' ? 'bg-indigo-600 text-white' : ''}`}>
              Growth Analytics
            </button>
            <button onClick={() => setAdminTab('reports')} className={`px-3 py-1.5 rounded-lg ${adminTab === 'reports' ? 'bg-indigo-600 text-white' : ''}`}>
              Moderation ({db.reports.length})
            </button>
          </div>
          <button
            onClick={onExportCSV}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      {adminTab === 'verifications' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase">
                  <th className="p-4">Applicant</th>
                  <th className="p-4">Role & ID</th>
                  <th className="p-4">Department / Intake</th>
                  <th className="p-4">Submitted Doc</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {db.verificationRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="p-4">
                      <p className="font-bold text-slate-900 dark:text-white">{req.name}</p>
                      <p className="text-[11px] text-slate-500">{req.company}</p>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
                        {req.type}
                      </span>
                      <p className="font-mono text-[11px] text-slate-500 mt-1">{req.studentId}</p>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold">{req.dept.split(' ')[0]}</p>
                      <p className="text-[11px] text-slate-500">Intake {req.intake} • {req.gradYear}</p>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => setPreviewDoc(req)}
                        className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                      >
                        <FileText className="w-3.5 h-3.5" /> {req.docName}
                      </button>
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                          req.status === 'Verified'
                            ? 'bg-emerald-500/15 text-emerald-600'
                            : req.status === 'Rejected'
                            ? 'bg-rose-500/15 text-rose-600'
                            : 'bg-amber-500/15 text-amber-600'
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-1.5">
                      <button
                        onClick={() => handleVerificationDecision(req, 'Verified')}
                        className="px-3 py-1.5 rounded-lg font-bold bg-emerald-600 text-white hover:bg-emerald-500"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleVerificationDecision(req, 'Rejected')}
                        className="px-3 py-1.5 rounded-lg font-bold bg-rose-500/15 text-rose-600 hover:bg-rose-500/25"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {adminTab === 'analytics' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h3 className="text-base font-extrabold">BUBT Connect Community Growth (Fictional Demo Metrics)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="stuGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="almGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <RechartsTooltip />
                <Area type="monotone" dataKey="students" name="Students" stroke="#6366F1" fillOpacity={1} fill="url(#stuGrad)" />
                <Area type="monotone" dataKey="alumni" name="Alumni" stroke="#06B6D4" fillOpacity={1} fill="url(#almGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {adminTab === 'reports' && (
        <div className="space-y-3">
          {db.reports.map((rep) => (
            <div key={rep.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-600">{rep.targetType} Report</span>
                <p className="text-sm font-bold mt-1">{rep.targetSummary}</p>
                <p className="text-xs text-slate-500">Reason: {rep.reason} • Flagged by {rep.reportedBy} ({rep.date})</p>
              </div>
              <button
                onClick={() => {
                  setDb((prev) => ({
                    ...prev,
                    reports: prev.reports.map((r) => (r.id === rep.id ? { ...r, status: 'Resolved' } : r))
                  }));
                  notify('Report Resolved', 'Moderation action logged.', 'info');
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white"
              >
                {rep.status === 'Resolved' ? 'Resolved ✓' : 'Mark Resolved'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Document Preview Modal */}
      <Modal
        isOpen={!!previewDoc}
        onClose={() => setPreviewDoc(null)}
        title="Simulated Verification Document Preview"
        subtitle={previewDoc?.docName}
        maxWidth="max-w-md"
      >
        {previewDoc && (
          <div className="space-y-3 text-xs">
            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
              <p className="font-bold text-indigo-600 dark:text-indigo-400">DEMO ACADEMIC CREDENTIAL SUMMARY</p>
              <p><strong>Holder:</strong> {previewDoc.name}</p>
              <p><strong>Student ID:</strong> {previewDoc.studentId}</p>
              <p><strong>Department:</strong> {previewDoc.dept}</p>
              <p><strong>Intake / Year:</strong> Intake {previewDoc.intake} ({previewDoc.gradYear})</p>
              <p className="text-[11px] text-slate-500 pt-2">
                Note: Simulated preview placeholder for admin workflow testing.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ============================================================================
// 21. SECONDARY ACTION MODALS (POST, APPLY JOB, POST JOB, MENTOR, DONATE, ETC.)
// ============================================================================

function CreatePostModal({ isOpen, onClose, currentUser, onSubmit }) {
  const [category, setCategory] = useState('Career & Hiring');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('#BUBTConnect, #CareerGrowth');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit({
      id: `POST-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorRole: `${currentUser.profession} • ${currentUser.department.split(' ')[0]} Intake ${currentUser.intake}`,
      authorAvatar: currentUser.avatar,
      verified: true,
      category,
      timeAgo: 'Just now',
      content: content.trim(),
      hashtags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => (t.startsWith('#') ? t : `#${t}`)),
      likes: 1,
      likedByMe: true,
      bookmarked: false,
      comments: []
    });
    setContent('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Community Post" subtitle="Share career opportunities, questions, or insights with BUBT Connect">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold mb-1">Discussion Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            {['Career & Hiring', 'Industry Insights', 'Entrepreneurship', 'Technical Q&A', 'Academic & Research', 'Higher Studies'].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Your Message *</label>
          <textarea
            rows={4}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share an internship referral, ask a technical question, or celebrate a milestone..."
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Hashtags (comma-separated)</label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">
            Cancel
          </button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500">
            Publish Post
          </button>
        </div>
      </form>
    </Modal>
  );
}

function ApplyJobModal({ job, onClose, onSubmit }) {
  const [resumeName, setResumeName] = useState('BUBT_Candidate_Resume_2026.pdf');
  const [note, setNote] = useState('');

  if (!job) return null;

  return (
    <Modal isOpen={!!job} onClose={onClose} title={`Apply: ${job.title}`} subtitle={`${job.company} • Referred by ${job.postedBy}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit({
            id: `APP-${Date.now()}`,
            jobId: job.id,
            jobTitle: job.title,
            company: job.company,
            status: 'Submitted',
            appliedDate: new Date().toISOString().slice(0, 10),
            resumeName
          });
        }}
        className="space-y-4"
      >
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs space-y-1">
          <p><strong>Location:</strong> {job.loc}</p>
          <p><strong>Compensation:</strong> {job.salary}</p>
          <p><strong>Required Skills:</strong> {job.skills.join(', ')}</p>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Upload Resume / CV (Demo File Picker)</label>
          <input
            type="file"
            onChange={(e) => setResumeName(e.target.files?.[0]?.name || 'BUBT_Candidate_Resume_2026.pdf')}
            className="text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-indigo-600 file:text-white"
          />
          <p className="text-[11px] text-slate-500 mt-1">Attached: {resumeName}</p>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Referral Note to {job.postedBy}</label>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Briefly highlight your BUBT projects, GitHub, or relevant coursework..."
            className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">
            Cancel
          </button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500">
            Submit Demo Application
          </button>
        </div>
      </form>
    </Modal>
  );
}

function PostJobModal({ isOpen, onClose, currentUser, onSubmit }) {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState(currentUser.company || '');
  const [loc, setLoc] = useState('Dhaka (Hybrid)');
  const [salary, setSalary] = useState('BDT 50,000 - 75,000');
  const [type, setType] = useState('Full-time');
  const [level, setLevel] = useState('Fresher / Junior');
  const [category, setCategory] = useState('Software Engineering');
  const [skills, setSkills] = useState('React, JavaScript, Git');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !company.trim()) return;
    onSubmit({
      id: `JOB-${Date.now()}`,
      title,
      company,
      loc,
      salary,
      type,
      level,
      category,
      postedBy: currentUser.name,
      skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
      deadline: '2026-12-30',
      postedAgo: 'Just now',
      applicantsCount: 1,
      description: `Alumni-referred opportunity at ${company} posted by ${currentUser.name} for BUBT students and graduates.`
    });
    setTitle('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Post Alumni Job / Internship Circular">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold mb-1">Job Title *</label>
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Junior Frontend Engineer" className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Company Name *</label>
          <input type="text" required value={company} onChange={(e) => setCompany(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Location</label>
          <input type="text" value={loc} onChange={(e) => setLoc(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Salary Range</label>
          <input type="text" value={salary} onChange={(e) => setSalary(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Experience Level</label>
          <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <option>Entry / Student</option>
            <option>Fresher / Junior</option>
            <option>Mid-Level</option>
            <option>Senior</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold mb-1">Key Skills (comma-separated)</label>
          <input type="text" value={skills} onChange={(e) => setSkills(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600">Publish Circular</button>
        </div>
      </form>
    </Modal>
  );
}

function BookMentorModal({ mentor, onClose, onSubmit }) {
  const [topic, setTopic] = useState('Career Roadmap & Resume Review');
  const [date, setDate] = useState('2026-12-10');
  const [slot, setSlot] = useState('08:30 PM BST');

  if (!mentor) return null;

  return (
    <Modal isOpen={!!mentor} onClose={onClose} title={`Book 1-on-1 Session with ${mentor.name}`} subtitle={`${mentor.profession} @ ${mentor.company}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit({
            id: `SES-${Date.now()}`,
            mentorId: mentor.id,
            mentorName: mentor.name,
            mentorRole: `${mentor.profession} @ ${mentor.company}`,
            topic,
            date,
            slot,
            status: 'Confirmed'
          });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold mb-1">Mentorship Focus Topic</label>
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <option>Career Roadmap & Resume Review</option>
            <option>Mock Technical / Case Interview</option>
            <option>Final Year Thesis & Research Guidance</option>
            <option>Higher Studies & Scholarship SOP Advice</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Preferred Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Time Slot</label>
            <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <option>08:00 PM BST</option>
              <option>08:30 PM BST</option>
              <option>09:00 PM BST</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-violet-600">Confirm Booking</button>
        </div>
      </form>
    </Modal>
  );
}

function BecomeMentorModal({ isOpen, onClose, currentUser, onSubmit }) {
  const [expertise, setExpertise] = useState('Software Architecture, Interview Prep, Career Transition');
  const [availability, setAvailability] = useState('Saturdays (8 PM - 10 PM BST)');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Register as BUBT Alumni Mentor">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit({
            ...currentUser,
            id: `ALM-M-${Date.now()}`,
            roleType: 'Alumni',
            isMentor: true,
            verified: true,
            skills: expertise.split(',').map((s) => s.trim()).filter(Boolean),
            availability,
            rating: '5.0'
          });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold mb-1">Mentorship Areas & Expertise</label>
          <input type="text" value={expertise} onChange={(e) => setExpertise(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Weekly Availability</label>
          <input type="text" value={availability} onChange={(e) => setAvailability(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600">Activate Mentor Profile</button>
        </div>
      </form>
    </Modal>
  );
}

function RegisterCompanyModal({ isOpen, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('Software & AI');
  const [location, setLocation] = useState('Mirpur, Dhaka');
  const [desc, setDesc] = useState('');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Register Alumni Company / Startup (Demo)">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          onSubmit({
            id: `CMP-${Date.now()}`,
            name,
            industry,
            location,
            employees: '25+',
            alumniCount: 6,
            verified: true,
            foundedByAlumni: true,
            desc: desc || `${name} is an emerging venture connected with the BUBT alumni entrepreneur network.`,
            openRoles: 1
          });
          setName('');
          setDesc('');
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold mb-1">Company / Startup Name *</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Industry</label>
            <input type="text" value={industry} onChange={(e) => setIndustry(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Headquarters</label>
            <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Company Overview</label>
          <textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600">Submit Company</button>
        </div>
      </form>
    </Modal>
  );
}

function SubmitAchievementModal({ isOpen, onClose, currentUser, onSubmit }) {
  const [title, setTitle] = useState('');
  const [badge, setBadge] = useState('Research & Innovation');
  const [summary, setSummary] = useState('');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Submit Alumni Achievement to Hall of Fame">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          onSubmit({
            id: `ACH-${Date.now()}`,
            name: currentUser.name,
            dept: `${currentUser.department.split(' ')[0]} Intake ${currentUser.intake}`,
            badge,
            title,
            year: '2026',
            bookmarked: false,
            summary: summary || 'Recognized by the BUBT Connect community for outstanding professional & academic impact.'
          });
          setTitle('');
          setSummary('');
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold mb-1">Achievement Category</label>
          <select value={badge} onChange={(e) => setBadge(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <option>Research & Innovation</option>
            <option>Entrepreneurship Milestone</option>
            <option>Global Career Leadership</option>
            <option>International Award</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Achievement Headline *</label>
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Published IEEE Paper on Smart Grid Optimization" className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Impact Story</label>
          <textarea rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-amber-600">Submit Achievement</button>
        </div>
      </form>
    </Modal>
  );
}

function DonatePledgeModal({ campaign, currentUser, onClose, onSubmit }) {
  const [amount, setAmount] = useState(2500);

  if (!campaign) return null;

  return (
    <Modal isOpen={!!campaign} onClose={onClose} title="Simulated Contribution Pledge (Demo Only)" subtitle={campaign.title}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit({
            campaignId: campaign.id,
            amount: Number(amount) || 1000,
            receipt: {
              id: `RCP-${Math.floor(1000 + Math.random() * 9000)}`,
              campaign: campaign.title,
              amount: Number(amount) || 1000,
              date: new Date().toISOString().slice(0, 10),
              donor: currentUser.name,
              method: 'Simulated Demo Pledge'
            }
          });
        }}
        className="space-y-4"
      >
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-800 dark:text-amber-300">
          <strong>Simulation Notice:</strong> No real payment gateway or banking details are requested or processed.
        </div>
        <div>
          <label className="block text-xs font-bold mb-2">Select Simulated Pledge Amount (BDT)</label>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[1000, 2500, 5000, 10000].map((val) => (
              <button
                type="button"
                key={val}
                onClick={() => setAmount(val)}
                className={`py-2 rounded-xl text-xs font-bold border ${
                  Number(amount) === val ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                ৳{val.toLocaleString()}
              </button>
            ))}
          </div>
          <input
            type="number"
            min={100}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600">Record Simulated Pledge</button>
        </div>
      </form>
    </Modal>
  );
}

function ReportContentModal({ target, currentUser, onClose, onSubmit }) {
  const [reason, setReason] = useState('Off-topic spam or promotional link');

  if (!target) return null;

  return (
    <Modal isOpen={!!target} onClose={onClose} title="Report Content to Community Moderators" maxWidth="max-w-md">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit({
            id: `REP-${Date.now()}`,
            targetType: 'Post',
            targetSummary: target.content.slice(0, 75) + '...',
            reportedBy: currentUser.name,
            reason,
            status: 'Open',
            date: new Date().toISOString().slice(0, 10)
          });
        }}
        className="space-y-4"
      >
        <p className="text-xs text-slate-500">Flagging post by <strong>{target.authorName}</strong> for admin review.</p>
        <select value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <option>Off-topic spam or promotional link</option>
          <option>Misleading job or verification claim</option>
          <option>Harassment or disrespectful conduct</option>
        </select>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600">Submit Report</button>
        </div>
      </form>
    </Modal>
  );
}