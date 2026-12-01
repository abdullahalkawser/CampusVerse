import React, { useState, useEffect, useMemo, useRef } from 'react';

/**
 * ============================================================================
 * BUBT ExamVerse AI — Single-File Frontend Academic & Examination Platform
 * ============================================================================
 * - 100% Frontend-Only (No Backend, No API Routes, No Database, No Auth/Login)
 * - Direct Dashboard Access on Load
 * - Full Browser LocalStorage Persistence + Export/Import/Reset
 * - 17 Integrated Academic, Examination, Analytics & Admin Modules
 * - Clearly Labelled Offline Rule-Based AI Engines (Ready for Future AI APIs)
 * ============================================================================
 */

const STORAGE_KEY = 'bubt_examverse_ai_data_v1';

// ----------------------------------------------------------------------------
// 1. INLINE SVG ICON SYSTEM (Zero External Dependencies)
// ----------------------------------------------------------------------------
const Icon = ({ name, className = 'w-5 h-5' }) => {
  const paths = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </>
    ),
    user: (
      <>
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
    exam: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </>
    ),
    sparkles: (
      <>
        <path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z" />
      </>
    ),
    printer: (
      <>
        <polyline points="6 9 6 2 18 2 18 9" />
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <rect x="6" y="14" width="12" height="8" />
      </>
    ),
    book: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </>
    ),
    play: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polygon points="10 8 16 12 10 16 10 8" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </>
    ),
    bot: (
      <>
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v4" />
        <line x1="8" y1="16" x2="8" y2="16" />
        <line x1="16" y1="16" x2="16" y2="16" />
      </>
    ),
    history: (
      <>
        <path d="M3 3v5h5" />
        <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" />
        <path d="M12 7v5l4 2" />
      </>
    ),
    chart: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
    brain: (
      <>
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
        <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
      </>
    ),
    trophy: (
      <>
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </>
    ),
    moon: (
      <>
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </>
    ),
    menu: (
      <>
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </>
    ),
    close: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    check: (
      <>
        <polyline points="20 6 9 17 4 12" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
    flag: (
      <>
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </>
    ),
    bookmark: (
      <>
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </>
    ),
    plus: (
      <>
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </>
    ),
    trash: (
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
    download: (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </>
    ),
    upload: (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    ),
    alert: (
      <>
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </>
    ),
    send: (
      <>
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </>
    ),
    edit: (
      <>
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </>
    ),
    flame: (
      <>
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name] || paths.dashboard}
    </svg>
  );
};

// ----------------------------------------------------------------------------
// 2. CONSTANTS, BUBT GRADING SCALE & PRE-SEEDED ACADEMIC DATA
// ----------------------------------------------------------------------------
const DEPARTMENTS = ['CSE', 'EEE', 'BBA', 'English', 'Law', 'Economics', 'Civil', 'Textile'];
const EXAM_TYPES = ['Midterm', 'Final', 'Class Test', 'Quiz'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'profile', label: 'Student Profile', icon: 'user' },
  { id: 'exam-center', label: 'Exam Center', icon: 'exam' },
  { id: 'ai-question-gen', label: 'AI Question Generator', icon: 'sparkles' },
  { id: 'paper-gen', label: 'Question Paper Generator', icon: 'printer' },
  { id: 'pdf-library', label: 'PDF Library', icon: 'book' },
  { id: 'question-bank', label: 'Question Bank', icon: 'database' },
  { id: 'live-exam', label: 'Live Examination', icon: 'play' },
  { id: 'practice', label: 'Practice Center', icon: 'target' },
  { id: 'ai-assistant', label: 'AI Study Assistant', icon: 'bot' },
  { id: 'exam-history', label: 'Exam History', icon: 'history' },
  { id: 'analytics', label: 'Performance Analytics', icon: 'chart' },
  { id: 'ai-analyst', label: 'AI Performance Analyst', icon: 'brain' },
  { id: 'leaderboard', label: 'Leaderboard', icon: 'trophy' },
  { id: 'notifications', label: 'Notifications', icon: 'bell' },
  { id: 'admin', label: 'Admin Dashboard Interface', icon: 'shield' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

function calculateBUBTGrade(percentage) {
  if (percentage >= 80) return { grade: 'A+', gpa: 4.0, remark: 'Outstanding' };
  if (percentage >= 75) return { grade: 'A', gpa: 3.75, remark: 'Excellent' };
  if (percentage >= 70) return { grade: 'A-', gpa: 3.5, remark: 'Very Good' };
  if (percentage >= 65) return { grade: 'B+', gpa: 3.25, remark: 'Good' };
  if (percentage >= 60) return { grade: 'B', gpa: 3.0, remark: 'Above Average' };
  if (percentage >= 55) return { grade: 'B-', gpa: 2.75, remark: 'Average' };
  if (percentage >= 50) return { grade: 'C+', gpa: 2.5, remark: 'Below Average' };
  if (percentage >= 45) return { grade: 'C', gpa: 2.25, remark: 'Satisfactory' };
  if (percentage >= 40) return { grade: 'D', gpa: 2.0, remark: 'Pass' };
  return { grade: 'F', gpa: 0.0, remark: 'Fail' };
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const INITIAL_QUESTIONS = [
  {
    id: 'q1',
    department: 'CSE',
    course: 'CSE 201 - Data Structures',
    topic: 'Trees & Graphs',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the worst-case time complexity of searching for an element in a balanced Binary Search Tree (AVL Tree) with n nodes?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctIndex: 1,
    explanation: 'An AVL tree maintains a height of O(log n) through rotations, guaranteeing O(log n) worst-case search complexity.',
  },
  {
    id: 'q2',
    department: 'CSE',
    course: 'CSE 201 - Data Structures',
    topic: 'Stacks & Queues',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Which data structure follows the Last-In, First-Out (LIFO) principle?',
    options: ['Queue', 'Stack', 'Linked List', 'Priority Queue'],
    correctIndex: 1,
    explanation: 'A Stack operates on LIFO: the most recently pushed element is the first one to be popped.',
  },
  {
    id: 'q3',
    department: 'CSE',
    course: 'CSE 305 - Database Management Systems',
    topic: 'Normalization',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'A relation is in Third Normal Form (3NF) if it is in 2NF and has no:',
    options: ['Partial dependencies', 'Transitive dependencies', 'Repeating groups', 'Composite keys'],
    correctIndex: 1,
    explanation: '3NF eliminates transitive dependencies of non-prime attributes on candidate keys.',
  },
  {
    id: 'q4',
    department: 'CSE',
    course: 'CSE 311 - Operating Systems',
    topic: 'CPU Scheduling',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'Which CPU scheduling algorithm can suffer from the Convoy Effect?',
    options: ['Round Robin', 'First-Come, First-Served (FCFS)', 'Shortest Remaining Time First', 'Multilevel Feedback Queue'],
    correctIndex: 1,
    explanation: 'In FCFS, short processes get stuck waiting behind a long CPU-bound process, causing the Convoy Effect.',
  },
  {
    id: 'q5',
    department: 'CSE',
    course: 'CSE 315 - Computer Networks',
    topic: 'OSI Model',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Which layer of the OSI model is responsible for logical addressing (IP) and routing?',
    options: ['Data Link Layer', 'Network Layer', 'Transport Layer', 'Session Layer'],
    correctIndex: 1,
    explanation: 'Layer 3 (Network Layer) handles IP addressing and packet routing across networks.',
  },
  {
    id: 'q6',
    department: 'EEE',
    course: 'EEE 101 - Electrical Circuits I',
    topic: 'Circuit Laws',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Kirchhoff’s Current Law (KCL) is based on the conservation of:',
    options: ['Energy', 'Charge', 'Momentum', 'Magnetic Flux'],
    correctIndex: 1,
    explanation: 'KCL states that the algebraic sum of currents entering a node equals zero, reflecting conservation of electric charge.',
  },
  {
    id: 'q7',
    department: 'EEE',
    course: 'EEE 203 - Electronics I',
    topic: 'Semiconductors',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'In a Silicon PN-junction diode at room temperature, the approximate forward barrier potential is:',
    options: ['0.3 V', '0.7 V', '1.2 V', '5.0 V'],
    correctIndex: 1,
    explanation: 'Silicon diodes have a typical forward voltage drop (knee voltage) of approximately 0.7 V.',
  },
  {
    id: 'q8',
    department: 'EEE',
    course: 'EEE 301 - Digital Logic Design',
    topic: 'Boolean Algebra',
    difficulty: 'Hard',
    type: 'MCQ',
    question: 'According to De Morgan’s Theorem, the complement of (A · B) is equivalent to:',
    options: ["A' · B'", "A' + B'", 'A + B', "(A + B)'"],
    correctIndex: 1,
    explanation: "De Morgan's First Law states that (A · B)' = A' + B'.",
  },
  {
    id: 'q9',
    department: 'BBA',
    course: 'BBA 101 - Principles of Management',
    topic: 'Management Functions',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Which of the following is NOT one of Henri Fayol’s classic functions of management?',
    options: ['Planning', 'Organizing', 'Controlling', 'Auditing'],
    correctIndex: 3,
    explanation: 'The core management functions are Planning, Organizing, Leading/Commanding, Coordinating, and Controlling.',
  },
  {
    id: 'q10',
    department: 'BBA',
    course: 'BBA 205 - Financial Accounting',
    topic: 'Accounting Equation',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'What is the fundamental accounting equation?',
    options: [
      'Assets = Liabilities - Equity',
      'Assets = Liabilities + Owner’s Equity',
      'Equity = Assets + Liabilities',
      'Revenue = Assets - Expenses',
    ],
    correctIndex: 1,
    explanation: 'The balance sheet is governed by Assets = Liabilities + Owner’s Equity.',
  },
  {
    id: 'q11',
    department: 'English',
    course: 'ENG 101 - English Fundamentals',
    topic: 'Grammar & Syntax',
    difficulty: 'Easy',
    type: 'MCQ',
    question: 'Identify the figure of speech in the sentence: "The classroom was a zoo."',
    options: ['Simile', 'Metaphor', 'Personification', 'Hyperbole'],
    correctIndex: 1,
    explanation: 'A metaphor makes a direct comparison between two unrelated things without using "like" or "as".',
  },
  {
    id: 'q12',
    department: 'Economics',
    course: 'ECO 101 - Microeconomics',
    topic: 'Demand & Supply',
    difficulty: 'Medium',
    type: 'MCQ',
    question: 'When the price of a normal good increases, ceteris paribus, the quantity demanded:',
    options: ['Increases', 'Decreases', 'Remains constant', 'Becomes infinite'],
    correctIndex: 1,
    explanation: 'The Law of Demand states an inverse relationship between price and quantity demanded, all else being equal.',
  },
];

const INITIAL_EXAMS = [
  {
    id: 'exam-cse-mid',
    title: 'CSE Core Midterm Assessment',
    department: 'CSE',
    course: 'CSE 201 / 305 / 311',
    type: 'Midterm',
    durationMinutes: 15,
    totalMarks: 50,
    difficulty: 'Medium',
    questionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
    description: 'Comprehensive BUBT CSE Midterm covering Data Structures, DBMS, OS, and Networks.',
  },
  {
    id: 'exam-eee-quiz',
    title: 'EEE Circuits & Digital Logic Quiz',
    department: 'EEE',
    course: 'EEE 101 / 203 / 301',
    type: 'Quiz',
    durationMinutes: 10,
    totalMarks: 30,
    difficulty: 'Medium',
    questionIds: ['q6', 'q7', 'q8'],
    description: 'Fast-paced BUBT EEE Class Quiz on KCL, PN-junction diodes, and Boolean Algebra.',
  },
  {
    id: 'exam-bba-ct',
    title: 'BBA Management & Accounting Class Test',
    department: 'BBA',
    course: 'BBA 101 / 205',
    type: 'Class Test',
    durationMinutes: 10,
    totalMarks: 20,
    difficulty: 'Easy',
    questionIds: ['q9', 'q10'],
    description: 'Essential BUBT Business Administration assessment on Management & Accounting.',
  },
  {
    id: 'exam-bubt-final',
    title: 'BUBT Interdisciplinary Final Mock',
    department: 'CSE',
    course: 'General & Core',
    type: 'Final',
    durationMinutes: 20,
    totalMarks: 80,
    difficulty: 'Hard',
    questionIds: ['q1', 'q3', 'q4', 'q6', 'q8', 'q10', 'q11', 'q12'],
    description: 'Full-spectrum BUBT Final Examination simulation across multiple disciplines.',
  },
];

const INITIAL_PDF_LIBRARY = [
  {
    id: 'pdf-1',
    title: 'BUBT CSE 201 — Data Structures Complete Syllabus & Formula Sheet',
    department: 'CSE',
    semester: '3rd Semester',
    category: 'Syllabus & Notes',
    pages: 14,
    updatedAt: 'Spring 2026',
    summary: 'Covers Big-O Notation, Linked Lists, Stacks, Queues, BST, AVL Trees, Heaps, BFS/DFS, and Dijkstra’s Algorithm.',
    content: [
      '1. Asymptotic Analysis: Big-O (Upper Bound), Omega (Lower Bound), Theta (Tight Bound).',
      '2. Linear Structures: Arrays O(1) access, Linked Lists O(1) head insert, Stacks (LIFO), Queues (FIFO).',
      '3. Trees: Binary Search Tree average O(log n), AVL rotations (LL, RR, LR, RL) guarantee O(log n).',
      '4. Graphs: Adjacency Matrix O(V^2) space, Adjacency List O(V+E) space. BFS uses Queue, DFS uses Stack.',
    ],
  },
  {
    id: 'pdf-2',
    title: 'BUBT EEE 101 — Circuit Analysis & Theorems Quick Reference',
    department: 'EEE',
    semester: '1st Semester',
    category: 'Formula Sheet',
    pages: 8,
    updatedAt: 'Spring 2026',
    summary: 'Ohm’s Law, KCL, KVL, Nodal & Mesh Analysis, Thevenin & Norton Equivalents, Maximum Power Transfer.',
    content: [
      '1. Ohm’s Law: V = I × R | Power: P = V × I = I²R = V²/R.',
      '2. KCL: Sum of currents entering a node = Sum of currents leaving.',
      '3. KVL: Algebraic sum of voltages around any closed loop = 0.',
      '4. Thevenin’s Theorem: Any linear two-terminal circuit can be replaced by Vth in series with Rth.',
    ],
  },
  {
    id: 'pdf-3',
    title: 'BUBT BBA 205 — Financial Accounting Past Midterm Template',
    department: 'BBA',
    semester: '2nd Semester',
    category: 'Past Question',
    pages: 6,
    updatedAt: 'Fall 2025',
    summary: 'Structured Midterm examination paper with Journal Entries, Trial Balance, and Income Statement problems.',
    content: [
      'Part A (10 Marks): Define Accounting Equation and explain Accrual vs Cash basis accounting.',
      'Part B (15 Marks): Prepare Journal Entries and Ledger Accounts for Dhaka Traders Ltd.',
      'Part C (15 Marks): Construct an Adjusted Trial Balance and Classified Balance Sheet.',
    ],
  },
  {
    id: 'pdf-4',
    title: 'BUBT CSE 305 — DBMS Normalization & SQL Cheat Sheet',
    department: 'CSE',
    semester: '5th Semester',
    category: 'Study Guide',
    pages: 12,
    updatedAt: 'Spring 2026',
    summary: '1NF, 2NF, 3NF, BCNF rules, ACID properties, ER Diagrams, and essential SQL JOIN queries.',
    content: [
      '1. 1NF: Atomic values, no repeating groups.',
      '2. 2NF: In 1NF + No partial dependency on a composite primary key.',
      '3. 3NF: In 2NF + No transitive dependency of non-prime attributes.',
      '4. ACID: Atomicity, Consistency, Isolation, Durability for reliable DB transactions.',
    ],
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Welcome to BUBT ExamVerse AI!',
    message: 'Direct Dashboard access is active. All your progress is saved locally in this browser.',
    type: 'info',
    read: false,
    date: new Date().toISOString(),
  },
  {
    id: 'notif-2',
    title: 'Spring Semester Mock Exams Ready',
    message: 'New Midterm, Final, Class Test, and Quiz templates are available in the Exam Center.',
    type: 'success',
    read: false,
    date: new Date().toISOString(),
  },
];

const SAMPLE_LEADERBOARD_PEERS = [
  { id: 'peer-1', name: 'Tanvir Ahmed', dept: 'CSE', intake: '50', xp: 1450, avgScore: 91, streak: 9, badges: 4 },
  { id: 'peer-2', name: 'Nusrat Jahan', dept: 'EEE', intake: '49', xp: 1280, avgScore: 88, streak: 7, badges: 3 },
  { id: 'peer-3', name: 'Mahmudul Hasan', dept: 'BBA', intake: '51', xp: 980, avgScore: 82, streak: 5, badges: 3 },
  { id: 'peer-4', name: 'Farhana Rahman', dept: 'CSE', intake: '52', xp: 760, avgScore: 79, streak: 4, badges: 2 },
  { id: 'peer-5', name: 'Sajidul Islam', dept: 'English', intake: '50', xp: 520, avgScore: 74, streak: 2, badges: 1 },
];

const DEFAULT_STATE = {
  profile: {
    name: '',
    studentId: '',
    email: '',
    department: 'CSE',
    intake: '',
    section: '',
    semester: 'Spring 2026',
    avatar: '',
    avatarColor: '#0284c7',
  },
  exams: INITIAL_EXAMS,
  questionBank: INITIAL_QUESTIONS,
  bookmarks: ['q1', 'q3'],
  savedQuestions: ['q1'],
  examHistory: [],
  practiceHistory: [],
  pdfLibrary: INITIAL_PDF_LIBRARY,
  notifications: INITIAL_NOTIFICATIONS,
  studyActivities: [
    {
      id: 'act-1',
      action: 'Opened BUBT ExamVerse AI Dashboard',
      category: 'System',
      timestamp: new Date().toISOString(),
    },
  ],
  preferences: {
    theme: 'dark',
    showTimerWarning: true,
    compactSidebar: false,
  },
  examRecovery: null,
  gamification: {
    xp: 120,
    streak: 1,
    unlockedBadges: ['first-step'],
  },
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      preferences: { ...DEFAULT_STATE.preferences, ...(parsed.preferences || {}) },
      gamification: { ...DEFAULT_STATE.gamification, ...(parsed.gamification || {}) },
    };
  } catch (err) {
    console.error('Failed to load localStorage state:', err);
    return DEFAULT_STATE;
  }
}

// ----------------------------------------------------------------------------
// 3. MAIN APPLICATION COMPONENT
// ----------------------------------------------------------------------------
export default function Exam() {
  const [data, setData] = useState(loadState);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);

  // Persist to localStorage on every state update
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error('Failed to save to localStorage:', err);
    }
  }, [data]);

  const isDark = data.preferences.theme === 'dark';

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3500);
  };

  const logActivity = (action, category = 'Study') => {
    setData((prev) => ({
      ...prev,
      studyActivities: [
        { id: `act-${Date.now()}`, action, category, timestamp: new Date().toISOString() },
        ...prev.studyActivities.slice(0, 29),
      ],
    }));
  };

  const pushNotification = (title, message, type = 'info') => {
    setData((prev) => ({
      ...prev,
      notifications: [
        { id: `notif-${Date.now()}`, title, message, type, read: false, date: new Date().toISOString() },
        ...prev.notifications,
      ],
    }));
  };

  const awardXP = (amount, reason) => {
    setData((prev) => {
      const nextXp = (prev.gamification.xp || 0) + amount;
      const badges = new Set(prev.gamification.unlockedBadges || []);
      if (nextXp >= 300) badges.add('rising-scholar');
      if (nextXp >= 800) badges.add('bubt-ace');
      if (prev.examHistory.length >= 1) badges.add('exam-finisher');
      return {
        ...prev,
        gamification: {
          ...prev.gamification,
          xp: nextXp,
          unlockedBadges: Array.from(badges),
        },
      };
    });
    if (reason) logActivity(`Earned +${amount} XP: ${reason}`, 'Gamification');
  };

  const startExam = (exam) => {
    const recovery = {
      examId: exam.id,
      examTitle: exam.title,
      department: exam.department,
      course: exam.course,
      type: exam.type,
      questionIds: exam.questionIds,
      answers: {},
      flagged: [],
      currentIndex: 0,
      remainingSeconds: exam.durationMinutes * 60,
      totalSeconds: exam.durationMinutes * 60,
      startedAt: new Date().toISOString(),
    };
    setData((prev) => ({ ...prev, examRecovery: recovery }));
    logActivity(`Started Live Exam: ${exam.title}`, 'Examination');
    setActiveTab('live-exam');
    setMobileMenuOpen(false);
    showToast(`Live Exam "${exam.title}" started! Auto-save enabled.`, 'info');
  };

  const unreadCount = useMemo(
    () => data.notifications.filter((n) => !n.read).length,
    [data.notifications]
  );

  const displayName = data.profile.name?.trim() || 'Guest BUBT Student';
  const studentLevel = Math.floor((data.gamification.xp || 0) / 250) + 1;

  // Theme utility classes
  const bgMain = isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  const bgSidebar = isDark
    ? 'bg-[#0B162C] border-slate-800/80 text-slate-200'
    : 'bg-white border-slate-200 text-slate-800';
  const bgHeader = isDark
    ? 'bg-[#0B162C]/90 border-slate-800/80'
    : 'bg-white/90 border-slate-200';
  const cardClass = isDark
    ? 'bg-slate-900/90 border border-slate-800 shadow-lg shadow-black/20'
    : 'bg-white border border-slate-200/90 shadow-sm';
  const inputClass = isDark
    ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-amber-500'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600';
  const subText = isDark ? 'text-slate-400' : 'text-slate-500';

  const sharedProps = {
    data,
    setData,
    isDark,
    cardClass,
    inputClass,
    subText,
    showToast,
    setConfirmModal,
    logActivity,
    pushNotification,
    awardXP,
    startExam,
    setActiveTab,
    displayName,
    studentLevel,
  };

  return (
    <div className={`min-h-screen flex flex-col md:flex-row transition-colors duration-300 ${bgMain}`}>
      {/* Print-only styles for Question Paper Generator */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; box-shadow: none !important; border: none !important; }
          body { background: white !important; color: black !important; }
        }
      `}</style>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden no-print"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR NAVIGATION (17 Sections) */}
      <aside
        className={`no-print fixed md:sticky top-0 left-0 z-50 h-screen w-72 border-r flex flex-col transition-transform duration-300 ${bgSidebar} ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Logo */}
        <div className="p-4 border-b border-slate-800/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-amber-500 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-blue-500/20">
              BE
            </div>
            <div>
              <h1 className="font-extrabold text-base tracking-tight leading-tight">
                BUBT <span className="text-amber-500">ExamVerse</span> AI
              </h1>
              <p className={`text-[11px] font-medium ${subText}`}>Academic & Exam Suite</p>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden p-1.5 rounded-lg hover:bg-slate-800/40"
            aria-label="Close Menu"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {/* 17 Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item, idx) => {
            const active = activeTab === item.id;
            const hasLiveExam = item.id === 'live-exam' && Boolean(data.examRecovery);
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/25'
                    : isDark
                    ? 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon name={item.icon} className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {idx + 1}. {item.label}
                  </span>
                </div>
                {item.id === 'notifications' && unreadCount > 0 && (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500 text-slate-950">
                    {unreadCount}
                  </span>
                )}
                {hasLiveExam && (
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" title="Active Exam in Progress" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer: Local Storage Badge */}
        <div className="p-3 border-t border-slate-800/40">
          <div className={`p-2.5 rounded-xl text-xs ${isDark ? 'bg-slate-900/80 text-slate-400' : 'bg-slate-100 text-slate-600'}`}>
            <div className="flex items-center gap-2 font-semibold text-amber-500 mb-0.5">
              <Icon name="database" className="w-3.5 h-3.5" />
              <span>Local Browser Storage</span>
            </div>
            <p className="text-[11px] leading-snug">
              No login required. Data persists locally on this browser only.
            </p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER */}
        <header className={`no-print sticky top-0 z-30 backdrop-blur-md border-b px-4 sm:px-6 py-3 flex items-center justify-between gap-3 ${bgHeader}`}>
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`md:hidden p-2 rounded-xl border ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}
              aria-label="Open Menu"
            >
              <Icon name="menu" className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h2 className="font-bold text-base sm:text-lg truncate">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Dashboard'}
              </h2>
              <p className={`text-xs truncate hidden sm:block ${subText}`}>
                Bangladesh University of Business and Technology (BUBT) • Direct Access Mode
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* XP Pill */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-500 text-xs font-bold">
              <Icon name="flame" className="w-3.5 h-3.5" />
              <span>Lvl {studentLevel} • {data.gamification.xp} XP</span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() =>
                setData((prev) => ({
                  ...prev,
                  preferences: { ...prev.preferences, theme: isDark ? 'light' : 'dark' },
                }))
              }
              className={`p-2 rounded-xl border transition-colors ${
                isDark ? 'border-slate-700 hover:bg-slate-800 text-amber-400' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
              }`}
              title="Toggle Dark/Light Mode"
            >
              <Icon name={isDark ? 'sun' : 'moon'} className="w-4 h-4" />
            </button>

            {/* Notifications Button */}
            <button
              onClick={() => setActiveTab('notifications')}
              className={`relative p-2 rounded-xl border transition-colors ${
                isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
              }`}
              title="Notifications"
            >
              <Icon name="bell" className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Student Profile Pill */}
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border transition-colors ${
                isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
              }`}
            >
              {data.profile.avatar ? (
                <img src={data.profile.avatar} alt="Profile" className="w-7 h-7 rounded-full object-cover" />
              ) : (
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: data.profile.avatarColor || '#0284c7' }}
                >
                  {displayName.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="text-xs font-semibold hidden sm:inline max-w-[120px] truncate">{displayName}</span>
            </button>
          </div>
        </header>

        {/* ACTIVE MODULE VIEWPORT */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && <DashboardView {...sharedProps} />}
          {activeTab === 'profile' && <StudentProfileView {...sharedProps} />}
          {activeTab === 'exam-center' && <ExamCenterView {...sharedProps} />}
          {activeTab === 'ai-question-gen' && <AIQuestionGeneratorView {...sharedProps} />}
          {activeTab === 'paper-gen' && <QuestionPaperGeneratorView {...sharedProps} />}
          {activeTab === 'pdf-library' && <PDFLibraryView {...sharedProps} />}
          {activeTab === 'question-bank' && <QuestionBankView {...sharedProps} />}
          {activeTab === 'live-exam' && <LiveExaminationView {...sharedProps} />}
          {activeTab === 'practice' && <PracticeCenterView {...sharedProps} />}
          {activeTab === 'ai-assistant' && <AIStudyAssistantView {...sharedProps} />}
          {activeTab === 'exam-history' && <ExamHistoryView {...sharedProps} />}
          {activeTab === 'analytics' && <PerformanceAnalyticsView {...sharedProps} />}
          {activeTab === 'ai-analyst' && <AIPerformanceAnalystView {...sharedProps} />}
          {activeTab === 'leaderboard' && <LeaderboardView {...sharedProps} />}
          {activeTab === 'notifications' && <NotificationsView {...sharedProps} />}
          {activeTab === 'admin' && <AdminDashboardView {...sharedProps} />}
          {activeTab === 'settings' && <SettingsView {...sharedProps} />}
        </main>
      </div>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="no-print fixed bottom-5 right-5 z-50 animate-bounce">
          <div
            className={`px-4 py-3 rounded-xl shadow-xl border text-sm font-semibold flex items-center gap-2 ${
              toast.type === 'error'
                ? 'bg-rose-600 text-white border-rose-400'
                : toast.type === 'info'
                ? 'bg-blue-600 text-white border-blue-400'
                : 'bg-emerald-600 text-white border-emerald-400'
            }`}
          >
            <Icon name={toast.type === 'error' ? 'alert' : 'check'} className="w-4 h-4" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL (No window.confirm / alert) */}
      {confirmModal && (
        <div className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-md w-full rounded-2xl p-6 ${cardClass}`}>
            <div className="flex items-center gap-3 text-amber-500 mb-3">
              <Icon name="alert" className="w-6 h-6" />
              <h3 className="font-bold text-lg">{confirmModal.title}</h3>
            </div>
            <p className={`text-sm mb-6 ${subText}`}>{confirmModal.message}</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmModal(null)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border ${
                  isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  confirmModal.onConfirm();
                  setConfirmModal(null);
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white"
              >
                {confirmModal.confirmText || 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. MODULE 1: DASHBOARD VIEW
// ============================================================================
function DashboardView({ data, isDark, cardClass, subText, displayName, studentLevel, startExam, setActiveTab }) {
  const avgScore = useMemo(() => {
    if (!data.examHistory.length) return 0;
    const sum = data.examHistory.reduce((acc, e) => acc + e.percentage, 0);
    return Math.round(sum / data.examHistory.length);
  }, [data.examHistory]);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B1F3A] via-blue-900 to-indigo-900 text-white p-6 sm:p-8 shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold mb-3">
              <Icon name="sparkles" className="w-3.5 h-3.5" />
              BUBT ExamVerse AI • Direct Access Dashboard
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, <span className="text-amber-400">{displayName}</span>!
            </h1>
            <p className="text-blue-100/80 text-sm sm:text-base mt-2 max-w-2xl">
              {data.profile.department
                ? `Department of ${data.profile.department} ${data.profile.intake ? `• Intake ${data.profile.intake}` : ''} ${data.profile.section ? `• Sec ${data.profile.section}` : ''}`
                : 'Ready to ace your BUBT Midterm, Final, Class Test, and Quiz examinations?'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('exam-center')}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-amber-500/25"
            >
              Browse Exams
            </button>
            <button
              onClick={() => setActiveTab('practice')}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all"
            >
              Smart Practice
            </button>
          </div>
        </div>
      </div>

      {/* Exam Recovery Banner (if an unfinished exam exists in localStorage) */}
      {data.examRecovery && (
        <div className="rounded-2xl p-4 bg-emerald-500/15 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <Icon name="clock" className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-emerald-400 text-sm">Unfinished Exam Auto-Saved!</h3>
              <p className={`text-xs ${subText}`}>
                {data.examRecovery.examTitle} • Remaining Time: {formatTime(data.examRecovery.remainingSeconds)} •{' '}
                {Object.keys(data.examRecovery.answers || {}).length} answered
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('live-exam')}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shrink-0"
          >
            Resume Live Exam
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Exams Completed', value: data.examHistory.length, icon: 'exam', color: 'from-blue-500 to-indigo-600' },
          { label: 'Average Score', value: `${avgScore}%`, icon: 'chart', color: 'from-emerald-500 to-teal-600' },
          { label: 'Question Bank', value: data.questionBank.length, icon: 'database', color: 'from-amber-500 to-orange-600' },
          { label: `Level ${studentLevel} XP`, value: `${data.gamification.xp} XP`, icon: 'trophy', color: 'from-purple-500 to-pink-600' },
        ].map((kpi) => (
          <div key={kpi.label} className={`rounded-2xl p-5 flex items-center justify-between ${cardClass}`}>
            <div>
              <p className={`text-xs font-semibold uppercase tracking-wider ${subText}`}>{kpi.label}</p>
              <p className="text-2xl font-extrabold mt-1">{kpi.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${kpi.color} text-white flex items-center justify-center shadow-lg`}>
              <Icon name={kpi.icon} className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'AI Question Gen', tab: 'ai-question-gen', icon: 'sparkles', desc: 'Offline Sample Engine' },
          { label: 'Paper Generator', tab: 'paper-gen', icon: 'printer', desc: 'Printable BUBT Format' },
          { label: 'AI Study Helper', tab: 'ai-assistant', icon: 'bot', desc: 'Rule-Based Tutor' },
          { label: 'Student Profile', tab: 'profile', icon: 'user', desc: 'Optional Local ID' },
        ].map((q) => (
          <button
            key={q.tab}
            onClick={() => setActiveTab(q.tab)}
            className={`p-4 rounded-2xl text-left transition-all hover:-translate-y-0.5 ${cardClass}`}
          >
            <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center mb-3">
              <Icon name={q.icon} className="w-5 h-5" />
            </div>
            <p className="font-bold text-sm">{q.label}</p>
            <p className={`text-xs mt-0.5 ${subText}`}>{q.desc}</p>
          </button>
        ))}
      </div>

      {/* Featured Exams & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`lg:col-span-2 rounded-2xl p-5 ${cardClass}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-base">Featured BUBT Examinations</h3>
            <button onClick={() => setActiveTab('exam-center')} className="text-xs font-bold text-blue-500 hover:underline">
              View All
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.exams.slice(0, 4).map((exam) => (
              <div
                key={exam.id}
                className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-500/15 text-blue-500">
                      {exam.department} • {exam.type}
                    </span>
                    <span className={`text-xs ${subText}`}>{exam.durationMinutes} min</span>
                  </div>
                  <h4 className="font-bold text-sm">{exam.title}</h4>
                  <p className={`text-xs mt-1 line-clamp-2 ${subText}`}>{exam.description}</p>
                </div>
                <button
                  onClick={() => startExam(exam)}
                  className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
                >
                  Start Live Exam
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Study Activities */}
        <div className={`rounded-2xl p-5 ${cardClass}`}>
          <h3 className="font-bold text-base mb-4">Recent Study Activity</h3>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
   {data.studyActivities.slice(0, 8).map((act, index) => (
  <div
    key={`${act.id}-${index}`}
    className="flex items-start gap-3 text-xs"
  >
    <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />

    <div className="min-w-0">
      <p className="font-medium leading-snug">{act.action}</p>

      <p className={`text-[11px] ${subText}`}>
        {act.category} •{" "}
        {new Date(act.timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>
    </div>
  </div>
))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. MODULE 2: STUDENT PROFILE (NO LOGIN REQUIRED)
// ============================================================================
function StudentProfileView({ data, setData, cardClass, inputClass, subText, showToast, logActivity }) {
  const [form, setForm] = useState(data.profile);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setData((prev) => ({ ...prev, profile: form }));
    logActivity('Updated Student Academic Profile', 'Profile');
    showToast('Student profile saved locally in this browser!');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Profile Form */}
      <form onSubmit={handleSave} className={`lg:col-span-2 rounded-2xl p-6 space-y-4 ${cardClass}`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Student Academic Profile (Optional)</h3>
            <p className={`text-xs ${subText}`}>No login required. Saved only in your browser’s localStorage.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Student Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Md. Rakibul Islam"
              className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Student ID</label>
            <input
              type="text"
              value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              placeholder="e.g., 22234103125"
              className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">University Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="student@bubt.edu.bd"
              className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Department</label>
            <select
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Intake</label>
            <input
              type="text"
              value={form.intake}
              onChange={(e) => setForm({ ...form, intake: e.target.value })}
              placeholder="e.g., 51"
              className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Section</label>
            <input
              type="text"
              value={form.section}
              onChange={(e) => setForm({ ...form, section: e.target.value })}
              placeholder="e.g., 2"
              className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Current Semester</label>
            <input
              type="text"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              placeholder="e.g., Spring 2026"
              className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Profile Picture</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className={`w-full px-3 py-1.5 rounded-xl border text-xs ${inputClass}`}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold">Avatar Color:</span>
            {['#0284c7', '#7c3aed', '#059669', '#d97706', '#e11d48'].map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setForm({ ...form, avatarColor: c })}
                className={`w-6 h-6 rounded-full border-2 ${form.avatarColor === c ? 'border-white scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md"
          >
            Save Profile
          </button>
        </div>
      </form>

      {/* Live BUBT Academic ID Card Preview */}
      <div className="space-y-4">
        <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-blue-900 to-slate-900 text-white shadow-xl border border-blue-700/40">
          <div className="p-4 bg-amber-500 text-slate-950 font-black text-center text-xs tracking-widest uppercase">
            BUBT Digital Student ID Card
          </div>
          <div className="p-6 flex flex-col items-center text-center">
            {form.avatar ? (
              <img src={form.avatar} alt="Student" className="w-24 h-24 rounded-full object-cover border-4 border-amber-400 shadow-lg" />
            ) : (
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-black border-4 border-amber-400 shadow-lg"
                style={{ backgroundColor: form.avatarColor || '#0284c7' }}
              >
                {(form.name || 'G').charAt(0).toUpperCase()}
              </div>
            )}
            <h4 className="font-extrabold text-lg mt-4">{form.name || 'Guest BUBT Student'}</h4>
            <p className="text-amber-400 text-xs font-bold">{form.studentId || 'ID Not Set'}</p>
            <p className="text-blue-200 text-xs mt-1">{form.email || 'guest@bubt.edu.bd'}</p>

            <div className="w-full grid grid-cols-2 gap-2 mt-5 text-left text-xs bg-white/10 rounded-2xl p-3">
              <div>
                <span className="text-blue-300 text-[10px] uppercase">Department</span>
                <p className="font-bold">{form.department}</p>
              </div>
              <div>
                <span className="text-blue-300 text-[10px] uppercase">Semester</span>
                <p className="font-bold">{form.semester || 'N/A'}</p>
              </div>
              <div>
                <span className="text-blue-300 text-[10px] uppercase">Intake</span>
                <p className="font-bold">{form.intake || 'N/A'}</p>
              </div>
              <div>
                <span className="text-blue-300 text-[10px] uppercase">Section</span>
                <p className="font-bold">{form.section || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. MODULE 3: EXAM CENTER
// ============================================================================
function ExamCenterView({ data, setData, cardClass, inputClass, subText, startExam, showToast, logActivity }) {
  const [filterDept, setFilterDept] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [showCreate, setShowCreate] = useState(false);
  const [newExam, setNewExam] = useState({
    title: '',
    department: 'CSE',
    course: 'CSE 201',
    type: 'Midterm',
    durationMinutes: 15,
    difficulty: 'Medium',
    description: '',
  });

  const filteredExams = data.exams.filter(
    (e) => (filterDept === 'All' || e.department === filterDept) && (filterType === 'All' || e.type === filterType)
  );

  const handleCreateExam = (e) => {
    e.preventDefault();
    if (!newExam.title.trim()) return;
    const deptQuestions = data.questionBank.filter((q) => q.department === newExam.department);
    const chosenIds = (deptQuestions.length >= 2 ? deptQuestions : data.questionBank).slice(0, 5).map((q) => q.id);

    const created = {
      id: `exam-${Date.now()}`,
      ...newExam,
      totalMarks: chosenIds.length * 10,
      questionIds: chosenIds,
    };
    setData((prev) => ({ ...prev, exams: [created, ...prev.exams] }));
    logActivity(`Created Custom Exam: ${created.title}`, 'Exam Center');
    showToast('Custom exam created and added to Exam Center!');
    setShowCreate(false);
    setNewExam({ title: '', department: 'CSE', course: 'CSE 201', type: 'Midterm', durationMinutes: 15, difficulty: 'Medium', description: '' });
  };

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${cardClass}`}>
        <div className="flex flex-wrap items-center gap-2">
          <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)} className={`px-3 py-2 rounded-xl border text-xs font-semibold ${inputClass}`}>
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className={`px-3 py-2 rounded-xl border text-xs font-semibold ${inputClass}`}>
            <option value="All">All Exam Types</option>
            {EXAM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-1.5"
        >
          <Icon name="plus" className="w-4 h-4" />
          Create Custom Exam
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreateExam} className={`rounded-2xl p-5 space-y-4 ${cardClass}`}>
          <h3 className="font-bold text-base">Create Custom BUBT Exam</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              required
              placeholder="Exam Title (e.g., CSE 305 Quiz 2)"
              value={newExam.title}
              onChange={(e) => setNewExam({ ...newExam, title: e.target.value })}
              className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
            <select value={newExam.department} onChange={(e) => setNewExam({ ...newExam, department: e.target.value })} className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`}>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={newExam.type} onChange={(e) => setNewExam({ ...newExam, type: e.target.value })} className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`}>
              {EXAM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <input
              placeholder="Course Code"
              value={newExam.course}
              onChange={(e) => setNewExam({ ...newExam, course: e.target.value })}
              className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
            <input
              type="number"
              min="2"
              max="180"
              value={newExam.durationMinutes}
              onChange={(e) => setNewExam({ ...newExam, durationMinutes: Number(e.target.value) })}
              className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
            <input
              placeholder="Short description"
              value={newExam.description}
              onChange={(e) => setNewExam({ ...newExam, description: e.target.value })}
              className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`}
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-600">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">Save Exam</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExams.map((exam) => (
          <div key={exam.id} className={`rounded-2xl p-5 flex flex-col justify-between gap-4 ${cardClass}`}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-500/15 text-blue-500">
                  {exam.department} • {exam.type}
                </span>
                <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-500/15 text-amber-500">
                  {exam.difficulty}
                </span>
              </div>
              <h4 className="font-bold text-base">{exam.title}</h4>
              <p className={`text-xs mt-1 ${subText}`}>{exam.course}</p>
              <p className={`text-xs mt-2 ${subText}`}>{exam.description}</p>
              <div className={`flex items-center gap-4 mt-4 text-xs font-medium ${subText}`}>
                <span>⏱ {exam.durationMinutes} mins</span>
                <span>📝 {exam.questionIds.length} Qs</span>
                <span>🏆 {exam.totalMarks} Marks</span>
              </div>
            </div>
            <button
              onClick={() => startExam(exam)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md"
            >
              Launch Live Examination
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 7. MODULE 4: AI QUESTION GENERATOR (OFFLINE SAMPLE MODE)
// ============================================================================
function AIQuestionGeneratorView({ setData, cardClass, inputClass, subText, showToast, logActivity }) {
  const [dept, setDept] = useState('CSE');
  const [course, setCourse] = useState('CSE 201 - Data Structures');
  const [topic, setTopic] = useState('Algorithms & Complexity');
  const [difficulty, setDifficulty] = useState('Medium');
  const [count, setCount] = useState(3);
  const [generated, setGenerated] = useState([]);

  const handleGenerate = () => {
    const templates = [
      {
        q: `In ${course}, which principle best describes "${topic}" under ${difficulty} university exam conditions?`,
        opts: [
          `Optimal asymptotic efficiency for ${topic}`,
          `Unbounded memory allocation without constraints`,
          `Ignoring boundary conditions in ${dept} systems`,
          `Manual linear polling without indexing`,
        ],
        ans: 0,
        exp: `Sample Rule-Based Explanation: In ${dept} (${course}), mastering ${topic} focuses on optimal efficiency and correctness.`,
      },
      {
        q: `Which analytical method is most commonly applied to evaluate "${topic}" in BUBT ${dept} assessments?`,
        opts: [
          `Random estimation`,
          `Structured formal derivation and complexity/case analysis`,
          `Trial-and-error without verification`,
          `Single-variable omission`,
        ],
        ans: 1,
        exp: `Formal derivation and structured analysis are standard in ${course} examinations.`,
      },
      {
        q: `When solving a ${difficulty}-level problem on "${topic}" in ${course}, what is the recommended first step?`,
        opts: [
          `Skip constraints and write final output`,
          `Identify input parameters, constraints, and governing laws/definitions`,
          `Assume all edge cases are zero`,
          `Ignore unit consistency`,
        ],
        ans: 1,
        exp: `Identifying parameters and governing definitions prevents foundational errors in ${topic}.`,
      },
      {
        q: `What is a primary real-world application of "${topic}" studied in ${dept}?`,
        opts: [
          `Designing scalable, reliable engineering or business systems`,
          `Increasing unnecessary operational latency`,
          `Eliminating data validation`,
          `Replacing structured documentation`,
        ],
        ans: 0,
        exp: `${topic} directly supports scalable and reliable design in modern ${dept} applications.`,
      },
    ];

    const list = Array.from({ length: count }).map((_, i) => {
      const tpl = templates[i % templates.length];
      return {
        id: `gen-${Date.now()}-${i}`,
        department: dept,
        course,
        topic,
        difficulty,
        type: 'MCQ',
        question: tpl.q,
        options: tpl.opts,
        correctIndex: tpl.ans,
        explanation: tpl.exp,
      };
    });

    setGenerated(list);
    logActivity(`Generated ${count} offline sample questions for ${topic}`, 'AI Generator');
    showToast(`Generated ${count} offline sample questions!`, 'info');
  };

  const saveToBank = (q) => {
    setData((prev) => ({
      ...prev,
      questionBank: [q, ...prev.questionBank],
    }));
    showToast('Question saved to Question Bank!');
  };

  return (
    <div className="space-y-6">
      {/* Honest Offline Mode Banner */}
      <div className="rounded-2xl p-4 bg-amber-500/15 border border-amber-500/40 flex items-start gap-3">
        <Icon name="sparkles" className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="text-xs">
          <p className="font-bold text-amber-500">Offline Sample Mode (Rule-Based Template Engine)</p>
          <p className={subText}>
            This generator runs 100% locally without any API key or live AI model. Its modular architecture is ready for future LLM API integration.
          </p>
        </div>
      </div>

      <div className={`rounded-2xl p-6 space-y-4 ${cardClass}`}>
        <h3 className="font-bold text-base">Configure Sample Question Parameters</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <select value={dept} onChange={(e) => setDept(e.target.value)} className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`}>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <input value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Course Name" className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`} />
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic" className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`} />
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`}>
            {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={count} onChange={(e) => setCount(Number(e.target.value))} className={`px-3 py-2 rounded-xl border text-sm ${inputClass}`}>
            {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} Questions</option>)}
          </select>
        </div>
        <button onClick={handleGenerate} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm">
          Generate Offline Sample Questions
        </button>
      </div>

      {generated.length > 0 && (
        <div className="space-y-4">
          {generated.map((q, idx) => (
            <div key={q.id} className={`rounded-2xl p-5 ${cardClass}`}>
              <div className="flex items-start justify-between gap-4">
                <h4 className="font-bold text-sm">
                  Q{idx + 1}. {q.question}
                </h4>
                <button
                  onClick={() => saveToBank(q)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0"
                >
                  + Save to Bank
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                {q.options.map((opt, oi) => (
                  <div
                    key={oi}
                    className={`p-2.5 rounded-xl text-xs border ${
                      oi === q.correctIndex ? 'border-emerald-500/60 bg-emerald-500/10 font-semibold' : 'border-slate-700/40'
                    }`}
                  >
                    {String.fromCharCode(65 + oi)}. {opt}
                  </div>
                ))}
              </div>
              <p className={`text-xs mt-3 ${subText}`}>💡 {q.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 8. MODULE 5: UNIVERSITY QUESTION PAPER GENERATOR
// ============================================================================
function QuestionPaperGeneratorView({ data, cardClass, inputClass, subText }) {
  const [meta, setMeta] = useState({
    examType: 'Midterm Examination',
    semester: 'Spring 2026',
    department: 'Department of Computer Science and Engineering (CSE)',
    courseCode: 'CSE 201',
    courseTitle: 'Data Structures',
    intake: '51',
    section: '1 & 2',
    fullMarks: '30',
    duration: '1 Hour 30 Minutes',
  });
  const [selectedIds, setSelectedIds] = useState(data.questionBank.slice(0, 4).map((q) => q.id));

  const toggleSelect = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectedQuestions = data.questionBank.filter((q) => selectedIds.includes(q.id));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Configuration Panel */}
      <div className={`no-print rounded-2xl p-5 space-y-4 ${cardClass}`}>
        <h3 className="font-bold text-base">BUBT Question Paper Setup</h3>
        <div className="space-y-3">
          <input value={meta.examType} onChange={(e) => setMeta({ ...meta, examType: e.target.value })} placeholder="Exam Type" className={`w-full px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
          <input value={meta.department} onChange={(e) => setMeta({ ...meta, department: e.target.value })} placeholder="Department" className={`w-full px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
          <div className="grid grid-cols-2 gap-2">
            <input value={meta.courseCode} onChange={(e) => setMeta({ ...meta, courseCode: e.target.value })} placeholder="Course Code" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
            <input value={meta.semester} onChange={(e) => setMeta({ ...meta, semester: e.target.value })} placeholder="Semester" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
          </div>
          <input value={meta.courseTitle} onChange={(e) => setMeta({ ...meta, courseTitle: e.target.value })} placeholder="Course Title" className={`w-full px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
          <div className="grid grid-cols-2 gap-2">
            <input value={meta.fullMarks} onChange={(e) => setMeta({ ...meta, fullMarks: e.target.value })} placeholder="Full Marks" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
            <input value={meta.duration} onChange={(e) => setMeta({ ...meta, duration: e.target.value })} placeholder="Duration" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
          </div>
        </div>

        <div>
          <p className="text-xs font-bold mb-2">Select Questions ({selectedIds.length} selected)</p>
          <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
            {data.questionBank.map((q) => (
              <label key={q.id} className="flex items-start gap-2 text-xs cursor-pointer p-1.5 rounded-lg hover:bg-blue-500/10">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(q.id)}
                  onChange={() => toggleSelect(q.id)}
                  className="mt-0.5"
                />
                <span className="line-clamp-2">{q.question}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
        >
          <Icon name="printer" className="w-4 h-4" />
          Print / Save as PDF
        </button>
      </div>

      {/* Printable BUBT Question Paper Preview */}
      <div className="lg:col-span-2 print-only bg-white text-slate-900 rounded-2xl p-8 shadow-xl border border-slate-200">
        <div className="text-center border-b-2 border-slate-900 pb-4 mb-6">
          <h2 className="font-black text-lg uppercase tracking-wide">
            Bangladesh University of Business and Technology (BUBT)
          </h2>
          <p className="font-bold text-sm mt-1">{meta.department}</p>
          <p className="text-xs font-semibold mt-1">
            {meta.examType} — {meta.semester}
          </p>
          <div className="flex flex-wrap justify-between text-xs font-semibold mt-4 pt-3 border-t border-slate-300">
            <span>Course: {meta.courseCode} ({meta.courseTitle})</span>
            <span>Intake: {meta.intake} | Sec: {meta.section}</span>
          </div>
          <div className="flex justify-between text-xs font-bold mt-1">
            <span>Time: {meta.duration}</span>
            <span>Full Marks: {meta.fullMarks}</span>
          </div>
        </div>

        <p className="text-xs italic mb-5 text-slate-700">
          [N.B.: Answer all questions. Figures in the right margin indicate full marks.]
        </p>

        <div className="space-y-5">
          {selectedQuestions.map((q, idx) => (
            <div key={q.id} className="text-sm">
              <div className="flex justify-between gap-4 font-semibold">
                <span>{idx + 1}. {q.question}</span>
                <span className="shrink-0">[5]</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 pl-5 text-xs text-slate-700">
                {q.options.map((opt, oi) => (
                  <div key={oi}>({String.fromCharCode(97 + oi)}) {opt}</div>
                ))}
              </div>
            </div>
          ))}
          {selectedQuestions.length === 0 && (
            <p className={`text-center text-sm py-10 ${subText}`}>Select questions from the left panel to build your paper.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. MODULE 6: PDF LIBRARY
// ============================================================================
function PDFLibraryView({ data, setData, cardClass, inputClass, subText, showToast }) {
  const [filterDept, setFilterDept] = useState('All');
  const [activeDoc, setActiveDoc] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [newDept, setNewDept] = useState('CSE');

  const docs = data.pdfLibrary.filter((d) => filterDept === 'All' || d.department === filterDept);

  const addCustomNote = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item = {
      id: `pdf-${Date.now()}`,
      title: newTitle,
      department: newDept,
      semester: 'Custom',
      category: 'Student Note',
      pages: 4,
      updatedAt: 'Local',
      summary: 'Custom study resource saved locally in BUBT ExamVerse AI.',
      content: ['Custom study note added by student. Use Print to save as PDF.'],
    };
    setData((prev) => ({ ...prev, pdfLibrary: [item, ...prev.pdfLibrary] }));
    setNewTitle('');
    showToast('Resource added to local PDF Library!');
  };

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${cardClass}`}>
        <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)} className={`px-3 py-2 rounded-xl border text-xs font-semibold ${inputClass}`}>
          <option value="All">All Departments</option>
          {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <form onSubmit={addCustomNote} className="flex flex-wrap gap-2">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Add custom study note title..."
            className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`}
          />
          <select value={newDept} onChange={(e) => setNewDept(e.target.value)} className={`px-2 py-2 rounded-xl border text-xs ${inputClass}`}>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">+ Add</button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {docs.map((doc) => (
          <div key={doc.id} className={`rounded-2xl p-5 flex flex-col justify-between gap-4 ${cardClass}`}>
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-rose-500/15 text-rose-500 font-bold">{doc.department} • {doc.category}</span>
                <span className={subText}>{doc.pages} Pages • {doc.updatedAt}</span>
              </div>
              <h4 className="font-bold text-base">{doc.title}</h4>
              <p className={`text-xs mt-1.5 ${subText}`}>{doc.summary}</p>
            </div>
            <button
              onClick={() => setActiveDoc(doc)}
              className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
            >
              Open & Read Document
            </button>
          </div>
        ))}
      </div>

      {activeDoc && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-2xl w-full rounded-2xl p-6 max-h-[85vh] overflow-y-auto ${cardClass}`}>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-bold text-amber-500">{activeDoc.department} • {activeDoc.semester}</span>
                <h3 className="font-bold text-lg mt-0.5">{activeDoc.title}</h3>
              </div>
              <button onClick={() => setActiveDoc(null)} className="p-1.5 rounded-lg hover:bg-slate-700/40">
                <Icon name="close" className="w-5 h-5" />
              </button>
            </div>
            <p className={`text-xs mb-4 ${subText}`}>{activeDoc.summary}</p>
            <div className="space-y-3 text-sm">
              {activeDoc.content.map((line, i) => (
                <div key={i} className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  {line}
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
// 10. MODULE 7: QUESTION BANK (FULL CRUD + BOOKMARKS)
// ============================================================================
function QuestionBankView({ data, setData, cardClass, inputClass, subText, showToast }) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    department: 'CSE',
    course: 'CSE 201',
    topic: 'General',
    difficulty: 'Medium',
    question: '',
    optA: '',
    optB: '',
    optC: '',
    optD: '',
    correctIndex: 0,
    explanation: '',
  });

  const filtered = data.questionBank.filter((q) => {
    const matchSearch =
      q.question.toLowerCase().includes(search.toLowerCase()) ||
      q.course.toLowerCase().includes(search.toLowerCase()) ||
      q.topic.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'All' || q.department === deptFilter;
    const matchBm = !onlyBookmarked || data.bookmarks.includes(q.id);
    return matchSearch && matchDept && matchBm;
  });

  const toggleBookmark = (id) => {
    setData((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.includes(id) ? prev.bookmarks.filter((x) => x !== id) : [...prev.bookmarks, id],
    }));
  };

  const deleteQuestion = (id) => {
    setData((prev) => ({
      ...prev,
      questionBank: prev.questionBank.filter((q) => q.id !== id),
    }));
    showToast('Question removed from Question Bank.', 'info');
  };

  const addQuestion = (e) => {
    e.preventDefault();
    if (!form.question.trim()) return;
    const created = {
      id: `q-${Date.now()}`,
      department: form.department,
      course: form.course,
      topic: form.topic,
      difficulty: form.difficulty,
      type: 'MCQ',
      question: form.question,
      options: [form.optA || 'Option A', form.optB || 'Option B', form.optC || 'Option C', form.optD || 'Option D'],
      correctIndex: Number(form.correctIndex),
      explanation: form.explanation || 'Added to local Question Bank.',
    };
    setData((prev) => ({ ...prev, questionBank: [created, ...prev.questionBank] }));
    setShowAdd(false);
    setForm({ department: 'CSE', course: 'CSE 201', topic: 'General', difficulty: 'Medium', question: '', optA: '', optB: '', optC: '', optD: '', correctIndex: 0, explanation: '' });
    showToast('New question added to Question Bank!');
  };

  return (
    <div className="space-y-5">
      <div className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${cardClass}`}>
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions, courses, topics..."
            className={`px-3 py-2 rounded-xl border text-xs flex-1 min-w-[200px] ${inputClass}`}
          />
          <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`}>
            <option value="All">All Depts</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <button
            onClick={() => setOnlyBookmarked(!onlyBookmarked)}
            className={`px-3 py-2 rounded-xl border text-xs font-bold ${onlyBookmarked ? 'bg-amber-500 text-slate-950 border-amber-500' : 'border-slate-600'}`}
          >
            ★ Bookmarked ({data.bookmarks.length})
          </button>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">
          + Add Question
        </button>
      </div>

      {showAdd && (
        <form onSubmit={addQuestion} className={`rounded-2xl p-5 space-y-3 ${cardClass}`}>
          <h3 className="font-bold text-sm">Add New Question</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`}>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} placeholder="Course" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
            <input value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} placeholder="Topic" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
            <select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`}>
              {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <textarea required value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} placeholder="Enter question text..." rows={2} className={`w-full px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input required value={form.optA} onChange={(e) => setForm({ ...form, optA: e.target.value })} placeholder="Option A" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
            <input required value={form.optB} onChange={(e) => setForm({ ...form, optB: e.target.value })} placeholder="Option B" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
            <input required value={form.optC} onChange={(e) => setForm({ ...form, optC: e.target.value })} placeholder="Option C" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
            <input required value={form.optD} onChange={(e) => setForm({ ...form, optD: e.target.value })} placeholder="Option D" className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <select value={form.correctIndex} onChange={(e) => setForm({ ...form, correctIndex: Number(e.target.value) })} className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`}>
              <option value={0}>Correct Answer: Option A</option>
              <option value={1}>Correct Answer: Option B</option>
              <option value={2}>Correct Answer: Option C</option>
              <option value={3}>Correct Answer: Option D</option>
            </select>
            <input value={form.explanation} onChange={(e) => setForm({ ...form, explanation: e.target.value })} placeholder="Short explanation..." className={`px-3 py-2 rounded-xl border text-xs ${inputClass}`} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-xl text-xs border border-slate-600">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">Save Question</button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {filtered.map((q) => {
          const isBm = data.bookmarks.includes(q.id);
          return (
            <div key={q.id} className={`rounded-2xl p-5 ${cardClass}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-500/15 text-blue-500">{q.department}</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-500/15">{q.course}</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-500">{q.difficulty}</span>
                  </div>
                  <h4 className="font-bold text-sm">{q.question}</h4>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button onClick={() => toggleBookmark(q.id)} className={`p-2 rounded-lg border ${isBm ? 'text-amber-500 border-amber-500/50 bg-amber-500/10' : 'border-slate-700/40'}`}>
                    <Icon name="bookmark" className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteQuestion(q.id)} className="p-2 rounded-lg border border-rose-500/30 text-rose-500 hover:bg-rose-500/10">
                    <Icon name="trash" className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 text-xs">
                {q.options.map((opt, idx) => (
                  <div key={idx} className={`p-2 rounded-lg border ${idx === q.correctIndex ? 'border-emerald-500/60 bg-emerald-500/10 font-bold' : 'border-slate-700/30'}`}>
                    {String.fromCharCode(65 + idx)}. {opt}
                  </div>
                ))}
              </div>
              <p className={`text-xs mt-2.5 ${subText}`}>💡 {q.explanation}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 11. MODULE 8: LIVE EXAMINATION ENGINE (TIMER + AUTO-SAVE + RESULT)
// ============================================================================
function LiveExaminationView({ data, setData, cardClass, subText, setActiveTab, setConfirmModal, showToast, awardXP, pushNotification, logActivity }) {
  const [completedResult, setCompletedResult] = useState(null);
  const recovery = data.examRecovery;

  const examQuestions = useMemo(() => {
    if (!recovery) return [];
    return recovery.questionIds
      .map((id) => data.questionBank.find((q) => q.id === id))
      .filter(Boolean);
  }, [recovery, data.questionBank]);

  // Live Countdown Timer with Auto-Save to localStorage
  useEffect(() => {
    if (!recovery || completedResult) return;
    const timer = setInterval(() => {
      setData((prev) => {
        if (!prev.examRecovery) return prev;
        if (prev.examRecovery.remainingSeconds <= 1) {
          clearInterval(timer);
          return prev;
        }
        return {
          ...prev,
          examRecovery: {
            ...prev.examRecovery,
            remainingSeconds: prev.examRecovery.remainingSeconds - 1,
          },
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [Boolean(recovery), completedResult, setData]);

  // Auto-submit when timer reaches 0
  useEffect(() => {
    if (recovery && recovery.remainingSeconds <= 1 && !completedResult) {
      finalizeExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recovery?.remainingSeconds]);

  const finalizeExam = () => {
    if (!recovery) return;
    let correct = 0;
    examQuestions.forEach((q) => {
      if (recovery.answers[q.id] === q.correctIndex) correct += 1;
    });
    const total = examQuestions.length || 1;
    const percentage = Math.round((correct / total) * 100);
    const gradeInfo = calculateBUBTGrade(percentage);
    const timeTaken = Math.max(1, recovery.totalSeconds - recovery.remainingSeconds);

    const record = {
      id: `hist-${Date.now()}`,
      examId: recovery.examId,
      title: recovery.examTitle,
      department: recovery.department,
      course: recovery.course,
      type: recovery.type,
      correct,
      total,
      percentage,
      grade: gradeInfo.grade,
      gpa: gradeInfo.gpa,
      remark: gradeInfo.remark,
      timeTakenSeconds: timeTaken,
      answers: recovery.answers,
      questionIds: recovery.questionIds,
      completedAt: new Date().toISOString(),
    };

    setData((prev) => ({
      ...prev,
      examHistory: [record, ...prev.examHistory],
      examRecovery: null,
    }));

    const xpGain = 50 + correct * 15;
    awardXP(xpGain, `Completed ${record.title} (${record.grade})`);
    pushNotification(
      `Exam Completed: ${record.grade} (${record.percentage}%)`,
      `You scored ${correct}/${total} in ${record.title} and earned +${xpGain} XP.`,
      'success'
    );
    logActivity(`Submitted Exam: ${record.title} (${record.percentage}%)`, 'Examination');
    setCompletedResult({ record, questions: examQuestions });
    showToast(`Exam submitted! Grade: ${record.grade} (+${xpGain} XP)`);
  };

  if (completedResult) {
    const { record, questions } = completedResult;
    return (
      <div className="space-y-6">
        <div className="rounded-3xl p-8 bg-gradient-to-r from-[#0B1F3A] via-blue-900 to-indigo-900 text-white text-center shadow-xl">
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
            Examination Submitted Successfully
          </span>
          <h2 className="text-3xl font-black mt-3">{record.title}</h2>
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            <div className="bg-white/10 rounded-2xl px-6 py-4">
              <p className="text-xs text-blue-200">Score</p>
              <p className="text-3xl font-black text-amber-400">{record.percentage}%</p>
            </div>
            <div className="bg-white/10 rounded-2xl px-6 py-4">
              <p className="text-xs text-blue-200">BUBT Grade</p>
              <p className="text-3xl font-black text-emerald-400">{record.grade} ({record.gpa.toFixed(2)})</p>
            </div>
            <div className="bg-white/10 rounded-2xl px-6 py-4">
              <p className="text-xs text-blue-200">Correct Answers</p>
              <p className="text-3xl font-black">{record.correct} / {record.total}</p>
            </div>
          </div>
          <div className="flex justify-center gap-3 mt-6">
            <button onClick={() => { setCompletedResult(null); setActiveTab('exam-history'); }} className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm">
              View Exam History
            </button>
            <button onClick={() => { setCompletedResult(null); setActiveTab('dashboard'); }} className="px-5 py-2.5 rounded-xl bg-white/10 text-white font-semibold text-sm">
              Back to Dashboard
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-base">Detailed Answer Review</h3>
          {questions.map((q, idx) => {
            const userAns = record.answers[q.id];
            const isCorrect = userAns === q.correctIndex;
            return (
              <div key={q.id} className={`rounded-2xl p-5 border-l-4 ${isCorrect ? 'border-l-emerald-500' : 'border-l-rose-500'} ${cardClass}`}>
                <p className="font-bold text-sm">Q{idx + 1}. {q.question}</p>
                <p className="text-xs mt-2">
                  Your Answer:{' '}
                  <span className={isCorrect ? 'text-emerald-500 font-bold' : 'text-rose-500 font-bold'}>
                    {userAns !== undefined ? q.options[userAns] : 'Not Answered'}
                  </span>
                </p>
                {!isCorrect && (
                  <p className="text-xs mt-1 text-emerald-500 font-semibold">
                    Correct Answer: {q.options[q.correctIndex]}
                  </p>
                )}
                <p className={`text-xs mt-2 ${subText}`}>💡 {q.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (!recovery || examQuestions.length === 0) {
    return (
      <div className={`rounded-2xl p-10 text-center space-y-4 ${cardClass}`}>
        <div className="w-16 h-16 rounded-2xl bg-blue-500/15 text-blue-500 flex items-center justify-center mx-auto">
          <Icon name="play" className="w-8 h-8" />
        </div>
        <h3 className="font-bold text-xl">No Active Examination</h3>
        <p className={`text-sm max-w-md mx-auto ${subText}`}>
          Select any Midterm, Final, Class Test, or Quiz from the Exam Center to start a live timed examination with automatic answer saving.
        </p>
        <button onClick={() => setActiveTab('exam-center')} className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm">
          Go to Exam Center
        </button>
      </div>
    );
  }

  const currentQ = examQuestions[recovery.currentIndex] || examQuestions[0];
  const isFlagged = recovery.flagged.includes(currentQ.id);
  const lowTime = recovery.remainingSeconds < 120;

  const selectAnswer = (optIdx) => {
    setData((prev) => ({
      ...prev,
      examRecovery: {
        ...prev.examRecovery,
        answers: { ...prev.examRecovery.answers, [currentQ.id]: optIdx },
      },
    }));
  };

  const toggleFlag = () => {
    setData((prev) => ({
      ...prev,
      examRecovery: {
        ...prev.examRecovery,
        flagged: isFlagged
          ? prev.examRecovery.flagged.filter((id) => id !== currentQ.id)
          : [...prev.examRecovery.flagged, currentQ.id],
      },
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Main Question Area */}
      <div className="lg:col-span-3 space-y-4">
        <div className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${cardClass}`}>
          <div>
            <span className="text-xs font-bold text-blue-500">{recovery.department} • {recovery.type}</span>
            <h3 className="font-bold text-base">{recovery.examTitle}</h3>
          </div>
          <div className={`px-4 py-2 rounded-xl font-mono font-black text-lg flex items-center gap-2 ${lowTime ? 'bg-rose-500/20 text-rose-500 animate-pulse' : 'bg-amber-500/15 text-amber-500'}`}>
            <Icon name="clock" className="w-5 h-5" />
            {formatTime(recovery.remainingSeconds)}
          </div>
        </div>

        <div className={`rounded-2xl p-6 space-y-5 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-500">
              Question {recovery.currentIndex + 1} of {examQuestions.length}
            </span>
            <button
              onClick={toggleFlag}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border ${
                isFlagged ? 'bg-amber-500 text-slate-950 border-amber-500' : 'border-slate-600'
              }`}
            >
              <Icon name="flag" className="w-3.5 h-3.5" />
              {isFlagged ? 'Flagged' : 'Mark for Review'}
            </button>
          </div>

          <h4 className="font-bold text-lg leading-relaxed">{currentQ.question}</h4>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const selected = recovery.answers[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => selectAnswer(idx)}
                  className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition-all flex items-center gap-3 ${
                    selected
                      ? 'border-blue-500 bg-blue-600/20 ring-2 ring-blue-500/40'
                      : 'border-slate-700/40 hover:border-blue-500/50'
                  }`}
                >
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${selected ? 'bg-blue-600 text-white' : 'bg-slate-500/20'}`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-700/30">
            <button
              disabled={recovery.currentIndex === 0}
              onClick={() =>
                setData((prev) => ({
                  ...prev,
                  examRecovery: { ...prev.examRecovery, currentIndex: Math.max(0, prev.examRecovery.currentIndex - 1) },
                }))
              }
              className="px-4 py-2 rounded-xl border border-slate-600 text-xs font-bold disabled:opacity-40"
            >
              Previous
            </button>
            {recovery.currentIndex < examQuestions.length - 1 ? (
              <button
                onClick={() =>
                  setData((prev) => ({
                    ...prev,
                    examRecovery: { ...prev.examRecovery, currentIndex: prev.examRecovery.currentIndex + 1 },
                  }))
                }
                className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={() =>
                  setConfirmModal({
                    title: 'Submit Examination?',
                    message: `You have answered ${Object.keys(recovery.answers).length} of ${examQuestions.length} questions. Submit now to calculate your BUBT Grade?`,
                    confirmText: 'Submit Exam',
                    onConfirm: finalizeExam,
                  })
                }
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Finish & Submit
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Question Palette Sidebar */}
      <div className={`rounded-2xl p-5 space-y-4 h-fit ${cardClass}`}>
        <h4 className="font-bold text-sm">Question Palette</h4>
        <div className="grid grid-cols-5 gap-2">
          {examQuestions.map((q, idx) => {
            const answered = recovery.answers[q.id] !== undefined;
            const flagged = recovery.flagged.includes(q.id);
            const current = idx === recovery.currentIndex;
            return (
              <button
                key={q.id}
                onClick={() =>
                  setData((prev) => ({
                    ...prev,
                    examRecovery: { ...prev.examRecovery, currentIndex: idx },
                  }))
                }
                className={`h-9 rounded-lg text-xs font-bold border transition-all ${
                  current
                    ? 'ring-2 ring-blue-500 border-blue-500'
                    : flagged
                    ? 'bg-amber-500 text-slate-950 border-amber-500'
                    : answered
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'border-slate-700/50'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
        <div className={`text-[11px] space-y-1 ${subText}`}>
          <p>🟢 Answered: {Object.keys(recovery.answers).length}</p>
          <p>🟡 Flagged: {recovery.flagged.length}</p>
          <p>💾 Auto-saved locally every second</p>
        </div>
        <button
          onClick={() =>
            setConfirmModal({
              title: 'Submit Examination Early?',
              message: 'Are you sure you want to submit your exam now?',
              confirmText: 'Submit Now',
              onConfirm: finalizeExam,
            })
          }
          className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
        >
          Submit Exam
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 12. MODULE 9: SMART PRACTICE CENTER
// ============================================================================
function PracticeCenterView({ data, setData, cardClass, inputClass, subText, awardXP, showToast }) {
  const [dept, setDept] = useState('All');
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [sessionStreak, setSessionStreak] = useState(0);

  const pool = useMemo(
    () => data.questionBank.filter((q) => dept === 'All' || q.department === dept),
    [data.questionBank, dept]
  );

  const currentQ = pool[idx % Math.max(1, pool.length)];

  const handleSelect = (optIdx) => {
    if (selected !== null || !currentQ) return;
    setSelected(optIdx);
    const isCorrect = optIdx === currentQ.correctIndex;
    if (isCorrect) {
      setSessionStreak((s) => s + 1);
      awardXP(10, `Practice Correct (${currentQ.course})`);
    } else {
      setSessionStreak(0);
    }
    setData((prev) => ({
      ...prev,
      practiceHistory: [
        {
          id: `prac-${Date.now()}`,
          questionId: currentQ.id,
          department: currentQ.department,
          topic: currentQ.topic,
          correct: isCorrect,
          date: new Date().toISOString(),
        },
        ...prev.practiceHistory.slice(0, 49),
      ],
    }));
  };

  const nextQuestion = () => {
    setSelected(null);
    setIdx((i) => i + 1);
  };

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${cardClass}`}>
        <div className="flex items-center gap-3">
          <select value={dept} onChange={(e) => { setDept(e.target.value); setIdx(0); setSelected(null); }} className={`px-3 py-2 rounded-xl border text-xs font-semibold ${inputClass}`}>
            <option value="All">All Departments ({data.questionBank.length})</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <span className="px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-500 text-xs font-bold">
            🔥 Session Streak: {sessionStreak}
          </span>
        </div>
        <span className={`text-xs ${subText}`}>Total Practiced: {data.practiceHistory.length}</span>
      </div>

      {currentQ ? (
        <div className={`rounded-2xl p-6 space-y-5 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-500 text-xs font-bold">
              {currentQ.department} • {currentQ.course} • {currentQ.difficulty}
            </span>
            <span className={`text-xs ${subText}`}>Topic: {currentQ.topic}</span>
          </div>
          <h3 className="font-bold text-lg">{currentQ.question}</h3>
          <div className="space-y-2.5">
            {currentQ.options.map((opt, oi) => {
              let style = 'border-slate-700/40 hover:border-blue-500/60';
              if (selected !== null) {
                if (oi === currentQ.correctIndex) style = 'border-emerald-500 bg-emerald-500/15 font-bold';
                else if (oi === selected) style = 'border-rose-500 bg-rose-500/15';
              }
              return (
                <button
                  key={oi}
                  onClick={() => handleSelect(oi)}
                  className={`w-full text-left p-4 rounded-xl border text-sm transition-all ${style}`}
                >
                  {String.fromCharCode(65 + oi)}. {opt}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 text-sm space-y-2">
              <p className="font-bold">
                {selected === currentQ.correctIndex ? '✅ Correct! (+10 XP)' : '❌ Incorrect — Review the explanation:'}
              </p>
              <p className="text-xs">{currentQ.explanation}</p>
              <button onClick={nextQuestion} className="mt-2 px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">
                Next Practice Question →
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className={`rounded-2xl p-8 text-center ${cardClass}`}>
          <p className={subText}>No questions available for this department yet.</p>
          <button onClick={() => showToast('Add questions in Question Bank!')} className="mt-3 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">
            OK
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 13. MODULE 10: AI STUDY ASSISTANT (OFFLINE RULE-BASED)
// ============================================================================
function AIStudyAssistantView({ data, cardClass, inputClass, subText }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am the Offline Rule-Based BUBT Study Assistant (no API key required). Ask me about BUBT grading, Data Structures, DBMS Normalization, Circuits, Accounting, or request a personalized study plan based on your local Exam History!',
    },
  ]);

  const generateRuleBasedReply = (query) => {
    const q = query.toLowerCase();
    if (q.includes('grade') || q.includes('cgpa') || q.includes('gpa')) {
      return 'BUBT Grading Scale: A+ (80%+, 4.00), A (75-79%, 3.75), A- (70-74%, 3.50), B+ (65-69%, 3.25), B (60-64%, 3.00), C+ (50-54%, 2.50), D (40-44%, 2.00), F (<40%, 0.00).';
    }
    if (q.includes('plan') || q.includes('history') || q.includes('weak')) {
      const count = data.examHistory.length;
      const avg = count ? Math.round(data.examHistory.reduce((a, b) => a + b.percentage, 0) / count) : 0;
      return count
        ? `Based on your ${count} local exam(s) (Avg: ${avg}%): 1) Spend 20 mins daily in Practice Center on missed topics. 2) Review bookmarked questions (${data.bookmarks.length} saved). 3) Take 1 timed Midterm/Quiz simulation every 2 days.`
        : 'You have not completed any exams yet! Start with a quick 10-minute Quiz in the Exam Center so I can analyze your local score trends.';
    }
    if (q.includes('avl') || q.includes('tree') || q.includes('data structure')) {
      return 'Data Structures Tip: AVL Trees maintain a balance factor of {-1, 0, +1} using LL, RR, LR, and RL rotations, ensuring O(log n) search, insert, and delete times.';
    }
    if (q.includes('3nf') || q.includes('dbms') || q.includes('normal')) {
      return 'DBMS Normalization: 1NF = Atomic values; 2NF = No partial dependency; 3NF = No transitive dependency; BCNF = Every determinant is a candidate key.';
    }
    if (q.includes('kcl') || q.includes('circuit') || q.includes('eee')) {
      return 'EEE Circuits Tip: KCL (sum of currents at a node = 0) conserves charge; KVL (sum of voltages in a closed loop = 0) conserves energy.';
    }
    return `Rule-Based Study Tip for "${query}": Break the topic into 3 parts — (1) Core Definitions, (2) Formulas/Theorems, and (3) Past BUBT Exam Problems. Try practicing related MCQs in the Practice Center!`;
  };

  const handleSend = (textToSend) => {
    const msg = (textToSend || input).trim();
    if (!msg) return;
    const reply = generateRuleBasedReply(msg);
    setMessages((prev) => [...prev, { role: 'user', text: msg }, { role: 'assistant', text: reply }]);
    setInput('');
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl p-3.5 bg-amber-500/15 border border-amber-500/40 text-xs">
        <span className="font-bold text-amber-500">Offline Rule-Based Academic Assistant:</span> Runs locally with zero API keys. Modularly structured for future AI API integration.
      </div>

      <div className={`rounded-2xl p-5 flex flex-col h-[62vh] ${cardClass}`}>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
                  m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-500/15 border border-slate-500/20'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 my-3">
          {['BUBT Grading Scale', 'My Study Plan', 'Explain 3NF in DBMS', 'Explain AVL Trees'].map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSend(prompt)}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-500 hover:bg-blue-500/25"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a study question..."
            className={`flex-1 px-4 py-2.5 rounded-xl border text-sm ${inputClass}`}
          />
          <button onClick={() => handleSend()} className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center gap-1.5">
            <Icon name="send" className="w-4 h-4" />
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 14. MODULE 11: EXAM HISTORY
// ============================================================================
function ExamHistoryView({ data, cardClass, subText, setActiveTab }) {
  if (!data.examHistory.length) {
    return (
      <div className={`rounded-2xl p-10 text-center space-y-3 ${cardClass}`}>
        <h3 className="font-bold text-lg">No Exam History Yet</h3>
        <p className={`text-sm ${subText}`}>Complete an exam in the Exam Center to see your grades, GPA, and answer reviews here.</p>
        <button onClick={() => setActiveTab('exam-center')} className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">
          Take Your First Exam
        </button>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl overflow-hidden ${cardClass}`}>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-blue-600/15 text-blue-500 uppercase text-[11px]">
            <tr>
              <th className="p-4">Exam Title</th>
              <th className="p-4">Dept / Type</th>
              <th className="p-4">Score</th>
              <th className="p-4">BUBT Grade</th>
              <th className="p-4">Time Taken</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/30">
            {data.examHistory.map((h) => (
              <tr key={h.id} className="hover:bg-blue-500/5">
                <td className="p-4 font-bold">{h.title}</td>
                <td className="p-4">{h.department} • {h.type}</td>
                <td className="p-4 font-bold">{h.correct}/{h.total} ({h.percentage}%)</td>
                <td className="p-4">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-500 font-bold">
                    {h.grade} ({h.gpa.toFixed(2)})
                  </span>
                </td>
                <td className="p-4">{formatTime(h.timeTakenSeconds)}</td>
                <td className={`p-4 ${subText}`}>{new Date(h.completedAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================================
// 15. MODULE 12: PERFORMANCE ANALYTICS (CLEAN SVG & CSS CHARTS)
// ============================================================================
function PerformanceAnalyticsView({ data, cardClass, subText }) {
  const deptStats = useMemo(() => {
    const map = {};
    data.examHistory.forEach((h) => {
      if (!map[h.department]) map[h.department] = { total: 0, count: 0 };
      map[h.department].total += h.percentage;
      map[h.department].count += 1;
    });
    return Object.entries(map).map(([dept, v]) => ({
      dept,
      avg: Math.round(v.total / v.count),
      count: v.count,
    }));
  }, [data.examHistory]);

  const practiceAccuracy = useMemo(() => {
    if (!data.practiceHistory.length) return 0;
    const correct = data.practiceHistory.filter((p) => p.correct).length;
    return Math.round((correct / data.practiceHistory.length) * 100);
  }, [data.practiceHistory]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`rounded-2xl p-5 ${cardClass}`}>
          <p className={`text-xs font-bold uppercase ${subText}`}>Practice Accuracy</p>
          <p className="text-3xl font-black text-emerald-500 mt-1">{practiceAccuracy}%</p>
          <p className={`text-xs mt-1 ${subText}`}>Across {data.practiceHistory.length} practice attempts</p>
        </div>
        <div className={`rounded-2xl p-5 ${cardClass}`}>
          <p className={`text-xs font-bold uppercase ${subText}`}>Highest Exam Score</p>
          <p className="text-3xl font-black text-amber-500 mt-1">
            {data.examHistory.length ? `${Math.max(...data.examHistory.map((h) => h.percentage))}%` : 'N/A'}
          </p>
          <p className={`text-xs mt-1 ${subText}`}>Personal best in Live Exams</p>
        </div>
        <div className={`rounded-2xl p-5 ${cardClass}`}>
          <p className={`text-xs font-bold uppercase ${subText}`}>Average GPA</p>
          <p className="text-3xl font-black text-blue-500 mt-1">
            {data.examHistory.length
              ? (data.examHistory.reduce((a, b) => a + b.gpa, 0) / data.examHistory.length).toFixed(2)
              : '0.00'}
          </p>
          <p className={`text-xs mt-1 ${subText}`}>BUBT 4.00 Grading Scale</p>
        </div>
      </div>

      {/* Department Mastery Bar Chart */}
      <div className={`rounded-2xl p-6 ${cardClass}`}>
        <h3 className="font-bold text-base mb-4">Department Mastery Overview</h3>
        {deptStats.length > 0 ? (
          <div className="space-y-4">
            {deptStats.map((d) => (
              <div key={d.dept}>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>{d.dept} ({d.count} exams)</span>
                  <span>{d.avg}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-700/30 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-500"
                    style={{ width: `${d.avg}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className={`text-sm ${subText}`}>Complete at least one exam to visualize department mastery charts.</p>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 16. MODULE 13: AI PERFORMANCE ANALYST (OFFLINE RULE-BASED)
// ============================================================================
function AIPerformanceAnalystView({ data, cardClass, subText }) {
  const avg = data.examHistory.length
    ? Math.round(data.examHistory.reduce((a, b) => a + b.percentage, 0) / data.examHistory.length)
    : null;
  const projected = avg !== null ? calculateBUBTGrade(avg) : null;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl p-4 bg-amber-500/15 border border-amber-500/40 text-xs">
        <span className="font-bold text-amber-500">Offline Rule-Based Academic Analysis:</span> Deterministic local analytics engine evaluating your browser’s Exam & Practice History.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`rounded-2xl p-6 space-y-3 ${cardClass}`}>
          <h3 className="font-bold text-base">Academic Readiness Diagnosis</h3>
          {projected ? (
            <>
              <p className="text-sm">
                Projected BUBT Standing: <span className="font-black text-emerald-500">{projected.grade} ({projected.gpa.toFixed(2)} GPA)</span> — {projected.remark}
              </p>
              <ul className={`text-xs space-y-2 list-disc pl-4 ${subText}`}>
                <li>Completed {data.examHistory.length} live exam(s) with an average of {avg}%.</li>
                <li>{avg >= 75 ? 'Strong consistency! Focus on Hard-level questions to secure A+.' : 'Focus on core definitions and timed quizzes to push past 75%.'}</li>
                <li>You have {data.bookmarks.length} bookmarked questions ready for quick revision.</li>
              </ul>
            </>
          ) : (
            <p className={`text-sm ${subText}`}>Take at least one Live Exam to unlock personalized rule-based academic diagnosis.</p>
          )}
        </div>

        <div className={`rounded-2xl p-6 space-y-3 ${cardClass}`}>
          <h3 className="font-bold text-base">Recommended 7-Day BUBT Study Roadmap</h3>
          <div className="space-y-2 text-xs">
            {[
              'Day 1-2: Review PDF Library formula sheets & core syllabus outlines.',
              'Day 3-4: Complete 15 Smart Practice questions targeting weak topics.',
              'Day 5: Attempt a full timed Midterm/Quiz simulation in Exam Center.',
              'Day 6: Revisit incorrect & bookmarked questions in Question Bank.',
              'Day 7: Take a Final Mock Exam and inspect your updated GPA trend.',
            ].map((step, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20">
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 17. MODULE 14: LEADERBOARD & GAMIFICATION
// ============================================================================
function LeaderboardView({ data, cardClass, subText, displayName }) {
  const userAvg = data.examHistory.length
    ? Math.round(data.examHistory.reduce((a, b) => a + b.percentage, 0) / data.examHistory.length)
    : 0;

  const board = useMemo(() => {
    const me = {
      id: 'current-user',
      name: `${displayName} (You)`,
      dept: data.profile.department || 'CSE',
      intake: data.profile.intake || '-',
      xp: data.gamification.xp,
      avgScore: userAvg,
      isMe: true,
    };
    return [...SAMPLE_LEADERBOARD_PEERS, me].sort((a, b) => b.xp - a.xp);
  }, [data.gamification.xp, data.profile.department, data.profile.intake, displayName, userAvg]);

  const BADGES = [
    { id: 'first-step', name: 'First Step', desc: 'Joined BUBT ExamVerse AI' },
    { id: 'exam-finisher', name: 'Exam Finisher', desc: 'Completed a Live Exam' },
    { id: 'rising-scholar', name: 'Rising Scholar', desc: 'Reached 300+ XP' },
    { id: 'bubt-ace', name: 'BUBT Ace', desc: 'Reached 800+ XP' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {BADGES.map((b) => {
          const unlocked = data.gamification.unlockedBadges.includes(b.id);
          return (
            <div key={b.id} className={`rounded-2xl p-4 text-center border ${unlocked ? 'border-amber-500/60 bg-amber-500/10' : 'opacity-50'} ${cardClass}`}>
              <div className="text-2xl mb-1">{unlocked ? '🏆' : '🔒'}</div>
              <p className="font-bold text-xs">{b.name}</p>
              <p className={`text-[11px] ${subText}`}>{b.desc}</p>
            </div>
          );
        })}
      </div>

      <div className={`rounded-2xl overflow-hidden ${cardClass}`}>
        <div className="p-4 border-b border-slate-700/30">
          <h3 className="font-bold text-base">BUBT Campus Leaderboard (Local + Sample Peers)</h3>
        </div>
        <div className="divide-y divide-slate-700/30">
          {board.map((row, idx) => (
            <div
              key={row.id}
              className={`p-4 flex items-center justify-between text-sm ${row.isMe ? 'bg-blue-600/15 font-bold' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${idx < 3 ? 'bg-amber-500 text-slate-950' : 'bg-slate-500/20'}`}>
                  #{idx + 1}
                </span>
                <div>
                  <p>{row.name}</p>
                  <p className={`text-xs ${subText}`}>{row.dept} • Intake {row.intake}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-amber-500">{row.xp} XP</p>
                <p className={`text-xs ${subText}`}>Avg: {row.avgScore}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 18. MODULE 15: NOTIFICATIONS
// ============================================================================
function NotificationsView({ data, setData, cardClass, subText }) {
  const markAllRead = () => {
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const removeNotif = (id) => {
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== id),
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-base">Notifications ({data.notifications.length})</h3>
        <button onClick={markAllRead} className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">
          Mark All as Read
        </button>
      </div>
      <div className="space-y-3">
        {data.notifications.map((n) => (
          <div key={n.id} className={`rounded-2xl p-4 flex items-start justify-between gap-4 ${!n.read ? 'border-l-4 border-l-amber-500' : ''} ${cardClass}`}>
            <div>
              <h4 className="font-bold text-sm">{n.title}</h4>
              <p className={`text-xs mt-1 ${subText}`}>{n.message}</p>
              <p className={`text-[10px] mt-1.5 ${subText}`}>{new Date(n.date).toLocaleString()}</p>
            </div>
            <button onClick={() => removeNotif(n.id)} className="text-rose-500 p-1.5 hover:bg-rose-500/10 rounded-lg">
              <Icon name="trash" className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 19. MODULE 16: ADMIN DASHBOARD INTERFACE
// ============================================================================
function AdminDashboardView({ data, cardClass, inputClass, subText, pushNotification, showToast }) {
  const [announceTitle, setAnnounceTitle] = useState('');
  const [announceMsg, setAnnounceMsg] = useState('');

  const storageBytes = useMemo(() => {
    try {
      return new Blob([JSON.stringify(data)]).size;
    } catch {
      return 0;
    }
  }, [data]);

  const publishAnnouncement = (e) => {
    e.preventDefault();
    if (!announceTitle.trim()) return;
    pushNotification(`[Admin] ${announceTitle}`, announceMsg || 'Official BUBT ExamVerse announcement.', 'info');
    setAnnounceTitle('');
    setAnnounceMsg('');
    showToast('Announcement published to Notifications!');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Exams', val: data.exams.length },
          { label: 'Question Bank', val: data.questionBank.length },
          { label: 'PDF Resources', val: data.pdfLibrary.length },
          { label: 'LocalStorage Size', val: `${(storageBytes / 1024).toFixed(1)} KB` },
        ].map((m) => (
          <div key={m.label} className={`rounded-2xl p-4 ${cardClass}`}>
            <p className={`text-xs ${subText}`}>{m.label}</p>
            <p className="text-2xl font-black mt-1">{m.val}</p>
          </div>
        ))}
      </div>

      <form onSubmit={publishAnnouncement} className={`rounded-2xl p-6 space-y-3 ${cardClass}`}>
        <h3 className="font-bold text-base">Publish Campus Announcement</h3>
        <input
          required
          value={announceTitle}
          onChange={(e) => setAnnounceTitle(e.target.value)}
          placeholder="Announcement Title (e.g., Midterm Schedule Updated)"
          className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
        />
        <textarea
          value={announceMsg}
          onChange={(e) => setAnnounceMsg(e.target.value)}
          placeholder="Announcement details..."
          rows={3}
          className={`w-full px-3 py-2 rounded-xl border text-sm ${inputClass}`}
        />
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs">
          Publish to Notifications
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// 20. MODULE 17: SETTINGS & LOCAL DATA MANAGEMENT
// ============================================================================
function SettingsView({ data, setData, isDark, cardClass, subText, showToast, setConfirmModal }) {
  const fileInputRef = useRef(null);

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bubt-examverse-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Local data exported as JSON!');
  };

  const importData = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        setData({ ...DEFAULT_STATE, ...parsed });
        showToast('Backup data imported successfully!');
      } catch {
        showToast('Invalid JSON backup file.', 'error');
      }
    };
    reader.readAsText(file);
  };

  const resetAllData = () => {
    setConfirmModal({
      title: 'Reset All Local Data?',
      message: 'This will permanently erase your Student Profile, Exam History, Bookmarks, Custom Questions, and XP from this browser. This action cannot be undone.',
      confirmText: 'Yes, Reset Everything',
      onConfirm: () => {
        localStorage.removeItem(STORAGE_KEY);
        setData(DEFAULT_STATE);
        showToast('All local browser data has been reset.', 'info');
      },
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Clear Browser-Only Storage Notice */}
      <div className="rounded-2xl p-4 bg-blue-500/15 border border-blue-500/40 text-xs space-y-1">
        <p className="font-bold text-blue-400">Local Browser Storage Notice</p>
        <p className={subText}>
          All data in BUBT ExamVerse AI (Profile, Exam History, Question Bank, Bookmarks, Analytics, and Exam Recovery) is stored strictly in your current browser’s localStorage and is NOT synchronized across devices. Use Export Data to back up or transfer your records.
        </p>
      </div>

      {/* Appearance */}
      <div className={`rounded-2xl p-6 flex items-center justify-between ${cardClass}`}>
        <div>
          <h3 className="font-bold text-base">Theme Appearance</h3>
          <p className={`text-xs ${subText}`}>Switch between BUBT Royal Dark Mode and Clean Light Mode.</p>
        </div>
        <button
          onClick={() =>
            setData((prev) => ({
              ...prev,
              preferences: { ...prev.preferences, theme: isDark ? 'light' : 'dark' },
            }))
          }
          className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
        >
          Switch to {isDark ? 'Light' : 'Dark'} Mode
        </button>
      </div>

      {/* Data Management: Export / Import / Reset */}
      <div className={`rounded-2xl p-6 space-y-4 ${cardClass}`}>
        <h3 className="font-bold text-base">Local Data Management</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={exportData} className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2">
            <Icon name="download" className="w-4 h-4" />
            Export Data (JSON)
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2"
          >
            <Icon name="upload" className="w-4 h-4" />
            Import Data (JSON)
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" onChange={importData} className="hidden" />
          <button onClick={resetAllData} className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2">
            <Icon name="trash" className="w-4 h-4" />
            Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
}