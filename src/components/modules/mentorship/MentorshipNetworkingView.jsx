import React, { useState, useEffect, useMemo } from 'react';
import {
  Home, Users, UserCheck, MessageSquare, Compass, Award, Briefcase,
  Activity, Calendar, Bell, User, ShieldAlert, Sun, Moon, Search, Plus,
  CheckCircle2, Clock, MapPin, ChevronRight, ChevronLeft, ChevronDown,
  Bookmark, Share2, Flag, Send, FileText, Download, Printer, Sparkles,
  TrendingUp, Star, Edit3, Trash2, Check, X, Menu, Github, Linkedin,
  QrCode, RefreshCw, AlertTriangle, ThumbsUp, ArrowUpRight, Video,
  Layers, Target, BookOpen, FolderGit2, Smile, Archive, Ban,
  SlidersHorizontal, Eye, CheckSquare, Square, Rocket
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  Tooltip as RechartsTooltip, CartesianGrid, PieChart, Pie, Cell
} from 'recharts';

// ============================================================================
// 1. DESIGN SYSTEM CONSTANTS, BRAND TOKENS & DETERMINISTIC SVG GENERATORS
// ============================================================================

const STORAGE_KEY = 'bubt_network_hub_v1';

const BUBT_DEPARTMENTS = [
  'CSE',
  'BBA',
  'EEE',
  'English',
  'Economics',
  'Law',
  'Textile Engineering'
];

const DEPT_FULL_NAMES = {
  CSE: 'Computer Science & Engineering',
  BBA: 'Bachelor of Business Administration',
  EEE: 'Electrical & Electronic Engineering',
  English: 'English Language & Literature',
  Economics: 'Economics & Development Studies',
  Law: 'Department of Law & Justice',
  'Textile Engineering': 'Textile Engineering'
};

const GRADIENT_THEMES = [
  'from-[#7657F6] via-[#4285F4] to-[#06B6D4]',
  'from-[#EC4899] via-[#7657F6] to-[#4285F4]',
  'from-[#06B6D4] via-[#34D399] to-[#4285F4]',
  'from-[#FB923C] via-[#EC4899] to-[#7657F6]',
  'from-[#7657F6] via-[#EC4899] to-[#FB923C]',
  'from-[#4285F4] via-[#06B6D4] to-[#34D399]'
];

const getAvatarSvg = (name = 'BUBT Member', seed = 0) => {
  const palettes = [
    ['#7657F6', '#4285F4'],
    ['#EC4899', '#7657F6'],
    ['#06B6D4', '#34D399'],
    ['#FB923C', '#EC4899'],
    ['#4285F4', '#06B6D4'],
    ['#7657F6', '#34D399']
  ];
  const [c1, c2] = palettes[Math.abs(seed) % palettes.length];
  const initials =
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('') || 'BN';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="av" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="30" fill="url(#av)"/>
    <circle cx="95" cy="25" r="24" fill="rgba(255,255,255,0.16)"/>
    <circle cx="22" cy="98" r="28" fill="rgba(255,255,255,0.1)"/>
    <text x="60" y="70" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="42">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

// ============================================================================
// 2. COMPREHENSIVE FICTIONAL DEMO DATABASE GENERATOR
// ============================================================================

const createInitialDemoData = () => {
  // 40 Fictional Alumni Profiles (including 15 Featured Verified Mentors)
  const coreMentors = [
    { name: 'Tanvir Ahmed Chowdhury', dept: 'CSE', intake: 36, grad: 2020, role: 'Staff Frontend Architect', company: 'Brain Station 23', loc: 'Dhaka, Bangladesh', exp: '6 yrs', cat: 'Web Development', skills: ['React', 'Next.js', 'TypeScript', 'System Design', 'Tailwind CSS'], bio: 'Architecting enterprise design systems & scalable web apps. Passionate about guiding BUBT CSE students into modern frontend engineering.', sessions: 48, rating: 4.9 },
    { name: 'Nusrat Jahan Mim', dept: 'CSE', intake: 38, grad: 2021, role: 'Senior Product Manager', company: 'bKash Limited', loc: 'Dhaka, Bangladesh', exp: '5 yrs', cat: 'Product & FinTech', skills: ['Product Strategy', 'Agile', 'FinTech', 'SQL', 'UX Research'], bio: 'Transitioned from BUBT CSE software engineer to leading merchant FinTech products at bKash. Happy to review APM resumes & portfolios.', sessions: 39, rating: 4.9 },
    { name: 'Mahmudul Hasan Rafi', dept: 'CSE', intake: 32, grad: 2018, role: 'Principal Backend Engineer', company: 'Grab', loc: 'Singapore', exp: '8 yrs', cat: 'Backend & Distributed Systems', skills: ['Go', 'Kubernetes', 'Kafka', 'Microservices', 'AWS'], bio: 'Former BUBT ICPC regionalist building high-throughput mobility infrastructure in Singapore.', sessions: 62, rating: 5.0 },
    { name: 'Ariful Islam Sajib', dept: 'CSE', intake: 33, grad: 2018, role: 'Senior Machine Learning Scientist', company: 'Shopify', loc: 'Toronto, Canada', exp: '8 yrs', cat: 'AI & Machine Learning', skills: ['PyTorch', 'LLMs', 'NLP', 'Python', 'MLOps'], bio: 'Working on merchant AI copilots in Toronto. Mentoring BUBT thesis teams in NLP, Computer Vision, and grad school applications.', sessions: 54, rating: 4.9 },
    { name: 'Sadia Afrin Tisha', dept: 'BBA', intake: 35, grad: 2019, role: 'Head of Growth & Brand Strategy', company: 'Grameenphone', loc: 'Dhaka, Bangladesh', exp: '7 yrs', cat: 'Business & Marketing', skills: ['Brand Strategy', 'Growth Marketing', 'Analytics', 'Leadership'], bio: 'Leading digital youth campaigns across Bangladesh. Helping BBA & Economics students crack corporate management trainee programs.', sessions: 34, rating: 4.8 },
    { name: 'Farhan Sadik Khan', dept: 'EEE', intake: 34, grad: 2019, role: 'Lead Embedded & IoT Engineer', company: 'Siemens Energy Lab', loc: 'Berlin, Germany', exp: '7 yrs', cat: 'Higher Studies & EEE', skills: ['Embedded C', 'IoT', 'RTOS', 'Smart Grid', 'German MSc'], bio: 'Completed tuition-free MSc in Germany after BUBT EEE. Guiding engineering students on SOPs, scholarships & embedded systems.', sessions: 41, rating: 4.9 },
    { name: 'Rezaul Karim Shuvo', dept: 'BBA', intake: 31, grad: 2017, role: 'Founder & CEO', company: 'DhakaCart Logistics', loc: 'Dhaka, Bangladesh', exp: '9 yrs', cat: 'Startup & Entrepreneurship', skills: ['Venture Building', 'Supply Chain', 'Fundraising', 'Operations'], bio: 'Built a 150-person logistics startup from a Mirpur canteen idea. Mentoring student founders & early-stage teams.', sessions: 29, rating: 4.8 },
    { name: 'Tasnim Tabassum', dept: 'CSE', intake: 40, grad: 2022, role: 'Senior Product Designer (UI/UX)', company: 'Pathao', loc: 'Dhaka, Bangladesh', exp: '4 yrs', cat: 'UI/UX & Design Systems', skills: ['Figma', 'Design Systems', 'Prototyping', 'User Testing'], bio: 'Crafting consumer mobile experiences at Pathao. Helping aspiring designers build standout Figma case studies.', sessions: 31, rating: 4.9 },
    { name: 'Tahmidul Islam Nayeem', dept: 'CSE', intake: 35, grad: 2019, role: 'Lead Cyber Security Analyst', company: 'TigerIT Bangladesh', loc: 'Dhaka, Bangladesh', exp: '7 yrs', cat: 'Cybersecurity & Cloud', skills: ['Penetration Testing', 'AppSec', 'Cloud Security', 'Linux'], bio: 'Securing national digital infrastructure. Mentoring BUBT Cyber Security club members on CTF & bug bounty careers.', sessions: 26, rating: 4.8 },
    { name: 'Maliha Rahman', dept: 'Economics', intake: 37, grad: 2021, role: 'Senior Policy & Data Economist', company: 'Policy Research Institute', loc: 'Dhaka, Bangladesh', exp: '5 yrs', cat: 'Research & Economics', skills: ['Econometrics', 'Stata', 'Python', 'Policy Analysis'], bio: 'Publishing empirical economic research & mentoring undergraduate students on quantitative data modeling.', sessions: 22, rating: 4.8 },
    { name: 'Jannatul Ferdous', dept: 'Law', intake: 36, grad: 2020, role: 'Corporate & FinTech Legal Counsel', company: 'Apex Law Chambers', loc: 'Dhaka, Bangladesh', exp: '6 yrs', cat: 'Corporate & Tech Law', skills: ['Startup Law', 'IP Protection', 'Compliance', 'Contract Drafting'], bio: 'Advising Bangladeshi tech startups and SaaS founders on legal structuring, IP, and cross-border compliance.', sessions: 19, rating: 4.7 },
    { name: 'Mehedi Hasan Nayem', dept: 'Textile Engineering', intake: 35, grad: 2019, role: 'Head of Green Textile Operations', company: 'DBL Group', loc: 'Gazipur, Bangladesh', exp: '7 yrs', cat: 'Textile & Sustainability', skills: ['Lean Manufacturing', 'Sustainable RMG', 'Supply Chain'], bio: 'Driving net-zero textile manufacturing initiatives & mentoring BUBT Textile graduates for industrial leadership.', sessions: 24, rating: 4.8 },
    { name: 'Samira Akter', dept: 'English', intake: 39, grad: 2022, role: 'Lead UX Writer & EdTech Strategist', company: '10 Minute School', loc: 'Dhaka, Bangladesh', exp: '4 yrs', cat: 'Communication & EdTech', skills: ['UX Writing', 'Content Strategy', 'Curriculum Design', 'IELTS'], bio: 'Empowering BUBT English & humanities graduates to build high-growth careers in EdTech, UX content & global communications.', sessions: 28, rating: 4.9 },
    { name: 'Sabbir Ahmed Tonmoy', dept: 'CSE', intake: 37, grad: 2021, role: 'DevOps & Site Reliability Engineer', company: 'Optimizely', loc: 'Dhaka, Bangladesh', exp: '5 yrs', cat: 'Cybersecurity & Cloud', skills: ['Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'AWS'], bio: 'Automating cloud-native deployments at scale. Helping juniors master Linux, Docker, and cloud certifications.', sessions: 33, rating: 4.8 },
    { name: 'Fariha Sultana', dept: 'BBA', intake: 38, grad: 2022, role: 'Senior Financial & Investment Analyst', company: 'BRAC Bank PLC', loc: 'Dhaka, Bangladesh', exp: '4 yrs', cat: 'Business & Marketing', skills: ['Corporate Finance', 'Financial Modeling', 'Valuation', 'Excel'], bio: 'Structuring SME growth financing & coaching BBA students for banking and corporate finance interviews.', sessions: 21, rating: 4.8 }
  ];

  const extraAlumniNames = [
    'Rakibul Hasan', 'Nayeem Uddin', 'Sabrina Yasmin', 'Tariqul Islam', 'Moushumi Akter',
    'Shafiqul Alam', 'Rumana Parvin', 'Kamrul Hasan', 'Nadia Islam', 'Zahidul Islam',
    'Sharmin Akter', 'Asif Mahmud', 'Tania Rahman', 'Imran Hossain', 'Farhana Yasmin',
    'Roksana Begum', 'Monirul Islam', 'Lubna Jahan', 'Saiful Islam', 'Naznin Nahar',
    'Habibur Rahman', 'Sumaiya Akter', 'Mizanur Rahman', 'Ishrat Jahan', 'Touhidul Islam'
  ];

  const companiesList = ['Brain Station 23', 'bKash Limited', 'Selise Digital', 'Enosis Solutions', 'Cefalo Bangladesh', 'Therap BD', 'Chaldal', 'Shohoz', 'Robi Axiata', 'Eastern Bank PLC', 'Square Group', 'Viyellatex'];
  const rolesList = ['Software Engineer', 'QA Automation Lead', 'Business Analyst', 'Cloud Engineer', 'Data Scientist', 'Network Architect', 'HR Talent Partner', 'Financial Analyst', 'Product Designer', 'Operations Manager'];
  const locationsList = ['Dhaka, Bangladesh', 'Chattogram, Bangladesh', 'Sylhet, Bangladesh', 'London, UK', 'Berlin, Germany', 'Toronto, Canada', 'Sydney, Australia', 'Kuala Lumpur, Malaysia'];
  const skillsPool = ['React', 'Node.js', 'Python', 'Java', 'TypeScript', 'AWS', 'Figma', 'SQL', 'Docker', 'Machine Learning', 'Financial Modeling', 'Project Management'];

  const alumni = [];
  coreMentors.forEach((m, i) => {
    alumni.push({
      id: `ALM-${1001 + i}`,
      roleType: 'Alumni',
      name: m.name,
      studentId: `1617${1103010 + i}`,
      email: `${m.name.toLowerCase().replace(/[^a-z]/g, '.').replace(/\.\./g, '.')}@alumni.bubt.demo`,
      department: m.dept,
      intake: m.intake,
      graduationYear: m.grad,
      profession: m.role,
      company: m.company,
      location: m.loc,
      experience: m.exp,
      mentorCategory: m.cat,
      skills: m.skills,
      verified: true,
      isMentor: true,
      openToNetworking: true,
      mutualConnections: 8 + (i % 14),
      connectionsCount: 210 + i * 19,
      rating: m.rating,
      sessionsCompleted: m.sessions,
      availability: i % 2 === 0 ? 'Tue & Sat • 8:00 PM - 10:00 PM BST' : 'Fri & Sun • 7:30 PM - 9:30 PM BST',
      avatar: getAvatarSvg(m.name, i),
      coverGradient: GRADIENT_THEMES[i % GRADIENT_THEMES.length],
      bio: m.bio,
      linkedin: `https://linkedin.com/in/bubt-demo-${i + 1}`,
      github: `https://github.com/bubt-demo-${i + 1}`
    });
  });

  extraAlumniNames.forEach((name, idx) => {
    const i = coreMentors.length + idx;
    const dept = BUBT_DEPARTMENTS[i % BUBT_DEPARTMENTS.length];
    const intake = 29 + (i % 18);
    const grad = 2016 + (i % 9);
    const company = companiesList[i % companiesList.length];
    const profession = rolesList[i % rolesList.length];
    const location = locationsList[i % locationsList.length];
    alumni.push({
      id: `ALM-${1001 + i}`,
      roleType: 'Alumni',
      name,
      studentId: `1516${2103050 + i}`,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@alumni.bubt.demo`,
      department: dept,
      intake,
      graduationYear: grad,
      profession,
      company,
      location,
      experience: `${2026 - grad} yrs`,
      mentorCategory: 'Career Guidance',
      skills: [skillsPool[i % skillsPool.length], skillsPool[(i + 3) % skillsPool.length], skillsPool[(i + 5) % skillsPool.length]],
      verified: i % 4 !== 0,
      isMentor: false,
      openToNetworking: i % 3 !== 0,
      mutualConnections: 3 + (i % 9),
      connectionsCount: 85 + ((i * 11) % 190),
      rating: 4.7,
      sessionsCompleted: 6,
      availability: 'Weekends',
      avatar: getAvatarSvg(name, i + 2),
      coverGradient: GRADIENT_THEMES[i % GRADIENT_THEMES.length],
      bio: `${profession} at ${company}. BUBT ${dept} graduate (Intake ${intake}). Always happy to connect with BUBT students & alumni.`,
      linkedin: `https://linkedin.com/in/bubt-alumni-${i}`,
      github: `https://github.com/bubt-alumni-${i}`
    });
  });

  // 35 Fictional Student Profiles
  const studentNames = [
    'Arafat Hossain', 'Mimma Akter', 'Samiul Alim', 'Nusrat Jahan Riya', 'Tahmid Hasan',
    'Fabiha Bushra', 'Rafiul Islam', 'Sanjida Akter', 'Nafis Fuad', 'Tasfia Tasnim',
    'Mahir Faisal', 'Jannatul Maowa', 'Shadman Sakib', 'Humayra Kabir', 'Ziadul Karim',
    'Anika Tabassum', 'Redwan Ahmed', 'Sadia Islam', 'Fahim Shahriar', 'Raisa Nawar',
    'Tanvir Mahtab', 'Nabila Chowdhury', 'Istiak Ahmed', 'Lamia Akter', 'Sajibur Rahman',
    'Farzana Yeasmin', 'Hasibul Hasan', 'Mehnaz Tabassum', 'Rashedul Islam', 'Tamanna Akter',
    'Alvi Rahman', 'Samia Islam', 'Naimur Rahman', 'Tasnim Jahan', 'Sajidul Islam'
  ];

  const students = studentNames.map((name, idx) => {
    const dept = BUBT_DEPARTMENTS[idx % BUBT_DEPARTMENTS.length];
    const intake = 47 + (idx % 6);
    const grad = 2026 + (idx % 3);
    return {
      id: `STU-${2001 + idx}`,
      roleType: 'Student',
      name,
      studentId: `21225103${String(101 + idx).padStart(3, '0')}`,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@student.bubt.demo`,
      department: dept,
      intake,
      graduationYear: grad,
      profession: `Undergraduate Student (${dept})`,
      company: 'BUBT Campus, Mirpur-2, Dhaka',
      location: 'Dhaka, Bangladesh',
      experience: 'Student',
      skills: [skillsPool[idx % skillsPool.length], skillsPool[(idx + 2) % skillsPool.length], 'Problem Solving'],
      verified: idx % 3 !== 0,
      isMentor: false,
      openToNetworking: true,
      mutualConnections: 5 + (idx % 12),
      connectionsCount: 42 + idx * 3,
      avatar: getAvatarSvg(name, idx + 10),
      coverGradient: GRADIENT_THEMES[(idx + 1) % GRADIENT_THEMES.length],
      bio: `Current ${dept} student at BUBT (Intake ${intake}). Building real-world projects, competing in hackathons, and seeking alumni mentorship.`,
      linkedin: `https://linkedin.com/in/bubt-student-${idx}`,
      github: `https://github.com/bubt-student-${idx}`
    };
  });

  // 15 Fictional Community Groups
  const groups = [
    { id: 'GRP-1', name: 'BUBT CSE Developers & Software Guild', category: 'CSE & Software', members: 1240, joined: true, privacy: 'Public', desc: 'Full-stack engineering, open-source sprints, system design discussions, and internship referrals for BUBT CSE.', postsCount: 142, announcements: 'Weekly Sunday 9 PM Code Review & Portfolio Clinic live!' },
    { id: 'GRP-2', name: 'BUBT AI, Machine Learning & Data Lab', category: 'AI & ML', members: 680, joined: true, privacy: 'Public', desc: 'Research papers, Bengali NLP datasets, Kaggle competitions, and LLM engineering with alumni AI scientists.', postsCount: 89, announcements: 'Call for research collaborators on Bangla LegalTech LLM benchmark.' },
    { id: 'GRP-3', name: 'BUBT Frontend & UI/UX Craft Club', category: 'Web Development', members: 530, joined: true, privacy: 'Public', desc: 'React, Next.js, Tailwind CSS, micro-interactions, and Figma design systems.', postsCount: 76, announcements: '30-Day Frontend Challenge starts this Monday!' },
    { id: 'GRP-4', name: 'BUBT Cyber Security & CTF Defenders', category: 'Cybersecurity', members: 410, joined: false, privacy: 'Public', desc: 'Ethical hacking, AppSec, cloud hardening, and national Capture-The-Flag team prep.', postsCount: 54, announcements: 'Campus CTF Qualifier registration open for Intake 47-52.' },
    { id: 'GRP-5', name: 'BUBT Competitive Programming & ICPC Arena', category: 'Competitive Programming', members: 890, joined: true, privacy: 'Public', desc: 'Algorithms, data structures, Codeforces upsolving, and ICPC regional training led by BUBT alumni.', postsCount: 210, announcements: 'Mock ICPC Team Contest this Friday at 3:00 PM.' },
    { id: 'GRP-6', name: 'BUBT Startup Founders & Venture Circle', category: 'Startup & Entrepreneurship', members: 475, joined: false, privacy: 'Public', desc: 'Co-founder matching, MVP validation, pitch deck reviews, and startup mentorship from BUBT founders.', postsCount: 63, announcements: 'Pitch Night with Dhaka angel investors scheduled for next month.' },
    { id: 'GRP-7', name: 'BUBT Global Higher Studies & Scholarships', category: 'Higher Studies', members: 960, joined: true, privacy: 'Public', desc: 'SOP reviews, IELTS/GRE study partners, German/Canadian/US MSc & PhD admission guidance.', postsCount: 178, announcements: 'Updated 2026 DAAD & Erasmus Mundus checklist pinned in resources.' },
    { id: 'GRP-8', name: 'BUBT BBA Corporate & FinTech Leaders', category: 'BBA & Finance', members: 720, joined: false, privacy: 'Public', desc: 'Management trainee prep, corporate finance, digital marketing, and FinTech product management.', postsCount: 95, announcements: 'Case competition workshop with Grameenphone & bKash alumni.' },
    { id: 'GRP-9', name: 'BUBT EEE Robotics & Embedded Systems', category: 'EEE & Hardware', members: 390, joined: false, privacy: 'Public', desc: 'IoT prototyping, PCB design, power electronics, and smart grid automation projects.', postsCount: 48, announcements: 'Hardware lab open hours extended for thesis teams.' },
    { id: 'GRP-10', name: 'BUBT Academic Research & Publications Hub', category: 'Research', members: 515, joined: false, privacy: 'Public', desc: 'IEEE/ACM paper writing, LaTeX templates, peer feedback, and faculty-alumni research mentorship.', postsCount: 67, announcements: 'Free LaTeX research writing bootcamp this Saturday.' },
    { id: 'GRP-11', name: 'BUBT Remote Work & Global Freelancing', category: 'Freelancing', members: 640, joined: false, privacy: 'Public', desc: 'Upwork/Toptal profile optimization, international remote contracts, and client communication.', postsCount: 84, announcements: 'AMA with BUBT Top-Rated Plus engineers earning globally.' },
    { id: 'GRP-12', name: 'BUBT Career Prep, CV & Mock Interviews', category: 'Career Preparation', members: 1120, joined: true, privacy: 'Public', desc: 'ATS-friendly resume reviews, behavioral interview prep, and direct alumni hiring alerts.', postsCount: 165, announcements: 'Drop your GitHub + Resume link in the pinned thread for weekend review.' },
    { id: 'GRP-13', name: 'BUBT Textile Sustainability & RMG Innovators', category: 'Textile Engineering', members: 310, joined: false, privacy: 'Public', desc: 'Green manufacturing, supply chain tech, and apparel merchandising careers.', postsCount: 39, announcements: 'Industrial visit to DBL Group Green Factory open for registrations.' },
    { id: 'GRP-14', name: 'BUBT Economics & Public Policy Forum', category: 'Economics', members: 285, joined: false, privacy: 'Public', desc: 'Macroeconomic trends, development research, and data analytics in Bangladesh.', postsCount: 41, announcements: 'Budget & FinTech impact roundtable discussion next week.' },
    { id: 'GRP-15', name: 'BUBT Law, Corporate Governance & Tech Policy', category: 'Law & Justice', members: 260, joined: false, privacy: 'Public', desc: 'Corporate practice, intellectual property, cyber law, and bar council preparation.', postsCount: 35, announcements: 'Moot court alumni mentoring session announced.' }
  ];

  // 15 Mentorship Requests (Demo)
  const mentorshipRequests = [
    { id: 'REQ-101', studentName: 'Arafat Hossain', studentDept: 'CSE • Intake 48', mentorId: 'ALM-1001', mentorName: 'Tanvir Ahmed Chowdhury', topic: 'Frontend System Design & React Portfolio Review', goal: 'Land a frontend internship at a top Dhaka software firm within 3 months', level: 'Intermediate', schedule: 'Saturdays 8:30 PM BST', status: 'Accepted', date: '2026-11-28' },
    { id: 'REQ-102', studentName: 'Arafat Hossain', studentDept: 'CSE • Intake 48', mentorId: 'ALM-1002', mentorName: 'Nusrat Jahan Mim', topic: 'Transitioning into Product Management & FinTech', goal: 'Understand APM interview case studies and analytics metrics', level: 'Beginner', schedule: 'Fridays 8:00 PM BST', status: 'Pending', date: '2026-11-30' },
    { id: 'REQ-103', studentName: 'Mimma Akter', studentDept: 'BBA • Intake 49', mentorId: 'ALM-1005', mentorName: 'Sadia Afrin Tisha', topic: 'Brand Strategy & Management Trainee Prep', goal: 'Prepare for telecom & FMCG MT assessment centers', level: 'Beginner', schedule: 'Sundays 7:30 PM BST', status: 'Accepted', date: '2026-11-27' },
    { id: 'REQ-104', studentName: 'Samiul Alim', studentDept: 'CSE • Intake 50', mentorId: 'ALM-1003', mentorName: 'Mahmudul Hasan Rafi', topic: 'Distributed Systems & Backend Scalability', goal: 'Master Go, Docker, and database indexing for backend roles', level: 'Intermediate', schedule: 'Saturdays 9:00 PM BST', status: 'Rescheduled', date: '2026-11-26' },
    { id: 'REQ-105', studentName: 'Nusrat Jahan Riya', studentDept: 'CSE • Intake 48', mentorId: 'ALM-1004', mentorName: 'Ariful Islam Sajib', topic: 'Bangla NLP Final Year Thesis Guidance', goal: 'Publish thesis findings at an IEEE conference', level: 'Advanced', schedule: 'Sundays 8:30 PM BST', status: 'Completed', date: '2026-11-20' },
    { id: 'REQ-106', studentName: 'Tahmid Hasan', studentDept: 'EEE • Intake 47', mentorId: 'ALM-1006', mentorName: 'Farhan Sadik Khan', topic: 'German MSc Scholarship & Embedded Systems', goal: 'Apply for Winter intake TU Munich & RWTH Aachen', level: 'Intermediate', schedule: 'Fridays 9:00 PM BST', status: 'Accepted', date: '2026-11-25' },
    { id: 'REQ-107', studentName: 'Fabiha Bushra', studentDept: 'CSE • Intake 49', mentorId: 'ALM-1008', mentorName: 'Tasnim Tabassum', topic: 'UI/UX Design Systems & Figma Case Study', goal: 'Build 2 end-to-end mobile UX case studies', level: 'Beginner', schedule: 'Tuesdays 8:30 PM BST', status: 'Pending', date: '2026-11-30' },
    { id: 'REQ-108', studentName: 'Rafiul Islam', studentDept: 'BBA • Intake 48', mentorId: 'ALM-1007', mentorName: 'Rezaul Karim Shuvo', topic: 'Campus E-Commerce Startup MVP Validation', goal: 'Validate hyperlocal student delivery unit economics', level: 'Intermediate', schedule: 'Saturdays 8:00 PM BST', status: 'Accepted', date: '2026-11-24' },
    { id: 'REQ-109', studentName: 'Sanjida Akter', studentDept: 'CSE • Intake 50', mentorId: 'ALM-1009', mentorName: 'Tahmidul Islam Nayeem', topic: 'Web Application Penetration Testing Roadmap', goal: 'Prepare for junior AppSec analyst roles', level: 'Beginner', schedule: 'Thursdays 9:00 PM BST', status: 'Completed', date: '2026-11-18' },
    { id: 'REQ-110', studentName: 'Nafis Fuad', studentDept: 'Economics • Intake 48', mentorId: 'ALM-1010', mentorName: 'Maliha Rahman', topic: 'Econometric Modeling with Python & Stata', goal: 'Complete undergraduate empirical research paper', level: 'Intermediate', schedule: 'Saturdays 7:30 PM BST', status: 'Pending', date: '2026-11-29' },
    { id: 'REQ-111', studentName: 'Tasfia Tasnim', studentDept: 'Law • Intake 49', mentorId: 'ALM-1011', mentorName: 'Jannatul Ferdous', topic: 'Corporate & FinTech Compliance Internship Prep', goal: 'Secure chamber internship in Dhaka', level: 'Beginner', schedule: 'Sundays 8:00 PM BST', status: 'Accepted', date: '2026-11-23' },
    { id: 'REQ-112', studentName: 'Mahir Faisal', studentDept: 'Textile Engineering • Intake 47', mentorId: 'ALM-1012', mentorName: 'Mehedi Hasan Nayem', topic: 'Sustainable RMG & Lean Supply Chain', goal: 'Prepare for management trainee roles in green factories', level: 'Intermediate', schedule: 'Fridays 8:30 PM BST', status: 'Completed', date: '2026-11-15' },
    { id: 'REQ-113', studentName: 'Jannatul Maowa', studentDept: 'English • Intake 50', mentorId: 'ALM-1013', mentorName: 'Samira Akter', topic: 'UX Writing & EdTech Content Portfolio', goal: 'Transition English major skills into tech UX writing', level: 'Beginner', schedule: 'Tuesdays 8:00 PM BST', status: 'Pending', date: '2026-11-30' },
    { id: 'REQ-114', studentName: 'Shadman Sakib', studentDept: 'CSE • Intake 48', mentorId: 'ALM-1014', mentorName: 'Sabbir Ahmed Tonmoy', topic: 'Docker, Kubernetes & AWS Cloud Foundations', goal: 'Deploy full-stack capstone project with CI/CD', level: 'Intermediate', schedule: 'Saturdays 9:30 PM BST', status: 'Rejected', date: '2026-11-21' },
    { id: 'REQ-115', studentName: 'Humayra Kabir', studentDept: 'BBA • Intake 49', mentorId: 'ALM-1015', mentorName: 'Fariha Sultana', topic: 'Corporate Finance & Valuation Modeling', goal: 'Master DCF valuation for investment banking interviews', level: 'Intermediate', schedule: 'Sundays 9:00 PM BST', status: 'Cancelled', date: '2026-11-19' }
  ];

  // 15 Scheduled Mentorship Sessions
  const mentorshipSessions = [
    { id: 'SES-201', mentorId: 'ALM-1001', mentorName: 'Tanvir Ahmed Chowdhury', menteeName: 'Arafat Hossain', topic: 'React Architecture & Design System Code Review', date: '2026-12-02', slot: '08:30 PM BST', status: 'Confirmed', meetingLink: 'https://meet.bubt-network.demo/room-react-201', notes: 'Review component composition, custom hooks, and responsive Tailwind layout.' },
    { id: 'SES-202', mentorId: 'ALM-1002', mentorName: 'Nusrat Jahan Mim', menteeName: 'Arafat Hossain', topic: 'FinTech Product Thinking & APM Case Study', date: '2026-12-05', slot: '08:00 PM BST', status: 'Confirmed', meetingLink: 'https://meet.bubt-network.demo/room-pm-202', notes: 'Walkthrough of merchant onboarding funnel metrics.' },
    { id: 'SES-203', mentorId: 'ALM-1004', mentorName: 'Ariful Islam Sajib', menteeName: 'Arafat Hossain', topic: 'AI Integration in Modern Web Apps', date: '2026-11-24', slot: '09:00 PM BST', status: 'Completed', meetingLink: 'https://meet.bubt-network.demo/room-ai-203', notes: 'Completed prompt engineering & RAG architecture overview.' },
    { id: 'SES-204', mentorId: 'ALM-1008', mentorName: 'Tasnim Tabassum', menteeName: 'Arafat Hossain', topic: 'UI/UX Portfolio Critique & Visual Hierarchy', date: '2026-11-18', slot: '08:00 PM BST', status: 'Completed', meetingLink: 'https://meet.bubt-network.demo/room-ux-204', notes: 'Improved contrast ratios and card spacing across portfolio.' },
    { id: 'SES-205', mentorId: 'ALM-1003', mentorName: 'Mahmudul Hasan Rafi', menteeName: 'Samiul Alim', topic: 'High-Concurrency API Design in Go', date: '2026-12-06', slot: '09:00 PM BST', status: 'Confirmed', meetingLink: 'https://meet.bubt-network.demo/room-go-205', notes: 'Worker pools, Redis caching, and rate limiting.' },
    { id: 'SES-206', mentorId: 'ALM-1005', mentorName: 'Sadia Afrin Tisha', menteeName: 'Mimma Akter', topic: 'FMCG & Telecom Brand Case Prep', date: '2026-12-07', slot: '07:30 PM BST', status: 'Confirmed', meetingLink: 'https://meet.bubt-network.demo/room-mkt-206', notes: 'Mock presentation on youth digital adoption.' },
    { id: 'SES-207', mentorId: 'ALM-1006', mentorName: 'Farhan Sadik Khan', menteeName: 'Tahmid Hasan', topic: 'DAAD Scholarship & German University Shortlist', date: '2026-12-08', slot: '09:00 PM BST', status: 'Confirmed', meetingLink: 'https://meet.bubt-network.demo/room-ger-207', notes: 'Check ECTS credit mapping and motivation letter draft.' },
    { id: 'SES-208', mentorId: 'ALM-1007', mentorName: 'Rezaul Karim Shuvo', menteeName: 'Rafiul Islam', topic: 'Seed Pitch Deck & Unit Economics Clinic', date: '2026-12-09', slot: '08:00 PM BST', status: 'Rescheduled', meetingLink: 'https://meet.bubt-network.demo/room-biz-208', notes: 'Refine customer acquisition cost assumptions.' },
    { id: 'SES-209', mentorId: 'ALM-1009', mentorName: 'Tahmidul Islam Nayeem', menteeName: 'Sanjida Akter', topic: 'OWASP Top 10 Hands-on Lab Review', date: '2026-11-22', slot: '09:00 PM BST', status: 'Completed', meetingLink: 'https://meet.bubt-network.demo/room-sec-209', notes: 'Reviewed XSS, CSRF, and JWT hardening.' },
    { id: 'SES-210', mentorId: 'ALM-1010', mentorName: 'Maliha Rahman', menteeName: 'Nafis Fuad', topic: 'Regression Diagnostics in Stata', date: '2026-12-10', slot: '07:30 PM BST', status: 'Confirmed', meetingLink: 'https://meet.bubt-network.demo/room-eco-210', notes: 'Panel data fixed-effects model verification.' },
    { id: 'SES-211', mentorId: 'ALM-1011', mentorName: 'Jannatul Ferdous', menteeName: 'Tasfia Tasnim', topic: 'Startup Term Sheet & IP Clauses', date: '2026-12-11', slot: '08:00 PM BST', status: 'Confirmed', meetingLink: 'https://meet.bubt-network.demo/room-law-211', notes: 'Drafting NDA and SaaS terms of service.' },
    { id: 'SES-212', mentorId: 'ALM-1012', mentorName: 'Mehedi Hasan Nayem', menteeName: 'Mahir Faisal', topic: 'LEED Certified Textile Factory Operations', date: '2026-11-16', slot: '08:30 PM BST', status: 'Completed', meetingLink: 'https://meet.bubt-network.demo/room-tex-212', notes: 'Water recycling KPIs and lean floor management.' },
    { id: 'SES-213', mentorId: 'ALM-1013', mentorName: 'Samira Akter', menteeName: 'Jannatul Maowa', topic: 'Microcopy & Onboarding Flow Rewrite', date: '2026-12-12', slot: '08:00 PM BST', status: 'Confirmed', meetingLink: 'https://meet.bubt-network.demo/room-uxw-213', notes: 'Audit mobile app error states and empty states.' },
    { id: 'SES-214', mentorId: 'ALM-1014', mentorName: 'Sabbir Ahmed Tonmoy', menteeName: 'Shadman Sakib', topic: 'GitHub Actions CI/CD & Docker Compose', date: '2026-12-13', slot: '09:30 PM BST', status: 'Confirmed', meetingLink: 'https://meet.bubt-network.demo/room-ops-214', notes: 'Automate build, test, and container deployment.' },
    { id: 'SES-215', mentorId: 'ALM-1015', mentorName: 'Fariha Sultana', menteeName: 'Humayra Kabir', topic: 'Financial Statement Analysis Workshop', date: '2026-11-19', slot: '09:00 PM BST', status: 'Completed', meetingLink: 'https://meet.bubt-network.demo/room-fin-215', notes: 'Ratio analysis of DSE listed banks.' }
  ];

  // Learning Roadmaps (Pre-seeded Frontend Developer Roadmap + Full-Stack & Data)
  const roadmaps = [
    {
      id: 'RM-1',
      title: 'Frontend Developer Career Roadmap',
      mentorName: 'Tanvir Ahmed Chowdhury',
      targetRole: 'Junior / Mid Frontend Engineer',
      mentorComment: 'Strong momentum Arafat! Focus on TypeScript generics and automated component testing this week before we do your mock technical interview.',
      milestones: [
        {
          id: 'MS-1',
          title: 'Milestone 1: Modern HTML5, Semantic CSS & Responsive Layouts',
          completed: true,
          tasks: [
            { id: 'T-1', title: 'Build accessible semantic page structure with ARIA landmarks', done: true },
            { id: 'T-2', title: 'Master CSS Grid, Flexbox & Tailwind responsive breakpoints', done: true }
          ]
        },
        {
          id: 'MS-2',
          title: 'Milestone 2: JavaScript ES6+, Async Patterns & TypeScript',
          completed: true,
          tasks: [
            { id: 'T-3', title: 'Implement Promises, async/await & Fetch API error handling', done: true },
            { id: 'T-4', title: 'Type React props, state & API responses with TypeScript', done: true }
          ]
        },
        {
          id: 'MS-3',
          title: 'Milestone 3: React Architecture, State Management & Performance',
          completed: false,
          tasks: [
            { id: 'T-5', title: 'Build custom reusable hooks & optimize re-renders with useMemo', done: true },
            { id: 'T-6', title: 'Integrate interactive charts & localStorage state persistence', done: false }
          ]
        },
        {
          id: 'MS-4',
          title: 'Milestone 4: Production Capstone, Git Workflow & Mock Interviews',
          completed: false,
          tasks: [
            { id: 'T-7', title: 'Deploy BUBT Campus Transit Capstone with CI/CD preview', done: false },
            { id: 'T-8', title: 'Complete 2 mock frontend interviews with Mentor Tanvir', done: false }
          ]
        }
      ]
    },
    {
      id: 'RM-2',
      title: 'FinTech Product Management & Analytics Track',
      mentorName: 'Nusrat Jahan Mim',
      targetRole: 'Associate Product Manager (APM)',
      mentorComment: 'Great user interview synthesis! Next step is writing a crisp PRD with measurable activation KPIs.',
      milestones: [
        {
          id: 'MS-21',
          title: 'Milestone 1: User Discovery & Problem Framing',
          completed: true,
          tasks: [
            { id: 'T-21', title: 'Conduct 5 structured user interviews with BUBT students', done: true },
            { id: 'T-22', title: 'Create customer journey map & pain-point matrix', done: true }
          ]
        },
        {
          id: 'MS-22',
          title: 'Milestone 2: PRD Writing, Wireframing & North Star Metrics',
          completed: false,
          tasks: [
            { id: 'T-23', title: 'Draft full Product Requirements Document (PRD)', done: true },
            { id: 'T-24', title: 'Define SQL cohort retention & funnel conversion queries', done: false }
          ]
        }
      ]
    }
  ];

  // Assigned Mentorship Tasks & Learning Goals
  const menteeTasks = [
    { id: 'MT-1', title: 'Refactor React dashboard state into modular hooks', due: '2026-12-03', mentor: 'Tanvir Ahmed Chowdhury', done: true },
    { id: 'MT-2', title: 'Prepare 2-page FinTech Product Case Study deck', due: '2026-12-05', mentor: 'Nusrat Jahan Mim', done: false },
    { id: 'MT-3', title: 'Upload updated GitHub README with live architecture diagram', due: '2026-12-07', mentor: 'Tanvir Ahmed Chowdhury', done: false },
    { id: 'MT-4', title: 'Solve 5 medium tree/graph problems before mock interview', due: '2026-12-09', mentor: 'Mahmudul Hasan Rafi', done: true }
  ];

  const learningGoals = [
    { id: 'LG-1', title: 'Master React 19, TypeScript & Design Systems', progress: 82, targetDate: 'Dec 2026' },
    { id: 'LG-2', title: 'Complete 10 Alumni Mock Interviews & Portfolio Reviews', progress: 60, targetDate: 'Jan 2027' },
    { id: 'LG-3', title: 'Publish Undergraduate NLP Research Paper', progress: 45, targetDate: 'Feb 2027' }
  ];

  // Mentor Ratings & Reviews
  const mentorReviews = [
    { id: 'REV-1', mentorId: 'ALM-1001', mentorName: 'Tanvir Ahmed Chowdhury', reviewer: 'Arafat Hossain (CSE Intake 48)', overall: 5, communication: 5, knowledge: 5, helpfulness: 5, comment: 'Tanvir vai reviewed my React codebase line by line and gave actionable architecture feedback that helped me clear two technical rounds!', date: '2026-11-25' },
    { id: 'REV-2', mentorId: 'ALM-1002', mentorName: 'Nusrat Jahan Mim', reviewer: 'Mimma Akter (BBA Intake 49)', overall: 5, communication: 5, knowledge: 5, helpfulness: 5, comment: 'Incredibly clear guidance on how non-CS students can break into Associate Product Manager roles in FinTech.', date: '2026-11-22' },
    { id: 'REV-3', mentorId: 'ALM-1004', mentorName: 'Ariful Islam Sajib', reviewer: 'Nusrat Jahan Riya (CSE Intake 48)', overall: 5, communication: 5, knowledge: 5, helpfulness: 5, comment: 'Sajib vai helped our thesis team refine our Bangla transformer fine-tuning pipeline in just 45 minutes.', date: '2026-11-20' },
    { id: 'REV-4', mentorId: 'ALM-1006', mentorName: 'Farhan Sadik Khan', reviewer: 'Tahmid Hasan (EEE Intake 47)', overall: 5, communication: 5, knowledge: 5, helpfulness: 4, comment: 'Detailed breakdown of German university ECTS requirements and SOP structure.', date: '2026-11-18' }
  ];

  // 20 Fictional Jobs & Internships
  const jobSeeds = [
    { title: 'Frontend Developer (React & TypeScript)', company: 'Brain Station 23', loc: 'Dhaka (Hybrid)', type: 'Full-time', cat: 'Engineering', salary: 'BDT 65,000 - 95,000', ref: 'Tanvir Ahmed Chowdhury', skills: ['React', 'TypeScript', 'Tailwind CSS'] },
    { title: 'Software Engineer Intern (Frontend & UI)', company: 'Pathao', loc: 'Gulshan, Dhaka', type: 'Internship', cat: 'Internship', salary: 'BDT 22,000 / mo', ref: 'Tasnim Tabassum', skills: ['React', 'JavaScript', 'Git'] },
    { title: 'Associate Product Manager (FinTech)', company: 'bKash Limited', loc: 'Dhaka (On-site)', type: 'Full-time', cat: 'Product', salary: 'BDT 80,000 - 115,000', ref: 'Nusrat Jahan Mim', skills: ['Product Strategy', 'SQL', 'Analytics'] },
    { title: 'Junior Backend Developer (Go / Node.js)', company: 'Selise Digital', loc: 'Dhanmondi, Dhaka', type: 'Full-time', cat: 'Engineering', salary: 'BDT 55,000 - 80,000', ref: 'Mahmudul Hasan Rafi', skills: ['Node.js', 'Go', 'PostgreSQL'] },
    { title: 'AI / NLP Research Intern', company: 'Mirpur FinLabs', loc: 'Mirpur-10, Dhaka', type: 'Internship', cat: 'AI & Data', salary: 'BDT 25,000 / mo', ref: 'Ariful Islam Sajib', skills: ['Python', 'PyTorch', 'NLP'] },
    { title: 'Brand & Digital Growth Trainee', company: 'Grameenphone', loc: 'Bashundhara, Dhaka', type: 'Internship', cat: 'Business', salary: 'BDT 24,000 / mo', ref: 'Sadia Afrin Tisha', skills: ['Digital Marketing', 'Analytics'] },
    { title: 'Supply Chain & Operations Executive', company: 'DhakaCart Logistics', loc: 'Mirpur, Dhaka', type: 'Full-time', cat: 'Business', salary: 'BDT 40,000 - 55,000', ref: 'Rezaul Karim Shuvo', skills: ['Operations', 'Excel', 'ERP'] },
    { title: 'Junior UI/UX Product Designer', company: 'Cefalo Bangladesh', loc: 'Dhanmondi, Dhaka', type: 'Full-time', cat: 'Design', salary: 'BDT 50,000 - 70,000', ref: 'Tasnim Tabassum', skills: ['Figma', 'Design Systems', 'Prototyping'] },
    { title: 'Application Security Analyst', company: 'TigerIT Bangladesh', loc: 'Banani, Dhaka', type: 'Full-time', cat: 'Security', salary: 'BDT 70,000 - 100,000', ref: 'Tahmidul Islam Nayeem', skills: ['AppSec', 'OWASP', 'Linux'] },
    { title: 'Cloud & DevOps Engineer', company: 'Optimizely', loc: 'Dhaka (Remote-First)', type: 'Full-time', cat: 'Engineering', salary: 'BDT 95,000 - 140,000', ref: 'Sabbir Ahmed Tonmoy', skills: ['AWS', 'Kubernetes', 'Terraform'] },
    { title: 'Quantitative Economics Research Assistant', company: 'Policy Research Institute', loc: 'Banani, Dhaka', type: 'Contract', cat: 'Research', salary: 'BDT 45,000 / mo', ref: 'Maliha Rahman', skills: ['Stata', 'Python', 'Econometrics'] },
    { title: 'Corporate & Tech Law Intern', company: 'Apex Law Chambers', loc: 'Motijheel, Dhaka', type: 'Internship', cat: 'Legal', salary: 'BDT 18,000 / mo', ref: 'Jannatul Ferdous', skills: ['Corporate Law', 'Legal Research'] },
    { title: 'Sustainability & Green RMG Trainee', company: 'DBL Group', loc: 'Gazipur', type: 'Full-time', cat: 'Engineering', salary: 'BDT 38,000 - 48,000', ref: 'Mehedi Hasan Nayem', skills: ['Lean', 'Textile QA'] },
    { title: 'UX & EdTech Content Writer', company: '10 Minute School', loc: 'DOHS Mohakhali', type: 'Full-time', cat: 'Design', salary: 'BDT 38,000 - 50,000', ref: 'Samira Akter', skills: ['UX Writing', 'EdTech', 'SEO'] },
    { title: 'Management Trainee Officer (Finance)', company: 'BRAC Bank PLC', loc: 'Gulshan, Dhaka', type: 'Full-time', cat: 'Business', salary: 'BDT 60,000 - 75,000', ref: 'Fariha Sultana', skills: ['Corporate Finance', 'Financial Modeling'] },
    { title: 'QA Automation Engineer (Cypress)', company: 'Enosis Solutions', loc: 'Gulshan, Dhaka', type: 'Full-time', cat: 'Engineering', salary: 'BDT 55,000 - 80,000', ref: 'Rakibul Hasan', skills: ['Cypress', 'JavaScript', 'API Testing'] },
    { title: 'Embedded Firmware Developer', company: 'NexGen IoT BD', loc: 'Uttara, Dhaka', type: 'Full-time', cat: 'Engineering', salary: 'BDT 60,000 - 85,000', ref: 'Farhan Sadik Khan', skills: ['C/C++', 'RTOS', 'MQTT'] },
    { title: 'Data Engineer (Spark & BigQuery)', company: 'Chaldal', loc: 'Dhaka', type: 'Full-time', cat: 'AI & Data', salary: 'BDT 75,000 - 110,000', ref: 'Ariful Islam Sajib', skills: ['Python', 'SQL', 'Data Pipelines'] },
    { title: 'Junior Full-Stack MERN Developer', company: 'Therap BD', loc: 'Banani, Dhaka', type: 'Full-time', cat: 'Engineering', salary: 'BDT 60,000 - 85,000', ref: 'Tanvir Ahmed Chowdhury', skills: ['React', 'Node.js', 'MongoDB'] },
    { title: 'Startup Growth & Partnerships Intern', company: 'DhakaCart Logistics', loc: 'Mirpur, Dhaka', type: 'Internship', cat: 'Business', salary: 'BDT 20,000 / mo', ref: 'Rezaul Karim Shuvo', skills: ['Growth', 'Partnerships', 'Excel'] }
  ];

  const jobs = jobSeeds.map((j, idx) => ({
    id: `JOB-${301 + idx}`,
    ...j,
    postedAgo: `${(idx % 5) + 1}d ago`,
    deadline: `2026-12-${String(12 + (idx % 16)).padStart(2, '0')}`,
    desc: `Alumni-referred opportunity at ${j.company} shared by ${j.ref}. Ideal for motivated BUBT students & alumni ready to ship high-impact products.`
  }));

  // Professional Collaboration Board Posts
  const collaborations = [
    {
      id: 'COL-1',
      title: 'Looking for Co-Founder & Backend Engineer for Campus Transit SaaS',
      category: 'Startup Co-founder',
      author: 'Arafat Hossain (CSE Intake 48)',
      skillsNeeded: ['Node.js', 'PostgreSQL', 'Google Maps API'],
      commitment: '12 hrs/week • Equity + Hackathon Prize',
      desc: 'Building a real-time BUBT shuttle & Mirpur commuter route optimizer. Frontend MVP is 80% complete; looking for a backend partner.',
      applicants: [
        { id: 'CA-1', name: 'Samiul Alim (CSE Intake 50)', note: 'Built Express + PostGIS APIs for two previous projects!', status: 'Pending' },
        { id: 'CA-2', name: 'Shadman Sakib (CSE Intake 48)', note: 'Experienced with Docker, Redis & Node microservices.', status: 'Accepted' }
      ]
    },
    {
      id: 'COL-2',
      title: 'IEEE Conference Research Partner: Bangla Legal Document Summarization',
      category: 'Research Partner',
      author: 'Nusrat Jahan Riya (CSE Intake 48)',
      skillsNeeded: ['Python', 'HuggingFace Transformers', 'LaTeX'],
      commitment: '8 hrs/week • Co-authorship',
      desc: 'Mentored by BUBT Alumni Scientist Ariful Islam Sajib. Need 1 teammate skilled in dataset curation and BLEU/ROUGE evaluation.',
      applicants: [
        { id: 'CA-3', name: 'Rafiul Islam (CSE Intake 49)', note: 'Worked on BanglaBERT sentiment analysis last semester.', status: 'Pending' }
      ]
    },
    {
      id: 'COL-3',
      title: 'National FinTech Hackathon 2026 — Need UI/UX Designer & Pitch Lead',
      category: 'Hackathon Team',
      author: 'Tahmid Hasan (EEE Intake 47)',
      skillsNeeded: ['Figma', 'Interactive Prototyping', 'Business Pitch'],
      commitment: '2 Weeks Sprint',
      desc: 'We have two hardware/backend engineers building an offline NFC micro-merchant payment device. Seeking a sharp Figma designer & BBA presenter.',
      applicants: []
    },
    {
      id: 'COL-4',
      title: 'Open-Source BUBT Course & Syllabus Explorer Web App',
      category: 'Project Teammates',
      author: 'Fabiha Bushra (CSE Intake 49)',
      skillsNeeded: ['React', 'Tailwind CSS', 'JSON Data Modeling'],
      commitment: '5 hrs/week • Open Source',
      desc: 'Creating a clean interactive prerequisite graph and GPA planner for BUBT freshmen across all departments.',
      applicants: []
    }
  ];

  // 20 Seeded Activity Feed Posts
  const feedTemplates = [
    { authorIdx: 0, cat: 'Career', title: '5 Frontend Internship Referrals Open at Brain Station 23!', content: 'Our web platform pod is welcoming final-year BUBT CSE students for a 3-month paid React & TypeScript internship with full-time conversion. Drop your GitHub portfolio link below!', tags: ['#BUBTNetwork', '#ReactJS', '#Internship', '#Hiring'], likes: 94 },
    { authorIdx: 1, cat: 'Technology', title: 'How FinTech Product Teams Measure Real User Impact', content: 'At bKash, shipping a feature is only day one. True product craft lies in studying merchant retention, reducing tap friction, and listening to field feedback across Bangladesh.', tags: ['#FinTech', '#ProductManagement', '#bKash', '#BUBTAlumni'], likes: 128 },
    { authorIdx: 2, cat: 'Career', title: 'System Design Tips for International Software Interviews', content: 'Preparing for backend engineering interviews in Singapore, Europe, or remote global teams? Master database indexing, idempotency keys, distributed caching, and clear trade-off communication.', tags: ['#SystemDesign', '#Backend', '#Grab', '#BUBTCSE'], likes: 115 },
    { authorIdx: 3, cat: 'Research', title: 'Open-Source Bangla NLP Resources for BUBT Thesis Students', content: 'Excited to see so many BUBT seniors working on low-resource Bengali NLP! I compiled a starter list of pretrained encoders and evaluation benchmarks—DM me if your thesis group needs guidance.', tags: ['#AI', '#BanglaNLP', '#Research', '#ShopifyAI'], likes: 88 },
    { authorIdx: 6, cat: 'Startup', title: 'From Mirpur Campus Canteen Sketches to 1.2M Deliveries', content: 'Seven years ago we started DhakaCart with two motorbikes and a spreadsheet. Today 18 BUBT alumni lead engineering, supply chain, and finance on our team. Keep building!', tags: ['#StartupBD', '#BUBTFounders', '#Entrepreneurship'], likes: 176 },
    { authorIdx: 4, cat: 'Achievement', title: 'Grameenphone Youth Digital Literacy Campaign Reaches 1.8M Students', content: 'Grateful to work alongside talented BUBT BBA & CSE graduates who helped scale our youth digital skills initiative nationwide.', tags: ['#Leadership', '#BBA', '#DigitalBangladesh'], likes: 102 },
    { authorIdx: 5, cat: 'Academic', title: 'Checklist for Tuition-Free Masters & Scholarships in Germany', content: 'Planning for Winter 2027 in Germany? Start your APS certificate, IELTS/TOEFL, and professor outreach at least 9 months ahead. Happy to review 3 SOPs this weekend!', tags: ['#StudyInGermany', '#BUBTEEE', '#HigherStudies'], likes: 141 },
    { authorIdx: 7, cat: 'Project', title: 'Designing Accessible Mobile Interfaces for Millions of Riders', content: 'High-contrast typography, generous touch targets, and clear Bengali/English microcopy make every journey smoother. Sharing our Figma component tokens in the UI/UX group!', tags: ['#UIUX', '#DesignSystems', '#Pathao'], likes: 79 },
    { authorIdx: 8, cat: 'Technology', title: 'Top 5 Web Security Mistakes We Spot in Student Projects', content: '1. Hardcoded API secrets in frontend repos. 2. Missing rate limits on auth endpoints. 3. Unsanitized HTML rendering. Let us fix these before your next hackathon demo!', tags: ['#CyberSecurity', '#AppSec', '#CleanCode'], likes: 91 },
    { authorIdx: 11, cat: 'Achievement', title: 'Zero-Discharge Water Recycling Milestone at DBL Green Textile Unit', content: 'Proud of our BUBT Textile Engineering alumni team for cutting industrial water consumption by 42% this quarter.', tags: ['#GreenTextile', '#Sustainability', '#BUBTTextile'], likes: 83 }
  ];

  const posts = feedTemplates.map((ft, idx) => {
    const author = alumni[ft.authorIdx];
    return {
      id: `POST-${401 + idx}`,
      authorId: author.id,
      authorName: author.name,
      authorRole: `${author.profession} @ ${author.company} • ${author.department} Intake ${author.intake}`,
      authorAvatar: author.avatar,
      verified: author.verified,
      category: ft.cat,
      title: ft.title,
      content: ft.content,
      hashtags: ft.tags,
      timeAgo: `${idx + 1}h ago`,
      likes: ft.likes,
      likedByMe: idx === 1,
      bookmarked: idx === 0 || idx === 6,
      comments:
        idx < 3
          ? [
              { id: `CM-${idx}-1`, author: 'Arafat Hossain (CSE Intake 48)', text: 'Thank you for sharing this with the BUBT community! Super helpful.', time: '35m ago' },
              { id: `CM-${idx}-2`, author: 'Mimma Akter (BBA Intake 49)', text: 'Bookmarking this right away!', time: '18m ago' }
            ]
          : []
    };
  });

  // 10 Networking & Alumni Events
  const events = [
    { id: 'EVT-1', title: 'BUBT Grand Alumni Reunion & Innovation Gala 2026', category: 'Alumni Reunion', date: '2026-12-18', time: '04:00 PM - 10:00 PM', venue: 'BUBT Permanent Campus Auditorium, Rupnagar, Mirpur-2', seats: 500, registeredCount: 418, isRegistered: true, checkedIn: false, badge: 'In 18 Days', gradient: GRADIENT_THEMES[0], desc: 'Annual flagship gathering uniting 500+ BUBT alumni, faculty mentors, and student innovators for networking, awards & gala dinner.' },
    { id: 'EVT-2', title: 'Tech Career Bootcamp & On-Spot CV Clinic', category: 'Career Workshop', date: '2026-12-08', time: '10:30 AM - 02:30 PM', venue: 'Hall Room 2, Building 2, BUBT Campus', seats: 180, registeredCount: 156, isRegistered: true, checkedIn: false, badge: 'In 8 Days', gradient: GRADIENT_THEMES[2], desc: '1-on-1 resume clinics and mock technical/HR interviews with alumni engineers & PMs from Brain Station 23, bKash, and Pathao.' },
    { id: 'EVT-3', title: 'CSE Intake 30–40 Decade Batch Networking Night', category: 'Batch Meetup', date: '2026-12-24', time: '06:00 PM - 09:30 PM', venue: 'Lakeshore Banquet, Gulshan-2, Dhaka', seats: 120, registeredCount: 99, isRegistered: false, checkedIn: false, badge: 'In 24 Days', gradient: GRADIENT_THEMES[1], desc: 'Reconnect with fellow CSE batchmates and launch the 2027 Student Hackathon Endowment.' },
    { id: 'EVT-4', title: 'Global Higher Studies & Scholarship Roadmap Webinar', category: 'Higher Studies', date: '2026-12-12', time: '08:30 PM - 10:00 PM BST', venue: 'Live Interactive Stream (BUBT Network Stage)', seats: 400, registeredCount: 312, isRegistered: false, checkedIn: false, badge: 'In 12 Days', gradient: GRADIENT_THEMES[4], desc: 'Alumni studying & working in Germany, Canada, Singapore & UK break down funded MSc/PhD admissions.' },
    { id: 'EVT-5', title: 'BUBT Startup Founders & Angel Pitch Showcase', category: 'Startup & Tech', date: '2027-01-09', time: '11:00 AM - 04:00 PM', venue: 'BUBT International Conference Hall', seats: 240, registeredCount: 184, isRegistered: false, checkedIn: false, badge: 'Upcoming', gradient: GRADIENT_THEMES[3], desc: 'Student and alumni startups pitch live to Bangladeshi venture builders and corporate leaders.' },
    { id: 'EVT-6', title: 'AI, LLMs & Applied Data Science Symposium', category: 'Tech Seminar', date: '2027-01-15', time: '02:00 PM - 05:30 PM', venue: 'BUBT Seminar Hall 1', seats: 200, registeredCount: 165, isRegistered: false, checkedIn: false, badge: 'Upcoming', gradient: GRADIENT_THEMES[5], desc: 'Hands-on workshops on RAG architectures, Bengali NLP, and production ML deployment.' },
    { id: 'EVT-7', title: 'Women in Tech & Corporate Leadership Circle', category: 'Networking Mixer', date: '2027-01-22', time: '03:00 PM - 06:00 PM', venue: 'BUBT Campus Garden Plaza', seats: 150, registeredCount: 121, isRegistered: false, checkedIn: false, badge: 'Upcoming', gradient: GRADIENT_THEMES[1], desc: 'Mentorship speed-networking led by female BUBT alumni leaders across FinTech, Telecom & Law.' },
    { id: 'EVT-8', title: 'BBA & Economics FinTech Case Competition', category: 'Career Workshop', date: '2027-02-02', time: '10:00 AM - 04:00 PM', venue: 'Building 3 Auditorium, BUBT', seats: 220, registeredCount: 140, isRegistered: false, checkedIn: false, badge: 'Upcoming', gradient: GRADIENT_THEMES[0], desc: 'Solve real digital banking growth challenges judged by bKash & BRAC Bank alumni.' },
    { id: 'EVT-9', title: 'EEE & Textile Sustainable Innovation Expo', category: 'Tech Seminar', date: '2027-02-10', time: '10:30 AM - 03:30 PM', venue: 'BUBT Engineering Lab Plaza', seats: 180, registeredCount: 114, isRegistered: false, checkedIn: false, badge: 'Upcoming', gradient: GRADIENT_THEMES[2], desc: 'Hardware IoT & eco-textile prototypes evaluated by Siemens & DBL Group alumni engineers.' },
    { id: 'EVT-10', title: 'Corporate Law, IP & Startup Governance Forum', category: 'Networking Mixer', date: '2027-02-18', time: '02:30 PM - 05:30 PM', venue: 'BUBT Moot Court Auditorium', seats: 130, registeredCount: 89, isRegistered: false, checkedIn: false, badge: 'Upcoming', gradient: GRADIENT_THEMES[4], desc: 'Interactive legal clinic for student entrepreneurs and LLB graduates.' }
  ];

  // 20 Notifications
  const notifications = [
    { id: 'N-1', type: 'connection', title: 'New Connection Request', desc: 'Tasnim Tabassum (Senior Product Designer @ Pathao) wants to connect.', time: '8m ago', read: false },
    { id: 'N-2', type: 'mentorship', title: 'Mentorship Request Accepted!', desc: 'Tanvir Ahmed Chowdhury accepted your mentorship request for Frontend System Design.', time: '25m ago', read: false },
    { id: 'N-3', type: 'job', title: 'New Alumni Job Referral Match', desc: 'Brain Station 23 posted "Frontend Developer (React & TypeScript)".', time: '1h ago', read: false },
    { id: 'N-4', type: 'message', title: 'New Message from Tanvir Ahmed', desc: '"Share your GitHub PR link before our Saturday 8:30 PM session!"', time: '2h ago', read: false },
    { id: 'N-5', type: 'event', title: 'Digital QR Pass Ready', desc: 'Your pass for Tech Career Bootcamp & On-Spot CV Clinic is ready.', time: '4h ago', read: false },
    { id: 'N-6', type: 'group', title: 'BUBT CSE Developers Guild', desc: 'Weekly Sunday 9 PM Code Review & Portfolio Clinic announced.', time: '6h ago', read: true },
    { id: 'N-7', type: 'mentorship', title: 'New Roadmap Task Assigned', desc: 'Tanvir Ahmed Chowdhury commented on your Frontend Developer Career Roadmap.', time: '1d ago', read: true },
    { id: 'N-8', type: 'job', title: 'Application Shortlisted!', desc: 'Pathao moved your Software Engineer Intern application to Interview Stage.', time: '1d ago', read: true },
    { id: 'N-9', type: 'connection', title: 'Connection Accepted', desc: 'Nusrat Jahan Mim accepted your connection invitation.', time: '2d ago', read: true },
    { id: 'N-10', type: 'system', title: 'Verified Student Badge Active', desc: 'Your BUBT Network Demo Student badge is verified across all modules.', time: '3d ago', read: true }
  ];

  // Chat Threads (1-on-1 & Group Chats)
  const chats = {
    'ALM-1001': [
      { id: 'm1', sender: 'them', senderName: 'Tanvir Ahmed Chowdhury', text: 'Assalamu Alaikum Arafat! Reviewed your React component architecture—really clean separation of state and UI.', time: '10:12 AM', reaction: '🚀' },
      { id: 'm2', sender: 'me', senderName: 'You', text: 'Walaikum Assalam Tanvir vai! Thank you so much. I just pushed the responsive dashboard & localStorage sync updates.', time: '10:15 AM', reaction: '' },
      { id: 'm3', sender: 'them', senderName: 'Tanvir Ahmed Chowdhury', text: 'Awesome! Share your GitHub PR link before our Saturday 8:30 PM session and we will do a mock technical interview.', time: '10:18 AM', reaction: '❤️' }
    ],
    'ALM-1002': [
      { id: 'm4', sender: 'them', senderName: 'Nusrat Jahan Mim', text: 'Hi Arafat! Looking forward to discussing FinTech product metrics with you on Friday at 8 PM.', time: 'Yesterday', reaction: '👍' }
    ],
    'GRP-CHAT-1': [
      { id: 'gm1', sender: 'them', senderName: 'Tanvir Ahmed Chowdhury', text: 'Welcome everyone to the BUBT CSE Developers & Software Guild chat! Drop what you are building this week.', time: '09:30 AM', reaction: '🔥' },
      { id: 'gm2', sender: 'them', senderName: 'Samiul Alim (Intake 50)', text: 'Working on a Node.js + Redis rate limiter for our distributed systems study group!', time: '09:42 AM', reaction: '' },
      { id: 'gm3', sender: 'me', senderName: 'You', text: 'Building the BUBT Network interactive hub with React, Tailwind & Recharts!', time: '09:45 AM', reaction: '🎉' }
    ]
  };

  // Pending Mentor Applications for Admin Moderation
  const mentorApplications = [
    { id: 'MAPP-1', name: 'Kazi Tanvirul Islam', dept: 'CSE • Intake 39', company: 'Cefalo Bangladesh', role: 'Senior Full-Stack Engineer', expertise: 'React, Node.js, AWS', status: 'Pending', appliedAt: '2026-11-30' },
    { id: 'MAPP-2', name: 'Rukaiya Binte Karim', dept: 'Economics • Intake 38', company: 'Standard Chartered BD', role: 'Corporate Banking Associate', expertise: 'Financial Analysis, Career Prep', status: 'Pending', appliedAt: '2026-11-29' },
    { id: 'MAPP-3', name: 'Shakhawat Hossain', dept: 'Textile Engineering • Intake 32', company: 'Viyellatex Group', role: 'Production & Sustainability Lead', expertise: 'Lean Manufacturing, RMG', status: 'Approved', appliedAt: '2026-11-27' }
  ];

  // Reported Content Queue for Admin Moderation
  const reports = [
    { id: 'REP-1', type: 'Post', summary: 'Unsolicited external crypto promotion link posted in Career feed', reportedBy: 'Nusrat Jahan Mim', status: 'Open', date: '2026-11-30' },
    { id: 'REP-2', type: 'Review', summary: 'Duplicate placeholder review flagged for verification check', reportedBy: 'System Demo Check', status: 'Open', date: '2026-11-29' }
  ];

  // Admin Activity Logs
  const activityLogs = [
    { id: 'LOG-1', action: 'Verified Alumni Mentor badge granted to Tasnim Tabassum (Pathao)', actor: 'Demo Admin', time: '2 hours ago' },
    { id: 'LOG-2', action: 'Featured Event "BUBT Grand Alumni Reunion 2026" pinned to Hub', actor: 'Demo Admin', time: '5 hours ago' },
    { id: 'LOG-3', action: 'Community Group "BUBT AI, Machine Learning & Data Lab" verified', actor: 'Demo Admin', time: '1 day ago' }
  ];

  return {
    alumni,
    students,
    groups,
    mentorshipRequests,
    mentorshipSessions,
    roadmaps,
    menteeTasks,
    learningGoals,
    mentorReviews,
    jobs,
    collaborations,
    posts,
    events,
    notifications,
    chats,
    mentorApplications,
    reports,
    activityLogs,
    connectedIds: ['ALM-1001', 'ALM-1002', 'ALM-1003', 'ALM-1004', 'ALM-1008', 'STU-2002', 'STU-2003'],
    incomingRequestIds: ['ALM-1008', 'STU-2005', 'STU-2007'],
    sentRequestIds: ['ALM-1005', 'ALM-1006'],
    followerIds: ['ALM-1001', 'ALM-1002', 'ALM-1004', 'STU-2002', 'STU-2003', 'STU-2006'],
    followingIds: ['ALM-1001', 'ALM-1002', 'ALM-1003', 'ALM-1004', 'ALM-1006'],
    favoriteIds: ['ALM-1001', 'ALM-1002', 'ALM-1004', 'ALM-1008'],
    savedJobIds: ['JOB-301', 'JOB-302', 'JOB-303'],
    jobApplications: [
      { id: 'JAPP-1', jobId: 'JOB-302', title: 'Software Engineer Intern (Frontend & UI)', company: 'Pathao', status: 'Interview Scheduled', date: '2026-11-26', resume: 'Arafat_Hossain_Frontend_CV.pdf' },
      { id: 'JAPP-2', jobId: 'JOB-301', title: 'Frontend Developer (React & TypeScript)', company: 'Brain Station 23', status: 'Under Review', date: '2026-11-28', resume: 'Arafat_Hossain_Frontend_CV.pdf' }
    ],
    archivedChatIds: [],
    blockedIds: []
  };
};

// ============================================================================
// 3. REUSABLE MICRO-INTERACTION COMPONENTS (COUNTER, PROGRESS RING, BADGES)
// ============================================================================

const AnimatedCounter = ({ value, suffix = '' }) => {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const target = Number(value) || 0;
    if (target === 0) {
      setDisplay(0);
      return;
    }
    let current = 0;
    const steps = 28;
    const inc = target / steps;
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) {
        setDisplay(target);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(current));
      }
    }, 22);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

const ProgressRing = ({ percentage = 85, size = 64, strokeWidth = 6, color = '#7657F6', label }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (Math.min(100, Math.max(0, percentage)) / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="-rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-slate-200 dark:text-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span className="absolute text-xs font-extrabold">{label ?? `${percentage}%`}</span>
    </div>
  );
};

const VerifiedPill = ({ label = 'Verified', size = 'xs' }) => (
  <span
    title={`${label} (Fictional Demo Badge)`}
    className={`inline-flex items-center gap-1 rounded-full bg-[#06B6D4]/15 text-[#06B6D4] border border-[#06B6D4]/30 font-bold ${
      size === 'xs' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-xs'
    }`}
  >
    <CheckCircle2 className={size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
    {label}
  </span>
);

const Modal = ({ isOpen, onClose, title, subtitle, children, maxWidth = 'max-w-2xl' }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111326]/70 backdrop-blur-sm">
      <div
        className={`w-full ${maxWidth} max-h-[90vh] flex flex-col rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden`}
      >
        <div className="flex items-start justify-between px-6 py-4 border-b border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111326]/60">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto space-y-4 text-slate-700 dark:text-slate-200">{children}</div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. MAIN APPLICATION COMPONENT (BUBT NETWORK HUB)
// ============================================================================

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [mentorshipSubTab, setMentorshipSubTab] = useState('discover');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [demoRole, setDemoRole] = useState('Student'); // 'Student' | 'Alumni' | 'Mentor' | 'Admin'

  const [db, setDb] = useState(() => createInitialDemoData());
  const [hydrated, setHydrated] = useState(false);

  // Global Search & Header Popovers
  const [globalSearch, setGlobalSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifPopoverOpen, setNotifPopoverOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Global Modals
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [createPostOpen, setCreatePostOpen] = useState(false);
  const [applyJobTarget, setApplyJobTarget] = useState(null);
  const [postJobOpen, setPostJobOpen] = useState(false);
  const [bookingMentorTarget, setBookingMentorTarget] = useState(null);
  const [eventPassTarget, setEventPassTarget] = useState(null);
  const [eventFeedbackTarget, setEventFeedbackTarget] = useState(null);
  const [reportTarget, setReportTarget] = useState(null);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [selectedGroupDetail, setSelectedGroupDetail] = useState(null);
  const [createGroupOpen, setCreateGroupOpen] = useState(false);
  const [createCollabOpen, setCreateCollabOpen] = useState(false);

  // Toast Stack
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.db) setDb(parsed.db);
        if (typeof parsed.darkMode === 'boolean') setDarkMode(parsed.darkMode);
        if (parsed.demoRole) setDemoRole(parsed.demoRole);
      }
    } catch (e) {
      console.error('Failed to hydrate BUBT Network demo state:', e);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ db, darkMode, demoRole }));
    } catch (e) {
      console.error('Failed to persist BUBT Network demo state:', e);
    }
  }, [db, darkMode, demoRole, hydrated]);

  const notify = (title, desc = '', tone = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, title, desc, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  // Current Active User Persona
  const currentUser = useMemo(() => {
    if (demoRole === 'Alumni' || demoRole === 'Mentor') {
      return {
        ...db.alumni[0],
        roleBadge: demoRole === 'Mentor' ? 'Verified Alumni Mentor' : 'Verified Alumni'
      };
    }
    if (demoRole === 'Admin') {
      return {
        id: 'ADM-901',
        roleType: 'Admin',
        roleBadge: 'Platform Moderator (Demo)',
        name: 'Dr. Shahriar Kabir (Demo Admin)',
        studentId: 'FAC-BUBT-01',
        email: 'admin.demo@bubt-network.demo',
        department: 'CSE',
        intake: 'Faculty',
        graduationYear: 'Coordinator',
        profession: 'Alumni & Mentorship Coordinator',
        company: 'BUBT Network Demo Hub',
        location: 'Mirpur-2, Dhaka',
        verified: true,
        openToNetworking: true,
        avatar: getAvatarSvg('Shahriar Kabir', 4),
        coverGradient: GRADIENT_THEMES[0],
        bio: 'Curating verified alumni mentorship, community groups, and career opportunities across BUBT Network.',
        skills: ['Community Strategy', 'Academic Mentorship', 'Moderation'],
        linkedin: 'https://linkedin.com',
        github: 'https://github.com'
      };
    }
    return {
      ...db.students[0],
      roleBadge: 'Verified BUBT Student'
    };
  }, [demoRole, db.alumni, db.students]);

  const profileCompletion = useMemo(() => {
    let score = 45;
    if (currentUser.bio?.length > 20) score += 15;
    if (currentUser.skills?.length >= 3) score += 15;
    if (currentUser.linkedin) score += 10;
    if (currentUser.github) score += 10;
    if (currentUser.verified) score += 5;
    return Math.min(100, score);
  }, [currentUser]);

  const allMembers = useMemo(() => [...db.alumni, ...db.students], [db.alumni, db.students]);

  const unreadNotifCount = useMemo(
    () => db.notifications.filter((n) => !n.read).length,
    [db.notifications]
  );

  // Instant Global Search Matches
  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return { people: [], groups: [], jobs: [], events: [] };
    return {
      people: allMembers
        .filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.department.toLowerCase().includes(q) ||
            m.company.toLowerCase().includes(q) ||
            String(m.intake).includes(q) ||
            m.skills.some((s) => s.toLowerCase().includes(q))
        )
        .slice(0, 4),
      groups: db.groups.filter((g) => g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)).slice(0, 2),
      jobs: db.jobs.filter((j) => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q)).slice(0, 2),
      events: db.events.filter((e) => e.title.toLowerCase().includes(q)).slice(0, 2)
    };
  }, [globalSearch, allMembers, db.groups, db.jobs, db.events]);

  // Shared Network Actions
  const handleConnect = (person) => {
    if (db.connectedIds.includes(person.id)) {
      notify('Already Connected', `You and ${person.name} are already connected.`, 'info');
      return;
    }
    if (db.sentRequestIds.includes(person.id)) {
      setDb((prev) => ({
        ...prev,
        sentRequestIds: prev.sentRequestIds.filter((id) => id !== person.id)
      }));
      notify('Request Cancelled', `Withdrew connection request to ${person.name}.`, 'info');
      return;
    }
    setDb((prev) => ({
      ...prev,
      sentRequestIds: [...prev.sentRequestIds, person.id]
    }));
    notify('Connection Request Sent', `Invitation sent to ${person.name}.`);
  };

  const handleToggleFollow = (person) => {
    const exists = db.followingIds.includes(person.id);
    setDb((prev) => ({
      ...prev,
      followingIds: exists
        ? prev.followingIds.filter((id) => id !== person.id)
        : [...prev.followingIds, person.id]
    }));
    notify(exists ? 'Unfollowed' : 'Following', `${exists ? 'Stopped following' : 'Now following'} ${person.name}.`, 'info');
  };

  const handleToggleFavorite = (person) => {
    const exists = db.favoriteIds.includes(person.id);
    setDb((prev) => ({
      ...prev,
      favoriteIds: exists
        ? prev.favoriteIds.filter((id) => id !== person.id)
        : [...prev.favoriteIds, person.id]
    }));
    notify(exists ? 'Removed from Favorites' : 'Added to Favorites', `${person.name} updated in your favorites list.`);
  };

  const handleResetDemoData = () => {
    const fresh = createInitialDemoData();
    setDb(fresh);
    setDemoRole('Student');
    localStorage.removeItem(STORAGE_KEY);
    notify('Demo Data Reset', 'All fictional BUBT Network data restored to initial defaults.', 'info');
  };

  const navigateTo = (navId, subTab = null) => {
    setActiveNav(navId);
    if (subTab) setMentorshipSubTab(subTab);
    setMobileDrawerOpen(false);
    setSearchFocused(false);
    setNotifPopoverOpen(false);
    setProfileMenuOpen(false);
  };

  // Top Navigation Items
  const topNavItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'discover', label: 'Discover Network', icon: Compass },
    { id: 'connections', label: 'Connections', icon: UserCheck, badge: db.incomingRequestIds.length },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'mentorship', label: 'Mentorship', icon: Award },
    { id: 'careers', label: 'Careers', icon: Briefcase },
    { id: 'feed', label: 'Activity Feed', icon: Activity },
    { id: 'events', label: 'Events', icon: Calendar },
    ...(demoRole === 'Admin' ? [{ id: 'admin', label: 'Admin', icon: ShieldAlert }] : [])
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen flex flex-col bg-[#F7F7FC] dark:bg-[#111326] text-slate-800 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-[#7657F6] selection:text-white">
        {/* Ambient Decorative Gradient Orbs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-36 -left-24 w-[460px] h-[460px] rounded-full bg-[#7657F6]/12 dark:bg-[#7657F6]/20 blur-3xl" />
          <div className="absolute top-1/4 -right-28 w-[420px] h-[420px] rounded-full bg-[#4285F4]/12 dark:bg-[#4285F4]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-[440px] h-[440px] rounded-full bg-[#EC4899]/10 dark:bg-[#EC4899]/12 blur-3xl" />
        </div>

        {/* ====================================================================
            STICKY TOP NAVIGATION BAR
           ==================================================================== */}
        <header className="sticky top-0 z-40 bg-white/85 dark:bg-[#191C36]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs">
          <div className="max-w-[1600px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-3">
            {/* Left: Mobile Drawer Toggle + BUBT NETWORK Brand Logo */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={() => setMobileDrawerOpen(true)}
                className="xl:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              >
                <Menu className="w-5 h-5" />
              </button>
              <button onClick={() => navigateTo('home')} className="flex items-center gap-2.5 text-left group">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7657F6] via-[#4285F4] to-[#EC4899] p-0.5 shadow-lg shadow-[#7657F6]/25 group-hover:scale-105 transition-transform">
                  <div className="w-full h-full rounded-[14px] bg-[#111326] flex items-center justify-center">
                    <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
                      <circle cx="11" cy="11" r="3.5" fill="#7657F6" />
                      <circle cx="25" cy="11" r="3.5" fill="#06B6D4" />
                      <circle cx="18" cy="25" r="4" fill="#EC4899" />
                      <path d="M13.5 12.5L16.5 21.5M22.5 12.5L19.5 21.5M14.5 11H21.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-black tracking-tight text-base bg-gradient-to-r from-[#7657F6] via-[#4285F4] to-[#EC4899] bg-clip-text text-transparent">
                      BUBT NETWORK
                    </span>
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 tracking-wide">
                    Connect. Collaborate. Grow.
                  </p>
                </div>
              </button>
            </div>

            {/* Center-Left: Global Instant Search */}
            <div className="relative hidden md:block flex-1 max-w-xs lg:max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setGlobalSearch(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search people, mentors, groups, jobs..."
                className="w-full pl-9 pr-7 py-2 rounded-xl text-xs bg-slate-100/90 dark:bg-[#111326] border border-transparent focus:border-[#7657F6] outline-none transition"
              />
              {globalSearch && (
                <button
                  onClick={() => setGlobalSearch('')}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              {searchFocused && globalSearch.trim() !== '' && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 shadow-2xl p-3 space-y-2.5 z-50">
                  <div className="flex items-center justify-between text-[10px] font-extrabold uppercase text-slate-400 px-1">
                    <span>Instant Network Search</span>
                    <button onClick={() => setSearchFocused(false)} className="text-[#7657F6]">Close</button>
                  </div>
                  {searchResults.people.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelectedPerson(p);
                        setSearchFocused(false);
                      }}
                      className="w-full flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
                    >
                      <img src={p.avatar} alt={p.name} className="w-7 h-7 rounded-lg" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold truncate">{p.name}</p>
                        <p className="text-[10px] text-slate-500 truncate">{p.roleType} • {p.department} • {p.company}</p>
                      </div>
                    </button>
                  ))}
                  {searchResults.groups.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        setSelectedGroupDetail(g);
                        setSearchFocused(false);
                      }}
                      className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left text-xs"
                    >
                      <span className="font-bold truncate">Group: {g.name}</span>
                      <span className="text-[10px] text-[#7657F6] font-bold">{g.members} members</span>
                    </button>
                  ))}
                  {searchResults.jobs.map((j) => (
                    <button
                      key={j.id}
                      onClick={() => navigateTo('careers')}
                      className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left text-xs"
                    >
                      <span className="font-bold truncate">Job: {j.title}</span>
                      <span className="text-[10px] text-[#06B6D4] font-bold">{j.company}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Actions: Role Switcher, Create Post, Notifications, Theme, Profile */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#7657F6]/10 border border-[#7657F6]/25">
                <span className="text-[10px] font-black uppercase text-[#7657F6]">Demo Role:</span>
                <select
                  value={demoRole}
                  onChange={(e) => {
                    setDemoRole(e.target.value);
                    notify('Demo Role Switched', `Active view switched to ${e.target.value} Persona.`);
                  }}
                  className="bg-transparent text-xs font-extrabold text-slate-900 dark:text-white outline-none cursor-pointer"
                >
                  <option value="Student" className="bg-white dark:bg-[#191C36]">Student</option>
                  <option value="Alumni" className="bg-white dark:bg-[#191C36]">Alumni</option>
                  <option value="Mentor" className="bg-white dark:bg-[#191C36]">Mentor</option>
                  <option value="Admin" className="bg-white dark:bg-[#191C36]">Admin</option>
                </select>
              </div>

              <button
                onClick={() => setCreatePostOpen(true)}
                className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] via-[#4285F4] to-[#EC4899] hover:opacity-95 shadow-md shadow-[#7657F6]/25 transition active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create Post</span>
              </button>

              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => {
                    setNotifPopoverOpen(!notifPopoverOpen);
                    setProfileMenuOpen(false);
                  }}
                  className="p-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 hover:bg-[#7657F6]/15 transition relative"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#EC4899] text-white text-[10px] font-extrabold flex items-center justify-center">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>
                {notifPopoverOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 shadow-2xl p-3 z-50">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-extrabold">Notifications ({unreadNotifCount})</span>
                      <button
                        onClick={() => navigateTo('notifications')}
                        className="text-[11px] font-bold text-[#7657F6] hover:underline"
                      >
                        Open Center
                      </button>
                    </div>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {db.notifications.slice(0, 4).map((n) => (
                        <div
                          key={n.id}
                          onClick={() =>
                            setDb((prev) => ({
                              ...prev,
                              notifications: prev.notifications.map((it) =>
                                it.id === n.id ? { ...it, read: true } : it
                              )
                            }))
                          }
                          className={`p-2.5 rounded-xl text-xs cursor-pointer transition ${
                            n.read
                              ? 'bg-slate-50 dark:bg-slate-800/40 text-slate-500'
                              : 'bg-[#7657F6]/10 border border-[#7657F6]/25'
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

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                title="Toggle Light / Dark Mode"
                className="p-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 hover:bg-[#7657F6]/15 transition"
              >
                {darkMode ? <Sun className="w-4 h-4 text-[#FB923C]" /> : <Moon className="w-4 h-4 text-[#7657F6]" />}
              </button>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => {
                    setProfileMenuOpen(!profileMenuOpen);
                    setNotifPopoverOpen(false);
                  }}
                  className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-xl" />
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>
                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 text-xs">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-extrabold truncate">{currentUser.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser.roleBadge}</p>
                    </div>
                    <button
                      onClick={() => navigateTo('profile')}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 mt-1 font-semibold"
                    >
                      My Profile & Portfolio
                    </button>
                    <button
                      onClick={() => navigateTo('mentorship', 'workspace')}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold"
                    >
                      Mentorship Workspace
                    </button>
                    <button
                      onClick={() => navigateTo('admin')}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold"
                    >
                      Admin & Moderation Demo
                    </button>
                    <button
                      onClick={handleResetDemoData}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-500/10 text-rose-500 font-bold mt-1"
                    >
                      Reset Demo Data
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Horizontal Navigation Bar with Animated Active Gradient Pill */}
          <div className="hidden xl:block border-t border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-[#111326]/50">
            <div className="max-w-[1600px] mx-auto px-6 py-2 flex items-center justify-between">
              <nav className="flex items-center gap-1.5">
                {topNavItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                        active
                          ? 'bg-gradient-to-r from-[#7657F6] to-[#4285F4] text-white shadow-md shadow-[#7657F6]/25 scale-[1.02]'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-[#7657F6]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                      {item.badge > 0 && (
                        <span
                          className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                            active ? 'bg-white/25 text-white' : 'bg-[#EC4899]/15 text-[#EC4899]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FB923C]/15 text-[#FB923C] border border-[#FB923C]/25">
                FICTIONAL DEMO DATA
              </span>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 xl:hidden flex">
            <div onClick={() => setMobileDrawerOpen(false)} className="fixed inset-0 bg-[#111326]/70 backdrop-blur-xs" />
            <div className="relative w-72 max-w-[85vw] bg-white dark:bg-[#191C36] h-full p-5 flex flex-col justify-between z-10 shadow-2xl">
              <div className="space-y-4 overflow-y-auto">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="font-black text-base bg-gradient-to-r from-[#7657F6] to-[#EC4899] bg-clip-text text-transparent">
                    BUBT NETWORK
                  </span>
                  <button onClick={() => setMobileDrawerOpen(false)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-1">
                  {[
                    ...topNavItems,
                    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifCount },
                    { id: 'profile', label: 'My Profile', icon: User },
                    { id: 'admin', label: 'Admin Demo', icon: ShieldAlert }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => navigateTo(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold ${
                          activeNav === item.id
                            ? 'bg-gradient-to-r from-[#7657F6] to-[#4285F4] text-white'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4" /> {item.label}
                        </span>
                        {item.badge > 0 && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#EC4899] text-white">{item.badge}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button
                onClick={handleResetDemoData}
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-rose-500/15 text-rose-500"
              >
                Reset Demo Data
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            MAIN VIEWPORT CONTAINER
           ==================================================================== */}
        <main className="flex-1 relative z-10 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeNav === 'home' && (
            <HomeDashboardView
              currentUser={currentUser}
              profileCompletion={profileCompletion}
              db={db}
              navigateTo={navigateTo}
              onSelectPerson={setSelectedPerson}
              onConnect={handleConnect}
              onBookMentor={setBookingMentorTarget}
              onApplyJob={setApplyJobTarget}
            />
          )}

          {activeNav === 'discover' && (
            <NetworkDiscoveryView
              db={db}
              allMembers={allMembers}
              onSelectPerson={setSelectedPerson}
              onConnect={handleConnect}
              onToggleFollow={handleToggleFollow}
              onToggleFavorite={handleToggleFavorite}
              onMessagePerson={() => navigateTo('messages')}
            />
          )}

          {activeNav === 'connections' && (
            <MyConnectionsView
              db={db}
              setDb={setDb}
              allMembers={allMembers}
              onSelectPerson={setSelectedPerson}
              onToggleFollow={handleToggleFollow}
              onToggleFavorite={handleToggleFavorite}
              onMessagePerson={() => navigateTo('messages')}
              notify={notify}
            />
          )}

          {activeNav === 'messages' && (
            <MessagingCenterView
              db={db}
              setDb={setDb}
              allMembers={allMembers}
              onSelectPerson={setSelectedPerson}
              onReport={setReportTarget}
              notify={notify}
            />
          )}

          {activeNav === 'groups' && (
            <CommunityGroupsView
              db={db}
              setDb={setDb}
              currentUser={currentUser}
              onSelectGroup={setSelectedGroupDetail}
              onOpenCreateGroup={() => setCreateGroupOpen(true)}
              notify={notify}
            />
          )}

          {activeNav === 'mentorship' && (
            <MentorshipHubView
              subTab={mentorshipSubTab}
              setSubTab={setMentorshipSubTab}
              db={db}
              setDb={setDb}
              demoRole={demoRole}
              currentUser={currentUser}
              onSelectPerson={setSelectedPerson}
              onToggleFavorite={handleToggleFavorite}
              onOpenBookModal={setBookingMentorTarget}
              onReport={setReportTarget}
              notify={notify}
            />
          )}

          {activeNav === 'careers' && (
            <CareerCollaborationView
              db={db}
              setDb={setDb}
              onApplyJob={setApplyJobTarget}
              onOpenPostJob={() => setPostJobOpen(true)}
              onOpenCreateCollab={() => setCreateCollabOpen(true)}
              notify={notify}
            />
          )}

          {activeNav === 'feed' && (
            <ActivityFeedView
              db={db}
              setDb={setDb}
              currentUser={currentUser}
              onOpenCreatePost={() => setCreatePostOpen(true)}
              onReport={setReportTarget}
              notify={notify}
            />
          )}

          {activeNav === 'events' && (
            <EventsHubView
              db={db}
              setDb={setDb}
              onOpenPass={setEventPassTarget}
              onOpenFeedback={setEventFeedbackTarget}
              notify={notify}
            />
          )}

          {activeNav === 'notifications' && (
            <NotificationsView db={db} setDb={setDb} notify={notify} />
          )}

          {activeNav === 'profile' && (
            <UserProfileView
              currentUser={currentUser}
              profileCompletion={profileCompletion}
              db={db}
              onOpenEdit={() => setEditProfileOpen(true)}
              onResetDemo={handleResetDemoData}
            />
          )}

          {activeNav === 'admin' && (
            <AdminModerationView db={db} setDb={setDb} allMembers={allMembers} notify={notify} />
          )}
        </main>

        {/* Footer Disclaimer */}
        <footer className="relative z-10 border-t border-slate-200/70 dark:border-slate-800/70 py-4 px-6 text-center text-xs text-slate-500 dark:text-slate-400">
          <strong className="text-[#7657F6]">BUBT NETWORK</strong> — Next Generation Networking & Mentorship Hub (Interactive Frontend Demo). All profiles, mentorship slots, job referrals, and verification badges are <strong>FICTIONAL DEMO DATA</strong> and not affiliated with official Bangladesh University of Business and Technology (BUBT) servers.
        </footer>

        {/* ====================================================================
            GLOBAL INTERACTIVE MODALS & TOAST NOTIFICATIONS
           ==================================================================== */}

        {/* Member Full Profile Modal */}
        <Modal
          isOpen={!!selectedPerson}
          onClose={() => setSelectedPerson(null)}
          title={selectedPerson?.name || 'Member Profile'}
          subtitle={`${selectedPerson?.roleType} • ${DEPT_FULL_NAMES[selectedPerson?.department] || selectedPerson?.department}`}
        >
          {selectedPerson && (
            <div className="space-y-5">
              <div className={`h-28 rounded-2xl bg-gradient-to-r ${selectedPerson.coverGradient || GRADIENT_THEMES[0]} relative`}>
                <img
                  src={selectedPerson.avatar}
                  alt={selectedPerson.name}
                  className="w-20 h-20 rounded-2xl border-4 border-white dark:border-[#191C36] shadow-lg absolute -bottom-8 left-6"
                />
              </div>
              <div className="pt-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-xl font-black">{selectedPerson.name}</h4>
                    {selectedPerson.verified && <VerifiedPill label={`Verified ${selectedPerson.roleType}`} />}
                    {selectedPerson.openToNetworking && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#34D399]/15 text-[#34D399]">
                        Open to Networking
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-[#7657F6] mt-0.5">
                    {selectedPerson.profession} • {selectedPerson.company}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Intake {selectedPerson.intake} • Class of {selectedPerson.graduationYear} • {selectedPerson.location}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleConnect(selectedPerson)}
                    className="px-4 py-2 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#4285F4]"
                  >
                    {db.connectedIds.includes(selectedPerson.id)
                      ? 'Connected ✓'
                      : db.sentRequestIds.includes(selectedPerson.id)
                      ? 'Request Sent'
                      : 'Connect'}
                  </button>
                  {selectedPerson.isMentor && (
                    <button
                      onClick={() => {
                        const m = selectedPerson;
                        setSelectedPerson(null);
                        setBookingMentorTarget(m);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#EC4899]/15 text-[#EC4899]"
                    >
                      Book Session
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setSelectedPerson(null);
                      navigateTo('messages');
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800"
                  >
                    Message
                  </button>
                </div>
              </div>
              <p className="text-sm leading-relaxed p-4 rounded-2xl bg-slate-50 dark:bg-[#111326]/70">
                {selectedPerson.bio}
              </p>
              <div>
                <h5 className="text-xs font-extrabold uppercase text-slate-400 mb-2">Skills & Expertise</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedPerson.skills.map((sk) => (
                    <span key={sk} className="px-3 py-1 rounded-xl text-xs font-bold bg-[#7657F6]/10 text-[#7657F6]">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Book Mentorship Session Modal */}
        <BookSessionModal
          mentor={bookingMentorTarget}
          existingSessions={db.mentorshipSessions}
          onClose={() => setBookingMentorTarget(null)}
          onSubmit={(newSession) => {
            setDb((prev) => ({
              ...prev,
              mentorshipSessions: [newSession, ...prev.mentorshipSessions]
            }));
            setBookingMentorTarget(null);
            notify('Mentorship Session Booked!', `Confirmed ${newSession.date} at ${newSession.slot} with ${newSession.mentorName}.`);
          }}
        />

        {/* Create Activity Feed Post Modal */}
        <CreatePostModal
          isOpen={createPostOpen}
          onClose={() => setCreatePostOpen(false)}
          currentUser={currentUser}
          onSubmit={(newPost) => {
            setDb((prev) => ({ ...prev, posts: [newPost, ...prev.posts] }));
            setCreatePostOpen(false);
            notify('Post Published', 'Your update is live on BUBT Network Activity Feed.');
          }}
        />

        {/* Apply Job Modal */}
        <ApplyJobModal
          job={applyJobTarget}
          onClose={() => setApplyJobTarget(null)}
          onSubmit={(app) => {
            setDb((prev) => ({ ...prev, jobApplications: [app, ...prev.jobApplications] }));
            setApplyJobTarget(null);
            notify('Application Submitted (Demo)', `Applied to ${app.title} at ${app.company}.`);
          }}
        />

        {/* Post Job Opportunity Modal */}
        <PostJobModal
          isOpen={postJobOpen}
          onClose={() => setPostJobOpen(false)}
          currentUser={currentUser}
          onSubmit={(job) => {
            setDb((prev) => ({ ...prev, jobs: [job, ...prev.jobs] }));
            setPostJobOpen(false);
            notify('Opportunity Posted', `${job.title} listed on Career Portal.`);
          }}
        />

        {/* Create Collaboration Post Modal */}
        <CreateCollabModal
          isOpen={createCollabOpen}
          onClose={() => setCreateCollabOpen(false)}
          currentUser={currentUser}
          onSubmit={(collab) => {
            setDb((prev) => ({ ...prev, collaborations: [collab, ...prev.collaborations] }));
            setCreateCollabOpen(false);
            notify('Collaboration Request Live', 'Fellow BUBT students & alumni can now apply to join.');
          }}
        />

        {/* Community Group Detail Modal */}
        <GroupDetailModal
          group={selectedGroupDetail}
          currentUser={currentUser}
          allMembers={allMembers}
          onClose={() => setSelectedGroupDetail(null)}
          onToggleJoin={(grpId) => {
            setDb((prev) => ({
              ...prev,
              groups: prev.groups.map((g) =>
                g.id === grpId
                  ? { ...g, joined: !g.joined, members: g.joined ? g.members - 1 : g.members + 1 }
                  : g
              )
            }));
            setSelectedGroupDetail((prev) =>
              prev ? { ...prev, joined: !prev.joined, members: prev.joined ? prev.members - 1 : prev.members + 1 } : null
            );
            notify('Group Membership Updated', 'Updated your community group status.');
          }}
        />

        {/* Create Group Modal */}
        <CreateGroupModal
          isOpen={createGroupOpen}
          onClose={() => setCreateGroupOpen(false)}
          onSubmit={(grp) => {
            setDb((prev) => ({ ...prev, groups: [grp, ...prev.groups] }));
            setCreateGroupOpen(false);
            notify('Community Group Created', `${grp.name} is now active!`);
          }}
        />

        {/* Digital QR Event Pass Modal */}
        <Modal
          isOpen={!!eventPassTarget}
          onClose={() => setEventPassTarget(null)}
          title="Digital QR Event Pass (Demo)"
          subtitle="Show this pass at BUBT Network check-in desk"
          maxWidth="max-w-md"
        >
          {eventPassTarget && (
            <div className="space-y-4">
              <div className="rounded-3xl bg-gradient-to-br from-[#111326] via-[#251E54] to-[#111326] text-white p-6 border border-[#7657F6]/40 shadow-xl space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#06B6D4]">
                      BUBT NETWORK ACCESS PASS
                    </span>
                    <h4 className="text-base font-extrabold mt-1">{eventPassTarget.title}</h4>
                  </div>
                  <QrCode className="w-7 h-7 text-[#EC4899] flex-shrink-0" />
                </div>
                <div className="space-y-1.5 text-xs border-y border-white/10 py-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Attendee:</span>
                    <span className="font-bold">{currentUser.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Dept / Intake:</span>
                    <span>{currentUser.department} • Intake {currentUser.intake}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date & Time:</span>
                    <span>{eventPassTarget.date} • {eventPassTarget.time}</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-4 flex flex-col items-center text-slate-900">
                  <svg viewBox="0 0 100 100" className="w-28 h-28">
                    <rect width="100" height="100" fill="#fff" />
                    <rect x="8" y="8" width="24" height="24" fill="#111326" />
                    <rect x="13" y="13" width="14" height="14" fill="#7657F6" />
                    <rect x="68" y="8" width="24" height="24" fill="#111326" />
                    <rect x="73" y="13" width="14" height="14" fill="#EC4899" />
                    <rect x="8" y="68" width="24" height="24" fill="#111326" />
                    <rect x="13" y="73" width="14" height="14" fill="#06B6D4" />
                    <rect x="42" y="42" width="16" height="16" rx="4" fill="#7657F6" />
                    <rect x="42" y="14" width="14" height="10" fill="#111326" />
                    <rect x="14" y="44" width="16" height="8" fill="#111326" />
                    <rect x="70" y="44" width="18" height="8" fill="#111326" />
                    <rect x="44" y="70" width="10" height="18" fill="#111326" />
                  </svg>
                  <span className="text-[10px] font-mono font-bold mt-1">
                    {eventPassTarget.id}-{currentUser.id}
                  </span>
                </div>
              </div>
              <button
                onClick={() => window.print()}
                className="w-full py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#4285F4] flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> Print / Save Digital Pass
              </button>
            </div>
          )}
        </Modal>

        {/* Event Feedback Modal */}
        <EventFeedbackModal
          event={eventFeedbackTarget}
          onClose={() => setEventFeedbackTarget(null)}
          onSubmit={() => {
            setEventFeedbackTarget(null);
            notify('Event Feedback Submitted', 'Thank you for rating this BUBT Network event!');
          }}
        />

        {/* Edit Profile Modal */}
        <EditProfileModal
          isOpen={editProfileOpen}
          onClose={() => setEditProfileOpen(false)}
          currentUser={currentUser}
          demoRole={demoRole}
          setDb={setDb}
          notify={notify}
        />

        {/* Report Content Modal */}
        <ReportModal
          target={reportTarget}
          currentUser={currentUser}
          onClose={() => setReportTarget(null)}
          onSubmit={(rep) => {
            setDb((prev) => ({ ...prev, reports: [rep, ...prev.reports] }));
            setReportTarget(null);
            notify('Content Flagged', 'Report submitted to Admin Moderation queue.', 'warning');
          }}
        />

        {/* Toast Notification Stack */}
        <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="pointer-events-auto flex items-start gap-3 p-3.5 rounded-2xl bg-[#191C36]/95 text-white border border-white/10 shadow-2xl backdrop-blur-md"
            >
              <div
                className={`p-1.5 rounded-xl mt-0.5 ${
                  t.tone === 'warning'
                    ? 'bg-[#FB923C]/20 text-[#FB923C]'
                    : t.tone === 'info'
                    ? 'bg-[#06B6D4]/20 text-[#06B6D4]'
                    : 'bg-[#34D399]/20 text-[#34D399]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-extrabold">{t.title}</p>
                {t.desc && <p className="text-[11px] text-slate-300 mt-0.5">{t.desc}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. VIEW 1: HOMEPAGE – CREATIVE NETWORK & MENTORSHIP DASHBOARD
// ============================================================================

function HomeDashboardView({
  currentUser,
  profileCompletion,
  db,
  navigateTo,
  onSelectPerson,
  onConnect,
  onBookMentor,
  onApplyJob
}) {
  const stats = [
    { label: 'Active Students & Alumni', value: 7450 + db.alumni.length + db.students.length, trend: '+18% this semester', gradient: 'from-[#7657F6] to-[#4285F4]', icon: Users },
    { label: 'Verified Alumni Mentors', value: db.alumni.filter((a) => a.isMentor).length, trend: '15 departments & tracks', gradient: 'from-[#EC4899] to-[#7657F6]', icon: Award },
    { label: 'Active Connections', value: db.connectedIds.length, trend: `${db.incomingRequestIds.length} new requests`, gradient: 'from-[#06B6D4] to-[#4285F4]', icon: UserCheck },
    { label: 'Mentorship Sessions', value: db.mentorshipSessions.length, trend: '4.9★ avg session rating', gradient: 'from-[#FB923C] to-[#EC4899]', icon: Video },
    { label: 'Career Opportunities', value: db.jobs.length, trend: 'Direct alumni referrals', gradient: 'from-[#34D399] to-[#06B6D4]', icon: Briefcase },
    { label: 'Active Community Groups', value: db.groups.length, trend: 'CSE, BBA, EEE, AI & more', gradient: 'from-[#4285F4] to-[#7657F6]', icon: Compass }
  ];

  const featuredMentors = db.alumni.filter((a) => a.isMentor).slice(0, 3);
  const discoveryPreview = [...db.alumni.slice(0, 2), ...db.students.slice(0, 2)];

  return (
    <div className="space-y-8">
      {/* ASYMMETRIC TWO-COLUMN CREATIVE HERO */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#191C36] via-[#241B52] to-[#13294B] text-white p-6 sm:p-10 shadow-2xl border border-[#7657F6]/30">
        {/* Decorative SVG Animated Connection Lines & Glow Orbs */}
        <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" viewBox="0 0 900 400" fill="none">
          <path d="M80 320 C 260 120, 520 340, 840 90" stroke="url(#heroLine1)" strokeWidth="2.5" strokeDasharray="8 8" />
          <path d="M140 80 C 380 280, 620 60, 860 290" stroke="url(#heroLine2)" strokeWidth="2" strokeDasharray="6 6" />
          <defs>
            <linearGradient id="heroLine1" x1="80" y1="320" x2="840" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7657F6" />
              <stop offset="0.5" stopColor="#EC4899" />
              <stop offset="1" stopColor="#06B6D4" />
            </linearGradient>
            <linearGradient id="heroLine2" x1="140" y1="80" x2="860" y2="290" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" />
              <stop offset="1" stopColor="#4285F4" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Headline, Tagline & CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#34D399]" />
              <span>Welcome back, {currentUser.name} • BUBT Network Hub</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12]">
              Your Network.{' '}
              <span className="bg-gradient-to-r from-[#06B6D4] via-[#EC4899] to-[#FB923C] bg-clip-text text-transparent">
                Your People.
              </span>{' '}
              Your Future.
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              Where BUBT Students Meet Alumni, Build Connections and Discover Their Future. Connect 1-on-1 with verified seniors, follow personalized learning roadmaps, and launch your career.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => navigateTo('discover')}
                className="px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-[#7657F6] via-[#4285F4] to-[#06B6D4] hover:opacity-95 shadow-lg shadow-[#7657F6]/30 transition hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Compass className="w-4 h-4" /> Explore Network
              </button>
              <button
                onClick={() => navigateTo('mentorship', 'discover')}
                className="px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-[#EC4899] to-[#FB923C] hover:opacity-95 shadow-lg shadow-[#EC4899]/25 transition hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Award className="w-4 h-4" /> Find a Mentor
              </button>
              <button
                onClick={() => navigateTo('connections')}
                className="px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 transition"
              >
                Build Connections
              </button>
            </div>
          </div>

          {/* Right Column: User Identity Card + Floating Connected Alumni Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-16 h-16 rounded-2xl border-2 border-[#06B6D4] shadow-lg flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="font-extrabold text-base truncate">{currentUser.name}</h3>
                      <VerifiedPill label="Verified" />
                    </div>
                    <p className="text-xs text-[#06B6D4] font-bold truncate">{currentUser.profession}</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Dept: {currentUser.department} • Intake {currentUser.intake}
                    </p>
                  </div>
                </div>
                <ProgressRing percentage={profileCompletion} size={62} strokeWidth={6} color="#34D399" />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                <div className="p-2 rounded-xl bg-white/5">
                  <p className="text-base font-black text-[#06B6D4]">{db.connectedIds.length}</p>
                  <p className="text-[10px] text-slate-300">Connections</p>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <p className="text-base font-black text-[#EC4899]">{db.mentorshipSessions.length}</p>
                  <p className="text-[10px] text-slate-300">Sessions</p>
                </div>
                <div className="p-2 rounded-xl bg-white/5">
                  <p className="text-base font-black text-[#34D399]">78%</p>
                  <p className="text-[10px] text-slate-300">Roadmap</p>
                </div>
              </div>
            </div>

            {/* Floating Mini Mentor Spotlight Pill */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#7657F6]/40 to-[#EC4899]/40 backdrop-blur-md border border-white/15">
              <div className="flex items-center gap-2.5 min-w-0">
                <img src={featuredMentors[0].avatar} alt={featuredMentors[0].name} className="w-9 h-9 rounded-xl" />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold truncate">Next Session: {featuredMentors[0].name}</p>
                  <p className="text-[10px] text-cyan-200 truncate">Sat 8:30 PM • React Architecture Clinic</p>
                </div>
              </div>
              <button
                onClick={() => navigateTo('mentorship', 'calendar')}
                className="px-3 py-1.5 rounded-xl text-[11px] font-extrabold bg-white text-[#111326] flex-shrink-0"
              >
                Calendar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6 ANIMATED STATISTICS CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <div
              key={st.label}
              className="group rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2.5 rounded-2xl bg-gradient-to-br ${st.gradient} text-white shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-[#34D399] bg-[#34D399]/10 px-2 py-0.5 rounded-full">
                  Live
                </span>
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">
                <AnimatedCounter value={st.value} />
              </p>
              <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mt-1">{st.label}</p>
              <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-[#34D399]" /> {st.trend}
              </p>
            </div>
          );
        })}
      </section>

      {/* ASYMMETRIC 8-CARD INTERACTIVE BENTO GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
        {/* Bento Card 1: Find Your People (6 cols) */}
        <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs hover:border-[#7657F6]/40 transition space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#7657F6]">Network Discovery</span>
              <h3 className="text-lg font-extrabold">Find Your People</h3>
            </div>
            <button
              onClick={() => navigateTo('discover')}
              className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#7657F6]/10 text-[#7657F6] hover:bg-[#7657F6] hover:text-white transition flex items-center gap-1"
            >
              Explore 75 Members <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {discoveryPreview.map((person) => (
              <div key={person.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#111326]/70 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-2">
                <div onClick={() => onSelectPerson(person)} className="flex items-center gap-2.5 min-w-0 cursor-pointer">
                  <img src={person.avatar} alt={person.name} className="w-10 h-10 rounded-xl flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold truncate hover:text-[#7657F6]">{person.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{person.department} • Intake {person.intake}</p>
                    <p className="text-[10px] text-[#06B6D4] font-bold truncate">{person.company}</p>
                  </div>
                </div>
                <button
                  onClick={() => onConnect(person)}
                  className="px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold bg-[#7657F6] text-white hover:opacity-90 flex-shrink-0"
                >
                  {db.connectedIds.includes(person.id) ? '✓' : '+'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bento Card 2: Mentor Spotlight (6 cols) */}
        <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs hover:border-[#EC4899]/40 transition space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#EC4899]">1-on-1 Guidance</span>
              <h3 className="text-lg font-extrabold">Mentor Spotlight</h3>
            </div>
            <button
              onClick={() => navigateTo('mentorship', 'discover')}
              className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#EC4899]/10 text-[#EC4899] hover:bg-[#EC4899] hover:text-white transition flex items-center gap-1"
            >
              All 15 Mentors <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {featuredMentors.map((m) => (
              <div key={m.id} className="p-3.5 rounded-2xl bg-gradient-to-br from-[#7657F6]/5 to-[#EC4899]/5 border border-[#EC4899]/20 space-y-2.5">
                <div className="flex items-center gap-2">
                  <img src={m.avatar} alt={m.name} className="w-9 h-9 rounded-xl" />
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold truncate">{m.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{m.company}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#FB923C] flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-[#FB923C]" /> {m.rating}
                  </span>
                  <span className="text-slate-400">{m.sessionsCompleted} sessions</span>
                </div>
                <button
                  onClick={() => onBookMentor(m)}
                  className="w-full py-1.5 rounded-xl text-[11px] font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#EC4899]"
                >
                  Book Slot
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bento Card 3: Career Opportunities (4 cols) */}
        <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">Career Opportunities</h3>
            <button onClick={() => navigateTo('careers')} className="text-xs font-bold text-[#4285F4] hover:underline">
              All {db.jobs.length}
            </button>
          </div>
          {db.jobs.slice(0, 2).map((job) => (
            <div key={job.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#111326]/70 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold">{job.title}</p>
                  <p className="text-[11px] font-bold text-[#4285F4]">{job.company} • {job.salary}</p>
                </div>
                <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-[#34D399]/15 text-[#34D399]">{job.type}</span>
              </div>
              <button
                onClick={() => onApplyJob(job)}
                className="w-full py-1.5 rounded-xl text-xs font-bold bg-[#4285F4] text-white hover:opacity-90"
              >
                Quick Apply
              </button>
            </div>
          ))}
        </div>

        {/* Bento Card 4: Your Connections (4 cols) */}
        <div
          onClick={() => navigateTo('connections')}
          className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs hover:border-[#06B6D4]/40 cursor-pointer transition flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">Your Connections</h3>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[#EC4899]/15 text-[#EC4899]">
              {db.incomingRequestIds.length} Pending Invites
            </span>
          </div>
          <div className="flex -space-x-2.5 overflow-hidden py-1">
            {db.alumni.slice(0, 6).map((a) => (
              <img key={a.id} src={a.avatar} alt={a.name} className="inline-block h-11 w-11 rounded-2xl ring-2 ring-white dark:ring-[#191C36]" />
            ))}
          </div>
          <p className="text-xs text-slate-500">
            You have <strong>{db.connectedIds.length} active connections</strong> and <strong>{db.followerIds.length} followers</strong> across BUBT. Click to manage requests.
          </p>
        </div>

        {/* Bento Card 5: Learning Progress & Roadmap (4 cols) */}
        <div
          onClick={() => navigateTo('mentorship', 'roadmap')}
          className="lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#7657F6] to-[#4285F4] text-white p-6 shadow-lg cursor-pointer hover:-translate-y-0.5 transition flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-cyan-200">Active Roadmap</span>
              <h3 className="text-base font-extrabold mt-0.5">Frontend Developer Track</h3>
            </div>
            <ProgressRing percentage={75} size={56} strokeWidth={5} color="#34D399" />
          </div>
          <p className="text-xs text-indigo-100">
            Mentored by <strong>Tanvir Ahmed Chowdhury</strong> • 6 of 8 milestones & tasks completed.
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-cyan-200">
            Continue Learning Roadmap <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        {/* Bento Card 6: Community Buzz (5 cols) */}
        <div
          onClick={() => navigateTo('feed')}
          className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs cursor-pointer hover:border-[#7657F6]/40 transition space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">Community Buzz</h3>
            <span className="text-xs font-bold text-[#7657F6]">Open Feed →</span>
          </div>
          {db.posts.slice(0, 2).map((p) => (
            <div key={p.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-[#111326]/70 space-y-1">
              <p className="text-xs font-extrabold line-clamp-1">{p.title}</p>
              <p className="text-[11px] text-slate-500 line-clamp-1">{p.authorName} • ❤️ {p.likes}</p>
            </div>
          ))}
        </div>

        {/* Bento Card 7: Upcoming Events (4 cols) */}
        <div
          onClick={() => navigateTo('events')}
          className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs cursor-pointer hover:border-[#FB923C]/40 transition space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">Upcoming Events</h3>
            <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-[#FB923C]/15 text-[#FB923C]">
              {db.events[0].badge}
            </span>
          </div>
          <p className="text-xs font-extrabold">{db.events[0].title}</p>
          <p className="text-[11px] text-slate-500">{db.events[0].date} • {db.events[0].venue}</p>
          <span className="inline-block text-xs font-extrabold text-[#FB923C]">View QR Pass & Schedule →</span>
        </div>

        {/* Bento Card 8: Profile Strength (3 cols) */}
        <div
          onClick={() => navigateTo('profile')}
          className="lg:col-span-3 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs cursor-pointer hover:border-[#34D399]/40 transition flex flex-col justify-between space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">Profile Strength</h3>
            <span className="text-sm font-black text-[#34D399]">{profileCompletion}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7657F6] via-[#EC4899] to-[#34D399]"
              style={{ width: `${profileCompletion}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500">All-Star BUBT Network profile boosts mentor & recruiter visibility.</p>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 6. VIEW 2: NETWORK DISCOVERY (35 STUDENTS + 40 ALUMNI + MULTI-FILTER)
// ============================================================================

function NetworkDiscoveryView({
  db,
  allMembers,
  onSelectPerson,
  onConnect,
  onToggleFollow,
  onToggleFavorite,
  onMessagePerson
}) {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All'); // 'All' | 'Student' | 'Alumni' | 'Mentor'
  const [deptFilter, setDeptFilter] = useState('All');
  const [intakeFilter, setIntakeFilter] = useState('');
  const [gradYearFilter, setGradYearFilter] = useState('All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [openOnly, setOpenOnly] = useState(false);
  const [sortBy, setSortBy] = useState('mutual');
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const filtered = useMemo(() => {
    return allMembers
      .filter((m) => {
        const q = search.trim().toLowerCase();
        const matchQ =
          !q ||
          m.name.toLowerCase().includes(q) ||
          m.company.toLowerCase().includes(q) ||
          m.profession.toLowerCase().includes(q) ||
          m.department.toLowerCase().includes(q) ||
          m.skills.some((s) => s.toLowerCase().includes(q));
        const matchRole =
          roleFilter === 'All' ||
          (roleFilter === 'Mentor' ? m.isMentor : m.roleType === roleFilter);
        const matchDept = deptFilter === 'All' || m.department === deptFilter;
        const matchIntake = !intakeFilter || String(m.intake) === intakeFilter.trim();
        const matchGrad = gradYearFilter === 'All' || String(m.graduationYear) === gradYearFilter;
        const matchVer = !verifiedOnly || m.verified;
        const matchOpen = !openOnly || m.openToNetworking;
        return matchQ && matchRole && matchDept && matchIntake && matchGrad && matchVer && matchOpen;
      })
      .sort((a, b) => {
        if (sortBy === 'mutual') return b.mutualConnections - a.mutualConnections;
        if (sortBy === 'newest') return b.graduationYear - a.graduationYear;
        return a.name.localeCompare(b.name);
      });
  }, [allMembers, search, roleFilter, deptFilter, intakeFilter, gradYearFilter, verifiedOnly, openOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">Discover Your Network</h2>
          <p className="text-xs text-slate-500">
            Browse {db.alumni.length} BUBT Alumni & {db.students.length} Current Students across 7 departments (Fictional Demo Data)
          </p>
        </div>

        {/* Role Segment Pills */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 text-xs font-bold">
          {['All', 'Alumni', 'Mentor', 'Student'].map((r) => (
            <button
              key={r}
              onClick={() => {
                setRoleFilter(r);
                setPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-xl transition ${
                roleFilter === r ? 'bg-gradient-to-r from-[#7657F6] to-[#4285F4] text-white' : ''
              }`}
            >
              {r === 'All' ? `All (${allMembers.length})` : r}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <div className="lg:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, skill, company, role..."
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800 outline-none focus:border-[#7657F6]"
          />
        </div>

        <select
          value={deptFilter}
          onChange={(e) => {
            setDeptFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800"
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
            placeholder="Intake"
            className="w-1/2 px-2.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800"
          />
          <select
            value={gradYearFilter}
            onChange={(e) => {
              setGradYearFilter(e.target.value);
              setPage(1);
            }}
            className="w-1/2 px-2 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800"
          >
            <option value="All">Year</option>
            {[2028, 2027, 2026, 2022, 2021, 2020, 2019, 2018, 2017].map((y) => (
              <option key={y} value={String(y)}>{y}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-1.5">
          <button
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={`flex-1 px-2.5 py-2 rounded-xl text-[11px] font-bold border transition ${
              verifiedOnly ? 'bg-[#06B6D4] text-white border-[#06B6D4]' : 'bg-slate-50 dark:bg-[#111326] border-slate-200 dark:border-slate-800'
            }`}
          >
            Verified
          </button>
          <button
            onClick={() => setOpenOnly(!openOnly)}
            className={`flex-1 px-2.5 py-2 rounded-xl text-[11px] font-bold border transition ${
              openOnly ? 'bg-[#34D399] text-slate-900 border-[#34D399]' : 'bg-slate-50 dark:bg-[#111326] border-slate-200 dark:border-slate-800'
            }`}
          >
            Open
          </button>
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800"
        >
          <option value="mutual">Sort: Mutual Connections</option>
          <option value="newest">Sort: Latest Class</option>
          <option value="name">Sort: Name A-Z</option>
        </select>
      </div>

      {/* People Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {paged.map((person) => {
          const isConn = db.connectedIds.includes(person.id);
          const isSent = db.sentRequestIds.includes(person.id);
          const isFav = db.favoriteIds.includes(person.id);
          const isFol = db.followingIds.includes(person.id);

          return (
            <div
              key={person.id}
              className="group rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className={`h-20 bg-gradient-to-r ${person.coverGradient} relative`}>
                  <div className="absolute top-2.5 left-3 flex items-center gap-1">
                    <span className="px-2 py-0.5 rounded-lg bg-black/30 backdrop-blur-xs text-white text-[10px] font-extrabold">
                      {person.isMentor ? 'Mentor' : person.roleType}
                    </span>
                  </div>
                  <button
                    onClick={() => onToggleFavorite(person)}
                    className="absolute top-2.5 right-3 p-1.5 rounded-xl bg-black/30 text-white hover:bg-black/50"
                  >
                    <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-[#FB923C] text-[#FB923C]' : ''}`} />
                  </button>
                  <img
                    src={person.avatar}
                    alt={person.name}
                    onClick={() => onSelectPerson(person)}
                    className="w-16 h-16 rounded-2xl border-4 border-white dark:border-[#191C36] shadow-md absolute -bottom-7 left-4 cursor-pointer"
                  />
                </div>

                <div className="pt-9 px-4 pb-3 space-y-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3
                      onClick={() => onSelectPerson(person)}
                      className="text-sm font-extrabold hover:text-[#7657F6] cursor-pointer truncate"
                    >
                      {person.name}
                    </h3>
                    {person.verified && <VerifiedPill label="Verified" />}
                  </div>
                  <p className="text-xs font-bold text-[#7657F6] truncate">{person.profession}</p>
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 truncate">{person.company}</p>
                  <p className="text-[11px] text-slate-500">
                    {person.department} • Intake {person.intake} • {person.mutualConnections} mutuals
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {person.skills.slice(0, 3).map((sk) => (
                      <span key={sk} className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5">
                <button
                  onClick={() => onConnect(person)}
                  className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition ${
                    isConn
                      ? 'bg-[#34D399]/15 text-[#34D399]'
                      : isSent
                      ? 'bg-[#FB923C]/15 text-[#FB923C]'
                      : 'bg-gradient-to-r from-[#7657F6] to-[#4285F4] text-white hover:opacity-95'
                  }`}
                >
                  {isConn ? 'Connected ✓' : isSent ? 'Pending' : 'Connect'}
                </button>
                <button
                  onClick={() => onToggleFollow(person)}
                  className="px-2.5 py-2 rounded-xl text-[11px] font-bold bg-slate-100 dark:bg-slate-800 hover:text-[#7657F6]"
                >
                  {isFol ? 'Following' : 'Follow'}
                </button>
                <button
                  onClick={onMessagePerson}
                  title="Message"
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:text-[#06B6D4]"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-2">
        <p className="text-xs text-slate-500">
          Showing {paged.length} of {filtered.length} BUBT Network members
        </p>
        <div className="flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-xs font-extrabold">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. VIEW 3: MY CONNECTIONS MODULE
// ============================================================================

function MyConnectionsView({
  db,
  setDb,
  allMembers,
  onSelectPerson,
  onToggleFollow,
  onToggleFavorite,
  onMessagePerson,
  notify
}) {
  const [tab, setTab] = useState('connected'); // 'connected' | 'incoming' | 'sent' | 'followers' | 'following' | 'favorites'
  const [search, setSearch] = useState('');

  const tabConfigs = [
    { id: 'connected', label: 'All Connections', ids: db.connectedIds },
    { id: 'incoming', label: 'Incoming Requests', ids: db.incomingRequestIds },
    { id: 'sent', label: 'Sent Requests', ids: db.sentRequestIds },
    { id: 'followers', label: 'Followers', ids: db.followerIds },
    { id: 'following', label: 'Following', ids: db.followingIds },
    { id: 'favorites', label: 'Favorites', ids: db.favoriteIds }
  ];

  const activeIds = tabConfigs.find((t) => t.id === tab)?.ids || [];
  const members = allMembers.filter(
    (m) =>
      activeIds.includes(m.id) &&
      (!search.trim() || m.name.toLowerCase().includes(search.toLowerCase()) || m.company.toLowerCase().includes(search.toLowerCase()))
  );

  const acceptRequest = (person) => {
    setDb((prev) => ({
      ...prev,
      incomingRequestIds: prev.incomingRequestIds.filter((id) => id !== person.id),
      connectedIds: Array.from(new Set([...prev.connectedIds, person.id]))
    }));
    notify('Connection Accepted', `You are now connected with ${person.name}.`);
  };

  const rejectRequest = (person) => {
    setDb((prev) => ({
      ...prev,
      incomingRequestIds: prev.incomingRequestIds.filter((id) => id !== person.id)
    }));
    notify('Request Ignored', `Removed invitation from ${person.name}.`, 'info');
  };

  const cancelSent = (person) => {
    setDb((prev) => ({
      ...prev,
      sentRequestIds: prev.sentRequestIds.filter((id) => id !== person.id)
    }));
    notify('Invitation Withdrawn', `Cancelled request to ${person.name}.`, 'info');
  };

  const removeConnection = (person) => {
    setDb((prev) => ({
      ...prev,
      connectedIds: prev.connectedIds.filter((id) => id !== person.id)
    }));
    notify('Connection Removed', `Removed ${person.name} from connections.`, 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">My Network & Connections</h2>
          <p className="text-xs text-slate-500">Manage your BUBT alumni & student connections, invitations, followers, and favorites</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter connections..."
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabConfigs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition flex items-center gap-2 ${
              tab === t.id
                ? 'bg-gradient-to-r from-[#7657F6] to-[#4285F4] text-white shadow-md'
                : 'bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800'
            }`}
          >
            <span>{t.label}</span>
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${tab === t.id ? 'bg-white/25' : 'bg-slate-100 dark:bg-slate-800'}`}>
              {t.ids.length}
            </span>
          </button>
        ))}
      </div>

      {members.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-12 text-center text-xs text-slate-500">
          No members found in this tab. Explore Discover Network to grow your BUBT circle!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map((person) => (
            <div key={person.id} className="p-4 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shadow-xs">
              <div onClick={() => onSelectPerson(person)} className="flex items-center gap-3 min-w-0 cursor-pointer">
                <img src={person.avatar} alt={person.name} className="w-12 h-12 rounded-2xl flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-extrabold truncate hover:text-[#7657F6]">{person.name}</p>
                  <p className="text-xs text-[#7657F6] font-bold truncate">{person.profession}</p>
                  <p className="text-[11px] text-slate-500 truncate">{person.department} • Intake {person.intake}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                {tab === 'incoming' && (
                  <>
                    <button onClick={() => acceptRequest(person)} className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#34D399] text-slate-900">
                      Accept
                    </button>
                    <button onClick={() => rejectRequest(person)} className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">
                      Reject
                    </button>
                  </>
                )}
                {tab === 'sent' && (
                  <button onClick={() => cancelSent(person)} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500/15 text-rose-500">
                    Cancel
                  </button>
                )}
                {tab === 'connected' && (
                  <>
                    <button onClick={onMessagePerson} className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#7657F6]/10 text-[#7657F6] hover:bg-[#7657F6] hover:text-white transition">
                      Chat
                    </button>
                    <button onClick={() => removeConnection(person)} title="Remove Connection" className="p-1.5 rounded-xl text-slate-400 hover:text-rose-500">
                      <X className="w-4 h-4" />
                    </button>
                  </>
                )}
                {(tab === 'followers' || tab === 'following') && (
                  <button onClick={() => onToggleFollow(person)} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">
                    {db.followingIds.includes(person.id) ? 'Unfollow' : 'Follow Back'}
                  </button>
                )}
                {tab === 'favorites' && (
                  <button onClick={() => onToggleFavorite(person)} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FB923C]/15 text-[#FB923C]">
                    Unstar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 8. VIEW 4: MESSAGING CENTER (3-COLUMN CHAT WORKSPACE)
// ============================================================================

function MessagingCenterView({ db, setDb, allMembers, onSelectPerson, onReport, notify }) {
  const [selectedThreadId, setSelectedThreadId] = useState('ALM-1001');
  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  const threads = useMemo(() => {
    const personThreads = allMembers
      .filter((m) => db.connectedIds.includes(m.id))
      .slice(0, 7)
      .map((m, idx) => ({
        id: m.id,
        name: m.name,
        subtitle: `${m.profession} • ${m.company}`,
        avatar: m.avatar,
        online: idx % 2 === 0,
        unread: idx === 0 ? 1 : 0,
        isGroup: false,
        personObj: m
      }));

    return [
      {
        id: 'GRP-CHAT-1',
        name: 'BUBT CSE Developers Guild',
        subtitle: '1,240 members • Group Channel',
        avatar: getAvatarSvg('CSE Guild', 2),
        online: true,
        unread: 2,
        isGroup: true,
        personObj: null
      },
      ...personThreads
    ];
  }, [allMembers, db.connectedIds]);

  const activeThread = threads.find((t) => t.id === selectedThreadId) || threads[0];
  const messages = db.chats[activeThread?.id] || [];

  const sendMessage = (e, attachmentLabel = null) => {
    if (e) e.preventDefault();
    const content = attachmentLabel || text.trim();
    if (!content || !activeThread) return;

    const newMsg = {
      id: `MSG-${Date.now()}`,
      sender: 'me',
      senderName: 'You',
      text: content,
      replyToText: replyTo?.text || null,
      time: 'Just now',
      reaction: ''
    };

    setDb((prev) => ({
      ...prev,
      chats: {
        ...prev.chats,
        [activeThread.id]: [...(prev.chats[activeThread.id] || []), newMsg]
      }
    }));
    setText('');
    setReplyTo(null);

    // Simulated typing & contextual auto-reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setDb((prev) => ({
        ...prev,
        chats: {
          ...prev.chats,
          [activeThread.id]: [
            ...(prev.chats[activeThread.id] || []),
            {
              id: `AUTO-${Date.now()}`,
              sender: 'them',
              senderName: activeThread.isGroup ? 'Tanvir Ahmed Chowdhury' : activeThread.name,
              text: `Got it! Thanks for sharing on BUBT Network—let's keep collaborating on this.`,
              time: 'Just now',
              reaction: '👍'
            }
          ]
        }
      }));
    }, 1000);
  };

  const toggleReaction = (msgId, emoji) => {
    setDb((prev) => ({
      ...prev,
      chats: {
        ...prev.chats,
        [activeThread.id]: (prev.chats[activeThread.id] || []).map((m) =>
          m.id === msgId ? { ...m, reaction: m.reaction === emoji ? '' : emoji } : m
        )
      }
    }));
  };

  const deleteMessage = (msgId) => {
    setDb((prev) => ({
      ...prev,
      chats: {
        ...prev.chats,
        [activeThread.id]: (prev.chats[activeThread.id] || []).filter((m) => m.id !== msgId)
      }
    }));
    notify('Message Deleted', 'Removed from conversation.', 'info');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 overflow-hidden min-h-[580px] shadow-sm">
      {/* Column 1: Conversation List (3 cols) */}
      <div className="lg:col-span-3 border-r border-slate-200 dark:border-slate-800 p-4 space-y-2">
        <h3 className="text-sm font-black px-2 pb-2">Direct & Group Chats</h3>
        {threads.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedThreadId(t.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-2xl text-left transition ${
              activeThread?.id === t.id
                ? 'bg-gradient-to-r from-[#7657F6] to-[#4285F4] text-white shadow-md'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800/70'
            }`}
          >
            <div className="relative flex-shrink-0">
              <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-xl" />
              {t.online && (
                <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] ring-2 ring-white dark:ring-[#191C36] absolute -bottom-0.5 -right-0.5" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-extrabold truncate">{t.name}</p>
                {t.unread > 0 && activeThread?.id !== t.id && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#EC4899] text-white text-[10px] font-bold">
                    {t.unread}
                  </span>
                )}
              </div>
              <p className={`text-[10px] truncate ${activeThread?.id === t.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                {t.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Column 2: Active Chat Window (6 cols) */}
      <div className="lg:col-span-6 flex flex-col border-r border-slate-200 dark:border-slate-800">
        {activeThread && (
          <>
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={activeThread.avatar} alt={activeThread.name} className="w-10 h-10 rounded-xl" />
                <div>
                  <h4 className="text-sm font-extrabold">{activeThread.name}</h4>
                  <p className="text-[11px] text-[#34D399] font-bold">
                    {isTyping ? 'Typing...' : activeThread.online ? '● Online now' : 'Offline'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => sendMessage(null, '📎 Attached: BUBT_Capstone_Architecture_v2.pdf (Demo)')}
                  title="Simulate Document Attachment"
                  className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-slate-100 dark:bg-slate-800 hover:text-[#7657F6]"
                >
                  + File
                </button>
              </div>
            </div>

            <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[410px] bg-slate-50/50 dark:bg-[#111326]/40">
              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.sender === 'me' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-md px-4 py-2.5 rounded-2xl text-xs space-y-1 shadow-xs ${
                      m.sender === 'me'
                        ? 'bg-gradient-to-r from-[#7657F6] to-[#4285F4] text-white rounded-br-none'
                        : 'bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 rounded-bl-none'
                    }`}
                  >
                    {activeThread.isGroup && m.sender !== 'me' && (
                      <p className="text-[10px] font-extrabold text-[#06B6D4]">{m.senderName}</p>
                    )}
                    {m.replyToText && (
                      <div className="px-2.5 py-1 rounded-lg bg-black/15 text-[10px] italic border-l-2 border-white/60">
                        Replying to: {m.replyToText}
                      </div>
                    )}
                    <p className="leading-relaxed">{m.text}</p>
                    <div className="flex items-center justify-between gap-3 pt-1 text-[10px] opacity-80">
                      <span>{m.time}</span>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setReplyTo(m)} className="hover:underline">Reply</button>
                        <button onClick={() => toggleReaction(m.id, '❤️')}>❤️</button>
                        <button onClick={() => toggleReaction(m.id, '🚀')}>🚀</button>
                        {m.sender === 'me' && (
                          <button onClick={() => deleteMessage(m.id)} className="hover:text-rose-300">
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  {m.reaction && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 shadow -mt-1.5 border border-slate-200 dark:border-slate-700">
                      {m.reaction}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {replyTo && (
              <div className="px-5 py-2 bg-[#7657F6]/10 flex items-center justify-between text-xs">
                <span className="truncate">Replying to: <strong>{replyTo.text}</strong></span>
                <button onClick={() => setReplyTo(null)}><X className="w-3.5 h-3.5" /></button>
              </div>
            )}

            <form onSubmit={(e) => sendMessage(e)} className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-2">
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={`Write a message to ${activeThread.name}...`}
                className="flex-1 px-4 py-2.5 rounded-xl text-xs bg-slate-100 dark:bg-[#111326] outline-none focus:ring-2 focus:ring-[#7657F6]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#EC4899] flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> Send
              </button>
            </form>
          </>
        )}
      </div>

      {/* Column 3: Contact Info & Safety Controls (3 cols) */}
      <div className="lg:col-span-3 p-5 space-y-4">
        {activeThread && (
          <>
            <div className="text-center space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
              <img src={activeThread.avatar} alt={activeThread.name} className="w-16 h-16 rounded-2xl mx-auto shadow" />
              <h4 className="text-sm font-extrabold">{activeThread.name}</h4>
              <p className="text-xs text-slate-500">{activeThread.subtitle}</p>
              {activeThread.personObj && (
                <button
                  onClick={() => onSelectPerson(activeThread.personObj)}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#7657F6]/10 text-[#7657F6]"
                >
                  Open Full Profile
                </button>
              )}
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-extrabold uppercase text-[10px] text-slate-400">Chat Actions (Demo)</p>
              <button
                onClick={() => notify('Chat Archived', `${activeThread.name} moved to archived folder.`, 'info')}
                className="w-full flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#111326] hover:text-[#7657F6] font-semibold"
              >
                <Archive className="w-4 h-4" /> Archive Conversation
              </button>
              <button
                onClick={() => notify('User Muted / Blocked (Demo)', 'Safety preference saved locally.', 'warning')}
                className="w-full flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#111326] hover:text-rose-500 font-semibold"
              >
                <Ban className="w-4 h-4" /> Block Member
              </button>
              <button
                onClick={() => onReport({ authorName: activeThread.name, content: `Chat thread with ${activeThread.name}` })}
                className="w-full flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#111326] hover:text-[#FB923C] font-semibold"
              >
                <Flag className="w-4 h-4" /> Report Conversation
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 9. VIEW 5: COMMUNITY GROUPS MODULE (15 BUBT COMMUNITIES)
// ============================================================================

function CommunityGroupsView({ db, setDb, onSelectGroup, onOpenCreateGroup, notify }) {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('all'); // 'all' | 'joined'

  const filtered = db.groups.filter((g) => {
    const matchTab = tab === 'all' || g.joined;
    const matchQ = !search.trim() || g.name.toLowerCase().includes(search.toLowerCase()) || g.category.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchQ;
  });

  const toggleJoin = (grp) => {
    setDb((prev) => ({
      ...prev,
      groups: prev.groups.map((g) =>
        g.id === grp.id
          ? { ...g, joined: !g.joined, members: g.joined ? g.members - 1 : g.members + 1 }
          : g
      )
    }));
    notify(grp.joined ? 'Left Group' : 'Joined Community Group!', grp.name, grp.joined ? 'info' : 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">BUBT Community Groups & Circles</h2>
          <p className="text-xs text-slate-500">Join 15 specialized department, tech, research, startup & career preparation communities</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex p-1 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button onClick={() => setTab('all')} className={`px-3.5 py-1.5 rounded-xl ${tab === 'all' ? 'bg-[#7657F6] text-white' : ''}`}>
              Explore ({db.groups.length})
            </button>
            <button onClick={() => setTab('joined')} className={`px-3.5 py-1.5 rounded-xl ${tab === 'joined' ? 'bg-[#7657F6] text-white' : ''}`}>
              My Groups ({db.groups.filter((g) => g.joined).length})
            </button>
          </div>
          <button
            onClick={onOpenCreateGroup}
            className="px-4 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#EC4899] flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" /> Create Group
          </button>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search AI, CSE, BBA, Startup, Higher Studies..."
          className="w-full pl-9 pr-3 py-2.5 rounded-2xl text-xs bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((grp, idx) => (
          <div key={grp.id} className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl transition flex flex-col justify-between">
            <div>
              <div className={`h-20 bg-gradient-to-r ${GRADIENT_THEMES[idx % GRADIENT_THEMES.length]} p-4 flex items-center justify-between text-white`}>
                <span className="px-2.5 py-0.5 rounded-lg bg-black/25 text-[10px] font-extrabold">{grp.category}</span>
                <span className="text-[11px] font-bold">{grp.members.toLocaleString()} members</span>
              </div>
              <div className="p-5 space-y-2.5">
                <h3 onClick={() => onSelectGroup(grp)} className="text-base font-extrabold hover:text-[#7657F6] cursor-pointer">
                  {grp.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">{grp.desc}</p>
                <div className="p-2.5 rounded-xl bg-[#7657F6]/10 text-[11px] text-[#7657F6] font-semibold">
                  📢 {grp.announcements}
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <button
                onClick={() => onSelectGroup(grp)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:text-[#7657F6]"
              >
                Open Group Hub
              </button>
              <button
                onClick={() => toggleJoin(grp)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                  grp.joined
                    ? 'bg-[#34D399]/15 text-[#34D399]'
                    : 'bg-gradient-to-r from-[#7657F6] to-[#4285F4] text-white'
                }`}
              >
                {grp.joined ? 'Joined ✓' : 'Join Group'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 10. VIEW 6: MENTORSHIP HUB (ALL 7 SUB-MODULES INTEGRATED SEAMLESSLY)
// ============================================================================

function MentorshipHubView({
  subTab,
  setSubTab,
  db,
  setDb,
  demoRole,
  currentUser,
  onSelectPerson,
  onToggleFavorite,
  onOpenBookModal,
  onReport,
  notify
}) {
  const subTabs = [
    { id: 'discover', label: 'Discover Mentors (15)', icon: Compass },
    { id: 'become', label: 'Become a Mentor', icon: Award },
    { id: 'requests', label: `Requests (${db.mentorshipRequests.length})`, icon: FileText },
    { id: 'calendar', label: `Session Calendar (${db.mentorshipSessions.length})`, icon: Calendar },
    { id: 'workspace', label: demoRole === 'Mentor' ? 'Mentor Workspace' : 'Mentee Workspace', icon: Target },
    { id: 'roadmap', label: 'Learning Roadmaps', icon: Layers },
    { id: 'reviews', label: `Ratings & Reviews (${db.mentorReviews.length})`, icon: Star }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#EC4899]">
            BUBT Network Flagship Program
          </span>
          <h2 className="text-2xl font-black">1-on-1 Mentorship & Career Roadmap Hub</h2>
        </div>
      </div>

      {/* Sub-Navigation Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {subTabs.map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition ${
                active
                  ? 'bg-gradient-to-r from-[#7657F6] via-[#EC4899] to-[#FB923C] text-white shadow-lg shadow-[#7657F6]/20'
                  : 'bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 hover:border-[#7657F6]/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {subTab === 'discover' && (
        <MentorDiscoverySubView
          db={db}
          onSelectPerson={onSelectPerson}
          onToggleFavorite={onToggleFavorite}
          onOpenBookModal={onOpenBookModal}
          onSwitchToRequests={() => setSubTab('requests')}
        />
      )}

      {subTab === 'become' && (
        <BecomeMentorWizardSubView currentUser={currentUser} setDb={setDb} notify={notify} onDone={() => setSubTab('discover')} />
      )}

      {subTab === 'requests' && (
        <MentorshipRequestsSubView db={db} setDb={setDb} currentUser={currentUser} notify={notify} />
      )}

      {subTab === 'calendar' && (
        <SessionCalendarSubView db={db} setDb={setDb} onOpenBookModal={onOpenBookModal} notify={notify} />
      )}

      {subTab === 'workspace' && (
        <MentorMenteeWorkspaceSubView db={db} setDb={setDb} demoRole={demoRole} notify={notify} />
      )}

      {subTab === 'roadmap' && (
        <LearningRoadmapSubView db={db} setDb={setDb} notify={notify} />
      )}

      {subTab === 'reviews' && (
        <MentorRatingsSubView db={db} setDb={setDb} currentUser={currentUser} onReport={onReport} notify={notify} />
      )}
    </div>
  );
}

// 10A. Discover Mentors Sub-View
function MentorDiscoverySubView({ db, onSelectPerson, onToggleFavorite, onOpenBookModal, onSwitchToRequests }) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');

  const mentors = db.alumni.filter((a) => a.isMentor);
  const categories = ['All', ...Array.from(new Set(mentors.map((m) => m.mentorCategory)))];

  const filtered = mentors.filter((m) => {
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.company.toLowerCase().includes(q) ||
      m.skills.some((s) => s.toLowerCase().includes(q));
    const matchDept = deptFilter === 'All' || m.department === deptFilter;
    const matchCat = catFilter === 'All' || m.mentorCategory === catFilter;
    return matchQ && matchDept && matchCat;
  });

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search mentor name, skill, company..."
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800"
          />
        </div>
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800"
        >
          <option value="All">All BUBT Departments</option>
          {BUBT_DEPARTMENTS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c === 'All' ? 'All Expertise Tracks' : c}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((mentor) => {
          const isFav = db.favoriteIds.includes(mentor.id);
          return (
            <div key={mentor.id} className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:shadow-xl transition flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div onClick={() => onSelectPerson(mentor)} className="flex items-center gap-3 cursor-pointer">
                    <img src={mentor.avatar} alt={mentor.name} className="w-13 h-13 rounded-2xl" />
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="text-sm font-extrabold hover:text-[#7657F6]">{mentor.name}</h4>
                        <VerifiedPill label="Mentor" />
                      </div>
                      <p className="text-xs font-bold text-[#7657F6]">{mentor.profession}</p>
                      <p className="text-[11px] text-slate-500">{mentor.company} • {mentor.experience}</p>
                    </div>
                  </div>
                  <button onClick={() => onToggleFavorite(mentor)} className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                    <Star className={`w-4 h-4 ${isFav ? 'fill-[#FB923C] text-[#FB923C]' : 'text-slate-400'}`} />
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">{mentor.bio}</p>

                <div className="flex items-center justify-between text-[11px] p-2.5 rounded-xl bg-slate-50 dark:bg-[#111326]">
                  <span className="font-bold text-[#FB923C] flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#FB923C]" /> {mentor.rating} ({mentor.sessionsCompleted} sessions)
                  </span>
                  <span className="text-slate-500">{mentor.department} • Intake {mentor.intake}</span>
                </div>

                <p className="text-[11px] text-[#06B6D4] font-bold">🕒 {mentor.availability}</p>

                <div className="flex flex-wrap gap-1.5">
                  {mentor.skills.map((sk) => (
                    <span key={sk} className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-[#7657F6]/10 text-[#7657F6]">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => onOpenBookModal(mentor)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#EC4899] hover:opacity-95"
                >
                  Book 1-on-1 Session
                </button>
                <button
                  onClick={onSwitchToRequests}
                  className="px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:text-[#7657F6]"
                >
                  Request
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 10B. Become a Mentor 4-Step Wizard
function BecomeMentorWizardSubView({ currentUser, setDb, notify, onDone }) {
  const [step, setStep] = useState(1);
  const [statusSubmitted, setStatusSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: currentUser.name,
    dept: currentUser.department || 'CSE',
    intake: String(currentUser.intake || '38'),
    gradYear: '2021',
    company: 'Brain Station 23',
    jobTitle: 'Senior Software Engineer',
    experience: '5 yrs',
    linkedin: 'https://linkedin.com/in/bubt-mentor-demo',
    expertise: 'React, System Design, Technical Interviews',
    bio: 'Passionate about mentoring BUBT students with practical industry architecture & career roadmaps.',
    maxMentees: '4 mentees/month',
    availability: 'Sat & Tue • 8:30 PM - 10:00 PM BST'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMentor = {
      id: `ALM-M-${Date.now()}`,
      roleType: 'Alumni',
      name: form.fullName,
      studentId: '17182103099',
      email: 'mentor.demo@bubt-network.demo',
      department: form.dept,
      intake: Number(form.intake) || 38,
      graduationYear: Number(form.gradYear) || 2021,
      profession: form.jobTitle,
      company: form.company,
      location: 'Dhaka, Bangladesh',
      experience: form.experience,
      mentorCategory: 'Career & Tech',
      skills: form.expertise.split(',').map((s) => s.trim()).filter(Boolean),
      verified: true,
      isMentor: true,
      openToNetworking: true,
      mutualConnections: 12,
      connectionsCount: 180,
      rating: 5.0,
      sessionsCompleted: 1,
      availability: form.availability,
      avatar: getAvatarSvg(form.fullName, 5),
      coverGradient: GRADIENT_THEMES[2],
      bio: form.bio,
      linkedin: form.linkedin,
      github: 'https://github.com'
    };

    setDb((prev) => ({
      ...prev,
      alumni: [newMentor, ...prev.alumni],
      mentorApplications: [
        {
          id: `MAPP-${Date.now()}`,
          name: form.fullName,
          dept: `${form.dept} • Intake ${form.intake}`,
          company: form.company,
          role: form.jobTitle,
          expertise: form.expertise,
          status: 'Pending',
          appliedAt: new Date().toISOString().slice(0, 10)
        },
        ...prev.mentorApplications
      ]
    }));
    setStatusSubmitted(true);
    notify('Mentor Application Submitted!', 'Listed in Mentorship Directory & queued in Admin Review.');
  };

  if (statusSubmitted) {
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-[#34D399]/15 text-[#34D399] flex items-center justify-center mx-auto">
          <Award className="w-9 h-9" />
        </div>
        <h3 className="text-xl font-black">Mentor Profile Submitted!</h3>
        <p className="text-xs text-slate-500">
          Status: <strong className="text-[#FB923C]">Pending Admin Approval</strong> (Live preview active in Discover Mentors).
        </p>
        <button onClick={onDone} className="px-5 py-2.5 rounded-xl text-xs font-extrabold text-white bg-[#7657F6]">
          View Mentor Directory
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-black">Become a BUBT Alumni Mentor</h3>
          <p className="text-xs text-slate-500">Step {step} of 4 • Share your industry expertise with the next generation</p>
        </div>
        <div className="flex gap-1.5">
          {['1. Personal', '2. Career', '3. Mentorship', '4. Review'].map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setStep(idx + 1)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                step === idx + 1 ? 'bg-[#7657F6] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Full Name</label>
              <input type="text" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">BUBT Department</label>
              <select value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
                {BUBT_DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Intake</label>
              <input type="text" value={form.intake} onChange={(e) => setForm({ ...form, intake: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Graduation Year</label>
              <input type="text" value={form.gradYear} onChange={(e) => setForm({ ...form, gradYear: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Current Company</label>
              <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Job Title</label>
              <input type="text" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Years of Experience</label>
              <input type="text" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">LinkedIn URL</label>
              <input type="text" value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1">Mentorship Skills & Topics (comma-separated)</label>
              <input type="text" value={form.expertise} onChange={(e) => setForm({ ...form, expertise: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">Max Mentees Capacity</label>
                <input type="text" value={form.maxMentees} onChange={(e) => setForm({ ...form, maxMentees: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Weekly Availability Window</label>
                <input type="text" value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Mentoring Bio & Approach</label>
              <textarea rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#111326] space-y-2 text-xs">
            <p className="font-black text-[#7657F6] text-sm">Review Mentor Application Summary</p>
            <p><strong>Mentor:</strong> {form.fullName} ({form.dept} • Intake {form.intake})</p>
            <p><strong>Role:</strong> {form.jobTitle} at {form.company} ({form.experience})</p>
            <p><strong>Topics:</strong> {form.expertise}</p>
            <p><strong>Availability:</strong> {form.availability} ({form.maxMentees})</p>
          </div>
        )}

        <div className="flex justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
          {step > 1 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">
              Back
            </button>
          ) : (
            <div />
          )}
          {step < 4 ? (
            <button type="button" onClick={() => setStep(step + 1)} className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-[#7657F6]">
              Continue
            </button>
          ) : (
            <button type="submit" className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#EC4899]">
              Submit Mentor Profile
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

// 10C. Mentorship Requests Sub-View
function MentorshipRequestsSubView({ db, setDb, currentUser, notify }) {
  const mentors = db.alumni.filter((a) => a.isMentor);
  const [mentorId, setMentorId] = useState(mentors[0]?.id || 'ALM-1001');
  const [topic, setTopic] = useState('');
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('Intermediate');
  const [schedule, setSchedule] = useState('Saturdays 8:30 PM BST');

  const handleSendRequest = (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    const targetMentor = mentors.find((m) => m.id === mentorId) || mentors[0];
    const req = {
      id: `REQ-${Date.now()}`,
      studentName: currentUser.name,
      studentDept: `${currentUser.department} • Intake ${currentUser.intake}`,
      mentorId: targetMentor.id,
      mentorName: targetMentor.name,
      topic,
      goal: goal || 'Structured career & skill mentorship',
      level,
      schedule,
      status: 'Pending',
      date: new Date().toISOString().slice(0, 10)
    };
    setDb((prev) => ({ ...prev, mentorshipRequests: [req, ...prev.mentorshipRequests] }));
    setTopic('');
    setGoal('');
    notify('Mentorship Request Sent', `Sent request to ${targetMentor.name}.`);
  };

  const updateStatus = (reqId, status) => {
    setDb((prev) => ({
      ...prev,
      mentorshipRequests: prev.mentorshipRequests.map((r) => (r.id === reqId ? { ...r, status } : r))
    }));
    notify(`Request ${status}`, `Mentorship request updated to ${status}.`, 'info');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Request Mentorship Form */}
      <form onSubmit={handleSendRequest} className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-5 space-y-4 h-fit">
        <h3 className="text-base font-extrabold">Request 1-on-1 Mentorship</h3>
        <div>
          <label className="block text-xs font-bold mb-1">Select Verified Mentor</label>
          <select value={mentorId} onChange={(e) => setMentorId(e.target.value)} className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
            {mentors.map((m) => (
              <option key={m.id} value={m.id}>{m.name} ({m.company})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Mentorship Topic *</label>
          <input type="text" required value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g., Full-Stack React Architecture & CV Review" className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Target Learning Goal</label>
          <textarea rows={2} value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="What do you want to achieve in 4 weeks?" className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs font-bold mb-1">Current Skill Level</label>
            <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full px-2.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Preferred Schedule</label>
            <input type="text" value={schedule} onChange={(e) => setSchedule(e.target.value)} className="w-full px-2.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
          </div>
        </div>
        <button type="submit" className="w-full py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#4285F4]">
          Submit Request
        </button>
      </form>

      {/* Requests List */}
      <div className="lg:col-span-2 space-y-3">
        {db.mentorshipRequests.map((req) => (
          <div key={req.id} className="p-4 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-extrabold text-[#7657F6]">{req.studentName}</span>
                <span className="text-[11px] text-slate-400">→</span>
                <span className="text-xs font-extrabold">{req.mentorName}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  req.status === 'Accepted' || req.status === 'Completed'
                    ? 'bg-[#34D399]/15 text-[#34D399]'
                    : req.status === 'Rejected' || req.status === 'Cancelled'
                    ? 'bg-rose-500/15 text-rose-500'
                    : 'bg-[#FB923C]/15 text-[#FB923C]'
                }`}>
                  {req.status}
                </span>
              </div>
              <p className="text-xs font-bold">{req.topic}</p>
              <p className="text-[11px] text-slate-500">{req.level} • {req.schedule} • {req.date}</p>
            </div>
            <div className="flex items-center gap-1.5">
              {req.status === 'Pending' && (
                <>
                  <button onClick={() => updateStatus(req.id, 'Accepted')} className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-[#34D399] text-slate-900">
                    Accept
                  </button>
                  <button onClick={() => updateStatus(req.id, 'Rejected')} className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-rose-500/15 text-rose-500">
                    Decline
                  </button>
                </>
              )}
              {req.status === 'Accepted' && (
                <button onClick={() => updateStatus(req.id, 'Completed')} className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-[#06B6D4]/15 text-[#06B6D4]">
                  Mark Complete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 10D. Session Booking Calendar Sub-View
function SessionCalendarSubView({ db, setDb, onOpenBookModal, notify }) {
  const [selectedDate, setSelectedDate] = useState('2026-12-06');
  const [statusFilter, setStatusFilter] = useState('All');

  const decemberDays = Array.from({ length: 28 }, (_, i) => {
    const day = String(i + 1).padStart(2, '0');
    return `2026-12-${day}`;
  });

  const filteredSessions = db.mentorshipSessions.filter(
    (s) => statusFilter === 'All' || s.status === statusFilter
  );

  const handleSessionAction = (id, status) => {
    setDb((prev) => ({
      ...prev,
      mentorshipSessions: prev.mentorshipSessions.map((s) => (s.id === id ? { ...s, status } : s))
    }));
    notify(`Session ${status}`, `Updated session status to ${status}.`, 'info');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive December 2026 Mini Calendar */}
        <div className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">December 2026 Availability</h3>
            <button
              onClick={() => onOpenBookModal(db.alumni[0])}
              className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#7657F6] text-white"
            >
              + Book Slot
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px]">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <span key={d} className="font-bold text-slate-400 py-1">{d}</span>
            ))}
            {decemberDays.map((dateStr, idx) => {
              const hasSession = db.mentorshipSessions.some((s) => s.date === dateStr);
              const isSelected = selectedDate === dateStr;
              return (
                <button
                  key={dateStr}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`py-2 rounded-xl font-bold transition relative ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#7657F6] to-[#EC4899] text-white shadow'
                      : hasSession
                      ? 'bg-[#06B6D4]/15 text-[#06B6D4]'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {idx + 1}
                  {hasSession && <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] mx-auto block mt-0.5" />}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500">
            Selected Date: <strong>{selectedDate}</strong> • Highlighted dates have scheduled 1-on-1 sessions.
          </p>
        </div>

        {/* Sessions List */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-base font-extrabold">Scheduled 1-on-1 Sessions</h3>
            <div className="flex gap-1.5 text-xs font-bold">
              {['All', 'Confirmed', 'Completed', 'Rescheduled'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-xl ${
                    statusFilter === st ? 'bg-[#7657F6] text-white' : 'bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {filteredSessions.map((ses) => (
              <div key={ses.id} className="p-4 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-[#7657F6]">{ses.mentorName}</span>
                    <span className="text-[11px] text-slate-400">with {ses.menteeName}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      ses.status === 'Confirmed' ? 'bg-[#34D399]/15 text-[#34D399]' : 'bg-slate-100 dark:bg-slate-800'
                    }`}>
                      {ses.status}
                    </span>
                  </div>
                  <p className="text-xs font-bold">{ses.topic}</p>
                  <p className="text-[11px] text-slate-500">📅 {ses.date} • ⏰ {ses.slot} • 🔗 {ses.meetingLink}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => notify('Demo Meeting Room Launched', `Joined ${ses.meetingLink}`, 'info')}
                    className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#4285F4] text-white"
                  >
                    Join Room
                  </button>
                  {ses.status === 'Confirmed' && (
                    <button
                      onClick={() => handleSessionAction(ses.id, 'Rescheduled')}
                      className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800"
                    >
                      Reschedule
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 10E. Mentor & Mentee Workspace Sub-View
function MentorMenteeWorkspaceSubView({ db, setDb, demoRole, notify }) {
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setDb((prev) => ({
      ...prev,
      menteeTasks: [
        {
          id: `MT-${Date.now()}`,
          title: newTaskTitle.trim(),
          due: '2026-12-15',
          mentor: 'Tanvir Ahmed Chowdhury',
          done: false
        },
        ...prev.menteeTasks
      ]
    }));
    setNewTaskTitle('');
    notify('Mentorship Task Assigned', 'Added to active learning tracker.');
  };

  const toggleTask = (id) => {
    setDb((prev) => ({
      ...prev,
      menteeTasks: prev.menteeTasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    }));
  };

  const updateGoalProgress = (id, progress) => {
    setDb((prev) => ({
      ...prev,
      learningGoals: prev.learningGoals.map((g) => (g.id === id ? { ...g, progress: Number(progress) } : g))
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Learning Goals & Progress Rings (5 cols) */}
      <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase text-[#06B6D4]">
              {demoRole === 'Mentor' ? 'Mentor Overview' : 'Mentee Progress'}
            </span>
            <h3 className="text-lg font-extrabold">Learning Goals & Milestones</h3>
          </div>
        </div>

        <div className="space-y-4">
          {db.learningGoals.map((g) => (
            <div key={g.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-[#111326] space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold">{g.title}</p>
                  <p className="text-[11px] text-slate-500">Target: {g.targetDate}</p>
                </div>
                <ProgressRing percentage={g.progress} size={50} strokeWidth={5} color="#7657F6" />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={g.progress}
                onChange={(e) => updateGoalProgress(g.id, e.target.value)}
                className="w-full accent-[#7657F6] cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right: Assigned Tasks & Mentor Feedback (7 cols) */}
      <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold">Mentorship Action Items & Tasks</h3>
          <span className="text-xs font-bold text-[#34D399]">
            {db.menteeTasks.filter((t) => t.done).length} / {db.menteeTasks.length} Completed
          </span>
        </div>

        <form onSubmit={addTask} className="flex gap-2">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Assign or add a new mentorship task..."
            className="flex-1 px-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800"
          />
          <button type="submit" className="px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-[#7657F6]">
            + Add Task
          </button>
        </form>

        <div className="space-y-2.5">
          {db.menteeTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition"
            >
              <div className="flex items-center gap-3">
                {task.done ? (
                  <CheckSquare className="w-5 h-5 text-[#34D399] flex-shrink-0" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 flex-shrink-0" />
                )}
                <div>
                  <p className={`text-xs font-bold ${task.done ? 'line-through text-slate-400' : ''}`}>
                    {task.title}
                  </p>
                  <p className="text-[11px] text-slate-500">Mentor: {task.mentor} • Due {task.due}</p>
                </div>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                task.done ? 'bg-[#34D399]/15 text-[#34D399]' : 'bg-[#FB923C]/15 text-[#FB923C]'
              }`}>
                {task.done ? 'Completed' : 'In Progress'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 10F. Career & Skill Learning Roadmap Builder Sub-View
function LearningRoadmapSubView({ db, setDb, notify }) {
  const [activeRmId, setActiveRmId] = useState(db.roadmaps[0]?.id || 'RM-1');
  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');
  const [newRoadmapTitle, setNewRoadmapTitle] = useState('');

  const roadmap = db.roadmaps.find((r) => r.id === activeRmId) || db.roadmaps[0];

  const allTasks = roadmap.milestones.flatMap((m) => m.tasks);
  const completedTasks = allTasks.filter((t) => t.done).length;
  const pct = allTasks.length ? Math.round((completedTasks / allTasks.length) * 100) : 0;

  const toggleRoadmapTask = (msId, taskId) => {
    setDb((prev) => ({
      ...prev,
      roadmaps: prev.roadmaps.map((rm) => {
        if (rm.id !== roadmap.id) return rm;
        return {
          ...rm,
          milestones: rm.milestones.map((ms) => {
            if (ms.id !== msId) return ms;
            const updatedTasks = ms.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
            return { ...ms, tasks: updatedTasks, completed: updatedTasks.every((t) => t.done) };
          })
        };
      })
    }));
  };

  const addMilestone = (e) => {
    e.preventDefault();
    if (!newMilestoneTitle.trim()) return;
    const newMs = {
      id: `MS-${Date.now()}`,
      title: newMilestoneTitle.trim(),
      completed: false,
      tasks: [{ id: `TSK-${Date.now()}`, title: 'Complete hands-on implementation & mentor review', done: false }]
    };
    setDb((prev) => ({
      ...prev,
      roadmaps: prev.roadmaps.map((rm) =>
        rm.id === roadmap.id ? { ...rm, milestones: [...rm.milestones, newMs] } : rm
      )
    }));
    setNewMilestoneTitle('');
    notify('Milestone Added', 'Added new milestone to your learning roadmap.');
  };

  const createCustomRoadmap = (e) => {
    e.preventDefault();
    if (!newRoadmapTitle.trim()) return;
    const created = {
      id: `RM-${Date.now()}`,
      title: newRoadmapTitle.trim(),
      mentorName: 'Tanvir Ahmed Chowdhury',
      targetRole: 'Custom Career Track',
      mentorComment: 'Custom roadmap initialized! Add weekly milestones and track your progress.',
      milestones: [
        {
          id: `MS-INIT-${Date.now()}`,
          title: 'Milestone 1: Core Foundations & Environment Setup',
          completed: false,
          tasks: [{ id: `T-INIT-${Date.now()}`, title: 'Complete initial project scaffold & documentation', done: false }]
        }
      ]
    };
    setDb((prev) => ({ ...prev, roadmaps: [...prev.roadmaps, created] }));
    setActiveRmId(created.id);
    setNewRoadmapTitle('');
    notify('Custom Roadmap Created', created.title);
  };

  return (
    <div className="space-y-6">
      {/* Roadmap Selector & Creator */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2 flex-wrap">
          {db.roadmaps.map((rm) => (
            <button
              key={rm.id}
              onClick={() => setActiveRmId(rm.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition ${
                roadmap.id === rm.id
                  ? 'bg-[#7657F6] text-white shadow'
                  : 'bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800'
              }`}
            >
              {rm.title}
            </button>
          ))}
        </div>

        <form onSubmit={createCustomRoadmap} className="flex gap-2">
          <input
            type="text"
            value={newRoadmapTitle}
            onChange={(e) => setNewRoadmapTitle(e.target.value)}
            placeholder="New custom roadmap title..."
            className="px-3.5 py-2 rounded-xl text-xs bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800"
          />
          <button type="submit" className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-[#06B6D4] text-slate-900">
            + Create Roadmap
          </button>
        </form>
      </div>

      {/* Roadmap Header Banner */}
      <div className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#7657F6]/15 text-[#7657F6]">
            Target: {roadmap.targetRole} • Mentor: {roadmap.mentorName}
          </span>
          <h3 className="text-xl font-black">{roadmap.title}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#111326] p-3 rounded-xl border-l-4 border-[#34D399]">
            💬 <strong>Mentor Note:</strong> {roadmap.mentorComment}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <ProgressRing percentage={pct} size={74} strokeWidth={7} color="#34D399" />
          <div>
            <p className="text-sm font-black">{completedTasks} / {allTasks.length} Tasks</p>
            <p className="text-xs text-[#34D399] font-bold">
              {pct === 100 ? '🏆 Roadmap Mastered!' : 'On Track'}
            </p>
          </div>
        </div>
      </div>

      {/* Milestones Timeline */}
      <div className="space-y-4">
        {roadmap.milestones.map((ms) => (
          <div key={ms.id} className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${ms.completed ? 'bg-[#34D399]' : 'bg-[#7657F6]'}`} />
                {ms.title}
              </h4>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                ms.completed ? 'bg-[#34D399]/15 text-[#34D399]' : 'bg-[#7657F6]/15 text-[#7657F6]'
              }`}>
                {ms.completed ? 'Milestone Unlocked ✓' : 'In Progress'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {ms.tasks.map((tsk) => (
                <button
                  key={tsk.id}
                  onClick={() => toggleRoadmapTask(ms.id, tsk.id)}
                  className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#111326] text-left hover:border-[#7657F6]/40 border border-transparent transition"
                >
                  {tsk.done ? (
                    <CheckSquare className="w-4 h-4 text-[#34D399] flex-shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  )}
                  <span className={`text-xs font-semibold ${tsk.done ? 'line-through text-slate-400' : ''}`}>
                    {tsk.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Add Milestone Form */}
        <form onSubmit={addMilestone} className="flex gap-2">
          <input
            type="text"
            value={newMilestoneTitle}
            onChange={(e) => setNewMilestoneTitle(e.target.value)}
            placeholder="Add a new milestone to this roadmap..."
            className="flex-1 px-4 py-2.5 rounded-2xl text-xs bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800"
          />
          <button type="submit" className="px-5 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-[#7657F6]">
            + Add Milestone
          </button>
        </form>
      </div>
    </div>
  );
}

// 10G. Mentor Ratings & Reviews Sub-View
function MentorRatingsSubView({ db, setDb, currentUser, onReport, notify }) {
  const completedMentors = db.mentorshipSessions.filter((s) => s.status === 'Completed');
  const [selectedMentorName, setSelectedMentorName] = useState(completedMentors[0]?.mentorName || 'Tanvir Ahmed Chowdhury');
  const [overall, setOverall] = useState(5);
  const [comment, setComment] = useState('');

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    const rev = {
      id: `REV-${Date.now()}`,
      mentorId: 'ALM-1001',
      mentorName: selectedMentorName,
      reviewer: `${currentUser.name} (${currentUser.department} Intake ${currentUser.intake})`,
      overall: Number(overall),
      communication: 5,
      knowledge: 5,
      helpfulness: 5,
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10)
    };
    setDb((prev) => ({ ...prev, mentorReviews: [rev, ...prev.mentorReviews] }));
    setComment('');
    notify('Mentor Review Published', `Submitted ${overall}-star review for ${selectedMentorName}.`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form onSubmit={handleAddReview} className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-5 space-y-4 h-fit">
        <h3 className="text-base font-extrabold">Rate Completed Mentorship Session</h3>
        <p className="text-[11px] text-slate-500">Only mentors from completed sessions are eligible for verified reviews.</p>
        <div>
          <label className="block text-xs font-bold mb-1">Completed Session Mentor</label>
          <select value={selectedMentorName} onChange={(e) => setSelectedMentorName(e.target.value)} className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
            {Array.from(new Set(completedMentors.map((c) => c.mentorName))).map((mName) => (
              <option key={mName} value={mName}>{mName}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Overall Star Rating (1–5)</label>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                type="button"
                key={num}
                onClick={() => setOverall(num)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                  overall >= num ? 'bg-[#FB923C] text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                {num} ★
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Written Feedback *</label>
          <textarea rows={3} required value={comment} onChange={(e) => setComment(e.target.value)} placeholder="How did this mentor help your career or project?" className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <button type="submit" className="w-full py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#FB923C] to-[#EC4899]">
          Submit Verified Review
        </button>
      </form>

      <div className="lg:col-span-2 space-y-3">
        {db.mentorReviews.map((rev) => (
          <div key={rev.id} className="p-5 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-extrabold">{rev.mentorName}</h4>
                <p className="text-[11px] text-slate-500">Reviewed by {rev.reviewer} • {rev.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-xl bg-[#FB923C]/15 text-[#FB923C] text-xs font-black">
                  {'★'.repeat(rev.overall)} ({rev.overall}.0)
                </span>
                <button
                  onClick={() => onReport({ authorName: rev.reviewer, content: rev.comment })}
                  title="Flag Review"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500"
                >
                  <Flag className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">"{rev.comment}"</p>
            <div className="flex gap-3 text-[10px] font-bold text-slate-400 pt-1">
              <span>Communication: {rev.communication}/5</span>
              <span>Knowledge: {rev.knowledge}/5</span>
              <span>Helpfulness: {rev.helpfulness}/5</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 11. VIEW 7: CAREER & COLLABORATION BOARD (20 JOBS + CO-FOUNDER/TEAM BOARD)
// ============================================================================

function CareerCollaborationView({
  db,
  setDb,
  onApplyJob,
  onOpenPostJob,
  onOpenCreateCollab,
  notify
}) {
  const [section, setSection] = useState('jobs'); // 'jobs' | 'collaborations' | 'saved' | 'applications'
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const filteredJobs = db.jobs.filter((j) => {
    const q = search.trim().toLowerCase();
    const matchQ = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.skills.some((s) => s.toLowerCase().includes(q));
    const matchType = typeFilter === 'All' || j.type === typeFilter;
    const matchSaved = section !== 'saved' || db.savedJobIds.includes(j.id);
    return matchQ && matchType && matchSaved;
  });

  const toggleSaveJob = (job) => {
    const exists = db.savedJobIds.includes(job.id);
    setDb((prev) => ({
      ...prev,
      savedJobIds: exists ? prev.savedJobIds.filter((id) => id !== job.id) : [...prev.savedJobIds, job.id]
    }));
    notify(exists ? 'Removed Saved Job' : 'Job Bookmarked', job.title, 'info');
  };

  const applyToCollaboration = (collabId) => {
    setDb((prev) => ({
      ...prev,
      collaborations: prev.collaborations.map((c) =>
        c.id === collabId
          ? {
              ...c,
              applicants: [
                ...c.applicants,
                { id: `CA-${Date.now()}`, name: 'Arafat Hossain (You)', note: 'Interested in collaborating on this project!', status: 'Pending' }
              ]
            }
          : c
      )
    }));
    notify('Collaboration Request Sent', 'Your interest has been shared with the project creator.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">Career & Collaboration Board</h2>
          <p className="text-xs text-slate-500">Alumni job referrals, paid internships, startup co-founders & research teammates</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex p-1 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button onClick={() => setSection('jobs')} className={`px-3.5 py-1.5 rounded-xl ${section === 'jobs' ? 'bg-[#7657F6] text-white' : ''}`}>
              Jobs ({db.jobs.length})
            </button>
            <button onClick={() => setSection('collaborations')} className={`px-3.5 py-1.5 rounded-xl ${section === 'collaborations' ? 'bg-[#EC4899] text-white' : ''}`}>
              Collaborations ({db.collaborations.length})
            </button>
            <button onClick={() => setSection('saved')} className={`px-3.5 py-1.5 rounded-xl ${section === 'saved' ? 'bg-[#7657F6] text-white' : ''}`}>
              Saved ({db.savedJobIds.length})
            </button>
            <button onClick={() => setSection('applications')} className={`px-3.5 py-1.5 rounded-xl ${section === 'applications' ? 'bg-[#7657F6] text-white' : ''}`}>
              Applied ({db.jobApplications.length})
            </button>
          </div>
          <button
            onClick={section === 'collaborations' ? onOpenCreateCollab : onOpenPostJob}
            className="px-4 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#4285F4] flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> {section === 'collaborations' ? 'Post Collaboration' : 'Post Job'}
          </button>
        </div>
      </div>

      {section === 'collaborations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {db.collaborations.map((col) => (
            <div key={col.id} className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#EC4899]/15 text-[#EC4899]">
                    {col.category}
                  </span>
                  <h3 className="text-base font-extrabold mt-1.5">{col.title}</h3>
                  <p className="text-xs text-slate-500">Posted by {col.author} • {col.commitment}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{col.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {col.skillsNeeded.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-[#7657F6]/10 text-[#7657F6]">
                    {s}
                  </span>
                ))}
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">{col.applicants.length} interested teammates</span>
                <button
                  onClick={() => applyToCollaboration(col.id)}
                  className="px-4 py-2 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#EC4899] to-[#FB923C]"
                >
                  Apply to Collaborate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {section === 'applications' && (
        <div className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <h3 className="text-base font-extrabold">Your Job & Internship Applications</h3>
          {db.jobApplications.map((app) => (
            <div key={app.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-[#111326] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-extrabold">{app.title}</h4>
                <p className="text-xs text-[#7657F6] font-bold">{app.company} • Applied {app.date}</p>
                <p className="text-[11px] text-slate-500">Resume: {app.resume}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#34D399]/15 text-[#34D399]">
                {app.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {(section === 'jobs' || section === 'saved') && (
        <>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search role, company, or tech stack..."
                className="w-full pl-9 pr-3 py-2.5 rounded-2xl text-xs bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800"
              />
            </div>
            <div className="flex gap-1.5">
              {['All', 'Full-time', 'Internship', 'Contract'].map((tp) => (
                <button
                  key={tp}
                  onClick={() => setTypeFilter(tp)}
                  className={`px-3.5 py-2 rounded-2xl text-xs font-bold ${
                    typeFilter === tp ? 'bg-[#7657F6] text-white' : 'bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {tp}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJobs.map((job) => {
              const isSaved = db.savedJobIds.includes(job.id);
              const applied = db.jobApplications.some((a) => a.jobId === job.id);
              return (
                <div key={job.id} className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:shadow-xl transition flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold bg-[#06B6D4]/15 text-[#06B6D4]">
                          {job.type} • {job.cat}
                        </span>
                        <h3 className="text-base font-extrabold mt-1">{job.title}</h3>
                        <p className="text-xs font-bold text-[#7657F6]">{job.company} • {job.loc}</p>
                      </div>
                      <button onClick={() => toggleSaveJob(job)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#7657F6] text-[#7657F6]' : 'text-slate-400'}`} />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{job.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {job.skills.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="text-[11px]">
                      <p className="font-extrabold">{job.salary}</p>
                      <p className="text-slate-400">Ref: {job.ref} • Due {job.deadline}</p>
                    </div>
                    <button
                      disabled={applied}
                      onClick={() => onApplyJob(job)}
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold ${
                        applied ? 'bg-[#34D399]/15 text-[#34D399]' : 'bg-gradient-to-r from-[#7657F6] to-[#4285F4] text-white'
                      }`}
                    >
                      {applied ? 'Applied ✓' : 'Apply Now'}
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
// 12. VIEW 8: ACTIVITY FEED & KNOWLEDGE STREAM
// ============================================================================

function ActivityFeedView({ db, setDb, currentUser, onOpenCreatePost, onReport, notify }) {
  const [catFilter, setCatFilter] = useState('All');
  const [commentInputs, setCommentInputs] = useState({});

  const categories = ['All', 'Career', 'Technology', 'Research', 'Startup', 'Achievement', 'Academic', 'Project'];

  const filteredPosts = db.posts.filter((p) => catFilter === 'All' || p.category === catFilter);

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
    notify('Bookmark Saved', 'Updated bookmarked posts.', 'info');
  };

  const addComment = (postId) => {
    const val = (commentInputs[postId] || '').trim();
    if (!val) return;
    setDb((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: `CM-${Date.now()}`, author: `${currentUser.name} (${currentUser.roleType})`, text: val, time: 'Just now' }
              ]
            }
          : p
      )
    }));
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">Activity Feed & Knowledge Stream</h2>
          <p className="text-xs text-slate-500">Career milestones, research insights, project showcases & alumni advice</p>
        </div>
        <button
          onClick={onOpenCreatePost}
          className="px-4 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] via-[#4285F4] to-[#EC4899] flex items-center gap-1.5 shadow-md"
        >
          <Plus className="w-4 h-4" /> Share Update
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCatFilter(c)}
            className={`px-3.5 py-1.5 rounded-2xl text-xs font-bold whitespace-nowrap ${
              catFilter === c ? 'bg-[#7657F6] text-white' : 'bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div key={post.id} className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={post.authorAvatar} alt={post.authorName} className="w-11 h-11 rounded-2xl" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-extrabold">{post.authorName}</h4>
                    {post.verified && <VerifiedPill label="Verified" />}
                  </div>
                  <p className="text-xs text-slate-500">{post.authorRole} • {post.timeAgo}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-xl text-[10px] font-extrabold bg-[#7657F6]/10 text-[#7657F6]">
                  {post.category}
                </span>
                <button onClick={() => onReport(post)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500">
                  <Flag className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              {post.title && <h3 className="text-base font-extrabold">{post.title}</h3>}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{post.content}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {post.hashtags.map((t) => (
                <span key={t} className="text-xs font-bold text-[#4285F4]">{t}</span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-1.5 font-extrabold ${
                    post.likedByMe ? 'text-[#EC4899]' : 'text-slate-500 hover:text-[#EC4899]'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 ${post.likedByMe ? 'fill-[#EC4899]' : ''}`} />
                  <span>{post.likes} Likes</span>
                </button>
                <span className="text-slate-500 font-bold">{post.comments.length} Comments</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleBookmark(post.id)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Bookmark className={`w-4 h-4 ${post.bookmarked ? 'fill-[#FB923C] text-[#FB923C]' : 'text-slate-400'}`} />
                </button>
                <button onClick={() => notify('Post Link Copied', `https://bubt-network.demo/feed/${post.id}`, 'info')} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Share2 className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="space-y-2 bg-slate-50 dark:bg-[#111326] p-3.5 rounded-2xl">
              {post.comments.map((c) => (
                <div key={c.id} className="text-xs">
                  <span className="font-extrabold">{c.author}: </span>
                  <span className="text-slate-600 dark:text-slate-300">{c.text}</span>
                </div>
              ))}
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && addComment(post.id)}
                  placeholder="Write a comment..."
                  className="flex-1 px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800"
                />
                <button onClick={() => addComment(post.id)} className="px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-[#7657F6] text-white">
                  Post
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
// 13. VIEW 9: EVENTS & NETWORKING SESSIONS HUB (10 SEEDED EVENTS)
// ============================================================================

function EventsHubView({ db, setDb, onOpenPass, onOpenFeedback, notify }) {
  const [filter, setFilter] = useState('All');

  const toggleRsvp = (evt) => {
    const next = !evt.isRegistered;
    setDb((prev) => ({
      ...prev,
      events: prev.events.map((e) =>
        e.id === evt.id
          ? { ...e, isRegistered: next, registeredCount: next ? e.registeredCount + 1 : e.registeredCount - 1 }
          : e
      )
    }));
    notify(next ? 'Event RSVP Confirmed!' : 'RSVP Cancelled', evt.title, next ? 'success' : 'info');
  };

  const toggleCheckIn = (evtId) => {
    setDb((prev) => ({
      ...prev,
      events: prev.events.map((e) => (e.id === evtId ? { ...e, checkedIn: true } : e))
    }));
    notify('Checked In!', 'Digital QR check-in recorded for this event.');
  };

  const filtered = db.events.filter((e) =>
    filter === 'All' ? true : filter === 'Registered' ? e.isRegistered : e.category === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">Networking Events, Workshops & Reunions</h2>
          <p className="text-xs text-slate-500">RSVP for campus bootcamps, alumni mixers, and download your Digital QR Pass</p>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {['All', 'Registered', 'Alumni Reunion', 'Career Workshop', 'Startup & Tech', 'Tech Seminar'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-2xl text-xs font-bold ${
                filter === f ? 'bg-[#7657F6] text-white' : 'bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((evt) => (
          <div key={evt.id} className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs flex flex-col justify-between">
            <div>
              <div className={`h-24 bg-gradient-to-r ${evt.gradient} p-5 flex items-start justify-between text-white`}>
                <span className="px-2.5 py-1 rounded-xl bg-black/25 text-[11px] font-extrabold">{evt.category}</span>
                <span className="px-2.5 py-1 rounded-xl bg-white/20 text-[11px] font-black">{evt.badge}</span>
              </div>
              <div className="p-5 space-y-2.5">
                <h3 className="text-base font-extrabold">{evt.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{evt.desc}</p>
                <div className="text-xs text-slate-500 space-y-1 pt-1">
                  <p>📅 {evt.date} • {evt.time}</p>
                  <p>📍 {evt.venue}</p>
                </div>
              </div>
            </div>

            <div className="px-5 py-4 bg-slate-50/70 dark:bg-[#111326]/60 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500">
                {evt.registeredCount}/{evt.seats} seats
              </span>
              <div className="flex items-center gap-1.5">
                {evt.isRegistered && (
                  <>
                    <button onClick={() => onOpenPass(evt)} className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#06B6D4] text-slate-900">
                      QR Pass
                    </button>
                    {!evt.checkedIn ? (
                      <button onClick={() => toggleCheckIn(evt.id)} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#34D399]/15 text-[#34D399]">
                        Check-In
                      </button>
                    ) : (
                      <button onClick={() => onOpenFeedback(evt)} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FB923C]/15 text-[#FB923C]">
                        Rate Event
                      </button>
                    )}
                  </>
                )}
                <button
                  onClick={() => toggleRsvp(evt)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-extrabold ${
                    evt.isRegistered ? 'bg-rose-500/15 text-rose-500' : 'bg-[#7657F6] text-white'
                  }`}
                >
                  {evt.isRegistered ? 'Cancel' : 'RSVP Free'}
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
// 14. VIEW 10: NOTIFICATIONS CENTER
// ============================================================================

function NotificationsView({ db, setDb, notify }) {
  const [filter, setFilter] = useState('all');

  const markAllRead = () => {
    setDb((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true }))
    }));
    notify('All Caught Up!', 'Marked all notifications as read.', 'info');
  };

  const filtered = db.notifications.filter((n) => (filter === 'all' ? true : filter === 'unread' ? !n.read : n.type === filter));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">Notifications & Activity Alerts</h2>
          <p className="text-xs text-slate-500">Mentorship acceptances, connection invites, job referrals & event reminders</p>
        </div>
        <button onClick={markAllRead} className="px-4 py-2 rounded-2xl text-xs font-extrabold text-white bg-[#7657F6]">
          Mark All Read
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all', 'unread', 'connection', 'mentorship', 'job', 'message', 'event'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-2xl text-xs font-bold capitalize ${
              filter === f ? 'bg-[#7657F6] text-white' : 'bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800'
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
                notifications: prev.notifications.map((it) => (it.id === n.id ? { ...it, read: true } : it))
              }))
            }
            className={`p-4 rounded-2xl border flex items-start justify-between gap-4 cursor-pointer transition ${
              n.read
                ? 'bg-white dark:bg-[#191C36] border-slate-200 dark:border-slate-800'
                : 'bg-[#7657F6]/10 border-[#7657F6]/30'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                {!n.read && <span className="w-2 h-2 rounded-full bg-[#EC4899]" />}
                <h4 className="text-sm font-extrabold">{n.title}</h4>
                <span className="text-[11px] text-slate-400">• {n.time}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{n.desc}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setDb((prev) => ({ ...prev, notifications: prev.notifications.filter((it) => it.id !== n.id) }));
              }}
              className="p-1.5 text-slate-400 hover:text-rose-500"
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
// 15. VIEW 11: USER PROFILE & PORTFOLIO SHOWCASE
// ============================================================================

function UserProfileView({ currentUser, profileCompletion, db, onOpenEdit, onResetDemo }) {
  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className={`h-40 bg-gradient-to-r ${currentUser.coverGradient || GRADIENT_THEMES[0]} relative`}>
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-24 h-24 rounded-3xl border-4 border-white dark:border-[#191C36] shadow-xl absolute -bottom-10 left-8"
          />
        </div>

        <div className="pt-14 px-8 pb-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-2xl font-black">{currentUser.name}</h2>
                <VerifiedPill label={currentUser.roleBadge} size="sm" />
              </div>
              <p className="text-sm font-extrabold text-[#7657F6] mt-0.5">
                {currentUser.profession} • {currentUser.company}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {DEPT_FULL_NAMES[currentUser.department] || currentUser.department} • Intake {currentUser.intake} • {currentUser.location}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <ProgressRing percentage={profileCompletion} size={56} strokeWidth={5} color="#34D399" />
              <button
                onClick={onOpenEdit}
                className="px-4 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#4285F4] flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Profile
              </button>
              <button
                onClick={onResetDemo}
                className="px-3.5 py-2.5 rounded-2xl text-xs font-bold bg-rose-500/10 text-rose-500"
              >
                Reset Demo
              </button>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {currentUser.bio}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#111326] space-y-2">
              <h4 className="text-xs font-black uppercase text-slate-400">Skills & Tech Stack</h4>
              <div className="flex flex-wrap gap-1.5">
                {(currentUser.skills || []).map((sk) => (
                  <span key={sk} className="px-2.5 py-1 rounded-xl text-xs font-bold bg-[#7657F6]/15 text-[#7657F6]">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#111326] space-y-2">
              <h4 className="text-xs font-black uppercase text-slate-400">Featured Portfolio Projects</h4>
              <p className="text-xs font-extrabold">🚀 BUBT Campus Transit & Shuttle Tracker</p>
              <p className="text-[11px] text-slate-500">React, TypeScript, Tailwind CSS & Real-time Route Maps</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#111326] space-y-2">
              <h4 className="text-xs font-black uppercase text-slate-400">Network Milestones</h4>
              <p className="text-xs font-bold">• {db.connectedIds.length} Verified Connections</p>
              <p className="text-xs font-bold">• {db.mentorshipSessions.length} Mentorship Sessions</p>
              <p className="text-xs font-bold">• {db.groups.filter((g) => g.joined).length} Community Groups Joined</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 16. VIEW 12: ADMIN & MODERATION DEMO (ANALYTICS, MENTOR APPROVALS, LOGS)
// ============================================================================

function AdminModerationView({ db, setDb, allMembers, notify }) {
  const [tab, setTab] = useState('mentors'); // 'mentors' | 'analytics' | 'reports' | 'logs'

  const chartData = [
    { month: 'Jul', connections: 1420, sessions: 185 },
    { month: 'Aug', connections: 1890, sessions: 240 },
    { month: 'Sep', connections: 2450, sessions: 310 },
    { month: 'Oct', connections: 3120, sessions: 395 },
    { month: 'Nov', connections: 3890 + db.connectedIds.length, sessions: 480 + db.mentorshipSessions.length }
  ];

  const handleMentorDecision = (app, decision) => {
    setDb((prev) => ({
      ...prev,
      mentorApplications: prev.mentorApplications.map((m) => (m.id === app.id ? { ...m, status: decision } : m)),
      activityLogs: [
        { id: `LOG-${Date.now()}`, action: `Mentor application for ${app.name} marked ${decision}`, actor: 'Demo Admin', time: 'Just now' },
        ...prev.activityLogs
      ]
    }));
    notify(`Mentor ${decision}`, `${app.name} updated to ${decision}.`, decision === 'Approved' ? 'success' : 'warning');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">Admin & Community Moderation (Demo)</h2>
          <p className="text-xs text-slate-500">Approve mentor applications, inspect growth charts, moderate reports & view activity logs</p>
        </div>
        <div className="flex gap-1.5 p-1 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button onClick={() => setTab('mentors')} className={`px-3.5 py-1.5 rounded-xl ${tab === 'mentors' ? 'bg-[#7657F6] text-white' : ''}`}>
            Mentor Approvals ({db.mentorApplications.length})
          </button>
          <button onClick={() => setTab('analytics')} className={`px-3.5 py-1.5 rounded-xl ${tab === 'analytics' ? 'bg-[#7657F6] text-white' : ''}`}>
            Analytics
          </button>
          <button onClick={() => setTab('reports')} className={`px-3.5 py-1.5 rounded-xl ${tab === 'reports' ? 'bg-[#7657F6] text-white' : ''}`}>
            Reports ({db.reports.length})
          </button>
          <button onClick={() => setTab('logs')} className={`px-3.5 py-1.5 rounded-xl ${tab === 'logs' ? 'bg-[#7657F6] text-white' : ''}`}>
            Audit Logs
          </button>
        </div>
      </div>

      {tab === 'mentors' && (
        <div className="space-y-3">
          {db.mentorApplications.map((app) => (
            <div key={app.id} className="p-5 rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-extrabold">{app.name}</h4>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    app.status === 'Approved' ? 'bg-[#34D399]/15 text-[#34D399]' : app.status === 'Rejected' ? 'bg-rose-500/15 text-rose-500' : 'bg-[#FB923C]/15 text-[#FB923C]'
                  }`}>
                    {app.status}
                  </span>
                </div>
                <p className="text-xs text-[#7657F6] font-bold">{app.role} @ {app.company} ({app.dept})</p>
                <p className="text-[11px] text-slate-500">Expertise: {app.expertise} • Applied {app.appliedAt}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleMentorDecision(app, 'Approved')} className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-[#34D399] text-slate-900">
                  Approve Mentor
                </button>
                <button onClick={() => handleMentorDecision(app, 'Rejected')} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-500/15 text-rose-500">
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'analytics' && (
        <div className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h3 className="text-base font-extrabold">BUBT Network Growth & Mentorship Sessions (Fictional Demo Metrics)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="connGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7657F6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#7657F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="sesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EC4899" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#EC4899" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <RechartsTooltip />
                <Area type="monotone" dataKey="connections" name="Active Connections" stroke="#7657F6" fillOpacity={1} fill="url(#connGrad)" />
                <Area type="monotone" dataKey="sessions" name="Mentorship Sessions" stroke="#EC4899" fillOpacity={1} fill="url(#sesGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {tab === 'reports' && (
        <div className="space-y-3">
          {db.reports.map((rep) => (
            <div key={rep.id} className="p-4 rounded-2xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-500">{rep.type}</span>
                <p className="text-xs font-extrabold mt-1">{rep.summary}</p>
                <p className="text-[11px] text-slate-500">Flagged by {rep.reportedBy} • {rep.date}</p>
              </div>
              <button
                onClick={() => {
                  setDb((prev) => ({
                    ...prev,
                    reports: prev.reports.map((r) => (r.id === rep.id ? { ...r, status: 'Resolved' } : r))
                  }));
                  notify('Report Resolved', 'Moderation queue updated.', 'info');
                }}
                className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-[#7657F6] text-white"
              >
                {rep.status === 'Resolved' ? 'Resolved ✓' : 'Resolve'}
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === 'logs' && (
        <div className="rounded-3xl bg-white dark:bg-[#191C36] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <h3 className="text-base font-extrabold">Admin & Moderation Activity Log</h3>
          {db.activityLogs.map((log) => (
            <div key={log.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#111326] flex items-center justify-between text-xs">
              <span className="font-semibold">{log.action}</span>
              <span className="text-slate-400">{log.actor} • {log.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 17. MODAL DIALOG COMPONENTS
// ============================================================================

function BookSessionModal({ mentor, existingSessions, onClose, onSubmit }) {
  const [date, setDate] = useState('2026-12-06');
  const [slot, setSlot] = useState('08:30 PM BST');
  const [topic, setTopic] = useState('Career Roadmap & Portfolio Review');

  if (!mentor) return null;

  const hasConflict = existingSessions.some(
    (s) => s.mentorId === mentor.id && s.date === date && s.slot === slot && s.status !== 'Cancelled'
  );

  return (
    <Modal isOpen={!!mentor} onClose={onClose} title={`Book 1-on-1 Session with ${mentor.name}`} subtitle={`${mentor.profession} @ ${mentor.company}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (hasConflict) return;
          onSubmit({
            id: `SES-${Date.now()}`,
            mentorId: mentor.id,
            mentorName: mentor.name,
            menteeName: 'Arafat Hossain',
            topic,
            date,
            slot,
            status: 'Confirmed',
            meetingLink: `https://meet.bubt-network.demo/room-${Math.floor(100 + Math.random() * 899)}`,
            notes: 'Scheduled via BUBT Network Mentorship Hub.'
          });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold mb-1">Session Focus Topic</label>
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
            <option>Career Roadmap & Portfolio Review</option>
            <option>Mock Technical / Product Interview</option>
            <option>Final Year Thesis & Research Review</option>
            <option>Higher Studies & Scholarship Guidance</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Select Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Time Slot</label>
            <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
              <option>08:00 PM BST</option>
              <option>08:30 PM BST</option>
              <option>09:00 PM BST</option>
              <option>09:30 PM BST</option>
            </select>
          </div>
        </div>
        {hasConflict && (
          <p className="text-xs font-bold text-rose-500">
            ⚠️ Conflict detected: This mentor already has a booked session on {date} at {slot}. Please select another time slot.
          </p>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button disabled={hasConflict} type="submit" className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#EC4899] disabled:opacity-40">
            Confirm Booking
          </button>
        </div>
      </form>
    </Modal>
  );
}

function CreatePostModal({ isOpen, onClose, currentUser, onSubmit }) {
  const [category, setCategory] = useState('Career');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('#BUBTNetwork, #CareerGrowth');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Activity Feed Post" subtitle="Share career opportunities, project demos, or insights">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!content.trim()) return;
          onSubmit({
            id: `POST-${Date.now()}`,
            authorId: currentUser.id,
            authorName: currentUser.name,
            authorRole: `${currentUser.profession} • ${currentUser.department} Intake ${currentUser.intake}`,
            authorAvatar: currentUser.avatar,
            verified: true,
            category,
            title,
            content: content.trim(),
            hashtags: tags.split(',').map((t) => t.trim()).filter(Boolean).map((t) => (t.startsWith('#') ? t : `#${t}`)),
            timeAgo: 'Just now',
            likes: 1,
            likedByMe: true,
            bookmarked: false,
            comments: []
          });
          setTitle('');
          setContent('');
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
              {['Career', 'Technology', 'Research', 'Startup', 'Achievement', 'Academic', 'Project'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Hashtags</label>
            <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Headline (Optional)</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Looking for Hackathon Teammates or Sharing Internship Tips" className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Post Content *</label>
          <textarea rows={4} required value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your update for the BUBT community..." className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#7657F6] to-[#EC4899]">Publish</button>
        </div>
      </form>
    </Modal>
  );
}

function ApplyJobModal({ job, onClose, onSubmit }) {
  const [resume, setResume] = useState('Arafat_Hossain_Portfolio_CV.pdf');
  const [note, setNote] = useState('');

  if (!job) return null;

  return (
    <Modal isOpen={!!job} onClose={onClose} title={`Apply: ${job.title}`} subtitle={`${job.company} • Alumni Referral by ${job.ref}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit({
            id: `JAPP-${Date.now()}`,
            jobId: job.id,
            title: job.title,
            company: job.company,
            status: 'Submitted',
            date: new Date().toISOString().slice(0, 10),
            resume
          });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold mb-1">Select / Attach Demo CV</label>
          <input
            type="file"
            onChange={(e) => setResume(e.target.files?.[0]?.name || 'Arafat_Hossain_Portfolio_CV.pdf')}
            className="text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#7657F6] file:text-white"
          />
          <p className="text-[11px] text-slate-500 mt-1">Attached: {resume}</p>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Note to {job.ref}</label>
          <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Share why you are a great fit for this role..." className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-[#7657F6]">Submit Application</button>
        </div>
      </form>
    </Modal>
  );
}

function PostJobModal({ isOpen, onClose, currentUser, onSubmit }) {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState(currentUser.company || 'Brain Station 23');
  const [loc, setLoc] = useState('Dhaka (Hybrid)');
  const [type, setType] = useState('Full-time');
  const [salary, setSalary] = useState('BDT 55,000 - 80,000');
  const [skills, setSkills] = useState('React, TypeScript, Node.js');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Post Career Opportunity / Referral">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          onSubmit({
            id: `JOB-${Date.now()}`,
            title,
            company,
            loc,
            type,
            cat: 'Engineering',
            salary,
            ref: currentUser.name,
            skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
            postedAgo: 'Just now',
            deadline: '2026-12-30',
            desc: `Alumni referral opportunity at ${company} posted by ${currentUser.name}.`
          });
          setTitle('');
        }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold mb-1">Role Title *</label>
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Company</label>
          <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Job Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
            <option>Full-time</option>
            <option>Internship</option>
            <option>Contract</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Location</label>
          <input type="text" value={loc} onChange={(e) => setLoc(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Compensation</label>
          <input type="text" value={salary} onChange={(e) => setSalary(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold mb-1">Required Skills</label>
          <input type="text" value={skills} onChange={(e) => setSkills(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="sm:col-span-2 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-[#7657F6]">Post Job</button>
        </div>
      </form>
    </Modal>
  );
}

function CreateCollabModal({ isOpen, onClose, currentUser, onSubmit }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Startup Co-founder');
  const [skills, setSkills] = useState('React, Node.js, UI/UX');
  const [desc, setDesc] = useState('');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Post Collaboration & Teammate Request">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          onSubmit({
            id: `COL-${Date.now()}`,
            title,
            category,
            author: `${currentUser.name} (${currentUser.department} Intake ${currentUser.intake})`,
            skillsNeeded: skills.split(',').map((s) => s.trim()).filter(Boolean),
            commitment: '10 hrs/week',
            desc: desc || 'Looking for passionate BUBT collaborators to build and launch together.',
            applicants: []
          });
          setTitle('');
          setDesc('');
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold mb-1">Collaboration Type</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
            <option>Startup Co-founder</option>
            <option>Research Partner</option>
            <option>Hackathon Team</option>
            <option>Project Teammates</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Headline *</label>
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Skills Needed</label>
          <input type="text" value={skills} onChange={(e) => setSkills(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Project Brief</label>
          <textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-[#EC4899]">Publish Request</button>
        </div>
      </form>
    </Modal>
  );
}

function GroupDetailModal({ group, currentUser, allMembers, onClose, onToggleJoin }) {
  const [groupPosts, setGroupPosts] = useState([
    { id: 'gp1', author: 'Tanvir Ahmed Chowdhury', text: 'Welcome to our group hub! Share your weekly progress, resources, and questions here.', time: '2h ago' }
  ]);
  const [draft, setDraft] = useState('');

  if (!group) return null;

  return (
    <Modal isOpen={!!group} onClose={onClose} title={group.name} subtitle={`${group.category} • ${group.members.toLocaleString()} members`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#7657F6]/10">
          <p className="text-xs font-bold text-[#7657F6]">📢 {group.announcements}</p>
          <button
            onClick={() => onToggleJoin(group.id)}
            className={`px-4 py-1.5 rounded-xl text-xs font-extrabold flex-shrink-0 ${
              group.joined ? 'bg-[#34D399] text-slate-900' : 'bg-[#7657F6] text-white'
            }`}
          >
            {group.joined ? 'Joined ✓' : 'Join Group'}
          </button>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">{group.desc}</p>

        <div>
          <h5 className="text-xs font-extrabold uppercase text-slate-400 mb-2">Active Members Preview</h5>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {allMembers.slice(0, 6).map((m) => (
              <div key={m.id} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#111326] text-xs flex-shrink-0">
                <img src={m.avatar} alt={m.name} className="w-6 h-6 rounded-lg" />
                <span className="font-bold">{m.name.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
          <h5 className="text-xs font-extrabold uppercase text-slate-400">Group Discussion Feed</h5>
          {groupPosts.map((gp) => (
            <div key={gp.id} className="p-3 rounded-xl bg-slate-50 dark:bg-[#111326] text-xs">
              <p className="font-extrabold">{gp.author} <span className="text-[10px] font-normal text-slate-400">• {gp.time}</span></p>
              <p className="mt-1">{gp.text}</p>
            </div>
          ))}
          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Post in this community group..."
              className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800"
            />
            <button
              onClick={() => {
                if (!draft.trim()) return;
                setGroupPosts([...groupPosts, { id: `gp-${Date.now()}`, author: currentUser.name, text: draft.trim(), time: 'Just now' }]);
                setDraft('');
              }}
              className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#7657F6] text-white"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function CreateGroupModal({ isOpen, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Tech & Innovation');
  const [desc, setDesc] = useState('');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New BUBT Community Group">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          onSubmit({
            id: `GRP-${Date.now()}`,
            name,
            category,
            members: 1,
            joined: true,
            privacy: 'Public',
            desc: desc || 'A collaborative BUBT student & alumni community circle.',
            postsCount: 1,
            announcements: 'Welcome to our newly launched BUBT Network community group!'
          });
          setName('');
          setDesc('');
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold mb-1">Group Name *</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., BUBT Cloud & DevOps Study Circle" className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Category</label>
          <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Description</label>
          <textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-[#7657F6]">Launch Group</button>
        </div>
      </form>
    </Modal>
  );
}

function EventFeedbackModal({ event, onClose, onSubmit }) {
  const [rating, setRating] = useState(5);
  const [note, setNote] = useState('');

  if (!event) return null;

  return (
    <Modal isOpen={!!event} onClose={onClose} title={`Rate Event: ${event.title}`} maxWidth="max-w-md">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="space-y-4"
      >
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              type="button"
              key={n}
              onClick={() => setRating(n)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                rating >= n ? 'bg-[#FB923C] text-white' : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              {n} ★
            </button>
          ))}
        </div>
        <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Share your takeaway from this session..." className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-[#7657F6]">Submit Rating</button>
        </div>
      </form>
    </Modal>
  );
}

function EditProfileModal({ isOpen, onClose, currentUser, demoRole, setDb, notify }) {
  const [name, setName] = useState(currentUser.name);
  const [profession, setProfession] = useState(currentUser.profession);
  const [company, setCompany] = useState(currentUser.company);
  const [bio, setBio] = useState(currentUser.bio);

  useEffect(() => {
    setName(currentUser.name);
    setProfession(currentUser.profession);
    setCompany(currentUser.company);
    setBio(currentUser.bio);
  }, [currentUser]);

  const handleSave = (e) => {
    e.preventDefault();
    const patch = { name, profession, company, bio };
    if (demoRole === 'Alumni' || demoRole === 'Mentor') {
      setDb((prev) => ({
        ...prev,
        alumni: prev.alumni.map((a, i) => (i === 0 ? { ...a, ...patch } : a))
      }));
    } else if (demoRole === 'Student') {
      setDb((prev) => ({
        ...prev,
        students: prev.students.map((s, i) => (i === 0 ? { ...s, ...patch } : s))
      }));
    }
    onClose();
    notify('Profile Updated', 'Saved your profile changes to localStorage.');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Your BUBT Network Profile">
      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-xs font-bold mb-1">Display Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Role / Headline</label>
            <input type="text" value={profession} onChange={(e) => setProfession(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Company / Campus</label>
            <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Bio</label>
          <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-[#7657F6]">Save Changes</button>
        </div>
      </form>
    </Modal>
  );
}

function ReportModal({ target, currentUser, onClose, onSubmit }) {
  const [reason, setReason] = useState('Off-topic promotional content');
  if (!target) return null;

  return (
    <Modal isOpen={!!target} onClose={onClose} title="Flag Content for Admin Moderation" maxWidth="max-w-md">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit({
            id: `REP-${Date.now()}`,
            type: 'Community Flag',
            summary: `${reason}: ${(target.content || '').slice(0, 65)}...`,
            reportedBy: currentUser.name,
            status: 'Open',
            date: new Date().toISOString().slice(0, 10)
          });
        }}
        className="space-y-4"
      >
        <p className="text-xs text-slate-500">Reporting content from <strong>{target.authorName}</strong>.</p>
        <select value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#111326] border border-slate-200 dark:border-slate-800">
          <option>Off-topic promotional content</option>
          <option>Misleading verification or job claim</option>
          <option>Unprofessional conduct</option>
        </select>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800">Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl text-xs font-extrabold text-white bg-rose-600">Submit Report</button>
        </div>
      </form>
    </Modal>
  );
}