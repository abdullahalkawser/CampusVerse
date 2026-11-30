'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import {
  Rocket,
  Users,
  Trophy,
  Search,
  Bell,
  MessageSquare,
  Sun,
  Moon,
  Menu,
  X,
  Plus,
  Heart,
  MessageCircle,
  Bookmark,
  BookmarkCheck,
  Share2,
  ExternalLink,
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  Circle,
  Edit3,
  Trash2,
  Send,
  Award,
  Flame,
  FolderKanban,
  GitBranch,
  Star,
  GitFork,
  Lightbulb,
  BookOpen,
  UserCheck,
  UserPlus,
  Mail,
  Shield,
  Eye,
  EyeOff,
  ArrowUpRight,
  Play,
  Layers,
  Terminal,
  Cpu,
  Globe,
  Check,
  GraduationCap,
  Zap,
  Compass
} from 'lucide-react';

// Custom inline SVG Github component (replaces removed brand icon in lucide-react v1.0+)
const Github = ({ className = 'w-5 h-5', ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// ============================================================================
// 1. REALISTIC DEMO DATASETS
// ============================================================================

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Explore Projects' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'teams', label: 'Find Teams' },
  { id: 'developers', label: 'Developers' },
  { id: 'workspace', label: 'Workspace' },
  { id: 'github', label: 'GitHub' },
  { id: 'community', label: 'Community' },
  { id: 'ideas', label: 'Project Ideas' },
  { id: 'leaderboard', label: 'Leaderboard' },
  { id: 'resources', label: 'Resources' }
];

const INITIAL_USER = {
  id: 'dev-me',
  name: 'Ayaan Rahman',
  handle: '@ayaan.dev',
  avatar: 'AR',
  avatarBg: 'from-violet-600 via-blue-500 to-cyan-400',
  university: 'BUBT',
  department: 'CSE',
  studentId: '21225103418',
  email: 'ayaan.rahman@cse.bubt.edu.bd',
  showEmailPublic: false,
  bio: 'Full-Stack & AI Systems Builder • Leading Team NeuralForge • Passionate about RAG pipelines, real-time collaboration tools, and student open-source ecosystems.',
  skills: ['React', 'Next.js', 'Python', 'FastAPI', 'Tailwind CSS', 'TypeScript', 'PostgreSQL', 'Docker'],
  github: 'https://github.com/ayaan-rahman-dev',
  linkedin: 'https://linkedin.com/in/ayaan-rahman-dev',
  portfolio: 'https://ayaanrahman.dev',
  points: 4850,
  streak: 19,
  badges: ['Hackathon Champion', 'Open Source Maintainer', 'Top Team Leader', '100+ Commits']
};

const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    name: 'CampusMind AI — Academic Copilot',
    description: 'AI study copilot for BUBT students that indexes lecture slides, past exam papers, and lab manuals into a citation-backed RAG assistant with interactive quiz generation.',
    thumbnailGradient: 'from-violet-600 via-indigo-600 to-cyan-500',
    hasDemoVideo: true,
    demoPreviewText: 'Interactive RAG citation engine + instant flashcard synthesis from PDF syllabi.',
    githubUrl: 'https://github.com/ayaan-rahman-dev/campusmind-ai',
    liveDemoUrl: 'https://campusmind-demo.vercel.app',
    techStack: ['React', 'Python', 'FastAPI', 'Qdrant', 'Tailwind CSS'],
    category: 'Artificial Intelligence & Machine Learning',
    difficulty: 'Advanced',
    status: 'In Progress',
    university: 'BUBT',
    department: 'CSE',
    ownerId: 'dev-me',
    developer: {
      name: 'Ayaan Rahman',
      handle: '@ayaan.dev',
      avatar: 'AR',
      university: 'BUBT'
    },
    teamName: 'NeuralForge',
    likes: 184,
    liked: true,
    bookmarked: true,
    createdAt: '2026-11-24',
    comments: [
      { id: 'c1', author: 'Nusrat Jahan', text: 'The citation highlighting on PDF lecture slides is super clean!', time: '2h ago' },
      { id: 'c2', author: 'Tanvir Ahmed', text: 'Would love to help benchmark latency with quantized embeddings.', time: '5h ago' }
    ]
  },
  {
    id: 'proj-2',
    name: 'AgriSense IoT & Crop Disease Vision',
    description: 'Edge-deployed computer vision and soil telemetry dashboard helping Bangladeshi farmers detect rice leaf blight early via mobile camera and ESP32 sensor nodes.',
    thumbnailGradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    hasDemoVideo: true,
    demoPreviewText: 'Real-time ESP32 moisture telemetry + 94.6% MobileNetV3 leaf disease classifier.',
    githubUrl: 'https://github.com/nusrat-iot/agrisense-vision',
    liveDemoUrl: 'https://agrisense-bd.vercel.app',
    techStack: ['PyTorch', 'React Native', 'ESP32', 'MQTT', 'Node.js'],
    category: 'IoT & Robotics',
    difficulty: 'Advanced',
    status: 'Completed',
    university: 'BUET',
    department: 'EEE',
    ownerId: 'dev-2',
    developer: {
      name: 'Nusrat Jahan',
      handle: '@nusrat.iot',
      avatar: 'NJ',
      university: 'BUET'
    },
    teamName: 'GreenCircuit',
    likes: 246,
    liked: false,
    bookmarked: true,
    createdAt: '2026-11-20',
    comments: [
      { id: 'c3', author: 'Ayaan Rahman', text: 'Amazing field accuracy on low-light leaf photos!', time: '1d ago' }
    ]
  },
  {
    id: 'proj-3',
    name: 'DhakaTransit Live — Smart Bus & Metro Router',
    description: 'Crowdsourced commuter route planner combining Dhaka Metro Rail schedules, university shuttle tracking, and live traffic ETA predictions.',
    thumbnailGradient: 'from-blue-600 via-sky-500 to-indigo-600',
    hasDemoVideo: false,
    demoPreviewText: 'Live Mapbox shuttle heatmaps with student fare split calculator.',
    githubUrl: 'https://github.com/tanvir-stack/dhakatransit-live',
    liveDemoUrl: 'https://dhakatransit.vercel.app',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Mapbox', 'Redis'],
    category: 'Web Development',
    difficulty: 'Intermediate',
    status: 'Published',
    university: 'BUBT',
    department: 'CSE',
    ownerId: 'dev-3',
    developer: {
      name: 'Tanvir Ahmed',
      handle: '@tanvir.dev',
      avatar: 'TA',
      university: 'BUBT'
    },
    teamName: 'UrbanPulse',
    likes: 159,
    liked: false,
    bookmarked: false,
    createdAt: '2026-11-18',
    comments: []
  },
  {
    id: 'proj-4',
    name: 'ZeroTrust Campus — Phishing & Credential Guard',
    description: 'Browser extension and SOC analytics portal protecting university students from fake scholarship portals, credential harvesting, and malicious OAuth apps.',
    thumbnailGradient: 'from-rose-600 via-pink-600 to-purple-700',
    hasDemoVideo: true,
    demoPreviewText: 'Real-time DOM similarity scanner + SSL certificate anomaly detector.',
    githubUrl: 'https://github.com/rafi-sec/zerotrust-campus',
    liveDemoUrl: 'https://zerotrust-guard.vercel.app',
    techStack: ['Rust', 'WebAssembly', 'React', 'Go', 'Docker'],
    category: 'Cybersecurity',
    difficulty: 'Advanced',
    status: 'In Progress',
    university: 'NSU',
    department: 'CSE',
    ownerId: 'dev-4',
    developer: {
      name: 'Rafiul Karim',
      handle: '@rafi.sec',
      avatar: 'RK',
      university: 'NSU'
    },
    teamName: 'CyberShield',
    likes: 132,
    liked: false,
    bookmarked: false,
    createdAt: '2026-11-15',
    comments: []
  },
  {
    id: 'proj-5',
    name: 'MediQueue — Smart Clinic Appointment & Triage',
    description: 'Mobile-first patient queue optimizer reducing outpatient hospital wait times using symptom severity triage and SMS slot alerts.',
    thumbnailGradient: 'from-purple-600 via-fuchsia-600 to-pink-500',
    hasDemoVideo: false,
    demoPreviewText: 'Doctor load balancing dashboard with automated Bengali SMS reminders.',
    githubUrl: 'https://github.com/sadia-ux/mediqueue-app',
    liveDemoUrl: 'https://mediqueue-demo.vercel.app',
    techStack: ['Flutter', 'Firebase', 'Node.js', 'Tailwind CSS'],
    category: 'Mobile App Development',
    difficulty: 'Intermediate',
    status: 'Completed',
    university: 'University of Dhaka',
    department: 'Software Engineering',
    ownerId: 'dev-5',
    developer: {
      name: 'Sadia Islam',
      handle: '@sadia.ux',
      avatar: 'SI',
      university: 'University of Dhaka'
    },
    teamName: 'CareFlow',
    likes: 118,
    liked: false,
    bookmarked: false,
    createdAt: '2026-11-11',
    comments: []
  },
  {
    id: 'proj-6',
    name: 'VeriCert — Tamper-Proof Academic Credentials',
    description: 'Decentralized cryptographic credential verification allowing employers to verify university transcripts and hackathon certificates in one click.',
    thumbnailGradient: 'from-amber-500 via-orange-600 to-rose-600',
    hasDemoVideo: false,
    demoPreviewText: 'Zero-knowledge selective disclosure for GPA & graduation verification.',
    githubUrl: 'https://github.com/farhan-web3/vericert',
    liveDemoUrl: 'https://vericert-demo.vercel.app',
    techStack: ['Solidity', 'React', 'Ethers.js', 'IPFS', 'Node.js'],
    category: 'Blockchain',
    difficulty: 'Advanced',
    status: 'Planning',
    university: 'BUBT',
    department: 'CSE',
    ownerId: 'dev-6',
    developer: {
      name: 'Farhan Sadik',
      handle: '@farhan.web3',
      avatar: 'FS',
      university: 'BUBT'
    },
    teamName: 'BlockTrust',
    likes: 94,
    liked: false,
    bookmarked: false,
    createdAt: '2026-11-08',
    comments: []
  },
  {
    id: 'proj-7',
    name: 'FloodWatch BD — Satellite & River Telemetry',
    description: 'Geospatial flood forecasting pipeline combining Sentinel-1 SAR imagery and BWDB water level stations to issue 48-hour district alerts.',
    thumbnailGradient: 'from-cyan-600 via-blue-700 to-indigo-800',
    hasDemoVideo: true,
    demoPreviewText: 'Interactive district inundation risk map with historical monsoon overlays.',
    githubUrl: 'https://github.com/mehedi-ds/floodwatch-bd',
    liveDemoUrl: 'https://floodwatch-bd.vercel.app',
    techStack: ['Python', 'GeoPandas', 'React', 'FastAPI', 'Deck.gl'],
    category: 'Data Science',
    difficulty: 'Advanced',
    status: 'Completed',
    university: 'BUET',
    department: 'WRE',
    ownerId: 'dev-7',
    developer: {
      name: 'Mehedi Hasan',
      handle: '@mehedi.ds',
      avatar: 'MH',
      university: 'BUET'
    },
    teamName: 'HydroAI',
    likes: 211,
    liked: true,
    bookmarked: false,
    createdAt: '2026-11-04',
    comments: []
  },
  {
    id: 'proj-8',
    name: 'CodeReview Buddy — Automated PR Mentor',
    description: 'GitHub Action bot that analyzes student pull requests for security smells, Big-O complexity regressions, and missing unit tests.',
    thumbnailGradient: 'from-indigo-600 via-violet-600 to-purple-600',
    hasDemoVideo: false,
    demoPreviewText: 'Inline AST complexity annotations + automated Jest test scaffolding.',
    githubUrl: 'https://github.com/ayaan-rahman-dev/codereview-buddy',
    liveDemoUrl: 'https://codereview-buddy.vercel.app',
    techStack: ['TypeScript', 'Node.js', 'GitHub Actions', 'AST', 'React'],
    category: 'Software Engineering',
    difficulty: 'Intermediate',
    status: 'Published',
    university: 'BUBT',
    department: 'CSE',
    ownerId: 'dev-me',
    developer: {
      name: 'Ayaan Rahman',
      handle: '@ayaan.dev',
      avatar: 'AR',
      university: 'BUBT'
    },
    teamName: 'NeuralForge',
    likes: 167,
    liked: false,
    bookmarked: false,
    createdAt: '2026-10-29',
    comments: []
  }
];

const INITIAL_HACKATHONS = [
  {
    id: 'hack-1',
    name: 'BUBT National Innovation & AI Hackathon 2026',
    organizer: 'BUBT IT Club & Dept. of CSE',
    description: '48-hour flagship national collegiate hackathon focused on Applied AI, Smart Campus Infrastructure, FinTech, and Sustainable Tech for Bangladesh.',
    bannerGradient: 'from-violet-600 via-blue-600 to-cyan-500',
    startDate: '2026-12-12T09:00:00',
    deadline: '2026-12-08T23:59:00',
    prizePool: '৳2,50,000 BDT',
    teamSize: '2–4 Members',
    eventType: 'Upcoming Hackathons',
    scope: 'National Hackathons',
    mode: 'Offline Events',
    location: 'BUBT Permanent Campus, Rupnagar, Dhaka',
    requiredTech: ['AI/ML', 'React', 'Python', 'Cloud'],
    rules: [
      'All team members must hold a valid university student ID.',
      'All source code must be committed to a fresh GitHub repository during the 48-hour window.',
      'Open-source pretrained models and public APIs are permitted with proper attribution.'
    ]
  },
  {
    id: 'hack-2',
    name: 'Bengal FinTech & Digital Economy Sprint',
    organizer: 'Bangladesh FinTech Innovation Lab',
    description: 'Build next-generation micro-lending, SME credit scoring, and fraud prevention solutions for emerging digital financial ecosystems.',
    bannerGradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    startDate: '2026-12-18T10:00:00',
    deadline: '2026-12-14T23:59:00',
    prizePool: '$5,000 USD',
    teamSize: '2–5 Members',
    eventType: 'Upcoming Hackathons',
    scope: 'International Hackathons',
    mode: 'Online Events',
    location: 'Global Remote (Discord + Devpost)',
    requiredTech: ['React', 'Node.js', 'Python', 'Cybersecurity'],
    rules: [
      'Teams may collaborate across universities globally.',
      'Working MVP and 4-minute pitch video must be submitted before deadline.'
    ]
  },
  {
    id: 'hack-3',
    name: 'BUET RoboTech & Smart IoT Challenge',
    organizer: 'BUET Robotics Society',
    description: 'Hardware-software co-design competition solving industrial automation, precision agriculture, and disaster response robotics.',
    bannerGradient: 'from-amber-500 via-orange-600 to-rose-600',
    startDate: '2026-12-04T09:00:00',
    deadline: '2026-12-02T23:59:00',
    prizePool: '৳1,80,000 BDT',
    teamSize: '3–4 Members',
    eventType: 'Ongoing Hackathons',
    scope: 'University Hackathons',
    mode: 'Offline Events',
    location: 'BUET ECE Building, Dhaka',
    requiredTech: ['IoT', 'ESP32', 'Python', 'C++'],
    rules: [
      'Teams must bring their own microcontrollers and sensors.',
      'Live hardware telemetry demo is mandatory during final judging.'
    ]
  },
  {
    id: 'hack-4',
    name: 'CyberShield Capture The Flag & Defense Jam',
    organizer: 'Dhaka InfoSec Student Alliance',
    description: 'Hybrid Jeopardy CTF and defensive security tool-building marathon covering web exploitation, binary reversing, and SOC automation.',
    bannerGradient: 'from-rose-600 via-purple-600 to-indigo-700',
    startDate: '2026-12-22T14:00:00',
    deadline: '2026-12-19T23:59:00',
    prizePool: '৳1,20,000 BDT',
    teamSize: '1–4 Members',
    eventType: 'Upcoming Hackathons',
    scope: 'National Hackathons',
    mode: 'Online Events',
    location: 'Online Arena',
    requiredTech: ['Cybersecurity', 'Linux', 'Python', 'React'],
    rules: [
      'Attacking competition infrastructure outside target scopes leads to immediate disqualification.',
      'Writeups must be submitted within 12 hours of freeze.'
    ]
  },
  {
    id: 'hack-5',
    name: 'ClimateTech & Clean Energy Buildathon',
    organizer: 'South Asia Youth Climate Network',
    description: 'Design AI and IoT solutions for solar microgrids, urban air quality forecasting, and circular waste management.',
    bannerGradient: 'from-cyan-500 via-blue-600 to-violet-600',
    startDate: '2027-01-08T09:00:00',
    deadline: '2027-01-04T23:59:00',
    prizePool: '$3,500 USD',
    teamSize: '2–4 Members',
    eventType: 'Upcoming Hackathons',
    scope: 'International Hackathons',
    mode: 'Online Events',
    location: 'Virtual Summit',
    requiredTech: ['AI/ML', 'React', 'IoT', 'Python'],
    rules: [
      'Projects must include measurable environmental impact metrics.',
      'Open-source MIT/Apache-2.0 license required.'
    ]
  },
  {
    id: 'hack-6',
    name: 'Intra-BUBT Freshers & Sophomore CodeFest',
    organizer: 'BUBT Programming Club',
    description: 'Beginner-friendly 24-hour product buildathon welcoming first and second year students to ship their first full-stack web app.',
    bannerGradient: 'from-fuchsia-600 via-pink-600 to-orange-500',
    startDate: '2026-11-10T09:00:00',
    deadline: '2026-11-08T23:59:00',
    prizePool: '৳60,000 BDT',
    teamSize: '2–3 Members',
    eventType: 'Completed Hackathons',
    scope: 'University Hackathons',
    mode: 'Offline Events',
    location: 'BUBT ICT Lab 04, Dhaka',
    requiredTech: ['React', 'JavaScript', 'HTML/CSS'],
    rules: [
      'Dedicated mentors assigned to every rookie team.',
      'Judged on UI clarity, problem relevance, and live demo stability.'
    ]
  }
];

const INITIAL_TEAMS = [
  {
    id: 'team-1',
    name: 'NeuralForge',
    leader: 'Ayaan Rahman',
    leaderId: 'dev-me',
    university: 'BUBT',
    department: 'CSE',
    projectTitle: 'CampusMind AI — Academic Copilot',
    description: 'Building a multimodal study assistant and interactive viva simulator for engineering students.',
    members: [
      { name: 'Ayaan Rahman', role: 'Team Leader & Full Stack', avatar: 'AR' },
      { name: 'Tanvir Ahmed', role: 'Backend & Vector DB', avatar: 'TA' }
    ],
    openPositions: ['Frontend Developer', 'UI/UX Designer'],
    skillsNeeded: ['React', 'Tailwind CSS', 'TypeScript', 'Figma'],
    maxSize: 4,
    status: 'Recruiting',
    hackathonTarget: 'BUBT National Innovation & AI Hackathon 2026',
    pendingRequests: [
      {
        id: 'req-101',
        applicantName: 'Nusrat Jahan',
        applicantAvatar: 'NJ',
        university: 'BUET',
        role: 'UI/UX Designer',
        skills: ['Figma', 'React', 'Tailwind CSS'],
        note: 'Love your RAG citation UX! Happy to design the flashcard & viva studio screens.'
      }
    ]
  },
  {
    id: 'team-2',
    name: 'GreenCircuit',
    leader: 'Nusrat Jahan',
    leaderId: 'dev-2',
    university: 'BUET',
    department: 'EEE',
    projectTitle: 'AgriSense Smart Irrigation Mesh',
    description: 'Scaling low-power LoRaWAN soil sensors with predictive rainfall scheduling for rural farms.',
    members: [
      { name: 'Nusrat Jahan', role: 'Embedded & ML Lead', avatar: 'NJ' },
      { name: 'Mehedi Hasan', role: 'Data Scientist', avatar: 'MH' }
    ],
    openPositions: ['Full Stack Developer', 'Mobile App Developer'],
    skillsNeeded: ['React', 'Next.js', 'Python', 'FastAPI'],
    maxSize: 4,
    status: 'Recruiting',
    hackathonTarget: 'ClimateTech & Clean Energy Buildathon',
    pendingRequests: []
  },
  {
    id: 'team-3',
    name: 'CyberShield',
    leader: 'Rafiul Karim',
    leaderId: 'dev-4',
    university: 'NSU',
    department: 'CSE',
    projectTitle: 'ZeroTrust Campus Phishing Guard',
    description: 'Real-time threat intelligence browser extension and university security telemetry dashboard.',
    members: [
      { name: 'Rafiul Karim', role: 'Security Architect', avatar: 'RK' },
      { name: 'Farhan Sadik', role: 'Systems Engineer', avatar: 'FS' },
      { name: 'Sadia Islam', role: 'Product Designer', avatar: 'SI' }
    ],
    openPositions: ['Frontend Developer'],
    skillsNeeded: ['React', 'TypeScript', 'Docker'],
    maxSize: 4,
    status: 'Recruiting',
    hackathonTarget: 'CyberShield Capture The Flag & Defense Jam',
    pendingRequests: []
  },
  {
    id: 'team-4',
    name: 'FinPulse BD',
    leader: 'Sadia Islam',
    leaderId: 'dev-5',
    university: 'University of Dhaka',
    department: 'Software Engineering',
    projectTitle: 'MicroLedger — Student & Freelancer Tax Copilot',
    description: 'Automated invoice parsing and cross-border remittance tracker for Bangladeshi student freelancers.',
    members: [
      { name: 'Sadia Islam', role: 'Product & Frontend', avatar: 'SI' },
      { name: 'Tanvir Ahmed', role: 'Backend API', avatar: 'TA' },
      { name: 'Mehedi Hasan', role: 'ML Risk Scoring', avatar: 'MH' },
      { name: 'Farhan Sadik', role: 'Smart Contracts', avatar: 'FS' }
    ],
    openPositions: [],
    skillsNeeded: ['React', 'PostgreSQL'],
    maxSize: 4,
    status: 'Full',
    hackathonTarget: 'Bengal FinTech & Digital Economy Sprint',
    pendingRequests: []
  }
];

const INITIAL_DEVELOPERS = [
  {
    id: 'dev-2',
    name: 'Nusrat Jahan',
    role: 'Embedded AI & IoT Engineer',
    avatar: 'NJ',
    avatarBg: 'from-pink-500 to-purple-600',
    university: 'BUET',
    department: 'EEE',
    bio: 'Building edge-AI sensor networks and sustainable agritech hardware prototypes.',
    skills: ['PyTorch', 'ESP32', 'Python', 'React', 'Figma'],
    projectsCount: 9,
    hackathonWins: 4,
    points: 4420,
    following: true
  },
  {
    id: 'dev-3',
    name: 'Tanvir Ahmed',
    role: 'Backend & Distributed Systems',
    avatar: 'TA',
    avatarBg: 'from-emerald-500 to-teal-600',
    university: 'BUBT',
    department: 'CSE',
    bio: 'Focused on high-throughput PostgreSQL, Redis caching, and real-time transit telemetry.',
    skills: ['Node.js', 'PostgreSQL', 'Redis', 'Next.js', 'Docker'],
    projectsCount: 11,
    hackathonWins: 3,
    points: 4190,
    following: false
  },
  {
    id: 'dev-4',
    name: 'Rafiul Karim',
    role: 'Security Researcher & Rust Dev',
    avatar: 'RK',
    avatarBg: 'from-orange-500 to-rose-600',
    university: 'NSU',
    department: 'CSE',
    bio: 'WebAssembly security sandboxes, CTF player, and zero-trust browser extensions.',
    skills: ['Rust', 'Go', 'Cybersecurity', 'React', 'Linux'],
    projectsCount: 8,
    hackathonWins: 4,
    points: 3980,
    following: false
  },
  {
    id: 'dev-5',
    name: 'Sadia Islam',
    role: 'Product Designer & Mobile Dev',
    avatar: 'SI',
    avatarBg: 'from-fuchsia-500 to-indigo-600',
    university: 'University of Dhaka',
    department: 'Software Engineering',
    bio: 'Crafting accessible healthcare & fintech interfaces with Flutter and design systems.',
    skills: ['Flutter', 'Figma', 'React', 'Tailwind CSS', 'Firebase'],
    projectsCount: 10,
    hackathonWins: 3,
    points: 3760,
    following: true
  },
  {
    id: 'dev-6',
    name: 'Farhan Sadik',
    role: 'Web3 & Cloud Infrastructure',
    avatar: 'FS',
    avatarBg: 'from-amber-500 to-pink-600',
    university: 'BUBT',
    department: 'CSE',
    bio: 'Building verifiable credential protocols and Kubernetes deployment pipelines.',
    skills: ['Solidity', 'Docker', 'AWS', 'Node.js', 'TypeScript'],
    projectsCount: 7,
    hackathonWins: 2,
    points: 3410,
    following: false
  }
];

const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Implement hybrid BM25 + Qdrant vector reranker',
    description: 'Combine keyword matching with dense embeddings for better syllabus formula retrieval.',
    assignee: 'Ayaan Rahman',
    priority: 'High',
    deadline: '2026-12-03',
    status: 'Completed',
    createdDate: '2026-11-22'
  },
  {
    id: 'task-2',
    title: 'Add Redis caching layer for repeated PDF queries',
    description: 'Cache frequent past-paper lookups with 24h TTL to cut API latency under 180ms.',
    assignee: 'Tanvir Ahmed',
    priority: 'High',
    deadline: '2026-12-04',
    status: 'Review',
    createdDate: '2026-11-25'
  },
  {
    id: 'task-3',
    title: 'Build interactive Flashcard & Viva Quiz drawer',
    description: 'Allow students to flip AI-generated flashcards and track weak chapters.',
    assignee: 'Ayaan Rahman',
    priority: 'Medium',
    deadline: '2026-12-06',
    status: 'In Progress',
    createdDate: '2026-11-27'
  },
  {
    id: 'task-4',
    title: 'Prepare 4-minute live pitch deck & architecture diagram',
    description: 'Create system flow visuals for BUBT National Hackathon final judging.',
    assignee: 'Nusrat Jahan',
    priority: 'Low',
    deadline: '2026-12-09',
    status: 'To Do',
    createdDate: '2026-11-28'
  }
];

const INITIAL_REPOS = [
  {
    id: 'repo-1',
    name: 'campusmind-ai',
    owner: 'ayaan-rahman-dev',
    description: 'Citation-backed RAG academic copilot & flashcard generator for university lecture PDFs.',
    primaryLang: 'Python',
    langColor: '#3572A5',
    detectedStack: ['Python', 'FastAPI', 'Qdrant', 'React', 'Tailwind CSS'],
    stars: 86,
    forks: 19,
    contributors: 4,
    latestCommit: 'feat(rag): add page-level PDF citation bounding boxes (2h ago)',
    repoUrl: 'https://github.com/ayaan-rahman-dev/campusmind-ai',
    liveUrl: 'https://campusmind-demo.vercel.app'
  },
  {
    id: 'repo-2',
    name: 'codereview-buddy',
    owner: 'ayaan-rahman-dev',
    description: 'Automated GitHub Action PR mentor detecting complexity spikes and missing unit tests.',
    primaryLang: 'TypeScript',
    langColor: '#3178C6',
    detectedStack: ['TypeScript', 'Node.js', 'GitHub Actions', 'Jest'],
    stars: 64,
    forks: 14,
    contributors: 3,
    latestCommit: 'fix(ast): handle nested async arrow functions in complexity scorer (1d ago)',
    repoUrl: 'https://github.com/ayaan-rahman-dev/codereview-buddy',
    liveUrl: 'https://codereview-buddy.vercel.app'
  },
  {
    id: 'repo-3',
    name: 'bubt-bus-tracker-api',
    owner: 'ayaan-rahman-dev',
    description: 'WebSocket telemetry server for real-time university shuttle GPS coordinates.',
    primaryLang: 'Go',
    langColor: '#00ADD8',
    detectedStack: ['Go', 'WebSockets', 'Redis', 'Docker'],
    stars: 49,
    forks: 11,
    contributors: 2,
    latestCommit: 'perf(ws): batch coordinate broadcasts every 1500ms (3d ago)',
    repoUrl: 'https://github.com/ayaan-rahman-dev/bubt-bus-tracker-api',
    liveUrl: ''
  }
];

const INITIAL_SUBMISSIONS = [
  {
    id: 'sub-1',
    hackathonId: 'hack-1',
    hackathonName: 'BUBT National Innovation & AI Hackathon 2026',
    teamName: 'NeuralForge',
    projectTitle: 'CampusMind AI — Academic Copilot',
    problemStatement: 'Students struggle to synthesize 400+ pages of fragmented lecture slides before finals.',
    description: 'Hybrid RAG platform with page-exact PDF citations and viva readiness quizzes.',
    techStack: 'React, FastAPI, Qdrant, Python',
    githubUrl: 'https://github.com/ayaan-rahman-dev/campusmind-ai',
    liveDemoUrl: 'https://campusmind-demo.vercel.app',
    status: 'Accepted',
    deadline: '12/08/2026',
    submittedAt: 'Nov 26, 2026'
  }
];

const INITIAL_POSTS = [
  {
    id: 'post-1',
    author: 'Ayaan Rahman',
    handle: '@ayaan.dev',
    avatar: 'AR',
    university: 'BUBT',
    department: 'CSE',
    category: 'Team Recruitment',
    content: 'We have 2 open spots on Team NeuralForge for the BUBT National AI Hackathon! Looking for a Frontend Developer (React + Tailwind) and a UI/UX Designer who loves glassmorphic dashboards.',
    tags: ['BUBTHackathon', 'React', 'TeamFinder', 'AI'],
    likes: 34,
    liked: true,
    bookmarked: false,
    time: '1 hour ago',
    replies: [
      { id: 'r1', author: 'Nusrat Jahan', text: 'Just sent a join request for the UI/UX Designer seat!', time: '42m ago' }
    ]
  },
  {
    id: 'post-2',
    author: 'Tanvir Ahmed',
    handle: '@tanvir.dev',
    avatar: 'TA',
    university: 'BUBT',
    department: 'CSE',
    category: 'Programming Help',
    content: 'Tip for anyone deploying FastAPI + Qdrant on a 2GB student VPS: enable scalar quantization (INT8) on your vector collection—cuts RAM usage by ~72% with less than 1% recall drop.',
    tags: ['FastAPI', 'VectorDB', 'Performance', 'Backend'],
    likes: 51,
    liked: false,
    bookmarked: true,
    time: '4 hours ago',
    replies: [
      { id: 'r2', author: 'Mehedi Hasan', text: 'Huge lifesaver for hackathon deployments, thank you!', time: '2h ago' }
    ]
  },
  {
    id: 'post-3',
    author: 'Rafiul Karim',
    handle: '@rafi.sec',
    avatar: 'RK',
    university: 'NSU',
    department: 'CSE',
    category: 'Hackathon Discussion',
    content: 'What is everyone’s go-to 48-hour hackathon boilerplate? Ours is Next.js + Tailwind + Supabase Auth + FastAPI microservice so we spend zero hours on auth setup.',
    tags: ['HackathonTips', 'Boilerplate', 'WebDev'],
    likes: 42,
    liked: false,
    bookmarked: false,
    time: 'Yesterday',
    replies: []
  }
];

const INITIAL_IDEAS = [
  {
    id: 'idea-1',
    title: 'AI-Based Smart Campus Assistant',
    category: 'Smart Campus',
    difficulty: 'Intermediate',
    duration: '4 Weeks',
    teamSize: '3–4 Students',
    problem: 'Freshers and visitors struggle to locate labs, faculty rooms, class routine changes, and administrative clearance steps.',
    solution: 'Conversational campus guide integrated with live room schedules, indoor floor maps, and notice board summarization.',
    techStack: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Tailwind CSS'],
    resources: ['LangChain RAG Docs', 'Leaflet Indoor Mapping Guide'],
    saved: true
  },
  {
    id: 'idea-2',
    title: 'Smart Agriculture & Soil Telemetry Platform',
    category: 'Agriculture Technology',
    difficulty: 'Advanced',
    duration: '6 Weeks',
    teamSize: '3–4 Students',
    problem: 'Over-irrigation and late fungal outbreak detection reduce smallholder crop yields.',
    solution: 'Solar ESP32 NPK/moisture nodes paired with a Bengali voice-assisted mobile advisory app.',
    techStack: ['PyTorch', 'React Native', 'ESP32', 'MQTT', 'Node.js'],
    resources: ['PlantVillage Dataset', 'ESP32 LoRaWAN Tutorial'],
    saved: false
  },
  {
    id: 'idea-3',
    title: 'AI Resume & GitHub Portfolio Analyzer',
    category: 'Education Technology',
    difficulty: 'Beginner',
    duration: '3 Weeks',
    teamSize: '2–3 Students',
    problem: 'Final-year students submit generic resumes without quantifying project impact or matching job keywords.',
    solution: 'ATS rubric scorer that audits student resumes alongside public GitHub README quality and suggests actionable rewrites.',
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    resources: ['PDF.js Parsing Guide', 'GitHub REST API Docs'],
    saved: true
  },
  {
    id: 'idea-4',
    title: 'University Indoor & Shuttle Navigation System',
    category: 'Web Development',
    difficulty: 'Intermediate',
    duration: '4 Weeks',
    teamSize: '2–4 Students',
    problem: 'Commuting students miss university buses due to unpredictable Dhaka traffic and lack of live ETA visibility.',
    solution: 'Crowdsourced GPS shuttle tracker with geofenced stop notifications and route capacity indicators.',
    techStack: ['React', 'Go', 'WebSockets', 'Redis', 'Mapbox'],
    resources: ['Mapbox GL JS Docs', 'WebSocket Scaling Guide'],
    saved: false
  },
  {
    id: 'idea-5',
    title: 'Campus Network Phishing & Anomaly Monitor',
    category: 'Cybersecurity',
    difficulty: 'Advanced',
    duration: '5 Weeks',
    teamSize: '3–4 Students',
    problem: 'Lookalike domains target students during semester registration and scholarship drives.',
    solution: 'DNS threat feed analyzer and browser extension flagging newly registered homoglyph domains in real time.',
    techStack: ['Rust', 'Python', 'React', 'Docker'],
    resources: ['OWASP Top 10 Guide', 'Certificate Transparency Logs'],
    saved: false
  },
  {
    id: 'idea-6',
    title: 'Peer-to-Peer Lab Equipment & Book Exchange',
    category: 'Smart Campus',
    difficulty: 'Beginner',
    duration: '3 Weeks',
    teamSize: '2–3 Students',
    problem: 'Microcontrollers, multimeters, and reference textbooks sit idle after semester labs end.',
    solution: 'Verified .edu campus lending marketplace with deposit escrow and reputation badges.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    resources: ['Prisma ORM Quickstart', 'Stripe Connect Sandbox'],
    saved: false
  }
];

const INITIAL_RESOURCES = [
  {
    id: 'res-1',
    title: 'Git & GitHub Team Collaboration Playbook',
    description: 'Master feature branching, interactive rebase, PR code reviews, and resolving merge conflicts cleanly during hackathons.',
    category: 'Git & GitHub Guide',
    difficulty: 'Beginner',
    url: 'https://docs.github.com/en/get-started',
    bookmarked: true
  },
  {
    id: 'res-2',
    title: '48-Hour Hackathon Architecture & Pitch Blueprint',
    description: 'End-to-end checklist covering MVP scoping, API mocking, live demo stability, and 4-minute judge storytelling.',
    category: 'Hackathon Preparation',
    difficulty: 'Intermediate',
    url: 'https://hackathon.guide',
    bookmarked: true
  },
  {
    id: 'res-3',
    title: 'Full-Stack React + FastAPI Production Starter Guide',
    description: 'Step-by-step guide to JWT auth, Pydantic schemas, Docker Compose, and zero-downtime Vercel + Railway deployment.',
    category: 'Programming Tutorials',
    difficulty: 'Intermediate',
    url: 'https://fastapi.tiangolo.com/tutorial/',
    bookmarked: false
  },
  {
    id: 'res-4',
    title: 'First Open Source Pull Request Walkthrough',
    description: 'How to find good-first-issue repositories, set up upstream remotes, write unit tests, and earn maintainer badges.',
    category: 'Open Source Contribution Guide',
    difficulty: 'Beginner',
    url: 'https://opensource.guide/how-to-contribute/',
    bookmarked: false
  },
  {
    id: 'res-5',
    title: 'Modern SaaS UI/UX & Glassmorphism Design Kit',
    description: 'Typography scales, accessible contrast tokens, Tailwind CSS motion recipes, and responsive grid patterns.',
    category: 'UI/UX Resources',
    difficulty: 'Beginner',
    url: 'https://tailwindcss.com/docs',
    bookmarked: false
  },
  {
    id: 'res-6',
    title: 'Writing Crisp Technical READMEs & API Docs',
    description: 'Templates for architecture diagrams, curl examples, environment setup scripts, and benchmark tables.',
    category: 'Project Documentation',
    difficulty: 'Beginner',
    url: 'https://www.makeareadme.com/',
    bookmarked: false
  }
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'Team Join Request',
    title: 'Nusrat Jahan requested to join NeuralForge',
    detail: 'Applied for UI/UX Designer seat • 92% skill match',
    time: '12m ago',
    read: false
  },
  {
    id: 'notif-2',
    type: 'Hackathon Deadline',
    title: 'BUBT National AI Hackathon freeze in 8 days',
    detail: 'Verify your team GitHub repository link before Dec 08.',
    time: '2h ago',
    read: false
  },
  {
    id: 'notif-3',
    type: 'Task Assignment',
    title: 'Tanvir Ahmed moved Redis caching task to Review',
    detail: 'Workspace: NeuralForge Sprint #3',
    time: '5h ago',
    read: true
  }
];

const INITIAL_CONVERSATIONS = [
  {
    id: 'chat-1',
    partnerName: 'Nusrat Jahan',
    partnerAvatar: 'NJ',
    partnerUniversity: 'BUET • EEE',
    online: true,
    messages: [
      { id: 'm1', sender: 'partner', text: 'Hey Ayaan! Saw your CampusMind AI post on the community feed.', time: '10:14 AM' },
      { id: 'm2', sender: 'me', text: 'Hi Nusrat! Thanks for checking it out—we would love your UX touch on the flashcard studio.', time: '10:16 AM' },
      { id: 'm3', sender: 'partner', text: 'Awesome! Just submitted my join request for Team NeuralForge.', time: '10:18 AM' }
    ]
  },
  {
    id: 'chat-2',
    partnerName: 'Tanvir Ahmed',
    partnerAvatar: 'TA',
    partnerUniversity: 'BUBT • CSE',
    online: true,
    messages: [
      { id: 'm4', sender: 'partner', text: 'Redis query cache is live on staging—p95 latency dropped to 145ms!', time: 'Yesterday' },
      { id: 'm5', sender: 'me', text: 'Incredible work! Moving it to Review on our Kanban board now.', time: 'Yesterday' }
    ]
  }
];

const MONTHLY_ANALYTICS_DATA = [
  { month: 'Jun', commits: 28, contributions: 14 },
  { month: 'Jul', commits: 42, contributions: 21 },
  { month: 'Aug', commits: 36, contributions: 19 },
  { month: 'Sep', commits: 58, contributions: 31 },
  { month: 'Oct', commits: 74, contributions: 44 },
  { month: 'Nov', commits: 91, contributions: 56 }
];

const CONTRIBUTION_MIX_DATA = [
  { name: 'Code & PRs', value: 48, color: '#8B5CF6' },
  { name: 'Hackathons', value: 24, color: '#06B6D4' },
  { name: 'Team Tasks', value: 18, color: '#EC4899' },
  { name: 'Forum Help', value: 10, color: '#10B981' }
];

// ============================================================================
// 2. REUSABLE HELPER COMPONENTS
// ============================================================================

function AnimatedCounter({ target, suffix = '+' }) {
  const [count, setCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }
    let start = 0;
    const duration = 1100;
    const stepTime = 20;
    const increment = Math.max(1, Math.ceil(target / (duration / stepTime)));
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [target, prefersReducedMotion]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function CountdownBadge({ targetDate }) {
  const [label, setLabel] = useState('');

  useEffect(() => {
    const compute = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) {
        setLabel('Closed / Started');
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      setLabel(`${days}d ${hours}h left`);
    };
    compute();
    const timer = setInterval(compute, 60000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
      <Clock className="w-3 h-3" />
      {label}
    </span>
  );
}

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Theme & Auth States
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('campushub_theme');
      return saved ? saved === 'dark' : true;
    }
    return true;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Navigation & Global Overlay States
  const [activeTab, setActiveTab] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState(['CampusMind AI', 'BUBT Hackathon', 'React', 'NeuralForge']);
  const [notifOpen, setNotifOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Persistent Platform Entities
  const [currentUser, setCurrentUser] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('campushub_user');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_USER;
  });

  const [projects, setProjects] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('campushub_projects');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_PROJECTS;
  });

  const [hackathons] = useState(INITIAL_HACKATHONS);
  const [savedHackathons, setSavedHackathons] = useState(['hack-1', 'hack-2']);

  const [teams, setTeams] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('campushub_teams');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_TEAMS;
  });

  const [developers, setDevelopers] = useState(INITIAL_DEVELOPERS);
  const [tasks, setTasks] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('campushub_tasks');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_TASKS;
  });

  const [repos, setRepos] = useState(INITIAL_REPOS);
  const [githubConnected, setGithubConnected] = useState(true);
  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [ideas, setIdeas] = useState(INITIAL_IDEAS);
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeChatId, setActiveChatId] = useState('chat-1');
  const [chatInput, setChatInput] = useState('');

  // Module Filter & Modal States
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCategoryFilter, setProjectCategoryFilter] = useState('All');
  const [projectStatusFilter, setProjectStatusFilter] = useState('All');
  const [projectSort, setProjectSort] = useState('Popular');
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);
  const [projectCommentInput, setProjectCommentInput] = useState('');
  const [projectFormModal, setProjectFormModal] = useState(null);

  const [hackathonSearch, setHackathonSearch] = useState('');
  const [hackathonTypeFilter, setHackathonTypeFilter] = useState('All');
  const [selectedHackathonModal, setSelectedHackathonModal] = useState(null);
  const [submissionModalOpen, setSubmissionModalOpen] = useState(false);
  const [submissionForm, setSubmissionForm] = useState({
    hackathonId: 'hack-1',
    teamName: 'NeuralForge',
    projectTitle: '',
    problemStatement: '',
    description: '',
    techStack: 'React, FastAPI, Python',
    githubUrl: 'https://github.com/ayaan-rahman-dev/campusmind-ai',
    liveDemoUrl: 'https://campusmind-demo.vercel.app'
  });

  const [teamSearch, setTeamSearch] = useState('');
  const [teamRoleFilter, setTeamRoleFilter] = useState('All');
  const [createTeamModalOpen, setCreateTeamModalOpen] = useState(false);
  const [newTeamForm, setNewTeamForm] = useState({
    name: '',
    projectTitle: '',
    description: '',
    openPositions: 'Frontend Developer, UI/UX Designer',
    skillsNeeded: 'React, Tailwind CSS, TypeScript',
    maxSize: 4
  });
  const [joinTeamModal, setJoinTeamModal] = useState(null);
  const [joinRoleSelect, setJoinRoleSelect] = useState('');
  const [joinNote, setJoinNote] = useState('');

  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);
  const [profileDraft, setProfileDraft] = useState(currentUser);
  const [selectedDevModal, setSelectedDevModal] = useState(null);

  const [workspaceTab, setWorkspaceTab] = useState('kanban');
  const [taskSearch, setTaskSearch] = useState('');
  const [newTaskModalOpen, setNewTaskModalOpen] = useState(false);
  const [newTaskForm, setNewTaskForm] = useState({
    title: '',
    description: '',
    assignee: 'Ayaan Rahman',
    priority: 'Medium',
    deadline: '2026-12-10',
    status: 'To Do'
  });
  const [workspaceNotes, setWorkspaceNotes] = useState([
    { id: 'n1', author: 'Ayaan Rahman', text: 'Hybrid Qdrant reranker deployed to staging. Please test multi-PDF queries!', time: '1h ago' },
    { id: 'n2', author: 'Tanvir Ahmed', text: 'Redis cache hit rate is at 84% across past exam papers.', time: '3h ago' }
  ]);
  const [workspaceNoteInput, setWorkspaceNoteInput] = useState('');

  const [repoSearch, setRepoSearch] = useState('');
  const [addRepoModalOpen, setAddRepoModalOpen] = useState(false);
  const [newRepoForm, setNewRepoForm] = useState({
    name: '',
    description: '',
    primaryLang: 'TypeScript',
    detectedStack: 'React, TypeScript, Tailwind CSS',
    liveUrl: ''
  });

  const [postCategoryFilter, setPostCategoryFilter] = useState('All');
  const [createPostModalOpen, setCreatePostModalOpen] = useState(false);
  const [newPostForm, setNewPostForm] = useState({
    category: 'Project Discussion',
    content: '',
    tags: 'React, BUBT, OpenSource'
  });
  const [postReplyDrafts, setPostReplyDrafts] = useState({});

  const [ideaSearch, setIdeaSearch] = useState('');
  const [ideaCategoryFilter, setIdeaCategoryFilter] = useState('All');
  const [selectedIdeaModal, setSelectedIdeaModal] = useState(null);
  const [createIdeaModalOpen, setCreateIdeaModalOpen] = useState(false);
  const [newIdeaForm, setNewIdeaForm] = useState({
    title: '',
    category: 'Artificial Intelligence',
    difficulty: 'Intermediate',
    duration: '4 Weeks',
    teamSize: '3–4 Students',
    problem: '',
    solution: '',
    techStack: 'React, Python, FastAPI'
  });

  const [leaderboardFilter, setLeaderboardFilter] = useState('Top Developers');
  const [resourceSearch, setResourceSearch] = useState('');
  const [resourceCategoryFilter, setResourceCategoryFilter] = useState('All');
  const [devSearch, setDevSearch] = useState('');

  // Persist to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('campushub_theme', darkMode ? 'dark' : 'light');
    } catch (e) {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('campushub_user', JSON.stringify(currentUser));
    } catch (e) {}
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('campushub_projects', JSON.stringify(projects));
    } catch (e) {}
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem('campushub_teams', JSON.stringify(teams));
    } catch (e) {}
  }, [teams]);

  useEffect(() => {
    try {
      localStorage.setItem('campushub_tasks', JSON.stringify(tasks));
    } catch (e) {}
  }, [tasks]);

  // Keyboard Shortcut (Cmd+K / Ctrl+K) for Global Search
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchModalOpen(false);
        setSelectedProjectModal(null);
        setSelectedHackathonModal(null);
        setSelectedIdeaModal(null);
        setSelectedDevModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const navigateToTab = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ============================================================================
  // 4. FILTERED & COMPUTED DATA
  // ============================================================================

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => {
        const matchesQuery =
          p.name.toLowerCase().includes(projectSearch.toLowerCase()) ||
          p.description.toLowerCase().includes(projectSearch.toLowerCase()) ||
          p.techStack.some((t) => t.toLowerCase().includes(projectSearch.toLowerCase())) ||
          p.university.toLowerCase().includes(projectSearch.toLowerCase());
        const matchesCat = projectCategoryFilter === 'All' || p.category === projectCategoryFilter;
        const matchesStatus = projectStatusFilter === 'All' || p.status === projectStatusFilter;
        return matchesQuery && matchesCat && matchesStatus;
      })
      .sort((a, b) => {
        if (projectSort === 'Popular') return b.likes - a.likes;
        if (projectSort === 'Latest') return b.createdAt.localeCompare(a.createdAt);
        return b.likes + b.comments.length * 5 - (a.likes + a.comments.length * 5);
      });
  }, [projects, projectSearch, projectCategoryFilter, projectStatusFilter, projectSort]);

  const filteredHackathons = useMemo(() => {
    return hackathons.filter((h) => {
      const matchesQuery =
        h.name.toLowerCase().includes(hackathonSearch.toLowerCase()) ||
        h.organizer.toLowerCase().includes(hackathonSearch.toLowerCase()) ||
        h.requiredTech.some((t) => t.toLowerCase().includes(hackathonSearch.toLowerCase()));
      const matchesType =
        hackathonTypeFilter === 'All' ||
        h.eventType === hackathonTypeFilter ||
        h.scope === hackathonTypeFilter ||
        h.mode === hackathonTypeFilter;
      return matchesQuery && matchesType;
    });
  }, [hackathons, hackathonSearch, hackathonTypeFilter]);

  const teamsWithMatchScore = useMemo(() => {
    const userSkillsLower = currentUser.skills.map((s) => s.toLowerCase());
    return teams
      .map((team) => {
        const matched = team.skillsNeeded.filter((s) => userSkillsLower.includes(s.toLowerCase()));
        const score = Math.min(
          99,
          Math.max(64, Math.round((matched.length / Math.max(1, team.skillsNeeded.length)) * 100))
        );
        return { ...team, matchScore: score };
      })
      .filter((team) => {
        const matchesQuery =
          team.name.toLowerCase().includes(teamSearch.toLowerCase()) ||
          team.projectTitle.toLowerCase().includes(teamSearch.toLowerCase()) ||
          team.skillsNeeded.some((s) => s.toLowerCase().includes(teamSearch.toLowerCase()));
        const matchesRole =
          teamRoleFilter === 'All' || team.openPositions.includes(teamRoleFilter);
        return matchesQuery && matchesRole;
      })
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [teams, currentUser.skills, teamSearch, teamRoleFilter]);

  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'Completed').length;
    const pending = total - completed;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, pending, pct };
  }, [tasks]);

  const globalSearchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    projects.forEach((p) => {
      if (p.name.toLowerCase().includes(q) || p.techStack.some((t) => t.toLowerCase().includes(q))) {
        results.push({ type: 'Project', title: p.name, subtitle: `${p.university} • ${p.category}`, section: 'projects' });
      }
    });
    hackathons.forEach((h) => {
      if (h.name.toLowerCase().includes(q) || h.organizer.toLowerCase().includes(q)) {
        results.push({ type: 'Hackathon', title: h.name, subtitle: `${h.prizePool} • ${h.mode}`, section: 'hackathons' });
      }
    });
    teams.forEach((t) => {
      if (t.name.toLowerCase().includes(q) || t.projectTitle.toLowerCase().includes(q)) {
        results.push({ type: 'Team', title: t.name, subtitle: t.projectTitle, section: 'teams' });
      }
    });
    developers.forEach((d) => {
      if (d.name.toLowerCase().includes(q) || d.skills.some((s) => s.toLowerCase().includes(q))) {
        results.push({ type: 'Developer', title: d.name, subtitle: `${d.university} • ${d.role}`, section: 'developers' });
      }
    });
    ideas.forEach((i) => {
      if (i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)) {
        results.push({ type: 'Idea', title: i.title, subtitle: `${i.difficulty} • ${i.duration}`, section: 'ideas' });
      }
    });
    return results.slice(0, 10);
  }, [globalQuery, projects, hackathons, teams, developers, ideas]);

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  // ============================================================================
  // 5. ACTION HANDLERS
  // ============================================================================

  const handleToggleProjectLike = (projectId) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
    if (selectedProjectModal?.id === projectId) {
      setSelectedProjectModal((prev) =>
        prev ? { ...prev, liked: !prev.liked, likes: prev.liked ? prev.likes - 1 : prev.likes + 1 } : null
      );
    }
  };

  const handleToggleProjectBookmark = (projectId) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, bookmarked: !p.bookmarked } : p))
    );
    showToast('Updated project bookmarks');
  };

  const handleAddProjectComment = (e) => {
    e.preventDefault();
    if (!projectCommentInput.trim() || !selectedProjectModal) return;
    const newComment = {
      id: `c-${Date.now()}`,
      author: currentUser.name,
      text: projectCommentInput.trim(),
      time: 'Just now'
    };
    setProjects((prev) =>
      prev.map((p) =>
        p.id === selectedProjectModal.id ? { ...p, comments: [...p.comments, newComment] } : p
      )
    );
    setSelectedProjectModal((prev) =>
      prev ? { ...prev, comments: [...prev.comments, newComment] } : null
    );
    setProjectCommentInput('');
    showToast('Comment added!');
  };

  const handleSaveProjectForm = (e) => {
    e.preventDefault();
    if (!projectFormModal?.name?.trim()) return;
    const stackArr = projectFormModal.techStack
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (projectFormModal.isNew) {
      const created = {
        id: `proj-${Date.now()}`,
        name: projectFormModal.name.trim(),
        description: projectFormModal.description.trim() || 'Student innovation project built on CampusHub.',
        thumbnailGradient: 'from-violet-600 via-blue-600 to-cyan-500',
        hasDemoVideo: false,
        demoPreviewText: 'Live interactive student showcase.',
        githubUrl: projectFormModal.githubUrl || 'https://github.com',
        liveDemoUrl: projectFormModal.liveDemoUrl || '',
        techStack: stackArr.length ? stackArr : ['React', 'Node.js'],
        category: projectFormModal.category,
        difficulty: projectFormModal.difficulty,
        status: projectFormModal.status,
        university: currentUser.university,
        department: currentUser.department,
        ownerId: 'dev-me',
        developer: {
          name: currentUser.name,
          handle: currentUser.handle,
          avatar: currentUser.avatar,
          university: currentUser.university
        },
        teamName: 'NeuralForge',
        likes: 1,
        liked: true,
        bookmarked: false,
        createdAt: '2026-11-30',
        comments: []
      };
      setProjects((prev) => [created, ...prev]);
      showToast('Project published to CampusHub!');
    } else {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectFormModal.id
            ? {
                ...p,
                name: projectFormModal.name,
                description: projectFormModal.description,
                category: projectFormModal.category,
                difficulty: projectFormModal.difficulty,
                status: projectFormModal.status,
                techStack: stackArr,
                githubUrl: projectFormModal.githubUrl,
                liveDemoUrl: projectFormModal.liveDemoUrl
              }
            : p
        )
      );
      showToast('Project updated!');
    }
    setProjectFormModal(null);
  };

  const handleDeleteProject = (projectId) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    setSelectedProjectModal(null);
    showToast('Project removed');
  };

  const handleCreateTeam = (e) => {
    e.preventDefault();
    if (!newTeamForm.name.trim() || !newTeamForm.projectTitle.trim()) return;
    const createdTeam = {
      id: `team-${Date.now()}`,
      name: newTeamForm.name.trim(),
      leader: currentUser.name,
      leaderId: 'dev-me',
      university: currentUser.university,
      department: currentUser.department,
      projectTitle: newTeamForm.projectTitle.trim(),
      description: newTeamForm.description.trim() || 'Looking for motivated student builders!',
      members: [{ name: currentUser.name, role: 'Team Leader', avatar: currentUser.avatar }],
      openPositions: newTeamForm.openPositions.split(',').map((s) => s.trim()).filter(Boolean),
      skillsNeeded: newTeamForm.skillsNeeded.split(',').map((s) => s.trim()).filter(Boolean),
      maxSize: Number(newTeamForm.maxSize) || 4,
      status: 'Recruiting',
      hackathonTarget: 'Open Campus Build',
      pendingRequests: []
    };
    setTeams((prev) => [createdTeam, ...prev]);
    setCreateTeamModalOpen(false);
    setNewTeamForm({
      name: '',
      projectTitle: '',
      description: '',
      openPositions: 'Frontend Developer, UI/UX Designer',
      skillsNeeded: 'React, Tailwind CSS, TypeScript',
      maxSize: 4
    });
    showToast(`Team "${createdTeam.name}" created!`);
  };

  const handleSendJoinRequest = (e) => {
    e.preventDefault();
    if (!joinTeamModal) return;
    setTeams((prev) =>
      prev.map((t) =>
        t.id === joinTeamModal.id
          ? {
              ...t,
              pendingRequests: [
                ...t.pendingRequests,
                {
                  id: `req-${Date.now()}`,
                  applicantName: currentUser.name,
                  applicantAvatar: currentUser.avatar,
                  university: currentUser.university,
                  role: joinRoleSelect || t.openPositions[0] || 'Developer',
                  skills: currentUser.skills.slice(0, 4),
                  note: joinNote || 'Excited to contribute to your team!'
                }
              ]
            }
          : t
      )
    );
    showToast(`Join request sent to ${joinTeamModal.name}!`);
    setJoinTeamModal(null);
    setJoinNote('');
  };

  const handleReviewJoinRequest = (teamId, reqId, action) => {
    setTeams((prev) =>
      prev.map((team) => {
        if (team.id !== teamId) return team;
        const req = team.pendingRequests.find((r) => r.id === reqId);
        const remainingRequests = team.pendingRequests.filter((r) => r.id !== reqId);
        if (action === 'accept' && req) {
          const updatedMembers = [
            ...team.members,
            { name: req.applicantName, role: req.role, avatar: req.applicantAvatar }
          ];
          const updatedPositions = team.openPositions.filter((pos) => pos !== req.role);
          return {
            ...team,
            members: updatedMembers,
            openPositions: updatedPositions,
            status: updatedMembers.length >= team.maxSize ? 'Full' : 'Recruiting',
            pendingRequests: remainingRequests
          };
        }
        return { ...team, pendingRequests: remainingRequests };
      })
    );
    showToast(action === 'accept' ? 'Teammate accepted into squad!' : 'Request declined');
  };

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskForm.title.trim()) return;
    const createdTask = {
      id: `task-${Date.now()}`,
      ...newTaskForm,
      createdDate: '2026-11-30'
    };
    setTasks((prev) => [createdTask, ...prev]);
    setNewTaskModalOpen(false);
    setNewTaskForm({
      title: '',
      description: '',
      assignee: 'Ayaan Rahman',
      priority: 'Medium',
      deadline: '2026-12-10',
      status: 'To Do'
    });
    showToast('Task added to workspace board');
  };

  const handleCycleTaskStatus = (taskId, nextStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t)));
  };

  const handleAddRepo = (e) => {
    e.preventDefault();
    if (!newRepoForm.name.trim()) return;
    const createdRepo = {
      id: `repo-${Date.now()}`,
      name: newRepoForm.name.trim(),
      owner: 'ayaan-rahman-dev',
      description: newRepoForm.description.trim() || 'Student open-source repository.',
      primaryLang: newRepoForm.primaryLang,
      langColor: newRepoForm.primaryLang === 'Python' ? '#3572A5' : '#3178C6',
      detectedStack: newRepoForm.detectedStack.split(',').map((s) => s.trim()).filter(Boolean),
      stars: 1,
      forks: 0,
      contributors: 1,
      latestCommit: 'initial commit: scaffold project architecture (just now)',
      repoUrl: `https://github.com/ayaan-rahman-dev/${newRepoForm.name.trim()}`,
      liveUrl: newRepoForm.liveUrl.trim()
    };
    setRepos((prev) => [createdRepo, ...prev]);
    setAddRepoModalOpen(false);
    setNewRepoForm({
      name: '',
      description: '',
      primaryLang: 'TypeScript',
      detectedStack: 'React, TypeScript, Tailwind CSS',
      liveUrl: ''
    });
    showToast('Repository connected!');
  };

  const handleSubmitHackathonProposal = (e) => {
    e.preventDefault();
    if (!submissionForm.projectTitle.trim()) return;
    const hack = hackathons.find((h) => h.id === submissionForm.hackathonId) || hackathons[0];
    const newSub = {
      id: `sub-${Date.now()}`,
      hackathonId: hack.id,
      hackathonName: hack.name,
      teamName: submissionForm.teamName || 'NeuralForge',
      projectTitle: submissionForm.projectTitle.trim(),
      problemStatement: submissionForm.problemStatement,
      description: submissionForm.description,
      techStack: submissionForm.techStack,
      githubUrl: submissionForm.githubUrl,
      liveDemoUrl: submissionForm.liveDemoUrl,
      status: 'Proposal Submitted',
      deadline: new Date(hack.deadline).toLocaleDateString(),
      submittedAt: 'Nov 30, 2026'
    };
    setSubmissions((prev) => [newSub, ...prev]);
    setSubmissionModalOpen(false);
    showToast(`Submitted "${newSub.projectTitle}" to ${hack.name}!`);
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostForm.content.trim()) return;
    const createdPost = {
      id: `post-${Date.now()}`,
      author: currentUser.name,
      handle: currentUser.handle,
      avatar: currentUser.avatar,
      university: currentUser.university,
      department: currentUser.department,
      category: newPostForm.category,
      content: newPostForm.content.trim(),
      tags: newPostForm.tags.split(',').map((t) => t.trim().replace(/^#/, '')).filter(Boolean),
      likes: 1,
      liked: true,
      bookmarked: false,
      time: 'Just now',
      replies: []
    };
    setPosts((prev) => [createdPost, ...prev]);
    setCreatePostModalOpen(false);
    setNewPostForm({ category: 'Project Discussion', content: '', tags: 'React, BUBT, OpenSource' });
    showToast('Published post to community feed!');
  };

  const handleReplyPost = (postId) => {
    const replyText = (postReplyDrafts[postId] || '').trim();
    if (!replyText) return;
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              replies: [
                ...post.replies,
                { id: `r-${Date.now()}`, author: currentUser.name, text: replyText, time: 'Just now' }
              ]
            }
          : post
      )
    );
    setPostReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  const handleCreateIdea = (e) => {
    e.preventDefault();
    if (!newIdeaForm.title.trim()) return;
    const createdIdea = {
      id: `idea-${Date.now()}`,
      title: newIdeaForm.title.trim(),
      category: newIdeaForm.category,
      difficulty: newIdeaForm.difficulty,
      duration: newIdeaForm.duration,
      teamSize: newIdeaForm.teamSize,
      problem: newIdeaForm.problem.trim() || 'Campus workflow inefficiency identified by students.',
      solution: newIdeaForm.solution.trim() || 'Modern web & AI platform solving the core pain point.',
      techStack: newIdeaForm.techStack.split(',').map((s) => s.trim()).filter(Boolean),
      resources: ['Official Documentation', 'CampusHub Starter Kit'],
      saved: true
    };
    setIdeas((prev) => [createdIdea, ...prev]);
    setCreateIdeaModalOpen(false);
    showToast('Added idea to Innovation Hub!');
  };

  const handleStartProjectFromIdea = (idea) => {
    setProjectFormModal({
      isNew: true,
      name: idea.title,
      description: `${idea.problem} Solution: ${idea.solution}`,
      category: 'Web Development',
      difficulty: idea.difficulty,
      status: 'Planning',
      techStack: idea.techStack.join(', '),
      githubUrl: 'https://github.com/ayaan-rahman-dev',
      liveDemoUrl: ''
    });
    setSelectedIdeaModal(null);
    navigateToTab('projects');
  };

  const handleSendDirectMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeChatId
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, sender: 'me', text: chatInput.trim(), time: 'Just now' }
              ]
            }
          : c
      )
    );
    setChatInput('');
  };

  // ============================================================================
  // 6. THEME STYLING TOKENS
  // ============================================================================

  const pageShell = darkMode
    ? 'bg-[#060918] text-slate-100 selection:bg-violet-500/30 selection:text-cyan-200'
    : 'bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-950';

  const glassCard = darkMode
    ? 'bg-slate-900/70 backdrop-blur-xl border-slate-800/80 shadow-xl shadow-black/25'
    : 'bg-white/90 backdrop-blur-xl border-slate-200/90 shadow-lg shadow-slate-200/60';

  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';
  const inputField = darkMode
    ? 'bg-slate-950/80 border-slate-800 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400'
    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-violet-600';

  const activeConversation = conversations.find((c) => c.id === activeChatId) || conversations[0];

  // ============================================================================
  // 7. RENDER
  // ============================================================================

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${pageShell}`}>
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -left-32 w-96 h-96 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-pink-600/15 blur-[130px]" />
      </div>

      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-5 right-5 z-[90] px-4 py-3 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white text-sm font-semibold shadow-2xl flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================
          STICKY TOP NAVBAR
         ======================================================================== */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-2xl transition-colors ${
          darkMode ? 'bg-[#060918]/85 border-slate-800/80' : 'bg-white/85 border-slate-200/80'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Logo */}
          <button
            onClick={() => navigateToTab('hero')}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-blue-500 to-cyan-400 p-[1px] shadow-lg shadow-violet-600/25">
              <div
                className={`w-full h-full rounded-[11px] flex items-center justify-center ${
                  darkMode ? 'bg-slate-950' : 'bg-white'
                }`}
              >
                <Rocket className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                CampusHub
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-slate-400 -mt-1">
                Student Developer OS
              </span>
            </div>
          </button>

          {/* Desktop Section Navigation */}
          <nav className="hidden 2xl:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateToTab(item.id)}
                  className={`relative px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    isActive
                      ? 'text-white'
                      : darkMode
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 -z-10 shadow-md"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Global Search Trigger */}
            <button
              onClick={() => setSearchModalOpen(true)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-cyan-500/50'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:border-violet-400'
              }`}
              title="Global Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">Search...</span>
              <kbd className="hidden lg:inline px-1.5 py-0.5 text-[10px] rounded bg-slate-800 text-slate-400">
                ⌘K
              </kbd>
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setMessagesOpen(false);
                }}
                className={`relative p-2 rounded-xl border transition-colors ${
                  darkMode
                    ? 'bg-slate-900/90 border-slate-800 hover:border-violet-500/50'
                    : 'bg-slate-100 border-slate-200 hover:border-violet-400'
                }`}
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 text-violet-400" />
                {unreadNotifCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-pink-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadNotifCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    className={`absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border p-4 z-50 ${glassCard}`}
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800/60">
                      <span className="font-bold text-sm">Notifications ({unreadNotifCount})</span>
                      <button
                        onClick={() =>
                          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
                        }
                        className="text-xs text-cyan-400 hover:underline font-medium"
                      >
                        Mark all as read
                      </button>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/40 my-1">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() =>
                            setNotifications((prev) =>
                              prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                            )
                          }
                          className={`py-2.5 px-2 rounded-lg cursor-pointer transition-colors ${
                            !n.read ? (darkMode ? 'bg-violet-500/10' : 'bg-violet-50') : ''
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-semibold text-cyan-400">
                            <span>{n.type}</span>
                            <span className={mutedText}>{n.time}</span>
                          </div>
                          <p className="text-xs font-semibold mt-0.5">{n.title}</p>
                          <p className={`text-[11px] mt-0.5 ${mutedText}`}>{n.detail}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Direct Messages Drawer Trigger */}
            <button
              onClick={() => {
                setMessagesOpen(true);
                setNotifOpen(false);
              }}
              className={`relative p-2 rounded-xl border transition-colors ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-800 hover:border-cyan-500/50'
                  : 'bg-slate-100 border-slate-200 hover:border-violet-400'
              }`}
              aria-label="Direct Messages"
            >
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </button>

            {/* Dark/Light Theme Toggle */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className={`p-2 rounded-xl border transition-colors ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-800 text-amber-400 hover:border-amber-400/50'
                  : 'bg-slate-100 border-slate-200 text-indigo-600 hover:border-indigo-400'
              }`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Auth / User Avatar */}
            {isLoggedIn ? (
              <button
                onClick={() => navigateToTab('developers')}
                className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-xl bg-gradient-to-r from-violet-600/20 to-cyan-500/20 border border-violet-500/35 text-xs font-bold"
              >
                <span className="w-6 h-6 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 text-white flex items-center justify-center text-[10px] font-extrabold">
                  {currentUser.avatar}
                </span>
                <span className="hidden sm:inline">{currentUser.name.split(' ')[0]}</span>
              </button>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold shadow-md"
              >
                Sign In
              </button>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`2xl:hidden p-2 rounded-xl border ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
              aria-label="Open Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile / Tablet Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className={`2xl:hidden overflow-hidden border-t px-4 py-4 ${
                darkMode ? 'bg-slate-950/95 border-slate-800' : 'bg-white/95 border-slate-200'
              }`}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigateToTab(item.id)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold text-left ${
                      activeTab === item.id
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
              <div className="mt-3 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
                <span className={mutedText}>
                  Signed in as <strong>{currentUser.name}</strong> ({currentUser.university})
                </span>
                <button
                  onClick={() => {
                    setIsLoggedIn((prev) => !prev);
                    setMobileMenuOpen(false);
                  }}
                  className="text-pink-400 font-bold"
                >
                  {isLoggedIn ? 'Sign Out' : 'Demo Sign In'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ========================================================================
          MAIN ACTIVE VIEW CONTAINER (RENDERS ONLY THE SELECTED PAGE)
         ======================================================================== */}
      <main className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 min-h-[calc(100vh-11rem)]">
        <AnimatePresence mode="wait">
          {/* ======================================================================
              VIEW 1: HERO & PERSONAL DASHBOARD ANALYTICS
             ====================================================================== */}
          {activeTab === 'hero' && (
            <motion.section
              key="view-hero"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/35 bg-violet-500/10 text-violet-400 text-xs font-bold">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <span>Your Campus. Your Community. Your Next Big Idea.</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.07]">
                    Build Projects.{' '}
                    <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      Find Your Team.
                    </span>{' '}
                    <span className="bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                      Win Hackathons.
                    </span>
                  </h1>

                  <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${mutedText}`}>
                    One platform for student developers to discover projects, connect with talented
                    teammates, compete in hackathons, and build real-world innovations together.
                  </p>

                  {/* 4 Hero CTAs */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      onClick={() => navigateToTab('projects')}
                      className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-violet-600/25 flex items-center gap-2"
                    >
                      <Rocket className="w-4 h-4" />
                      Explore Projects
                    </button>
                    <button
                      onClick={() => navigateToTab('teams')}
                      className={`px-5 py-3.5 rounded-xl border font-bold text-sm flex items-center gap-2 ${
                        darkMode
                          ? 'bg-slate-900 border-violet-500/40 text-white hover:bg-violet-500/15'
                          : 'bg-white border-violet-300 text-slate-900'
                      }`}
                    >
                      <Users className="w-4 h-4 text-cyan-400" />
                      Find Your Team
                    </button>
                    <button
                      onClick={() => navigateToTab('hackathons')}
                      className={`px-5 py-3.5 rounded-xl border font-bold text-sm flex items-center gap-2 ${
                        darkMode
                          ? 'bg-slate-900/70 border-slate-800 text-amber-400 hover:border-amber-400/50'
                          : 'bg-amber-50 border-amber-200 text-amber-800'
                      }`}
                    >
                      <Trophy className="w-4 h-4" />
                      Explore Hackathons
                    </button>
                    <button
                      onClick={() => navigateToTab('workspace')}
                      className="px-5 py-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 font-bold text-sm flex items-center gap-2 hover:bg-emerald-500/25"
                    >
                      <Plus className="w-4 h-4" />
                      Open Workspace
                    </button>
                  </div>

                  {/* Animated Counters */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {[
                      { label: 'Developers', value: 2500, color: 'text-violet-400' },
                      { label: 'Projects', value: 850, color: 'text-cyan-400' },
                      { label: 'Hackathons', value: 120, color: 'text-pink-400' },
                      { label: 'Teams', value: 450, color: 'text-emerald-400' }
                    ].map((stat) => (
                      <div key={stat.label} className={`p-3.5 rounded-2xl border ${glassCard}`}>
                        <div className={`text-2xl sm:text-3xl font-extrabold ${stat.color}`}>
                          <AnimatedCounter target={stat.value} />
                        </div>
                        <div className={`text-xs font-semibold mt-0.5 ${mutedText}`}>{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Interactive 3D-Tilt Card Stack */}
                <div className="lg:col-span-5 relative">
                  <motion.div
                    whileHover={{ rotateY: -4, rotateX: 3, scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    className={`p-6 rounded-3xl border space-y-5 relative overflow-hidden ${glassCard}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        ● Live Sprint Active
                      </span>
                      <span className="text-xs font-bold text-cyan-400">96% Skill Match</span>
                    </div>

                    <div className="p-5 rounded-2xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-500 text-white space-y-2 shadow-xl">
                      <div className="text-[11px] font-bold uppercase tracking-wider opacity-85">
                        Featured Student Build
                      </div>
                      <h3 className="text-xl font-extrabold">CampusMind AI — Academic Copilot</h3>
                      <p className="text-xs text-white/90 leading-relaxed">
                        Built by Team NeuralForge (BUBT CSE) • Indexing 400+ lecture slides with hybrid
                        RAG citations.
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {['React', 'FastAPI', 'PyTorch', 'Qdrant'].map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md bg-black/25 text-[11px] font-bold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center -space-x-2">
                        {[
                          { initials: 'AR', bg: 'from-violet-600 to-cyan-500' },
                          { initials: 'NJ', bg: 'from-pink-500 to-purple-600' },
                          { initials: 'TI', bg: 'from-emerald-500 to-teal-600' },
                          { initials: 'RK', bg: 'from-orange-500 to-rose-600' }
                        ].map((av, idx) => (
                          <div
                            key={idx}
                            className={`w-8 h-8 rounded-full bg-gradient-to-tr ${av.bg} text-white text-[11px] font-extrabold flex items-center justify-center ring-2 ring-slate-950`}
                          >
                            {av.initials}
                          </div>
                        ))}
                        <span className={`pl-4 text-xs font-semibold ${mutedText}`}>
                          +42 online builders
                        </span>
                      </div>

                      <button
                        onClick={() => navigateToTab('workspace')}
                        className="px-3.5 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-500"
                      >
                        Open Workspace →
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Featured Projects Preview Strip */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-400" />
                    Trending Campus Builds This Week
                  </h2>
                  <button
                    onClick={() => navigateToTab('projects')}
                    className="text-xs font-bold text-cyan-400 hover:underline"
                  >
                    Browse All {projects.length} Projects →
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {projects.slice(0, 3).map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => setSelectedProjectModal(proj)}
                      className={`cursor-pointer p-5 rounded-2xl border transition-all hover:border-cyan-400/60 ${glassCard}`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold mb-2">
                        <span className="text-cyan-400">{proj.university} • {proj.department}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                          {proj.status}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-base">{proj.name}</h3>
                      <p className={`text-xs mt-1 line-clamp-2 ${mutedText}`}>{proj.description}</p>
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/60 text-xs">
                        <span className="font-semibold">by {proj.developer.name}</span>
                        <span className="flex items-center gap-3 text-slate-400">
                          <span className="flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-pink-400" /> {proj.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="w-3.5 h-3.5 text-cyan-400" /> {proj.comments.length}
                          </span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Dashboard & Recharts Analytics */}
              <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${glassCard}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                      Personal Developer Analytics
                    </span>
                    <h2 className="text-2xl font-extrabold mt-0.5">
                      Welcome back, {currentUser.name}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-400 font-bold border border-amber-500/30">
                      ★ {currentUser.points.toLocaleString()} XP
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-orange-500/15 text-orange-400 font-bold border border-orange-500/30">
                      🔥 {currentUser.streak}-Day Streak
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs">
                  {[
                    { label: 'Total Projects', val: projects.filter((p) => p.ownerId === 'dev-me').length + 4, color: 'text-violet-400' },
                    { label: 'Active Builds', val: projects.filter((p) => p.status === 'In Progress').length, color: 'text-cyan-400' },
                    { label: 'Teams Joined', val: 2, color: 'text-blue-400' },
                    { label: 'Hackathons', val: submissions.length + 3, color: 'text-pink-400' },
                    { label: 'Tasks Done', val: taskStats.completed, color: 'text-emerald-400' },
                    { label: 'Contributions', val: 203, color: 'text-amber-400' }
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className={`p-3.5 rounded-2xl border ${
                        darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className={`text-xl font-extrabold ${kpi.color}`}>{kpi.val}</div>
                      <div className={`mt-0.5 ${mutedText}`}>{kpi.label}</div>
                    </div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7">
                    <div className="text-xs font-bold mb-3">Monthly Commits & Community Contributions</div>
                    <div className="h-60 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={MONTHLY_ANALYTICS_DATA}>
                          <defs>
                            <linearGradient id="commitGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="contribGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1e293b' : '#e2e8f0'} />
                          <XAxis dataKey="month" tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 11 }} />
                          <YAxis tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 11 }} />
                          <Tooltip />
                          <Area type="monotone" dataKey="commits" stroke="#8B5CF6" fill="url(#commitGrad)" strokeWidth={2.5} />
                          <Area type="monotone" dataKey="contributions" stroke="#06B6D4" fill="url(#contribGrad)" strokeWidth={2.5} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="text-xs font-bold mb-3">Contribution Breakdown</div>
                    <div className="h-60 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={CONTRIBUTION_MIX_DATA}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={52}
                            outerRadius={80}
                            paddingAngle={4}
                          >
                            {CONTRIBUTION_MIX_DATA.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend wrapperStyle={{ fontSize: '11px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 2: EXPLORE PROJECTS
             ====================================================================== */}
          {activeTab === 'projects' && (
            <motion.section
              key="view-projects"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Module 01 • Student Showcase Marketplace
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Explore Student Projects
                  </h2>
                  <p className={`text-sm mt-1 ${mutedText}`}>
                    Discover open-source builds, research prototypes, and hackathon winners across
                    universities.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setProjectFormModal({
                      isNew: true,
                      name: '',
                      description: '',
                      category: 'Artificial Intelligence & Machine Learning',
                      difficulty: 'Intermediate',
                      status: 'In Progress',
                      techStack: 'React, Python, Tailwind CSS',
                      githubUrl: 'https://github.com/ayaan-rahman-dev',
                      liveDemoUrl: ''
                    })
                  }
                  className="self-start md:self-auto px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-extrabold shadow-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Submit New Project
                </button>
              </div>

              {/* Filter & Search Bar */}
              <div className={`p-4 rounded-2xl border grid sm:grid-cols-2 lg:grid-cols-4 gap-3 ${glassCard}`}>
                <div className="relative">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
                  <input
                    type="text"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="Search project, tech, university..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs outline-none ${inputField}`}
                  />
                </div>

                <select
                  value={projectCategoryFilter}
                  onChange={(e) => setProjectCategoryFilter(e.target.value)}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold outline-none ${inputField}`}
                >
                  <option value="All">All Categories</option>
                  <option value="Artificial Intelligence & Machine Learning">AI & Machine Learning</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Data Science">Data Science</option>
                  <option value="IoT & Robotics">IoT & Robotics</option>
                  <option value="Blockchain">Blockchain</option>
                  <option value="Software Engineering">Software Engineering</option>
                </select>

                <select
                  value={projectStatusFilter}
                  onChange={(e) => setProjectStatusFilter(e.target.value)}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold outline-none ${inputField}`}
                >
                  <option value="All">All Statuses</option>
                  <option value="Idea">Idea</option>
                  <option value="Planning">Planning</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Published">Published</option>
                </select>

                <select
                  value={projectSort}
                  onChange={(e) => setProjectSort(e.target.value)}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold outline-none ${inputField}`}
                >
                  <option value="Popular">Sort: Most Popular</option>
                  <option value="Trending">Sort: Trending</option>
                  <option value="Latest">Sort: Latest</option>
                </select>
              </div>

              {/* Project Cards Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    whileHover={{ y: -4 }}
                    className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors hover:border-cyan-400/50 ${glassCard}`}
                  >
                    <div>
                      <div className={`h-28 bg-gradient-to-r ${project.thumbnailGradient} p-4 flex flex-col justify-between text-white relative`}>
                        <div className="flex items-center justify-between text-[10px] font-extrabold">
                          <span className="px-2 py-0.5 rounded-md bg-black/30 backdrop-blur-md">
                            {project.university} • {project.department}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-md">
                            {project.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold bg-black/30 px-2 py-0.5 rounded">
                            Team {project.teamName}
                          </span>
                          {project.hasDemoVideo && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-white text-slate-900 px-2 py-0.5 rounded-full">
                              <Play className="w-2.5 h-2.5 fill-current" /> Demo
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-4 space-y-3">
                        <div>
                          <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                            {project.category}
                          </div>
                          <h3
                            onClick={() => setSelectedProjectModal(project)}
                            className="font-extrabold text-base mt-0.5 cursor-pointer hover:text-cyan-400 transition-colors line-clamp-1"
                          >
                            {project.name}
                          </h3>
                          <p className={`text-xs mt-1 line-clamp-2 ${mutedText}`}>
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-800/50 text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-500 text-white text-[10px] font-extrabold flex items-center justify-center">
                              {project.developer.avatar}
                            </div>
                            <span className="font-semibold truncate max-w-[100px]">
                              {project.developer.name}
                            </span>
                          </div>
                          <span className={`text-[10px] font-bold ${mutedText}`}>
                            {project.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 py-3 border-t border-slate-800/50 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleToggleProjectLike(project.id)}
                          className={`flex items-center gap-1 font-bold ${
                            project.liked ? 'text-pink-500' : mutedText
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${project.liked ? 'fill-current' : ''}`} />
                          {project.likes}
                        </button>
                        <button
                          onClick={() => setSelectedProjectModal(project)}
                          className={`flex items-center gap-1 font-bold ${mutedText} hover:text-cyan-400`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          {project.comments.length}
                        </button>
                        <button
                          onClick={() => handleToggleProjectBookmark(project.id)}
                          className={project.bookmarked ? 'text-amber-400' : mutedText}
                        >
                          {project.bookmarked ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="GitHub Repository"
                          className="p-1.5 rounded-lg border border-slate-700/70 hover:border-cyan-400"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() => setSelectedProjectModal(project)}
                          className="px-2.5 py-1 rounded-lg bg-violet-600 text-white text-[11px] font-bold"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 3: HACKATHONS & SUBMISSION PORTAL
             ====================================================================== */}
          {activeTab === 'hackathons' && (
            <motion.section
              key="view-hackathons"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Module 02 • Competitions & Sprints
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Hackathon Explorer
                  </h2>
                  <p className={`text-sm mt-1 ${mutedText}`}>
                    Compete in university, national, and international hackathons with live countdowns
                    and team registration.
                  </p>
                </div>

                <button
                  onClick={() => setSubmissionModalOpen(true)}
                  className="self-start md:self-auto px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-pink-600 text-white text-xs font-extrabold shadow-lg flex items-center gap-2"
                >
                  <Trophy className="w-4 h-4" />
                  Register & Submit Proposal
                </button>
              </div>

              <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row gap-3 ${glassCard}`}>
                <div className="relative flex-1">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
                  <input
                    type="text"
                    value={hackathonSearch}
                    onChange={(e) => setHackathonSearch(e.target.value)}
                    placeholder="Search hackathons, organizers, technologies..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs outline-none ${inputField}`}
                  />
                </div>
                <select
                  value={hackathonTypeFilter}
                  onChange={(e) => setHackathonTypeFilter(e.target.value)}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none ${inputField}`}
                >
                  <option value="All">All Event Types & Modes</option>
                  <option value="Upcoming Hackathons">Upcoming Hackathons</option>
                  <option value="Ongoing Hackathons">Ongoing Hackathons</option>
                  <option value="Completed Hackathons">Completed Hackathons</option>
                  <option value="University Hackathons">University Hackathons</option>
                  <option value="National Hackathons">National Hackathons</option>
                  <option value="International Hackathons">International Hackathons</option>
                  <option value="Online Events">Online Events</option>
                  <option value="Offline Events">Offline Events</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredHackathons.map((hack) => {
                  const isSaved = savedHackathons.includes(hack.id);
                  return (
                    <motion.div
                      key={hack.id}
                      whileHover={{ y: -4 }}
                      className={`rounded-3xl border overflow-hidden flex flex-col justify-between ${glassCard}`}
                    >
                      <div>
                        <div className={`h-28 bg-gradient-to-r ${hack.bannerGradient} p-5 text-white flex flex-col justify-between`}>
                          <div className="flex items-center justify-between text-[11px] font-bold">
                            <span className="px-2.5 py-0.5 rounded-full bg-black/30">{hack.scope}</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-white/20">{hack.mode}</span>
                          </div>
                          <div className="text-lg font-extrabold tracking-tight">{hack.prizePool} Prize Pool</div>
                        </div>

                        <div className="p-5 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-cyan-400">{hack.organizer}</span>
                            <CountdownBadge targetDate={hack.deadline} />
                          </div>

                          <h3 className="text-lg font-extrabold leading-snug">{hack.name}</h3>
                          <p className={`text-xs line-clamp-2 ${mutedText}`}>{hack.description}</p>

                          <div className={`space-y-1.5 text-xs pt-2 ${mutedText}`}>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                              <span className="truncate">{hack.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                              <span>Team Size: {hack.teamSize}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {hack.requiredTech.map((tech) => (
                              <span
                                key={tech}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                  darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="px-5 py-4 border-t border-slate-800/50 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedHackathonModal(hack)}
                            className={`px-3 py-2 rounded-xl border text-xs font-bold ${
                              darkMode ? 'border-slate-700 hover:border-cyan-400' : 'border-slate-300'
                            }`}
                          >
                            Rules & Info
                          </button>
                          <button
                            onClick={() => {
                              setSavedHackathons((prev) =>
                                prev.includes(hack.id)
                                  ? prev.filter((id) => id !== hack.id)
                                  : [...prev, hack.id]
                              );
                              showToast(isSaved ? 'Removed reminder' : 'Hackathon deadline reminder saved!');
                            }}
                            className={`p-2 rounded-xl border ${
                              isSaved ? 'border-amber-400 text-amber-400' : 'border-slate-700/70'
                            }`}
                            title="Save Hackathon"
                          >
                            <Bookmark className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          onClick={() => {
                            setSubmissionForm((prev) => ({ ...prev, hackathonId: hack.id }));
                            setSubmissionModalOpen(true);
                          }}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-bold shadow-md"
                        >
                          Register Now
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Active Hackathon Submissions Tracker */}
              <div className={`p-6 sm:p-8 rounded-3xl border space-y-5 ${glassCard}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                      Submission Tracker
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                      Your Hackathon Registrations & Submissions
                    </h3>
                  </div>
                  <button
                    onClick={() => setSubmissionModalOpen(true)}
                    className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    New Submission
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {submissions.map((sub) => (
                    <div
                      key={sub.id}
                      className={`p-5 rounded-2xl border space-y-2.5 text-xs ${
                        darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-cyan-400">{sub.hackathonName}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-bold text-[10px]">
                          {sub.status}
                        </span>
                      </div>
                      <div className="text-base font-extrabold">{sub.projectTitle}</div>
                      <div className={mutedText}>
                        Team: <strong>{sub.teamName}</strong> • Stack: {sub.techStack}
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                        <span>Deadline: {sub.deadline}</span>
                        <a
                          href={sub.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-violet-400 font-bold hover:underline"
                        >
                          GitHub Submission →
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 4: FIND TEAMS
             ====================================================================== */}
          {activeTab === 'teams' && (
            <motion.section
              key="view-teams"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                    Module 03 • Smart Teammate Matching
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Find Your Dream Team
                  </h2>
                  <p className={`text-sm mt-1 ${mutedText}`}>
                    Teams ranked by Smart Skill Match Score against your profile ({currentUser.skills.slice(0, 4).join(', ')}).
                  </p>
                </div>

                <button
                  onClick={() => setCreateTeamModalOpen(true)}
                  className="self-start md:self-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 text-xs font-extrabold shadow-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Create New Team
                </button>
              </div>

              <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row gap-3 ${glassCard}`}>
                <div className="relative flex-1">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
                  <input
                    type="text"
                    value={teamSearch}
                    onChange={(e) => setTeamSearch(e.target.value)}
                    placeholder="Search teams, projects, required skills..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs outline-none ${inputField}`}
                  />
                </div>
                <select
                  value={teamRoleFilter}
                  onChange={(e) => setTeamRoleFilter(e.target.value)}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none ${inputField}`}
                >
                  <option value="All">All Open Roles</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="AI/ML Engineer">AI/ML Engineer</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="Mobile App Developer">Mobile App Developer</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {teamsWithMatchScore.map((team) => (
                  <div key={team.id} className={`p-6 rounded-3xl border space-y-4 ${glassCard}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-extrabold">{team.name}</h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              team.status === 'Recruiting'
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : 'bg-slate-700 text-slate-300'
                            }`}
                          >
                            {team.status} ({team.members.length}/{team.maxSize})
                          </span>
                        </div>
                        <p className="text-xs font-bold text-cyan-400 mt-0.5">
                          Project: {team.projectTitle}
                        </p>
                      </div>

                      <div className="px-3 py-1.5 rounded-xl bg-violet-500/15 border border-violet-500/30 text-right shrink-0">
                        <div className="text-sm font-extrabold text-violet-400">{team.matchScore}%</div>
                        <div className="text-[10px] font-semibold text-slate-400">Skill Match</div>
                      </div>
                    </div>

                    <p className={`text-xs leading-relaxed ${mutedText}`}>{team.description}</p>

                    <div className="space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Current Members
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {team.members.map((m, idx) => (
                          <span
                            key={idx}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold ${
                              darkMode ? 'bg-slate-800/90' : 'bg-slate-100'
                            }`}
                          >
                            <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-500 text-white text-[9px] font-extrabold flex items-center justify-center">
                              {m.avatar}
                            </span>
                            {m.name} <span className={`text-[10px] ${mutedText}`}>({m.role})</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {team.openPositions.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                          Open Positions & Needed Skills
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {team.openPositions.map((pos) => (
                            <span
                              key={pos}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                            >
                              + {pos}
                            </span>
                          ))}
                          {team.skillsNeeded.map((sk) => (
                            <span
                              key={sk}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                                darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {team.leaderId === 'dev-me' && team.pendingRequests.length > 0 && (
                      <div className="p-3.5 rounded-2xl bg-violet-500/10 border border-violet-500/30 space-y-2.5">
                        <div className="text-xs font-extrabold text-violet-300">
                          Pending Join Requests ({team.pendingRequests.length})
                        </div>
                        {team.pendingRequests.map((req) => (
                          <div
                            key={req.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs pt-2 border-t border-violet-500/20"
                          >
                            <div>
                              <span className="font-bold">{req.applicantName}</span> ({req.university}) →{' '}
                              <span className="text-cyan-400 font-semibold">{req.role}</span>
                              <p className={`text-[11px] mt-0.5 ${mutedText}`}>"{req.note}"</p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                onClick={() => handleReviewJoinRequest(team.id, req.id, 'accept')}
                                className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold"
                              >
                                Accept
                              </button>
                              <button
                                onClick={() => handleReviewJoinRequest(team.id, req.id, 'reject')}
                                className="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-400 font-bold"
                              >
                                Reject
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-slate-800/50 flex items-center justify-between text-xs">
                      <span className={mutedText}>Target: {team.hackathonTarget}</span>
                      {team.leaderId !== 'dev-me' && team.status === 'Recruiting' && (
                        <button
                          onClick={() => {
                            setJoinTeamModal(team);
                            setJoinRoleSelect(team.openPositions[0] || 'Full Stack Developer');
                          }}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold"
                        >
                          Request to Join
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 5: DEVELOPERS DIRECTORY & PROFILE
             ====================================================================== */}
          {activeTab === 'developers' && (
            <motion.section
              key="view-developers"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                    Module 04 • Student Identity & Network
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Student Developer Profiles
                  </h2>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
                  <input
                    type="text"
                    value={devSearch}
                    onChange={(e) => setDevSearch(e.target.value)}
                    placeholder="Search developers or skills..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs outline-none ${inputField}`}
                  />
                </div>
              </div>

              {/* Current User Profile Banner Card */}
              <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${glassCard}`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div
                      className={`w-20 h-20 rounded-3xl bg-gradient-to-tr ${currentUser.avatarBg} text-white text-2xl font-extrabold flex items-center justify-center shadow-xl shrink-0`}
                    >
                      {currentUser.avatar}
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-2xl font-extrabold">{currentUser.name}</h3>
                        <span className="text-xs font-bold text-cyan-400">{currentUser.handle}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-violet-500/15 text-violet-300 border border-violet-500/30">
                          {currentUser.university} • Dept. of {currentUser.department}
                        </span>
                      </div>
                      <p className={`text-sm max-w-2xl ${mutedText}`}>{currentUser.bio}</p>

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-300">
                          <Shield className="w-3.5 h-3.5 text-emerald-400" />
                          Student ID: {currentUser.showEmailPublic ? currentUser.studentId : '••••••••418 (Private)'}
                        </span>
                        <button
                          onClick={() =>
                            setCurrentUser((prev) => ({
                              ...prev,
                              showEmailPublic: !prev.showEmailPublic
                            }))
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 text-cyan-400 font-semibold"
                        >
                          {currentUser.showEmailPublic ? (
                            <>
                              <Eye className="w-3.5 h-3.5" /> {currentUser.email}
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5" /> Email Hidden (Click to reveal)
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                      href={currentUser.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl border border-slate-700 hover:border-cyan-400"
                      title="GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={currentUser.portfolio}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl border border-slate-700 hover:border-cyan-400"
                      title="Portfolio"
                    >
                      <Globe className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => {
                        setProfileDraft(currentUser);
                        setEditProfileModalOpen(true);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit Profile
                    </button>
                  </div>
                </div>

                {/* Skills & Achievement Badges */}
                <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-800/60">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Verified Tech Stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentUser.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-xl text-xs font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Achievement Badges
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {currentUser.badges.map((badge) => (
                        <span
                          key={badge}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30"
                        >
                          <Award className="w-3.5 h-3.5" />
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Peer Student Developer Directory */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {developers
                  .filter(
                    (d) =>
                      d.name.toLowerCase().includes(devSearch.toLowerCase()) ||
                      d.university.toLowerCase().includes(devSearch.toLowerCase()) ||
                      d.skills.some((s) => s.toLowerCase().includes(devSearch.toLowerCase()))
                  )
                  .map((dev) => (
                    <div key={dev.id} className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 ${glassCard}`}>
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${dev.avatarBg} text-white font-extrabold flex items-center justify-center`}
                            >
                              {dev.avatar}
                            </div>
                            <div>
                              <h4 className="font-extrabold text-base">{dev.name}</h4>
                              <p className="text-xs font-semibold text-cyan-400">
                                {dev.university} • {dev.department}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              setDevelopers((prev) =>
                                prev.map((d) => (d.id === dev.id ? { ...d, following: !d.following } : d))
                              )
                            }
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 ${
                              dev.following
                                ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
                                : 'bg-violet-600 text-white'
                            }`}
                          >
                            {dev.following ? (
                              <>
                                <UserCheck className="w-3.5 h-3.5" /> Following
                              </>
                            ) : (
                              <>
                                <UserPlus className="w-3.5 h-3.5" /> Follow
                              </>
                            )}
                          </button>
                        </div>

                        <p className={`text-xs mt-3 ${mutedText}`}>{dev.bio}</p>

                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {dev.skills.map((s) => (
                            <span
                              key={s}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-800/50 flex items-center justify-between text-xs">
                        <span>
                          <strong>{dev.projectsCount}</strong> Projects • <strong>{dev.hackathonWins}</strong> Wins
                        </span>
                        <button
                          onClick={() => setSelectedDevModal(dev)}
                          className="text-cyan-400 font-bold hover:underline"
                        >
                          View Profile →
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 6: COLLABORATION WORKSPACE
             ====================================================================== */}
          {activeTab === 'workspace' && (
            <motion.section
              key="view-workspace"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-pink-400">
                    Module 05 • Team Execution Studio
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Collaboration Workspace: NeuralForge
                  </h2>
                  <p className={`text-sm mt-1 ${mutedText}`}>
                    Sprint Completion: <strong className="text-emerald-400">{taskStats.pct}%</strong> ({taskStats.completed}/{taskStats.total} tasks completed)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {['kanban', 'milestones', 'discussion'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setWorkspaceTab(tab)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize ${
                        workspaceTab === tab
                          ? 'bg-violet-600 text-white'
                          : darkMode
                          ? 'bg-slate-900 text-slate-300 border border-slate-800'
                          : 'bg-white text-slate-700 border border-slate-200'
                      }`}
                    >
                      {tab === 'kanban' ? 'Kanban Board' : tab}
                    </button>
                  ))}
                  <button
                    onClick={() => setNewTaskModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    Add Task
                  </button>
                </div>
              </div>

              <div className={`p-5 rounded-3xl border space-y-4 ${glassCard}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span>BUBT Hackathon MVP Sprint Progress</span>
                      <span className="text-cyan-400">{taskStats.pct}%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        style={{ width: `${taskStats.pct}%` }}
                        className="h-full bg-gradient-to-r from-violet-500 via-blue-500 to-emerald-400 transition-all duration-500"
                      />
                    </div>
                  </div>
                  <input
                    type="text"
                    value={taskSearch}
                    onChange={(e) => setTaskSearch(e.target.value)}
                    placeholder="Filter sprint tasks..."
                    className={`sm:w-64 px-3.5 py-2 rounded-xl border text-xs outline-none ${inputField}`}
                  />
                </div>

                {workspaceTab === 'kanban' && (
                  <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 pt-2">
                    {['To Do', 'In Progress', 'Review', 'Completed'].map((col) => {
                      const colTasks = tasks.filter(
                        (t) =>
                          t.status === col &&
                          t.title.toLowerCase().includes(taskSearch.toLowerCase())
                      );
                      return (
                        <div
                          key={col}
                          className={`p-3.5 rounded-2xl border space-y-3 ${
                            darkMode ? 'bg-slate-950/60 border-slate-800/90' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold">{col}</span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/15 text-violet-400">
                              {colTasks.length}
                            </span>
                          </div>

                          <div className="space-y-2.5">
                            {colTasks.map((task) => (
                              <div
                                key={task.id}
                                className={`p-3.5 rounded-xl border space-y-2 ${glassCard}`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                      task.priority === 'High'
                                        ? 'bg-rose-500/15 text-rose-400'
                                        : task.priority === 'Medium'
                                        ? 'bg-amber-500/15 text-amber-400'
                                        : 'bg-cyan-500/15 text-cyan-400'
                                    }`}
                                  >
                                    {task.priority}
                                  </span>
                                  <button
                                    onClick={() =>
                                      setTasks((prev) => prev.filter((t) => t.id !== task.id))
                                    }
                                    className="text-slate-500 hover:text-rose-400"
                                    title="Delete Task"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <div className="text-xs font-bold leading-snug">{task.title}</div>
                                <p className={`text-[11px] line-clamp-2 ${mutedText}`}>
                                  {task.description}
                                </p>

                                <div className="flex items-center justify-between pt-2 border-t border-slate-800/50 text-[10px]">
                                  <span className="font-semibold text-cyan-400">{task.assignee}</span>
                                  <select
                                    value={task.status}
                                    onChange={(e) => handleCycleTaskStatus(task.id, e.target.value)}
                                    className={`px-1.5 py-0.5 rounded border text-[10px] font-bold outline-none ${inputField}`}
                                  >
                                    <option value="To Do">To Do</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Review">Review</option>
                                    <option value="Completed">Completed</option>
                                  </select>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {workspaceTab === 'milestones' && (
                  <div className="grid md:grid-cols-3 gap-4 pt-2">
                    {[
                      { title: 'Milestone 1: Vector Ingestion Pipeline', date: 'Completed Nov 25', done: true },
                      { title: 'Milestone 2: Citation UI & Flashcard Studio', date: 'Due Dec 05', done: false },
                      { title: 'Milestone 3: Live Demo & Pitch Deck', date: 'Due Dec 08', done: false }
                    ].map((ms) => (
                      <div
                        key={ms.title}
                        className={`p-4 rounded-2xl border flex items-start gap-3 ${
                          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        {ms.done ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="text-xs font-extrabold">{ms.title}</div>
                          <div className={`text-[11px] mt-1 ${mutedText}`}>{ms.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {workspaceTab === 'discussion' && (
                  <div className="grid lg:grid-cols-12 gap-4 pt-2">
                    <div className="lg:col-span-8 space-y-3">
                      {workspaceNotes.map((note) => (
                        <div
                          key={note.id}
                          className={`p-3.5 rounded-2xl border text-xs ${
                            darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="flex justify-between font-bold text-cyan-400 mb-1">
                            <span>{note.author}</span>
                            <span className={mutedText}>{note.time}</span>
                          </div>
                          <p>{note.text}</p>
                        </div>
                      ))}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!workspaceNoteInput.trim()) return;
                          setWorkspaceNotes((prev) => [
                            ...prev,
                            {
                              id: `n-${Date.now()}`,
                              author: currentUser.name,
                              text: workspaceNoteInput.trim(),
                              time: 'Just now'
                            }
                          ]);
                          setWorkspaceNoteInput('');
                        }}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          value={workspaceNoteInput}
                          onChange={(e) => setWorkspaceNoteInput(e.target.value)}
                          placeholder="Post a sprint update to NeuralForge..."
                          className={`flex-1 px-3.5 py-2 rounded-xl border text-xs outline-none ${inputField}`}
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold"
                        >
                          Post
                        </button>
                      </form>
                    </div>
                    <div className="lg:col-span-4 space-y-3 text-xs">
                      <div className={`p-4 rounded-2xl border space-y-2 ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="font-extrabold text-sm text-cyan-400">Shared Sprint Files</div>
                        <div>• Architecture_Diagram_v2.fig</div>
                        <div>• BUBT_Syllabus_Benchmark.json</div>
                        <div>• Pitch_Deck_Draft.pdf</div>
                      </div>
                      <div className={`p-4 rounded-2xl border space-y-2 ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="font-extrabold text-sm text-violet-400">Upcoming Team Syncs</div>
                        <div>• Daily Standup — Tonight at 9:30 PM (Discord Voice)</div>
                        <div>• Live Demo Dry-Run — Dec 07 at 8:00 PM</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 7: GITHUB REPOSITORY INTEGRATION
             ====================================================================== */}
          {activeTab === 'github' && (
            <motion.section
              key="view-github"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                    Module 06 • Source Control & Stack Detection
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    GitHub Repository Integration
                  </h2>
                  <p className={`text-xs mt-1 ${mutedText}`}>
                    Demo Mode: Showcase repositories, language breakdown, and automated stack detection
                    (requires GitHub OAuth backend for live webhook sync).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => {
                      setGithubConnected((prev) => !prev);
                      showToast(githubConnected ? 'Disconnected demo GitHub account' : 'Connected @ayaan-rahman-dev');
                    }}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                      githubConnected
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
                        : 'border-slate-700'
                    }`}
                  >
                    <Github className="w-4 h-4" />
                    {githubConnected ? 'Connected: @ayaan-rahman-dev' : 'Connect GitHub Account'}
                  </button>
                  <button
                    onClick={() => setAddRepoModalOpen(true)}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    Add Repository
                  </button>
                </div>
              </div>

              <div className="relative max-w-md">
                <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
                <input
                  type="text"
                  value={repoSearch}
                  onChange={(e) => setRepoSearch(e.target.value)}
                  placeholder="Search connected repositories..."
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs outline-none ${inputField}`}
                />
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {repos
                  .filter(
                    (r) =>
                      r.name.toLowerCase().includes(repoSearch.toLowerCase()) ||
                      r.description.toLowerCase().includes(repoSearch.toLowerCase())
                  )
                  .map((repo) => (
                    <div key={repo.id} className={`p-5 rounded-3xl border flex flex-col justify-between space-y-4 ${glassCard}`}>
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Github className="w-5 h-5 text-cyan-400 shrink-0" />
                            <h3 className="font-extrabold text-base">{repo.name}</h3>
                          </div>
                          <button
                            onClick={() => setRepos((prev) => prev.filter((r) => r.id !== repo.id))}
                            className="text-slate-500 hover:text-rose-400"
                            title="Remove Repository"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className={`text-xs leading-relaxed ${mutedText}`}>{repo.description}</p>

                        <div className="flex flex-wrap gap-1.5">
                          {repo.detectedStack.map((st) => (
                            <span
                              key={st}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {st}
                            </span>
                          ))}
                        </div>

                        <div className={`p-2.5 rounded-xl text-[11px] font-mono ${darkMode ? 'bg-slate-950/70 text-slate-300' : 'bg-slate-100 text-slate-700'}`}>
                          <GitBranch className="w-3 h-3 inline mr-1.5 text-emerald-400" />
                          {repo.latestCommit}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-800/50 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 font-semibold">
                            <span
                              style={{ backgroundColor: repo.langColor }}
                              className="w-2.5 h-2.5 rounded-full"
                            />
                            {repo.primaryLang}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-amber-400" /> {repo.stars}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork className="w-3.5 h-3.5 text-cyan-400" /> {repo.forks}
                          </span>
                        </div>
                        <a
                          href={repo.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-cyan-400 font-bold hover:underline flex items-center gap-1"
                        >
                          Repo <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 8: COMMUNITY FORUM
             ====================================================================== */}
          {activeTab === 'community' && (
            <motion.section
              key="view-community"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-pink-400">
                    Module 08 • Peer Knowledge & Discussions
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Developer Community Forum
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={postCategoryFilter}
                    onChange={(e) => setPostCategoryFilter(e.target.value)}
                    className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold outline-none ${inputField}`}
                  >
                    <option value="All">All Topics</option>
                    <option value="Project Discussion">Project Discussion</option>
                    <option value="Hackathon Discussion">Hackathon Discussion</option>
                    <option value="Programming Help">Programming Help</option>
                    <option value="Team Recruitment">Team Recruitment</option>
                  </select>
                  <button
                    onClick={() => setCreatePostModalOpen(true)}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    Create Post
                  </button>
                </div>
              </div>

              <div className="space-y-4 max-w-4xl">
                {posts
                  .filter((p) => postCategoryFilter === 'All' || p.category === postCategoryFilter)
                  .map((post) => (
                    <div key={post.id} className={`p-5 sm:p-6 rounded-3xl border space-y-4 ${glassCard}`}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 to-cyan-500 text-white font-extrabold text-xs flex items-center justify-center">
                            {post.avatar}
                          </div>
                          <div>
                            <div className="font-extrabold text-sm">{post.author}</div>
                            <div className={`text-[11px] ${mutedText}`}>
                              {post.university} • {post.department} • {post.time}
                            </div>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-violet-500/15 text-violet-300">
                          {post.category}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed">{post.content}</p>

                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span key={tag} className="text-xs font-bold text-cyan-400">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-slate-800/50 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() =>
                              setPosts((prev) =>
                                prev.map((item) =>
                                  item.id === post.id
                                    ? {
                                        ...item,
                                        liked: !item.liked,
                                        likes: item.liked ? item.likes - 1 : item.likes + 1
                                      }
                                    : item
                                )
                              )
                            }
                            className={`flex items-center gap-1.5 font-bold ${
                              post.liked ? 'text-pink-500' : mutedText
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${post.liked ? 'fill-current' : ''}`} />
                            {post.likes} Likes
                          </button>
                          <span className={`flex items-center gap-1.5 font-bold ${mutedText}`}>
                            <MessageCircle className="w-4 h-4" />
                            {post.replies.length} Replies
                          </span>
                        </div>

                        <button
                          onClick={() =>
                            setPosts((prev) =>
                              prev.map((item) =>
                                item.id === post.id ? { ...item, bookmarked: !item.bookmarked } : item
                              )
                            )
                          }
                          className={post.bookmarked ? 'text-amber-400' : mutedText}
                        >
                          <Bookmark className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Nested Replies & Reply Input */}
                      <div className="space-y-2.5 pl-4 border-l-2 border-violet-500/30">
                        {post.replies.map((rep) => (
                          <div key={rep.id} className="text-xs">
                            <span className="font-bold text-cyan-400">{rep.author}</span>{' '}
                            <span className={`text-[10px] ${mutedText}`}>({rep.time})</span>
                            <p className="mt-0.5">{rep.text}</p>
                          </div>
                        ))}
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleReplyPost(post.id);
                          }}
                          className="flex gap-2 pt-1"
                        >
                          <input
                            type="text"
                            value={postReplyDrafts[post.id] || ''}
                            onChange={(e) =>
                              setPostReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                            }
                            placeholder="Write a helpful reply..."
                            className={`flex-1 px-3 py-1.5 rounded-xl border text-xs outline-none ${inputField}`}
                          />
                          <button type="submit" className="px-3 py-1.5 rounded-xl bg-violet-600 text-white font-bold">
                            Reply
                          </button>
                        </form>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 9: PROJECT IDEAS & INNOVATION HUB
             ====================================================================== */}
          {activeTab === 'ideas' && (
            <motion.section
              key="view-ideas"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Module 09 • Capstone & Hackathon Prompts
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                    Project Ideas & Innovation Hub
                  </h2>
                </div>

                <button
                  onClick={() => setCreateIdeaModalOpen(true)}
                  className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 text-xs font-extrabold flex items-center gap-1.5"
                >
                  <Lightbulb className="w-4 h-4" />
                  Submit Project Idea
                </button>
              </div>

              <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row gap-3 ${glassCard}`}>
                <div className="relative flex-1">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
                  <input
                    type="text"
                    value={ideaSearch}
                    onChange={(e) => setIdeaSearch(e.target.value)}
                    placeholder="Search project ideas, domains, tech..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs outline-none ${inputField}`}
                  />
                </div>
                <select
                  value={ideaCategoryFilter}
                  onChange={(e) => setIdeaCategoryFilter(e.target.value)}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none ${inputField}`}
                >
                  <option value="All">All Innovation Domains</option>
                  <option value="Smart Campus">Smart Campus</option>
                  <option value="Agriculture Technology">Agriculture Technology</option>
                  <option value="Education Technology">Education Technology</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {ideas
                  .filter(
                    (i) =>
                      (ideaCategoryFilter === 'All' || i.category === ideaCategoryFilter) &&
                      (i.title.toLowerCase().includes(ideaSearch.toLowerCase()) ||
                        i.problem.toLowerCase().includes(ideaSearch.toLowerCase()))
                  )
                  .map((idea) => (
                    <div key={idea.id} className={`p-5 rounded-3xl border flex flex-col justify-between space-y-4 ${glassCard}`}>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span className="text-amber-400">{idea.category}</span>
                          <span className="px-2 py-0.5 rounded bg-violet-500/15 text-violet-300">
                            {idea.difficulty} • {idea.duration}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold">{idea.title}</h3>
                        <p className={`text-xs ${mutedText}`}>
                          <strong className="text-rose-400">Problem:</strong> {idea.problem}
                        </p>
                        <p className={`text-xs ${mutedText}`}>
                          <strong className="text-emerald-400">Solution:</strong> {idea.solution}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {idea.techStack.map((t) => (
                            <span
                              key={t}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-800/50 flex items-center justify-between text-xs">
                        <button
                          onClick={() => setSelectedIdeaModal(idea)}
                          className="font-bold text-cyan-400 hover:underline"
                        >
                          View Spec
                        </button>
                        <button
                          onClick={() => handleStartProjectFromIdea(idea)}
                          className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold"
                        >
                          Start Project →
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 10: COMMUNITY LEADERBOARD
             ====================================================================== */}
          {activeTab === 'leaderboard' && (
            <motion.section
              key="view-leaderboard"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Module 10 • Campus Recognition & Gamification
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                  Community Leaderboard
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {['Top Developers', 'Most Active Contributors', 'Hackathon Winners'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setLeaderboardFilter(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                      leaderboardFilter === cat
                        ? 'bg-gradient-to-r from-amber-500 to-pink-600 text-white'
                        : darkMode
                        ? 'bg-slate-900 text-slate-300 border border-slate-800'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className={`rounded-3xl border overflow-hidden ${glassCard}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className={darkMode ? 'bg-slate-950/80 text-slate-400' : 'bg-slate-100 text-slate-600'}>
                      <tr>
                        <th className="py-3.5 px-5 font-extrabold">Rank</th>
                        <th className="py-3.5 px-5 font-extrabold">Student Builder</th>
                        <th className="py-3.5 px-5 font-extrabold">University</th>
                        <th className="py-3.5 px-5 font-extrabold">Projects</th>
                        <th className="py-3.5 px-5 font-extrabold">Hackathon Wins</th>
                        <th className="py-3.5 px-5 font-extrabold text-right">XP Points</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {[
                        {
                          rank: 1,
                          name: currentUser.name,
                          avatar: currentUser.avatar,
                          university: currentUser.university,
                          projects: 6,
                          wins: 5,
                          points: currentUser.points,
                          isMe: true
                        },
                        ...developers.map((d, idx) => ({
                          rank: idx + 2,
                          name: d.name,
                          avatar: d.avatar,
                          university: d.university,
                          projects: d.projectsCount,
                          wins: d.hackathonWins,
                          points: d.points,
                          isMe: false
                        }))
                      ]
                        .sort((a, b) =>
                          leaderboardFilter === 'Hackathon Winners'
                            ? b.wins - a.wins
                            : b.points - a.points
                        )
                        .map((row, idx) => (
                          <tr
                            key={row.name}
                            className={row.isMe ? (darkMode ? 'bg-violet-500/10' : 'bg-violet-50') : ''}
                          >
                            <td className="py-4 px-5 font-extrabold text-sm">
                              {idx === 0 ? '🥇 #1' : idx === 1 ? '🥈 #2' : idx === 2 ? '🥉 #3' : `#${idx + 1}`}
                            </td>
                            <td className="py-4 px-5 font-bold flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 text-white text-[10px] font-extrabold flex items-center justify-center">
                                {row.avatar}
                              </span>
                              <span>
                                {row.name}{' '}
                                {row.isMe && (
                                  <span className="ml-1 px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10px]">
                                    You
                                  </span>
                                )}
                              </span>
                            </td>
                            <td className="py-4 px-5 font-semibold">{row.university}</td>
                            <td className="py-4 px-5">{row.projects}</td>
                            <td className="py-4 px-5">{row.wins}</td>
                            <td className="py-4 px-5 text-right font-extrabold text-cyan-400">
                              {row.points.toLocaleString()} XP
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.section>
          )}

          {/* ======================================================================
              VIEW 11: LEARNING & RESOURCE CENTER
             ====================================================================== */}
          {activeTab === 'resources' && (
            <motion.section
              key="view-resources"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Module 11 • Guides, Docs & Playbooks
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                  Learning & Resource Center
                </h2>
              </div>

              <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row gap-3 ${glassCard}`}>
                <div className="relative flex-1">
                  <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
                  <input
                    type="text"
                    value={resourceSearch}
                    onChange={(e) => setResourceSearch(e.target.value)}
                    placeholder="Search tutorials, Git guides, API docs..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs outline-none ${inputField}`}
                  />
                </div>
                <select
                  value={resourceCategoryFilter}
                  onChange={(e) => setResourceCategoryFilter(e.target.value)}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none ${inputField}`}
                >
                  <option value="All">All Categories</option>
                  <option value="Git & GitHub Guide">Git & GitHub Guide</option>
                  <option value="Hackathon Preparation">Hackathon Preparation</option>
                  <option value="Programming Tutorials">Programming Tutorials</option>
                  <option value="Open Source Contribution Guide">Open Source Contribution Guide</option>
                  <option value="UI/UX Resources">UI/UX Resources</option>
                  <option value="Project Documentation">Project Documentation</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {resources
                  .filter(
                    (r) =>
                      (resourceCategoryFilter === 'All' || r.category === resourceCategoryFilter) &&
                      (r.title.toLowerCase().includes(resourceSearch.toLowerCase()) ||
                        r.description.toLowerCase().includes(resourceSearch.toLowerCase()))
                  )
                  .map((res) => (
                    <div key={res.id} className={`p-5 rounded-3xl border flex flex-col justify-between space-y-4 ${glassCard}`}>
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span className="text-cyan-400">{res.category}</span>
                          <button
                            onClick={() =>
                              setResources((prev) =>
                                prev.map((item) =>
                                  item.id === res.id ? { ...item, bookmarked: !item.bookmarked } : item
                                )
                              )
                            }
                            className={res.bookmarked ? 'text-amber-400' : mutedText}
                          >
                            <Bookmark className="w-4 h-4" />
                          </button>
                        </div>
                        <h3 className="text-base font-extrabold">{res.title}</h3>
                        <p className={`text-xs leading-relaxed ${mutedText}`}>{res.description}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-800/50 flex items-center justify-between text-xs">
                        <span className="px-2.5 py-0.5 rounded bg-violet-500/15 text-violet-300 font-bold">
                          {res.difficulty}
                        </span>
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-cyan-400 font-bold hover:underline flex items-center gap-1"
                        >
                          Open Guide <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* ========================================================================
          FOOTER
         ======================================================================== */}
      <footer className={`relative z-10 border-t py-10 mt-12 ${darkMode ? 'border-slate-800/80 bg-slate-950/60' : 'border-slate-200 bg-white/80'}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <Rocket className="w-4 h-4 text-cyan-400" />
            <span className="font-extrabold">CampusHub</span>
            <span className={mutedText}>— Your Campus. Your Community. Your Next Big Idea.</span>
          </div>
          <div className={mutedText}>
            Built for student developers, hackathon builders & university innovators.
          </div>
        </div>
      </footer>

      {/* ========================================================================
          MODALS & DRAWERS (GLOBAL SEARCH, MESSAGES, DETAILS & FORMS)
         ======================================================================== */}

      {/* Global Search Modal (Cmd+K) */}
      <AnimatePresence>
        {searchModalOpen && (
          <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className={`w-full max-w-2xl rounded-3xl border p-5 space-y-4 ${glassCard}`}
            >
              <div className="flex items-center gap-3 border-b border-slate-800/60 pb-3">
                <Search className="w-5 h-5 text-cyan-400" />
                <input
                  type="text"
                  autoFocus
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Search projects, hackathons, teams, developers, ideas..."
                  className="flex-1 bg-transparent text-sm outline-none"
                />
                <button onClick={() => setSearchModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-800">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!globalQuery.trim() ? (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Recent & Suggested Searches
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => setGlobalQuery(term)}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/30"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : globalSearchResults.length === 0 ? (
                <div className={`py-8 text-center text-xs ${mutedText}`}>
                  No matching projects, teams, or hackathons found for "{globalQuery}".
                </div>
              ) : (
                <div className="max-h-80 overflow-y-auto space-y-1.5">
                  {globalSearchResults.map((res, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        if (!recentSearches.includes(globalQuery.trim())) {
                          setRecentSearches((prev) => [globalQuery.trim(), ...prev.slice(0, 4)]);
                        }
                        setSearchModalOpen(false);
                        navigateToTab(res.section);
                      }}
                      className={`w-full p-3 rounded-xl flex items-center justify-between text-left ${
                        darkMode ? 'hover:bg-slate-800/80' : 'hover:bg-slate-100'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-extrabold">{res.title}</div>
                        <div className={`text-[11px] ${mutedText}`}>{res.subtitle}</div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-400">
                        {res.type}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Direct Messaging Drawer */}
      <AnimatePresence>
        {messagesOpen && (
          <div className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm flex justify-end">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className={`w-full max-w-md h-full border-l p-5 flex flex-col justify-between ${glassCard}`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800/60">
                  <div className="font-extrabold text-base flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-cyan-400" />
                    Direct Messages (Demo)
                  </div>
                  <button onClick={() => setMessagesOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-800">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                  {conversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setActiveChatId(conv.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 flex items-center gap-2 ${
                        activeChatId === conv.id
                          ? 'bg-violet-600 text-white'
                          : darkMode
                          ? 'bg-slate-800 text-slate-300'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span>{conv.partnerName}</span>
                    </button>
                  ))}
                </div>

                <div className="text-[11px] text-cyan-400 font-semibold">
                  Chatting with {activeConversation.partnerName} ({activeConversation.partnerUniversity})
                </div>

                <div className="space-y-2.5 max-h-[55vh] overflow-y-auto pr-1">
                  {activeConversation.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-3 rounded-2xl text-xs max-w-[85%] ${
                        msg.sender === 'me'
                          ? 'ml-auto bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                          : darkMode
                          ? 'bg-slate-800 text-slate-200'
                          : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <div className="text-[10px] opacity-70 mt-1">{msg.time}</div>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSendDirectMessage} className="pt-3 border-t border-slate-800/60 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Write a message..."
                  className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputField}`}
                />
                <button type="submit" className="px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Project Details Modal */}
      {selectedProjectModal && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border p-6 space-y-5 ${glassCard}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-cyan-400">
                  {selectedProjectModal.category} • {selectedProjectModal.university}
                </span>
                <h3 className="text-2xl font-extrabold mt-0.5">{selectedProjectModal.name}</h3>
              </div>
              <button onClick={() => setSelectedProjectModal(null)} className="p-2 rounded-xl hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className={`p-4 rounded-2xl bg-gradient-to-r ${selectedProjectModal.thumbnailGradient} text-white text-xs space-y-1`}>
              <div className="font-extrabold">Demo Preview Highlight</div>
              <p>{selectedProjectModal.demoPreviewText}</p>
            </div>

            <p className={`text-sm leading-relaxed ${mutedText}`}>{selectedProjectModal.description}</p>

            <div className="flex flex-wrap gap-1.5">
              {selectedProjectModal.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-xl text-xs font-bold bg-violet-500/15 text-violet-300 border border-violet-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/60 text-xs">
              <div className="flex items-center gap-2">
                <a
                  href={selectedProjectModal.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold flex items-center gap-1.5"
                >
                  <Github className="w-4 h-4" /> GitHub Repo
                </a>
                {selectedProjectModal.liveDemoUrl && (
                  <a
                    href={selectedProjectModal.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(selectedProjectModal.liveDemoUrl || selectedProjectModal.githubUrl);
                    showToast('Project link copied to clipboard!');
                  }}
                  className="p-2 rounded-xl border border-slate-700"
                  title="Share Project"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {selectedProjectModal.ownerId === 'dev-me' && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setProjectFormModal({
                        isNew: false,
                        id: selectedProjectModal.id,
                        name: selectedProjectModal.name,
                        description: selectedProjectModal.description,
                        category: selectedProjectModal.category,
                        difficulty: selectedProjectModal.difficulty,
                        status: selectedProjectModal.status,
                        techStack: selectedProjectModal.techStack.join(', '),
                        githubUrl: selectedProjectModal.githubUrl,
                        liveDemoUrl: selectedProjectModal.liveDemoUrl
                      });
                      setSelectedProjectModal(null);
                    }}
                    className="px-3 py-2 rounded-xl bg-amber-500/20 text-amber-300 font-bold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteProject(selectedProjectModal.id)}
                    className="px-3 py-2 rounded-xl bg-rose-500/20 text-rose-400 font-bold"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>

            {/* Project Comments */}
            <div className="space-y-3 pt-3 border-t border-slate-800/60">
              <div className="text-xs font-extrabold">
                Community Feedback ({selectedProjectModal.comments.length})
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {selectedProjectModal.comments.map((c) => (
                  <div key={c.id} className={`p-2.5 rounded-xl text-xs ${darkMode ? 'bg-slate-950/60' : 'bg-slate-100'}`}>
                    <span className="font-bold text-cyan-400">{c.author}</span>{' '}
                    <span className={`text-[10px] ${mutedText}`}>• {c.time}</span>
                    <p className="mt-0.5">{c.text}</p>
                  </div>
                ))}
              </div>
              <form onSubmit={handleAddProjectComment} className="flex gap-2">
                <input
                  type="text"
                  value={projectCommentInput}
                  onChange={(e) => setProjectCommentInput(e.target.value)}
                  placeholder="Leave feedback or ask the builder..."
                  className={`flex-1 px-3.5 py-2 rounded-xl border text-xs outline-none ${inputField}`}
                />
                <button type="submit" className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold">
                  Comment
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Submit / Edit Project Modal */}
      {projectFormModal && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveProjectForm}
            className={`w-full max-w-lg rounded-3xl border p-6 space-y-4 text-xs ${glassCard}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">
                {projectFormModal.isNew ? 'Submit New Student Project' : 'Edit Project'}
              </h3>
              <button type="button" onClick={() => setProjectFormModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              required
              value={projectFormModal.name}
              onChange={(e) => setProjectFormModal({ ...projectFormModal, name: e.target.value })}
              placeholder="Project Name *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />

            <textarea
              rows={3}
              required
              value={projectFormModal.description}
              onChange={(e) => setProjectFormModal({ ...projectFormModal, description: e.target.value })}
              placeholder="Project Description & Core Features *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />

            <div className="grid grid-cols-2 gap-3">
              <select
                value={projectFormModal.category}
                onChange={(e) => setProjectFormModal({ ...projectFormModal, category: e.target.value })}
                className={`px-3 py-2.5 rounded-xl border outline-none ${inputField}`}
              >
                <option value="Artificial Intelligence & Machine Learning">AI & Machine Learning</option>
                <option value="Web Development">Web Development</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Data Science">Data Science</option>
                <option value="IoT & Robotics">IoT & Robotics</option>
              </select>

              <select
                value={projectFormModal.status}
                onChange={(e) => setProjectFormModal({ ...projectFormModal, status: e.target.value })}
                className={`px-3 py-2.5 rounded-xl border outline-none ${inputField}`}
              >
                <option value="Idea">Idea</option>
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Published">Published</option>
              </select>
            </div>

            <input
              type="text"
              value={projectFormModal.techStack}
              onChange={(e) => setProjectFormModal({ ...projectFormModal, techStack: e.target.value })}
              placeholder="Tech Stack (comma separated, e.g., React, FastAPI, Docker)"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="url"
                value={projectFormModal.githubUrl}
                onChange={(e) => setProjectFormModal({ ...projectFormModal, githubUrl: e.target.value })}
                placeholder="GitHub URL"
                className={`px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
              />
              <input
                type="url"
                value={projectFormModal.liveDemoUrl}
                onChange={(e) => setProjectFormModal({ ...projectFormModal, liveDemoUrl: e.target.value })}
                placeholder="Live Demo URL (optional)"
                className={`px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-extrabold"
            >
              {projectFormModal.isNew ? 'Publish Project' : 'Save Changes'}
            </button>
          </form>
        </div>
      )}

      {/* Hackathon Details Modal */}
      {selectedHackathonModal && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-xl rounded-3xl border p-6 space-y-4 text-xs ${glassCard}`}>
            <div className="flex items-start justify-between">
              <div>
                <span className="font-bold text-amber-400">{selectedHackathonModal.organizer}</span>
                <h3 className="text-xl font-extrabold mt-0.5">{selectedHackathonModal.name}</h3>
              </div>
              <button onClick={() => setSelectedHackathonModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className={`text-sm ${mutedText}`}>{selectedHackathonModal.description}</p>
            <div className="space-y-1.5">
              <div className="font-extrabold text-cyan-400">Official Competition Rules</div>
              <ul className="list-disc pl-5 space-y-1">
                {selectedHackathonModal.rules.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => {
                setSubmissionForm((prev) => ({ ...prev, hackathonId: selectedHackathonModal.id }));
                setSelectedHackathonModal(null);
                setSubmissionModalOpen(true);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-extrabold"
            >
              Proceed to Team Registration →
            </button>
          </div>
        </div>
      )}

      {/* Hackathon Registration & Submission Modal */}
      {submissionModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitHackathonProposal}
            className={`w-full max-w-lg rounded-3xl border p-6 space-y-3.5 text-xs ${glassCard}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Hackathon Registration & Proposal</h3>
              <button type="button" onClick={() => setSubmissionModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <select
              value={submissionForm.hackathonId}
              onChange={(e) => setSubmissionForm({ ...submissionForm, hackathonId: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            >
              {hackathons.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                </option>
              ))}
            </select>

            <input
              type="text"
              required
              value={submissionForm.teamName}
              onChange={(e) => setSubmissionForm({ ...submissionForm, teamName: e.target.value })}
              placeholder="Team Name *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />

            <input
              type="text"
              required
              value={submissionForm.projectTitle}
              onChange={(e) => setSubmissionForm({ ...submissionForm, projectTitle: e.target.value })}
              placeholder="Proposed Project Title *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />

            <textarea
              rows={2}
              required
              value={submissionForm.problemStatement}
              onChange={(e) => setSubmissionForm({ ...submissionForm, problemStatement: e.target.value })}
              placeholder="Problem Statement *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />

            <input
              type="text"
              value={submissionForm.techStack}
              onChange={(e) => setSubmissionForm({ ...submissionForm, techStack: e.target.value })}
              placeholder="Technology Stack"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />

            <input
              type="url"
              required
              value={submissionForm.githubUrl}
              onChange={(e) => setSubmissionForm({ ...submissionForm, githubUrl: e.target.value })}
              placeholder="GitHub Repository URL *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-pink-600 text-white font-extrabold"
            >
              Submit Final Proposal
            </button>
          </form>
        </div>
      )}

      {/* Create Team Modal */}
      {createTeamModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateTeam}
            className={`w-full max-w-lg rounded-3xl border p-6 space-y-3.5 text-xs ${glassCard}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Create a New Student Team</h3>
              <button type="button" onClick={() => setCreateTeamModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              required
              value={newTeamForm.name}
              onChange={(e) => setNewTeamForm({ ...newTeamForm, name: e.target.value })}
              placeholder="Team Name (e.g., QuantumBuilders) *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <input
              type="text"
              required
              value={newTeamForm.projectTitle}
              onChange={(e) => setNewTeamForm({ ...newTeamForm, projectTitle: e.target.value })}
              placeholder="Project Title *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <textarea
              rows={2}
              value={newTeamForm.description}
              onChange={(e) => setNewTeamForm({ ...newTeamForm, description: e.target.value })}
              placeholder="What are you building together?"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <input
              type="text"
              value={newTeamForm.openPositions}
              onChange={(e) => setNewTeamForm({ ...newTeamForm, openPositions: e.target.value })}
              placeholder="Open Roles (comma separated)"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <input
              type="text"
              value={newTeamForm.skillsNeeded}
              onChange={(e) => setNewTeamForm({ ...newTeamForm, skillsNeeded: e.target.value })}
              placeholder="Skills Needed (comma separated)"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-extrabold"
            >
              Launch Team & Start Recruiting
            </button>
          </form>
        </div>
      )}

      {/* Join Team Request Modal */}
      {joinTeamModal && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSendJoinRequest}
            className={`w-full max-w-md rounded-3xl border p-6 space-y-4 text-xs ${glassCard}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Join {joinTeamModal.name}</h3>
              <button type="button" onClick={() => setJoinTeamModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="font-bold block mb-1">Select Preferred Role</label>
              <select
                value={joinRoleSelect}
                onChange={(e) => setJoinRoleSelect(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
              >
                {joinTeamModal.openPositions.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={joinNote}
              onChange={(e) => setJoinNote(e.target.value)}
              placeholder="Briefly share your relevant skills or past projects..."
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-extrabold"
            >
              Send Join Request
            </button>
          </form>
        </div>
      )}

      {/* Edit Profile Modal */}
      {editProfileModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentUser(profileDraft);
              setEditProfileModalOpen(false);
              showToast('Student profile saved!');
            }}
            className={`w-full max-w-lg rounded-3xl border p-6 space-y-3.5 text-xs ${glassCard}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Edit Student Developer Profile</h3>
              <button type="button" onClick={() => setEditProfileModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              required
              value={profileDraft.name}
              onChange={(e) => setProfileDraft({ ...profileDraft, name: e.target.value })}
              placeholder="Full Name"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={profileDraft.university}
                onChange={(e) => setProfileDraft({ ...profileDraft, university: e.target.value })}
                placeholder="University"
                className={`px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
              />
              <input
                type="text"
                value={profileDraft.department}
                onChange={(e) => setProfileDraft({ ...profileDraft, department: e.target.value })}
                placeholder="Department"
                className={`px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
              />
            </div>
            <textarea
              rows={2}
              value={profileDraft.bio}
              onChange={(e) => setProfileDraft({ ...profileDraft, bio: e.target.value })}
              placeholder="About Me"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <input
              type="text"
              value={profileDraft.skills.join(', ')}
              onChange={(e) =>
                setProfileDraft({
                  ...profileDraft,
                  skills: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                })
              }
              placeholder="Skills (comma separated)"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-extrabold"
            >
              Save Profile
            </button>
          </form>
        </div>
      )}

      {/* View Peer Developer Modal */}
      {selectedDevModal && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-3xl border p-6 space-y-4 text-xs ${glassCard}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${selectedDevModal.avatarBg} text-white font-extrabold flex items-center justify-center`}
                >
                  {selectedDevModal.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-extrabold">{selectedDevModal.name}</h3>
                  <div className="text-cyan-400 font-bold">
                    {selectedDevModal.university} • {selectedDevModal.department}
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedDevModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className={`text-sm ${mutedText}`}>{selectedDevModal.bio}</p>
            <div className="flex flex-wrap gap-1.5">
              {selectedDevModal.skills.map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-lg bg-violet-500/15 text-violet-300 font-bold">
                  {s}
                </span>
              ))}
            </div>
            <button
              onClick={() => {
                setSelectedDevModal(null);
                setMessagesOpen(true);
              }}
              className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-extrabold flex items-center justify-center gap-1.5"
            >
              <Mail className="w-4 h-4" /> Send Direct Message
            </button>
          </div>
        </div>
      )}

      {/* Add Workspace Task Modal */}
      {newTaskModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateTask}
            className={`w-full max-w-md rounded-3xl border p-6 space-y-3.5 text-xs ${glassCard}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Add Sprint Task</h3>
              <button type="button" onClick={() => setNewTaskModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              required
              value={newTaskForm.title}
              onChange={(e) => setNewTaskForm({ ...newTaskForm, title: e.target.value })}
              placeholder="Task Title *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <textarea
              rows={2}
              value={newTaskForm.description}
              onChange={(e) => setNewTaskForm({ ...newTaskForm, description: e.target.value })}
              placeholder="Task Description"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newTaskForm.assignee}
                onChange={(e) => setNewTaskForm({ ...newTaskForm, assignee: e.target.value })}
                className={`px-3 py-2.5 rounded-xl border outline-none ${inputField}`}
              >
                <option value="Ayaan Rahman">Ayaan Rahman</option>
                <option value="Tanvir Ahmed">Tanvir Ahmed</option>
                <option value="Nusrat Jahan">Nusrat Jahan</option>
              </select>
              <select
                value={newTaskForm.priority}
                onChange={(e) => setNewTaskForm({ ...newTaskForm, priority: e.target.value })}
                className={`px-3 py-2.5 rounded-xl border outline-none ${inputField}`}
              >
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 text-white font-extrabold"
            >
              Create Task
            </button>
          </form>
        </div>
      )}

      {/* Add GitHub Repository Modal */}
      {addRepoModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleAddRepo}
            className={`w-full max-w-md rounded-3xl border p-6 space-y-3.5 text-xs ${glassCard}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Connect Demo GitHub Repository</h3>
              <button type="button" onClick={() => setAddRepoModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              required
              value={newRepoForm.name}
              onChange={(e) => setNewRepoForm({ ...newRepoForm, name: e.target.value })}
              placeholder="Repository Name (e.g., smart-campus-api) *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <textarea
              rows={2}
              value={newRepoForm.description}
              onChange={(e) => setNewRepoForm({ ...newRepoForm, description: e.target.value })}
              placeholder="Repository Description"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <input
              type="text"
              value={newRepoForm.detectedStack}
              onChange={(e) => setNewRepoForm({ ...newRepoForm, detectedStack: e.target.value })}
              placeholder="Tech Stack (comma separated)"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-extrabold"
            >
              Add Repository
            </button>
          </form>
        </div>
      )}

      {/* Create Community Post Modal */}
      {createPostModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreatePost}
            className={`w-full max-w-lg rounded-3xl border p-6 space-y-3.5 text-xs ${glassCard}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Create Community Discussion</h3>
              <button type="button" onClick={() => setCreatePostModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <select
              value={newPostForm.category}
              onChange={(e) => setNewPostForm({ ...newPostForm, category: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            >
              <option value="Project Discussion">Project Discussion</option>
              <option value="Hackathon Discussion">Hackathon Discussion</option>
              <option value="Programming Help">Programming Help</option>
              <option value="Team Recruitment">Team Recruitment</option>
            </select>
            <textarea
              rows={4}
              required
              value={newPostForm.content}
              onChange={(e) => setNewPostForm({ ...newPostForm, content: e.target.value })}
              placeholder="Share a project update, ask a technical question, or recruit teammates..."
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <input
              type="text"
              value={newPostForm.tags}
              onChange={(e) => setNewPostForm({ ...newPostForm, tags: e.target.value })}
              placeholder="Tags (comma separated)"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 text-white font-extrabold"
            >
              Publish Post
            </button>
          </form>
        </div>
      )}

      {/* Project Idea Detail Modal */}
      {selectedIdeaModal && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-3xl border p-6 space-y-4 text-xs ${glassCard}`}>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-amber-400 font-bold">{selectedIdeaModal.category}</span>
                <h3 className="text-xl font-extrabold mt-0.5">{selectedIdeaModal.title}</h3>
              </div>
              <button onClick={() => setSelectedIdeaModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className={mutedText}>
              <strong className="text-rose-400">Problem:</strong> {selectedIdeaModal.problem}
            </p>
            <p className={mutedText}>
              <strong className="text-emerald-400">Proposed Solution:</strong> {selectedIdeaModal.solution}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {selectedIdeaModal.techStack.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 font-bold">
                  {t}
                </span>
              ))}
            </div>
            <button
              onClick={() => handleStartProjectFromIdea(selectedIdeaModal)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-extrabold"
            >
              Convert Idea into Active Project →
            </button>
          </div>
        </div>
      )}

      {/* Submit Project Idea Modal */}
      {createIdeaModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateIdea}
            className={`w-full max-w-lg rounded-3xl border p-6 space-y-3.5 text-xs ${glassCard}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Submit New Project Idea</h3>
              <button type="button" onClick={() => setCreateIdeaModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              required
              value={newIdeaForm.title}
              onChange={(e) => setNewIdeaForm({ ...newIdeaForm, title: e.target.value })}
              placeholder="Idea Title *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <textarea
              rows={2}
              required
              value={newIdeaForm.problem}
              onChange={(e) => setNewIdeaForm({ ...newIdeaForm, problem: e.target.value })}
              placeholder="Problem Statement *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <textarea
              rows={2}
              required
              value={newIdeaForm.solution}
              onChange={(e) => setNewIdeaForm({ ...newIdeaForm, solution: e.target.value })}
              placeholder="Proposed Technical Solution *"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${inputField}`}
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-extrabold"
            >
              Publish to Innovation Hub
            </button>
          </form>
        </div>
      )}

      {/* Demo Auth Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-sm rounded-3xl border p-6 space-y-4 text-xs ${glassCard}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">CampusHub Student Access</h3>
              <button onClick={() => setAuthModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className={mutedText}>
              Sign in with your demo student account to manage projects, teams, and sprint boards.
            </p>
            <button
              onClick={() => {
                setIsLoggedIn(true);
                setAuthModalOpen(false);
                showToast(`Welcome back, ${currentUser.name}!`);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-extrabold"
            >
              Continue as Ayaan Rahman (BUBT CSE)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}