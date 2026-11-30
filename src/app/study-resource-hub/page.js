"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  LayoutDashboard,
  Building2,
  CalendarDays,
  Layers,
  FileText,
  BookOpen,
  ClipboardList,
  FlaskConical,
  Lightbulb,
  FileQuestion,
  Award,
  BarChart3,
  Bookmark,
  Search,
  Bell,
  Menu,
  X,
  ChevronRight,
  Download,
  Eye,
  Sparkles,
  TrendingUp,
  Cpu,
  Zap,
  Scissors,
  Briefcase,
  Globe,
  Coins,
  Scale,
  GraduationCap,
  Grid,
  List,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Info,
  RefreshCw,
  ShieldCheck,
  Database,
  Activity,
  Sun,
  Moon,
  Flame,
  Star,
  Clock,
  Filter,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

/**
 * ============================================================================
 * BUBT ACADEMIC RESOURCE HUB — MODERN COLORFUL REDESIGN (2026 EDITION)
 * File: src/app/page.jsx
 * Design Direction: Luminous Aurora Bento Grid + Colorful Gradient Glassmorphism
 * Disclaimer: All statistics, charts, counts, and sample resources are
 * illustrative DEMO DATA for demonstration purposes.
 * ============================================================================
 */

const DEPARTMENTS = [
  {
    id: "cse",
    code: "CSE",
    name: "Computer Science & Engineering",
    shortDesc: "Algorithms, AI, Software Systems, Networks & Computing Theory",
    semesters: 12,
    resources: 420,
    gradient: "from-violet-600 via-indigo-600 to-cyan-500",
    softBg: "from-violet-500/15 via-indigo-500/10 to-cyan-500/15",
    accentHex: "#6366f1",
    badge: "Most Popular",
    iconName: "Cpu",
  },
  {
    id: "eee",
    code: "EEE",
    name: "Electrical & Electronic Engineering",
    shortDesc: "Circuits, Power Systems, Control Engineering & VLSI Design",
    semesters: 12,
    resources: 245,
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    softBg: "from-amber-500/15 via-orange-500/10 to-rose-500/15",
    accentHex: "#f97316",
    badge: "Engineering",
    iconName: "Zap",
  },
  {
    id: "textile",
    code: "Textile",
    name: "Textile Engineering",
    shortDesc: "Yarn Manufacturing, Fabric Engineering, Wet Processing & Apparel",
    semesters: 12,
    resources: 165,
    gradient: "from-fuchsia-600 via-pink-500 to-rose-500",
    softBg: "from-fuchsia-500/15 via-pink-500/10 to-rose-500/15",
    accentHex: "#d946ef",
    badge: "Applied Tech",
    iconName: "Scissors",
  },
  {
    id: "bba",
    code: "BBA",
    name: "Business Administration",
    shortDesc: "Finance, Marketing, Human Resource Management & Supply Chain",
    semesters: 12,
    resources: 180,
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    softBg: "from-emerald-500/15 via-teal-500/10 to-cyan-500/15",
    accentHex: "#10b981",
    badge: "Business",
    iconName: "Briefcase",
  },
  {
    id: "english",
    code: "English",
    name: "Department of English",
    shortDesc: "Literature, Linguistics, ELT & Applied Cultural Studies",
    semesters: 12,
    resources: 85,
    gradient: "from-rose-500 via-pink-500 to-amber-500",
    softBg: "from-rose-500/15 via-pink-500/10 to-amber-500/15",
    accentHex: "#f43f5e",
    badge: "Arts & Humanities",
    iconName: "Globe",
  },
  {
    id: "economics",
    code: "Economics",
    name: "Department of Economics",
    shortDesc: "Macroeconomics, Econometrics, Development & Monetary Policy",
    semesters: 12,
    resources: 65,
    gradient: "from-purple-600 via-violet-500 to-blue-500",
    softBg: "from-purple-500/15 via-violet-500/10 to-blue-500/15",
    accentHex: "#8b5cf6",
    badge: "Social Science",
    iconName: "Coins",
  },
  {
    id: "law",
    code: "Law",
    name: "Department of Law & Justice",
    shortDesc: "Constitutional Law, Jurisprudence, Corporate & International Law",
    semesters: 12,
    resources: 55,
    gradient: "from-sky-500 via-blue-600 to-indigo-600",
    softBg: "from-sky-500/15 via-blue-500/10 to-indigo-500/15",
    accentHex: "#0284c7",
    badge: "Legal Studies",
    iconName: "Scale",
  },
  {
    id: "others",
    code: "Others",
    name: "Interdisciplinary & General Ed",
    shortDesc: "Mathematics, Statistics, General Education & Foundation Courses",
    semesters: 12,
    resources: 35,
    gradient: "from-teal-500 via-cyan-500 to-indigo-500",
    softBg: "from-teal-500/15 via-cyan-500/10 to-indigo-500/15",
    accentHex: "#14b8a6",
    badge: "Foundation",
    iconName: "GraduationCap",
  },
];

const CSE_SEMESTER_3_SUBJECTS = [
  {
    id: "cse-211",
    code: "CSE 211",
    name: "Data Structures and Algorithms",
    credits: 3.0,
    resourceCount: 14,
    color: "from-violet-500 to-indigo-600",
  },
  {
    id: "cse-213",
    code: "CSE 213",
    name: "Object Oriented Programming",
    credits: 3.0,
    resourceCount: 12,
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "cse-205",
    code: "CSE 205",
    name: "Discrete Mathematics",
    credits: 3.0,
    resourceCount: 9,
    color: "from-fuchsia-500 to-pink-600",
  },
  {
    id: "mat-201",
    code: "MAT 201",
    name: "Coordinate Geometry and Vector Calculus",
    credits: 3.0,
    resourceCount: 7,
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "ben-101",
    code: "BEN 101",
    name: "Functional Bengali",
    credits: 2.0,
    resourceCount: 5,
    color: "from-amber-500 to-orange-600",
  },
];

const ACADEMIC_MODULES = [
  {
    id: "Lecture Notes",
    title: "Lecture Notes",
    countLabel: "Notes Hub",
    desc: "Structured faculty slide decks, class summaries & topic notes.",
    gradient: "from-cyan-500 via-sky-500 to-blue-600",
    pillColor: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-300",
    iconName: "FileText",
  },
  {
    id: "Books",
    title: "Books",
    countLabel: "Books Hub",
    desc: "Recommended textbooks, reference manuals & reading guides.",
    gradient: "from-violet-500 via-purple-500 to-indigo-600",
    pillColor: "bg-violet-500/15 text-violet-600 dark:text-violet-300",
    iconName: "BookOpen",
  },
  {
    id: "Assignments",
    title: "Assignments",
    countLabel: "Assignments Hub",
    desc: "Problem sets, coding tasks, submission templates & guides.",
    gradient: "from-emerald-500 via-teal-500 to-green-600",
    pillColor: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
    iconName: "ClipboardList",
  },
  {
    id: "Lab Reports",
    title: "Lab Reports",
    countLabel: "Lab Hub",
    desc: "Experiment manuals, circuits, code labs & lab reports.",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    pillColor: "bg-amber-500/15 text-amber-600 dark:text-amber-300",
    iconName: "FlaskConical",
  },
  {
    id: "Suggestions",
    title: "Suggestions",
    countLabel: "Suggestions Hub",
    desc: "Exam preparation suggestions, high-yield topics & checklists.",
    gradient: "from-pink-500 via-rose-500 to-fuchsia-600",
    pillColor: "bg-pink-500/15 text-pink-600 dark:text-pink-300",
    iconName: "Lightbulb",
  },
  {
    id: "Midterm Questions",
    title: "Midterm Questions",
    countLabel: "Midterm Bank",
    desc: "Previous semester midterm examination papers & mark guides.",
    gradient: "from-blue-500 via-indigo-500 to-violet-600",
    pillColor: "bg-blue-500/15 text-blue-600 dark:text-blue-300",
    iconName: "FileQuestion",
  },
  {
    id: "Final Questions",
    title: "Final Questions",
    countLabel: "Final Bank",
    desc: "Semester-end final question papers across core courses.",
    gradient: "from-fuchsia-500 via-purple-600 to-pink-600",
    pillColor: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300",
    iconName: "Award",
  },
  {
    id: "Question Patterns",
    title: "Question Patterns",
    countLabel: "5 Midterm + 5 Final",
    desc: "Blueprint analysis of question structures & mark weights.",
    gradient: "from-indigo-500 via-cyan-500 to-emerald-500",
    pillColor: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300",
    iconName: "Layers",
  },
];

const CATEGORY_BADGE_COLORS = {
  "Lecture Notes": "from-cyan-500 to-blue-600",
  Books: "from-violet-500 to-purple-600",
  Assignments: "from-emerald-500 to-teal-600",
  "Lab Reports": "from-amber-500 to-orange-600",
  Suggestions: "from-pink-500 to-rose-600",
  "Midterm Questions": "from-sky-500 to-indigo-600",
  "Final Questions": "from-fuchsia-500 to-purple-700",
};

const BASE_CSE_SEM3_RESOURCES = [
  {
    id: "res-101",
    title: "Trees, Graphs & Shortest Path Algorithms Masterclass",
    subject: "Data Structures and Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Lecture Notes",
    fileType: "PDF",
    fileSize: "4.2 MB",
    uploadDate: "2026-11-22",
    downloads: 1420,
    summary:
      "Covers Binary Search Trees, AVL rotations, BFS/DFS traversals, Dijkstra and Bellman-Ford complexity proofs.",
  },
  {
    id: "res-102",
    title: "Java OOP Pillars: Inheritance, Polymorphism & Interfaces",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Lecture Notes",
    fileType: "PDF",
    fileSize: "3.8 MB",
    uploadDate: "2026-11-20",
    downloads: 1285,
    summary:
      "Detailed memory model diagrams, method overriding vs overloading, abstract classes, and SOLID design intro.",
  },
  {
    id: "res-103",
    title: "Propositional Logic, Quantifiers & Proof Techniques",
    subject: "Discrete Mathematics",
    courseCode: "CSE 205",
    department: "CSE",
    semester: 3,
    category: "Lecture Notes",
    fileType: "PDF",
    fileSize: "2.9 MB",
    uploadDate: "2026-11-18",
    downloads: 980,
    summary:
      "Truth tables, logical equivalences, mathematical induction, and pigeonhole principle worked examples.",
  },
  {
    id: "res-106",
    title: "Introduction to Algorithms (CLRS) – Study Companion",
    subject: "Data Structures and Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Books",
    fileType: "PDF",
    fileSize: "14.6 MB",
    uploadDate: "2026-11-10",
    downloads: 1690,
    summary:
      "Annotated chapter reference covering asymptotic notation, recurrence relations, sorting, and dynamic programming.",
  },
  {
    id: "res-107",
    title: "Java: The Complete Reference (13th Ed. Syllabus Guide)",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Books",
    fileType: "PDF",
    fileSize: "11.2 MB",
    uploadDate: "2026-11-08",
    downloads: 1310,
    summary:
      "Comprehensive guide to Java collections framework, exception handling, multithreading, and JavaFX basics.",
  },
  {
    id: "res-108",
    title: "Discrete Mathematics and Its Applications (Rosen Guide)",
    subject: "Discrete Mathematics",
    courseCode: "CSE 205",
    department: "CSE",
    semester: 3,
    category: "Books",
    fileType: "PDF",
    fileSize: "16.4 MB",
    uploadDate: "2026-11-05",
    downloads: 1190,
    summary:
      "Combinatorics, graph theory, relations, recurrence equations, and boolean algebra reference chapters.",
  },
  {
    id: "res-111",
    title: "Assignment 02: AVL Tree Insertion & Heap Sort Benchmark",
    subject: "Data Structures and Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Assignments",
    fileType: "PDF",
    fileSize: "1.4 MB",
    uploadDate: "2026-11-24",
    downloads: 830,
    summary:
      "Implement self-balancing AVL rotations in C++ and measure empirical runtime vs QuickSort on 100k nodes.",
  },
  {
    id: "res-112",
    title: "Assignment 01: University Library Management System in Java",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Assignments",
    fileType: "PDF",
    fileSize: "1.7 MB",
    uploadDate: "2026-11-19",
    downloads: 790,
    summary:
      "UML class diagram specification, custom exception classes, and file serialization requirements.",
  },
  {
    id: "res-114",
    title: "Lab 04: Dijkstra & Prim's Minimum Spanning Tree Implementation",
    subject: "Data Structures and Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Lab Reports",
    fileType: "PDF",
    fileSize: "3.1 MB",
    uploadDate: "2026-11-25",
    downloads: 1105,
    summary:
      "Adjacency list representation, priority queue optimization, trace tables, and sample I/O screenshots.",
  },
  {
    id: "res-115",
    title: "Lab 03: Multithreaded Producer-Consumer Simulation in Java",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Lab Reports",
    fileType: "PDF",
    fileSize: "2.7 MB",
    uploadDate: "2026-11-21",
    downloads: 950,
    summary:
      "Thread synchronization using wait/notify, deadlock prevention analysis, and UML sequence diagram.",
  },
  {
    id: "res-117",
    title: "Midterm & Final High-Yield Suggestion: Data Structures (Fall)",
    subject: "Data Structures and Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Suggestions",
    fileType: "PDF",
    fileSize: "1.6 MB",
    uploadDate: "2026-11-26",
    downloads: 1580,
    summary:
      "Curated 25 must-solve tree traversal, hashing collision, and recursion tree problems.",
  },
  {
    id: "res-118",
    title: "OOP Final Exam Rapid Revision & Code Output Tracing Guide",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Suggestions",
    fileType: "PDF",
    fileSize: "2.0 MB",
    uploadDate: "2026-11-23",
    downloads: 1340,
    summary:
      "Dynamic method dispatch traps, interface default methods, and exception hierarchy cheat sheet.",
  },
  {
    id: "res-120",
    title: "CSE 211 Midterm Question Paper – Spring & Fall Archive",
    subject: "Data Structures and Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Midterm Questions",
    fileType: "PDF",
    fileSize: "2.2 MB",
    uploadDate: "2026-11-09",
    downloads: 1210,
    summary:
      "30-mark official pattern covering time complexity, linked lists, stacks, queues, and recursion.",
  },
  {
    id: "res-125",
    title: "CSE 211 Final Examination Question Bank (40 Marks)",
    subject: "Data Structures and Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Final Questions",
    fileType: "PDF",
    fileSize: "3.4 MB",
    uploadDate: "2026-11-27",
    downloads: 1750,
    summary:
      "Comprehensive final papers focusing on graphs, hashing, balanced search trees, and sorting.",
  },
];

function buildResourcesForDeptAndSemester(deptCode, semesterNum) {
  if (deptCode === "CSE" && semesterNum === 3) {
    return BASE_CSE_SEM3_RESOURCES;
  }
  const codePrefix = deptCode.toUpperCase().slice(0, 3);
  const categories = [
    { cat: "Lecture Notes", label: "Lecture Note", size: "3.4 MB", dl: 640 },
    { cat: "Books", label: "Reference Book", size: "12.1 MB", dl: 780 },
    { cat: "Suggestions", label: "Exam Suggestion", size: "1.5 MB", dl: 920 },
    { cat: "Assignments", label: "Assignment Sheet", size: "1.2 MB", dl: 510 },
    { cat: "Lab Reports", label: "Lab Manual & Report", size: "2.8 MB", dl: 590 },
    { cat: "Midterm Questions", label: "Midterm Question Bank", size: "1.9 MB", dl: 730 },
    { cat: "Final Questions", label: "Final Question Bank", size: "2.6 MB", dl: 860 },
  ];

  return categories.map((entry, idx) => ({
    id: `gen-${deptCode}-${semesterNum}-${idx}`,
    title: `${deptCode} Sem ${semesterNum} ${entry.label} – Core Syllabus Pack ${idx + 1}`,
    subject: `${deptCode} Core Course ${semesterNum}0${idx + 1}`,
    courseCode: `${codePrefix} ${semesterNum}0${idx + 1}`,
    department: deptCode,
    semester: semesterNum,
    category: entry.cat,
    fileType: "PDF",
    fileSize: entry.size,
    uploadDate: `2026-11-${String(10 + idx).padStart(2, "0")}`,
    downloads: entry.dl + semesterNum * 25,
    summary: `Demo ${entry.cat.toLowerCase()} set prepared for ${deptCode} Semester ${semesterNum} students.`,
  }));
}

const QUESTION_PATTERNS = {
  MIDTERM: [
    {
      id: "qp-mid-1",
      qNum: "Question 01",
      subject: "Data Structures and Algorithms (CSE 211)",
      topic: "Asymptotic Complexity, Recurrence Relations & Array Memory Addressing",
      marks: 6,
      bloomLevel: "Analyze & Evaluate",
      breakdown: "Part A: Big-O Proof (3 Marks) • Part B: 2D Array Calculation (3 Marks)",
      gradient: "from-violet-500 to-indigo-600",
    },
    {
      id: "qp-mid-2",
      qNum: "Question 02",
      subject: "Object Oriented Programming (CSE 213)",
      topic: "Class Encapsulation, Constructor Overloading & Static Members",
      marks: 6,
      bloomLevel: "Apply & Create",
      breakdown: "Part A: UML to Java Class (4 Marks) • Part B: Memory Heap Trace (2 Marks)",
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      id: "qp-mid-3",
      qNum: "Question 03",
      subject: "Discrete Mathematics (CSE 205)",
      topic: "Predicate Logic, Nested Quantifiers & Rules of Inference",
      marks: 6,
      bloomLevel: "Understand & Apply",
      breakdown: "Part A: Validity Proof (3 Marks) • Part B: Contrapositive Proof (3 Marks)",
      gradient: "from-fuchsia-500 to-pink-600",
    },
    {
      id: "qp-mid-4",
      qNum: "Question 04",
      subject: "Coordinate Geometry & Vector Calculus (MAT 201)",
      topic: "Direction Cosines, Equation of Planes & Angle Between Lines",
      marks: 6,
      bloomLevel: "Apply",
      breakdown: "Part A: Plane Derivation (3 Marks) • Part B: Shortest Distance (3 Marks)",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      id: "qp-mid-5",
      qNum: "Question 05",
      subject: "Functional Bengali (BEN 101)",
      topic: "প্রমিত বাংলা বানান শুদ্ধিকরণ ও ভাবসম্প্রসারণ",
      marks: 6,
      bloomLevel: "Remember & Analyze",
      breakdown: "Part A: Spelling Correction (3 Marks) • Part B: Amplification (3 Marks)",
      gradient: "from-amber-500 to-orange-600",
    },
  ],
  FINAL: [
    {
      id: "qp-fin-1",
      qNum: "Question 01",
      subject: "Data Structures and Algorithms (CSE 211)",
      topic: "AVL Tree Rotations, Dijkstra's Shortest Path & Hashing",
      marks: 8,
      bloomLevel: "Analyze & Design",
      breakdown: "Part A: AVL Insertion (4 Marks) • Part B: Dijkstra Relaxation (4 Marks)",
      gradient: "from-violet-500 to-indigo-600",
    },
    {
      id: "qp-fin-2",
      qNum: "Question 02",
      subject: "Object Oriented Programming (CSE 213)",
      topic: "Runtime Polymorphism, Multiple Interfaces & Custom Exceptions",
      marks: 8,
      bloomLevel: "Create & Evaluate",
      breakdown: "Part A: Dynamic Dispatch (3 Marks) • Part B: Exception Module (5 Marks)",
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      id: "qp-fin-3",
      qNum: "Question 03",
      subject: "Discrete Mathematics (CSE 205)",
      topic: "Mathematical Induction, Graph Isomorphism & Spanning Trees",
      marks: 8,
      bloomLevel: "Analyze",
      breakdown: "Part A: Strong Induction (4 Marks) • Part B: Kruskal's Algorithm (4 Marks)",
      gradient: "from-fuchsia-500 to-pink-600",
    },
    {
      id: "qp-fin-4",
      qNum: "Question 04",
      subject: "Coordinate Geometry & Vector Calculus (MAT 201)",
      topic: "Divergence, Curl, Line Integrals & Green's / Stokes' Theorem",
      marks: 8,
      bloomLevel: "Apply & Evaluate",
      breakdown: "Part A: Vector Field Test (3 Marks) • Part B: Theorem Proof (5 Marks)",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      id: "qp-fin-5",
      qNum: "Question 05",
      subject: "Functional Bengali (BEN 101)",
      topic: "দাপ্তরিক প্রতিবেদন রচনা ও নির্বাচিত সাহিত্য বিশ্লেষণ",
      marks: 8,
      bloomLevel: "Evaluate & Create",
      breakdown: "Part A: Report Drafting (4 Marks) • Part B: Critical Essay (4 Marks)",
      gradient: "from-amber-500 to-orange-600",
    },
  ],
};

// Colorful Analytics Datasets (Illustrative Demo Data)
const GROWTH_DATA = [
  { month: "Jan", Notes: 18, Books: 12, Assignments: 9, LabReports: 7 },
  { month: "Feb", Notes: 24, Books: 15, Assignments: 12, LabReports: 10 },
  { month: "Mar", Notes: 32, Books: 19, Assignments: 16, LabReports: 14 },
  { month: "Apr", Notes: 41, Books: 22, Assignments: 20, LabReports: 18 },
  { month: "May", Notes: 55, Books: 28, Assignments: 26, LabReports: 22 },
  { month: "Jun", Notes: 68, Books: 34, Assignments: 31, LabReports: 27 },
  { month: "Jul", Notes: 82, Books: 42, Assignments: 38, LabReports: 33 },
  { month: "Aug", Notes: 104, Books: 53, Assignments: 46, LabReports: 41 },
  { month: "Sep", Notes: 136, Books: 68, Assignments: 58, LabReports: 52 },
  { month: "Oct", Notes: 175, Books: 94, Assignments: 74, LabReports: 67 },
  { month: "Nov", Notes: 215, Books: 140, Assignments: 95, LabReports: 86 },
  { month: "Dec", Notes: 250, Books: 180, Assignments: 120, LabReports: 105 },
];

const DOWNLOAD_MONTHLY_DATA = [
  { month: "Jan", Notes: 320, Books: 210, Assignments: 140, LabReports: 110 },
  { month: "Feb", Notes: 410, Books: 260, Assignments: 175, LabReports: 145 },
  { month: "Mar", Notes: 530, Books: 310, Assignments: 220, LabReports: 190 },
  { month: "Apr", Notes: 610, Books: 380, Assignments: 265, LabReports: 230 },
  { month: "May", Notes: 790, Books: 460, Assignments: 310, LabReports: 280 },
  { month: "Jun", Notes: 860, Books: 510, Assignments: 350, LabReports: 310 },
  { month: "Jul", Notes: 940, Books: 590, Assignments: 410, LabReports: 365 },
  { month: "Aug", Notes: 1120, Books: 680, Assignments: 480, LabReports: 420 },
  { month: "Sep", Notes: 1290, Books: 770, Assignments: 540, LabReports: 490 },
  { month: "Oct", Notes: 1480, Books: 890, Assignments: 630, LabReports: 570 },
  { month: "Nov", Notes: 1720, Books: 1040, Assignments: 740, LabReports: 660 },
  { month: "Dec", Notes: 1950, Books: 1180, Assignments: 820, LabReports: 730 },
];

const DISTRIBUTION_DATA = [
  { name: "Notes", value: 35, color: "#06b6d4" },
  { name: "Books", value: 20, color: "#8b5cf6" },
  { name: "Assignments", value: 12, color: "#10b981" },
  { name: "Lab Reports", value: 10, color: "#f59e0b" },
  { name: "Suggestions", value: 8, color: "#ec4899" },
  { name: "Questions", value: 15, color: "#3b82f6" },
];

const SEMESTER_ANALYTICS_DATA = Array.from({ length: 12 }, (_, i) => ({
  semester: `Sem ${i + 1}`,
  Notes: 28 - i,
  Books: 20 - Math.floor(i / 2),
  Assignments: 15 - Math.floor(i / 2),
  LabReports: 14 - Math.floor(i / 2),
}));

const DEPARTMENT_ANALYTICS_DATA = [
  { department: "CSE", resources: 420, fill: "#6366f1" },
  { department: "EEE", resources: 245, fill: "#f97316" },
  { department: "BBA", resources: 180, fill: "#10b981" },
  { department: "Textile", resources: 165, fill: "#d946ef" },
  { department: "English", resources: 85, fill: "#f43f5e" },
  { department: "Economics", resources: 65, fill: "#8b5cf6" },
  { department: "Law", resources: 55, fill: "#0284c7" },
  { department: "Others", resources: 35, fill: "#14b8a6" },
];

const DOWNLOAD_ACTIVITY_BY_FILTER = {
  Today: [
    { label: "08:00", downloads: 24 },
    { label: "10:00", downloads: 58 },
    { label: "12:00", downloads: 92 },
    { label: "14:00", downloads: 115 },
    { label: "16:00", downloads: 148 },
    { label: "18:00", downloads: 176 },
    { label: "20:00", downloads: 210 },
  ],
  "7 Days": [
    { label: "Sat", downloads: 420 },
    { label: "Sun", downloads: 580 },
    { label: "Mon", downloads: 640 },
    { label: "Tue", downloads: 590 },
    { label: "Wed", downloads: 710 },
    { label: "Thu", downloads: 790 },
    { label: "Fri", downloads: 510 },
  ],
  "30 Days": [
    { label: "Wk 1", downloads: 1820 },
    { label: "Wk 2", downloads: 2140 },
    { label: "Wk 3", downloads: 2490 },
    { label: "Wk 4", downloads: 2890 },
  ],
  "12 Months": [
    { label: "Q1", downloads: 2210 },
    { label: "Q2", downloads: 3180 },
    { label: "Q3", downloads: 4450 },
    { label: "Q4", downloads: 6120 },
  ],
};

const RECENT_ACTIVITIES = [
  {
    id: "act-1",
    title: "New CSE Semester 3 Notes added",
    detail: "Trees, Graphs & Shortest Path Algorithms Masterclass (CSE 211)",
    date: "Nov 27, 2026",
    time: "10:42 AM",
    category: "Lecture Notes",
    color: "bg-cyan-500",
  },
  {
    id: "act-2",
    title: "OOP Lab Report uploaded",
    detail: "Lab 03: Multithreaded Producer-Consumer Simulation in Java",
    date: "Nov 26, 2026",
    time: "04:15 PM",
    category: "Lab Reports",
    color: "bg-amber-500",
  },
  {
    id: "act-3",
    title: "Discrete Mathematics Book updated",
    detail: "Discrete Mathematics and Its Applications – Rosen Guide",
    date: "Nov 25, 2026",
    time: "01:20 PM",
    category: "Books",
    color: "bg-violet-500",
  },
  {
    id: "act-4",
    title: "Midterm Suggestion added",
    detail: "High-Yield Suggestion: Data Structures & Algorithms Fall Archive",
    date: "Nov 24, 2026",
    time: "08:50 PM",
    category: "Suggestions",
    color: "bg-pink-500",
  },
];

function renderDynamicIcon(name, className = "w-5 h-5") {
  const icons = {
    Cpu,
    Zap,
    Scissors,
    Briefcase,
    Globe,
    Coins,
    Scale,
    GraduationCap,
    FileText,
    BookOpen,
    ClipboardList,
    FlaskConical,
    Lightbulb,
    FileQuestion,
    Award,
    Layers,
  };
  const IconComp = icons[name] || FileText;
  return <IconComp className={className} />;
}

function AnimatedCounter({ value, duration = 900 }) {
  const [displayValue, setDisplayValue] = useState(value);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }
    let startTimestamp = null;
    const endVal = Number(value) || 0;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.floor(eased * endVal));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(endVal);
      }
    };
    const raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [value, duration, prefersReducedMotion]);

  return <span>{displayValue.toLocaleString()}</span>;
}

function AuroraTiltCard({
  children,
  className = "",
  spotlightColor = "rgba(139, 92, 246, 0.16)",
  onClick,
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 260,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current || prefersReducedMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={
          prefersReducedMotion
            ? {}
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        whileHover={prefersReducedMotion ? {} : { y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className={`relative overflow-hidden rounded-3xl transition-all duration-300 ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.opacity,
            background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${spotlightColor}, transparent 75%)`,
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

function CustomChartTooltip({ active, payload, label, suffix = "", darkMode }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      className={`rounded-2xl backdrop-blur-xl border p-3.5 shadow-2xl text-xs ${
        darkMode
          ? "bg-slate-900/95 border-violet-500/40 text-white"
          : "bg-white/95 border-violet-200 text-slate-900"
      }`}
    >
      <p className="font-bold mb-1.5 border-b border-slate-200/20 pb-1 flex items-center justify-between gap-3">
        <span>{label}</span>
        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-semibold">
          Demo
        </span>
      </p>
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 opacity-80">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  backgroundColor:
                    entry.color || entry.fill || entry.payload?.color,
                }}
              />
              {entry.name}:
            </span>
            <span className="font-extrabold">
              {entry.value}
              {suffix}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BUBTAcademicResourceHub() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  // Theme & Layout States (Default: Vibrant Luminous Colorful Light Theme with Dark Aurora Toggle)
  const [darkMode, setDarkMode] = useState(false);
  const [activeNav, setActiveNav] = useState("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Academic Filter States
  const [selectedDepartment, setSelectedDepartment] = useState("CSE");
  const [selectedSemester, setSelectedSemester] = useState(3);
  const [selectedSubject, setSelectedSubject] = useState("ALL");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  // Search & View States
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(9);

  // Interactive Module States
  const [questionTab, setQuestionTab] = useState("MIDTERM");
  const [growthMonthFilter, setGrowthMonthFilter] = useState("ALL");
  const [downloadMonthFilter, setDownloadMonthFilter] = useState("ALL");
  const [activityFilter, setActivityFilter] = useState("7 Days");

  // Persisted Student Activity States
  const [bookmarks, setBookmarks] = useState(["res-101", "res-106", "res-114"]);
  const [recentlyViewed, setRecentlyViewed] = useState(["res-101", "res-114"]);
  const [downloadCounts, setDownloadCounts] = useState({});

  // Modal & Notification States
  const [previewResource, setPreviewResource] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setMounted(true);
    try {
      const savedBookmarks = localStorage.getItem("bubt_hub_bookmarks_v2");
      const savedViewed = localStorage.getItem("bubt_hub_recent_v2");
      const savedTheme = localStorage.getItem("bubt_hub_theme_v2");
      if (savedBookmarks) {
        const parsed = JSON.parse(savedBookmarks);
        if (Array.isArray(parsed)) setBookmarks(parsed);
      }
      if (savedViewed) {
        const parsedViewed = JSON.parse(savedViewed);
        if (Array.isArray(parsedViewed)) setRecentlyViewed(parsedViewed);
      }
      if (savedTheme === "dark") setDarkMode(true);
    } catch {
      // Ignore storage errors
    }

    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("bubt_hub_bookmarks_v2", JSON.stringify(bookmarks));
      localStorage.setItem("bubt_hub_recent_v2", JSON.stringify(recentlyViewed));
      localStorage.setItem("bubt_hub_theme_v2", darkMode ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks, recentlyViewed, darkMode, mounted]);

  const triggerToast = (title, message, type = "info") => {
    setToast({ id: Date.now(), title, message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  const navigateToSection = (sectionId, navKey = sectionId) => {
    setActiveNav(navKey);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  // Current Resources List
  const activeResources = useMemo(() => {
    const base = buildResourcesForDeptAndSemester(
      selectedDepartment,
      selectedSemester
    );
    return base.map((item) => ({
      ...item,
      downloads: item.downloads + (downloadCounts[item.id] || 0),
    }));
  }, [selectedDepartment, selectedSemester, downloadCounts]);

  const filteredResources = useMemo(() => {
    let list = [...activeResources];

    if (selectedSubject !== "ALL" && selectedDepartment === "CSE" && selectedSemester === 3) {
      list = list.filter((r) => r.courseCode === selectedSubject);
    }

    if (selectedCategory !== "ALL" && selectedCategory !== "Question Patterns") {
      list = list.filter((r) => r.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.subject.toLowerCase().includes(q) ||
          r.courseCode.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q)
      );
    }

    if (sortBy === "downloads") {
      list.sort((a, b) => b.downloads - a.downloads);
    } else if (sortBy === "title") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      list.sort((a, b) => b.uploadDate.localeCompare(a.uploadDate));
    }

    return list;
  }, [
    activeResources,
    selectedSubject,
    selectedDepartment,
    selectedSemester,
    selectedCategory,
    searchQuery,
    sortBy,
  ]);

  const bookmarkedItems = useMemo(() => {
    return BASE_CSE_SEM3_RESOURCES.filter((r) => bookmarks.includes(r.id));
  }, [bookmarks]);

  const toggleBookmark = (id, title) => {
    setBookmarks((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        triggerToast("Removed Bookmark", `"${title}" removed from saved list.`, "info");
        return prev.filter((item) => item !== id);
      } else {
        triggerToast("Saved to Bookmarks", `"${title}" pinned for quick access!`, "success");
        return [id, ...prev];
      }
    });
  };

  const handleOpenPreview = (resource) => {
    setPreviewResource(resource);
    setRecentlyViewed((prev) => [
      resource.id,
      ...prev.filter((id) => id !== resource.id),
    ].slice(0, 6));
  };

  const handleDownloadResource = (resource) => {
    setDownloadCounts((prev) => ({
      ...prev,
      [resource.id]: (prev[resource.id] || 0) + 1,
    }));

    const content = [
      "==========================================================",
      "BUBT ACADEMIC RESOURCE HUB - STUDY SHEET (DEMO EXPORT)",
      "==========================================================",
      `Title       : ${resource.title}`,
      `Course      : ${resource.courseCode} - ${resource.subject}`,
      `Department  : ${resource.department} | Semester ${resource.semester}`,
      `Category    : ${resource.category}`,
      `Uploaded    : ${resource.uploadDate}`,
      "----------------------------------------------------------",
      "SUMMARY & KEY NOTES:",
      resource.summary,
      "----------------------------------------------------------",
      "Note: Generated as an illustrative academic demo sheet.",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${resource.courseCode.replace(/\s+/g, "_")}_${resource.id}_StudyNote.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    triggerToast(
      "Download Started",
      `Downloaded "${resource.title}" study package.`,
      "success"
    );
  };

  const handleResetFilters = () => {
    setSelectedDepartment("CSE");
    setSelectedSemester(3);
    setSelectedSubject("ALL");
    setSelectedCategory("ALL");
    setSearchQuery("");
    setSortBy("newest");
    setVisibleCount(9);
    triggerToast("Filters Reset", "Restored default CSE Semester 3 view.", "info");
  };

  const filteredGrowthData = useMemo(() => {
    if (growthMonthFilter === "H1") return GROWTH_DATA.slice(0, 6);
    if (growthMonthFilter === "H2") return GROWTH_DATA.slice(6, 12);
    return GROWTH_DATA;
  }, [growthMonthFilter]);

  const filteredDownloadData = useMemo(() => {
    if (downloadMonthFilter === "H1") return DOWNLOAD_MONTHLY_DATA.slice(0, 6);
    if (downloadMonthFilter === "H2") return DOWNLOAD_MONTHLY_DATA.slice(6, 12);
    return DOWNLOAD_MONTHLY_DATA;
  }, [downloadMonthFilter]);

  const currentDeptObj =
    DEPARTMENTS.find((d) => d.code === selectedDepartment) || DEPARTMENTS[0];

  const NAV_ITEMS = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "departments", label: "Departments", icon: Building2 },
    { key: "semesters", label: "Semesters", icon: CalendarDays },
    { key: "modules", label: "Modules", icon: Layers },
    { key: "resources", label: "Library", icon: FileText },
    { key: "patterns", label: "Exam Patterns", icon: Award },
    { key: "analytics", label: "Analytics", icon: BarChart3 },
    { key: "bookmarks", label: "Saved", icon: Bookmark, count: bookmarks.length },
  ];

  // Dynamic surface classes for Light & Dark Modes
  const surfaceCard = darkMode
    ? "bg-slate-900/75 border-white/10 text-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
    : "bg-white/85 border-white/80 text-slate-900 shadow-[0_18px_45px_rgba(99,102,241,0.08)]";

  const subText = darkMode ? "text-slate-400" : "text-slate-600";

  return (
    <div
      className={`min-h-screen transition-colors duration-500 relative overflow-x-hidden selection:bg-fuchsia-500 selection:text-white ${
        darkMode
          ? "bg-[#090B16] text-slate-100"
          : "bg-[#F6F7FF] text-slate-900"
      }`}
    >
      {/* =====================================================================
          AMBIENT COLORFUL AURORA MESH BACKGROUND
      ===================================================================== */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full blur-[120px] transition-opacity duration-500 ${
            darkMode
              ? "bg-violet-600/25"
              : "bg-gradient-to-tr from-violet-400/35 via-fuchsia-300/30 to-cyan-300/35"
          }`}
        />
        <div
          className={`absolute top-1/4 -right-28 w-[480px] h-[480px] rounded-full blur-[120px] transition-opacity duration-500 ${
            darkMode
              ? "bg-cyan-500/20"
              : "bg-gradient-to-bl from-cyan-400/35 via-sky-300/30 to-emerald-300/30"
          }`}
        />
        <div
          className={`absolute bottom-0 left-1/3 w-[560px] h-[420px] rounded-full blur-[130px] transition-opacity duration-500 ${
            darkMode
              ? "bg-fuchsia-600/20"
              : "bg-gradient-to-r from-amber-300/25 via-pink-300/30 to-indigo-300/30"
          }`}
        />
      </div>

      {/* =====================================================================
          FLOATING MODERN TOP NAVBAR
      ===================================================================== */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
        <div
          className={`max-w-7xl mx-auto rounded-2xl backdrop-blur-2xl border px-4 py-2.5 flex items-center justify-between gap-3 transition-all ${
            darkMode
              ? "bg-slate-900/80 border-white/10 shadow-2xl"
              : "bg-white/80 border-white shadow-[0_10px_35px_rgba(79,70,229,0.09)]"
          }`}
        >
          {/* Brand Logo */}
          <button
            onClick={() => navigateToSection("overview", "overview")}
            className="flex items-center gap-3 text-left group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-400 p-[2px] shadow-lg shadow-violet-500/25 group-hover:scale-105 transition-transform">
              <div
                className={`w-full h-full rounded-[10px] flex items-center justify-center ${
                  darkMode ? "bg-slate-950" : "bg-white"
                }`}
              >
                <GraduationCap className="w-5 h-5 text-violet-600 dark:text-cyan-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black tracking-tight text-base sm:text-lg bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                  BUBT HUB
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-amber-400 to-pink-500 text-white shadow-sm">
                  2.0
                </span>
              </div>
              <p className={`text-[11px] font-medium hidden md:block ${subText}`}>
                Academic Resource Cloud
              </p>
            </div>
          </button>

          {/* Desktop Pill Navigation */}
          <nav className="hidden xl:flex items-center gap-1 p-1 rounded-xl bg-slate-500/10">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => navigateToSection(item.key, item.key)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                    isActive
                      ? "text-white"
                      : darkMode
                      ? "text-slate-300 hover:text-white"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 shadow-md shadow-indigo-500/25"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                    {typeof item.count === "number" && item.count > 0 && (
                      <span
                        className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                          isActive
                            ? "bg-white/25 text-white"
                            : "bg-violet-500/15 text-violet-600 dark:text-cyan-300"
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Quick Search, Theme Switcher, Notifications */}
          <div className="flex items-center gap-2">
            {/* Compact Search */}
            <div className="relative hidden md:block w-52 lg:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-violet-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes, CSE 211..."
                className={`w-full pl-9 pr-7 py-1.5 rounded-xl text-xs font-medium border outline-none transition-all ${
                  darkMode
                    ? "bg-slate-800/80 border-white/10 text-white placeholder:text-slate-400 focus:border-cyan-400"
                    : "bg-slate-100/90 border-slate-200/80 text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white"
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Theme Switcher */}
            <button
              onClick={() => setDarkMode((d) => !d)}
              title={darkMode ? "Switch to Luminous Light Mode" : "Switch to Aurora Dark Mode"}
              className={`p-2 rounded-xl border transition-all hover:scale-105 ${
                darkMode
                  ? "bg-slate-800 border-white/10 text-amber-300 hover:bg-slate-700"
                  : "bg-gradient-to-tr from-amber-100 to-violet-100 border-violet-200/60 text-violet-700 hover:shadow-md"
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen((o) => !o)}
                className={`p-2 rounded-xl border relative transition-all hover:scale-105 ${
                  darkMode
                    ? "bg-slate-800 border-white/10 text-cyan-300"
                    : "bg-white border-slate-200/80 text-slate-700 hover:border-violet-300"
                }`}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-r from-pink-500 to-amber-500 text-white text-[9px] font-black flex items-center justify-center shadow">
                  4
                </span>
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    className={`absolute right-0 mt-2 w-80 rounded-2xl border p-4 shadow-2xl z-50 backdrop-blur-2xl ${
                      darkMode
                        ? "bg-slate-900/95 border-white/15"
                        : "bg-white/95 border-violet-100"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-extrabold text-xs uppercase tracking-wider bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
                        Recent Academic Updates
                      </span>
                      <button
                        onClick={() => setNotificationsOpen(false)}
                        className="text-slate-400 hover:text-rose-500"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {RECENT_ACTIVITIES.map((act) => (
                        <div
                          key={act.id}
                          onClick={() => {
                            setNotificationsOpen(false);
                            navigateToSection("resources", "resources");
                          }}
                          className={`p-2.5 rounded-xl cursor-pointer transition-colors border ${
                            darkMode
                              ? "bg-white/5 border-white/5 hover:border-cyan-400/40"
                              : "bg-slate-50/90 border-slate-100 hover:border-violet-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${act.color}`} />
                            <p className="text-xs font-bold line-clamp-1">{act.title}</p>
                          </div>
                          <p className={`text-[11px] mt-0.5 line-clamp-1 ${subText}`}>
                            {act.detail}
                          </p>
                          <p className="text-[10px] text-violet-500 font-semibold mt-1">
                            {act.date} • {act.time}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setMobileMenuOpen((m) => !m)}
              className="xl:hidden p-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`xl:hidden max-w-7xl mx-auto mt-2 rounded-2xl border p-3 backdrop-blur-2xl overflow-hidden ${
                darkMode
                  ? "bg-slate-900/95 border-white/10"
                  : "bg-white/95 border-violet-100 shadow-xl"
              }`}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => navigateToSection(item.key, item.key)}
                      className={`p-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow"
                          : darkMode
                          ? "bg-white/5 text-slate-300"
                          : "bg-slate-100/80 text-slate-700"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =====================================================================
          MAIN CONTENT CONTAINER
      ===================================================================== */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-24 space-y-14">
        {/* ===================================================================
            1. COLORFUL BENTO HERO OVERVIEW
        =================================================================== */}
        <section id="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Hero Left: Vibrant Gradient Spotlight Card */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-8 rounded-3xl p-6 sm:p-9 relative overflow-hidden text-white shadow-2xl shadow-indigo-500/20 bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500"
            >
              {/* Decorative Floating Shapes */}
              <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-white/15 blur-2xl pointer-events-none" />
              <div className="absolute right-12 bottom-0 w-48 h-48 rounded-full bg-fuchsia-400/30 blur-2xl pointer-events-none" />

              <div className="relative z-10 flex flex-col justify-between h-full gap-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>BUBT Smart Learning Cloud • Fall 2026 Demo</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12]">
                    All Your BUBT Notes, Books &amp; Exam Banks in{" "}
                    <span className="underline decoration-amber-300 decoration-4 underline-offset-4">
                      One Colorful Hub.
                    </span>
                  </h1>

                  <p className="text-white/90 text-sm sm:text-base max-w-2xl leading-relaxed">
                    Explore curated lecture slides, lab reports, reference books, and
                    midterm/final question patterns across{" "}
                    <strong>8 departments</strong> and{" "}
                    <strong>12 semesters</strong>—designed for instant study speed.
                  </p>
                </div>

                {/* Quick Interactive Hero Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    onClick={() => navigateToSection("resources", "resources")}
                    className="px-5 py-3 rounded-2xl bg-white text-indigo-700 font-extrabold text-xs sm:text-sm shadow-lg hover:scale-[1.03] active:scale-[0.99] transition-all flex items-center gap-2"
                  >
                    <Flame className="w-4 h-4 text-orange-500" />
                    Browse CSE Sem 3 Vault
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => navigateToSection("patterns", "patterns")}
                    className="px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-bold text-xs sm:text-sm transition-all flex items-center gap-2"
                  >
                    <Award className="w-4 h-4 text-amber-300" />
                    View Exam Patterns
                  </button>

                  <button
                    onClick={() => navigateToSection("analytics", "analytics")}
                    className="px-4 py-3 rounded-2xl bg-slate-950/25 hover:bg-slate-950/40 text-white font-bold text-xs sm:text-sm transition-all flex items-center gap-2"
                  >
                    <BarChart3 className="w-4 h-4 text-cyan-200" />
                    Live Metrics
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Hero Right: Active Workspace Bento Status Card */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`lg:col-span-4 rounded-3xl p-6 border backdrop-blur-xl flex flex-col justify-between gap-5 ${surfaceCard}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-violet-500">
                    Active Study Focus
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    Ready
                  </span>
                </div>

                <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-violet-500/10 via-fuchsia-500/10 to-cyan-500/10 border border-violet-500/20">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${currentDeptObj.gradient} text-white flex items-center justify-center shadow-lg`}
                    >
                      {renderDynamicIcon(currentDeptObj.iconName, "w-6 h-6")}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-violet-500">
                        {selectedDepartment} Department
                      </p>
                      <h2 className="text-lg font-black">
                        Semester {selectedSemester}
                      </h2>
                      <p className={`text-xs ${subText}`}>
                        {activeResources.length} Curated Files Loaded
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mini Quick Switcher */}
              <div className="space-y-2.5">
                <p className={`text-xs font-bold ${subText}`}>
                  Quick Jump Semester (1–12):
                </p>
                <div className="grid grid-cols-6 gap-1.5">
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((sem) => (
                    <button
                      key={sem}
                      onClick={() => {
                        setSelectedSemester(sem);
                        triggerToast(
                          `Semester ${sem} Selected`,
                          `Loaded ${selectedDepartment} Semester ${sem} materials.`,
                          "info"
                        );
                      }}
                      className={`py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                        selectedSemester === sem
                          ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md scale-105"
                          : darkMode
                          ? "bg-white/5 hover:bg-white/10 text-slate-300"
                          : "bg-slate-100 hover:bg-violet-100 text-slate-700"
                      }`}
                    >
                      S{sem}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4 Colorful KPI Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Total Study Resources",
                value: 1250,
                badge: "+18% this month",
                gradient: "from-violet-600 to-indigo-600",
                icon: Database,
              },
              {
                label: "Academic Departments",
                value: 8,
                badge: "12 Semesters Each",
                gradient: "from-cyan-500 to-blue-600",
                icon: Building2,
              },
              {
                label: "Verified Question Banks",
                value: 340,
                badge: "Midterm & Final",
                gradient: "from-fuchsia-500 to-pink-600",
                icon: FileQuestion,
              },
              {
                label: "Monthly Student Downloads",
                value: 16840,
                badge: "Demo Analytics",
                gradient: "from-emerald-500 to-teal-600",
                icon: TrendingUp,
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <AuroraTiltCard
                  key={idx}
                  className={`p-5 border backdrop-blur-xl ${surfaceCard}`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className={`text-xs font-bold ${subText}`}>{stat.label}</p>
                      <p className="text-2xl sm:text-3xl font-black mt-1.5 tracking-tight">
                        <AnimatedCounter value={stat.value} />
                      </p>
                    </div>
                    <div
                      className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${stat.gradient} text-white flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gradient-to-r ${stat.gradient} text-white`}
                    >
                      {stat.badge}
                    </span>
                  </div>
                </AuroraTiltCard>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            2. COLORFUL DEPARTMENTS SHOWCASE
        =================================================================== */}
        <section id="departments" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-violet-600 dark:text-cyan-400">
                <Building2 className="w-3.5 h-3.5" />
                Faculties &amp; Schools
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                Choose Your Department
              </h2>
            </div>
            <p className={`text-xs sm:text-sm ${subText}`}>
              Click any department card to filter semesters and academic files instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DEPARTMENTS.map((dept) => {
              const isSelected = selectedDepartment === dept.code;
              return (
                <AuroraTiltCard
                  key={dept.id}
                  onClick={() => {
                    setSelectedDepartment(dept.code);
                    setSelectedSubject("ALL");
                    triggerToast(
                      `${dept.code} Selected`,
                      `Showing Semester ${selectedSemester} resources for ${dept.name}.`,
                      "info"
                    );
                  }}
                  className={`p-5 cursor-pointer border backdrop-blur-xl transition-all ${
                    isSelected
                      ? "ring-2 ring-violet-500 border-transparent bg-gradient-to-br " +
                        dept.softBg +
                        (darkMode ? " bg-slate-900/90" : " bg-white")
                      : surfaceCard
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${dept.gradient} text-white flex items-center justify-center shadow-lg`}
                    >
                      {renderDynamicIcon(dept.iconName, "w-6 h-6")}
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                        isSelected
                          ? `bg-gradient-to-r ${dept.gradient} text-white shadow-sm`
                          : darkMode
                          ? "bg-white/10 text-slate-300"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isSelected ? "Active" : dept.badge}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-black">{dept.code}</h3>
                      <span className="text-xs font-bold text-violet-500">
                        • {dept.resources} Files
                      </span>
                    </div>
                    <p className="text-xs font-bold mt-0.5 line-clamp-1">
                      {dept.name}
                    </p>
                    <p className={`text-xs mt-1.5 line-clamp-2 ${subText}`}>
                      {dept.shortDesc}
                    </p>
                  </div>
                </AuroraTiltCard>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            3. SEMESTER & COURSE SELECTOR STRIP
        =================================================================== */}
        <section
          id="semesters"
          className={`rounded-3xl p-6 border backdrop-blur-xl space-y-5 ${surfaceCard}`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-500">
                Semester Roadmap
              </span>
              <h2 className="text-xl sm:text-2xl font-black mt-0.5">
                {selectedDepartment} — Semester {selectedSemester} Courses
              </h2>
            </div>

            {/* 12 Semester Pills */}
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: 12 }, (_, idx) => idx + 1).map((sem) => (
                <button
                  key={sem}
                  onClick={() => setSelectedSemester(sem)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                    selectedSemester === sem
                      ? "bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-500 text-white shadow-md scale-105"
                      : darkMode
                      ? "bg-white/5 text-slate-300 hover:bg-white/10"
                      : "bg-slate-100 text-slate-700 hover:bg-violet-100"
                  }`}
                >
                  Sem {sem}
                </button>
              ))}
            </div>
          </div>

          {/* Course Subject Filter Cards (CSE Sem 3 Featured) */}
          {selectedDepartment === "CSE" && selectedSemester === 3 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-1">
              <button
                onClick={() => setSelectedSubject("ALL")}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  selectedSubject === "ALL"
                    ? "bg-gradient-to-br from-violet-600 to-cyan-500 text-white border-transparent shadow-lg"
                    : darkMode
                    ? "bg-white/5 border-white/10 hover:border-violet-400"
                    : "bg-slate-50 border-slate-200/80 hover:border-violet-400"
                }`}
              >
                <p className="text-[11px] font-extrabold uppercase opacity-80">
                  All Courses
                </p>
                <p className="text-sm font-black mt-1">All 5 Subjects</p>
                <p className="text-[11px] opacity-80 mt-1">14 Total Files</p>
              </button>

              {CSE_SEMESTER_3_SUBJECTS.map((subj) => {
                const active = selectedSubject === subj.code;
                return (
                  <button
                    key={subj.id}
                    onClick={() => setSelectedSubject(subj.code)}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      active
                        ? `bg-gradient-to-br ${subj.color} text-white border-transparent shadow-lg`
                        : darkMode
                        ? "bg-white/5 border-white/10 hover:border-cyan-400"
                        : "bg-slate-50 border-slate-200/80 hover:border-violet-400"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-black uppercase">
                        {subj.code}
                      </span>
                      <span className="text-[10px] font-bold opacity-80">
                        {subj.credits} Cr
                      </span>
                    </div>
                    <p className="text-xs font-extrabold mt-1 line-clamp-2">
                      {subj.name}
                    </p>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                darkMode
                  ? "bg-white/5 border-white/10"
                  : "bg-gradient-to-r from-violet-50 to-cyan-50 border-violet-200/60"
              }`}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-violet-500 shrink-0" />
                <p className="text-xs sm:text-sm font-semibold">
                  Showing structured demo resource packs for{" "}
                  <strong>
                    {selectedDepartment} Semester {selectedSemester}
                  </strong>
                  . Switch to <strong>CSE Semester 3</strong> for full course-level breakdown.
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedDepartment("CSE");
                  setSelectedSemester(3);
                }}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-extrabold shrink-0 shadow"
              >
                Load CSE Sem 3
              </button>
            </div>
          )}
        </section>

        {/* ===================================================================
            4. 8 COLORFUL ACADEMIC MODULES GRID
        =================================================================== */}
        <section id="modules" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                Resource Categories
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                Academic Hub Modules
              </h2>
            </div>
            {selectedCategory !== "ALL" && (
              <button
                onClick={() => setSelectedCategory("ALL")}
                className="text-xs font-extrabold text-rose-500 hover:underline flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" /> Clear Category Filter ({selectedCategory})
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACADEMIC_MODULES.map((mod) => {
              const isSelected = selectedCategory === mod.id;
              return (
                <AuroraTiltCard
                  key={mod.id}
                  onClick={() => {
                    if (mod.id === "Question Patterns") {
                      navigateToSection("patterns", "patterns");
                    } else {
                      setSelectedCategory(isSelected ? "ALL" : mod.id);
                      navigateToSection("resources", "resources");
                    }
                  }}
                  className={`p-5 cursor-pointer border backdrop-blur-xl transition-all ${
                    isSelected
                      ? "ring-2 ring-fuchsia-500 border-transparent " +
                        (darkMode ? "bg-slate-900" : "bg-white")
                      : surfaceCard
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${mod.gradient} text-white flex items-center justify-center shadow-md`}
                    >
                      {renderDynamicIcon(mod.iconName, "w-5 h-5")}
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${mod.pillColor}`}
                    >
                      {mod.countLabel}
                    </span>
                  </div>
                  <h3 className="text-base font-black mt-4">{mod.title}</h3>
                  <p className={`text-xs mt-1 leading-relaxed ${subText}`}>
                    {mod.desc}
                  </p>
                </AuroraTiltCard>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            5. INTERACTIVE RESOURCE LIBRARY (SEARCH, FILTER, GRID/LIST)
        =================================================================== */}
        <section id="resources" className="space-y-5">
          {/* Library Filter Toolbar */}
          <div
            className={`rounded-3xl p-5 border backdrop-blur-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${surfaceCard}`}
          >
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black">
                  Resource Vault
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white">
                  {filteredResources.length} Items
                </span>
              </div>
              <p className={`text-xs mt-0.5 ${subText}`}>
                {selectedDepartment} • Semester {selectedSemester}{" "}
                {selectedSubject !== "ALL" ? `• ${selectedSubject}` : ""}{" "}
                {selectedCategory !== "ALL" ? `• ${selectedCategory}` : ""}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Mobile/Inline Search */}
              <div className="relative flex-1 sm:flex-initial sm:w-56">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-violet-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by keyword..."
                  className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs font-semibold border outline-none ${
                    darkMode
                      ? "bg-slate-800 border-white/10 text-white"
                      : "bg-slate-50 border-slate-200 text-slate-900"
                  }`}
                />
              </div>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border outline-none ${
                  darkMode
                    ? "bg-slate-800 border-white/10 text-white"
                    : "bg-slate-50 border-slate-200 text-slate-800"
                }`}
              >
                <option value="newest">Newest First</option>
                <option value="downloads">Most Downloaded</option>
                <option value="title">Alphabetical (A–Z)</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex items-center p-1 rounded-xl bg-slate-500/10">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === "grid"
                      ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow"
                      : subText
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === "list"
                      ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow"
                      : subText
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Reset Button */}
              <button
                onClick={handleResetFilters}
                className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all hover:scale-105 ${
                  darkMode
                    ? "bg-white/5 border-white/10 text-slate-300"
                    : "bg-white border-slate-200 text-slate-700"
                }`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* Resource Cards Grid / List */}
          {filteredResources.length === 0 ? (
            <div
              className={`rounded-3xl p-12 border text-center space-y-3 ${surfaceCard}`}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-amber-500 text-white flex items-center justify-center mx-auto shadow-lg">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black">No matching study files found</h3>
              <p className={`text-xs max-w-md mx-auto ${subText}`}>
                Try clearing your search term or switching back to all subjects and
                categories.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-extrabold shadow"
              >
                Restore All Resources
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                  : "space-y-3"
              }
            >
              {filteredResources.slice(0, visibleCount).map((res) => {
                const isBookmarked = bookmarks.includes(res.id);
                const badgeGrad =
                  CATEGORY_BADGE_COLORS[res.category] ||
                  "from-violet-600 to-indigo-600";

                return (
                  <AuroraTiltCard
                    key={res.id}
                    className={`p-5 border backdrop-blur-xl flex flex-col justify-between gap-4 ${surfaceCard}`}
                  >
                    <div>
                      {/* Top Row: Category Badge & Bookmark */}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-extrabold text-white bg-gradient-to-r ${badgeGrad} shadow-sm`}
                        >
                          {res.category}
                        </span>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(res.id, res.title);
                          }}
                          className={`p-2 rounded-xl transition-all ${
                            isBookmarked
                              ? "bg-amber-400/20 text-amber-500 scale-110"
                              : darkMode
                              ? "bg-white/5 text-slate-400 hover:text-amber-400"
                              : "bg-slate-100 text-slate-500 hover:text-amber-500"
                          }`}
                          title={isBookmarked ? "Remove Bookmark" : "Bookmark Resource"}
                        >
                          <Bookmark
                            className={`w-4 h-4 ${
                              isBookmarked ? "fill-amber-400" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {/* Course Code & Title */}
                      <div className="mt-3">
                        <div className="flex items-center gap-2 text-[11px] font-extrabold text-violet-600 dark:text-cyan-400">
                          <span>{res.courseCode}</span>
                          <span>•</span>
                          <span>{res.fileType} ({res.fileSize})</span>
                        </div>
                        <h3 className="text-base font-black mt-1 leading-snug line-clamp-2">
                          {res.title}
                        </h3>
                        <p className={`text-xs mt-1.5 line-clamp-2 ${subText}`}>
                          {res.summary}
                        </p>
                      </div>
                    </div>

                    {/* Footer Metadata & Action Buttons */}
                    <div className="pt-3 border-t border-slate-200/30 dark:border-white/10 flex items-center justify-between gap-2">
                      <div className={`text-[11px] font-semibold flex items-center gap-3 ${subText}`}>
                        <span className="flex items-center gap-1">
                          <Download className="w-3.5 h-3.5 text-emerald-500" />
                          {res.downloads.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-violet-500" />
                          {res.uploadDate}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenPreview(res)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                            darkMode
                              ? "bg-white/10 hover:bg-white/15 text-white"
                              : "bg-violet-50 hover:bg-violet-100 text-violet-700"
                          }`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Preview
                        </button>
                        <button
                          onClick={() => handleDownloadResource(res)}
                          className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow hover:opacity-95 flex items-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Get
                        </button>
                      </div>
                    </div>
                  </AuroraTiltCard>
                );
              })}
            </div>
          )}

          {visibleCount < filteredResources.length && (
            <div className="text-center pt-2">
              <button
                onClick={() => setVisibleCount((v) => v + 6)}
                className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 text-white text-xs font-extrabold shadow-lg hover:scale-105 transition-transform"
              >
                Load More Resources ({filteredResources.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>

        {/* ===================================================================
            6. EXAM QUESTION PATTERN BLUEPRINT
        =================================================================== */}
        <section
          id="patterns"
          className={`rounded-3xl p-6 sm:p-8 border backdrop-blur-xl space-y-6 ${surfaceCard}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-pink-500">
                Exam Blueprint &amp; Mark Distribution
              </span>
              <h2 className="text-2xl sm:text-3xl font-black mt-1">
                CSE Semester 3 Question Patterns
              </h2>
            </div>

            <div className="inline-flex p-1.5 rounded-2xl bg-slate-500/10 self-start">
              {["MIDTERM", "FINAL"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setQuestionTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
                    questionTab === tab
                      ? "bg-gradient-to-r from-pink-500 via-violet-600 to-indigo-600 text-white shadow-md"
                      : subText
                  }`}
                >
                  {tab === "MIDTERM"
                    ? "Midterm Pattern (30 Marks)"
                    : "Final Pattern (40 Marks)"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {QUESTION_PATTERNS[questionTab].map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl p-4 border flex flex-col justify-between gap-3 transition-transform hover:-translate-y-1 ${
                  darkMode
                    ? "bg-white/5 border-white/10"
                    : "bg-slate-50/90 border-slate-200/80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black text-white bg-gradient-to-r ${item.gradient}`}
                    >
                      {item.qNum}
                    </span>
                    <span className="text-xs font-black text-violet-600 dark:text-cyan-300">
                      {item.marks} Marks
                    </span>
                  </div>
                  <h3 className="text-xs font-black mt-3 line-clamp-2">
                    {item.subject}
                  </h3>
                  <p className={`text-[11px] mt-1.5 leading-relaxed ${subText}`}>
                    {item.topic}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/30 dark:border-white/10 space-y-1">
                  <p className="text-[10px] font-bold text-fuchsia-600 dark:text-pink-400">
                    Bloom: {item.bloomLevel}
                  </p>
                  <p className={`text-[10px] ${subText}`}>{item.breakdown}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            7. COLORFUL VISUAL ANALYTICS DASHBOARD
        =================================================================== */}
        <section id="analytics" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
                Platform Telemetry (Illustrative Demo Data)
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                Resource &amp; Download Analytics
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {["ALL", "H1", "H2"].map((period) => (
                <button
                  key={period}
                  onClick={() => {
                    setGrowthMonthFilter(period);
                    setDownloadMonthFilter(period);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                    growthMonthFilter === period
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow"
                      : darkMode
                      ? "bg-white/5 text-slate-300"
                      : "bg-white text-slate-700 border border-slate-200"
                  }`}
                >
                  {period === "ALL"
                    ? "Full Year"
                    : period === "H1"
                    ? "Jan – Jun"
                    : "Jul – Dec"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Area Growth Chart */}
            <div className={`lg:col-span-7 rounded-3xl p-5 border backdrop-blur-xl ${surfaceCard}`}>
              <h3 className="text-sm font-black mb-1">
                Monthly Resource Growth by Category
              </h3>
              <p className={`text-xs mb-4 ${subText}`}>
                Cumulative uploads across Notes, Books, Assignments &amp; Labs
              </p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={filteredGrowthData}>
                    <defs>
                      <linearGradient id="gradNotes" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="gradBooks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={darkMode ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)"}
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11, fill: darkMode ? "#94a3b8" : "#475569" }}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: darkMode ? "#94a3b8" : "#475569" }}
                    />
                    <Tooltip content={<CustomChartTooltip darkMode={darkMode} />} />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                    <Area
                      type="monotone"
                      dataKey="Notes"
                      stroke="#6366f1"
                      strokeWidth={2.5}
                      fill="url(#gradNotes)"
                    />
                    <Area
                      type="monotone"
                      dataKey="Books"
                      stroke="#06b6d4"
                      strokeWidth={2.5}
                      fill="url(#gradBooks)"
                    />
                    <Area
                      type="monotone"
                      dataKey="Assignments"
                      stroke="#ec4899"
                      strokeWidth={2}
                      fillOpacity={0}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Pie Distribution */}
            <div className={`lg:col-span-5 rounded-3xl p-5 border backdrop-blur-xl ${surfaceCard}`}>
              <h3 className="text-sm font-black mb-1">
                Category Share Breakdown
              </h3>
              <p className={`text-xs mb-4 ${subText}`}>
                Percentage distribution across study material types
              </p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={DISTRIBUTION_DATA}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={84}
                      paddingAngle={4}
                    >
                      {DISTRIBUTION_DATA.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={<CustomChartTooltip suffix="%" darkMode={darkMode} />}
                    />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Department Resource Bar Chart */}
            <div className={`lg:col-span-7 rounded-3xl p-5 border backdrop-blur-xl ${surfaceCard}`}>
              <h3 className="text-sm font-black mb-1">
                Resources by Department
              </h3>
              <p className={`text-xs mb-4 ${subText}`}>
                Total indexed files across all 8 BUBT faculties
              </p>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DEPARTMENT_ANALYTICS_DATA}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={darkMode ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)"}
                    />
                    <XAxis
                      dataKey="department"
                      tick={{ fontSize: 11, fill: darkMode ? "#94a3b8" : "#475569" }}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: darkMode ? "#94a3b8" : "#475569" }}
                    />
                    <Tooltip content={<CustomChartTooltip darkMode={darkMode} />} />
                    <Bar dataKey="resources" name="Files" radius={[10, 10, 0, 0]}>
                      {DEPARTMENT_ANALYTICS_DATA.map((entry, index) => (
                        <Cell key={index} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Student Download Pulse */}
            <div className={`lg:col-span-5 rounded-3xl p-5 border backdrop-blur-xl ${surfaceCard}`}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-sm font-black">Download Activity Pulse</h3>
                  <p className={`text-xs ${subText}`}>Interactive window filter</p>
                </div>
                <div className="flex gap-1">
                  {Object.keys(DOWNLOAD_ACTIVITY_BY_FILTER).map((win) => (
                    <button
                      key={win}
                      onClick={() => setActivityFilter(win)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-extrabold ${
                        activityFilter === win
                          ? "bg-gradient-to-r from-pink-500 to-amber-500 text-white"
                          : darkMode
                          ? "bg-white/5 text-slate-400"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {win}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={DOWNLOAD_ACTIVITY_BY_FILTER[activityFilter]}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={darkMode ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)"}
                    />
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 11, fill: darkMode ? "#94a3b8" : "#475569" }}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: darkMode ? "#94a3b8" : "#475569" }}
                    />
                    <Tooltip content={<CustomChartTooltip darkMode={darkMode} />} />
                    <Line
                      type="monotone"
                      dataKey="downloads"
                      name="Downloads"
                      stroke="#ec4899"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#f59e0b" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. SAVED BOOKMARKS SHELF
        =================================================================== */}
        <section
          id="bookmarks"
          className={`rounded-3xl p-6 border backdrop-blur-xl space-y-4 ${surfaceCard}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-pink-500 text-white flex items-center justify-center shadow">
                <Bookmark className="w-5 h-5 fill-white" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black">
                  Your Saved Study Shelf
                </h2>
                <p className={`text-xs ${subText}`}>
                  Pinned items stored locally in your browser for exam revision
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/15 text-amber-600 dark:text-amber-300">
              {bookmarkedItems.length} Saved
            </span>
          </div>

          {bookmarkedItems.length === 0 ? (
            <p className={`text-xs py-4 ${subText}`}>
              No resources bookmarked yet. Click the bookmark icon on any card above to pin it here.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {bookmarkedItems.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                    darkMode
                      ? "bg-white/5 border-white/10"
                      : "bg-gradient-to-r from-amber-50/80 to-pink-50/80 border-amber-200/70"
                  }`}
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-black uppercase text-violet-600 dark:text-cyan-300">
                      {item.courseCode} • {item.category}
                    </span>
                    <p className="text-xs font-extrabold truncate mt-0.5">
                      {item.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleOpenPreview(item)}
                      className="p-2 rounded-xl bg-violet-600 text-white hover:opacity-90"
                      title="Preview"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleBookmark(item.id, item.title)}
                      className="p-2 rounded-xl bg-rose-500/15 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors"
                      title="Remove"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* =====================================================================
          RESOURCE PREVIEW MODAL
      ===================================================================== */}
      <AnimatePresence>
        {previewResource && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewResource(null)}
            className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className={`max-w-xl w-full rounded-3xl border p-6 shadow-2xl space-y-5 ${
                darkMode
                  ? "bg-slate-900 border-white/15 text-white"
                  : "bg-white border-violet-100 text-slate-900"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-extrabold text-white bg-gradient-to-r from-violet-600 to-cyan-500">
                    {previewResource.category}
                  </span>
                  <h3 className="text-xl font-black mt-3">
                    {previewResource.title}
                  </h3>
                  <p className="text-xs font-bold text-violet-600 dark:text-cyan-400 mt-1">
                    {previewResource.courseCode} • {previewResource.subject} (Semester{" "}
                    {previewResource.semester})
                  </p>
                </div>
                <button
                  onClick={() => setPreviewResource(null)}
                  className="p-2 rounded-xl bg-slate-500/10 hover:bg-rose-500 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                className={`p-4 rounded-2xl border space-y-2 ${
                  darkMode
                    ? "bg-white/5 border-white/10"
                    : "bg-slate-50 border-slate-200/80"
                }`}
              >
                <p className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-500">
                  Syllabus &amp; Document Overview
                </p>
                <p className={`text-sm leading-relaxed ${subText}`}>
                  {previewResource.summary}
                </p>
                <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
                  <span>Format: {previewResource.fileType}</span>
                  <span>•</span>
                  <span>Size: {previewResource.fileSize}</span>
                  <span>•</span>
                  <span>Downloads: {previewResource.downloads.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  onClick={() =>
                    toggleBookmark(previewResource.id, previewResource.title)
                  }
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border flex items-center gap-1.5 ${
                    darkMode
                      ? "bg-white/5 border-white/15"
                      : "bg-slate-100 border-slate-200"
                  }`}
                >
                  <Bookmark className="w-4 h-4 text-amber-500" />
                  {bookmarks.includes(previewResource.id)
                    ? "Saved"
                    : "Save Bookmark"}
                </button>
                <button
                  onClick={() => handleDownloadResource(previewResource)}
                  className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 text-white shadow-lg flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  Download Study Pack
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          FLOATING TOAST NOTIFICATION & SCROLL-TO-TOP
      ===================================================================== */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl p-4 text-white shadow-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 border border-white/20 flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-black">{toast.title}</p>
              <p className="text-white/90 mt-0.5">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 left-5 z-40 p-3 rounded-2xl bg-gradient-to-tr from-fuchsia-600 to-amber-500 text-white shadow-xl hover:scale-110 transition-transform"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}