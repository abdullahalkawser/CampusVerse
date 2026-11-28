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
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Info,
  RefreshCw,
  ShieldCheck,
  Database,
  PieChart as PieChartIcon,
  Activity,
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
 * BUBT ACADEMIC RESOURCE HUB - SINGLE-PAGE PREMIUM SAAS DASHBOARD
 * File: src/app/page.jsx
 * Disclaimer: All statistics, charts, counts, and sample resources are
 * illustrative DEMO DATA for demonstration purposes until connected to live
 * BUBT academic backends.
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
    gradient: "from-cyan-400 via-blue-500 to-indigo-600",
    border: "border-cyan-400/35",
    iconName: "Cpu",
  },
  {
    id: "eee",
    code: "EEE",
    name: "Electrical & Electronic Engineering",
    shortDesc: "Circuits, Power Systems, Control Engineering & VLSI Design",
    semesters: 12,
    resources: 245,
    gradient: "from-amber-400 via-orange-500 to-rose-600",
    border: "border-amber-400/35",
    iconName: "Zap",
  },
  {
    id: "textile",
    code: "Textile",
    name: "Textile Engineering",
    shortDesc: "Yarn Manufacturing, Fabric Engineering, Wet Processing & Apparel",
    semesters: 12,
    resources: 165,
    gradient: "from-fuchsia-400 via-purple-500 to-indigo-600",
    border: "border-fuchsia-400/35",
    iconName: "Scissors",
  },
  {
    id: "bba",
    code: "BBA",
    name: "Business Administration",
    shortDesc: "Finance, Marketing, Human Resource Management & Supply Chain",
    semesters: 12,
    resources: 180,
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    border: "border-emerald-400/35",
    iconName: "Briefcase",
  },
  {
    id: "english",
    code: "English",
    name: "Department of English",
    shortDesc: "Literature, Linguistics, ELT & Applied Cultural Studies",
    semesters: 12,
    resources: 85,
    gradient: "from-pink-400 via-rose-500 to-red-600",
    border: "border-pink-400/35",
    iconName: "Globe",
  },
  {
    id: "economics",
    code: "Economics",
    name: "Department of Economics",
    shortDesc: "Macroeconomics, Econometrics, Development & Monetary Policy",
    semesters: 12,
    resources: 65,
    gradient: "from-violet-400 via-purple-500 to-blue-600",
    border: "border-violet-400/35",
    iconName: "Coins",
  },
  {
    id: "law",
    code: "Law",
    name: "Department of Law & Justice",
    shortDesc: "Constitutional Law, Jurisprudence, Corporate & International Law",
    semesters: 12,
    resources: 55,
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    border: "border-sky-400/35",
    iconName: "Scale",
  },
  {
    id: "others",
    code: "Others",
    name: "Other Interdisciplinary Programs",
    shortDesc: "Mathematics, Statistics, General Education & Foundation Courses",
    semesters: 12,
    resources: 35,
    gradient: "from-teal-400 via-cyan-500 to-violet-600",
    border: "border-teal-400/35",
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
  },
  {
    id: "cse-213",
    code: "CSE 213",
    name: "Object Oriented Programming",
    credits: 3.0,
    resourceCount: 12,
  },
  {
    id: "cse-205",
    code: "CSE 205",
    name: "Discrete Mathematics",
    credits: 3.0,
    resourceCount: 9,
  },
  {
    id: "mat-201",
    code: "MAT 201",
    name: "Coordinate Geometry and Vector Calculus",
    credits: 3.0,
    resourceCount: 7,
  },
  {
    id: "ben-101",
    code: "BEN 101",
    name: "Functional Bengali",
    credits: 2.0,
    resourceCount: 5,
  },
];

const ACADEMIC_MODULES = [
  {
    id: "Lecture Notes",
    title: "Lecture Notes",
    countLabel: "Notes Hub",
    desc: "Structured faculty slide decks, class summaries & topic notes.",
    gradient: "from-cyan-400 to-blue-600",
    border: "border-cyan-400/35",
    iconName: "FileText",
  },
  {
    id: "Books",
    title: "Books",
    countLabel: "Books Hub",
    desc: "Recommended textbooks, reference manuals & reading guides.",
    gradient: "from-violet-400 to-purple-600",
    border: "border-violet-400/35",
    iconName: "BookOpen",
  },
  {
    id: "Assignments",
    title: "Assignments",
    countLabel: "Assignments Hub",
    desc: "Problem sets, coding tasks, submission templates & guides.",
    gradient: "from-emerald-400 to-teal-600",
    border: "border-emerald-400/35",
    iconName: "ClipboardList",
  },
  {
    id: "Lab Reports",
    title: "Lab Reports",
    countLabel: "Lab Hub",
    desc: "Experiment manuals, circuits, code labs & lab reports.",
    gradient: "from-amber-400 to-orange-600",
    border: "border-amber-400/35",
    iconName: "FlaskConical",
  },
  {
    id: "Suggestions",
    title: "Suggestions",
    countLabel: "Suggestions Hub",
    desc: "Exam preparation suggestions, high-yield topics & checklists.",
    gradient: "from-pink-400 to-rose-600",
    border: "border-pink-400/35",
    iconName: "Lightbulb",
  },
  {
    id: "Midterm Questions",
    title: "Midterm Questions",
    countLabel: "Midterm Bank",
    desc: "Previous semester midterm examination papers & mark guides.",
    gradient: "from-sky-400 to-indigo-600",
    border: "border-sky-400/35",
    iconName: "FileQuestion",
  },
  {
    id: "Final Questions",
    title: "Final Questions",
    countLabel: "Final Bank",
    desc: "Semester-end final question papers across core courses.",
    gradient: "from-fuchsia-400 to-purple-700",
    border: "border-fuchsia-400/35",
    iconName: "Award",
  },
  {
    id: "Question Patterns",
    title: "Question Patterns",
    countLabel: "5 Midterm + 5 Final",
    desc: "Blueprint analysis of question structures & mark weights.",
    gradient: "from-indigo-400 via-blue-600 to-cyan-500",
    border: "border-indigo-400/35",
    iconName: "Layers",
  },
];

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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
    fileUrl: null,
    imageUrl: null,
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
      fileUrl: null,
    },
    {
      id: "qp-mid-2",
      qNum: "Question 02",
      subject: "Object Oriented Programming (CSE 213)",
      topic: "Class Encapsulation, Constructor Overloading & Static Members",
      marks: 6,
      bloomLevel: "Apply & Create",
      breakdown: "Part A: UML to Java Class (4 Marks) • Part B: Memory Heap Trace (2 Marks)",
      fileUrl: null,
    },
    {
      id: "qp-mid-3",
      qNum: "Question 03",
      subject: "Discrete Mathematics (CSE 205)",
      topic: "Predicate Logic, Nested Quantifiers & Rules of Inference",
      marks: 6,
      bloomLevel: "Understand & Apply",
      breakdown: "Part A: Validity Proof (3 Marks) • Part B: Contrapositive Proof (3 Marks)",
      fileUrl: null,
    },
    {
      id: "qp-mid-4",
      qNum: "Question 04",
      subject: "Coordinate Geometry & Vector Calculus (MAT 201)",
      topic: "Direction Cosines, Equation of Planes & Angle Between Lines",
      marks: 6,
      bloomLevel: "Apply",
      breakdown: "Part A: Plane Derivation (3 Marks) • Part B: Shortest Distance (3 Marks)",
      fileUrl: null,
    },
    {
      id: "qp-mid-5",
      qNum: "Question 05",
      subject: "Functional Bengali (BEN 101)",
      topic: "প্রমিত বাংলা বানান শুদ্ধিকরণ ও ভাবসম্প্রসারণ",
      marks: 6,
      bloomLevel: "Remember & Analyze",
      breakdown: "Part A: Spelling Correction (3 Marks) • Part B: Amplification (3 Marks)",
      fileUrl: null,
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
      fileUrl: null,
    },
    {
      id: "qp-fin-2",
      qNum: "Question 02",
      subject: "Object Oriented Programming (CSE 213)",
      topic: "Runtime Polymorphism, Multiple Interfaces & Custom Exceptions",
      marks: 8,
      bloomLevel: "Create & Evaluate",
      breakdown: "Part A: Dynamic Dispatch (3 Marks) • Part B: Exception Module (5 Marks)",
      fileUrl: null,
    },
    {
      id: "qp-fin-3",
      qNum: "Question 03",
      subject: "Discrete Mathematics (CSE 205)",
      topic: "Mathematical Induction, Graph Isomorphism & Spanning Trees",
      marks: 8,
      bloomLevel: "Analyze",
      breakdown: "Part A: Strong Induction (4 Marks) • Part B: Kruskal's Algorithm (4 Marks)",
      fileUrl: null,
    },
    {
      id: "qp-fin-4",
      qNum: "Question 04",
      subject: "Coordinate Geometry & Vector Calculus (MAT 201)",
      topic: "Divergence, Curl, Line Integrals & Green's / Stokes' Theorem",
      marks: 8,
      bloomLevel: "Apply & Evaluate",
      breakdown: "Part A: Vector Field Test (3 Marks) • Part B: Theorem Proof (5 Marks)",
      fileUrl: null,
    },
    {
      id: "qp-fin-5",
      qNum: "Question 05",
      subject: "Functional Bengali (BEN 101)",
      topic: "দাপ্তরিক প্রতিবেদন রচনা ও নির্বাচিত সাহিত্য বিশ্লেষণ",
      marks: 8,
      bloomLevel: "Evaluate & Create",
      breakdown: "Part A: Report Drafting (4 Marks) • Part B: Critical Essay (4 Marks)",
      fileUrl: null,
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
  { name: "Books", value: 20, color: "#a855f7" },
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
  { department: "CSE", resources: 420, fill: "#06b6d4" },
  { department: "EEE", resources: 245, fill: "#f59e0b" },
  { department: "BBA", resources: 180, fill: "#10b981" },
  { department: "Textile", resources: 165, fill: "#a855f7" },
  { department: "English", resources: 85, fill: "#ec4899" },
  { department: "Economics", resources: 65, fill: "#6366f1" },
  { department: "Law", resources: 55, fill: "#38bdf8" },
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
  },
  {
    id: "act-2",
    title: "OOP Lab Report uploaded",
    detail: "Lab 03: Multithreaded Producer-Consumer Simulation in Java",
    date: "Nov 26, 2026",
    time: "04:15 PM",
    category: "Lab Reports",
  },
  {
    id: "act-3",
    title: "Discrete Mathematics Book updated",
    detail: "Discrete Mathematics and Its Applications – Rosen Guide",
    date: "Nov 25, 2026",
    time: "01:20 PM",
    category: "Books",
  },
  {
    id: "act-4",
    title: "Midterm Suggestion added",
    detail: "High-Yield Suggestion: Data Structures & Algorithms Fall Archive",
    date: "Nov 24, 2026",
    time: "08:50 PM",
    category: "Suggestions",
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

function AnimatedCounter({ value, duration = 1000 }) {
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

function TiltGlassCard({
  children,
  className = "",
  spotlightColor = "rgba(34, 211, 238, 0.18)",
  onClick,
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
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
        className={`relative overflow-hidden rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-white/10 shadow-xl transition-colors duration-300 ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.opacity,
            background: `radial-gradient(450px circle at ${spotlight.x}% ${spotlight.y}%, ${spotlightColor}, transparent 75%)`,
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

function CustomChartTooltip({ active, payload, label, suffix = "" }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl bg-slate-950/95 backdrop-blur-xl border border-cyan-400/40 p-3 shadow-2xl text-xs">
      <p className="font-bold text-white mb-1.5 border-b border-white/10 pb-1">
        {label}{" "}
        <span className="text-[10px] text-cyan-300 font-normal">(Demo Data)</span>
      </p>
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: entry.color || entry.fill || entry.payload?.color }}
              />
              {entry.name}:
            </span>
            <span className="font-extrabold text-white">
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

  const [activeNav, setActiveNav] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [selectedDepartment, setSelectedDepartment] = useState("CSE");
  const [selectedSemester, setSelectedSemester] = useState(3);
  const [selectedSubject, setSelectedSubject] = useState("ALL");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(9);

  const [questionTab, setQuestionTab] = useState("MIDTERM");
  const [growthMonthFilter, setGrowthMonthFilter] = useState("ALL");
  const [downloadMonthFilter, setDownloadMonthFilter] = useState("ALL");
  const [activityFilter, setActivityFilter] = useState("7 Days");

  const [bookmarks, setBookmarks] = useState(["res-101", "res-106"]);
  const [recentlyViewed, setRecentlyViewed] = useState(["res-101", "res-114"]);

  const [previewResource, setPreviewResource] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setMounted(true);
    try {
      const savedBookmarks = localStorage.getItem("bubt_hub_bookmarks");
      const savedViewed = localStorage.getItem("bubt_hub_recent");
      if (savedBookmarks) {
        const parsed = JSON.parse(savedBookmarks);
        if (Array.isArray(parsed)) setBookmarks(parsed);
      }
      if (savedViewed) {
        const parsedViewed = JSON.parse(savedViewed);
        if (Array.isArray(parsedViewed)) setRecentlyViewed(parsedViewed);
      }
    } catch {
      // Ignore storage restrictions
    }

    const handleScroll = () => setShowScrollTop(window.scrollY > 420);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("bubt_hub_bookmarks", JSON.stringify(bookmarks));
    } catch {
      // Ignore storage restrictions
    }
  }, [bookmarks, mounted]);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("bubt_hub_recent", JSON.stringify(recentlyViewed));
    } catch {
      // Ignore storage restrictions
    }
  }, [recentlyViewed, mounted]);

  const triggerToast = (title, message, type = "info") => {
    setToast({ id: Date.now(), title, message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(timer);
  }, [toast]);

  const navigateToSection = (sectionId, navKey = sectionId) => {
    setActiveNav(navKey);
    setMobileDrawerOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleSelectDepartment = (deptCode, scrollTarget = "dept-semester-bundle") => {
    setSelectedDepartment(deptCode);
    setSelectedSubject("ALL");
    setSelectedCategory("ALL");
    setVisibleCount(9);
    navigateToSection(scrollTarget, "departments");
    triggerToast(
      `${deptCode} Department Selected`,
      `Showing Notes, Suggestions, Books, Assignments, Labs & Questions for ${deptCode} (Semester ${selectedSemester}).`,
      "success"
    );
  };

  const handleSelectSemester = (semNum, scrollTarget = "dept-semester-bundle") => {
    setSelectedSemester(semNum);
    setSelectedSubject("ALL");
    setSelectedCategory("ALL");
    setVisibleCount(9);
    navigateToSection(scrollTarget, "semesters");
    triggerToast(
      `${selectedDepartment} • Semester ${semNum}`,
      `Loaded Notes, Suggestions, Books, Assignments & Questions for Semester ${semNum}.`,
      "info"
    );
  };

  const handlePreview = (resource) => {
    setPreviewResource(resource);
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== resource.id);
      return [resource.id, ...filtered].slice(0, 6);
    });
  };

  const handleDownload = (resource) => {
    if (resource?.fileUrl) {
      window.open(resource.fileUrl, "_blank", "noopener,noreferrer");
      triggerToast("Download Started", `Opening ${resource.title}.`, "success");
    } else {
      triggerToast(
        "Demo File Not Connected",
        `"${resource.title}" is a sample demo resource. Connect a real file URL to download.`,
        "warning"
      );
    }
  };

  const toggleBookmark = (resource) => {
    setBookmarks((prev) => {
      const exists = prev.includes(resource.id);
      if (exists) {
        triggerToast("Bookmark Removed", `Removed "${resource.title}".`, "info");
        return prev.filter((id) => id !== resource.id);
      }
      triggerToast("Saved to Bookmarks", `Added "${resource.title}".`, "success");
      return [resource.id, ...prev];
    });
  };

  const activeDeptObj = useMemo(
    () => DEPARTMENTS.find((d) => d.code === selectedDepartment) || DEPARTMENTS[0],
    [selectedDepartment]
  );

  const contextResources = useMemo(
    () => buildResourcesForDeptAndSemester(selectedDepartment, selectedSemester),
    [selectedDepartment, selectedSemester]
  );

  const bundleCounts = useMemo(() => {
    const countCat = (cat) =>
      contextResources.filter((r) => r.category === cat).length;
    return {
      notes: countCat("Lecture Notes"),
      books: countCat("Books"),
      suggestions: countCat("Suggestions"),
      assignments: countCat("Assignments"),
      labs: countCat("Lab Reports"),
    };
  }, [contextResources]);

  const filteredResources = useMemo(() => {
    return contextResources
      .filter((item) => {
        const matchesSearch =
          !searchQuery.trim() ||
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesSubject =
          selectedSubject === "ALL" || item.subject === selectedSubject;

        const matchesCategory =
          selectedCategory === "ALL" || item.category === selectedCategory;

        return matchesSearch && matchesSubject && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === "newest")
          return new Date(b.uploadDate) - new Date(a.uploadDate);
        if (sortBy === "oldest")
          return new Date(a.uploadDate) - new Date(b.uploadDate);
        if (sortBy === "popular") return b.downloads - a.downloads;
        return 0;
      });
  }, [contextResources, searchQuery, selectedSubject, selectedCategory, sortBy]);

  const displayedResources = useMemo(
    () => filteredResources.slice(0, visibleCount),
    [filteredResources, visibleCount]
  );

  const filteredGrowthData = useMemo(() => {
    if (growthMonthFilter === "ALL") return GROWTH_DATA;
    if (growthMonthFilter === "H1") return GROWTH_DATA.slice(0, 6);
    if (growthMonthFilter === "H2") return GROWTH_DATA.slice(6, 12);
    return GROWTH_DATA;
  }, [growthMonthFilter]);

  const filteredDownloadData = useMemo(() => {
    if (downloadMonthFilter === "ALL") return DOWNLOAD_MONTHLY_DATA;
    if (downloadMonthFilter === "Q1") return DOWNLOAD_MONTHLY_DATA.slice(0, 3);
    if (downloadMonthFilter === "Q2") return DOWNLOAD_MONTHLY_DATA.slice(3, 6);
    if (downloadMonthFilter === "Q3") return DOWNLOAD_MONTHLY_DATA.slice(6, 9);
    if (downloadMonthFilter === "Q4") return DOWNLOAD_MONTHLY_DATA.slice(9, 12);
    return DOWNLOAD_MONTHLY_DATA;
  }, [downloadMonthFilter]);

  const bookmarkedItems = useMemo(
    () => BASE_CSE_SEM3_RESOURCES.filter((item) => bookmarks.includes(item.id)),
    [bookmarks]
  );

  const SIDEBAR_ITEMS = [
    { key: "overview", label: "Dashboard Overview", icon: LayoutDashboard, targetId: "dashboard-overview" },
    { key: "departments", label: "8 Departments", icon: Building2, targetId: "department-explorer" },
    { key: "bundle", label: "Dept & Sem Hub", icon: Layers, targetId: "dept-semester-bundle" },
    { key: "semesters", label: "12 Semesters", icon: CalendarDays, targetId: "semester-explorer" },
    { key: "notes", label: "Lecture Notes", icon: FileText, categoryFilter: "Lecture Notes" },
    { key: "suggestions", label: "Suggestions", icon: Lightbulb, categoryFilter: "Suggestions" },
    { key: "books", label: "Books", icon: BookOpen, categoryFilter: "Books" },
    { key: "assignments", label: "Assignments", icon: ClipboardList, categoryFilter: "Assignments" },
    { key: "labs", label: "Lab Reports", icon: FlaskConical, categoryFilter: "Lab Reports" },
    { key: "patterns", label: "Question Patterns", icon: ShieldCheck, targetId: "question-pattern-center" },
    { key: "analytics", label: "Analytics", icon: BarChart3, targetId: "analytics-dashboard" },
    { key: "bookmarks", label: "Bookmarks", icon: Bookmark, targetId: "bookmarks-section", badge: mounted ? bookmarks.length : 2 },
  ];

  const TOP_STATS = [
    { title: "Total Departments", value: 8, trend: "All Active", icon: Building2, gradient: "from-cyan-400 to-blue-600" },
    { title: "Total Semesters", value: 96, trend: "12 / Dept", icon: CalendarDays, gradient: "from-violet-400 to-purple-600" },
    { title: "Total Subjects", value: 480, trend: "+14.2%", icon: GraduationCap, gradient: "from-indigo-400 to-blue-600" },
    { title: "Total Resources", value: 1250, trend: "+22.8%", icon: Layers, gradient: "from-emerald-400 to-teal-600" },
    { title: "Total Notes", value: 250, trend: "+18.4%", icon: FileText, gradient: "from-sky-400 to-cyan-600" },
    { title: "Total Books", value: 180, trend: "+12.5%", icon: BookOpen, gradient: "from-fuchsia-400 to-pink-600" },
    { title: "Total Downloads", value: 8450, trend: "+31.6%", icon: Download, gradient: "from-amber-400 to-orange-600" },
    { title: "Total Bookmarks", value: mounted ? bookmarks.length : 2, trend: "Saved Live", icon: Bookmark, gradient: "from-rose-400 to-pink-600" },
  ];

  return (
    <div className="min-h-screen bg-[#040814] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-100 overflow-x-hidden font-sans">
      {/* Vibrant Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(34,211,238,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.16) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-32 -left-24 w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-[135px]" />
        <div className="absolute top-1/3 -right-32 w-[520px] h-[520px] rounded-full bg-fuchsia-600/20 blur-[145px]" />
        <div className="absolute bottom-0 left-1/3 w-[460px] h-[460px] rounded-full bg-indigo-600/20 blur-[135px]" />
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-[calc(100vw-3rem)] rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-cyan-400/40 p-4 shadow-2xl"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 p-2 rounded-xl bg-cyan-500/20 text-cyan-300">
                {toast.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : toast.type === "warning" ? (
                  <AlertCircle className="w-5 h-5" />
                ) : (
                  <Info className="w-5 h-5" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">{toast.title}</p>
                <p className="text-xs text-slate-300 mt-0.5">{toast.message}</p>
              </div>
              <button
                onClick={() => setToast(null)}
                aria-label="Close toast"
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen hidden lg:flex flex-col bg-slate-950/90 backdrop-blur-2xl border-r border-white/10 transition-all duration-300 ${
          sidebarCollapsed ? "w-20" : "w-68"
        }`}
      >
        <div className="h-18 px-4 flex items-center justify-between border-b border-white/10">
          <button
            onClick={() => navigateToSection("dashboard-overview", "overview")}
            className="flex items-center gap-3 text-left overflow-hidden cursor-pointer"
          >
            <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            {!sidebarCollapsed && (
              <div className="truncate">
                <div className="font-bold text-sm text-white">BUBT Academic Hub</div>
                <div className="text-[10px] text-cyan-300 uppercase tracking-wider">
                  Learn • Explore • Achieve
                </div>
              </div>
            )}
          </button>
          <button
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label="Toggle sidebar width"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  if (item.categoryFilter) {
                    setSelectedCategory(item.categoryFilter);
                    navigateToSection("dept-semester-bundle", item.key);
                  } else {
                    navigateToSection(item.targetId, item.key);
                  }
                }}
                className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "text-white bg-gradient-to-r from-cyan-500/25 via-blue-600/20 to-fuchsia-600/25 border border-cyan-400/40"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
                {!sidebarCollapsed && (
                  <span className="flex-1 text-left truncate">{item.label}</span>
                )}
                {!sidebarCollapsed && item.badge !== undefined && (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-cyan-500/20 text-cyan-300">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {!sidebarCollapsed && (
          <div className="p-3 border-t border-white/10">
            <div className="rounded-xl bg-gradient-to-r from-cyan-950/60 to-fuchsia-950/60 border border-cyan-500/25 p-3 text-[11px] text-slate-300">
              <div className="flex items-center gap-1.5 text-cyan-300 font-semibold">
                <Database className="w-3.5 h-3.5" />
                <span>Illustrative Demo Data</span>
              </div>
              <p className="mt-1 text-slate-400">
                Select any Department or Semester to load Notes, Suggestions, Books &amp; Assignments.
              </p>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              className="fixed top-0 left-0 z-50 h-screen w-72 bg-slate-950/95 border-r border-white/10 p-4 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-bold text-sm text-white">BUBT Academic Hub</span>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="p-2 rounded-lg bg-white/5 text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-4 space-y-1 overflow-y-auto">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.key}
                      onClick={() => {
                        setMobileDrawerOpen(false);
                        if (item.categoryFilter) {
                          setSelectedCategory(item.categoryFilter);
                          navigateToSection("dept-semester-bundle", item.key);
                        } else {
                          navigateToSection(item.targetId, item.key);
                        }
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10"
                    >
                      <Icon className="w-4 h-4 text-cyan-400" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Wrapper */}
      <div
        className={`relative z-10 transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-68"
        }`}
      >
        {/* Sticky Navbar */}
        <header className="sticky top-0 z-30 h-18 bg-slate-950/80 backdrop-blur-2xl border-b border-white/10 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
              <span className="font-semibold text-white">BUBT Hub</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-cyan-300 font-bold">{selectedDepartment}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="px-2 py-0.5 rounded-md bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30 font-semibold">
                Sem {selectedSemester}
              </span>
            </div>
          </div>

          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes, books, suggestions..."
                aria-label="Search resources"
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white/[0.06] border border-white/10 focus:border-cyan-400/50 text-xs text-white placeholder:text-slate-400 outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <select
              aria-label="Department quick select"
              value={selectedDepartment}
              onChange={(e) => handleSelectDepartment(e.target.value, "dept-semester-bundle")}
              className="hidden sm:block px-2.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-medium text-slate-200 outline-none cursor-pointer"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.code} className="bg-slate-900">
                  {d.code}
                </option>
              ))}
            </select>

            <select
              aria-label="Semester quick select"
              value={selectedSemester}
              onChange={(e) => handleSelectSemester(Number(e.target.value), "dept-semester-bundle")}
              className="px-2.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-medium text-slate-200 outline-none cursor-pointer"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((num) => (
                <option key={num} value={num} className="bg-slate-900">
                  Sem {num}
                </option>
              ))}
            </select>

            <div className="relative">
              <button
                onClick={() => setNotificationsOpen((prev) => !prev)}
                aria-label="Notifications"
                className="relative p-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200 cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400" />
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-slate-950 border border-white/15 p-3 shadow-2xl z-50 space-y-2">
                  <div className="text-xs font-bold text-white border-b border-white/10 pb-1.5">
                    Recent Updates (Demo)
                  </div>
                  {RECENT_ACTIVITIES.slice(0, 3).map((act) => (
                    <div key={act.id} className="p-2 rounded-xl bg-white/[0.04] text-xs">
                      <p className="font-semibold text-white">{act.title}</p>
                      <p className="text-[10px] text-cyan-400 mt-0.5">{act.date}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>
        

        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-12 max-w-[1600px] mx-auto">
          {/* ================================================================
              1. DASHBOARD OVERVIEW HERO + 8 STATS CARDS
          ================================================================ */}
          <section id="dashboard-overview" className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/95 via-[#0d1838]/95 to-fuchsia-950/75 border border-white/15 p-5 sm:p-8 shadow-2xl">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500" />
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-400/35">
                      Department: {selectedDepartment}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-400/35">
                      Semester: {selectedSemester}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      Illustrative Demo Data
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-fuchsia-200 bg-clip-text text-transparent">
                    Welcome to BUBT Academic Hub
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Bangladesh University of Business and Technology (BUBT) — Learn • Explore • Download • Achieve. Niche <strong>8-ta Department</strong> dewa ache; je kono department click korle sei department-er <strong>Note, Suggestion, Book, Assignment, Lab</strong> o <strong>12 Semesters</strong> dekhabe.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      onClick={() => navigateToSection("department-explorer", "departments")}
                      className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 shadow-lg flex items-center gap-2 cursor-pointer"
                    >
                      <Building2 className="w-4 h-4" />
                      Explore 8 Departments
                    </button>
                    <button
                      onClick={() => navigateToSection("analytics-dashboard", "analytics")}
                      className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-cyan-200 bg-white/[0.06] hover:bg-white/10 border border-white/15 flex items-center gap-2 cursor-pointer"
                    >
                      <BarChart3 className="w-4 h-4 text-cyan-400" />
                      View Analytics Charts
                    </button>
                  </div>
                </div>

                {/* Colorful 3D Summary Card */}
                <div
                  className="w-full lg:w-72 h-44 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-indigo-600/20 to-fuchsia-600/25 border border-cyan-400/35 p-5 flex flex-col justify-between shrink-0"
                  style={{ perspective: 900 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-300">
                      {activeDeptObj.code} • SEM {selectedSemester}
                    </span>
                    <Sparkles className="w-4 h-4 text-fuchsia-300" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white line-clamp-1">
                      {activeDeptObj.name}
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      {contextResources.length} sample items across Notes, Suggestions, Books &amp; Assignments.
                    </p>
                  </div>
                  <div className="text-[11px] text-emerald-300 font-semibold">
                    12 Semesters Ready
                  </div>
                </div>
              </div>
            </div>

            {/* 8 Colorful Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {TOP_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <TiltGlassCard key={stat.title} className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-slate-400">{stat.title}</p>
                        <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                          <AnimatedCounter value={stat.value} />
                        </div>
                      </div>
                      <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.gradient} text-white shadow-lg`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1 text-cyan-300 font-semibold">
                        <TrendingUp className="w-3 h-3" /> {stat.trend}
                      </span>
                      <span className="text-slate-500">Demo Data</span>
                    </div>
                  </TiltGlassCard>
                );
              })}
            </div>
          </section>
               <section id="analytics-dashboard" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                  <BarChart3 className="w-4 h-4" />
                  Colorful Multi-Chart Analytics Suite
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  Analytics &amp; Statistics
                </h2>
              </div>
              <span className="text-xs px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 self-start sm:self-auto">
                All charts display illustrative DEMO DATA
              </span>
            </div>

            {/* Row 1: Line Chart (Academic Resource Growth) + Bar Chart (Monthly Download Analytics) */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Line Chart */}
              <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#0b1838]/85 to-indigo-950/75 border border-cyan-500/25 p-5 sm:p-6 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-cyan-400" />
                      Academic Resource Growth (Line Chart)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Monthly growth of Notes, Books, Assignments &amp; Lab Reports (Demo)
                    </p>
                  </div>
                  <select
                    aria-label="Growth period filter"
                    value={growthMonthFilter}
                    onChange={(e) => setGrowthMonthFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white/[0.07] border border-white/15 text-xs text-slate-200 outline-none cursor-pointer"
                  >
                    <option value="ALL" className="bg-slate-900">Jan – Dec</option>
                    <option value="H1" className="bg-slate-900">Jan – Jun</option>
                    <option value="H2" className="bg-slate-900">Jul – Dec</option>
                  </select>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={filteredGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                      <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomChartTooltip />} />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                      <Line type="monotone" dataKey="Notes" stroke="#22d3ee" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="Books" stroke="#c084fc" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="Assignments" stroke="#34d399" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="LabReports" name="Lab Reports" stroke="#fbbf24" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#151238]/85 to-fuchsia-950/75 border border-fuchsia-500/25 p-5 sm:p-6 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-fuchsia-400" />
                      Monthly Download Analytics (Bar Chart)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Notes, Books, Assignment &amp; Lab Report downloads (Demo)
                    </p>
                  </div>
                  <select
                    aria-label="Download quarter filter"
                    value={downloadMonthFilter}
                    onChange={(e) => setDownloadMonthFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white/[0.07] border border-white/15 text-xs text-slate-200 outline-none cursor-pointer"
                  >
                    <option value="ALL" className="bg-slate-900">All Months</option>
                    <option value="Q1" className="bg-slate-900">Q1 (Jan–Mar)</option>
                    <option value="Q2" className="bg-slate-900">Q2 (Apr–Jun)</option>
                    <option value="Q3" className="bg-slate-900">Q3 (Jul–Sep)</option>
                    <option value="Q4" className="bg-slate-900">Q4 (Oct–Dec)</option>
                  </select>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filteredDownloadData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                      <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomChartTooltip />} />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                      <Bar dataKey="Notes" fill="#22d3ee" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="Books" fill="#c084fc" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="Assignments" fill="#34d399" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="LabReports" name="Lab Reports" fill="#fbbf24" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Row 2: Colorful Donut / Pie Chart + Semester-Wise Stacked Bar Chart */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* Pie / Donut Chart */}
              <div className="xl:col-span-5 rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#0c1a3a]/85 to-emerald-950/60 border border-emerald-500/25 p-5 sm:p-6 shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                    <PieChartIcon className="w-4 h-4 text-emerald-400" />
                    Resource Distribution (Pie / Donut)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Notes 35%, Books 20%, Questions 15%, Assignments 12%, Labs 10%, Suggestions 8% (Demo)
                  </p>
                </div>

                <div className="relative h-64 w-full my-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={DISTRIBUTION_DATA}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={58}
                        outerRadius={92}
                        paddingAngle={4}
                      >
                        {DISTRIBUTION_DATA.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomChartTooltip suffix="%" />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-extrabold text-white">1,250</span>
                    <span className="text-[11px] text-cyan-300 font-semibold">Demo Total</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                  {DISTRIBUTION_DATA.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs"
                    >
                      <span className="flex items-center gap-1.5 text-slate-200 truncate">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.name}
                      </span>
                      <span className="font-bold text-white ml-1">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Semester-Wise Bar Chart (Sem 1 - Sem 12) */}
              <div className="xl:col-span-7 rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#121638]/85 to-violet-950/70 border border-violet-500/25 p-5 sm:p-6 shadow-xl">
                <div className="mb-4">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Semester-Wise Resource Distribution (Sem 1 – Sem 12)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Comparative distribution across all 12 semesters (Demo Data)
                  </p>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SEMESTER_ANALYTICS_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                      <XAxis dataKey="semester" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomChartTooltip />} />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                      <Bar dataKey="Notes" stackId="sem" fill="#22d3ee" />
                      <Bar dataKey="Books" stackId="sem" fill="#c084fc" />
                      <Bar dataKey="Assignments" stackId="sem" fill="#34d399" />
                      <Bar dataKey="LabReports" name="Lab Reports" stackId="sem" fill="#fbbf24" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Row 3: Department Horizontal Bar Chart + Download Activity Area Chart */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#0c1836]/85 to-blue-950/75 border border-blue-500/25 p-5 sm:p-6 shadow-xl">
                <div className="mb-4">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Department Resource Analytics (8 Departments)
                  </h3>
                  <p className="text-xs text-slate-400">
                    CSE, EEE, BBA, Textile, English, Economics, Law &amp; Others (Demo Data)
                  </p>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={DEPARTMENT_ANALYTICS_DATA}
                      layout="vertical"
                      margin={{ left: 10, right: 16 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" horizontal={false} />
                      <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis dataKey="department" type="category" stroke="#e2e8f0" fontSize={11} width={76} tickLine={false} />
                      <Tooltip content={<CustomChartTooltip />} />
                      <Bar dataKey="resources" name="Resources" radius={[0, 8, 8, 0]}>
                        {DEPARTMENT_ANALYTICS_DATA.map((entry, idx) => (
                          <Cell key={idx} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#151238]/85 to-amber-950/60 border border-amber-500/25 p-5 sm:p-6 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                      <Activity className="w-4 h-4 text-amber-400" />
                      Download Activity Area Chart
                    </h3>
                    <p className="text-xs text-slate-400">
                      Filter by Today, 7 Days, 30 Days or 12 Months (Demo Data)
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-white/[0.06] border border-white/10">
                    {["Today", "7 Days", "30 Days", "12 Months"].map((tf) => (
                      <button
                        key={tf}
                        onClick={() => setActivityFilter(tf)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                          activityFilter === tf
                            ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={DOWNLOAD_ACTIVITY_BY_FILTER[activityFilter]}>
                      <defs>
                        <linearGradient id="bubtAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.5} />
                          <stop offset="55%" stopColor="#a855f7" stopOpacity={0.22} />
                          <stop offset="95%" stopColor="#ec4899" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                      <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomChartTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="downloads"
                        name="Downloads"
                        stroke="#22d3ee"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#bubtAreaGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </section>
          

          {/* ================================================================
              2. 8 ACADEMIC DEPARTMENTS SECTION (PLACED RIGHT AFTER DASHBOARD)
          ================================================================ */}
          <section id="department-explorer" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                  <Building2 className="w-4 h-4" />
                  Step 1 • Choose Department
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  8 Academic Departments
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                Je kono department click korle sei department-er Note, Suggestion, Book, Assignment o Semester load hobe
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DEPARTMENTS.map((dept) => {
                const isSelected = selectedDepartment === dept.code;
                return (
                  <TiltGlassCard
                    key={dept.id}
                    onClick={() => handleSelectDepartment(dept.code, "dept-semester-bundle")}
                    className={`p-5 cursor-pointer group ${
                      isSelected
                        ? "border-cyan-400 ring-2 ring-cyan-400/35"
                        : dept.border
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`p-3 rounded-2xl bg-gradient-to-br ${dept.gradient} text-white shadow-lg group-hover:scale-110 transition-transform`}
                      >
                        {renderDynamicIcon(dept.iconName, "w-5 h-5")}
                      </div>
                      {isSelected && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <div className="mt-4">
                      <div className="text-xs font-bold text-cyan-300">{dept.code}</div>
                      <h3 className="text-base font-bold text-white mt-0.5 line-clamp-1">
                        {dept.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">
                        {dept.shortDesc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="text-slate-300">
                        <strong>12</strong> Semesters
                      </span>
                      <span className="text-cyan-300 font-semibold">
                        {dept.resources} Demo Files
                      </span>
                    </div>

                    <button
                      type="button"
                      className={`mt-4 w-full py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r ${dept.gradient} flex items-center justify-center gap-1.5`}
                    >
                      Open {dept.code} Hub <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </TiltGlassCard>
                );
              })}
            </div>
          </section>

          {/* ================================================================
              3. SELECTED DEPARTMENT & SEMESTER HUB (NOTES, SUGGESTIONS, BOOKS,
                 ASSIGNMENTS, LAB REPORTS & QUESTIONS)
          ================================================================ */}
          <section
            id="dept-semester-bundle"
            className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#0c1838]/90 to-indigo-950/85 border border-cyan-500/30 p-5 sm:p-7 shadow-2xl space-y-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                    {activeDeptObj.code} • SEMESTER {selectedSemester}
                  </span>
                  <span className="text-xs text-slate-400">{activeDeptObj.name}</span>
                </div>
                <h2 className="text-xl sm:text-3xl font-bold text-white mt-2">
                  {activeDeptObj.code} Semester {selectedSemester} — Notes, Suggestions, Books &amp; Assignments
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Nicher category ba semester select korle sathe sathei oi department/semester-er sob items update hoye jay.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-400">
                  Select Semester (1–12):
                </div>
                <div className="flex flex-wrap gap-1.5 max-w-md">
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((semNum) => (
                    <button
                      key={semNum}
                      onClick={() => handleSelectSemester(semNum, "dept-semester-bundle")}
                      className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedSemester === semNum
                          ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 shadow-md"
                          : "bg-white/[0.06] text-slate-300 hover:bg-white/15 border border-white/10"
                      }`}
                    >
                      {semNum}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Category Cards: All, Notes, Suggestions, Books, Assignments, Lab Reports */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: "All Items", cat: "ALL", count: contextResources.length, icon: Layers, grad: "from-cyan-400 to-blue-600" },
                { label: "Lecture Notes", cat: "Lecture Notes", count: bundleCounts.notes, icon: FileText, grad: "from-sky-400 to-cyan-600" },
                { label: "Suggestions", cat: "Suggestions", count: bundleCounts.suggestions, icon: Lightbulb, grad: "from-pink-400 to-rose-600" },
                { label: "Books", cat: "Books", count: bundleCounts.books, icon: BookOpen, grad: "from-violet-400 to-purple-600" },
                { label: "Assignments", cat: "Assignments", count: bundleCounts.assignments, icon: ClipboardList, grad: "from-emerald-400 to-teal-600" },
                { label: "Lab Reports", cat: "Lab Reports", count: bundleCounts.labs, icon: FlaskConical, grad: "from-amber-400 to-orange-600" },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = selectedCategory === tab.cat;
                return (
                  <button
                    key={tab.cat}
                    onClick={() => {
                      setSelectedCategory(tab.cat);
                      setVisibleCount(9);
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? "bg-cyan-500/20 border-cyan-400 text-white shadow-lg"
                        : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`p-1.5 rounded-lg bg-gradient-to-br ${tab.grad} text-white`}>
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs font-extrabold text-cyan-300">{tab.count}</span>
                    </div>
                    <div className="text-xs font-bold mt-2.5 truncate">{tab.label}</div>
                  </button>
                );
              })}
            </div>

            {/* CSE Semester 3 Subject Filter Strip */}
            {selectedDepartment === "CSE" && selectedSemester === 3 && (
              <div className="rounded-2xl bg-slate-950/65 border border-white/10 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-cyan-300">
                    CSE 3rd Semester Subjects (Filter by Subject):
                  </span>
                  {selectedSubject !== "ALL" && (
                    <button
                      onClick={() => setSelectedSubject("ALL")}
                      className="text-xs text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" /> Show All Subjects
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {CSE_SEMESTER_3_SUBJECTS.map((subj) => {
                    const active = selectedSubject === subj.name;
                    return (
                      <button
                        key={subj.id}
                        onClick={() => setSelectedSubject(active ? "ALL" : subj.name)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? "bg-cyan-400 text-slate-950 border-cyan-300"
                            : "bg-white/[0.05] text-slate-200 border-white/10 hover:border-cyan-400/40"
                        }`}
                      >
                        {subj.code}: {subj.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-400">
                Showing <strong className="text-white">{displayedResources.length}</strong> of{" "}
                <strong className="text-white">{filteredResources.length}</strong> demo resources
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Sort resources"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-slate-200 outline-none cursor-pointer"
                >
                  <option value="newest" className="bg-slate-900">Newest First</option>
                  <option value="oldest" className="bg-slate-900">Oldest First</option>
                  <option value="popular" className="bg-slate-900">Most Popular</option>
                </select>

                <div className="flex items-center p-1 rounded-xl bg-white/[0.06] border border-white/10">
                  <button
                    onClick={() => setViewMode("grid")}
                    aria-label="Grid view"
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      viewMode === "grid" ? "bg-cyan-400 text-slate-950" : "text-slate-400"
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    aria-label="List view"
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      viewMode === "list" ? "bg-cyan-400 text-slate-950" : "text-slate-400"
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {displayedResources.length === 0 ? (
              <div className="rounded-2xl bg-slate-950/60 border border-white/10 p-8 text-center space-y-2">
                <p className="text-sm font-bold text-white">No resources match current filter</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedSubject("ALL");
                    setSelectedCategory("ALL");
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-slate-950 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {displayedResources.map((res) => {
                  const isBookmarked = bookmarks.includes(res.id);
                  return (
                    <TiltGlassCard key={res.id} className="p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                            {res.category}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {res.fileType} • {res.fileSize}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-white mt-3">
                          {res.title}
                        </h3>
                        <p className="text-xs text-fuchsia-300 mt-1">
                          {res.courseCode} • {res.subject}
                        </p>
                        <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                          {res.summary}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
                        <button
                          onClick={() => handlePreview(res)}
                          className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-white/[0.07] hover:bg-cyan-500/20 text-white flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-cyan-400" /> Preview
                        </button>
                        <button
                          onClick={() => handleDownload(res)}
                          className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" /> Download
                        </button>
                        <button
                          onClick={() => toggleBookmark(res)}
                          aria-label="Bookmark"
                          className={`p-2 rounded-xl border cursor-pointer ${
                            isBookmarked
                              ? "bg-amber-500/20 border-amber-400/40 text-amber-300"
                              : "bg-white/[0.06] border-white/10 text-slate-400"
                          }`}
                        >
                          <Bookmark className="w-4 h-4" />
                        </button>
                      </div>
                    </TiltGlassCard>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2.5">
                {displayedResources.map((res) => (
                  <div
                    key={res.id}
                    className="rounded-2xl bg-slate-950/70 border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300">
                        {res.category}
                      </span>
                      <h4 className="text-sm font-bold text-white mt-1">{res.title}</h4>
                      <p className="text-xs text-slate-400">
                        {res.courseCode} • {res.subject} ({res.fileSize})
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handlePreview(res)}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 text-white cursor-pointer"
                      >
                        Preview
                      </button>
                      <button
                        onClick={() => handleDownload(res)}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-400 text-slate-950 cursor-pointer"
                      >
                        Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ================================================================
              4. 12 SEMESTERS GRID
          ================================================================ */}
          <section id="semester-explorer" className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-fuchsia-400 uppercase tracking-wider">
                <CalendarDays className="w-4 h-4" />
                Step 2 • Semester Matrix (1–12)
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                {activeDeptObj.code} — All 12 Semesters
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {Array.from({ length: 12 }, (_, idx) => idx + 1).map((semNum) => {
                const isCseCurrent = selectedDepartment === "CSE" && semNum === 3;
                const isSelected = selectedSemester === semNum;
                return (
                  <motion.div
                    key={semNum}
                    whileHover={prefersReducedMotion ? {} : { y: -4 }}
                    onClick={() => handleSelectSemester(semNum, "dept-semester-bundle")}
                    className={`rounded-2xl p-4 cursor-pointer transition-all bg-slate-900/75 backdrop-blur-xl border ${
                      isCseCurrent
                        ? "border-cyan-400 ring-2 ring-cyan-400/35"
                        : isSelected
                        ? "border-fuchsia-400/70"
                        : "border-white/10 hover:border-cyan-400/40"
                    }`}
                  >
                    {isCseCurrent && (
                      <span className="inline-block mb-1.5 px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-cyan-400 text-slate-950">
                        CURRENT SEMESTER
                      </span>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/25 to-fuchsia-500/25 border border-cyan-400/35 flex items-center justify-center text-sm font-extrabold text-cyan-300">
                        {semNum}
                      </span>
                      <span className="text-[10px] text-slate-400">7 Types</span>
                    </div>
                    <div className="text-sm font-bold text-white mt-2.5">
                      Semester {semNum}
                    </div>
                    <div className="text-[11px] text-cyan-300 mt-0.5">
                      Notes • Books • Labs
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* ================================================================
              5. EIGHT ACADEMIC RESOURCE MODULES
          ================================================================ */}
          <section id="academic-modules" className="space-y-5">
            <h2 className="text-2xl font-bold text-white">
              Eight Academic Resource Modules
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ACADEMIC_MODULES.map((mod) => (
                <TiltGlassCard
                  key={mod.id}
                  onClick={() => {
                    if (mod.id === "Question Patterns") {
                      navigateToSection("question-pattern-center", "patterns");
                    } else {
                      setSelectedCategory(mod.id);
                      navigateToSection("dept-semester-bundle", "bundle");
                    }
                  }}
                  className={`p-5 cursor-pointer ${mod.border}`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${mod.gradient} text-white shadow-lg`}>
                      {renderDynamicIcon(mod.iconName, "w-5 h-5")}
                    </div>
                    <span className="text-[11px] font-bold text-cyan-300">
                      {mod.countLabel}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-3">{mod.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{mod.desc}</p>
                </TiltGlassCard>
              ))}
            </div>
          </section>

          {/* ================================================================
              6. ENHANCED COLORFUL ANALYTICS & STATISTICS (LINE, BAR, PIE/DONUT,
                 SEMESTER BAR, DEPARTMENT HORIZONTAL BAR & ACTIVITY AREA)
          ================================================================ */}
     

          {/* ================================================================
              7. QUESTION PATTERN CENTER (MIDTERM & FINAL)
          ================================================================ */}
          <section id="question-pattern-center" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-white">
                Question Pattern Center
              </h2>
              <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-white/10">
                {["MIDTERM", "FINAL"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setQuestionTab(tab)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      questionTab === tab
                        ? "bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {QUESTION_PATTERNS[questionTab].map((qp) => (
                <TiltGlassCard key={qp.id} className="p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-cyan-300">
                      <span>{qp.qNum}</span>
                      <span className="text-amber-300">{qp.marks} Marks</span>
                    </div>
                    <p className="text-[11px] text-fuchsia-300 mt-2">{qp.subject}</p>
                    <h3 className="text-sm font-bold text-white mt-1">{qp.topic}</h3>
                    <p className="text-[11px] text-slate-400 mt-1.5">{qp.breakdown}</p>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-white/10 flex gap-2">
                    <button
                      onClick={() =>
                        handlePreview({
                          id: qp.id,
                          title: `${questionTab} — ${qp.qNum}: ${qp.topic}`,
                          subject: qp.subject,
                          courseCode: questionTab,
                          category: "Question Patterns",
                          fileType: "PDF",
                          fileSize: "1.1 MB",
                          uploadDate: "2026-11-26",
                          downloads: 640,
                          fileUrl: qp.fileUrl,
                          imageUrl: null,
                          summary: `${qp.breakdown} | Marks: ${qp.marks}`,
                        })
                      }
                      className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold bg-white/10 text-white cursor-pointer"
                    >
                      Preview
                    </button>
                    <button
                      onClick={() =>
                        handleDownload({ title: `${questionTab} ${qp.qNum}`, fileUrl: qp.fileUrl })
                      }
                      className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold bg-cyan-400 text-slate-950 cursor-pointer"
                    >
                      Download
                    </button>
                  </div>
                </TiltGlassCard>
              ))}
            </div>
          </section>

          {/* ================================================================
              8. BOOKMARKS & RECENT ACTIVITY
          ================================================================ */}
          <section id="bookmarks-section" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-slate-900/70 border border-white/10 p-5 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-amber-400" />
                Saved Bookmarks ({bookmarkedItems.length})
              </h3>
              {bookmarkedItems.length === 0 ? (
                <p className="text-xs text-slate-400">No bookmarked items yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {bookmarkedItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{item.title}</div>
                        <div className="text-[11px] text-cyan-300">
                          {item.courseCode} • {item.category}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleBookmark(item)}
                        className="text-xs text-rose-400 hover:underline shrink-0 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl bg-slate-900/70 border border-white/10 p-5 space-y-4">
              <h3 className="text-lg font-bold text-white">Recent Activity (Demo)</h3>
              <div className="space-y-2.5">
                {RECENT_ACTIVITIES.map((act) => (
                  <div
                    key={act.id}
                    className="p-3 rounded-2xl bg-white/[0.04] border border-white/10"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-cyan-300">{act.category}</span>
                      <span className="text-slate-400">{act.date} • {act.time}</span>
                    </div>
                    <div className="text-xs font-bold text-white mt-1">{act.title}</div>
                    <div className="text-[11px] text-slate-400">{act.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-14 border-t border-white/10 bg-slate-950/90 px-4 sm:px-6 lg:px-8 py-8 text-xs text-slate-400">
          <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="font-bold text-white">BUBT Academic Resource Hub</span> — Learn • Explore • Download • Achieve
            </div>
            <div>
              Designed &amp; Developed by <span className="text-cyan-300 font-semibold">Abdullah Al Kawser</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 left-6 z-40 p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-fuchsia-600 text-white shadow-xl cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Preview Modal */}
      <AnimatePresence>
        {previewResource && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewResource(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-2xl rounded-3xl bg-slate-950 border border-cyan-500/35 p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <span className="text-[11px] font-bold text-cyan-300">
                    {previewResource.department} • Sem {previewResource.semester} • {previewResource.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">{previewResource.title}</h3>
                </div>
                <button
                  onClick={() => setPreviewResource(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-xl bg-white/5 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {previewResource.summary}
              </p>
              <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-3 text-xs text-amber-200">
                Sample demo entry ({previewResource.fileType} • {previewResource.fileSize}). Connect a real file URL to enable live document embedding and download.
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => toggleBookmark(previewResource)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 text-amber-300 cursor-pointer"
                >
                  {bookmarks.includes(previewResource.id) ? "Bookmarked" : "Bookmark"}
                </button>
                <button
                  onClick={() => handleDownload(previewResource)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-slate-950 cursor-pointer"
                >
                  Download
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}