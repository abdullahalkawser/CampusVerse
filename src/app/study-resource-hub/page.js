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
  Building2,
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
  X,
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
  CheckCircle2,
  Database,
  Sun,
  Moon,
  Clock,
  FileCheck2,
  ZoomIn,
  ZoomOut,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  BookMarked,
  Home,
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

/**
 * ============================================================================
 * BUBT ACADEMIC RESOURCE HUB — PROGRESSIVE 3-STAGE MODERN UI EDITION
 * Stage 1: ONLY Departments visible
 * Stage 2: Click Department -> ONLY 12 Semesters visible
 * Stage 3: Click Semester -> All Resources (Books, Notes, Labs, Exams) +
 *          Bottom Statistical Dashboard (5 Interactive Animated Charts)
 * ============================================================================
 */

const DEPARTMENTS = [
  {
    id: "cse",
    code: "CSE",
    name: "Computer Science & Engineering",
    shortDesc: "Algorithms, AI, OOP, Software Systems, Networks & Computing Theory",
    semesters: 12,
    resources: 420,
    gradient: "from-violet-600 via-indigo-600 to-cyan-500",
    softBg: "from-violet-500/20 via-indigo-500/10 to-cyan-500/20",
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
    softBg: "from-amber-500/20 via-orange-500/10 to-rose-500/20",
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
    softBg: "from-fuchsia-500/20 via-pink-500/10 to-rose-500/20",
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
    softBg: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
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
    softBg: "from-rose-500/20 via-pink-500/10 to-amber-500/20",
    badge: "Humanities",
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
    softBg: "from-purple-500/20 via-violet-500/10 to-blue-500/20",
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
    softBg: "from-sky-500/20 via-blue-500/10 to-indigo-500/20",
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
    softBg: "from-teal-500/20 via-cyan-500/10 to-indigo-500/20",
    badge: "Foundation",
    iconName: "GraduationCap",
  },
];

const CSE_SEMESTER_3_SUBJECTS = [
  {
    id: "cse-211",
    code: "CSE 211",
    name: "Data Structures & Algorithms",
    color: "from-violet-500 to-indigo-600",
  },
  {
    id: "cse-213",
    code: "CSE 213",
    name: "Object Oriented Programming",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "cse-205",
    code: "CSE 205",
    name: "Discrete Mathematics",
    color: "from-fuchsia-500 to-pink-600",
  },
  {
    id: "mat-201",
    code: "MAT 201",
    name: "Coordinate Geometry & Vector Calculus",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "ben-101",
    code: "BEN 101",
    name: "Functional Bengali",
    color: "from-amber-500 to-orange-600",
  },
];

const ACADEMIC_MODULES = [
  { id: "ALL", title: "All PDFs", gradient: "from-indigo-600 to-cyan-600", iconName: "Layers" },
  { id: "Books", title: "Books", gradient: "from-violet-600 via-purple-600 to-indigo-600", iconName: "BookOpen" },
  { id: "Lecture Notes", title: "Lecture Notes", gradient: "from-cyan-500 via-sky-500 to-blue-600", iconName: "FileText" },
  { id: "Assignments", title: "Assignments", gradient: "from-emerald-500 via-teal-500 to-green-600", iconName: "ClipboardList" },
  { id: "Lab Reports", title: "Lab Reports", gradient: "from-amber-500 via-orange-500 to-red-500", iconName: "FlaskConical" },
  { id: "Suggestions", title: "Suggestions", gradient: "from-pink-500 via-rose-500 to-fuchsia-600", iconName: "Lightbulb" },
  { id: "Midterm Questions", title: "Midterm Qs", gradient: "from-blue-500 via-indigo-500 to-violet-600", iconName: "FileQuestion" },
  { id: "Final Questions", title: "Final Qs", gradient: "from-fuchsia-500 via-purple-600 to-pink-600", iconName: "Award" },
];

const CATEGORY_STYLES = {
  "Lecture Notes": {
    badge: "from-cyan-500 to-blue-600",
    coverBg: "from-cyan-600 via-sky-700 to-blue-950",
    accentBorder: "border-cyan-400",
    tagText: "LECTURE SLIDES & NOTES",
    previewPages: [
      {
        heading: "Page 1 — Asymptotic Complexity & Recurrences",
        points: [
          "1. Big-O (O), Big-Theta (Θ), and Big-Omega (Ω) formal definitions & proofs",
          "2. Master Theorem cases for Divide-and-Conquer recurrence trees",
          "3. Amortized analysis of dynamic arrays and hash table resizing",
          "4. Worked BUBT classroom examples with step-by-step time complexity",
        ],
      },
      {
        heading: "Page 2 — Balanced Search Trees & Shortest Paths",
        points: [
          "1. AVL Tree balance factors & rotations (LL, RR, LR, RL cases)",
          "2. Breadth-First Search (BFS) & Depth-First Search (DFS) trace tables",
          "3. Dijkstra's Greedy Relaxation algorithm with Priority Queue",
          "4. Bellman-Ford negative weight cycle detection theorem",
        ],
      },
    ],
  },
  Books: {
    badge: "from-violet-600 to-purple-700",
    coverBg: "from-violet-800 via-indigo-900 to-slate-950",
    accentBorder: "border-violet-400",
    tagText: "TEXTBOOK EDITION",
    previewPages: [
      {
        heading: "Chapter 1 — Foundations of Computing & Algorithms",
        points: [
          "Section 1.1: Role of Algorithms in Modern Software Engineering",
          "Section 1.2: Analyzing Control Structures & Loop Invariants",
          "Section 1.3: Designing Recursive & Dynamic Programming Solutions",
          "Includes 45+ end-of-chapter solved exercises for BUBT syllabus",
        ],
      },
      {
        heading: "Chapter 2 — Trees, Heaps & Graph Algorithms",
        points: [
          "Section 2.1: Binary Heaps, Heapify & Priority Queue Operations",
          "Section 2.2: Red-Black Trees & B-Tree Disk Storage Structures",
          "Section 2.3: Minimum Spanning Trees (Kruskal & Prim's Proofs)",
          "Section 2.4: All-Pairs Shortest Paths (Floyd-Warshall Matrix)",
        ],
      },
    ],
  },
  Assignments: {
    badge: "from-emerald-500 to-teal-600",
    coverBg: "from-emerald-600 via-teal-800 to-slate-950",
    accentBorder: "border-emerald-400",
    tagText: "SOLVED ASSIGNMENT",
    previewPages: [
      {
        heading: "Assignment Specification & Problem Statement",
        points: [
          "Task 01: Implement self-balancing AVL Tree insertion & deletion in C++17",
          "Task 02: Benchmark execution runtime against QuickSort on 100,000 nodes",
          "Task 03: Draw memory allocation & pointer rotation state diagrams",
          "Rubric: Code Cleanliness (40%) + Complexity Analysis (30%) + Report (30%)",
        ],
      },
      {
        heading: "Verified Solution & Complexity Benchmark",
        points: [
          "Time Complexity: O(log n) guaranteed worst-case lookup and insertion",
          "Space Complexity: O(n) node storage with 1-byte height balance factor",
          "Sample Console Output verified on GCC 13.2 & BUBT Lab Environment",
          "Includes complete commented source listing & viva preparation notes",
        ],
      },
    ],
  },
  "Lab Reports": {
    badge: "from-amber-500 to-orange-600",
    coverBg: "from-amber-600 via-orange-800 to-slate-950",
    accentBorder: "border-amber-400",
    tagText: "LAB MANUAL & REPORT",
    previewPages: [
      {
        heading: "Lab Experiment — Objective, Theory & Pseudocode",
        points: [
          "Experiment Title: Shortest Path Routing using Dijkstra & Prim's MST",
          "Lab Equipment: Ubuntu Linux, GCC / OpenJDK 21, Graph Visualizer",
          "Algorithm Pseudocode with step-by-step distance relaxation matrix",
          "Adjacency List vs Adjacency Matrix memory comparison table",
        ],
      },
      {
        heading: "Verified Lab Output & Viva Questions",
        points: [
          "Input Graph: 6 Vertices, 9 Weighted Directed Edges (verified trace)",
          "Final Shortest Path Tree & Minimum Cost Output Screenshot",
          "Post-Lab Discussion: Why Dijkstra fails on negative edge weights",
          "Top 10 Lab Viva Questions with concise examiner-ready answers",
        ],
      },
    ],
  },
  Suggestions: {
    badge: "from-pink-500 to-rose-600",
    coverBg: "from-pink-600 via-rose-800 to-slate-950",
    accentBorder: "border-pink-400",
    tagText: "EXAM FINAL SUGGESTION",
    previewPages: [
      {
        heading: "High-Yield Exam Topics (95% Common Guarantee)",
        points: [
          "Topic 01: Binary Tree Reconstruction from Inorder + Preorder Traversal",
          "Topic 02: Hash Table Collision Resolution (Linear Probing & Chaining)",
          "Topic 03: Infix to Postfix Stack Conversion & Evaluation Dry Run",
          "Topic 04: Recurrence Relation Solving via Recursion Tree Method",
        ],
      },
      {
        heading: "Must-Practice BUBT Previous Semester Questions",
        points: [
          "Repeated Question Pattern from Fall 2024, Spring 2025 & Fall 2025",
          "Step-by-step mark-scoring tips for 6-mark and 8-mark analytical questions",
          "Common student mistakes in pointer tracing & OOP dynamic dispatch",
          "Quick 1-page formula & complexity cheat sheet for exam morning",
        ],
      },
    ],
  },
  "Midterm Questions": {
    badge: "from-sky-500 to-indigo-600",
    coverBg: "from-blue-700 via-indigo-900 to-slate-950",
    accentBorder: "border-sky-400",
    tagText: "MIDTERM QUESTION BANK",
    previewPages: [
      {
        heading: "BUBT Midterm Examination — Official Question Paper",
        points: [
          "Total Marks: 30 | Time: 1 Hour 30 Minutes | Answer all 5 questions",
          "Q1 (6 Marks): Derive asymptotic complexity of nested loop recurrences",
          "Q2 (6 Marks): Doubly linked list insertion & deletion pointer trace",
          "Q3 (6 Marks): Circular queue overflow/underflow array dry run",
        ],
      },
      {
        heading: "Q4–Q5 & Examiner Marking Scheme",
        points: [
          "Q4 (6 Marks): Stack-based balanced parenthesis & postfix evaluation",
          "Q5 (6 Marks): Binary Search vs Interpolation Search trace comparison",
          "Includes official BUBT answer key & step-by-step mark distribution",
          "Compiled from 2023–2026 BUBT Examination Controller Archives",
        ],
      },
    ],
  },
  "Final Questions": {
    badge: "from-fuchsia-500 to-purple-700",
    coverBg: "from-fuchsia-700 via-purple-900 to-slate-950",
    accentBorder: "border-fuchsia-400",
    tagText: "FINAL QUESTION BANK",
    previewPages: [
      {
        heading: "BUBT Semester Final Examination — Question Paper",
        points: [
          "Total Marks: 40 | Time: 2 Hours | BUBT Official Final Archive",
          "Q1 (8 Marks): Construct AVL tree step-by-step & show balance factors",
          "Q2 (8 Marks): Apply Dijkstra's algorithm on weighted directed graph",
          "Q3 (8 Marks): Find Minimum Spanning Tree using Kruskal's algorithm",
        ],
      },
      {
        heading: "Q4–Q5 & Complete Solution Outline",
        points: [
          "Q4 (8 Marks): QuickSort partition trace & MergeSort recurrence proof",
          "Q5 (8 Marks): Open Addressing Hash Table insertion & probe sequence",
          "Full worked solutions included for rapid self-testing before finals",
          "Verified by BUBT CSE Academic Resource Committee",
        ],
      },
    ],
  },
};

const BASE_CSE_SEM3_RESOURCES = [
  {
    id: "res-106",
    title: "Introduction to Algorithms (CLRS) – Study Edition",
    subject: "Data Structures & Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Books",
    fileType: "PDF",
    fileSize: "14.6 MB",
    pages: 412,
    uploadDate: "2026-11-26",
    downloads: 1890,
    author: "Cormen, Leiserson, Rivest, Stein",
    summary:
      "Complete textbook covering asymptotic notation, recurrence relations, sorting, balanced trees, graphs, and dynamic programming.",
  },
  {
    id: "res-107",
    title: "Object Oriented Programming in C++ & Java (13th Ed.)",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Books",
    fileType: "PDF",
    fileSize: "11.2 MB",
    pages: 365,
    uploadDate: "2026-11-24",
    downloads: 1510,
    author: "Herbert Schildt & E. Balagurusamy",
    summary:
      "Official reference book for OOP pillars, friend functions, operator overloading, virtual base classes, templates, and exception handling.",
  },
  {
    id: "res-108",
    title: "Discrete Mathematics and Its Applications (Rosen)",
    subject: "Discrete Mathematics",
    courseCode: "CSE 205",
    department: "CSE",
    semester: 3,
    category: "Books",
    fileType: "PDF",
    fileSize: "16.4 MB",
    pages: 480,
    uploadDate: "2026-11-20",
    downloads: 1340,
    author: "Kenneth H. Rosen",
    summary:
      "Core textbook on propositional logic, combinatorics, graph theory, relations, recurrence equations, and boolean algebra.",
  },
  {
    id: "res-101",
    title: "Trees, Graphs & Shortest Path Algorithms Lecture Notes",
    subject: "Data Structures & Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Lecture Notes",
    fileType: "PDF",
    fileSize: "4.2 MB",
    pages: 38,
    uploadDate: "2026-11-27",
    downloads: 1620,
    author: "Dept. of CSE Faculty",
    summary:
      "Complete lecture slides covering Binary Search Trees, AVL rotations, BFS/DFS traversals, Dijkstra and Bellman-Ford proofs.",
  },
  {
    id: "res-102",
    title: "OOP Pillars: Inheritance, Virtual Classes & Templates",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Lecture Notes",
    fileType: "PDF",
    fileSize: "3.8 MB",
    pages: 42,
    uploadDate: "2026-11-23",
    downloads: 1385,
    author: "Dept. of CSE Faculty",
    summary:
      "Detailed memory diagrams, friend functions, binary operator overloading, abstract classes, and exception handling.",
  },
  {
    id: "res-103",
    title: "Propositional Logic, Quantifiers & Mathematical Induction",
    subject: "Discrete Mathematics",
    courseCode: "CSE 205",
    department: "CSE",
    semester: 3,
    category: "Lecture Notes",
    fileType: "PDF",
    fileSize: "2.9 MB",
    pages: 29,
    uploadDate: "2026-11-19",
    downloads: 1080,
    author: "Dept. of CSE Faculty",
    summary:
      "Truth tables, logical equivalences, strong induction proofs, and pigeonhole principle worked examples.",
  },
  {
    id: "res-111",
    title: "Assignment 02: AVL Tree Insertion & Heap Sort Benchmark",
    subject: "Data Structures & Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Assignments",
    fileType: "PDF",
    fileSize: "1.4 MB",
    pages: 8,
    uploadDate: "2026-11-25",
    downloads: 930,
    author: "CSE 211 Course Coordinator",
    summary:
      "Implement self-balancing AVL rotations in C++ and benchmark empirical runtime vs QuickSort on 100k nodes.",
  },
  {
    id: "res-112",
    title: "Assignment 01: University Library System in OOP",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Assignments",
    fileType: "PDF",
    fileSize: "1.7 MB",
    pages: 10,
    uploadDate: "2026-11-21",
    downloads: 890,
    author: "CSE 213 Course Coordinator",
    summary:
      "Complete UML class diagram specification, custom exception classes, and file serialization solution.",
  },
  {
    id: "res-114",
    title: "Lab 04: Dijkstra & Prim's Minimum Spanning Tree Lab Report",
    subject: "Data Structures & Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Lab Reports",
    fileType: "PDF",
    fileSize: "3.1 MB",
    pages: 16,
    uploadDate: "2026-11-28",
    downloads: 1205,
    author: "BUBT CSE Lab Manual",
    summary:
      "Adjacency list representation, priority queue optimization, trace tables, and verified console output screenshots.",
  },
  {
    id: "res-115",
    title: "Lab 03: Operator Overloading & Polymorphism Lab Report",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Lab Reports",
    fileType: "PDF",
    fileSize: "2.7 MB",
    pages: 14,
    uploadDate: "2026-11-22",
    downloads: 1050,
    author: "BUBT OOP Lab Manual",
    summary:
      "Virtual function dispatch table analysis, friend operator implementation, and lab viva preparation.",
  },
  {
    id: "res-117",
    title: "Midterm & Final High-Yield Suggestion: Data Structures",
    subject: "Data Structures & Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Suggestions",
    fileType: "PDF",
    fileSize: "1.6 MB",
    pages: 12,
    uploadDate: "2026-11-29",
    downloads: 1780,
    author: "BUBT Academic Peer Team",
    summary:
      "Curated 25 must-solve tree traversal, hashing collision, and recursion tree exam problems.",
  },
  {
    id: "res-118",
    title: "OOP Final Exam Rapid Revision & Output Tracing Suggestion",
    subject: "Object Oriented Programming",
    courseCode: "CSE 213",
    department: "CSE",
    semester: 3,
    category: "Suggestions",
    fileType: "PDF",
    fileSize: "2.0 MB",
    pages: 15,
    uploadDate: "2026-11-24",
    downloads: 1440,
    author: "BUBT Academic Peer Team",
    summary:
      "Dynamic method dispatch traps, virtual base class diamond resolution, and exception hierarchy cheat sheet.",
  },
  {
    id: "res-120",
    title: "CSE 211 Midterm Question Paper – Spring & Fall Archive",
    subject: "Data Structures & Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Midterm Questions",
    fileType: "PDF",
    fileSize: "2.2 MB",
    pages: 6,
    uploadDate: "2026-11-15",
    downloads: 1310,
    author: "BUBT Exam Controller Archive",
    summary:
      "30-mark official question papers covering time complexity, linked lists, stacks, queues, and recursion.",
  },
  {
    id: "res-125",
    title: "CSE 211 Final Examination Question Bank (40 Marks)",
    subject: "Data Structures & Algorithms",
    courseCode: "CSE 211",
    department: "CSE",
    semester: 3,
    category: "Final Questions",
    fileType: "PDF",
    fileSize: "3.4 MB",
    pages: 8,
    uploadDate: "2026-11-30",
    downloads: 1950,
    author: "BUBT Exam Controller Archive",
    summary:
      "Comprehensive final question papers focusing on graphs, hashing, balanced search trees, and sorting.",
  },
];

function buildResourcesForDeptAndSemester(deptCode, semesterNum) {
  if (deptCode === "CSE" && semesterNum === 3) {
    return BASE_CSE_SEM3_RESOURCES;
  }
  const codePrefix = deptCode.toUpperCase().slice(0, 3);
  const categories = [
    { cat: "Books", label: "Core Reference Textbook", size: "12.4 MB", pages: 340, dl: 880 },
    { cat: "Lecture Notes", label: "Complete Lecture Notes", size: "3.6 MB", pages: 34, dl: 740 },
    { cat: "Assignments", label: "Solved Assignment Pack", size: "1.3 MB", pages: 9, dl: 610 },
    { cat: "Lab Reports", label: "Lab & Lab Report Manual", size: "2.9 MB", pages: 15, dl: 690 },
    { cat: "Suggestions", label: "Exam Final Suggestion", size: "1.5 MB", pages: 11, dl: 990 },
    { cat: "Midterm Questions", label: "Midterm Question Bank", size: "2.0 MB", pages: 6, dl: 830 },
    { cat: "Final Questions", label: "Final Question Bank", size: "2.7 MB", pages: 8, dl: 960 },
  ];

  return categories.map((entry, idx) => ({
    id: `gen-${deptCode}-${semesterNum}-${idx}`,
    title: `${deptCode} Sem ${semesterNum} ${entry.label} – Syllabus Module ${idx + 1}`,
    subject: `${deptCode} Core Course ${semesterNum}0${idx + 1}`,
    courseCode: `${codePrefix} ${semesterNum}0${idx + 1}`,
    department: deptCode,
    semester: semesterNum,
    category: entry.cat,
    fileType: "PDF",
    fileSize: entry.size,
    pages: entry.pages,
    uploadDate: `2026-11-${String(14 + idx).padStart(2, "0")}`,
    downloads: entry.dl + semesterNum * 25,
    author: `BUBT ${deptCode} Faculty`,
    summary: `Verified ${entry.cat.toLowerCase()} PDF prepared for ${deptCode} Semester ${semesterNum} students with full BUBT syllabus coverage.`,
  }));
}

// 5 Statistical Report Datasets (Bottom Dashboard)
const DISTRIBUTION_DATA = [
  { name: "Lecture Notes", value: 32, count: 400, color: "#06b6d4" },
  { name: "Books (PDF)", value: 24, count: 300, color: "#8b5cf6" },
  { name: "Assignments", value: 14, count: 175, color: "#10b981" },
  { name: "Lab Reports", value: 12, count: 150, color: "#f59e0b" },
  { name: "Suggestions", value: 8, count: 100, color: "#ec4899" },
  { name: "Mid & Final Qs", value: 10, count: 125, color: "#3b82f6" },
];

const DEPARTMENT_ANALYTICS_DATA = [
  { department: "CSE", resources: 420, downloads: 7420, fill: "#6366f1" },
  { department: "EEE", resources: 245, downloads: 4120, fill: "#f97316" },
  { department: "BBA", resources: 180, downloads: 2910, fill: "#10b981" },
  { department: "Textile", resources: 165, downloads: 2340, fill: "#d946ef" },
  { department: "English", resources: 85, downloads: 1220, fill: "#f43f5e" },
  { department: "Economics", resources: 65, downloads: 940, fill: "#8b5cf6" },
  { department: "Law", resources: 55, downloads: 790, fill: "#0284c7" },
  { department: "Others", resources: 35, downloads: 510, fill: "#14b8a6" },
];

const GROWTH_DATA = [
  { month: "Jan", Notes: 48, Books: 32, Labs: 22 },
  { month: "Mar", Notes: 95, Books: 64, Labs: 41 },
  { month: "May", Notes: 156, Books: 105, Labs: 68 },
  { month: "Jul", Notes: 235, Books: 158, Labs: 98 },
  { month: "Sep", Notes: 330, Books: 225, Labs: 126 },
  { month: "Nov", Notes: 400, Books: 300, Labs: 150 },
];

const SEMESTER_COMPARISON_DATA = [
  { sem: "Sem 1", PDFs: 98, Downloads: 1540 },
  { sem: "Sem 2", PDFs: 118, Downloads: 1820 },
  { sem: "Sem 3", PDFs: 156, Downloads: 2680 },
  { sem: "Sem 4", PDFs: 132, Downloads: 2110 },
  { sem: "Sem 5", PDFs: 124, Downloads: 1940 },
  { sem: "Sem 6", PDFs: 110, Downloads: 1710 },
  { sem: "Sem 7", PDFs: 102, Downloads: 1560 },
  { sem: "Sem 8", PDFs: 95, Downloads: 1430 },
];

const SUBJECT_COVERAGE_RADAR = [
  { subject: "DSA", coverage: 96, examPrep: 92 },
  { subject: "OOP", coverage: 94, examPrep: 90 },
  { subject: "Discrete Math", coverage: 88, examPrep: 85 },
  { subject: "Vector Calc", coverage: 84, examPrep: 82 },
  { subject: "Bengali", coverage: 91, examPrep: 89 },
  { subject: "Lab Manuals", coverage: 95, examPrep: 94 },
];

function createRealPdfBlob(resource) {
  const escapePdfText = (str) =>
    String(str)
      .replace(/[^\x20-\x7E]/g, "-")
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");

  const styleInfo = CATEGORY_STYLES[resource.category] || CATEGORY_STYLES["Lecture Notes"];
  const page1Points = styleInfo.previewPages[0]?.points || [];
  const page2Points = styleInfo.previewPages[1]?.points || [];

  const buildPageStream = (titleHeader, linesList, pageNum) => {
    let ops = "BT\n/F1 15 Tf\n48 775 Td\n";
    ops += `(${escapePdfText(titleHeader)}) Tj\n`;
    ops += "/F1 10 Tf\n0 -22 Td\n";
    linesList.forEach((line) => {
      const wrapped = line.match(/.{1,84}(\s|$)/g) || [line];
      wrapped.forEach((chunk) => {
        ops += `(${escapePdfText(chunk.trim())}) Tj\n0 -16 Td\n`;
      });
    });
    ops += `0 -24 Td\n(BUBT Academic Resource Hub - Page ${pageNum} of 2) Tj\nET`;
    return ops;
  };

  const p1Stream = buildPageStream(
    "BUBT ACADEMIC RESOURCE HUB - OFFICIAL STUDY PDF",
    [
      "==================================================================",
      `Title      : ${resource.title}`,
      `Course     : ${resource.courseCode} - ${resource.subject}`,
      `Department : ${resource.department} | Semester ${resource.semester}`,
      `Category   : ${resource.category} (${resource.pages} Pages)`,
      `Author     : ${resource.author}`,
      `Uploaded   : ${resource.uploadDate}`,
      "------------------------------------------------------------------",
      "COURSE OVERVIEW:",
      resource.summary,
      "",
      styleInfo.previewPages[0]?.heading || "MODULE 1:",
      ...page1Points,
    ],
    1
  );

  const p2Stream = buildPageStream(
    `${resource.courseCode} - DETAILED SYLLABUS & EXAM NOTES`,
    [
      "==================================================================",
      styleInfo.previewPages[1]?.heading || "MODULE 2:",
      ...page2Points,
      "",
      "------------------------------------------------------------------",
      "Verified by Bangladesh University of Business & Technology (BUBT)",
      "Academic Resource Cloud Portal.",
    ],
    2
  );

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>\nendobj",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 820] /Contents 5 0 R /Resources << /Font << /F1 7 0 R >> >> >>\nendobj",
    "4 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 820] /Contents 6 0 R /Resources << /Font << /F1 7 0 R >> >> >>\nendobj",
    `5 0 obj\n<< /Length ${p1Stream.length} >>\nstream\n${p1Stream}\nendstream\nendobj`,
    `6 0 obj\n<< /Length ${p2Stream.length} >>\nstream\n${p2Stream}\nendstream\nendobj`,
    "7 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj + "\n";
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  offsets.slice(1).forEach((off) => {
    pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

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

function Visual3DPdfCover({ resource, onPreview }) {
  const style = CATEGORY_STYLES[resource.category] || CATEGORY_STYLES["Lecture Notes"];
  const isBook = resource.category === "Books";

  return (
    <div
      onClick={onPreview}
      className={`relative h-52 w-full rounded-2xl bg-gradient-to-br ${style.coverBg} p-4 text-white overflow-hidden cursor-pointer group select-none shadow-xl border border-white/10`}
    >
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.85) 1px, transparent 0)",
          backgroundSize: "14px 14px",
        }}
      />
      <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-cyan-400/20 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-lg bg-black/45 backdrop-blur-md text-[10px] font-black tracking-wider uppercase border border-white/15 flex items-center gap-1.5">
          <FileCheck2 className="w-3 h-3 text-cyan-300" />
          {resource.fileType} • {resource.pages} Pages
        </span>
        <span className="px-2 py-0.5 rounded-md bg-white/15 backdrop-blur-sm text-[10px] font-extrabold">
          {resource.fileSize}
        </span>
      </div>

      <div className="relative z-10 mt-3 flex items-end justify-between gap-3 h-36">
        <div className="flex-1 min-w-0 pb-1">
          <span className="inline-block px-2 py-0.5 rounded bg-amber-400/20 border border-amber-300/30 text-amber-200 text-[9px] font-black tracking-wider">
            {style.tagText}
          </span>
          <p className="text-[11px] font-extrabold text-cyan-300 uppercase tracking-wider mt-1.5">
            {resource.courseCode} • Sem {resource.semester}
          </p>
          <p className="text-sm font-black leading-snug line-clamp-2 mt-0.5 drop-shadow">
            {resource.title}
          </p>
          <span className="inline-flex items-center gap-1.5 mt-2.5 px-2.5 py-1 rounded-lg bg-white/15 group-hover:bg-cyan-400 group-hover:text-slate-950 text-[11px] font-extrabold text-white transition-all">
            <Eye className="w-3.5 h-3.5" /> Open Visual PDF
          </span>
        </div>

        <div className="relative w-28 h-36 shrink-0 transform group-hover:-translate-y-2.5 group-hover:-rotate-2 transition-all duration-300">
          <div className="absolute inset-0 translate-x-2 translate-y-1.5 rounded-r-lg rounded-l-sm bg-slate-300 shadow-md" />
          <div className="absolute inset-0 translate-x-1 translate-y-0.5 rounded-r-lg rounded-l-sm bg-slate-100 border-r border-slate-300" />

          <div
            className={`relative w-full h-full rounded-r-lg rounded-l-sm bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900 p-2.5 shadow-2xl border-t-4 ${
              style.accentBorder
            } flex flex-col justify-between overflow-hidden ${
              isBook ? "border-l-[8px] border-l-slate-900" : "border-l-[4px] border-l-indigo-600"
            }`}
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <span className="text-[7px] font-black text-indigo-800 tracking-tight flex items-center gap-0.5">
                  <BookMarked className="w-2.5 h-2.5 text-indigo-600" /> BUBT
                </span>
                <span className="px-1 py-0.2 rounded bg-rose-600 text-white text-[6px] font-black">
                  PDF
                </span>
              </div>

              <p className="text-[8px] font-black text-slate-900 mt-1.5 line-clamp-2 leading-tight">
                {resource.title}
              </p>

              <div className="mt-1.5 space-y-1">
                <div className="h-1 w-full rounded bg-slate-300" />
                <div className="h-1 w-11/12 rounded bg-slate-200" />
                <div className="h-5 w-full rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                  <span className="text-[6px] font-extrabold text-indigo-600 uppercase">
                    {resource.courseCode} • {resource.pages}P
                  </span>
                </div>
                <div className="h-1 w-4/5 rounded bg-slate-200" />
              </div>
            </div>

            <div className="rounded bg-slate-900 text-white py-0.5 px-1 text-center">
              <span className="block text-[6px] font-black tracking-wider text-cyan-300">
                {resource.department} • SEM {resource.semester}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuroraTiltCard({ children, className = "", onClick }) {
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
    <div style={{ perspective: 1100 }} className="h-full">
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
        whileHover={prefersReducedMotion ? {} : { y: -6, scale: 1.01 }}
        whileTap={prefersReducedMotion ? {} : { scale: 0.985 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className={`relative overflow-hidden rounded-3xl transition-all duration-300 ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.opacity,
            background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(56, 189, 248, 0.18), transparent 75%)`,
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
          ? "bg-[#0d1428]/95 border-cyan-500/40 text-white"
          : "bg-white/95 border-violet-200 text-slate-900"
      }`}
    >
      <p className="font-bold mb-1.5 border-b border-slate-200/20 pb-1">
        {label}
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

  // Modern Dark Glassmorphism Default
  const [darkMode, setDarkMode] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Strict 3-Stage Navigation States:
  // Stage 1: selectedDepartment === null -> ONLY Departments shown
  // Stage 2: selectedDepartment !== null && selectedSemester === null -> ONLY 12 Semesters shown
  // Stage 3: selectedDepartment !== null && selectedSemester !== null -> Resources + Bottom 5-Chart Dashboard shown
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedSemester, setSelectedSemester] = useState(null);

  const [selectedSubject, setSelectedSubject] = useState("ALL");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");

  const [previewResource, setPreviewResource] = useState(null);
  const [readerZoom, setReaderZoom] = useState(100);
  const [readerPage, setReaderPage] = useState(1);

  const [bookmarks, setBookmarks] = useState(["res-106", "res-101", "res-114"]);
  const [downloadCounts, setDownloadCounts] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setMounted(true);
    try {
      const savedBookmarks = localStorage.getItem("bubt_hub_bookmarks_v6");
      const savedTheme = localStorage.getItem("bubt_hub_theme_v6");
      if (savedBookmarks) {
        const parsed = JSON.parse(savedBookmarks);
        if (Array.isArray(parsed)) setBookmarks(parsed);
      }
      if (savedTheme === "light") setDarkMode(false);
    } catch {
      // Ignore storage errors
    }

    const handleScroll = () => setShowScrollTop(window.scrollY > 380);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("bubt_hub_bookmarks_v6", JSON.stringify(bookmarks));
      localStorage.setItem("bubt_hub_theme_v6", darkMode ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks, darkMode, mounted]);

  const triggerToast = (title, message) => {
    setToast({ id: Date.now(), title, message });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Stage 1 -> Stage 2
  const handleSelectDepartment = (deptCode) => {
    setSelectedDepartment(deptCode);
    setSelectedSemester(null);
    setSelectedSubject("ALL");
    setSelectedCategory("ALL");
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Stage 2 -> Stage 3
  const handleSelectSemester = (semNum) => {
    setSelectedSemester(semNum);
    setSelectedSubject("ALL");
    setSelectedCategory("ALL");
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Reset to Stage 1
  const handleBackToDepartments = () => {
    setSelectedDepartment(null);
    setSelectedSemester(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Back to Stage 2
  const handleBackToSemesters = () => {
    setSelectedSemester(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeResources = useMemo(() => {
    if (!selectedDepartment || !selectedSemester) return [];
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

    if (
      selectedSubject !== "ALL" &&
      selectedDepartment === "CSE" &&
      selectedSemester === 3
    ) {
      list = list.filter((r) => r.courseCode === selectedSubject);
    }

    if (selectedCategory !== "ALL") {
      list = list.filter((r) => r.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.subject.toLowerCase().includes(q) ||
          r.courseCode.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q)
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

  const toggleBookmark = (id, title) => {
    setBookmarks((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        triggerToast("Bookmark Removed", `"${title}" removed from saved list.`);
        return prev.filter((item) => item !== id);
      } else {
        triggerToast("Saved to Shelf", `"${title}" pinned for quick revision!`);
        return [id, ...prev];
      }
    });
  };

  const handleDownloadRealPdf = (resource) => {
    setDownloadCounts((prev) => ({
      ...prev,
      [resource.id]: (prev[resource.id] || 0) + 1,
    }));

    const pdfBlob = createRealPdfBlob(resource);
    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${resource.courseCode.replace(/\s+/g, "_")}_${resource.category.replace(
      /\s+/g,
      "_"
    )}_Sem${resource.semester}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    triggerToast(
      "PDF Downloaded",
      `Saved "${resource.title}" (${resource.fileSize}) to your device.`
    );
  };

  const openPdfReader = (resource) => {
    setReaderZoom(100);
    setReaderPage(1);
    setPreviewResource(resource);
  };

  const currentDeptObj = DEPARTMENTS.find((d) => d.code === selectedDepartment);

  const surfaceCard = darkMode
    ? "bg-[#0d1428]/85 border-cyan-500/15 text-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
    : "bg-white/90 border-white text-slate-900 shadow-[0_18px_45px_rgba(99,102,241,0.08)]";

  const subText = darkMode ? "text-slate-400" : "text-slate-600";

  return (
    <div
      className={`min-h-screen transition-colors duration-500 relative overflow-x-hidden selection:bg-cyan-400 selection:text-slate-950 ${
        darkMode
          ? "bg-[#070b16] text-slate-100"
          : "bg-[#F4F6FF] text-slate-900"
      }`}
    >
      {/* Ambient Modern Aurora Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={
            prefersReducedMotion
              ? {}
              : { scale: [1, 1.08, 1], opacity: [0.22, 0.3, 0.22] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute -top-32 -left-24 w-[560px] h-[560px] rounded-full blur-[140px] ${
            darkMode
              ? "bg-indigo-600/25"
              : "bg-gradient-to-tr from-violet-400/35 via-fuchsia-300/30 to-cyan-300/35"
          }`}
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? {}
              : { scale: [1, 1.1, 1], opacity: [0.18, 0.26, 0.18] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-1/3 -right-28 w-[520px] h-[520px] rounded-full blur-[140px] ${
            darkMode
              ? "bg-cyan-500/20"
              : "bg-gradient-to-bl from-cyan-400/35 via-sky-300/30 to-emerald-300/30"
          }`}
        />
      </div>

      {/* =====================================================================
          MINIMAL MODERN GLASSMORPHISM TOP BAR
      ===================================================================== */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
        <div
          className={`max-w-7xl mx-auto rounded-2xl backdrop-blur-2xl border px-4 py-2.5 flex items-center justify-between gap-3 ${
            darkMode
              ? "bg-[#0d1428]/90 border-cyan-500/20 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
              : "bg-white/85 border-white shadow-[0_10px_35px_rgba(79,70,229,0.09)]"
          }`}
        >
          {/* Logo */}
          <button
            onClick={handleBackToDepartments}
            className="flex items-center gap-3 text-left group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-400 p-[2px] shadow-lg group-hover:scale-105 transition-transform">
              <div
                className={`w-full h-full rounded-[10px] flex items-center justify-center ${
                  darkMode ? "bg-[#070b16]" : "bg-white"
                }`}
              >
                <GraduationCap className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <span className="font-black tracking-tight text-base sm:text-lg bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                BUBT ACADEMIC HUB
              </span>
              <p className={`text-[11px] font-medium hidden sm:block ${subText}`}>
                {!selectedDepartment
                  ? "Step 1: Choose Department"
                  : !selectedSemester
                  ? `Step 2: ${selectedDepartment} • Choose Semester`
                  : `Step 3: ${selectedDepartment} • Semester ${selectedSemester}`}
              </p>
            </div>
          </button>

          {/* Interactive Breadcrumb Trail */}
          <div className="hidden md:flex items-center gap-2 text-xs font-extrabold">
            <button
              onClick={handleBackToDepartments}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                !selectedDepartment
                  ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow"
                  : darkMode
                  ? "bg-white/5 text-slate-300 hover:bg-white/10"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              Departments
            </button>

            {selectedDepartment && (
              <>
                <ChevronRight className="w-4 h-4 text-slate-500" />
                <button
                  onClick={handleBackToSemesters}
                  className={`px-3 py-1.5 rounded-xl transition-all ${
                    selectedDepartment && !selectedSemester
                      ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow"
                      : darkMode
                      ? "bg-white/5 text-cyan-300 hover:bg-white/10"
                      : "bg-slate-100 text-indigo-700"
                  }`}
                >
                  {selectedDepartment} (12 Semesters)
                </button>
              </>
            )}

            {selectedDepartment && selectedSemester && (
              <>
                <ChevronRight className="w-4 h-4 text-slate-500" />
                <span className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow">
                  Semester {selectedSemester}
                </span>
              </>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode((d) => !d)}
            className={`p-2.5 rounded-xl border transition-all hover:scale-105 ${
              darkMode
                ? "bg-[#070b16] border-cyan-500/30 text-amber-300"
                : "bg-gradient-to-tr from-amber-100 to-violet-100 border-violet-200/60 text-violet-700"
            }`}
            title="Switch Dark / Light Theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* =====================================================================
          PROGRESSIVE 3-STAGE ANIMATED VIEWPORT
      ===================================================================== */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-24">
        <AnimatePresence mode="wait">
          {/* =================================================================
              STAGE 1: ONLY DEPARTMENTS VISIBLE (CLEAN & FOCUSED)
          ================================================================= */}
          {!selectedDepartment && (
            <motion.section
              key="stage-1-departments"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, y: -24, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {/* Clean Modern Title Header */}
              <div className="text-center max-w-2xl mx-auto space-y-3 pt-2">
                <motion.div
                  initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-400 text-xs font-extrabold"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>BUBT DIGITAL ACADEMIC PORTAL</span>
                </motion.div>

                <h1 className="text-3xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                  Select Your Department
                </h1>
                <p className={`text-sm sm:text-base ${subText}`}>
                  যেকোনো একটি ডিপার্টমেন্ট সিলেক্ট করুন — এরপর ১২টি সেমিস্টার ও সব স্টাডি রিসোর্স দেখতে পাবেন।
                </p>
              </div>

              {/* Department Cards Grid (ONLY Departments Shown) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {DEPARTMENTS.map((dept, index) => (
                  <motion.div
                    key={dept.id}
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: Math.min(index * 0.05, 0.35),
                      type: "spring",
                      stiffness: 260,
                      damping: 22,
                    }}
                  >
                    <AuroraTiltCard
                      onClick={() => handleSelectDepartment(dept.code)}
                      className={`p-6 cursor-pointer border backdrop-blur-xl h-full flex flex-col justify-between group ${surfaceCard}`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div
                            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${dept.gradient} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                          >
                            {renderDynamicIcon(dept.iconName, "w-7 h-7")}
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                              darkMode
                                ? "bg-white/10 text-cyan-300"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {dept.badge}
                          </span>
                        </div>

                        <div className="mt-5">
                          <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-black tracking-tight group-hover:text-cyan-400 transition-colors">
                              {dept.code}
                            </h2>
                            <span className="text-xs font-extrabold text-cyan-400">
                              12 Semesters &rarr;
                            </span>
                          </div>
                          <p className="text-xs font-bold mt-1">{dept.name}</p>
                          <p className={`text-xs mt-2 leading-relaxed ${subText}`}>
                            {dept.shortDesc}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-extrabold">
                        <span className={subText}>{dept.resources}+ Study PDFs</span>
                        <span className="text-cyan-400 group-hover:translate-x-1 transition-transform">
                          Open &rarr;
                        </span>
                      </div>
                    </AuroraTiltCard>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* =================================================================
              STAGE 2: ONLY 12 SEMESTERS VISIBLE AFTER CLICKING DEPARTMENT
          ================================================================= */}
          {selectedDepartment && !selectedSemester && (
            <motion.section
              key={`stage-2-semesters-${selectedDepartment}`}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 26, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, y: -24, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {/* Back Bar + Department Banner */}
              <div
                className={`rounded-3xl p-6 sm:p-8 border backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${surfaceCard}`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${
                      currentDeptObj?.gradient || "from-violet-600 to-cyan-500"
                    } text-white flex items-center justify-center shadow-xl shrink-0`}
                  >
                    {renderDynamicIcon(currentDeptObj?.iconName || "Cpu", "w-7 h-7")}
                  </div>
                  <div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-cyan-500/15 text-cyan-400 border border-cyan-500/25">
                      {selectedDepartment} DEPARTMENT
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-black mt-1.5">
                      Select Your Semester (1 – 12)
                    </h1>
                    <p className={`text-xs sm:text-sm mt-0.5 ${subText}`}>
                      {currentDeptObj?.name} • যেকোনো সেমিস্টারে ক্লিক করলে সব PDF ও ড্যাশবোর্ড রিপোর্ট ওপেন হবে।
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleBackToDepartments}
                  className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-extrabold flex items-center gap-2 self-start sm:self-auto transition-all hover:-translate-x-0.5"
                >
                  <ArrowLeft className="w-4 h-4 text-cyan-400" />
                  Back to Departments
                </button>
              </div>

              {/* 12 Semesters Animated Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Array.from({ length: 12 }, (_, idx) => idx + 1).map((sem, index) => {
                  const isFeatured = selectedDepartment === "CSE" && sem === 3;
                  return (
                    <motion.div
                      key={sem}
                      initial={prefersReducedMotion ? {} : { opacity: 0, y: 20, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        delay: Math.min(index * 0.035, 0.4),
                        type: "spring",
                        stiffness: 280,
                        damping: 22,
                      }}
                    >
                      <AuroraTiltCard
                        onClick={() => handleSelectSemester(sem)}
                        className={`p-5 cursor-pointer border backdrop-blur-xl h-full flex flex-col justify-between group ${surfaceCard}`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white font-black text-sm flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                              {sem}
                            </span>
                            {isFeatured && (
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-amber-400/20 text-amber-300 border border-amber-400/30">
                                Popular
                              </span>
                            )}
                          </div>

                          <h3 className="text-lg font-black mt-4 group-hover:text-cyan-400 transition-colors">
                            Semester {sem}
                          </h3>
                          <p className={`text-xs mt-1 ${subText}`}>
                            {isFeatured ? "14 Verified PDFs" : "7 Course PDFs"}
                          </p>
                        </div>

                        <div className="mt-4 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-extrabold text-cyan-400">
                          <span>View Resources</span>
                          <span className="group-hover:translate-x-1 transition-transform">
                            &rarr;
                          </span>
                        </div>
                      </AuroraTiltCard>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* =================================================================
              STAGE 3: ALL RESOURCES + BOTTOM 5-CHART STATISTICAL DASHBOARD
          ================================================================= */}
          {selectedDepartment && selectedSemester && (
            <motion.div
              key={`stage-3-resources-${selectedDepartment}-${selectedSemester}`}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-14"
            >
              {/* Top Resource Header & Filters */}
              <section className="space-y-6">
                <div
                  className={`rounded-3xl p-6 border backdrop-blur-xl space-y-5 ${surfaceCard}`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={handleBackToSemesters}
                          className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-extrabold flex items-center gap-1.5 transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5 text-cyan-400" />
                          All 12 Semesters
                        </button>
                        <span className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow">
                          {selectedDepartment} • Semester {selectedSemester}
                        </span>
                      </div>

                      <h1 className="text-2xl sm:text-3xl font-black mt-3">
                        Books, Notes, Assignments, Labs &amp; Exam Questions
                      </h1>
                      <p className={`text-xs sm:text-sm mt-0.5 ${subText}`}>
                        যেকোনো PDF কভারে ক্লিক করে পড়ুন অথবা সরাসরি ডাউনলোড করুন।
                      </p>
                    </div>

                    {/* Search, Sort & Layout Switcher */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="relative flex-1 sm:w-60">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search book, note, lab, exam..."
                          className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs font-semibold border outline-none ${
                            darkMode
                              ? "bg-[#070b16] border-white/15 text-white"
                              : "bg-slate-50 border-slate-200 text-slate-900"
                          }`}
                        />
                      </div>

                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold border outline-none ${
                          darkMode
                            ? "bg-[#070b16] border-white/15 text-white"
                            : "bg-slate-50 border-slate-200 text-slate-800"
                        }`}
                      >
                        <option value="newest">Newest PDFs</option>
                        <option value="downloads">Most Downloaded</option>
                        <option value="title">Title (A–Z)</option>
                      </select>

                      <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10">
                        <button
                          onClick={() => setViewMode("grid")}
                          className={`p-1.5 rounded-lg ${
                            viewMode === "grid"
                              ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
                              : subText
                          }`}
                        >
                          <Grid className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setViewMode("list")}
                          className={`p-1.5 rounded-lg ${
                            viewMode === "list"
                              ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
                              : subText
                          }`}
                        >
                          <List className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Subject Filter Pills (CSE Sem 3) */}
                  {selectedDepartment === "CSE" && selectedSemester === 3 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className={`text-xs font-extrabold mr-1 ${subText}`}>
                        Courses:
                      </span>
                      <button
                        onClick={() => setSelectedSubject("ALL")}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                          selectedSubject === "ALL"
                            ? "bg-cyan-400 text-slate-950"
                            : darkMode
                            ? "bg-white/5 text-slate-300 hover:bg-white/10"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        All Courses
                      </button>
                      {CSE_SEMESTER_3_SUBJECTS.map((subj) => (
                        <button
                          key={subj.id}
                          onClick={() => setSelectedSubject(subj.code)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                            selectedSubject === subj.code
                              ? `bg-gradient-to-r ${subj.color} text-white shadow`
                              : darkMode
                              ? "bg-white/5 text-slate-300 hover:bg-white/10"
                              : "bg-slate-100 text-slate-700 hover:bg-violet-100"
                          }`}
                        >
                          {subj.code}: {subj.name}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Category Tabs */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                    {ACADEMIC_MODULES.map((mod) => {
                      const active = selectedCategory === mod.id;
                      return (
                        <button
                          key={mod.id}
                          onClick={() => setSelectedCategory(mod.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all ${
                            active
                              ? `bg-gradient-to-r ${mod.gradient} text-white shadow-md scale-[1.02]`
                              : darkMode
                              ? "bg-white/5 text-slate-300 hover:bg-white/10"
                              : "bg-slate-100/90 text-slate-700 hover:bg-violet-50"
                          }`}
                        >
                          {renderDynamicIcon(mod.iconName, "w-3.5 h-3.5")}
                          <span>{mod.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Resource Cards Grid */}
                {filteredResources.length === 0 ? (
                  <div
                    className={`rounded-3xl p-12 border text-center space-y-3 ${surfaceCard}`}
                  >
                    <h3 className="text-lg font-black">No matching PDFs found</h3>
                    <p className={`text-xs ${subText}`}>
                      Reset your subject or category filter to view all materials.
                    </p>
                    <button
                      onClick={() => {
                        setSelectedSubject("ALL");
                        setSelectedCategory("ALL");
                        setSearchQuery("");
                      }}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-extrabold"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <motion.div
                    layout
                    className={
                      viewMode === "grid"
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        : "space-y-4"
                    }
                  >
                    {filteredResources.map((res, idx) => {
                      const isBookmarked = bookmarks.includes(res.id);
                      const catStyle =
                        CATEGORY_STYLES[res.category] ||
                        CATEGORY_STYLES["Lecture Notes"];

                      return (
                        <motion.div
                          key={res.id}
                          layout
                          initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: Math.min(idx * 0.04, 0.35) }}
                        >
                          <AuroraTiltCard
                            className={`p-4 border backdrop-blur-xl flex flex-col justify-between gap-4 h-full ${surfaceCard}`}
                          >
                            <div className="space-y-3.5">
                              <Visual3DPdfCover
                                resource={res}
                                onPreview={() => openPdfReader(res)}
                              />

                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`px-3 py-1 rounded-full text-[11px] font-extrabold text-white bg-gradient-to-r ${catStyle.badge} shadow-sm`}
                                >
                                  {res.category}
                                </span>

                                <button
                                  onClick={() => toggleBookmark(res.id, res.title)}
                                  className={`p-2 rounded-xl transition-all ${
                                    isBookmarked
                                      ? "bg-amber-400/20 text-amber-400"
                                      : darkMode
                                      ? "bg-white/5 text-slate-400 hover:text-amber-400"
                                      : "bg-slate-100 text-slate-500 hover:text-amber-500"
                                  }`}
                                  title="Save Bookmark"
                                >
                                  <Bookmark
                                    className={`w-4 h-4 ${
                                      isBookmarked ? "fill-amber-400" : ""
                                    }`}
                                  />
                                </button>
                              </div>

                              <div>
                                <p className="text-[11px] font-extrabold text-cyan-400">
                                  {res.courseCode} • {res.subject}
                                </p>
                                <h3 className="text-base font-black mt-0.5 line-clamp-1">
                                  {res.title}
                                </h3>
                                <p className={`text-xs mt-1 line-clamp-2 ${subText}`}>
                                  {res.summary}
                                </p>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                              <div
                                className={`text-[11px] font-semibold flex items-center gap-3 ${subText}`}
                              >
                                <span className="flex items-center gap-1">
                                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                                  {res.downloads.toLocaleString()}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                                  {res.uploadDate}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => openPdfReader(res)}
                                  className={`px-3 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1 transition-all ${
                                    darkMode
                                      ? "bg-white/10 hover:bg-white/15 text-white"
                                      : "bg-violet-50 hover:bg-violet-100 text-violet-700"
                                  }`}
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  View
                                </button>
                                <button
                                  onClick={() => handleDownloadRealPdf(res)}
                                  className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow hover:opacity-95 flex items-center gap-1"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  PDF
                                </button>
                              </div>
                            </div>
                          </AuroraTiltCard>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}
              </section>

              {/* ===============================================================
                  BOTTOM DASHBOARD OVERVIEW & 5 INTERACTIVE STATISTICAL CHARTS
              =============================================================== */}
              <motion.section
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5 }}
                className="space-y-6 pt-6 border-t border-white/10"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                      <BarChart3 className="w-3.5 h-3.5" />
                      DASHBOARD ANALYTICS &amp; STATISTICAL OVERVIEW
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-2">
                      BUBT Academic Hub Complete Statistical Report (5 Charts)
                    </h2>
                  </div>
                  <p className={`text-xs sm:text-sm ${subText}`}>
                    সব ডিপার্টমেন্ট, সেমিস্টার ও ক্যাটাগরির লাইভ পরিসংখ্যান ও ভিজ্যুয়াল চার্ট।
                  </p>
                </div>

                {/* 4 KPI Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      label: "Total Verified PDFs",
                      value: 1250,
                      badge: "Books, Notes & Labs",
                      gradient: "from-violet-600 to-indigo-600",
                      icon: Database,
                    },
                    {
                      label: "Total Student Downloads",
                      value: 20250,
                      badge: "+28% Growth",
                      gradient: "from-cyan-500 to-blue-600",
                      icon: TrendingUp,
                    },
                    {
                      label: "Active Departments",
                      value: 8,
                      badge: "96 Semesters Covered",
                      gradient: "from-fuchsia-500 to-pink-600",
                      icon: Building2,
                    },
                    {
                      label: "Midterm & Final Qs",
                      value: 340,
                      badge: "Official Exam Bank",
                      gradient: "from-emerald-500 to-teal-600",
                      icon: Award,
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
                            <p className="text-2xl sm:text-3xl font-black mt-1.5">
                              <AnimatedCounter value={stat.value} />
                            </p>
                          </div>
                          <div
                            className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${stat.gradient} text-white flex items-center justify-center shadow-lg`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                        </div>
                        <div className="mt-3">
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

                {/* 5 Interactive Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Chart 1: Pie Chart */}
                  <div className={`lg:col-span-5 rounded-3xl p-6 border backdrop-blur-xl ${surfaceCard}`}>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-base font-black">1. Resource Share (Pie Chart)</h3>
                      <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400">
                        100% Share
                      </span>
                    </div>
                    <p className={`text-xs mb-4 ${subText}`}>
                      Books, Notes, Assignments, Labs &amp; Exam PDFs distribution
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
                            outerRadius={86}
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

                  {/* Chart 2: Bar Chart */}
                  <div className={`lg:col-span-7 rounded-3xl p-6 border backdrop-blur-xl ${surfaceCard}`}>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-base font-black">
                        2. Department-Wise PDF Volume (Bar Chart)
                      </h3>
                      <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-400">
                        8 Departments
                      </span>
                    </div>
                    <p className={`text-xs mb-4 ${subText}`}>
                      Total uploaded PDFs across CSE, EEE, BBA, Textile &amp; other faculties
                    </p>
                    <div className="h-64 w-full">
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
                          <Bar dataKey="resources" name="Total PDFs" radius={[10, 10, 0, 0]}>
                            {DEPARTMENT_ANALYTICS_DATA.map((entry, index) => (
                              <Cell key={index} fill={entry.fill} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 3: Area Chart */}
                  <div className={`lg:col-span-4 rounded-3xl p-6 border backdrop-blur-xl ${surfaceCard}`}>
                    <h3 className="text-base font-black mb-1">
                      3. Resource Growth (Area Chart)
                    </h3>
                    <p className={`text-xs mb-4 ${subText}`}>
                      Bi-monthly growth of Notes &amp; Books
                    </p>
                    <div className="h-60 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={GROWTH_DATA}>
                          <defs>
                            <linearGradient id="areaNotes" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                            </linearGradient>
                            <linearGradient id="areaBooks" x1="0" y1="0" x2="0" y2="1">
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
                            fill="url(#areaNotes)"
                          />
                          <Area
                            type="monotone"
                            dataKey="Books"
                            stroke="#06b6d4"
                            strokeWidth={2.5}
                            fill="url(#areaBooks)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 4: Line Chart */}
                  <div className={`lg:col-span-4 rounded-3xl p-6 border backdrop-blur-xl ${surfaceCard}`}>
                    <h3 className="text-base font-black mb-1">
                      4. Semester Downloads (Line Chart)
                    </h3>
                    <p className={`text-xs mb-4 ${subText}`}>
                      Student download activity across Semesters 1–8
                    </p>
                    <div className="h-60 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={SEMESTER_COMPARISON_DATA}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={darkMode ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)"}
                          />
                          <XAxis
                            dataKey="sem"
                            tick={{ fontSize: 11, fill: darkMode ? "#94a3b8" : "#475569" }}
                          />
                          <YAxis
                            tick={{ fontSize: 11, fill: darkMode ? "#94a3b8" : "#475569" }}
                          />
                          <Tooltip content={<CustomChartTooltip darkMode={darkMode} />} />
                          <Legend wrapperStyle={{ fontSize: "11px" }} />
                          <Line
                            type="monotone"
                            dataKey="Downloads"
                            stroke="#ec4899"
                            strokeWidth={3}
                            dot={{ r: 4, fill: "#f59e0b" }}
                          />
                          <Line
                            type="monotone"
                            dataKey="PDFs"
                            stroke="#10b981"
                            strokeWidth={2.5}
                            dot={{ r: 3, fill: "#10b981" }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 5: Radar Chart */}
                  <div className={`lg:col-span-4 rounded-3xl p-6 border backdrop-blur-xl ${surfaceCard}`}>
                    <h3 className="text-base font-black mb-1">
                      5. Subject Coverage (Radar Chart)
                    </h3>
                    <p className={`text-xs mb-4 ${subText}`}>
                      Syllabus completeness &amp; exam readiness (%)
                    </p>
                    <div className="h-60 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={SUBJECT_COVERAGE_RADAR}>
                          <PolarGrid
                            stroke={darkMode ? "rgba(255,255,255,0.15)" : "rgba(15,23,42,0.15)"}
                          />
                          <PolarAngleAxis
                            dataKey="subject"
                            tick={{ fontSize: 10, fill: darkMode ? "#cbd5e1" : "#334155" }}
                          />
                          <PolarRadiusAxis
                            angle={30}
                            domain={[0, 100]}
                            tick={{ fontSize: 9, fill: "#94a3b8" }}
                          />
                          <Tooltip content={<CustomChartTooltip suffix="%" darkMode={darkMode} />} />
                          <Legend wrapperStyle={{ fontSize: "11px" }} />
                          <Radar
                            name="Syllabus %"
                            dataKey="coverage"
                            stroke="#06b6d4"
                            fill="#06b6d4"
                            fillOpacity={0.35}
                          />
                          <Radar
                            name="Exam Prep %"
                            dataKey="examPrep"
                            stroke="#a855f7"
                            fill="#a855f7"
                            fillOpacity={0.3}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* =====================================================================
          INTERACTIVE MULTI-PAGE VISUAL PDF READER MODAL
      ===================================================================== */}
      <AnimatePresence>
        {previewResource && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewResource(null)}
            className="fixed inset-0 z-50 bg-[#070b16]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className={`max-w-3xl w-full max-h-[92vh] flex flex-col rounded-3xl border overflow-hidden shadow-2xl ${
                darkMode
                  ? "bg-[#0d1428] border-cyan-500/25 text-white"
                  : "bg-white border-violet-100 text-slate-900"
              }`}
            >
              <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-violet-600/20 via-indigo-600/15 to-cyan-500/20">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-black text-white bg-rose-600">
                    PDF READER
                  </span>
                  <h3 className="text-sm font-black truncate">
                    {previewResource.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setReaderZoom((z) => Math.max(85, z - 10))}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-extrabold px-1.5">{readerZoom}%</span>
                  <button
                    onClick={() => setReaderZoom((z) => Math.min(125, z + 10))}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPreviewResource(null)}
                    className="ml-2 p-1.5 rounded-lg bg-rose-500/15 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-950/90">
                <div
                  style={{
                    transform: `scale(${readerZoom / 100})`,
                    transformOrigin: "top center",
                  }}
                  className="max-w-2xl mx-auto bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-300 p-6 sm:p-10 space-y-6 transition-transform"
                >
                  <div className="border-b-2 border-indigo-600 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-indigo-600">
                        Bangladesh University of Business and Technology (BUBT)
                      </p>
                      <h4 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
                        {previewResource.title}
                      </h4>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <span className="px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 text-xs font-black">
                        {previewResource.courseCode}
                      </span>
                      <p className="text-[11px] font-bold text-slate-500 mt-1">
                        Page {readerPage} of 2 ({previewResource.pages} Total Pages)
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Department</p>
                      <p className="font-black text-slate-800">{previewResource.department}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Semester</p>
                      <p className="font-black text-slate-800">Semester {previewResource.semester}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Category</p>
                      <p className="font-black text-indigo-600">{previewResource.category}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">File Size</p>
                      <p className="font-black text-slate-800">{previewResource.fileSize}</p>
                    </div>
                  </div>

                  {(() => {
                    const styleObj =
                      CATEGORY_STYLES[previewResource.category] ||
                      CATEGORY_STYLES["Lecture Notes"];
                    const activePageData =
                      styleObj.previewPages[readerPage - 1] ||
                      styleObj.previewPages[0];

                    return (
                      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
                        {readerPage === 1 && (
                          <div>
                            <h5 className="font-black text-slate-900 uppercase text-xs tracking-wider mb-1">
                              Document Abstract &amp; Scope
                            </h5>
                            <p>{previewResource.summary}</p>
                          </div>
                        )}

                        <div>
                          <h5 className="font-black text-indigo-700 uppercase text-xs tracking-wider mb-2">
                            {activePageData.heading}
                          </h5>
                          <ul className="space-y-2">
                            {activePageData.points.map((pt, i) => (
                              <li
                                key={i}
                                className="p-3 rounded-lg bg-indigo-50/70 border border-indigo-100 text-xs font-semibold text-slate-800"
                              >
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })()}

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                    <span>Author: {previewResource.author}</span>
                    <span>BUBT Academic Resource Hub • Verified PDF</span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setReaderPage(1)}
                    disabled={readerPage === 1}
                    className="px-3 py-1.5 rounded-xl text-xs font-extrabold border border-white/15 disabled:opacity-40 flex items-center gap-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> Page 1
                  </button>
                  <button
                    onClick={() => setReaderPage(2)}
                    disabled={readerPage === 2}
                    className="px-3 py-1.5 rounded-xl text-xs font-extrabold border border-white/15 disabled:opacity-40 flex items-center gap-1"
                  >
                    Page 2 <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => handleDownloadRealPdf(previewResource)}
                  className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 text-white shadow-lg flex items-center gap-2 hover:scale-[1.02] transition-transform"
                >
                  <Download className="w-4 h-4" />
                  Download Real PDF ({previewResource.fileSize})
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast & Scroll-to-Top */}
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
          className="fixed bottom-5 left-5 z-40 p-3 rounded-2xl bg-gradient-to-tr from-cyan-400 to-indigo-600 text-slate-950 shadow-xl hover:scale-110 transition-transform"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}