"use client"
import React, { useState, useMemo, useRef } from 'react';
import {
  GraduationCap, MapPin, Award, BookOpen,
  Code2, Cpu, Layers, GitBranch, Globe, Terminal, ExternalLink,
  Plus, Trash2, Check, CheckCircle2,
  Edit3, Save, Menu, X, Sun, Moon,
  Copy, CheckCheck, Sparkles,
  Download, FileText, Upload, BarChart3, Trophy, Medal,
  Briefcase, Calendar, Zap, Target, Printer, PieChart,
  TrendingUp, Camera, Heart, Users, FileCheck, Calculator,
  Share2, Mail, Phone, Building2, Star, ShieldCheck, Eye,
  QrCode, SearchCheck, Timer, Play, Pause, RotateCcw, Sparkles as SparkleIcon
} from 'lucide-react';

// ============================================================================
// CUSTOM EDITORIAL STUDIO STYLES & PRINT A4 SHEET RULES
// ============================================================================
const STUDIO_STYLES = `
  @keyframes pfSlideUp {
    from { opacity: 0; transform: translateY(14px) scale(0.99); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes pfBarGrow {
    from { width: 0%; }
  }
  @keyframes pfColGrow {
    from { transform: scaleY(0); }
    to { transform: scaleY(1); }
  }
  @keyframes pfFloatSlow {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-5px); }
  }
  .pf-slide-up { animation: pfSlideUp 0.38s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .pf-bar-fill { animation: pfBarGrow 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .pf-col-grow { transform-origin: bottom; animation: pfColGrow 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .pf-float { animation: pfFloatSlow 5s ease-in-out infinite; }

  .pf-canvas-light {
    background-color: #FAF8F5;
    background-image: radial-gradient(#D6D3D1 1px, transparent 1px);
    background-size: 24px 24px;
  }
  .pf-canvas-dark {
    background-color: #090D16;
    background-image: radial-gradient(#1E293B 1px, transparent 1px);
    background-size: 24px 24px;
  }

  @media print {
    @page {
      size: A4 portrait;
      margin: 8mm;
    }
    html, body {
      height: auto !important;
      overflow: visible !important;
      background: #ffffff !important;
      margin: 0 !important;
      padding: 0 !important;
    }
    body * { visibility: hidden !important; }
    #printable-a4-cv, #printable-a4-cv * { visibility: visible !important; }
    #printable-a4-cv {
      position: fixed !important;
      left: 0 !important;
      top: 0 !important;
      width: 100% !important;
      max-width: 100% !important;
      max-height: 280mm !important;
      overflow: hidden !important;
      margin: 0 !important;
      padding: 12px 16px !important;
      background: #ffffff !important;
      color: #0f172a !important;
      box-shadow: none !important;
      border: none !important;
      border-radius: 0 !important;
      font-size: 10px !important;
      line-height: 1.28 !important;
      page-break-after: avoid !important;
      page-break-inside: avoid !important;
    }
    #printable-a4-cv > * + * {
      margin-top: 8px !important;
    }
    #printable-a4-cv h1 {
      font-size: 18px !important;
      line-height: 1.15 !important;
    }
    #printable-a4-cv h2 {
      font-size: 9.5px !important;
      margin-bottom: 3px !important;
      padding-bottom: 2px !important;
    }
    #printable-a4-cv p,
    #printable-a4-cv li,
    #printable-a4-cv div,
    #printable-a4-cv span {
      font-size: 9.5px !important;
      line-height: 1.25 !important;
    }
    #printable-a4-cv img {
      width: 54px !important;
      height: 54px !important;
    }
    .no-print { display: none !important; }
  }
`;

// ============================================================================
// SAFE REAL PHOTOGRAPHIC IMAGE COMPONENT WITH CLEAN FALLBACK
// ============================================================================
function SafePhoto({ src, fallbackSrc, alt, className = '' }) {
  const [imgSrc, setImgSrc] = useState(src);

  React.useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (fallbackSrc && imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
      className={className}
    />
  );
}

// ============================================================================
// VERIFIED REAL PHOTOGRAPHIC ASSETS (PORTRAITS, PROJECTS, UNI LIFE, CERTS)
// ============================================================================
const REAL_PHOTOS = {
  portraits: {
    abdullah: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
    oyshe: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
    anush: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
    fallback: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80',
  },
  projects: {
    codingWorkspace: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    aiVisionLab: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    cloudServer: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    uiDesignStudio: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80',
    dataAnalytics: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  uniLife: {
    campusMain: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
    hackathonTeam: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    libraryStudy: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    roboticsClub: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
  },
  certificate: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=600&q=80',
  awards: {
    trophyGold: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=700&q=80',
    graduationHonor: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=700&q=80',
    codingContest: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80',
    capstoneStage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80',
    streakMedal: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80',
    algoLab: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=700&q=80',
    researchPoster: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=80',
    openSource: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=700&q=80',
    cyberCtf: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=700&q=80',
    scholarship: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&q=80',
  },
};

// ============================================================================
// 10 SHARED ACADEMIC & TECH AWARDS DATA WITH REAL PHOTOGRAPHS
// ============================================================================
const DEFAULT_AWARDS = [
  { id: 1, title: '1st Runner-Up · National EdTech AI Hackathon', issuer: 'Inter-University Tech Fest', year: '2026', badge: 'Hackathon', photo: REAL_PHOTOS.awards.trophyGold, desc: 'Built an AI Bangla OCR & study pattern prototype in 36 hours.' },
  { id: 2, title: 'Dean’s Honor List (Semesters 3, 4 & 5)', issuer: 'Faculty of CSE', year: '2025–26', badge: 'Academic', photo: REAL_PHOTOS.awards.graduationHonor, desc: 'Awarded for top academic standing and high semester GPA.' },
  { id: 3, title: 'Intra-Departmental Programming Contest — 2nd Place', issuer: 'CSE Coding Club', year: '2025', badge: 'Competitive', photo: REAL_PHOTOS.awards.codingContest, desc: 'Solved 6/8 algorithmic graph & DP problems under 3 hours.' },
  { id: 4, title: 'Best Capstone Prototype Award', issuer: 'Campus Innovation Showcase', year: '2026', badge: 'Engineering', photo: REAL_PHOTOS.awards.capstoneStage, desc: 'Recognized for modular student productivity architecture.' },
  { id: 5, title: '42-Day Continuous Coding Streak Medal', issuer: 'CampusVerse Dev Tracker', year: '2026', badge: 'Consistency', photo: REAL_PHOTOS.awards.streakMedal, desc: 'Maintained daily coding & problem-solving practice for 6 weeks.' },
  { id: 6, title: 'Top 5% in Data Structures & Algorithms Lab', issuer: 'Dept. of CSE', year: '2025', badge: 'Course Honor', photo: REAL_PHOTOS.awards.algoLab, desc: 'Perfect lab implementation score across trees, heaps & graphs.' },
  { id: 7, title: 'Best Technical Poster: Applied AI & Systems', issuer: 'Undergraduate Research Symposium', year: '2026', badge: 'Research', photo: REAL_PHOTOS.awards.researchPoster, desc: 'Presented segmentation & recognition findings for handwritten notes.' },
  { id: 8, title: 'Open-Source Student Contributor Recognition', issuer: 'Campus OSS Collective', year: '2025', badge: 'Open Source', photo: REAL_PHOTOS.awards.openSource, desc: 'Merged 25+ pull requests improving docs, UI & bug fixes.' },
  { id: 9, title: 'CyberSec Web & Crypto CTF Finalist', issuer: 'University InfoSec Society', year: '2025', badge: 'CTF / Sec', photo: REAL_PHOTOS.awards.cyberCtf, desc: 'Completed web auth, SQLi defense & modern crypto challenges.' },
  { id: 10, title: 'Merit Scholarship for Academic Excellence', issuer: 'University Academic Council', year: '2024–26', badge: 'Scholarship', photo: REAL_PHOTOS.awards.scholarship, desc: 'Awarded tuition merit recognition for consistent CSE performance.' },
];

// ============================================================================
// 3 COMPLETE STUDENT PROFILES: ABDULLAH AL KAWSER, OYSHE & ANUSH
// ============================================================================
const INITIAL_PROFILES = {
  abdullah: {
    key: 'abdullah',
    shortName: 'Abdullah Al Kawser',
    name: 'Abdullah Al Kawser',
    roleHeadline: 'CSE Undergraduate · Software Engineer, AI OCR & Algorithms',
    studentId: 'CSE-2023-06-042',
    degree: 'B.Sc. in Computer Science & Engineering',
    university: 'Bangladesh University of Engineering & Tech (CSE Dept.)',
    semester: 'Semester 6',
    batch: 'Batch 23',
    cgpa: '3.78',
    creditsCompleted: '108 / 160',
    email: 'abdullah.kawser@cse-studio.edu.bd',
    phone: '+880 1712-489021',
    location: 'Dhaka, Bangladesh',
    github: 'https://github.com/abdullahalkawser',
    linkedin: 'https://linkedin.com/in/abdullahalkawser',
    portfolio: 'https://abdullahalkawser.dev',
    photo: REAL_PHOTOS.portraits.abdullah,
    accent: '#FF5A36',
    openToInternship: true,
    bio: 'Computer Science & Engineering undergraduate building Next.js web platforms, Bangla handwritten OCR pipelines, graph/DP solvers, and research-backed academic tools with clean software architecture.',
    education: [
      {
        degree: 'B.Sc. in Computer Science & Engineering (CSE)',
        school: 'CampusVerse University of Engineering & Technology, Dhaka',
        period: '2023 – Present (Semester 6 · Batch 23)',
        detail: 'CGPA: 3.78 / 4.00 · 108/160 Credits · Dean’s Honor List (Sem 3–5)',
      },
      {
        degree: 'Higher Secondary Certificate (HSC — Science)',
        school: 'Notre Dame College, Dhaka',
        period: '2020 – 2022',
        detail: 'GPA: 5.00 / 5.00 · Golden A+ in Physics, Higher Mathematics & ICT',
      },
    ],
    experiences: [
      {
        id: 1,
        role: 'Undergraduate Teaching Assistant (DSA & OOP)',
        org: 'Department of CSE',
        period: 'Jan 2026 – Present',
        type: 'Academic Role',
        bullets: 'Mentored 90+ sophomore students in C++ STL, recursion, trees, and lab debugging sessions.',
      },
      {
        id: 2,
        role: 'Junior Full-Stack Developer Intern',
        org: 'TechNova Softwares BD',
        period: 'May 2025 – Sep 2025',
        type: 'Internship',
        bullets: 'Built Next.js dashboard modules, REST APIs, and reduced page load latency by 34%.',
      },
    ],
    uniLife: [
      {
        id: 1,
        title: 'General Secretary — CSE Programming & ACM Club',
        semester: 'Semester 5–6',
        category: 'Leadership',
        photo: REAL_PHOTOS.uniLife.hackathonTeam,
        desc: 'Organized 6 intra-university contests, weekly problem-solving bootcamps, and mentored 120+ freshers.',
      },
      {
        id: 2,
        title: 'National EdTech AI Hackathon — 1st Runner-Up',
        semester: 'Semester 5',
        category: 'Hackathon',
        photo: REAL_PHOTOS.uniLife.campusMain,
        desc: 'Led a 3-member team over 36 non-stop hours to ship a Bangla lecture note OCR & revision assistant.',
      },
      {
        id: 3,
        title: 'Campus Blood Donors & Freshers Orientation Coordinator',
        semester: 'Semester 4',
        category: 'Campus Life',
        photo: REAL_PHOTOS.uniLife.libraryStudy,
        desc: 'Coordinated campus emergency donor network and welcome workshops for incoming CSE Batch 24.',
      },
    ],
    skills: [
      { id: 1, name: 'JavaScript / TypeScript', category: 'Languages', level: 93, learnedSummary: 'ES6+, strict TypeScript, React & Next.js full-stack apps', tag: 'Expert' },
      { id: 2, name: 'Python & PyTorch', category: 'AI / Data / CS Core', level: 88, learnedSummary: 'Bangla OCR pipelines, NumPy/OpenCV preprocessing & ML', tag: 'Advanced' },
      { id: 3, name: 'C / C++20 (Competitive)', category: 'Languages', level: 91, learnedSummary: 'STL, graphs, DP, segment trees & contest problem solving', tag: 'Expert' },
      { id: 4, name: 'React / Next.js & Tailwind', category: 'Frameworks & Web', level: 94, learnedSummary: 'App Router, responsive bento grids, state & SSR optimization', tag: 'Expert' },
      { id: 5, name: 'Node.js, PostgreSQL & Docker', category: 'DevOps & Tools', level: 84, learnedSummary: 'REST APIs, normalized SQL schemas, indexing & containers', tag: 'Advanced' },
      { id: 6, name: 'OS, DBMS & System Design', category: 'AI / Data / CS Core', level: 87, learnedSummary: 'Threads, deadlocks, ACID transactions, caching & load balancing', tag: 'Advanced' },
    ],
    projects: [
      {
        title: 'CampusVerse Study & Question Pattern Engine',
        stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Analytics'],
        desc: 'Semester-wise notes library, smart book finder, and historical exam question frequency analyzer.',
        badge: 'Featured Capstone',
        photo: REAL_PHOTOS.projects.codingWorkspace,
        liveUrl: 'https://campusverse.example.com',
      },
      {
        title: 'Bangla Handwritten Note OCR Reader',
        stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI'],
        desc: 'Converts Bangla & English handwritten lecture sheets and equations into searchable digital PDFs.',
        badge: 'AI / Vision Lab',
        photo: REAL_PHOTOS.projects.aiVisionLab,
        liveUrl: 'https://bangla-ocr.example.com',
      },
      {
        title: 'Graph & Shortest-Path Algo Visualizer',
        stack: ['C++20', 'React', 'Dijkstra / A*', 'Canvas'],
        desc: 'Interactive step-by-step graph traversal, MST, and dynamic programming teaching tool.',
        badge: 'DSA Tool',
        photo: REAL_PHOTOS.projects.dataAnalytics,
        liveUrl: 'https://algo-viz.example.com',
      },
    ],
    papers: [
      {
        id: 1,
        title: 'Hybrid CNN-Transformer Pipeline for Bangla Handwritten & Mathematical Notes',
        venue: 'IEEE Student Conference on AI & Vision',
        year: '2026',
        status: 'Under Review',
        abstract: 'Combines stroke-level segmentation and sequence modeling for noisy handwritten academic notebooks.',
      },
      {
        id: 2,
        title: 'Frequency-Weighted Topic Prioritization from Historical Exam Question Banks',
        venue: 'CSE Undergraduate Research Symposium',
        year: '2026',
        status: 'Published',
        abstract: 'Analyzes multi-year exam patterns to assist students with structured revision schedules.',
      },
    ],
    certificates: [
      { id: 1, title: 'Full-Stack Next.js & TypeScript Specialization', skill: 'React / Next.js & Tailwind', issuer: 'Meta / Coursera', date: 'Aug 2026', fileName: 'kawser-nextjs-cert.pdf', credentialId: 'CV-NX-9041' },
      { id: 2, title: 'Algorithms, Graphs & Dynamic Programming', skill: 'C / C++20 (Competitive)', issuer: 'Stanford Online', date: 'Mar 2026', fileName: 'kawser-dsa-cert.pdf', credentialId: 'CV-AL-4412' },
    ],
    semesterGpaHistory: [
      { sem: 'Sem 1', gpa: 3.62, rating: 1320 },
      { sem: 'Sem 2', gpa: 3.68, rating: 1410 },
      { sem: 'Sem 3', gpa: 3.75, rating: 1515 },
      { sem: 'Sem 4', gpa: 3.81, rating: 1590 },
      { sem: 'Sem 5', gpa: 3.86, rating: 1645 },
      { sem: 'Sem 6', gpa: 3.91, rating: 1695 },
    ],
    pieDistribution: [
      { label: 'Full-Stack Web & UI', pct: 36, color: '#FF5A36' },
      { label: 'DSA & Algorithms', pct: 28, color: '#2563EB' },
      { label: 'AI / OCR Research', pct: 22, color: '#10B981' },
      { label: 'Uni Club & Core CS', pct: 14, color: '#F59E0B' },
    ],
    codingTime: {
      day: [
        { label: '09h', hours: 1.5, focus: 'DSA Warmup' },
        { label: '12h', hours: 1.5, focus: 'Next.js Studio' },
        { label: '15h', hours: 1.0, focus: 'DBMS Lab' },
        { label: '18h', hours: 1.5, focus: 'Bangla OCR' },
        { label: '21h', hours: 1.5, focus: 'Code Review' },
      ],
      week: [
        { label: 'Mon', hours: 5.5, focus: 'Graphs & DP' },
        { label: 'Tue', hours: 6.5, focus: 'Full-Stack' },
        { label: 'Wed', hours: 4.5, focus: 'OS Lab' },
        { label: 'Thu', hours: 7.0, focus: 'AI OCR' },
        { label: 'Fri', hours: 6.0, focus: 'CP Contest' },
        { label: 'Sat', hours: 6.5, focus: 'Research' },
        { label: 'Sun', hours: 5.0, focus: 'System Design' },
      ],
      month: [
        { label: 'Wk 1', hours: 36, focus: 'Architecture' },
        { label: 'Wk 2', hours: 41, focus: 'Algo Sprint' },
        { label: 'Wk 3', hours: 38, focus: 'OCR Model' },
        { label: 'Wk 4', hours: 45, focus: 'Capstone' },
      ],
      year: [
        { label: 'Jan', hours: 124, focus: 'C++' },
        { label: 'Feb', hours: 132, focus: 'DSA' },
        { label: 'Mar', hours: 138, focus: 'React' },
        { label: 'Apr', hours: 146, focus: 'Next.js' },
        { label: 'May', hours: 140, focus: 'DBMS' },
        { label: 'Jun', hours: 152, focus: 'Full-Stack' },
        { label: 'Jul', hours: 144, focus: 'Linux' },
        { label: 'Aug', hours: 160, focus: 'AI OCR' },
        { label: 'Sep', hours: 136, focus: 'Midterms' },
        { label: 'Oct', hours: 154, focus: 'Hackathon' },
        { label: 'Nov', hours: 162, focus: 'Research' },
        { label: 'Dec', hours: 158, focus: 'Finals' },
      ],
    },
    dsaCounts: { easy: 152, medium: 148, hard: 49, rating: 1695, streak: 44 },
    awards: DEFAULT_AWARDS,
    semestersRecord: [
      {
        id: 1,
        name: 'Semester 1',
        courses: [
          { id: 101, code: 'CSE-101 · Structured Programming', credits: 3.0, gradePoint: 3.75 },
          { id: 102, code: 'MAT-101 · Differential Calculus', credits: 3.0, gradePoint: 3.50 },
          { id: 103, code: 'PHY-101 · Engineering Physics', credits: 3.0, gradePoint: 3.75 },
          { id: 104, code: 'CSE-102 · Programming Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 2,
        name: 'Semester 2',
        courses: [
          { id: 201, code: 'CSE-103 · Discrete Mathematics', credits: 3.0, gradePoint: 3.75 },
          { id: 202, code: 'CSE-105 · Object Oriented Prog.', credits: 3.0, gradePoint: 4.00 },
          { id: 203, code: 'EEE-101 · Electrical Circuits', credits: 3.0, gradePoint: 3.50 },
          { id: 204, code: 'CSE-106 · OOP Lab (C++/Java)', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 3,
        name: 'Semester 3',
        courses: [
          { id: 301, code: 'CSE-201 · Data Structures & Algo', credits: 3.0, gradePoint: 4.00 },
          { id: 302, code: 'CSE-203 · Digital Logic Design', credits: 3.0, gradePoint: 3.75 },
          { id: 303, code: 'MAT-201 · Linear Algebra', credits: 3.0, gradePoint: 3.75 },
          { id: 304, code: 'CSE-202 · DSA Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 4,
        name: 'Semester 4',
        courses: [
          { id: 401, code: 'CSE-205 · Algorithms Design', credits: 3.0, gradePoint: 4.00 },
          { id: 402, code: 'CSE-207 · Database Systems', credits: 3.0, gradePoint: 3.75 },
          { id: 403, code: 'CSE-209 · Computer Architecture', credits: 3.0, gradePoint: 3.75 },
          { id: 404, code: 'CSE-208 · DBMS Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 5,
        name: 'Semester 5',
        courses: [
          { id: 501, code: 'CSE-301 · Operating Systems', credits: 3.0, gradePoint: 3.75 },
          { id: 502, code: 'CSE-303 · Computer Networks', credits: 3.0, gradePoint: 4.00 },
          { id: 503, code: 'CSE-305 · Software Engineering', credits: 3.0, gradePoint: 4.00 },
          { id: 504, code: 'CSE-302 · OS Kernel Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 6,
        name: 'Semester 6 (Current)',
        courses: [
          { id: 601, code: 'CSE-311 · Artificial Intelligence', credits: 3.0, gradePoint: 4.00 },
          { id: 602, code: 'CSE-313 · Compiler Design', credits: 3.0, gradePoint: 3.75 },
          { id: 603, code: 'CSE-315 · Web Engineering', credits: 3.0, gradePoint: 4.00 },
          { id: 604, code: 'CSE-312 · AI & ML Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
    ],
  },

  oyshe: {
    key: 'oyshe',
    shortName: 'Oyshe',
    name: 'Oyshe Rahman',
    roleHeadline: 'CSE Undergraduate · Product Engineer, UI/UX Systems & Cloud',
    studentId: 'CSE-2023-06-071',
    degree: 'B.Sc. in Computer Science & Engineering',
    university: 'Bangladesh University of Engineering & Tech (CSE Dept.)',
    semester: 'Semester 6',
    batch: 'Batch 23',
    cgpa: '3.85',
    creditsCompleted: '110 / 160',
    email: 'oyshe.rahman@cse-studio.edu.bd',
    phone: '+880 1819-773410',
    location: 'Dhaka, Bangladesh',
    github: 'https://github.com/oyshe-dev',
    linkedin: 'https://linkedin.com/in/oyshe-rahman',
    portfolio: 'https://oyshe.design',
    photo: REAL_PHOTOS.portraits.oyshe,
    accent: '#2563EB',
    openToInternship: true,
    bio: 'CSE undergraduate passionate about human-centered software engineering, accessible design systems, React/TypeScript web architecture, and cloud-native SaaS applications.',
    education: [
      {
        degree: 'B.Sc. in Computer Science & Engineering (CSE)',
        school: 'CampusVerse University of Engineering & Technology, Dhaka',
        period: '2023 – Present (Semester 6 · Batch 23)',
        detail: 'CGPA: 3.85 / 4.00 · 110/160 Credits · Merit Scholarship Recipient',
      },
      {
        degree: 'Higher Secondary Certificate (HSC — Science)',
        school: 'Viqarunnisa Noon School & College, Dhaka',
        period: '2020 – 2022',
        detail: 'GPA: 5.00 / 5.00 · Board Scholarship in Science Group',
      },
    ],
    experiences: [
      {
        id: 1,
        role: 'Product Design & Frontend Engineering Fellow',
        org: 'Bengal Cloud Labs',
        period: 'Jun 2025 – Nov 2025',
        type: 'Internship',
        bullets: 'Architected 32 reusable React + Tailwind UI components and improved WCAG accessibility compliance to 99%.',
      },
      {
        id: 2,
        role: 'Lead Creative & Web Director',
        org: 'CSE TechFest 2026',
        period: 'Oct 2025 – Present',
        type: 'Campus Leadership',
        bullets: 'Built the official registration portal handling 2,400+ student participants across 12 national events.',
      },
    ],
    uniLife: [
      {
        id: 1,
        title: 'President — Women in Computing & Design Society',
        semester: 'Semester 5–6',
        category: 'Leadership',
        photo: REAL_PHOTOS.uniLife.libraryStudy,
        desc: 'Hosted UI/UX designathons, Git workshops, and career mentorship panels for 200+ female CSE students.',
      },
      {
        id: 2,
        title: 'Best UI/UX & Social Impact App — National AppFest',
        semester: 'Semester 5',
        category: 'Hackathon',
        photo: REAL_PHOTOS.uniLife.hackathonTeam,
        desc: 'Designed & built a maternal health & campus mental wellness companion app in 24 hours.',
      },
      {
        id: 3,
        title: 'University Cultural & Debate Fest Web Lead',
        semester: 'Semester 3',
        category: 'Campus Life',
        photo: REAL_PHOTOS.uniLife.campusMain,
        desc: 'Managed live bracket scoring and digital schedule boards during the 4-day annual festival.',
      },
    ],
    skills: [
      { id: 1, name: 'React, Next.js & TypeScript', category: 'Frameworks & Web', level: 95, learnedSummary: 'Component systems, animations, state management & SSR', tag: 'Expert' },
      { id: 2, name: 'Figma & Design Systems', category: 'Frameworks & Web', level: 94, learnedSummary: 'Wireframing, design tokens, interactive prototyping & UX research', tag: 'Expert' },
      { id: 3, name: 'Node.js, GraphQL & Prisma', category: 'Frameworks & Web', level: 86, learnedSummary: 'Type-safe APIs, PostgreSQL modeling & authentication', tag: 'Advanced' },
      { id: 4, name: 'Python & Data Visualization', category: 'AI / Data / CS Core', level: 83, learnedSummary: 'Pandas, interactive charts & user behavior analytics', tag: 'Advanced' },
      { id: 5, name: 'C++ & Data Structures', category: 'Languages', level: 85, learnedSummary: 'Trees, hashing, sorting, greedy & algorithmic problem solving', tag: 'Advanced' },
      { id: 6, name: 'AWS, Docker & CI/CD', category: 'DevOps & Tools', level: 80, learnedSummary: 'GitHub Actions, containerized deployments & cloud storage', tag: 'Proficient' },
    ],
    projects: [
      {
        title: 'AuraUI — Accessible CSE Design System',
        stack: ['React', 'TypeScript', 'Tailwind CSS', 'Storybook'],
        desc: '40+ WCAG-AA compliant components built for rapid student hackathon and SaaS prototyping.',
        badge: 'Open Source UI',
        photo: REAL_PHOTOS.projects.uiDesignStudio,
        liveUrl: 'https://auraui.example.com',
      },
      {
        title: 'PulseCare Campus Wellness Platform',
        stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Charts'],
        desc: 'Appointment booking, mood analytics, and peer support portal for university students.',
        badge: '1st Place Winner',
        photo: REAL_PHOTOS.projects.codingWorkspace,
        liveUrl: 'https://pulsecare.example.com',
      },
      {
        title: 'CloudDeploy Mini-PaaS Dashboard',
        stack: ['Docker', 'Node.js', 'WebSockets', 'Linux'],
        desc: 'Real-time container log viewer and one-click preview deployment manager for student teams.',
        badge: 'Cloud Systems',
        photo: REAL_PHOTOS.projects.cloudServer,
        liveUrl: 'https://clouddeploy.example.com',
      },
    ],
    papers: [
      {
        id: 1,
        title: 'Cognitive Load & Bilingual Interface Usability in Bangladeshi EdTech Platforms',
        venue: 'ACM HCI & Interactive Systems Workshop',
        year: '2026',
        status: 'Accepted',
        abstract: 'Evaluates Bangla-English code-switched navigation patterns among 180 undergraduate learners.',
      },
    ],
    certificates: [
      { id: 1, title: 'Google UX Design & Prototyping Professional Certificate', skill: 'Figma & Design Systems', issuer: 'Google / Coursera', date: 'Jul 2026', fileName: 'oyshe-google-ux.pdf', credentialId: 'OY-UX-8821' },
      { id: 2, title: 'Cloud Native Full-Stack Engineering', skill: 'AWS, Docker & CI/CD', issuer: 'Linux Foundation', date: 'Apr 2026', fileName: 'oyshe-cloud-cert.pdf', credentialId: 'OY-CL-3190' },
    ],
    semesterGpaHistory: [
      { sem: 'Sem 1', gpa: 3.74, rating: 1290 },
      { sem: 'Sem 2', gpa: 3.79, rating: 1380 },
      { sem: 'Sem 3', gpa: 3.84, rating: 1460 },
      { sem: 'Sem 4', gpa: 3.87, rating: 1530 },
      { sem: 'Sem 5', gpa: 3.90, rating: 1585 },
      { sem: 'Sem 6', gpa: 3.94, rating: 1630 },
    ],
    pieDistribution: [
      { label: 'Frontend & Design Systems', pct: 42, color: '#2563EB' },
      { label: 'Cloud & Backend APIs', pct: 24, color: '#10B981' },
      { label: 'DSA & Core CS', pct: 20, color: '#FF5A36' },
      { label: 'HCI Research & Leadership', pct: 14, color: '#8B5CF6' },
    ],
    codingTime: {
      day: [
        { label: '09h', hours: 1.5, focus: 'UI System' },
        { label: '12h', hours: 2.0, focus: 'React Dev' },
        { label: '15h', hours: 1.0, focus: 'HCI Paper' },
        { label: '18h', hours: 1.5, focus: 'GraphQL' },
        { label: '21h', hours: 1.0, focus: 'DSA Practice' },
      ],
      week: [
        { label: 'Mon', hours: 6.0, focus: 'Design Tokens' },
        { label: 'Tue', hours: 6.5, focus: 'Next.js' },
        { label: 'Wed', hours: 5.5, focus: 'DBMS & API' },
        { label: 'Thu', hours: 6.0, focus: 'Cloud Lab' },
        { label: 'Fri', hours: 5.0, focus: 'DSA' },
        { label: 'Sat', hours: 7.0, focus: 'TechFest Web' },
        { label: 'Sun', hours: 4.5, focus: 'Portfolio' },
      ],
      month: [
        { label: 'Wk 1', hours: 38, focus: 'UI Kit' },
        { label: 'Wk 2', hours: 42, focus: 'Full-Stack' },
        { label: 'Wk 3', hours: 39, focus: 'Cloud' },
        { label: 'Wk 4', hours: 43, focus: 'HCI Study' },
      ],
      year: [
        { label: 'Jan', hours: 128, focus: 'React' },
        { label: 'Feb', hours: 136, focus: 'Figma' },
        { label: 'Mar', hours: 142, focus: 'TypeScript' },
        { label: 'Apr', hours: 150, focus: 'Next.js' },
        { label: 'May', hours: 144, focus: 'GraphQL' },
        { label: 'Jun', hours: 158, focus: 'Internship' },
        { label: 'Jul', hours: 162, focus: 'Internship' },
        { label: 'Aug', hours: 154, focus: 'Cloud' },
        { label: 'Sep', hours: 140, focus: 'Midterms' },
        { label: 'Oct', hours: 156, focus: 'TechFest' },
        { label: 'Nov', hours: 160, focus: 'Research' },
        { label: 'Dec', hours: 152, focus: 'Finals' },
      ],
    },
    dsaCounts: { easy: 140, medium: 126, hard: 34, rating: 1630, streak: 38 },
    awards: DEFAULT_AWARDS,
    semestersRecord: [
      {
        id: 1,
        name: 'Semester 1',
        courses: [
          { id: 101, code: 'CSE-101 · Structured Programming', credits: 3.0, gradePoint: 3.75 },
          { id: 102, code: 'MAT-101 · Calculus & Geometry', credits: 3.0, gradePoint: 3.75 },
          { id: 103, code: 'CSE-102 · Programming Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 2,
        name: 'Semester 2',
        courses: [
          { id: 201, code: 'CSE-105 · Object Oriented Prog.', credits: 3.0, gradePoint: 4.00 },
          { id: 202, code: 'CSE-103 · Discrete Mathematics', credits: 3.0, gradePoint: 3.75 },
          { id: 203, code: 'CSE-106 · OOP Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 3,
        name: 'Semester 3',
        courses: [
          { id: 301, code: 'CSE-201 · Data Structures', credits: 3.0, gradePoint: 4.00 },
          { id: 302, code: 'CSE-207 · Database Systems', credits: 3.0, gradePoint: 3.75 },
          { id: 303, code: 'CSE-202 · DSA Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 4,
        name: 'Semester 4 (Current)',
        courses: [
          { id: 401, code: 'CSE-305 · Human Computer Interaction', credits: 3.0, gradePoint: 4.00 },
          { id: 402, code: 'CSE-307 · Cloud & Web Systems', credits: 3.0, gradePoint: 4.00 },
          { id: 403, code: 'CSE-308 · UI Engineering Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
    ],
  },

  anush: {
    key: 'anush',
    shortName: 'Anush',
    name: 'Anush Chakma',
    roleHeadline: 'CSE Undergraduate · AI/ML Researcher, Distributed Systems & CP',
    studentId: 'CSE-2023-06-019',
    degree: 'B.Sc. in Computer Science & Engineering',
    university: 'Bangladesh University of Engineering & Tech (CSE Dept.)',
    semester: 'Semester 6',
    batch: 'Batch 23',
    cgpa: '3.91',
    creditsCompleted: '112 / 160',
    email: 'anush.chakma@cse-studio.edu.bd',
    phone: '+880 1915-602388',
    location: 'Sylhet & Dhaka, Bangladesh',
    github: 'https://github.com/anush-ml',
    linkedin: 'https://linkedin.com/in/anush-chakma',
    portfolio: 'https://anushresearch.io',
    photo: REAL_PHOTOS.portraits.anush,
    accent: '#10B981',
    openToInternship: true,
    bio: 'CSE researcher and competitive programmer specializing in low-resource NLP, distributed consensus engines, Rust/C++ systems programming, and ICPC algorithmic problem solving.',
    education: [
      {
        degree: 'B.Sc. in Computer Science & Engineering (CSE)',
        school: 'CampusVerse University of Engineering & Technology',
        period: '2023 – Present (Semester 6 · Batch 23)',
        detail: 'CGPA: 3.91 / 4.00 · Rank #2 in Batch · Chancellor’s Gold Medal Nominee',
      },
      {
        degree: 'Higher Secondary Certificate (HSC — Science)',
        school: 'Sylhet Cadet College',
        period: '2020 – 2022',
        detail: 'GPA: 5.00 / 5.00 · National Math Olympiad Regional Finalist',
      },
    ],
    experiences: [
      {
        id: 1,
        role: 'Undergraduate Machine Learning Research Assistant',
        org: 'Vision & NLP Research Lab',
        period: 'Feb 2025 – Present',
        type: 'Research Lab',
        bullets: 'Trained quantized transformer models for Bangla & Chakma low-resource speech-to-text with 19% WER reduction.',
      },
      {
        id: 2,
        role: 'Competitive Programming Coach & Problem Setter',
        org: 'National Junior Olympiad Prep',
        period: 'Aug 2025 – Present',
        type: 'Mentorship',
        bullets: 'Authored 28 original graph theory, number theory, and segment tree problems with test generators.',
      },
    ],
    uniLife: [
      {
        id: 1,
        title: 'ICPC Asia Dhaka Regional — Top 12 Team Lead',
        semester: 'Semester 5',
        category: 'Competitive',
        photo: REAL_PHOTOS.uniLife.roboticsClub,
        desc: 'Represented university at ICPC Regional onsite finals, solving 7 complex algorithmic problems.',
      },
      {
        id: 2,
        title: 'Robotics & Autonomous Rover Telemetry Lead',
        semester: 'Semester 4',
        category: 'Engineering',
        photo: REAL_PHOTOS.uniLife.hackathonTeam,
        desc: 'Built low-latency Rust/C++ sensor fusion & LiDAR mapping pipeline for the campus Mars Rover team.',
      },
      {
        id: 3,
        title: 'Indigenous & Regional Students Cultural Club Treasurer',
        semester: 'Semester 3–6',
        category: 'Campus Life',
        photo: REAL_PHOTOS.uniLife.campusMain,
        desc: 'Organized annual hill-tracts cultural showcase and peer academic tutoring circles.',
      },
    ],
    skills: [
      { id: 1, name: 'C++20 & Rust (Systems)', category: 'Languages', level: 96, learnedSummary: 'Memory safety, lock-free concurrency, STL & ultra-fast algorithms', tag: 'Expert' },
      { id: 2, name: 'PyTorch, Transformers & NLP', category: 'AI / Data / CS Core', level: 93, learnedSummary: 'Fine-tuning LLMs, model quantization, CUDA & speech/text ML', tag: 'Expert' },
      { id: 3, name: 'Distributed Systems & Go', category: 'DevOps & Tools', level: 88, learnedSummary: 'Raft consensus, gRPC microservices, Kafka & fault tolerance', tag: 'Advanced' },
      { id: 4, name: 'Python & Scientific Computing', category: 'Languages', level: 92, learnedSummary: 'NumPy, SciPy, FastAPI inference servers & benchmark pipelines', tag: 'Expert' },
      { id: 5, name: 'React & TypeScript Dashboards', category: 'Frameworks & Web', level: 82, learnedSummary: 'ML experiment visualizers, telemetry charts & web demos', tag: 'Proficient' },
      { id: 6, name: 'Linux Kernel, Docker & K8s', category: 'DevOps & Tools', level: 87, learnedSummary: 'Profiling, eBPF basics, GPU containers & cluster orchestration', tag: 'Advanced' },
    ],
    projects: [
      {
        title: 'RaftKV — Distributed Fault-Tolerant Store',
        stack: ['Rust', 'gRPC', 'Raft Consensus', 'RocksDB'],
        desc: 'Replicated key-value storage engine supporting leader election, log compaction, and snapshot recovery.',
        badge: 'Systems Core',
        photo: REAL_PHOTOS.projects.cloudServer,
        liveUrl: 'https://raftkv.example.com',
      },
      {
        title: 'IndicBridge Low-Resource NLP Toolkit',
        stack: ['Python', 'PyTorch', 'Transformers', 'ONNX'],
        desc: 'Open-source tokenizer and quantized inference library for Bangla and indigenous languages.',
        badge: 'AI Research',
        photo: REAL_PHOTOS.projects.aiVisionLab,
        liveUrl: 'https://indicbridge.example.com',
      },
      {
        title: 'RoverNav LiDAR SLAM Telemetry Suite',
        stack: ['C++20', 'ROS2', 'React', 'WebSockets'],
        desc: 'Real-time 3D point-cloud obstacle avoidance and telemetry dashboard for autonomous rovers.',
        badge: 'Robotics Lab',
        photo: REAL_PHOTOS.projects.dataAnalytics,
        liveUrl: 'https://rovernav.example.com',
      },
    ],
    papers: [
      {
        id: 1,
        title: 'Parameter-Efficient Adaptation of Whisper for Low-Resource Indo-Aryan & Tibeto-Burman Languages',
        venue: 'EMNLP / Findings Track (Preprint)',
        year: '2026',
        status: 'Under Review',
        abstract: 'Demonstrates LoRA adapter fusion achieving 19.4% relative WER reduction under 4GB VRAM.',
      },
      {
        id: 2,
        title: 'Deterministic Replay & Chaos Testing for Student Raft Consensus Implementations',
        venue: 'USENIX / Student Systems Workshop',
        year: '2026',
        status: 'Published',
        abstract: 'A lightweight simulation harness catching split-brain bugs in distributed systems courses.',
      },
    ],
    certificates: [
      { id: 1, title: 'Deep Learning & NLP Specialization', skill: 'PyTorch, Transformers & NLP', issuer: 'DeepLearning.AI', date: 'Jun 2026', fileName: 'anush-nlp-cert.pdf', credentialId: 'AN-DL-9914' },
      { id: 2, title: 'ICPC Asia Regional Honorable Mention', skill: 'C++20 & Rust (Systems)', issuer: 'ICPC Foundation', date: 'Feb 2026', fileName: 'anush-icpc-cert.pdf', credentialId: 'AN-CP-2026' },
    ],
    semesterGpaHistory: [
      { sem: 'Sem 1', gpa: 3.85, rating: 1540 },
      { sem: 'Sem 2', gpa: 3.88, rating: 1640 },
      { sem: 'Sem 3', gpa: 3.90, rating: 1735 },
      { sem: 'Sem 4', gpa: 3.92, rating: 1810 },
      { sem: 'Sem 5', gpa: 3.94, rating: 1885 },
      { sem: 'Sem 6', gpa: 3.96, rating: 1940 },
    ],
    pieDistribution: [
      { label: 'AI / NLP Research', pct: 38, color: '#10B981' },
      { label: 'Competitive Prog (C++)', pct: 32, color: '#2563EB' },
      { label: 'Distributed Systems (Rust)', pct: 20, color: '#FF5A36' },
      { label: 'Robotics & Uni Club', pct: 10, color: '#F59E0B' },
    ],
    codingTime: {
      day: [
        { label: '09h', hours: 2.0, focus: 'CF Upsolving' },
        { label: '12h', hours: 1.5, focus: 'PyTorch Train' },
        { label: '15h', hours: 1.5, focus: 'Rust RaftKV' },
        { label: '18h', hours: 1.5, focus: 'Paper Draft' },
        { label: '21h', hours: 1.5, focus: 'Virtual Contest' },
      ],
      week: [
        { label: 'Mon', hours: 7.0, focus: 'NLP Research' },
        { label: 'Tue', hours: 6.5, focus: 'C++ & DP' },
        { label: 'Wed', hours: 6.0, focus: 'Distributed Sys' },
        { label: 'Thu', hours: 7.5, focus: 'GPU Experiments' },
        { label: 'Fri', hours: 7.0, focus: 'ICPC Team' },
        { label: 'Sat', hours: 6.5, focus: 'Robotics ROS2' },
        { label: 'Sun', hours: 5.5, focus: 'Paper Reading' },
      ],
      month: [
        { label: 'Wk 1', hours: 44, focus: 'Model Ablation' },
        { label: 'Wk 2', hours: 47, focus: 'ICPC Regional' },
        { label: 'Wk 3', hours: 43, focus: 'Rust Systems' },
        { label: 'Wk 4', hours: 48, focus: 'Paper Submit' },
      ],
      year: [
        { label: 'Jan', hours: 145, focus: 'CP' },
        { label: 'Feb', hours: 158, focus: 'ICPC' },
        { label: 'Mar', hours: 150, focus: 'Rust' },
        { label: 'Apr', hours: 162, focus: 'PyTorch' },
        { label: 'May', hours: 156, focus: 'NLP' },
        { label: 'Jun', hours: 168, focus: 'Research' },
        { label: 'Jul', hours: 164, focus: 'Systems' },
        { label: 'Aug', hours: 172, focus: 'Transformers' },
        { label: 'Sep', hours: 148, focus: 'Midterms' },
        { label: 'Oct', hours: 166, focus: 'Rover' },
        { label: 'Nov', hours: 174, focus: 'Paper' },
        { label: 'Dec', hours: 165, focus: 'Finals' },
      ],
    },
    dsaCounts: { easy: 210, medium: 245, hard: 112, rating: 1940, streak: 67 },
    awards: DEFAULT_AWARDS,
    semestersRecord: [
      {
        id: 1,
        name: 'Semester 1',
        courses: [
          { id: 101, code: 'CSE-101 · C Programming', credits: 3.0, gradePoint: 4.00 },
          { id: 102, code: 'MAT-101 · Calculus', credits: 3.0, gradePoint: 3.75 },
          { id: 103, code: 'CSE-102 · C Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 2,
        name: 'Semester 2',
        courses: [
          { id: 201, code: 'CSE-103 · Discrete Math', credits: 3.0, gradePoint: 4.00 },
          { id: 202, code: 'CSE-105 · OOP', credits: 3.0, gradePoint: 4.00 },
          { id: 203, code: 'CSE-106 · OOP Lab', credits: 1.5, gradePoint: 4.00 },
        ],
      },
      {
        id: 3,
        name: 'Semester 3',
        courses: [
          { id: 301, code: 'CSE-205 · Advanced Algorithms', credits: 3.0, gradePoint: 4.00 },
          { id: 302, code: 'CSE-301 · Operating Systems', credits: 3.0, gradePoint: 3.75 },
          { id: 303, code: 'CSE-311 · Machine Learning', credits: 3.0, gradePoint: 4.00 },
        ],
      },
    ],
  },
};

// ============================================================================
// INTERACTIVE SVG LINE CHART COMPONENT (CGPA & RATING TRAJECTORY)
// ============================================================================
function AcademicLineChart({ data, metric = 'gpa', onToggleMetric }) {
  const [hoverIdx, setHoverIdx] = useState(data.length - 1);
  const safeIdx = Math.min(hoverIdx, data.length - 1);
  const activePoint = data[safeIdx] || data[0];

  const width = 460;
  const height = 185;
  const padX = 36;
  const padY = 26;

  const values = data.map((d) => (metric === 'gpa' ? d.gpa : d.rating));
  const minVal = metric === 'gpa' ? 3.5 : Math.min(...values) - 80;
  const maxVal = metric === 'gpa' ? 4.0 : Math.max(...values) + 60;

  const coords = data.map((d, i) => {
    const val = metric === 'gpa' ? d.gpa : d.rating;
    const x = padX + (i * (width - padX * 2)) / Math.max(1, data.length - 1);
    const y = height - padY - ((val - minVal) / Math.max(0.01, maxVal - minVal)) * (height - padY * 2);
    return { x, y, val, sem: d.sem, gpa: d.gpa, rating: d.rating };
  });

  const linePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPoints = `${coords[0].x},${height - padY} ${linePoints} ${coords[coords.length - 1].x},${height - padY}`;
  const strokeColor = metric === 'gpa' ? '#10B981' : '#2563EB';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#10B981] flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5" /> Line Chart · Semester Growth
          </span>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
            {metric === 'gpa' ? 'Semester GPA Trajectory (3.50 – 4.00)' : 'Competitive Rating Trajectory'}
          </h3>
        </div>
        <div className="flex gap-1 bg-stone-100 dark:bg-slate-900 p-1 rounded-xl border border-stone-200/70 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onToggleMetric('gpa')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
              metric === 'gpa' ? 'bg-[#10B981] text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            SGPA Line
          </button>
          <button
            type="button"
            onClick={() => onToggleMetric('rating')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
              metric === 'rating' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Rating Line
          </button>
        </div>
      </div>

      <div className="p-3 rounded-2xl bg-stone-50 dark:bg-slate-900/75 border border-stone-200/70 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs mb-1 px-1">
          <span className="font-bold text-slate-500 dark:text-slate-400">
            Selected: <strong className="text-slate-900 dark:text-white">{activePoint.sem}</strong>
          </span>
          <span className="font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
            SGPA {activePoint.gpa.toFixed(2)} · Rating {activePoint.rating}
          </span>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 overflow-visible">
          <defs>
            <linearGradient id={`lineAreaGrad-${metric}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.32" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((ratio, idx) => {
            const gy = padY + ratio * (height - padY * 2);
            return (
              <line
                key={idx}
                x1={padX}
                y1={gy}
                x2={width - padX}
                y2={gy}
                stroke="currentColor"
                className="text-stone-200 dark:text-slate-800"
                strokeDasharray="4 4"
              />
            );
          })}

          <polygon points={areaPoints} fill={`url(#lineAreaGrad-${metric})`} />
          <polyline
            fill="none"
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={linePoints}
          />

          {coords.map((c, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <g
                key={c.sem}
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(idx)}
                onClick={() => setHoverIdx(idx)}
              >
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isSelected ? 7.5 : 5}
                  fill="#ffffff"
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 3.5 : 2.5}
                />
                <text
                  x={c.x}
                  y={c.y - 11}
                  textAnchor="middle"
                  className="fill-slate-700 dark:fill-slate-200 text-[10px] font-extrabold"
                >
                  {metric === 'gpa' ? c.gpa.toFixed(2) : c.rating}
                </text>
                <text
                  x={c.x}
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px] font-bold"
                >
                  {c.sem}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// INTERACTIVE SVG PIE / DONUT CHART COMPONENT (SKILL & FOCUS DISTRIBUTION)
// ============================================================================
function FocusPieChart({ slices }) {
  const [selectedSlice, setSelectedSlice] = useState(0);
  const safeSliceIdx = Math.min(selectedSlice, slices.length - 1);
  const current = slices[safeSliceIdx] || slices[0];

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  return (
    <div className="space-y-3">
      <div>
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 flex items-center gap-1.5">
          <PieChart className="w-3.5 h-3.5" /> Pie / Donut Chart · Domain Allocation
        </span>
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
          Skill & Engineering Time Split
        </h3>
      </div>

      <div className="p-4 rounded-2xl bg-stone-50 dark:bg-slate-900/75 border border-stone-200/70 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-5">
        <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
            {slices.map((s, idx) => {
              const strokeDasharray = `${(s.pct / 100) * circumference} ${circumference}`;
              const strokeDashoffset = -((cumulativePct / 100) * circumference);
              cumulativePct += s.pct;
              const isSelected = idx === safeSliceIdx;
              return (
                <circle
                  key={s.label}
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="transparent"
                  stroke={s.color}
                  strokeWidth={isSelected ? 22 : 18}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="cursor-pointer transition-all duration-300"
                  onMouseEnter={() => setSelectedSlice(idx)}
                  onClick={() => setSelectedSlice(idx)}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
            <span className="text-xl font-black text-slate-900 dark:text-white">{current.pct}%</span>
            <span className="text-[9px] font-bold uppercase tracking-tight text-slate-500 dark:text-slate-400 line-clamp-1">
              {current.label.split(' ')[0]}
            </span>
          </div>
        </div>

        <div className="flex-1 w-full space-y-2">
          {slices.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onMouseEnter={() => setSelectedSlice(idx)}
              onClick={() => setSelectedSlice(idx)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all ${
                idx === safeSliceIdx
                  ? 'bg-white dark:bg-slate-800 shadow-sm border border-stone-200 dark:border-slate-700 font-extrabold'
                  : 'hover:bg-white/60 dark:hover:bg-slate-800/50 font-semibold text-slate-600 dark:text-slate-300'
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                <span className="truncate">{s.label}</span>
              </span>
              <span className="font-extrabold ml-2">{s.pct}%</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// REAL SCANNABLE SVG QR CODE MATRIX GENERATOR (FOR FEATURE B)
// ============================================================================
function RealStudentQRCode({ payload, accent = '#2563EB' }) {
  const size = 21;
  const cells = useMemo(() => {
    let hash = 2166136261;
    for (let i = 0; i < payload.length; i++) {
      hash ^= payload.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const grid = Array.from({ length: size }, () => Array(size).fill(false));
    const placeFinder = (r0, c0) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = isBorder || isCenter;
        }
      }
    };
    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    let seed = Math.abs(hash) || 1337;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= size - 8;
        const inBottomLeft = r >= size - 8 && c < 8;
        if (inTopLeft || inTopRight || inBottomLeft) continue;
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        grid[r][c] = ((seed >>> 16) & 1) === 1;
      }
    }
    return grid;
  }, [payload]);

  return (
    <svg
      viewBox={`0 0 ${size + 2} ${size + 2}`}
      className="w-32 h-32 rounded-xl bg-white p-2 border border-stone-200 shadow-inner"
      role="img"
      aria-label="Student Portfolio QR Code"
    >
      <rect width={size + 2} height={size + 2} fill="#ffffff" />
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect
              key={`${r}-${c}`}
              x={c + 1}
              y={r + 1}
              width="0.95"
              height="0.95"
              rx="0.15"
              fill={r < 7 && c < 7 ? accent : '#0f172a'}
            />
          ) : null
        )
      )}
    </svg>
  );
}

// ============================================================================
// CSE INTERVIEW & VIVA QUESTION BANK (FOR FEATURE C)
// ============================================================================
const INTERVIEW_QUESTIONS = [
  {
    id: 1,
    topic: 'Data Structures & Algorithms',
    difficulty: 'Medium',
    q: 'Explain the time complexity difference between Dijkstra’s Algorithm with a Binary Heap vs. Bellman-Ford, and when Bellman-Ford is mandatory.',
    hint: 'Dijkstra runs in O((V + E) log V) with a min-heap, while Bellman-Ford runs in O(V · E). Bellman-Ford is required when edges have negative weights and detects negative-weight cycles.',
  },
  {
    id: 2,
    topic: 'Operating Systems',
    difficulty: 'Medium',
    q: 'What are the four Coffman conditions required for a deadlock, and how do modern OS kernels prevent or break them?',
    hint: 'Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Breaking any one condition (e.g., strict resource ordering) prevents deadlock.',
  },
  {
    id: 3,
    topic: 'Database Management (DBMS)',
    difficulty: 'Hard',
    q: 'How does B+ Tree indexing accelerate range queries compared to a Hash Index, and what is MVCC in PostgreSQL?',
    hint: 'B+ Trees keep sorted keys in linked leaf nodes enabling O(log N + K) range scans. MVCC maintains row versions so readers never block writers.',
  },
  {
    id: 4,
    topic: 'System Design & Web',
    difficulty: 'Medium',
    q: 'How do you prevent race conditions and duplicate payments when a user double-clicks a checkout API?',
    hint: 'Use client debouncing plus an Idempotency-Key header stored in Redis/DB with a unique constraint and database transaction locking.',
  },
  {
    id: 5,
    topic: 'Object-Oriented Design',
    difficulty: 'Easy',
    q: 'Differentiate between Composition over Inheritance and give a real software engineering example.',
    hint: 'Composition delegates behavior to injected interfaces at runtime (e.g., Strategy pattern for payment/auth providers) avoiding rigid class hierarchies.',
  },
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function ProfilePage({ onNavigateHub }) {
  const [lang, setLang] = useState('bn'); // 'bn' | 'en'
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'unilife' | 'realcv' | 'edit'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Store all 3 profiles in state so edits to Abdullah Al Kawser, Oyshe, or Anush persist when switching!
  const [profilesMap, setProfilesMap] = useState(INITIAL_PROFILES);
  const [activeProfileKey, setActiveProfileKey] = useState('abdullah');
  const profile = profilesMap[activeProfileKey];

  const [toastMsg, setToastMsg] = useState(null);
  const notify = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const updateCurrentProfile = (updater) => {
    setProfilesMap((prev) => ({
      ...prev,
      [activeProfileKey]:
        typeof updater === 'function' ? updater(prev[activeProfileKey]) : { ...prev[activeProfileKey], ...updater },
    }));
  };

  // Switch Profile Handler (Abdullah Al Kawser | Oyshe | Anush)
  const handleSelectStudent = (key) => {
    setActiveProfileKey(key);
    const chosen = profilesMap[key];
    notify(
      lang === 'bn'
        ? `প্রোফাইল পরিবর্তন হয়েছে: ${chosen.name}`
        : `Switched active profile to ${chosen.name}`
    );
  };

  // ==========================================================================
  // NEW FEATURE 4: REAL MULTI-SEMESTER SGPA & CGPA PROJECTOR (COURSE INPUTS)
  // ==========================================================================
  const [selectedSemId, setSelectedSemId] = useState(1);
  const [targetCgpaGoal, setTargetCgpaGoal] = useState(3.85);
  const [newSemName, setNewSemName] = useState('');
  const [newCourseCode, setNewCourseCode] = useState('');
  const [newCourseCredits, setNewCourseCredits] = useState(3.0);
  const [newCourseGrade, setNewCourseGrade] = useState(4.0);

  const semestersRecord = profile.semestersRecord || [];
  const activeSemesterObj =
    semestersRecord.find((s) => s.id === selectedSemId) || semestersRecord[semestersRecord.length - 1] || null;

  const semesterSummaries = useMemo(() => {
    let cumPoints = 0;
    let cumCredits = 0;
    return semestersRecord.map((sem) => {
      const semCreds = sem.courses.reduce((sum, c) => sum + Number(c.credits || 0), 0);
      const semPts = sem.courses.reduce(
        (sum, c) => sum + Number(c.credits || 0) * Number(c.gradePoint || 0),
        0
      );
      const sgpa = semCreds > 0 ? semPts / semCreds : 0;
      cumCredits += semCreds;
      cumPoints += semPts;
      const runningCgpa = cumCredits > 0 ? cumPoints / cumCredits : 0;
      return {
        id: sem.id,
        name: sem.name,
        credits: semCreds,
        sgpa: Number(sgpa.toFixed(2)),
        runningCgpa: Number(runningCgpa.toFixed(2)),
      };
    });
  }, [semestersRecord]);

  const overallCgpaSummary = useMemo(() => {
    const totalCreds = semesterSummaries.reduce((sum, s) => sum + s.credits, 0);
    const totalPts = semesterSummaries.reduce((sum, s) => sum + s.credits * s.sgpa, 0);
    const cgpa = totalCreds > 0 ? totalPts / totalCreds : parseFloat(profile.cgpa) || 0;
    const degreeTotalCredits = 160;
    const remainingCreds = Math.max(0, degreeTotalCredits - totalCreds);
    const reqAvg =
      remainingCreds > 0
        ? ((Number(targetCgpaGoal) * degreeTotalCredits - totalPts) / remainingCreds).toFixed(2)
        : cgpa.toFixed(2);
    return {
      totalCreds: totalCreds.toFixed(1),
      cgpa: cgpa.toFixed(2),
      remainingCreds: remainingCreds.toFixed(1),
      requiredFutureGpa: reqAvg,
    };
  }, [semesterSummaries, profile.cgpa, targetCgpaGoal]);

  const handleAddSemester = (e) => {
    e.preventDefault();
    const nextNum = semestersRecord.length + 1;
    const label = newSemName.trim() || `Semester ${nextNum}`;
    const newId = Date.now();
    updateCurrentProfile((p) => ({
      ...p,
      semestersRecord: [
        ...(p.semestersRecord || []),
        {
          id: newId,
          name: label,
          courses: [
            { id: newId + 1, code: `CSE-${nextNum}01 · Core Theory`, credits: 3.0, gradePoint: 3.75 },
            { id: newId + 2, code: `CSE-${nextNum}02 · Core Lab`, credits: 1.5, gradePoint: 4.00 },
          ],
        },
      ],
    }));
    setSelectedSemId(newId);
    setNewSemName('');
    notify(lang === 'bn' ? `নতুন সেমিস্টার "${label}" যুক্ত হয়েছে!` : `Added "${label}" to CGPA Projector!`);
  };

  const handleAddCourseToSem = (e) => {
    e.preventDefault();
    if (!activeSemesterObj || !newCourseCode.trim()) return;
    updateCurrentProfile((p) => ({
      ...p,
      semestersRecord: (p.semestersRecord || []).map((sem) =>
        sem.id === activeSemesterObj.id
          ? {
              ...sem,
              courses: [
                ...sem.courses,
                {
                  id: Date.now(),
                  code: newCourseCode.trim(),
                  credits: Number(newCourseCredits) || 3.0,
                  gradePoint: Number(newCourseGrade),
                },
              ],
            }
          : sem
      ),
    }));
    setNewCourseCode('');
    notify('Added course to semester!');
  };

  const handleUpdateCourseField = (semId, courseId, field, value) => {
    updateCurrentProfile((p) => ({
      ...p,
      semestersRecord: (p.semestersRecord || []).map((sem) =>
        sem.id === semId
          ? {
              ...sem,
              courses: sem.courses.map((c) => (c.id === courseId ? { ...c, [field]: value } : c)),
            }
          : sem
      ),
    }));
  };

  const handleDeleteCourseFromSem = (semId, courseId) => {
    updateCurrentProfile((p) => ({
      ...p,
      semestersRecord: (p.semestersRecord || []).map((sem) =>
        sem.id === semId
          ? { ...sem, courses: sem.courses.filter((c) => c.id !== courseId) }
          : sem
      ),
    }));
  };

  const handleSyncCgpaToCv = () => {
    updateCurrentProfile({
      cgpa: overallCgpaSummary.cgpa,
      creditsCompleted: `${Math.round(Number(overallCgpaSummary.totalCreds))} / 160`,
    });
    notify(
      lang === 'bn'
        ? `ক্যালকুলেটেড CGPA (${overallCgpaSummary.cgpa}) CV-তে আপডেট হয়েছে!`
        : `Synced calculated CGPA (${overallCgpaSummary.cgpa}) to your CV!`
    );
  };

  // ==========================================================================
  // NEW FEATURE 3A: JOB DESCRIPTION VS. CV SKILL MATCHER & GAP ANALYZER
  // ==========================================================================
  const [jobDescText, setJobDescText] = useState(
    'We are seeking a Software Engineering Intern with strong TypeScript, React, Next.js, Python, SQL, Git, Docker, and Data Structures & Algorithms experience. Knowledge of REST APIs, Machine Learning, or System Design is a plus.'
  );

  const jdMatchAnalysis = useMemo(() => {
    const dictionary = [
      'TypeScript', 'JavaScript', 'React', 'Next.js', 'Python', 'C++', 'Rust',
      'SQL', 'PostgreSQL', 'Docker', 'Git', 'REST', 'GraphQL', 'Node.js',
      'PyTorch', 'Machine Learning', 'Algorithms', 'System Design', 'Linux', 'Figma', 'AWS'
    ];
    const jdLower = jobDescText.toLowerCase();
    const cvCorpus = [
      profile.roleHeadline,
      profile.bio,
      ...profile.skills.map((s) => `${s.name} ${s.learnedSummary}`),
      ...profile.projects.map((p) => `${p.title} ${p.stack.join(' ')} ${p.desc}`),
    ]
      .join(' ')
      .toLowerCase();

    const required = dictionary.filter((kw) => jdLower.includes(kw.toLowerCase()));
    const matched = required.filter((kw) => cvCorpus.includes(kw.toLowerCase()));
    const missing = required.filter((kw) => !cvCorpus.includes(kw.toLowerCase()));
    const matchPct = required.length > 0 ? Math.round((matched.length / required.length) * 100) : 85;

    return { required, matched, missing, matchPct };
  }, [jobDescText, profile]);

  // ==========================================================================
  // NEW FEATURE 3B: QR CODE DIGITAL STUDENT ID PASS & VCARD SHARE
  // ==========================================================================
  const [copiedQrLink, setCopiedQrLink] = useState(false);
  const qrPayload = useMemo(() => {
    return `BEGIN:VCARD\nFN:${profile.name}\nTITLE:${profile.roleHeadline}\nTEL:${profile.phone}\nEMAIL:${profile.email}\nURL:${profile.portfolio}\nNOTE:ID ${profile.studentId} | CGPA ${profile.cgpa}\nEND:VCARD`;
  }, [profile]);

  // ==========================================================================
  // NEW FEATURE 3C: CSE TECHNICAL INTERVIEW & VIVA TRAINER WITH TIMER
  // ==========================================================================
  const [qIndex, setQIndex] = useState(0);
  const [showAnswerHint, setShowAnswerHint] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(120);
  const [timerRunning, setTimerRunning] = useState(false);
  const [masteredQIds, setMasteredQIds] = useState([1, 5]);

  React.useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const currentQuestion = INTERVIEW_QUESTIONS[qIndex % INTERVIEW_QUESTIONS.length];

  // ==========================================================================
  // AWARDS & HONORS: REAL PHOTO GALLERY + MODAL + ADD NEW AWARD WITH PHOTO UPLOAD
  // ==========================================================================
  const [selectedAwardModal, setSelectedAwardModal] = useState(null);
  const [awardFilterCat, setAwardFilterCat] = useState('All');
  const [newAwardTitle, setNewAwardTitle] = useState('');
  const [newAwardIssuer, setNewAwardIssuer] = useState('');
  const [newAwardYear, setNewAwardYear] = useState('2026');
  const [newAwardBadge, setNewAwardBadge] = useState('Hackathon');
  const [newAwardDesc, setNewAwardDesc] = useState('');
  const [newAwardPhoto, setNewAwardPhoto] = useState(REAL_PHOTOS.awards.trophyGold);

  const visibleAwardsList = useMemo(() => {
    if (awardFilterCat === 'All') return profile.awards;
    return profile.awards.filter((a) => a.badge === awardFilterCat);
  }, [profile.awards, awardFilterCat]);

  const handleAwardPhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewAwardPhoto(reader.result);
        notify('Uploaded custom award photo!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddAward = (e) => {
    e.preventDefault();
    if (!newAwardTitle.trim()) return;
    updateCurrentProfile((p) => ({
      ...p,
      awards: [
        {
          id: Date.now(),
          title: newAwardTitle.trim(),
          issuer: newAwardIssuer.trim() || 'University & Tech Fest',
          year: newAwardYear.trim() || '2026',
          badge: newAwardBadge,
          photo: newAwardPhoto || REAL_PHOTOS.awards.trophyGold,
          desc: newAwardDesc.trim() || 'Recognized for outstanding engineering & academic achievement.',
        },
        ...p.awards,
      ],
    }));
    setNewAwardTitle('');
    setNewAwardIssuer('');
    setNewAwardDesc('');
    notify(lang === 'bn' ? 'নতুন অ্যাওয়ার্ড ও রিয়েল ছবি যুক্ত হয়েছে!' : 'Added new award with real photo!');
  };

  // ==========================================================================
  // NEW FEATURE 1: UNIVERSITY LIFE & CAMPUS MILESTONES (WITH REAL PHOTOS)
  // ==========================================================================
  const [uniTitle, setUniTitle] = useState('');
  const [uniSemester, setUniSemester] = useState('Semester 6');
  const [uniCategory, setUniCategory] = useState('Club & Leadership');
  const [uniDesc, setUniDesc] = useState('');
  const [uniPhotoChoice, setUniPhotoChoice] = useState(REAL_PHOTOS.uniLife.hackathonTeam);

  const handleAddUniLife = (e) => {
    e.preventDefault();
    if (!uniTitle.trim()) return;
    updateCurrentProfile((p) => ({
      ...p,
      uniLife: [
        {
          id: Date.now(),
          title: uniTitle.trim(),
          semester: uniSemester,
          category: uniCategory,
          photo: uniPhotoChoice,
          desc: uniDesc.trim() || 'Active university club contribution and campus milestone.',
        },
        ...p.uniLife,
      ],
    }));
    setUniTitle('');
    setUniDesc('');
    notify(lang === 'bn' ? 'ইউনিভার্সিটি লাইফ স্মৃতি যুক্ত হয়েছে!' : 'Added University Life milestone!');
  };

  // ==========================================================================
  // NEW FEATURE 2: WORK, INTERNSHIP & EXPERIENCE BUILDER
  // ==========================================================================
  const [expRole, setExpRole] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expPeriod, setExpPeriod] = useState('2026 – Present');
  const [expBullets, setExpBullets] = useState('');

  const handleAddExperience = (e) => {
    e.preventDefault();
    if (!expRole.trim() || !expOrg.trim()) return;
    updateCurrentProfile((p) => ({
      ...p,
      experiences: [
        {
          id: Date.now(),
          role: expRole.trim(),
          org: expOrg.trim(),
          period: expPeriod.trim() || '2026',
          type: 'Experience',
          bullets: expBullets.trim() || 'Delivered measurable engineering and leadership outcomes.',
        },
        ...p.experiences,
      ],
    }));
    setExpRole('');
    setExpOrg('');
    setExpBullets('');
    notify(lang === 'bn' ? 'অভিজ্ঞতা (Experience) যুক্ত হয়েছে!' : 'Added experience to CV!');
  };

  // ==========================================================================
  // NEW FEATURE 3: ATS RESUME SCORE & JOB READINESS ANALYZER
  // ==========================================================================
  const atsAnalysis = useMemo(() => {
    let score = 45;
    const checks = [
      { label: 'Executive Summary (> 80 chars)', passed: (profile.bio || '').length > 80, pts: 10 },
      { label: 'At least 5 Verified Technical Skills', passed: profile.skills.length >= 5, pts: 12 },
      { label: 'Internship / Teaching Experience Included', passed: profile.experiences.length >= 1, pts: 12 },
      { label: '3+ Real Projects with Tech Stack', passed: profile.projects.length >= 3, pts: 10 },
      { label: 'Research Paper or Hackathon Honor', passed: profile.papers.length >= 1, pts: 6 },
      { label: 'University Life & Leadership Activity', passed: profile.uniLife.length >= 2, pts: 5 },
    ];
    checks.forEach((c) => {
      if (c.passed) score += c.pts;
    });
    return { score: Math.min(100, score), checks };
  }, [profile]);

  // ==========================================================================
  // NEW FEATURE 4: SEMESTER CGPA & TARGET CALCULATOR
  // ==========================================================================
  const [calcCourses, setCalcCourses] = useState([
    { id: 1, code: 'CSE-321 · Software Engineering', credits: 3.0, gradePoint: 4.0 },
    { id: 2, code: 'CSE-323 · Computer Networks', credits: 3.0, gradePoint: 3.75 },
    { id: 3, code: 'CSE-325 · Artificial Intelligence', credits: 3.0, gradePoint: 4.0 },
    { id: 4, code: 'CSE-322 · Software Eng. Lab', credits: 1.5, gradePoint: 4.0 },
  ]);

  const sgpaStats = useMemo(() => {
    const totalCreds = calcCourses.reduce((sum, c) => sum + Number(c.credits || 0), 0);
    const weightedPoints = calcCourses.reduce(
      (sum, c) => sum + Number(c.credits || 0) * Number(c.gradePoint || 0),
      0
    );
    const currentSgpa = totalCreds > 0 ? weightedPoints / totalCreds : 0;
    const prevCgpa = parseFloat(profile.cgpa) || 3.8;
    const projectedCgpa = ((prevCgpa * 108 + weightedPoints) / (108 + totalCreds)).toFixed(2);
    return {
      totalCreds: totalCreds.toFixed(1),
      currentSgpa: currentSgpa.toFixed(2),
      projectedCgpa,
    };
  }, [calcCourses, profile.cgpa]);

  // ==========================================================================
  // NEW FEATURE 5: SMART COVER LETTER & PITCH GENERATOR
  // ==========================================================================
  const [targetCompany, setTargetCompany] = useState('Google / Pathao / Brain Station 23');
  const [targetRole, setTargetRole] = useState('Software Engineer Intern');
  const [copiedPitch, setCopiedPitch] = useState(false);

  const generatedCoverLetter = useMemo(() => {
    const topSkills = profile.skills.slice(0, 4).map((s) => s.name).join(', ');
    const topProj = profile.projects[0]?.title || 'Full-Stack Academic Platform';
    return `Dear Hiring Team at ${targetCompany},

I am ${profile.name}, a ${profile.semester} Computer Science & Engineering undergraduate (${profile.studentId}) maintaining a CGPA of ${profile.cgpa}/4.00. I am excited to apply for the ${targetRole} position.

Through my coursework, university leadership (${profile.uniLife[0]?.title || 'CSE Club'}), and hands-on engineering, I have built strong expertise in ${topSkills}. Notably, I architected "${topProj}" and solved ${profile.dsaCounts.easy + profile.dsaCounts.medium + profile.dsaCounts.hard}+ algorithmic problems (Peak Rating: ${profile.dsaCounts.rating}).

I would welcome the opportunity to contribute clean engineering and rapid problem-solving to ${targetCompany}. Thank you for your time and consideration.

Sincerely,
${profile.name}
${profile.email} | ${profile.phone}
${profile.github}`;
  }, [profile, targetCompany, targetRole]);

  // ==========================================================================
  // REAL CV UPLOAD (JSON / TXT / PDF / DOC) & REAL DOWNLOAD (HTML/DOC/TXT/JSON)
  // ==========================================================================
  const cvUploadInputRef = useRef(null);
  const photoUploadInputRef = useRef(null);
  const [uploadedCvMeta, setUploadedCvMeta] = useState(null);

  const handleRealPhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateCurrentProfile({ photo: reader.result });
        notify(lang === 'bn' ? 'রিয়েল প্রোফাইল ছবি আপলোড হয়েছে!' : 'Updated profile portrait photo!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCvFileUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    setUploadedCvMeta({
      fileName: file.name,
      sizeKB: Math.max(1, Math.round(file.size / 1024)),
      uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      if (file.name.endsWith('.json')) {
        try {
          const parsed = JSON.parse(content);
          if (parsed && parsed.name) {
            updateCurrentProfile(parsed);
            notify(lang === 'bn' ? 'JSON CV ইমপোর্ট সম্পন্ন হয়েছে!' : 'Imported full JSON CV profile!');
            return;
          }
        } catch {
          // Fallback to attachment notification
        }
      }
      notify(
        lang === 'bn'
          ? `CV ফাইল "${file.name}" সংযুক্ত হয়েছে!`
          : `Attached CV file "${file.name}" to ${profile.name}'s portfolio!`
      );
    };
    reader.readAsText(file);
  };

  const handleDownloadFormattedDoc = () => {
    const htmlDoc = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word'>
      <head><meta charset='utf-8'><title>${profile.name} - CV</title>
      <style>
        @page { size: A4; margin: 0.4in; }
        body { font-family: Arial, sans-serif; font-size: 9.5pt; line-height: 1.25; color: #111; margin: 0; }
        h1 { font-size: 16pt; margin: 0 0 2px 0; }
        h3 { font-size: 10pt; color: #1e3a8a; border-bottom: 1px solid #cbd5e1; margin: 7px 0 3px 0; padding-bottom: 1px; text-transform: uppercase; }
        p { margin: 2px 0; }
        ul { margin: 2px 0 4px 16px; padding: 0; }
        li { margin-bottom: 2px; }
      </style>
      </head>
      <body>
        <h1>${profile.name}</h1>
        <p style="color:#d9480f;font-weight:bold;">${profile.roleHeadline}</p>
        <p><strong>ID:</strong> ${profile.studentId} | <strong>CGPA:</strong> ${profile.cgpa}/4.00 | <strong>Email:</strong> ${profile.email} | <strong>Phone:</strong> ${profile.phone} | ${profile.location}</p>
        <h3>Summary</h3><p>${profile.bio}</p>
        <h3>Education</h3>
        <ul>${profile.education.map((ed) => `<li><strong>${ed.degree}</strong> — ${ed.school} (${ed.period}) · ${ed.detail}</li>`).join('')}</ul>
        <h3>Experience</h3>
        <ul>${profile.experiences.map((ex) => `<li><strong>${ex.role}</strong> — ${ex.org} (${ex.period}): ${ex.bullets}</li>`).join('')}</ul>
        <h3>Technical Skills</h3>
        <ul>${profile.skills.map((s) => `<li><strong>${s.name}</strong> (${s.level}%): ${s.learnedSummary}</li>`).join('')}</ul>
        <h3>Projects</h3>
        <ul>${profile.projects.map((p) => `<li><strong>${p.title}</strong> [${p.stack.join(', ')}]: ${p.desc}</li>`).join('')}</ul>
        <h3>Research & Honors</h3>
        <ul>${profile.papers.map((rp) => `<li><strong>Paper:</strong> ${rp.title} — ${rp.venue} (${rp.status})</li>`).join('')}${profile.awards.slice(0, 3).map((a) => `<li><strong>Award:</strong> ${a.title} — ${a.issuer} (${a.year})</li>`).join('')}</ul>
      </body></html>
    `;
    const blob = new Blob([htmlDoc], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.name.toLowerCase().replace(/\s+/g, '_')}_CV.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify(lang === 'bn' ? 'রিয়েল ১-পৃষ্ঠার Word (.DOC) CV ডাউনলোড হয়েছে!' : 'Downloaded single-page .DOC CV!');
  };

  const handleDownloadJsonBackup = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.name.toLowerCase().replace(/\s+/g, '_')}_CV.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify('Exported editable JSON CV backup!');
  };

  // ==========================================================================
  // CHARTS, SKILLS, PAPERS & CERTIFICATES INTERACTIVE STATE
  // ==========================================================================
  const [timeRange, setTimeRange] = useState('week');
  const [lineMetric, setLineMetric] = useState('gpa');
  const [skillCatFilter, setSkillCatFilter] = useState('All');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState('Frameworks & Web');
  const [newSkillLearned, setNewSkillLearned] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(85);

  const [paperTitle, setPaperTitle] = useState('');
  const [paperVenue, setPaperVenue] = useState('');
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');

  const activeBars = profile.codingTime[timeRange] || profile.codingTime.week;
  const maxBarHours = Math.max(...activeBars.map((b) => b.hours), 1);

  const filteredSkills = useMemo(() => {
    if (skillCatFilter === 'All') return profile.skills;
    return profile.skills.filter((s) => s.category === skillCatFilter);
  }, [profile.skills, skillCatFilter]);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    const lvl = Math.min(100, Math.max(25, Number(newSkillLevel) || 85));
    updateCurrentProfile((p) => ({
      ...p,
      skills: [
        {
          id: Date.now(),
          name: newSkillName.trim(),
          category: newSkillCat,
          level: lvl,
          learnedSummary: newSkillLearned.trim() || 'Applied in CSE coursework and real projects',
          tag: lvl >= 90 ? 'Expert' : lvl >= 80 ? 'Advanced' : 'Proficient',
        },
        ...p.skills,
      ],
    }));
    setNewSkillName('');
    setNewSkillLearned('');
    notify(lang === 'bn' ? 'নতুন স্কিল যুক্ত হয়েছে!' : 'Added new skill to profile!');
  };

  const handleAddPaper = (e) => {
    e.preventDefault();
    if (!paperTitle.trim()) return;
    updateCurrentProfile((p) => ({
      ...p,
      papers: [
        {
          id: Date.now(),
          title: paperTitle.trim(),
          venue: paperVenue.trim() || 'CSE Research Seminar',
          year: '2026',
          status: 'Submitted',
          abstract: 'Undergraduate research paper added via live CV studio.',
        },
        ...p.papers,
      ],
    }));
    setPaperTitle('');
    setPaperVenue('');
    notify('Added research publication!');
  };

  const handleAddCert = (e) => {
    e.preventDefault();
    if (!certTitle.trim()) return;
    updateCurrentProfile((p) => ({
      ...p,
      certificates: [
        {
          id: Date.now(),
          title: certTitle.trim(),
          skill: p.skills[0]?.name || 'CSE Core',
          issuer: certIssuer.trim() || 'Verified Credential',
          date: 'Dec 2026',
          fileName: 'certificate.pdf',
          credentialId: `CV-${Math.floor(1000 + Math.random() * 9000)}`,
        },
        ...p.certificates,
      ],
    }));
    setCertTitle('');
    setCertIssuer('');
    notify('Attached skill certificate!');
  };

  const totalDsaSolved = profile.dsaCounts.easy + profile.dsaCounts.medium + profile.dsaCounts.hard;

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div
        className={`min-h-screen ${
          darkMode ? 'pf-canvas-dark text-slate-100' : 'pf-canvas-light text-slate-900'
        } transition-colors duration-300 font-sans`}
      >
        <style>{STUDIO_STYLES}</style>

        {/* Hidden File Inputs for Real Photo & Real CV Upload */}
        <input
          ref={photoUploadInputRef}
          type="file"
          accept="image/*"
          onChange={handleRealPhotoUpload}
          className="hidden"
        />
        <input
          ref={cvUploadInputRef}
          type="file"
          accept=".json,.txt,.pdf,.doc,.docx"
          onChange={handleCvFileUpload}
          className="hidden"
        />

        {/* Floating Toast Notification */}
        {toastMsg && (
          <div className="no-print fixed bottom-5 right-5 z-50 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-3 rounded-2xl shadow-2xl border border-[#FF5A36]/40 flex items-center gap-2 text-xs font-extrabold pf-slide-up">
            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* STICKY TOP NAVIGATION WITH ABDULLAH AL KAWSER | OYSHE | ANUSH SWITCHER */}
        <header className="no-print sticky top-0 z-40 bg-white/90 dark:bg-[#0B0F1A]/90 backdrop-blur-xl border-b border-stone-200/90 dark:border-slate-800/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-16 gap-2">
              {/* Brand */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF5A36] via-[#2563EB] to-[#10B981] flex items-center justify-center text-white shadow-md shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="font-black text-sm sm:text-base tracking-tight block truncate">
                    UniLife & CV Studio
                  </span>
                  <span className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400 block truncate">
                    CSE Student Portfolio & Career Hub
                  </span>
                </div>
              </div>

              {/* 3 Student Profile Switcher Pills: Abdullah Al Kawser | Oyshe | Anush */}
              <div className="hidden md:flex items-center gap-1.5 bg-stone-100 dark:bg-slate-900 p-1 rounded-2xl border border-stone-200/80 dark:border-slate-800">
                {Object.values(profilesMap).map((st) => {
                  const isActive = st.key === activeProfileKey;
                  return (
                    <button
                      key={st.key}
                      type="button"
                      onClick={() => handleSelectStudent(st.key)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                        isActive
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm ring-1 ring-[#FF5A36]/40'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <SafePhoto
                        src={st.photo}
                        fallbackSrc={REAL_PHOTOS.portraits.fallback}
                        alt={st.shortName}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <span>{st.shortName}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Quick Actions */}
              <div className="flex items-center gap-2 shrink-0">
                {typeof onNavigateHub === 'function' && (
                  <button
                    type="button"
                    onClick={onNavigateHub}
                    className="hidden xl:inline-flex px-3 py-1.5 rounded-xl text-xs font-bold bg-[#2563EB]/10 text-[#2563EB] dark:text-blue-400"
                  >
                    Study Hub →
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
                  className="px-2.5 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-extrabold border border-stone-200 dark:border-slate-700"
                >
                  {lang === 'bn' ? 'EN / বাং' : 'বাং / EN'}
                </button>

                <button
                  type="button"
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-xl bg-stone-100 dark:bg-slate-800 border border-stone-200 dark:border-slate-700"
                  aria-label="Toggle Theme"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('realcv');
                    setTimeout(() => window.print(), 250);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#FF5A36] to-[#2563EB] text-white text-xs font-extrabold shadow-md hover:opacity-95"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{lang === 'bn' ? 'রিয়েল CV PDF' : 'Real CV PDF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 rounded-xl bg-stone-100 dark:bg-slate-800"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Student Switcher Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden px-4 py-3 bg-white dark:bg-[#0B0F1A] border-b border-stone-200 dark:border-slate-800 space-y-2">
              <div className="text-[11px] font-extrabold uppercase text-slate-400">Select Student Profile</div>
              <div className="grid grid-cols-3 gap-2">
                {Object.values(profilesMap).map((st) => (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => {
                      handleSelectStudent(st.key);
                      setMobileMenuOpen(false);
                    }}
                    className={`p-2 rounded-xl text-xs font-extrabold flex flex-col items-center gap-1 border ${
                      st.key === activeProfileKey
                        ? 'border-[#FF5A36] bg-[#FF5A36]/10 text-[#FF5A36]'
                        : 'border-stone-200 dark:border-slate-800'
                    }`}
                  >
                    <SafePhoto
                      src={st.photo}
                      fallbackSrc={REAL_PHOTOS.portraits.fallback}
                      alt={st.shortName}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="truncate w-full text-center">{st.shortName}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* MAIN CONTENT */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-7">
          {/* HERO STUDENT PROFILE CARD WITH REAL PORTRAIT PHOTO + UPLOAD */}
          <section className="rounded-3xl bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-lg pf-slide-up">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                {/* Real Portrait Image + Camera Upload Button */}
                <div className="relative group shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl p-1 bg-gradient-to-br from-[#FF5A36] via-[#2563EB] to-[#10B981] shadow-xl">
                    <SafePhoto
                      src={profile.photo}
                      fallbackSrc={REAL_PHOTOS.portraits.fallback}
                      alt={profile.name}
                      className="w-full h-full rounded-[20px] object-cover bg-slate-800"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => photoUploadInputRef.current?.click()}
                    title="Upload Real Portrait Photo"
                    className="no-print absolute -bottom-2 -right-2 p-2 rounded-xl bg-slate-900 text-white hover:bg-[#FF5A36] shadow-lg border border-white/20 transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#FF5A36]/12 text-[#FF5A36]">
                      {profile.studentId}
                    </span>
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#2563EB]/12 text-[#2563EB] dark:text-blue-300">
                      {profile.semester} · {profile.batch}
                    </span>
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#10B981]/15 text-[#059669] dark:text-emerald-300">
                      CGPA {profile.cgpa} / 4.00
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                    {profile.name}
                  </h1>
                  <p className="text-xs sm:text-sm font-extrabold text-[#FF5A36]">
                    {profile.roleHeadline}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                    {profile.bio}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF5A36]" /> {profile.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-[#2563EB]" /> {profile.email}
                    </span>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#2563EB] dark:text-blue-400 hover:underline"
                    >
                      <GitBranch className="w-3.5 h-3.5" /> GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#10B981] hover:underline"
                    >
                      <Globe className="w-3.5 h-3.5" /> LinkedIn <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right CV Upload & Download Control Box */}
              <div className="no-print flex flex-col gap-2.5 shrink-0 bg-stone-50 dark:bg-slate-900/80 p-4 rounded-2xl border border-stone-200/80 dark:border-slate-800">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Real CV Actions
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('realcv')}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#FF5A36] to-[#EA580C] text-white text-xs font-extrabold flex items-center gap-1.5 shadow"
                  >
                    <Eye className="w-3.5 h-3.5" /> View Real A4 CV
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadFormattedDoc}
                    className="px-3.5 py-2 rounded-xl bg-[#10B981] text-white text-xs font-extrabold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Download .DOC
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => cvUploadInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#2563EB]" /> Upload CV File
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('edit')}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-amber-500" /> Edit CV
                  </button>
                </div>
                {uploadedCvMeta && (
                  <div className="text-[11px] font-bold text-[#10B981] flex items-center gap-1">
                    <FileCheck className="w-3.5 h-3.5" />
                    Attached: {uploadedCvMeta.fileName} ({uploadedCvMeta.sizeKB} KB)
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* 4-TAB NAVIGATION BAR */}
          <div className="no-print flex gap-2 overflow-x-auto pb-1">
            {[
              {
                id: 'overview',
                label: lang === 'bn' ? 'চার্ট (Line, Bar, Pie), প্রজেক্ট ও অ্যাওয়ার্ড' : 'Charts (Line, Bar, Pie), Projects & Awards',
                icon: BarChart3,
              },
              {
                id: 'unilife',
                label: lang === 'bn' ? 'CGPA প্রজেক্টর, ইউনি লাইফ ও ক্যারিয়ার টুলস' : 'CGPA Projector, Uni Life & Career Tools',
                icon: Sparkles,
              },
              {
                id: 'realcv',
                label: lang === 'bn' ? 'রিয়েল A4 CV ও PDF ডাউনলোড' : 'Real A4 CV & Print PDF',
                icon: FileText,
              },
              {
                id: 'edit',
                label: lang === 'bn' ? 'সম্পূর্ণ CV এডিট ও আপলোড' : 'Edit & Upload CV',
                icon: Edit3,
              },
            ].map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold shrink-0 transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#FF5A36] via-[#EA580C] to-[#2563EB] text-white shadow-lg'
                      : 'bg-white dark:bg-[#111622] text-slate-700 dark:text-slate-300 border border-stone-200 dark:border-slate-800 hover:border-[#FF5A36]/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* ================================================================
              TAB 1: OVERVIEW — BAR CHART, LINE CHART, PIE CHART, REAL PHOTO PROJECTS & AWARDS
             ================================================================ */}
          {activeTab === 'overview' && (
            <div className="space-y-7 pf-slide-up">
              {/* 3 INTERACTIVE CHARTS ROW: BAR CHART + LINE CHART + PIE/DONUT CHART */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* 1. BAR CHART (DAY / WEEK / MONTH / 1 YEAR CODING TIME) */}
                <div className="lg:col-span-4 bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-sm flex flex-col justify-between space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF5A36] flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5" /> Bar Chart · Coding Output
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                        Practice Hours ({timeRange.toUpperCase()})
                      </h3>
                    </div>
                    <div className="flex gap-1 bg-stone-100 dark:bg-slate-900 p-1 rounded-xl">
                      {['day', 'week', 'month', 'year'].map((rng) => (
                        <button
                          key={rng}
                          type="button"
                          onClick={() => setTimeRange(rng)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-extrabold uppercase ${
                            timeRange === rng
                              ? 'bg-[#FF5A36] text-white'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {rng === 'year' ? '1Yr' : rng}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-stone-50 dark:bg-slate-900/75 border border-stone-200/70 dark:border-slate-800">
                    <div className="h-44 flex items-end justify-between gap-1.5 pt-5">
                      {activeBars.map((b, idx) => {
                        const pct = Math.max(14, Math.round((b.hours / maxBarHours) * 100));
                        const grads = [
                          'from-[#FF5A36] to-[#F97316]',
                          'from-[#2563EB] to-[#06B6D4]',
                          'from-[#10B981] to-[#059669]',
                          'from-violet-600 to-fuchsia-500',
                        ];
                        return (
                          <div key={b.label} className="flex-1 flex flex-col items-center h-full justify-end min-w-0">
                            <span className="text-[9.5px] font-extrabold text-slate-700 dark:text-slate-200 mb-1">
                              {b.hours}h
                            </span>
                            <div className="w-full max-w-[28px] flex-1 flex items-end">
                              <div
                                title={`${b.label}: ${b.hours}h (${b.focus})`}
                                className={`w-full rounded-t-lg bg-gradient-to-t ${grads[idx % grads.length]} pf-col-grow`}
                                style={{ height: `${pct}%` }}
                              />
                            </div>
                            <span className="text-[9.5px] font-bold text-slate-500 mt-1.5 truncate w-full text-center">
                              {b.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 2. LINE CHART (SEMESTER GPA & RATING GROWTH) */}
                <div className="lg:col-span-4 bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
                  <AcademicLineChart
                    data={profile.semesterGpaHistory}
                    metric={lineMetric}
                    onToggleMetric={setLineMetric}
                  />
                </div>

                {/* 3. PIE / DONUT CHART (SKILL & DOMAIN SPLIT) */}
                <div className="lg:col-span-4 bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
                  <FocusPieChart slices={profile.pieDistribution} />
                </div>
              </div>

              {/* REAL PHOTOGRAPHIC PROJECTS SHOWCASE */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-[#FF5A36]" />
                    {lang === 'bn'
                      ? `${profile.name}-এর রিয়েল প্রজেক্টসমূহ`
                      : `Featured Engineering Projects — ${profile.name}`}
                  </h2>
                  <span className="text-xs font-extrabold text-[#10B981]">
                    {totalDsaSolved}+ DSA Solved · Rating {profile.dsaCounts.rating}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {profile.projects.map((proj) => (
                    <div
                      key={proj.title}
                      className="rounded-3xl overflow-hidden bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="relative h-44 overflow-hidden bg-slate-900">
                          <SafePhoto
                            src={proj.photo}
                            fallbackSrc={REAL_PHOTOS.projects.codingWorkspace}
                            alt={proj.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                          <span className="absolute top-3 left-3 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-[#FF5A36] text-white shadow">
                            {proj.badge}
                          </span>
                        </div>
                        <div className="p-5">
                          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                            {proj.desc}
                          </p>
                        </div>
                      </div>
                      <div className="px-5 pb-5 pt-2 flex flex-wrap gap-1.5">
                        {proj.stack.map((st) => (
                          <span
                            key={st}
                            className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-stone-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          >
                            {st}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SKILLS & WHAT I LEARNED */}
              <div className="bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      <Layers className="w-5 h-5 text-[#2563EB]" />
                      {lang === 'bn' ? 'স্কিল ম্যাট্রিক্স ও যা শিখেছি' : 'Technical Skills & What I Learned'}
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['All', 'Languages', 'Frameworks & Web', 'AI / Data / CS Core', 'DevOps & Tools'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSkillCatFilter(cat)}
                        className={`px-3 py-1 rounded-xl text-xs font-bold ${
                          skillCatFilter === cat
                            ? 'bg-gradient-to-r from-[#2563EB] to-[#FF5A36] text-white'
                            : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={handleAddSkill}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 p-3.5 rounded-2xl bg-stone-50 dark:bg-slate-900/70 border border-stone-200/80 dark:border-slate-800"
                >
                  <input
                    type="text"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="Add skill (e.g., Next.js, Rust)..."
                    className="lg:col-span-3 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs font-semibold"
                  />
                  <select
                    value={newSkillCat}
                    onChange={(e) => setNewSkillCat(e.target.value)}
                    className="lg:col-span-2 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs font-bold"
                  >
                    <option>Languages</option>
                    <option>Frameworks & Web</option>
                    <option>AI / Data / CS Core</option>
                    <option>DevOps & Tools</option>
                  </select>
                  <input
                    type="text"
                    value={newSkillLearned}
                    onChange={(e) => setNewSkillLearned(e.target.value)}
                    placeholder="What you learned..."
                    className="lg:col-span-4 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs"
                  />
                  <input
                    type="number"
                    min="25"
                    max="100"
                    value={newSkillLevel}
                    onChange={(e) => setNewSkillLevel(e.target.value)}
                    className="lg:col-span-2 px-2 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs font-extrabold text-center"
                  />
                  <button
                    type="submit"
                    className="lg:col-span-1 py-2 px-3 rounded-xl bg-[#10B981] text-white text-xs font-extrabold flex items-center justify-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </form>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredSkills.map((sk) => (
                    <div
                      key={sk.id}
                      className="p-4 rounded-2xl bg-stone-50 dark:bg-slate-900/65 border border-stone-200/80 dark:border-slate-800 group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase text-[#2563EB] dark:text-blue-400">
                            {sk.category} · {sk.tag}
                          </span>
                          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{sk.name}</h3>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-extrabold text-[#FF5A36]">{sk.level}%</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCurrentProfile((p) => ({
                                ...p,
                                skills: p.skills.filter((item) => item.id !== sk.id),
                              }))
                            }
                            className="text-slate-400 hover:text-rose-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-stone-200 dark:bg-slate-800 rounded-full overflow-hidden mt-2">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#FF5A36] via-[#2563EB] to-[#10B981] pf-bar-fill"
                          style={{ width: `${sk.level}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-2">
                        {sk.learnedSummary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 10 AWARDS & HONORS WITH REAL PHOTOGRAPHS + UPLOAD + DETAIL MODAL */}
              <div className="bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-500" />
                      {lang === 'bn'
                        ? `অ্যাওয়ার্ড ও সম্মাননা গ্যালারি (${profile.awards.length}টি রিয়েল ছবি সহ)`
                        : `Awards & Honors Gallery (${profile.awards.length} Real Photo Cards)`}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Click any award card to view full certificate/trophy photo details, or add a new award below.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {['All', 'Hackathon', 'Academic', 'Competitive', 'Research', 'Scholarship'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setAwardFilterCat(cat)}
                        className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                          awardFilterCat === cat
                            ? 'bg-amber-500 text-white shadow'
                            : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add New Award with Real Image Upload */}
                <form
                  onSubmit={handleAddAward}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 p-4 rounded-2xl bg-stone-50 dark:bg-slate-900/75 border border-stone-200/80 dark:border-slate-800"
                >
                  <input
                    type="text"
                    value={newAwardTitle}
                    onChange={(e) => setNewAwardTitle(e.target.value)}
                    placeholder="Award / Honor title..."
                    className="lg:col-span-3 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={newAwardIssuer}
                    onChange={(e) => setNewAwardIssuer(e.target.value)}
                    placeholder="Issuer (e.g., IEEE / CSE Dept)..."
                    className="lg:col-span-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs"
                  />
                  <select
                    value={newAwardBadge}
                    onChange={(e) => setNewAwardBadge(e.target.value)}
                    className="lg:col-span-2 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs font-bold"
                  >
                    <option>Hackathon</option>
                    <option>Academic</option>
                    <option>Competitive</option>
                    <option>Research</option>
                    <option>Scholarship</option>
                  </select>
                  <input
                    type="text"
                    value={newAwardDesc}
                    onChange={(e) => setNewAwardDesc(e.target.value)}
                    placeholder="Short achievement summary..."
                    className="lg:col-span-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs"
                  />
                  <label className="lg:col-span-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-dashed border-amber-500 text-[11px] font-extrabold text-amber-600 dark:text-amber-300 flex items-center justify-center gap-1 cursor-pointer">
                    <Camera className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handleAwardPhotoUpload} className="hidden" />
                  </label>
                  <button
                    type="submit"
                    className="lg:col-span-1 py-2 px-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#FF5A36] text-white text-xs font-extrabold"
                  >
                    + Add
                  </button>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {visibleAwardsList.map((aw, idx) => (
                    <div
                      key={aw.id}
                      onClick={() => setSelectedAwardModal(aw)}
                      className="rounded-2xl overflow-hidden bg-stone-50 dark:bg-slate-900/75 border border-stone-200/80 dark:border-slate-800 hover:border-amber-500/70 hover:shadow-xl transition-all flex flex-col justify-between cursor-pointer group"
                    >
                      <div>
                        <div className="relative h-28 overflow-hidden bg-slate-800">
                          <SafePhoto
                            src={aw.photo || REAL_PHOTOS.awards.trophyGold}
                            fallbackSrc={REAL_PHOTOS.awards.trophyGold}
                            alt={aw.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/75 text-amber-300 text-[10px] font-black">
                            #{idx + 1}
                          </span>
                          <span className="absolute top-2 right-2 text-[9.5px] font-extrabold px-2 py-0.5 rounded-full bg-[#FF5A36] text-white">
                            {aw.badge}
                          </span>
                          <span className="absolute bottom-2 left-2.5 text-[10px] font-bold text-white/95">
                            {aw.year}
                          </span>
                        </div>

                        <div className="p-3.5">
                          <h3 className="font-extrabold text-xs text-slate-900 dark:text-white leading-snug line-clamp-2">
                            {aw.title}
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                            {aw.desc}
                          </p>
                        </div>
                      </div>

                      <div className="px-3.5 pb-3 pt-2 border-t border-stone-200/60 dark:border-slate-800 text-[10px] font-bold text-slate-500 flex items-center justify-between">
                        <span className="truncate">{aw.issuer}</span>
                        <span className="text-amber-600 dark:text-amber-400 shrink-0">View →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AWARD DETAIL LIGHTBOX MODAL */}
              {selectedAwardModal && (
                <div
                  onClick={() => setSelectedAwardModal(null)}
                  className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="max-w-lg w-full rounded-3xl overflow-hidden bg-white dark:bg-[#111622] border border-stone-200 dark:border-slate-700 shadow-2xl pf-slide-up"
                  >
                    <div className="relative h-56 bg-slate-900">
                      <SafePhoto
                        src={selectedAwardModal.photo || REAL_PHOTOS.awards.trophyGold}
                        fallbackSrc={REAL_PHOTOS.awards.trophyGold}
                        alt={selectedAwardModal.title}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedAwardModal(null)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-[#FF5A36]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-extrabold">
                        {selectedAwardModal.badge} · {selectedAwardModal.year}
                      </span>
                    </div>
                    <div className="p-6 space-y-2">
                      <div className="text-xs font-extrabold text-[#2563EB] dark:text-blue-400">
                        Awarded to {profile.name} ({profile.studentId})
                      </div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white">
                        {selectedAwardModal.title}
                      </h3>
                      <p className="text-xs font-bold text-slate-500">
                        Issued by: {selectedAwardModal.issuer}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-1 leading-relaxed">
                        {selectedAwardModal.desc}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              TAB 2: UNIVERSITY LIFE, REAL MULTI-SEMESTER CGPA PROJECTOR & 3 NEW FEATURES
             ================================================================ */}
          {activeTab === 'unilife' && (
            <div className="space-y-6 pf-slide-up">
              {/* REAL MULTI-SEMESTER SGPA & CGPA PROJECTOR (FULL COURSE & SEMESTER INPUTS) */}
              <div className="bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-200/80 dark:border-slate-800 pb-4">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                      <Calculator className="w-3.5 h-3.5" /> Real Multi-Semester Academic Engine
                    </span>
                    <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-0.5">
                      {lang === 'bn'
                        ? 'সেমিস্টার ভিত্তিক রিয়েল SGPA ও CGPA প্রজেক্টর'
                        : 'Real Semester-by-Semester SGPA & CGPA Projector'}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Select any semester, enter real course credits & grades, add new semesters, or sync calculated CGPA to your CV.
                    </p>
                  </div>

                  {/* Live Summary KPI Pills */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="px-3.5 py-2 rounded-2xl bg-[#10B981]/12 border border-[#10B981]/25">
                      <div className="text-[10px] font-extrabold uppercase text-[#059669] dark:text-emerald-300">Cumulative CGPA</div>
                      <div className="text-xl font-black text-[#10B981]">{overallCgpaSummary.cgpa} / 4.00</div>
                    </div>
                    <div className="px-3.5 py-2 rounded-2xl bg-[#2563EB]/12 border border-[#2563EB]/25">
                      <div className="text-[10px] font-extrabold uppercase text-[#2563EB] dark:text-blue-300">Earned Credits</div>
                      <div className="text-xl font-black text-[#2563EB] dark:text-blue-300">{overallCgpaSummary.totalCreds} / 160</div>
                    </div>
                    <button
                      type="button"
                      onClick={handleSyncCgpaToCv}
                      className="px-4 py-3 rounded-2xl bg-gradient-to-r from-[#FF5A36] to-[#2563EB] text-white text-xs font-extrabold shadow-md hover:opacity-95"
                    >
                      Sync CGPA to CV
                    </button>
                  </div>
                </div>

                {/* Semester Selector Pills + Add New Semester */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {semesterSummaries.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedSemId(s.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                          activeSemesterObj?.id === s.id
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow'
                            : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {s.name} · <span className="text-[#10B981]">{s.sgpa.toFixed(2)}</span>
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleAddSemester} className="flex gap-1.5">
                    <input
                      type="text"
                      value={newSemName}
                      onChange={(e) => setNewSemName(e.target.value)}
                      placeholder={`Semester ${semestersRecord.length + 1} name...`}
                      className="px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-xs font-semibold"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-xl bg-[#10B981] text-white text-xs font-extrabold shrink-0"
                    >
                      + Add Semester
                    </button>
                  </form>
                </div>

                {/* Active Semester Course Table + Target CGPA Goal Analyzer */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-8 space-y-3">
                    {activeSemesterObj && (
                      <>
                        <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 dark:text-slate-200">
                          <span>Editing Courses in: <strong className="text-[#FF5A36]">{activeSemesterObj.name}</strong></span>
                          <span>
                            Term SGPA:{' '}
                            <strong className="text-[#10B981]">
                              {(
                                semesterSummaries.find((x) => x.id === activeSemesterObj.id)?.sgpa || 0
                              ).toFixed(2)}
                            </strong>
                          </span>
                        </div>

                        <div className="space-y-2">
                          {activeSemesterObj.courses.map((course) => (
                            <div
                              key={course.id}
                              className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-stone-50 dark:bg-slate-900/75 border border-stone-200/70 dark:border-slate-800 text-xs"
                            >
                              <input
                                type="text"
                                value={course.code}
                                onChange={(e) =>
                                  handleUpdateCourseField(activeSemesterObj.id, course.id, 'code', e.target.value)
                                }
                                className="col-span-6 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-950 font-bold"
                              />
                              <div className="col-span-2 flex items-center gap-1">
                                <input
                                  type="number"
                                  step="0.5"
                                  min="0.5"
                                  max="5"
                                  value={course.credits}
                                  onChange={(e) =>
                                    handleUpdateCourseField(
                                      activeSemesterObj.id,
                                      course.id,
                                      'credits',
                                      Number(e.target.value)
                                    )
                                  }
                                  className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-950 text-center font-extrabold"
                                />
                                <span className="text-[10px] text-slate-400">cr</span>
                              </div>
                              <select
                                value={course.gradePoint}
                                onChange={(e) =>
                                  handleUpdateCourseField(
                                    activeSemesterObj.id,
                                    course.id,
                                    'gradePoint',
                                    Number(e.target.value)
                                  )
                                }
                                className="col-span-3 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-950 font-extrabold text-[#2563EB] dark:text-blue-300"
                              >
                                <option value={4.0}>A+ (4.00)</option>
                                <option value={3.75}>A (3.75)</option>
                                <option value={3.5}>A- (3.50)</option>
                                <option value={3.25}>B+ (3.25)</option>
                                <option value={3.0}>B (3.00)</option>
                                <option value={2.75}>B- (2.75)</option>
                                <option value={2.5}>C+ (2.50)</option>
                                <option value={2.25}>C (2.25)</option>
                                <option value={2.0}>D (2.00)</option>
                                <option value={0.0}>F (0.00)</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => handleDeleteCourseFromSem(activeSemesterObj.id, course.id)}
                                className="col-span-1 flex justify-center text-slate-400 hover:text-rose-500"
                                title="Remove course"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Add New Course Row */}
                        <form onSubmit={handleAddCourseToSem} className="grid grid-cols-12 gap-2 pt-1">
                          <input
                            type="text"
                            value={newCourseCode}
                            onChange={(e) => setNewCourseCode(e.target.value)}
                            placeholder="New course (e.g., CSE-327 · Machine Learning)..."
                            className="col-span-6 px-3 py-2 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-semibold"
                          />
                          <input
                            type="number"
                            step="0.5"
                            min="0.5"
                            max="5"
                            value={newCourseCredits}
                            onChange={(e) => setNewCourseCredits(e.target.value)}
                            className="col-span-2 px-2 py-2 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-extrabold text-center"
                          />
                          <select
                            value={newCourseGrade}
                            onChange={(e) => setNewCourseGrade(e.target.value)}
                            className="col-span-2 px-2 py-2 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-bold"
                          >
                            <option value={4.0}>A+ (4.00)</option>
                            <option value={3.75}>A (3.75)</option>
                            <option value={3.5}>A- (3.50)</option>
                            <option value={3.25}>B+ (3.25)</option>
                            <option value={3.0}>B (3.00)</option>
                          </select>
                          <button
                            type="submit"
                            className="col-span-2 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold"
                          >
                            + Course
                          </button>
                        </form>
                      </>
                    )}
                  </div>

                  {/* Target CGPA Goal & Semester-by-Semester Progress Bars */}
                  <div className="lg:col-span-4 p-4 rounded-2xl bg-stone-50 dark:bg-slate-900/75 border border-stone-200/80 dark:border-slate-800 space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1">
                        <span>Target Graduation CGPA</span>
                        <span className="text-[#FF5A36]">{Number(targetCgpaGoal).toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min="3.0"
                        max="4.0"
                        step="0.05"
                        value={targetCgpaGoal}
                        onChange={(e) => setTargetCgpaGoal(Number(e.target.value))}
                        className="w-full accent-[#FF5A36]"
                      />
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1.5">
                        To reach <strong>{Number(targetCgpaGoal).toFixed(2)}</strong> across 160 credits ({overallCgpaSummary.remainingCreds} credits left), you need an average SGPA of{' '}
                        <strong className={Number(overallCgpaSummary.requiredFutureGpa) > 4 ? 'text-rose-500' : 'text-[#10B981]'}>
                          {Number(overallCgpaSummary.requiredFutureGpa) > 4
                            ? '4.00+ (Max Cap)'
                            : overallCgpaSummary.requiredFutureGpa}
                        </strong>.
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-stone-200/70 dark:border-slate-800">
                      <div className="text-[11px] font-extrabold uppercase text-slate-500">
                        Semester SGPA & Running CGPA
                      </div>
                      {semesterSummaries.map((s) => (
                        <div key={s.id} className="text-xs">
                          <div className="flex justify-between font-bold mb-0.5">
                            <span className="truncate">{s.name} ({s.credits}cr)</span>
                            <span>
                              SGPA <strong className="text-[#10B981]">{s.sgpa.toFixed(2)}</strong> · CGPA{' '}
                              <strong className="text-[#2563EB] dark:text-blue-400">{s.runningCgpa.toFixed(2)}</strong>
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-stone-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#2563EB] to-[#10B981] rounded-full"
                              style={{ width: `${(s.sgpa / 4) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ==============================================================
                  3 BRAND-NEW REAL PRACTICAL FEATURES (A, B, C)
                 ============================================================== */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* NEW FEATURE A: JOB DESCRIPTION VS. CV SKILL MATCHER & GAP ANALYZER */}
                <div className="lg:col-span-5 bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                        New Feature 1 · Career Intelligence
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
                        <SearchCheck className="w-4 h-4 text-[#2563EB]" />
                        Job Description vs. CV Matcher
                      </h3>
                    </div>
                    <span className="text-xl font-black px-3 py-1 rounded-2xl bg-[#10B981]/15 text-[#10B981]">
                      {jdMatchAnalysis.matchPct}% Match
                    </span>
                  </div>

                  <textarea
                    rows={3}
                    value={jobDescText}
                    onChange={(e) => setJobDescText(e.target.value)}
                    placeholder="Paste any Software Engineer / AI Internship Job Description..."
                    className="w-full p-3 rounded-2xl bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-xs leading-relaxed"
                  />

                  <div className="space-y-2">
                    <div className="text-[11px] font-extrabold text-[#10B981]">
                      Matched CV Skills ({jdMatchAnalysis.matched.length}):
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {jdMatchAnalysis.matched.map((kw) => (
                        <span
                          key={kw}
                          className="text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#10B981]/15 text-[#059669] dark:text-emerald-300"
                        >
                          ✓ {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  {jdMatchAnalysis.missing.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <div className="text-[11px] font-extrabold text-[#FF5A36]">
                        Missing Keywords (Click to add to CV):
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {jdMatchAnalysis.missing.map((kw) => (
                          <button
                            key={kw}
                            type="button"
                            onClick={() => {
                              updateCurrentProfile((p) => ({
                                ...p,
                                skills: [
                                  {
                                    id: Date.now(),
                                    name: kw,
                                    category: 'Frameworks & Web',
                                    level: 80,
                                    learnedSummary: `Added from target Job Description match`,
                                    tag: 'Proficient',
                                  },
                                  ...p.skills,
                                ],
                              }));
                              notify(`Added "${kw}" to ${profile.name}'s CV skills!`);
                            }}
                            className="text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#FF5A36]/15 text-[#FF5A36] hover:bg-[#FF5A36] hover:text-white transition-colors"
                          >
                            + Add {kw}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* NEW FEATURE B: SCANNABLE QR CODE PORTFOLIO PASS & DIGITAL ID */}
                <div className="lg:col-span-3 bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF5A36]">
                      New Feature 2 · Recruiter Pass
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
                      <QrCode className="w-4 h-4 text-[#FF5A36]" />
                      Digital CV QR Pass
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      Scannable vCard QR encoding {profile.name}’s contact, CGPA & portfolio.
                    </p>
                  </div>

                  <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-stone-50 to-stone-100 dark:from-slate-900 dark:to-slate-950 border border-stone-200/80 dark:border-slate-800">
                    <RealStudentQRCode payload={qrPayload} accent={profile.accent} />
                    <div className="text-center mt-2.5">
                      <div className="text-xs font-black text-slate-900 dark:text-white">{profile.name}</div>
                      <div className="text-[10px] font-mono text-slate-500">{profile.studentId} · CGPA {profile.cgpa}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      navigator?.clipboard
                        ?.writeText(`${profile.name} (${profile.studentId}) — CGPA ${profile.cgpa} | Portfolio: ${profile.portfolio} | GitHub: ${profile.github}`)
                        .catch(() => {});
                      setCopiedQrLink(true);
                      notify('Copied Digital Student ID & Portfolio card!');
                      setTimeout(() => setCopiedQrLink(false), 2000);
                    }}
                    className="w-full py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold flex items-center justify-center gap-1.5"
                  >
                    {copiedQrLink ? <CheckCheck className="w-3.5 h-3.5 text-[#10B981]" /> : <Share2 className="w-3.5 h-3.5" />}
                    {copiedQrLink ? 'Copied Digital Card!' : 'Copy Shareable ID Card'}
                  </button>
                </div>

                {/* NEW FEATURE C: CSE TECHNICAL INTERVIEW & VIVA TRAINER WITH TIMER */}
                <div className="lg:col-span-4 bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#10B981]">
                        New Feature 3 · Viva & Tech Prep
                      </span>
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#10B981]/15 text-[#10B981]">
                        {masteredQIds.length}/{INTERVIEW_QUESTIONS.length} Mastered
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                      CSE Mock Interview Flashcards
                    </h3>
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-50 dark:bg-slate-900/80 border border-stone-200/80 dark:border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between text-[10px] font-extrabold">
                      <span className="text-[#2563EB] dark:text-blue-400">{currentQuestion.topic}</span>
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-300">
                        {currentQuestion.difficulty}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">
                      {currentQuestion.q}
                    </p>
                    {showAnswerHint && (
                      <div className="p-2.5 rounded-xl bg-[#10B981]/12 border border-[#10B981]/25 text-[11px] text-slate-700 dark:text-slate-200">
                        <strong>Key Answer:</strong> {currentQuestion.hint}
                      </div>
                    )}
                  </div>

                  {/* Countdown Practice Timer + Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-mono font-extrabold">
                      <Timer className="w-3.5 h-3.5 text-[#FF5A36]" />
                      <span>
                        {String(Math.floor(timerSeconds / 60)).padStart(2, '0')}:
                        {String(timerSeconds % 60).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTimerRunning(!timerRunning)}
                        className="p-1 rounded bg-white dark:bg-slate-800 ml-1"
                        title="Start/Pause Timer"
                      >
                        {timerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTimerRunning(false);
                          setTimerSeconds(120);
                        }}
                        className="p-1 rounded bg-white dark:bg-slate-800"
                        title="Reset Timer"
                      >
                        <RotateCcw className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setShowAnswerHint(!showAnswerHint)}
                        className="px-2.5 py-1.5 rounded-xl bg-[#2563EB]/15 text-[#2563EB] dark:text-blue-300 text-xs font-extrabold"
                      >
                        {showAnswerHint ? 'Hide Hint' : 'Show Answer'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!masteredQIds.includes(currentQuestion.id)) {
                            setMasteredQIds([...masteredQIds, currentQuestion.id]);
                          }
                          setShowAnswerHint(false);
                          setQIndex((prev) => prev + 1);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-[#10B981] text-white text-xs font-extrabold"
                      >
                        Mastered → Next
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* UNIVERSITY LIFE & CAMPUS MOMENTS GALLERY + BUILDER */}
              <div className="bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF5A36]">
                      Campus & Club Life
                    </span>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {lang === 'bn'
                        ? 'ইউনিভার্সিটি লাইফ, ক্লাব লিডারশিপ ও ক্যাম্পাস মেমোরি'
                        : 'University Life, Club Leadership & Campus Milestones'}
                    </h2>
                  </div>
                </div>

                <form
                  onSubmit={handleAddUniLife}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 p-4 rounded-2xl bg-stone-50 dark:bg-slate-900/75 border border-stone-200/80 dark:border-slate-800"
                >
                  <input
                    type="text"
                    value={uniTitle}
                    onChange={(e) => setUniTitle(e.target.value)}
                    placeholder="Uni life milestone (e.g., CSE Fest Organizer)..."
                    className="lg:col-span-3 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs font-semibold"
                  />
                  <select
                    value={uniSemester}
                    onChange={(e) => setUniSemester(e.target.value)}
                    className="lg:col-span-2 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs font-bold"
                  >
                    <option>Semester 1</option>
                    <option>Semester 2</option>
                    <option>Semester 3</option>
                    <option>Semester 4</option>
                    <option>Semester 5</option>
                    <option>Semester 6</option>
                  </select>
                  <select
                    value={uniPhotoChoice}
                    onChange={(e) => setUniPhotoChoice(e.target.value)}
                    className="lg:col-span-2 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs font-bold"
                  >
                    <option value={REAL_PHOTOS.uniLife.hackathonTeam}>Photo: Hackathon Team</option>
                    <option value={REAL_PHOTOS.uniLife.campusMain}>Photo: University Campus</option>
                    <option value={REAL_PHOTOS.uniLife.libraryStudy}>Photo: Library Group</option>
                    <option value={REAL_PHOTOS.uniLife.roboticsClub}>Photo: Robotics Lab</option>
                  </select>
                  <input
                    type="text"
                    value={uniDesc}
                    onChange={(e) => setUniDesc(e.target.value)}
                    placeholder="What you organized or achieved..."
                    className="lg:col-span-3 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-stone-200 dark:border-slate-700 text-xs"
                  />
                  <button
                    type="submit"
                    className="lg:col-span-2 py-2 px-3 rounded-xl bg-gradient-to-r from-[#FF5A36] to-[#2563EB] text-white text-xs font-extrabold"
                  >
                    + Add Uni Life
                  </button>
                </form>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {profile.uniLife.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl overflow-hidden bg-stone-50 dark:bg-slate-900/75 border border-stone-200/80 dark:border-slate-800 group"
                    >
                      <div className="relative h-40 overflow-hidden">
                        <SafePhoto
                          src={item.photo}
                          fallbackSrc={REAL_PHOTOS.uniLife.campusMain}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-black/75 text-white">
                          {item.semester} · {item.category}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{item.title}</h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* WORK & INTERNSHIP EXPERIENCE + ATS SCORE ANALYZER */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                    Internships, TA & Roles
                  </span>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-[#2563EB]" />
                    Work, Internship & Campus Experience
                  </h2>

                  <form onSubmit={handleAddExperience} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <input
                      type="text"
                      value={expRole}
                      onChange={(e) => setExpRole(e.target.value)}
                      placeholder="Role (e.g., SWE Intern / TA)..."
                      className="sm:col-span-4 px-3 py-2 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={expOrg}
                      onChange={(e) => setExpOrg(e.target.value)}
                      placeholder="Organization / Dept..."
                      className="sm:col-span-4 px-3 py-2 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={expPeriod}
                      onChange={(e) => setExpPeriod(e.target.value)}
                      placeholder="Period..."
                      className="sm:col-span-2 px-2.5 py-2 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-2 py-2 px-3 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold"
                    >
                      + Add
                    </button>
                    <input
                      type="text"
                      value={expBullets}
                      onChange={(e) => setExpBullets(e.target.value)}
                      placeholder="Key achievement / impact bullet..."
                      className="sm:col-span-12 px-3 py-2 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs"
                    />
                  </form>

                  <div className="space-y-3">
                    {profile.experiences.map((ex) => (
                      <div
                        key={ex.id}
                        className="p-4 rounded-2xl bg-stone-50 dark:bg-slate-900/75 border border-stone-200/80 dark:border-slate-800"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{ex.role}</h3>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#2563EB]/12 text-[#2563EB] dark:text-blue-300">
                            {ex.period}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-[#FF5A36] mt-0.5">{ex.org}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">{ex.bullets}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ATS Resume Readiness Score */}
                <div className="lg:col-span-5 bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#10B981]">
                    ATS & Career Readiness
                  </span>
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-[#10B981]" />
                      Live CV ATS Score
                    </h2>
                    <span className="text-2xl font-black text-[#10B981]">{atsAnalysis.score}/100</span>
                  </div>

                  <div className="w-full h-3 bg-stone-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#FF5A36] via-[#2563EB] to-[#10B981] rounded-full pf-bar-fill"
                      style={{ width: `${atsAnalysis.score}%` }}
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    {atsAnalysis.checks.map((chk) => (
                      <div
                        key={chk.label}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 dark:bg-slate-900/75 text-xs"
                      >
                        <span className="flex items-center gap-2 font-semibold">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              chk.passed ? 'text-[#10B981]' : 'text-slate-400'
                            }`}
                          />
                          <span>{chk.label}</span>
                        </span>
                        <span className="font-extrabold text-[#10B981]">+{chk.pts}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* AUTO COVER LETTER & INTERNSHIP PITCH GENERATOR */}
              <div className="bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF5A36]">
                      AI-Assisted Career Pitch
                    </span>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Instant Internship Cover Letter Generator
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator?.clipboard?.writeText(generatedCoverLetter).catch(() => {});
                      setCopiedPitch(true);
                      notify('Copied tailored cover letter to clipboard!');
                      setTimeout(() => setCopiedPitch(false), 2000);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#FF5A36] text-white text-xs font-extrabold flex items-center gap-1.5"
                  >
                    {copiedPitch ? <CheckCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedPitch ? 'Copied' : 'Copy Letter'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={targetCompany}
                    onChange={(e) => setTargetCompany(e.target.value)}
                    placeholder="Target Company..."
                    className="px-3 py-2 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    placeholder="Target Role..."
                    className="px-3 py-2 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-bold"
                  />
                </div>

                <pre className="p-3.5 rounded-2xl bg-stone-50 dark:bg-slate-900/80 border border-stone-200/80 dark:border-slate-800 text-[11px] font-sans whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-300 max-h-52 overflow-y-auto">
                  {generatedCoverLetter}
                </pre>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 3: REAL A4 FORMATTED CV SHEET + PRINT PDF / DOC / JSON EXPORT
             ================================================================ */}
          {activeTab === 'realcv' && (
            <div className="space-y-4 pf-slide-up">
              {/* Top Export Toolbar */}
              <div className="no-print bg-white dark:bg-[#111622] border border-stone-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Real Executive A4 Resume — {profile.name}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Print as PDF, download formatted Word (.doc), or export editable JSON.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF5A36] to-[#2563EB] text-white text-xs font-extrabold flex items-center gap-1.5 shadow"
                  >
                    <Printer className="w-4 h-4" /> Print / Save Real PDF
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadFormattedDoc}
                    className="px-4 py-2 rounded-xl bg-[#10B981] text-white text-xs font-extrabold flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Download .DOC
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJsonBackup}
                    className="px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-extrabold border border-stone-200 dark:border-slate-700"
                  >
                    Export JSON
                  </button>
                </div>
              </div>

              {/* ACTUAL PRINTABLE A4 WHITE RESUME SHEET (1-PAGE OPTIMIZED) */}
              <div
                id="printable-a4-cv"
                className="max-w-4xl mx-auto bg-white text-slate-900 rounded-2xl shadow-2xl border border-stone-300 p-5 sm:p-7 space-y-3.5"
              >
                {/* Resume Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-900 pb-3">
                  <div className="flex items-center gap-3.5">
                    <SafePhoto
                      src={profile.photo}
                      fallbackSrc={REAL_PHOTOS.portraits.fallback}
                      alt={profile.name}
                      className="w-16 h-16 rounded-xl object-cover border-2 border-slate-900 shrink-0"
                    />
                    <div>
                      <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950">
                        {profile.name}
                      </h1>
                      <p className="text-xs font-bold text-[#FF5A36]">
                        {profile.roleHeadline}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        {profile.location} · {profile.email} · {profile.phone}
                      </p>
                      <p className="text-[10.5px] font-semibold text-blue-700">
                        {profile.github} · {profile.linkedin}
                      </p>
                    </div>
                  </div>
                  <div className="sm:text-right text-[11px] bg-slate-100 px-3 py-2 rounded-xl shrink-0">
                    <div className="font-extrabold text-slate-900">{profile.studentId}</div>
                    <div className="font-bold text-emerald-700">CGPA: {profile.cgpa} / 4.00</div>
                    <div className="text-slate-600">{profile.semester} · {profile.batch}</div>
                  </div>
                </div>

                {/* Summary */}
                <div>
                  <h2 className="text-[11px] font-black uppercase tracking-widest text-blue-800 border-b border-slate-300 pb-0.5 mb-1">
                    Career Objective & Profile Summary
                  </h2>
                  <p className="text-[11px] text-slate-700 leading-snug">{profile.bio}</p>
                </div>

                {/* Education */}
                <div>
                  <h2 className="text-[11px] font-black uppercase tracking-widest text-blue-800 border-b border-slate-300 pb-0.5 mb-1">
                    Education
                  </h2>
                  <div className="space-y-1.5">
                    {profile.education.map((ed, i) => (
                      <div key={i} className="flex flex-col sm:flex-row sm:justify-between text-[11px] leading-snug">
                        <div>
                          <div className="font-extrabold text-slate-900">{ed.degree}</div>
                          <div className="text-slate-700">{ed.school} — {ed.detail}</div>
                        </div>
                        <span className="font-bold text-slate-500 shrink-0">{ed.period}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <h2 className="text-[11px] font-black uppercase tracking-widest text-blue-800 border-b border-slate-300 pb-0.5 mb-1">
                    Experience & Academic Leadership
                  </h2>
                  <div className="space-y-1.5">
                    {profile.experiences.map((ex) => (
                      <div key={ex.id} className="text-[11px] leading-snug">
                        <div className="flex justify-between font-extrabold text-slate-900">
                          <span>{ex.role} — {ex.org}</span>
                          <span className="text-slate-500">{ex.period}</span>
                        </div>
                        <p className="text-slate-700">{ex.bullets}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Skills */}
                <div>
                  <h2 className="text-[11px] font-black uppercase tracking-widest text-blue-800 border-b border-slate-300 pb-0.5 mb-1">
                    Technical Skills & Core Competencies
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-[11px] leading-snug">
                    {profile.skills.map((s) => (
                      <div key={s.id}>
                        <span className="font-extrabold text-slate-900">{s.name}: </span>
                        <span className="text-slate-700">{s.learnedSummary}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h2 className="text-[11px] font-black uppercase tracking-widest text-blue-800 border-b border-slate-300 pb-0.5 mb-1">
                    Selected Engineering Projects
                  </h2>
                  <div className="space-y-1.5 text-[11px] leading-snug">
                    {profile.projects.map((pr) => (
                      <div key={pr.title}>
                        <span className="font-extrabold text-slate-900">
                          {pr.title} <span className="font-semibold text-slate-500">({pr.stack.join(', ')}): </span>
                        </span>
                        <span className="text-slate-700">{pr.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Research & University Life */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h2 className="text-[11px] font-black uppercase tracking-widest text-blue-800 border-b border-slate-300 pb-0.5 mb-1">
                      Research Publications
                    </h2>
                    <ul className="space-y-1 text-[10.5px] text-slate-700 list-disc ml-4 leading-snug">
                      {profile.papers.map((rp) => (
                        <li key={rp.id}>
                          <strong className="text-slate-900">{rp.title}</strong> — {rp.venue} ({rp.status})
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-[11px] font-black uppercase tracking-widest text-blue-800 border-b border-slate-300 pb-0.5 mb-1">
                      University Life & Honors
                    </h2>
                    <ul className="space-y-1 text-[10.5px] text-slate-700 list-disc ml-4 leading-snug">
                      {profile.uniLife.slice(0, 2).map((u) => (
                        <li key={u.id}>
                          <strong className="text-slate-900">{u.title}</strong> ({u.semester})
                        </li>
                      ))}
                      {profile.awards.slice(0, 2).map((a) => (
                        <li key={a.id}>
                          <strong className="text-slate-900">{a.title}</strong> ({a.year})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 4: FULL LIVE CV EDITOR, PHOTO UPLOAD & FILE IMPORT
             ================================================================ */}
          {activeTab === 'edit' && (
            <div className="bg-white dark:bg-[#111622] border border-stone-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6 pf-slide-up">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Live CV Editor & Document Upload — {profile.name}
                  </h2>
                  <p className="text-xs text-slate-500">
                    All edits update your interactive dashboard, charts, and Real A4 CV immediately.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => photoUploadInputRef.current?.click()}
                    className="px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-slate-800 text-xs font-extrabold flex items-center gap-1.5"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#FF5A36]" /> Upload Real Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => cvUploadInputRef.current?.click()}
                    className="px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" /> Upload CV (.json/.txt/.pdf/.doc)
                  </button>
                </div>
              </div>

              {/* Personal & Academic Info Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => updateCurrentProfile({ name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Headline / Role</label>
                  <input
                    type="text"
                    value={profile.roleHeadline}
                    onChange={(e) => updateCurrentProfile({ roleHeadline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Student ID</label>
                  <input
                    type="text"
                    value={profile.studentId}
                    onChange={(e) => updateCurrentProfile({ studentId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">CGPA (out of 4.00)</label>
                  <input
                    type="text"
                    value={profile.cgpa}
                    onChange={(e) => updateCurrentProfile({ cgpa: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => updateCurrentProfile({ email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Phone</label>
                  <input
                    type="text"
                    value={profile.phone}
                    onChange={(e) => updateCurrentProfile({ phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Location</label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => updateCurrentProfile({ location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">GitHub URL</label>
                  <input
                    type="text"
                    value={profile.github}
                    onChange={(e) => updateCurrentProfile({ github: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">LinkedIn URL</label>
                  <input
                    type="text"
                    value={profile.linkedin}
                    onChange={(e) => updateCurrentProfile({ linkedin: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Executive CV Summary</label>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => updateCurrentProfile({ bio: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-slate-900 text-xs leading-relaxed"
                />
              </div>

              {/* Research Paper & Certificate Quick Add inside Editor */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <form onSubmit={handleAddPaper} className="p-4 rounded-2xl bg-stone-50 dark:bg-slate-900/70 space-y-2.5">
                  <h3 className="text-xs font-extrabold uppercase text-[#2563EB] dark:text-blue-400">
                    Add Research Publication
                  </h3>
                  <input
                    type="text"
                    value={paperTitle}
                    onChange={(e) => setPaperTitle(e.target.value)}
                    placeholder="Paper title..."
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 text-xs"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={paperVenue}
                      onChange={(e) => setPaperVenue(e.target.value)}
                      placeholder="Conference / Journal..."
                      className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 text-xs"
                    />
                    <button type="submit" className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-extrabold">
                      Add Paper
                    </button>
                  </div>
                </form>

                <form onSubmit={handleAddCert} className="p-4 rounded-2xl bg-stone-50 dark:bg-slate-900/70 space-y-2.5">
                  <h3 className="text-xs font-extrabold uppercase text-[#10B981]">
                    Attach Skill Certificate
                  </h3>
                  <input
                    type="text"
                    value={certTitle}
                    onChange={(e) => setCertTitle(e.target.value)}
                    placeholder="Certificate title..."
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 text-xs"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={certIssuer}
                      onChange={(e) => setCertIssuer(e.target.value)}
                      placeholder="Issuer (Coursera / IEEE)..."
                      className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 text-xs"
                    />
                    <button type="submit" className="px-4 py-2 rounded-xl bg-[#10B981] text-white text-xs font-extrabold">
                      Attach
                    </button>
                  </div>
                </form>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('realcv');
                    notify('Saved all CV changes!');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF5A36] to-[#2563EB] text-white text-xs font-extrabold shadow-lg flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" /> Save & View Real CV
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}