import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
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
  Tooltip as RechartsTooltip,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  UserCheck,
  Award,
  TrendingUp,
  FolderOpen,
  Settings,
  HelpCircle,
  LogOut,
  Sun,
  Moon,
  Search,
  Bell,
  Plus,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Download,
  Printer,
  Clock,
  MapPin,
  User,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  GraduationCap,
  FileText,
  Upload,
  Trash2,
  Eye,
  Info,
  Layers,
  RefreshCw,
} from 'lucide-react';

// ============================================================================
// 1. INITIAL DEMO DATA & MATHEMATICALLY CONSISTENT ACADEMIC RECORDS
// ============================================================================

const STUDENT_PROFILE = {
  name: 'Abdullah Al Kawser',
  firstName: 'Abdullah',
  studentId: '20245103142-DEMO',
  department: 'Computer Science & Engineering (CSE)',
  shortDept: 'CSE',
  intake: '57',
  section: '4',
  currentSemester: '4th Semester (Fall 2026)',
  session: '2026-2027 (Demo Session)',
  email: 'abdullah.57.4.demo@bubt.edu.bd',
  phone: '+880 1700-000000 (Demo)',
  bloodGroup: 'O+',
  advisor: 'Dr. Mahmudul Hasan (Associate Professor, CSE)',
};

// Complete course catalog across Semesters 1 to 5 (Semesters 1-3 Completed, 4 Ongoing, 5 Upcoming)
const INITIAL_COURSES = [
  // Semester 1 (Completed - 13.5 Credits, GPA: 3.74)
  {
    id: 'cse-101',
    code: 'CSE 101',
    title: 'Structured Programming Language',
    credits: 3.0,
    semester: '1st Semester',
    semesterNum: 1,
    status: 'Completed',
    instructor: 'Prof. Dr. A. K. M. Fazlul Haque',
    instructorDesignation: 'Professor, Dept. of CSE',
    prerequisites: ['None'],
    progress: 100,
    grade: 'A',
    gradePoint: 3.75,
    marks: { ct: 18, mid: 26, final: 42, lab: 0, total: 86 },
    attendance: { totalClasses: 28, present: 26, late: 1, absent: 1 },
    description:
      'Foundational procedural programming using C. Covers control structures, functions, pointers, dynamic memory allocation, file I/O, and algorithmic problem solving.',
    syllabus: [
      'Module 1: Variables, Data Types, Operators & Control Flow',
      'Module 2: Functions, Recursion & Storage Classes',
      'Module 3: Arrays, Strings & Multi-dimensional Matrices',
      'Module 4: Pointers, Structures, Unions & File Handling',
    ],
    regDate: '12 Jan 2025',
  },
  {
    id: 'cse-102',
    code: 'CSE 102',
    title: 'Structured Programming Lab',
    credits: 1.5,
    semester: '1st Semester',
    semesterNum: 1,
    status: 'Completed',
    instructor: 'Farhana Yasmin',
    instructorDesignation: 'Assistant Professor, Dept. of CSE',
    prerequisites: ['None'],
    progress: 100,
    grade: 'A+',
    gradePoint: 4.0,
    marks: { ct: 0, mid: 0, final: 0, lab: 92, total: 92 },
    attendance: { totalClasses: 14, present: 14, late: 0, absent: 0 },
    description:
      'Hands-on laboratory sessions implementing C algorithms, competitive programming exercises, and a final terminal-based software project.',
    syllabus: [
      'Lab 1-3: Basic I/O, Conditionals & Loops',
      'Lab 4-7: Array Manipulation & String Algorithms',
      'Lab 8-11: Pointer Arithmetic & Struct Records',
      'Lab 12-14: Final Project Defense',
    ],
    regDate: '12 Jan 2025',
  },
  {
    id: 'mat-101',
    code: 'MAT 101',
    title: 'Differential & Integral Calculus',
    credits: 3.0,
    semester: '1st Semester',
    semesterNum: 1,
    status: 'Completed',
    instructor: 'Dr. Shahriar Kabir',
    instructorDesignation: 'Associate Professor, Dept. of Mathematics',
    prerequisites: ['None'],
    progress: 100,
    grade: 'A-',
    gradePoint: 3.5,
    marks: { ct: 16, mid: 24, final: 37, lab: 0, total: 77 },
    attendance: { totalClasses: 28, present: 24, late: 2, absent: 2 },
    description:
      'Limits, continuity, differentiation, Rolle’s and Mean Value Theorems, definite & indefinite integration, and applications in engineering.',
    syllabus: [
      'Module 1: Limits, Continuity & Differentiability',
      'Module 2: Successive Differentiation & Leibnitz Theorem',
      'Module 3: Integration Techniques & Reduction Formulas',
      'Module 4: Area, Volume & Improper Integrals',
    ],
    regDate: '12 Jan 2025',
  },
  {
    id: 'phy-101',
    code: 'PHY 101',
    title: 'Engineering Physics',
    credits: 3.0,
    semester: '1st Semester',
    semesterNum: 1,
    status: 'Completed',
    instructor: 'Dr. Nasrin Sultana',
    instructorDesignation: 'Professor, Dept. of Physics',
    prerequisites: ['None'],
    progress: 100,
    grade: 'A',
    gradePoint: 3.75,
    marks: { ct: 17, mid: 25, final: 40, lab: 0, total: 82 },
    attendance: { totalClasses: 28, present: 25, late: 1, absent: 2 },
    description:
      'Waves and oscillations, physical optics, electromagnetism, and modern quantum mechanics fundamentals for computer engineers.',
    syllabus: [
      'Module 1: Simple Harmonic Motion & Damped Oscillations',
      'Module 2: Interference, Diffraction & Polarization',
      'Module 3: Maxwell’s Equations & Electromagnetic Waves',
      'Module 4: Photoelectric Effect & Semiconductor Basics',
    ],
    regDate: '12 Jan 2025',
  },
  {
    id: 'eng-101',
    code: 'ENG 101',
    title: 'Communicative English',
    credits: 3.0,
    semester: '1st Semester',
    semesterNum: 1,
    status: 'Completed',
    instructor: 'Tahmina Akter',
    instructorDesignation: 'Senior Lecturer, Dept. of English',
    prerequisites: ['None'],
    progress: 100,
    grade: 'A',
    gradePoint: 3.75,
    marks: { ct: 18, mid: 25, final: 41, lab: 0, total: 84 },
    attendance: { totalClasses: 26, present: 24, late: 1, absent: 1 },
    description:
      'Academic writing, technical presentation skills, critical reading comprehension, and professional communication.',
    syllabus: [
      'Module 1: Academic Essay & Technical Report Structure',
      'Module 2: Listening & Phonetics Workshop',
      'Module 3: Public Speaking & Slide Delivery',
      'Module 4: Professional Correspondence & CV Crafting',
    ],
    regDate: '12 Jan 2025',
  },

  // Semester 2 (Completed - 13.5 Credits, GPA: 3.81)
  {
    id: 'cse-103',
    code: 'CSE 103',
    title: 'Discrete Mathematics',
    credits: 3.0,
    semester: '2nd Semester',
    semesterNum: 2,
    status: 'Completed',
    instructor: 'Dr. Mahmudul Hasan',
    instructorDesignation: 'Associate Professor, Dept. of CSE',
    prerequisites: ['MAT 101'],
    progress: 100,
    grade: 'A+',
    gradePoint: 4.0,
    marks: { ct: 19, mid: 28, final: 45, lab: 0, total: 92 },
    attendance: { totalClasses: 28, present: 27, late: 0, absent: 1 },
    description:
      'Propositional and predicate logic, proof techniques, set theory, combinatorics, recurrence relations, graph theory, and trees.',
    syllabus: [
      'Module 1: Propositional Logic, Quantifiers & Proof Methods',
      'Module 2: Sets, Functions, Sequences & Sums',
      'Module 3: Counting, Permutations & Recurrence Relations',
      'Module 4: Graph Theory, Euler/Hamilton Paths & Trees',
    ],
    regDate: '18 May 2025',
  },
  {
    id: 'cse-105',
    code: 'CSE 105',
    title: 'Object Oriented Programming',
    credits: 3.0,
    semester: '2nd Semester',
    semesterNum: 2,
    status: 'Completed',
    instructor: 'Md. Tariqul Islam',
    instructorDesignation: 'Assistant Professor, Dept. of CSE',
    prerequisites: ['CSE 101'],
    progress: 100,
    grade: 'A',
    gradePoint: 3.75,
    marks: { ct: 18, mid: 26, final: 41, lab: 0, total: 85 },
    attendance: { totalClasses: 28, present: 26, late: 1, absent: 1 },
    description:
      'Object-oriented design paradigms using Java/C++: encapsulation, inheritance, polymorphism, abstraction, exception handling, and multithreading.',
    syllabus: [
      'Module 1: Classes, Objects, Constructors & Encapsulation',
      'Module 2: Inheritance, Method Overriding & Polymorphism',
      'Module 3: Interfaces, Abstract Classes & Packages',
      'Module 4: Exception Handling, Collections & Multithreading',
    ],
    regDate: '18 May 2025',
  },
  {
    id: 'cse-106',
    code: 'CSE 106',
    title: 'Object Oriented Programming Lab',
    credits: 1.5,
    semester: '2nd Semester',
    semesterNum: 2,
    status: 'Completed',
    instructor: 'Md. Tariqul Islam',
    instructorDesignation: 'Assistant Professor, Dept. of CSE',
    prerequisites: ['CSE 102'],
    progress: 100,
    grade: 'A+',
    gradePoint: 4.0,
    marks: { ct: 0, mid: 0, final: 0, lab: 94, total: 94 },
    attendance: { totalClasses: 14, present: 14, late: 0, absent: 0 },
    description:
      'Building desktop GUI applications in JavaFX/Swing utilizing OOP design patterns and file persistence.',
    syllabus: [
      'Lab 1-4: Java Class Hierarchies & Polymorphic Arrays',
      'Lab 5-8: Custom Exceptions & File Serialization',
      'Lab 9-12: Event-Driven GUI & Multithreaded Tasks',
      'Lab 13-14: Final OOP Application Showcase',
    ],
    regDate: '18 May 2025',
  },
  {
    id: 'eee-101',
    code: 'EEE 101',
    title: 'Electrical Circuits',
    credits: 3.0,
    semester: '2nd Semester',
    semesterNum: 2,
    status: 'Completed',
    instructor: 'Engr. Sajjad Hossain',
    instructorDesignation: 'Assistant Professor, Dept. of EEE',
    prerequisites: ['PHY 101'],
    progress: 100,
    grade: 'A-',
    gradePoint: 3.5,
    marks: { ct: 16, mid: 23, final: 38, lab: 0, total: 77 },
    attendance: { totalClasses: 28, present: 23, late: 2, absent: 3 },
    description:
      'DC & AC circuit analysis, Kirchhoff’s laws, nodal/mesh analysis, Thevenin & Norton theorems, and phasor diagrams.',
    syllabus: [
      'Module 1: Ohm’s Law, KCL, KVL & Nodal/Mesh Analysis',
      'Module 2: Network Theorems & Superposition',
      'Module 3: AC Sinusoids, Phasors & Impedance',
      'Module 4: Resonance & Three-Phase Balanced Circuits',
    ],
    regDate: '18 May 2025',
  },
  {
    id: 'mat-103',
    code: 'MAT 103',
    title: 'Linear Algebra & Coordinate Geometry',
    credits: 3.0,
    semester: '2nd Semester',
    semesterNum: 2,
    status: 'Completed',
    instructor: 'Dr. Shahriar Kabir',
    instructorDesignation: 'Associate Professor, Dept. of Mathematics',
    prerequisites: ['MAT 101'],
    progress: 100,
    grade: 'A',
    gradePoint: 3.75,
    marks: { ct: 17, mid: 26, final: 40, lab: 0, total: 83 },
    attendance: { totalClasses: 28, present: 25, late: 1, absent: 2 },
    description:
      'Matrices, determinants, systems of linear equations, vector spaces, eigenvalues, eigenvectors, and 3D coordinate transformations.',
    syllabus: [
      'Module 1: Matrix Algebra, Rank & Gaussian Elimination',
      'Module 2: Vector Spaces, Basis & Linear Independence',
      'Module 3: Eigenvalues, Eigenvectors & Diagonalization',
      'Module 4: 3D Planes, Straight Lines & Conic Sections',
    ],
    regDate: '18 May 2025',
  },

  // Semester 3 (Completed - 15.0 Credits, GPA: 3.90)
  {
    id: 'cse-201',
    code: 'CSE 201',
    title: 'Data Structures & Algorithms',
    credits: 3.0,
    semester: '3rd Semester',
    semesterNum: 3,
    status: 'Completed',
    instructor: 'Dr. Mahmudul Hasan',
    instructorDesignation: 'Associate Professor, Dept. of CSE',
    prerequisites: ['CSE 103', 'CSE 105'],
    progress: 100,
    grade: 'A+',
    gradePoint: 4.0,
    marks: { ct: 20, mid: 28, final: 46, lab: 0, total: 94 },
    attendance: { totalClasses: 28, present: 27, late: 1, absent: 0 },
    description:
      'Asymptotic complexity, linked lists, stacks, queues, binary search trees, AVL/Red-Black trees, heaps, hash tables, and graph traversal algorithms.',
    syllabus: [
      'Module 1: Time/Space Complexity & Linear Data Structures',
      'Module 2: Recursion, Divide & Conquer, Sorting Algorithms',
      'Module 3: Binary Trees, BST, AVL Trees & Priority Heaps',
      'Module 4: Hashing, BFS, DFS, Dijkstra & Minimum Spanning Trees',
    ],
    regDate: '14 Sep 2025',
  },
  {
    id: 'cse-202',
    code: 'CSE 202',
    title: 'Data Structures & Algorithms Lab',
    credits: 1.5,
    semester: '3rd Semester',
    semesterNum: 3,
    status: 'Completed',
    instructor: 'Nusrat Jahan',
    instructorDesignation: 'Lecturer, Dept. of CSE',
    prerequisites: ['CSE 106'],
    progress: 100,
    grade: 'A+',
    gradePoint: 4.0,
    marks: { ct: 0, mid: 0, final: 0, lab: 95, total: 95 },
    attendance: { totalClasses: 14, present: 14, late: 0, absent: 0 },
    description:
      'Implementation of core data structures and algorithmic problem-solving contests on online judges.',
    syllabus: [
      'Lab 1-4: Linked Lists, Stacks & Queue Simulations',
      'Lab 5-8: QuickSort, MergeSort & Tree Traversals',
      'Lab 9-12: Graph Shortest Path & Disjoint Set Union',
      'Lab 13-14: Algorithmic Lab Contest',
    ],
    regDate: '14 Sep 2025',
  },
  {
    id: 'cse-203',
    code: 'CSE 203',
    title: 'Digital Logic Design',
    credits: 3.0,
    semester: '3rd Semester',
    semesterNum: 3,
    status: 'Completed',
    instructor: 'Engr. Kamrul Ahsan',
    instructorDesignation: 'Associate Professor, Dept. of CSE',
    prerequisites: ['EEE 101'],
    progress: 100,
    grade: 'A',
    gradePoint: 3.75,
    marks: { ct: 18, mid: 25, final: 41, lab: 0, total: 84 },
    attendance: { totalClasses: 28, present: 25, late: 1, absent: 2 },
    description:
      'Boolean algebra, Karnaugh maps, combinational circuits (adders, multiplexers, decoders), flip-flops, registers, and synchronous counters.',
    syllabus: [
      'Module 1: Number Systems, Boolean Algebra & Logic Gates',
      'Module 2: K-Map Simplification & Combinational Logic',
      'Module 3: Latches, Flip-Flops & Sequential State Machines',
      'Module 4: Shift Registers, Counters & Memory Units',
    ],
    regDate: '14 Sep 2025',
  },
  {
    id: 'cse-204',
    code: 'CSE 204',
    title: 'Digital Logic Design Lab',
    credits: 1.5,
    semester: '3rd Semester',
    semesterNum: 3,
    status: 'Completed',
    instructor: 'Engr. Kamrul Ahsan',
    instructorDesignation: 'Associate Professor, Dept. of CSE',
    prerequisites: ['EEE 101'],
    progress: 100,
    grade: 'A+',
    gradePoint: 4.0,
    marks: { ct: 0, mid: 0, final: 0, lab: 91, total: 91 },
    attendance: { totalClasses: 14, present: 13, late: 1, absent: 0 },
    description:
      'Breadboard trainer kit experiments and Logisim digital circuit design including 4-bit ALU and synchronous digital clock.',
    syllabus: [
      'Lab 1-4: Universal Gates & Adder/Subtractor Circuits',
      'Lab 5-8: Multiplexers, Decoders & 7-Segment Displays',
      'Lab 9-12: JK/D Flip-Flops & Modulo-N Counters',
      'Lab 13-14: Mini Hardware Logic Project',
    ],
    regDate: '14 Sep 2025',
  },
  {
    id: 'mat-201',
    code: 'MAT 201',
    title: 'Complex Variables & Fourier Analysis',
    credits: 3.0,
    semester: '3rd Semester',
    semesterNum: 3,
    status: 'Completed',
    instructor: 'Dr. Shahriar Kabir',
    instructorDesignation: 'Associate Professor, Dept. of Mathematics',
    prerequisites: ['MAT 103'],
    progress: 100,
    grade: 'A',
    gradePoint: 3.75,
    marks: { ct: 18, mid: 26, final: 39, lab: 0, total: 83 },
    attendance: { totalClasses: 28, present: 25, late: 0, absent: 3 },
    description:
      'Analytic functions, Cauchy-Riemann equations, contour integration, Laurent series, Fourier series, and Laplace transforms.',
    syllabus: [
      'Module 1: Complex Numbers & Cauchy-Riemann Equations',
      'Module 2: Cauchy Integral Theorem & Residue Calculus',
      'Module 3: Fourier Series & Fourier Transforms',
      'Module 4: Laplace Transforms & Differential Equations',
    ],
    regDate: '14 Sep 2025',
  },
  {
    id: 'eco-201',
    code: 'ECO 201',
    title: 'Principles of Economics',
    credits: 3.0,
    semester: '3rd Semester',
    semesterNum: 3,
    status: 'Completed',
    instructor: 'Dr. Rumana Haque',
    instructorDesignation: 'Associate Professor, Dept. of Economics',
    prerequisites: ['None'],
    progress: 100,
    grade: 'A',
    gradePoint: 3.75,
    marks: { ct: 17, mid: 26, final: 40, lab: 0, total: 83 },
    attendance: { totalClasses: 26, present: 23, late: 1, absent: 2 },
    description:
      'Microeconomic supply-demand equilibrium, elasticity, production costs, macroeconomic GDP, inflation, and digital economy fundamentals.',
    syllabus: [
      'Module 1: Demand, Supply & Market Equilibrium',
      'Module 2: Consumer Behavior & Production Cost Curves',
      'Module 3: Market Structures (Monopoly & Oligopoly)',
      'Module 4: National Income, Monetary & Fiscal Policy',
    ],
    regDate: '14 Sep 2025',
  },

  // Semester 4 (Current / Ongoing - 13.5 Credits)
  {
    id: 'cse-301',
    code: 'CSE 301',
    title: 'Database Management Systems',
    credits: 3.0,
    semester: '4th Semester',
    semesterNum: 4,
    status: 'In Progress',
    instructor: 'Farhana Yasmin',
    instructorDesignation: 'Assistant Professor, Dept. of CSE',
    prerequisites: ['CSE 201'],
    progress: 72,
    grade: null,
    gradePoint: null,
    marks: { ct: 19, mid: 27, final: null, lab: null, total: 46 },
    attendance: { totalClasses: 20, present: 19, late: 0, absent: 1 },
    description:
      'Relational database modeling, ER diagrams, SQL, relational algebra, functional dependencies, normalization (1NF–BCNF), ACID transactions, and indexing.',
    syllabus: [
      'Module 1: DBMS Architecture & Entity-Relationship Modeling',
      'Module 2: Relational Algebra & Advanced SQL Queries',
      'Module 3: Schema Refinement & Normalization (1NF to BCNF)',
      'Module 4: Transaction Concurrency, Locking & B+ Tree Indexing',
    ],
    regDate: '10 Aug 2026',
  },
  {
    id: 'cse-302',
    code: 'CSE 302',
    title: 'Database Management Systems Lab',
    credits: 1.5,
    semester: '4th Semester',
    semesterNum: 4,
    status: 'In Progress',
    instructor: 'Farhana Yasmin',
    instructorDesignation: 'Assistant Professor, Dept. of CSE',
    prerequisites: ['CSE 202'],
    progress: 75,
    grade: null,
    gradePoint: null,
    marks: { ct: 0, mid: 0, final: 0, lab: 45, total: 45 },
    attendance: { totalClasses: 10, present: 10, late: 0, absent: 0 },
    description:
      'PostgreSQL/MySQL schema implementation, triggers, stored procedures, query optimization, and full-stack database integration.',
    syllabus: [
      'Lab 1-3: DDL, DML & Complex Joins in PostgreSQL',
      'Lab 4-6: Views, Subqueries & Aggregate Analytics',
      'Lab 7-9: Stored Procedures, Triggers & Transactions',
      'Lab 10-12: University ERP Mini-Database Project',
    ],
    regDate: '10 Aug 2026',
  },
  {
    id: 'cse-303',
    code: 'CSE 303',
    title: 'Computer Networks',
    credits: 3.0,
    semester: '4th Semester',
    semesterNum: 4,
    status: 'In Progress',
    instructor: 'Dr. Tanvir Ahmed',
    instructorDesignation: 'Professor, Dept. of CSE',
    prerequisites: ['CSE 201'],
    progress: 68,
    grade: null,
    gradePoint: null,
    marks: { ct: 17, mid: 25, final: null, lab: null, total: 42 },
    attendance: { totalClasses: 20, present: 17, late: 1, absent: 2 },
    description:
      'OSI & TCP/IP protocol suites, HTTP/DNS, transport layer congestion control, IPv4/IPv6 subnetting, OSPF/BGP routing, and wireless LANs.',
    syllabus: [
      'Module 1: Network Edge, Core, OSI & TCP/IP Layers',
      'Module 2: Application Layer (HTTP, DNS, SMTP, Sockets)',
      'Module 3: Transport Layer (UDP, TCP Flow & Congestion Control)',
      'Module 4: Network Layer (IP Subnetting, CIDR, Routing Algorithms)',
    ],
    regDate: '10 Aug 2026',
  },
  {
    id: 'cse-304',
    code: 'CSE 304',
    title: 'Computer Networks Lab',
    credits: 1.5,
    semester: '4th Semester',
    semesterNum: 4,
    status: 'In Progress',
    instructor: 'Nusrat Jahan',
    instructorDesignation: 'Lecturer, Dept. of CSE',
    prerequisites: ['CSE 202'],
    progress: 70,
    grade: null,
    gradePoint: null,
    marks: { ct: 0, mid: 0, final: 0, lab: 43, total: 43 },
    attendance: { totalClasses: 10, present: 9, late: 0, absent: 1 },
    description:
      'Cisco Packet Tracer network topologies, VLSM subnetting, VLAN trunking, OSPF routing configuration, and Wireshark packet inspection.',
    syllabus: [
      'Lab 1-3: Crimping, Wireshark Capture & HTTP Analysis',
      'Lab 4-6: VLSM IP Subnetting & Static Routing',
      'Lab 7-9: Dynamic Routing (RIPv2, OSPF) & VLANs',
      'Lab 10-12: Enterprise Campus Network Simulation',
    ],
    regDate: '10 Aug 2026',
  },
  {
    id: 'cse-305',
    code: 'CSE 305',
    title: 'Software Engineering',
    credits: 3.0,
    semester: '4th Semester',
    semesterNum: 4,
    status: 'In Progress',
    instructor: 'Md. Tariqul Islam',
    instructorDesignation: 'Assistant Professor, Dept. of CSE',
    prerequisites: ['CSE 105'],
    progress: 65,
    grade: null,
    gradePoint: null,
    marks: { ct: 16, mid: 22, final: null, lab: null, total: 38 },
    attendance: { totalClasses: 20, present: 14, late: 1, absent: 5 },
    description:
      'SDLC models, Agile/Scrum methodology, SRS documentation, UML modeling, software architecture patterns, automated testing, and DevOps CI/CD.',
    syllabus: [
      'Module 1: Software Process Models & Agile Scrum',
      'Module 2: Requirements Engineering & IEEE SRS',
      'Module 3: System Modeling with UML & Design Patterns',
      'Module 4: Software Verification, QA Testing & Maintenance',
    ],
    regDate: '10 Aug 2026',
  },
  {
    id: 'cse-306',
    code: 'CSE 306',
    title: 'Software Engineering Lab',
    credits: 1.5,
    semester: '4th Semester',
    semesterNum: 4,
    status: 'In Progress',
    instructor: 'Md. Tariqul Islam',
    instructorDesignation: 'Assistant Professor, Dept. of CSE',
    prerequisites: ['CSE 106'],
    progress: 70,
    grade: null,
    gradePoint: null,
    marks: { ct: 0, mid: 0, final: 0, lab: 42, total: 42 },
    attendance: { totalClasses: 10, present: 8, late: 1, absent: 1 },
    description:
      'Team-based Agile software development sprint cycle, Git workflows, UML diagramming, unit testing, and SaaS prototype delivery.',
    syllabus: [
      'Lab 1-3: Git Branching, Jira Sprints & SRS Spec',
      'Lab 4-6: Use Case, Class & Sequence Diagrams',
      'Lab 7-9: Full-Stack Sprint Implementation',
      'Lab 10-12: Automated Testing & Product Demo',
    ],
    regDate: '10 Aug 2026',
  },

  // Semester 5 (Upcoming / Planned - 12.0 Credits)
  {
    id: 'cse-401',
    code: 'CSE 401',
    title: 'Operating Systems',
    credits: 3.0,
    semester: '5th Semester',
    semesterNum: 5,
    status: 'Upcoming',
    instructor: 'Dr. Tanvir Ahmed',
    instructorDesignation: 'Professor, Dept. of CSE',
    prerequisites: ['CSE 201', 'CSE 203'],
    progress: 0,
    grade: null,
    gradePoint: null,
    marks: null,
    attendance: { totalClasses: 0, present: 0, late: 0, absent: 0 },
    description:
      'Process scheduling, concurrency & synchronization, deadlocks, virtual memory paging, file system implementation, and Linux kernel internals.',
    syllabus: [
      'Module 1: OS Structures, Processes & Threads',
      'Module 2: CPU Scheduling & Process Synchronization',
      'Module 3: Deadlocks & Virtual Memory Management',
      'Module 4: File Systems & I/O Subsystems',
    ],
    regDate: 'Pre-Advised',
  },
  {
    id: 'cse-403',
    code: 'CSE 403',
    title: 'Artificial Intelligence',
    credits: 3.0,
    semester: '5th Semester',
    semesterNum: 5,
    status: 'Upcoming',
    instructor: 'Dr. Mahmudul Hasan',
    instructorDesignation: 'Associate Professor, Dept. of CSE',
    prerequisites: ['CSE 201', 'CSE 103'],
    progress: 0,
    grade: null,
    gradePoint: null,
    marks: null,
    attendance: { totalClasses: 0, present: 0, late: 0, absent: 0 },
    description:
      'Uninformed & heuristic search (A*), adversarial game playing, constraint satisfaction, knowledge representation, probabilistic reasoning, and ML foundations.',
    syllabus: [
      'Module 1: Intelligent Agents & State-Space Search',
      'Module 2: Heuristic Search (A*) & Minimax Alpha-Beta',
      'Module 3: Propositional/First-Order Logic & Planning',
      'Module 4: Bayesian Networks & Introduction to Neural Nets',
    ],
    regDate: 'Pre-Advised',
  },
  {
    id: 'cse-405',
    code: 'CSE 405',
    title: 'Algorithm Design & Analysis',
    credits: 3.0,
    semester: '5th Semester',
    semesterNum: 5,
    status: 'Upcoming',
    instructor: 'Prof. Dr. A. K. M. Fazlul Haque',
    instructorDesignation: 'Professor, Dept. of CSE',
    prerequisites: ['CSE 201'],
    progress: 0,
    grade: null,
    gradePoint: null,
    marks: null,
    attendance: { totalClasses: 0, present: 0, late: 0, absent: 0 },
    description:
      'Greedy paradigm, dynamic programming, network flow, string matching, amortized analysis, and NP-completeness theory.',
    syllabus: [
      'Module 1: Master Theorem & Greedy Algorithms',
      'Module 2: Dynamic Programming Optimization',
      'Module 3: All-Pairs Shortest Path & Max-Flow Min-Cut',
      'Module 4: P, NP, NP-Complete & Approximation Algorithms',
    ],
    regDate: 'Pre-Advised',
  },
  {
    id: 'cse-407',
    code: 'CSE 407',
    title: 'Microprocessors & Microcontrollers',
    credits: 3.0,
    semester: '5th Semester',
    semesterNum: 5,
    status: 'Upcoming',
    instructor: 'Engr. Kamrul Ahsan',
    instructorDesignation: 'Associate Professor, Dept. of CSE',
    prerequisites: ['CSE 203'],
    progress: 0,
    grade: null,
    gradePoint: null,
    marks: null,
    attendance: { totalClasses: 0, present: 0, late: 0, absent: 0 },
    description:
      'Intel 8086 architecture, x86 assembly programming, memory interfacing, interrupt controllers, and ARM/Arduino embedded systems.',
    syllabus: [
      'Module 1: 8086 Internal Architecture & Addressing Modes',
      'Module 2: Assembly Language Instruction Set & Interrupts',
      'Module 3: Programmable Peripheral Interface (8255 PPI)',
      'Module 4: Microcontroller Architecture & IoT Interfacing',
    ],
    regDate: 'Pre-Advised',
  },
];

// Weekly Class Routine (BUBT standard Saturday to Thursday schedule)
const INITIAL_ROUTINE = [
  {
    id: 'rt-1',
    day: 'Saturday',
    courseCode: 'CSE 301',
    courseTitle: 'Database Management Systems',
    time: '09:00 AM - 10:30 AM',
    startHour: 9,
    room: 'Building 2 - Room 405',
    teacher: 'Farhana Yasmin',
    type: 'Theory',
    color: 'indigo',
  },
  {
    id: 'rt-2',
    day: 'Saturday',
    courseCode: 'CSE 303',
    courseTitle: 'Computer Networks',
    time: '11:00 AM - 12:30 PM',
    startHour: 11,
    room: 'Building 2 - Room 502',
    teacher: 'Dr. Tanvir Ahmed',
    type: 'Theory',
    color: 'cyan',
  },
  {
    id: 'rt-3',
    day: 'Sunday',
    courseCode: 'CSE 305',
    courseTitle: 'Software Engineering',
    time: '10:30 AM - 12:00 PM',
    startHour: 10.5,
    room: 'Building 1 - Room 308',
    teacher: 'Md. Tariqul Islam',
    type: 'Theory',
    color: 'violet',
  },
  {
    id: 'rt-4',
    day: 'Sunday',
    courseCode: 'CSE 302',
    courseTitle: 'Database Management Systems Lab',
    time: '02:00 PM - 04:30 PM',
    startHour: 14,
    room: 'Building 3 - Database Lab 02',
    teacher: 'Farhana Yasmin',
    type: 'Lab',
    color: 'emerald',
  },
  {
    id: 'rt-5',
    day: 'Monday',
    courseCode: 'CSE 301',
    courseTitle: 'Database Management Systems',
    time: '09:00 AM - 10:30 AM',
    startHour: 9,
    room: 'Building 2 - Room 405',
    teacher: 'Farhana Yasmin',
    type: 'Theory',
    color: 'indigo',
  },
  {
    id: 'rt-6',
    day: 'Monday',
    courseCode: 'CSE 304',
    courseTitle: 'Computer Networks Lab',
    time: '01:30 PM - 04:00 PM',
    startHour: 13.5,
    room: 'Building 3 - Network Lab 01',
    teacher: 'Nusrat Jahan',
    type: 'Lab',
    color: 'amber',
  },
  {
    id: 'rt-7',
    day: 'Tuesday',
    courseCode: 'CSE 303',
    courseTitle: 'Computer Networks',
    time: '11:00 AM - 12:30 PM',
    startHour: 11,
    room: 'Building 2 - Room 502',
    teacher: 'Dr. Tanvir Ahmed',
    type: 'Theory',
    color: 'cyan',
  },
  {
    id: 'rt-8',
    day: 'Tuesday',
    courseCode: 'CSE 305',
    courseTitle: 'Software Engineering',
    time: '02:00 PM - 03:30 PM',
    startHour: 14,
    room: 'Building 1 - Room 308',
    teacher: 'Md. Tariqul Islam',
    type: 'Theory',
    color: 'violet',
  },
  {
    id: 'rt-9',
    day: 'Wednesday',
    courseCode: 'CSE 306',
    courseTitle: 'Software Engineering Lab',
    time: '10:00 AM - 12:30 PM',
    startHour: 10,
    room: 'Building 3 - Software Lab 03',
    teacher: 'Md. Tariqul Islam',
    type: 'Lab',
    color: 'rose',
  },
  {
    id: 'rt-10',
    day: 'Thursday',
    courseCode: 'CSE 301',
    courseTitle: 'DBMS Extra Tutorial / Counseling',
    time: '11:30 AM - 12:30 PM',
    startHour: 11.5,
    room: 'Building 2 - Faculty Room 412',
    teacher: 'Farhana Yasmin',
    type: 'Counseling',
    color: 'indigo',
  },
];

const SCHEDULE_NOTICES = [
  {
    id: 'sn-1',
    type: 'Rescheduled',
    course: 'CSE 305 - Software Engineering',
    detail: 'Tuesday 02:00 PM lecture shifted from Room 304 to Building 1 - Room 308.',
    date: 'Updated 2 days ago',
  },
  {
    id: 'sn-2',
    type: 'Cancelled',
    course: 'CSE 303 - Computer Networks',
    detail: 'Last week’s Saturday class was cancelled due to inter-university programming contest; makeup completed.',
    date: '21 Nov 2026',
  },
];

// Weekly Academic Engagement Data (Saturday to Thursday)
const WEEKLY_ENGAGEMENT_DATA = [
  { day: 'Sat', lecture: 3.0, lab: 0.0, selfStudy: 2.5 },
  { day: 'Sun', lecture: 1.5, lab: 2.5, selfStudy: 3.0 },
  { day: 'Mon', lecture: 1.5, lab: 2.5, selfStudy: 2.8 },
  { day: 'Tue', lecture: 3.0, lab: 0.0, selfStudy: 3.2 },
  { day: 'Wed', lecture: 0.0, lab: 2.5, selfStudy: 3.5 },
  { day: 'Thu', lecture: 1.0, lab: 1.5, selfStudy: 2.2 },
];

// Detailed Attendance Logs for History & Calendar
const INITIAL_ATTENDANCE_LOGS = [
  { id: 'att-1', date: '2026-11-30', courseCode: 'CSE 301', courseTitle: 'Database Management Systems', status: 'Present', topic: 'Transaction ACID Properties' },
  { id: 'att-2', date: '2026-11-30', courseCode: 'CSE 303', courseTitle: 'Computer Networks', status: 'Present', topic: 'OSPF Link-State Routing' },
  { id: 'att-3', date: '2026-11-29', courseCode: 'CSE 305', courseTitle: 'Software Engineering', status: 'Absent', topic: 'Black-Box & White-Box Testing' },
  { id: 'att-4', date: '2026-11-29', courseCode: 'CSE 302', courseTitle: 'DBMS Lab', status: 'Present', topic: 'PL/pgSQL Triggers' },
  { id: 'att-5', date: '2026-11-28', courseCode: 'CSE 301', courseTitle: 'Database Management Systems', status: 'Present', topic: 'BCNF Decomposition' },
  { id: 'att-6', date: '2026-11-28', courseCode: 'CSE 304', courseTitle: 'Computer Networks Lab', status: 'Present', topic: 'Multi-Area OSPF in Packet Tracer' },
  { id: 'att-7', date: '2026-11-26', courseCode: 'CSE 303', courseTitle: 'Computer Networks', status: 'Late', topic: 'IPv4 CIDR & NAT' },
  { id: 'att-8', date: '2026-11-26', courseCode: 'CSE 305', courseTitle: 'Software Engineering', status: 'Absent', topic: 'Observer & Singleton Patterns' },
  { id: 'att-9', date: '2026-11-25', courseCode: 'CSE 306', courseTitle: 'Software Engineering Lab', status: 'Present', topic: 'Sprint 2 Code Review' },
  { id: 'att-10', date: '2026-11-23', courseCode: 'CSE 301', courseTitle: 'Database Management Systems', status: 'Present', topic: '3NF & Functional Dependencies' },
  { id: 'att-11', date: '2026-11-22', courseCode: 'CSE 305', courseTitle: 'Software Engineering', status: 'Late', topic: 'UML Sequence Diagrams' },
  { id: 'att-12', date: '2026-11-19', courseCode: 'CSE 303', courseTitle: 'Computer Networks', status: 'Present', topic: 'TCP Congestion Control (Reno)' },
];

// Initial Academic Documents
const INITIAL_DOCUMENTS = [
  {
    id: 'doc-1',
    title: 'Unofficial Academic Grade Sheet (Semesters 1–3)',
    category: 'Transcript',
    fileName: 'BUBT_Demo_Transcript_20245103142.pdf',
    fileSize: '420 KB',
    uploadDate: '05 Oct 2026',
    status: 'System Demo Record',
    summary: 'Cumulative CGPA: 3.82 | Completed Credits: 42.0 | Intake 57, Sec 4',
    contentPreview:
      'BANGLADESH UNIVERSITY OF BUSINESS AND TECHNOLOGY (BUBT)\nDEMO ACADEMIC RECORD — NOT AN OFFICIAL UNIVERSITY TRANSCRIPT\n\nStudent Name: Abdullah Al Kawser\nStudent ID: 20245103142-DEMO\nProgram: B.Sc. in Computer Science & Engineering (CSE)\nIntake: 57 | Section: 4\n\nCompleted Semesters: 3\nTotal Credits Earned: 42.00\nCumulative GPA (CGPA): 3.82 / 4.00\nAcademic Standing: Dean’s Honors List (Demo)',
  },
  {
    id: 'doc-2',
    title: '4th Semester Course Registration Slip (Fall 2026)',
    category: 'Registration',
    fileName: 'Course_Registration_Fall2026_Sec4.pdf',
    fileSize: '285 KB',
    uploadDate: '12 Aug 2026',
    status: 'System Demo Record',
    summary: 'Registered 6 courses (13.5 Credits) advised by Dr. Mahmudul Hasan.',
    contentPreview:
      'BUBT COURSE REGISTRATION SLIP (DEMO)\nSemester: 4th Semester (Fall 2026)\nStudent: Abdullah Al Kawser (20245103142-DEMO)\n\nRegistered Courses:\n1. CSE 301 - Database Management Systems (3.0 Cr)\n2. CSE 302 - DBMS Lab (1.5 Cr)\n3. CSE 303 - Computer Networks (3.0 Cr)\n4. CSE 304 - Computer Networks Lab (1.5 Cr)\n5. CSE 305 - Software Engineering (3.0 Cr)\n6. CSE 306 - Software Engineering Lab (1.5 Cr)\nTotal Registered Credits: 13.50',
  },
  {
    id: 'doc-3',
    title: 'Final Term Examination Admit Card (Fall 2026)',
    category: 'Admit Card',
    fileName: 'Admit_Card_Final_Fall2026_Demo.pdf',
    fileSize: '310 KB',
    uploadDate: '25 Nov 2026',
    status: 'System Demo Record',
    summary: 'Valid for Final Term Examinations in Building 1 & Building 2 Exam Halls.',
    contentPreview:
      'BUBT EXAMINATION CONTROLLER OFFICE (DEMO ADMIT CARD)\nExamination: Final Term Examination — Fall 2026\nCandidate: Abdullah Al Kawser | ID: 20245103142-DEMO\nDepartment: CSE | Intake: 57 | Section: 4\n\nCleared Courses: CSE 301, CSE 302, CSE 303, CSE 304, CSE 305, CSE 306\nNote: Bring student ID card to the examination hall.',
  },
  {
    id: 'doc-4',
    title: 'Student Academic Profile & Identity Dossier',
    category: 'Profile',
    fileName: 'Student_Dossier_Abdullah_Al_Kawser.pdf',
    fileSize: '195 KB',
    uploadDate: '15 Jan 2025',
    status: 'System Demo Record',
    summary: 'Official demo enrollment record, advisor assignment & emergency contacts.',
    contentPreview:
      'BUBT STUDENT PROFILE RECORD (DEMO)\nFull Name: Abdullah Al Kawser\nStudent ID: 20245103142-DEMO\nDepartment: Computer Science & Engineering\nIntake: 57 | Section: 4\nFaculty Advisor: Dr. Mahmudul Hasan',
  },
];

// ============================================================================
// 2. UTILITY FUNCTIONS & HELPERS
// ============================================================================

const STORAGE_KEYS = {
  THEME: 'bubt_demo_theme_v1',
  COURSES: 'bubt_demo_courses_v1',
  REMINDERS: 'bubt_demo_reminders_v1',
  DOCS: 'bubt_demo_docs_v1',
  SETTINGS: 'bubt_demo_settings_v1',
};

function calculateAcademicMetrics(courses, targetDegreeCredits = 148) {
  const completedCourses = courses.filter((c) => c.status === 'Completed' && c.gradePoint !== null);
  const ongoingCourses = courses.filter((c) => c.status === 'In Progress');
  const upcomingCourses = courses.filter((c) => c.status === 'Upcoming');

  const completedCredits = completedCourses.reduce((sum, c) => sum + c.credits, 0);
  const ongoingCredits = ongoingCourses.reduce((sum, c) => sum + c.credits, 0);
  const totalQualityPoints = completedCourses.reduce((sum, c) => sum + c.credits * c.gradePoint, 0);
  const cgpa = completedCredits > 0 ? Number((totalQualityPoints / completedCredits).toFixed(2)) : 0;

  // Semester-wise GPA breakdown
  const semesterMap = {};
  completedCourses.forEach((c) => {
    if (!semesterMap[c.semesterNum]) {
      semesterMap[c.semesterNum] = {
        semesterNum: c.semesterNum,
        semester: c.semester,
        shortName: `Sem ${c.semesterNum}`,
        credits: 0,
        qualityPoints: 0,
        courses: [],
      };
    }
    semesterMap[c.semesterNum].credits += c.credits;
    semesterMap[c.semesterNum].qualityPoints += c.credits * c.gradePoint;
    semesterMap[c.semesterNum].courses.push(c);
  });

  let runningCredits = 0;
  let runningPoints = 0;
  const semesterHistory = Object.values(semesterMap)
    .sort((a, b) => a.semesterNum - b.semesterNum)
    .map((sem) => {
      const gpa = Number((sem.qualityPoints / sem.credits).toFixed(2));
      runningCredits += sem.credits;
      runningPoints += sem.qualityPoints;
      const cumulativeCgpa = Number((runningPoints / runningCredits).toFixed(2));
      return {
        ...sem,
        gpa,
        cumulativeCgpa,
      };
    });

  // Attendance calculation (current ongoing semester courses with classes held)
  const activeAttendanceCourses = ongoingCourses.filter((c) => c.attendance.totalClasses > 0);
  const totalClassesHeld = activeAttendanceCourses.reduce((s, c) => s + c.attendance.totalClasses, 0);
  const totalPresent = activeAttendanceCourses.reduce((s, c) => s + c.attendance.present, 0);
  const totalLate = activeAttendanceCourses.reduce((s, c) => s + c.attendance.late, 0);
  const totalAbsent = activeAttendanceCourses.reduce((s, c) => s + c.attendance.absent, 0);

  // Count Present + 0.5 weight for Late (or full present depending on convention; let's compute clear percentage)
  const effectiveAttended = totalPresent + totalLate * 0.5;
  const overallAttendancePct =
    totalClassesHeld > 0 ? Number(((effectiveAttended / totalClassesHeld) * 100).toFixed(1)) : 100;

  const remainingCredits = Math.max(0, Number((targetDegreeCredits - completedCredits).toFixed(1)));
  const completionPct = Math.min(100, Number(((completedCredits / targetDegreeCredits) * 100).toFixed(1)));

  return {
    completedCourses,
    ongoingCourses,
    upcomingCourses,
    completedCredits,
    ongoingCredits,
    remainingCredits,
    completionPct,
    cgpa,
    completedSemestersCount: semesterHistory.length,
    semesterHistory,
    overallAttendancePct,
    totalClassesHeld,
    totalPresent,
    totalLate,
    totalAbsent,
  };
}

function downloadTextFile(filename, content, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ============================================================================
// 3. REUSABLE UI & MOTION PRIMITIVES
// ============================================================================

function AnimatedNumber({ value, decimals = 0, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const duration = 650;
    const startValue = 0;
    const endValue = Number(value) || 0;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (endValue - startValue) * eased;
      setDisplayValue(current);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    const frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span>
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function GlassCard({ children, className = '', onClick, hover = false }) {
  return (
    <motion.div
      whileHover={hover ? { y: -3, transition: { duration: 0.2 } } : undefined}
      onClick={onClick}
      className={`rounded-2xl border backdrop-blur-xl transition-colors duration-200 bg-white/85 dark:bg-slate-900/75 border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md dark:shadow-slate-950/40 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Badge({ children, variant = 'indigo', className = '' }) {
  const variants = {
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
    violet: 'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30',
    cyan: 'bg-cyan-50 text-cyan-700 border-cyan-200/80 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    amber: 'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    rose: 'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    slate: 'bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        variants[variant] || variants.indigo
      } ${className}`}
    >
      {children}
    </span>
  );
}

function Modal({ isOpen, onClose, title, subtitle, children, maxWidth = 'max-w-2xl' }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className={`relative z-10 w-full ${maxWidth} max-h-[88vh] overflow-hidden flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl`}
          >
            <div className="flex items-start justify-between px-6 py-4 border-b border-slate-200/80 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
                {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// ============================================================================
// 4. MODULE 1: OVERVIEW / HOME DASHBOARD (VIBRANT MULTI-CHART EDITION)
// ============================================================================

function OverviewModule({
  metrics,
  courses,
  routine,
  attendanceThreshold,
  onNavigate,
  onDownloadTranscript,
  notify,
}) {
  const [activePieIndex, setActivePieIndex] = useState(0);

  // Today's classes (fallback to Saturday if today is Friday)
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = dayNames[new Date().getDay()];
  const effectiveDay = todayName === 'Friday' ? 'Saturday' : todayName;
  const todaysClasses = routine.filter((r) => r.day === effectiveDay);

  // 1. Pie/Donut Data: Credit & Course Category Distribution
  const categoryDistribution = useMemo(() => {
    const groups = {
      'Core CSE Theory': { name: 'Core CSE Theory', credits: 0, color: '#6366F1' },
      'Lab & Practical': { name: 'Lab & Practical', credits: 0, color: '#06B6D4' },
      'Math & Science': { name: 'Math & Science', credits: 0, color: '#8B5CF6' },
      'Engineering & GenEd': { name: 'Engineering & GenEd', credits: 0, color: '#10B981' },
    };

    courses
      .filter((c) => c.status !== 'Upcoming')
      .forEach((c) => {
        if (c.title.toLowerCase().includes('lab')) {
          groups['Lab & Practical'].credits += c.credits;
        } else if (c.code.startsWith('CSE')) {
          groups['Core CSE Theory'].credits += c.credits;
        } else if (c.code.startsWith('MAT') || c.code.startsWith('PHY')) {
          groups['Math & Science'].credits += c.credits;
        } else {
          groups['Engineering & GenEd'].credits += c.credits;
        }
      });

    return Object.values(groups).filter((g) => g.credits > 0);
  }, [courses]);

  const totalCategorizedCredits = useMemo(
    () => categoryDistribution.reduce((sum, item) => sum + item.credits, 0),
    [categoryDistribution]
  );

  // 2. Grouped Bar Chart Data: Semester GPA vs Credit Load Comparison
  const semesterComparisonData = useMemo(() => {
    const history = metrics.semesterHistory.map((s) => ({
      name: s.shortName,
      fullLabel: s.semester,
      gpa: s.gpa,
      credits: s.credits,
      avgScore: Number(
        (
          s.courses.reduce((acc, c) => acc + (c.marks?.total || 85), 0) /
          Math.max(1, s.courses.length)
        ).toFixed(1)
      ),
    }));
    // Append active 4th semester credit load
    history.push({
      name: 'Sem 4 (Act)',
      fullLabel: '4th Semester (In Progress)',
      gpa: 3.85,
      credits: metrics.ongoingCredits,
      avgScore: 88.0,
    });
    return history;
  }, [metrics]);

  // 3. New Chart Card #2: Subject Mastery & Attendance Index (Key CSE Courses)
  const subjectMasteryData = useMemo(() => {
    const targetCodes = ['CSE 201', 'CSE 105', 'CSE 301', 'CSE 103', 'CSE 203', 'CSE 303', 'CSE 305'];
    const palette = ['#6366F1', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EC4899', '#3B82F6'];
    return targetCodes
      .map((code, idx) => {
        const found = courses.find((c) => c.code === code);
        if (!found) return null;
        const attPct =
          found.attendance.totalClasses > 0
            ? Math.round(((found.attendance.present + found.attendance.late * 0.5) / found.attendance.totalClasses) * 100)
            : 90;
        const masteryPct =
          found.marks?.total != null
            ? found.status === 'Completed'
              ? found.marks.total
              : Math.min(98, Math.round((found.marks.total / 50) * 100))
            : 84;
        return {
          code: found.code,
          title: found.title,
          attendance: attPct,
          mastery: masteryPct,
          color: palette[idx % palette.length],
        };
      })
      .filter(Boolean);
  }, [courses]);

  // 4. New Chart Card #3: Cumulative Grade Breakdown (A+, A, A-, B+)
  const gradeBreakdownData = useMemo(() => {
    const counts = { 'A+': 0, A: 0, 'A-': 0, 'B+': 0 };
    metrics.completedCourses.forEach((c) => {
      if (counts[c.grade] !== undefined) {
        counts[c.grade] += 1;
      }
    });
    const total = Math.max(1, metrics.completedCourses.length);
    return [
      { grade: 'A+ (4.00)', short: 'A+', count: counts['A+'], pct: Math.round((counts['A+'] / total) * 100), color: '#10B981' },
      { grade: 'A (3.75)', short: 'A', count: counts['A'], pct: Math.round((counts['A'] / total) * 100), color: '#6366F1' },
      { grade: 'A- (3.50)', short: 'A-', count: counts['A-'], pct: Math.round((counts['A-'] / total) * 100), color: '#06B6D4' },
      { grade: 'B+ (3.25)', short: 'B+', count: counts['B+'], pct: Math.round((counts['B+'] / total) * 100), color: '#F59E0B' },
    ];
  }, [metrics.completedCourses]);

  const statCards = [
    {
      label: 'Current CGPA',
      value: metrics.cgpa,
      decimals: 2,
      suffix: ' / 4.00',
      sub: 'Top 8% in Intake 57 (Demo)',
      trend: '+0.08 vs Sem 2',
      icon: Award,
      gradient: 'from-indigo-500 to-violet-600',
      ring: 'ring-indigo-500/20',
      action: () => onNavigate('results'),
    },
    {
      label: 'Completed Credits',
      value: metrics.completedCredits,
      decimals: 1,
      suffix: ' Cr',
      sub: `${metrics.completedCourses.length} courses passed`,
      trend: '100% Pass Rate',
      icon: CheckCircle2,
      gradient: 'from-emerald-500 to-teal-600',
      ring: 'ring-emerald-500/20',
      action: () => onNavigate('progress'),
    },
    {
      label: 'Overall Attendance',
      value: metrics.overallAttendancePct,
      decimals: 1,
      suffix: '%',
      sub: `Min policy: ${attendanceThreshold}%`,
      trend: metrics.overallAttendancePct >= attendanceThreshold ? 'Eligible Standing' : 'Action Needed',
      icon: UserCheck,
      gradient: 'from-cyan-500 to-blue-600',
      ring: 'ring-cyan-500/20',
      action: () => onNavigate('attendance'),
    },
    {
      label: 'Registered Courses',
      value: metrics.ongoingCourses.length,
      decimals: 0,
      suffix: ' Courses',
      sub: `${metrics.ongoingCredits.toFixed(1)} Credits in 4th Sem`,
      trend: 'Fall 2026 Active',
      icon: BookOpen,
      gradient: 'from-violet-500 to-purple-600',
      ring: 'ring-violet-500/20',
      action: () => onNavigate('courses'),
    },
    {
      label: 'Completed Semesters',
      value: metrics.completedSemestersCount,
      decimals: 0,
      suffix: ' Semesters',
      sub: 'Currently in 4th Semester',
      trend: 'On-Time Track',
      icon: Layers,
      gradient: 'from-amber-500 to-orange-600',
      ring: 'ring-amber-500/20',
      action: () => onNavigate('progress'),
    },
    {
      label: 'Remaining Credits',
      value: metrics.remainingCredits,
      decimals: 1,
      suffix: ' Cr',
      sub: `${metrics.completionPct}% Degree Complete`,
      trend: 'Target: 148.0 Cr',
      icon: GraduationCap,
      gradient: 'from-rose-500 to-pink-600',
      ring: 'ring-rose-500/20',
      action: () => onNavigate('progress'),
    },
  ];

  const recentActivities = [
    {
      id: 'act-1',
      title: 'Attendance Updated: CSE 301 (Database Management Systems)',
      desc: 'Marked Present for Lecture 20 • Course attendance at 95.0%',
      time: 'Today, 10:35 AM',
      badge: 'Attendance',
      variant: 'emerald',
    },
    {
      id: 'act-2',
      title: 'Midterm Marks Verified: CSE 301 & CSE 303',
      desc: 'Scored 27/30 in DBMS and 25/30 in Computer Networks',
      time: '2 days ago',
      badge: 'Result',
      variant: 'cyan',
    },
    {
      id: 'act-3',
      title: 'Classroom Update: CSE 305 (Software Engineering)',
      desc: 'Tuesday lecture relocated to Building 1 - Room 308',
      time: '4 days ago',
      badge: 'Routine',
      variant: 'amber',
    },
    {
      id: 'act-4',
      title: 'Registration Dossier Archived in Digital Vault',
      desc: 'Fall 2026 13.5-credit registration slip available for download',
      time: '1 week ago',
      badge: 'Document',
      variant: 'violet',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 border border-indigo-500/20 bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-600 text-white shadow-xl shadow-indigo-500/15"
      >
        <motion.div
          animate={{ y: [0, -10, 0], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 12, 0], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-20 left-1/3 w-72 h-72 rounded-full bg-cyan-300/25 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Your Academic Journey at BUBT • {STUDENT_PROFILE.session}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Welcome Back, {STUDENT_PROFILE.firstName}!
            </h1>
            <p className="text-indigo-100 text-sm sm:text-base max-w-2xl">
              {STUDENT_PROFILE.name} • <span className="font-mono font-semibold">{STUDENT_PROFILE.studentId}</span> •{' '}
              {STUDENT_PROFILE.department}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="px-3 py-1 rounded-lg bg-slate-950/25 border border-white/15 text-xs font-medium">
                Intake: {STUDENT_PROFILE.intake}
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-950/25 border border-white/15 text-xs font-medium">
                Section: {STUDENT_PROFILE.section}
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-950/25 border border-white/15 text-xs font-medium">
                {STUDENT_PROFILE.currentSemester}
              </span>
            </div>
          </div>

          {/* Quick Actions Cluster */}
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => onNavigate('routine')}
              className="px-4 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-semibold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              View Routine
            </button>
            <button
              onClick={() => onNavigate('results')}
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 active:scale-95"
            >
              <Award className="w-4 h-4" />
              Check Results
            </button>
            <button
              onClick={onDownloadTranscript}
              className="px-4 py-2.5 rounded-xl bg-slate-950/30 hover:bg-slate-950/45 backdrop-blur-md border border-white/20 text-white font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 active:scale-95"
            >
              <Download className="w-4 h-4" />
              Transcript
            </button>
          </div>
        </div>
      </motion.div>

      {/* 6 Colorful Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={card.action}
              className="cursor-pointer group relative rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white shadow-md ring-4 ${card.ring}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {card.trend}
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.label}</p>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5 tracking-tight">
                <AnimatedNumber value={card.value} decimals={card.decimals} suffix={card.suffix} />
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">{card.sub}</p>
            </motion.div>
          );
        })}
      </div>

      {/* ANALYTICS ROW 1: Colorful Grouped Bar Chart + Vibrant Pie/Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colorful Gradient Grouped Bar Chart: Semester GPA & Credit Load */}
        <GlassCard className="lg:col-span-2 p-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Semester GPA vs Credit Load Comparison
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Multi-metric performance bar analytics across Semesters 1 to 4
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400">
                <span className="w-3 h-3 rounded-sm bg-gradient-to-t from-indigo-600 to-cyan-400" />
                GPA (×3.5 Scale)
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-pink-600 dark:text-pink-400">
                <span className="w-3 h-3 rounded-sm bg-gradient-to-t from-violet-600 to-pink-500" />
                Credit Load
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={semesterComparisonData.map((d) => ({
                  ...d,
                  scaledGpa: Number((d.gpa * 3.5).toFixed(2)),
                }))}
                margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                barGap={8}
              >
                <defs>
                  <linearGradient id="barGpaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity={1} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0.9} />
                  </linearGradient>
                  <linearGradient id="barCreditGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#EC4899" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.85} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <RechartsTooltip
                  cursor={{ fill: 'rgba(99, 102, 241, 0.08)' }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const row = payload[0].payload;
                    return (
                      <div className="p-3 rounded-xl bg-slate-900/95 border border-slate-700 text-white text-xs shadow-xl space-y-1">
                        <p className="font-bold text-indigo-300">{row.fullLabel}</p>
                        <p>
                          Semester GPA: <strong className="text-cyan-400">{row.gpa.toFixed(2)} / 4.00</strong>
                        </p>
                        <p>
                          Credit Load: <strong className="text-pink-400">{row.credits.toFixed(1)} Credits</strong>
                        </p>
                        <p>
                          Avg Course Score: <strong className="text-emerald-400">{row.avgScore}%</strong>
                        </p>
                      </div>
                    );
                  }}
                />
                <Bar dataKey="scaledGpa" name="Semester GPA" fill="url(#barGpaGrad)" radius={[8, 8, 0, 0]} maxBarSize={38} />
                <Bar dataKey="credits" name="Credits" fill="url(#barCreditGrad)" radius={[8, 8, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Colorful Interactive Donut / Pie Chart Card: Credit & Course Category Distribution */}
        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Credit Distribution</h2>
              <Badge variant="violet">{totalCategorizedCredits.toFixed(1)} Cr</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Completed & active credits by CSE domain
            </p>
          </div>

          <div className="h-52 w-full relative my-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  dataKey="credits"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={54}
                  outerRadius={78}
                  paddingAngle={4}
                  onMouseEnter={(_, idx) => setActivePieIndex(idx)}
                >
                  {categoryDistribution.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                      stroke="transparent"
                      opacity={activePieIndex === idx ? 1 : 0.82}
                    />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                  formatter={(val) => [`${Number(val).toFixed(1)} Credits`, 'Domain']}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Label inside Donut */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                {categoryDistribution[activePieIndex]?.credits.toFixed(1) || totalCategorizedCredits.toFixed(1)}
              </span>
              <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 max-w-[90px] text-center truncate">
                {categoryDistribution[activePieIndex]?.name || 'Total Cr'}
              </span>
            </div>
          </div>

          {/* Interactive Custom Legend */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
            {categoryDistribution.map((item, idx) => (
              <button
                key={item.name}
                onMouseEnter={() => setActivePieIndex(idx)}
                onClick={() => setActivePieIndex(idx)}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl text-left text-[11px] transition-all border ${
                  activePieIndex === idx
                    ? 'bg-slate-100 dark:bg-slate-800 border-indigo-500/40 font-bold'
                    : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span className="flex items-center gap-1.5 truncate text-slate-700 dark:text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="truncate">{item.name.split(' ')[0]}</span>
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-white ml-1">
                  {item.credits.toFixed(1)}
                </span>
              </button>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* ANALYTICS ROW 2: 3 NEW COLORFUL INTERACTIVE CHART CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* NEW CHART CARD 1: Weekly Academic Engagement Radar Chart */}
        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Weekly Academic Engagement</h2>
              <Badge variant="cyan">Sat–Thu</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Lecture, Lab & Self-Study hours distribution
            </p>
          </div>

          <div className="h-60 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="72%" data={WEEKLY_ENGAGEMENT_DATA}>
                <PolarGrid stroke="#94a3b8" strokeOpacity={0.25} />
                <PolarAngleAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 4]} tick={false} axisLine={false} />
                <Radar
                  name="Self-Study (hrs)"
                  dataKey="selfStudy"
                  stroke="#06B6D4"
                  strokeWidth={2.5}
                  fill="#06B6D4"
                  fillOpacity={0.32}
                />
                <Radar
                  name="Lecture & Lab (hrs)"
                  dataKey="lecture"
                  stroke="#8B5CF6"
                  strokeWidth={2.5}
                  fill="#8B5CF6"
                  fillOpacity={0.32}
                />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-4 text-xs pt-2 border-t border-slate-200/70 dark:border-slate-800">
            <span className="flex items-center gap-1.5 font-semibold text-cyan-600 dark:text-cyan-400">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> Self-Study (17.2h)
            </span>
            <span className="flex items-center gap-1.5 font-semibold text-violet-600 dark:text-violet-400">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-500" /> Classes (19.0h)
            </span>
          </div>
        </GlassCard>

        {/* NEW CHART CARD 2: Subject Mastery & Attendance Horizontal Bar Chart */}
        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Subject Mastery Index</h2>
              <Badge variant="indigo">Core CSE</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Assessment score & attendance % across core CSE subjects
            </p>
          </div>

          <div className="h-60 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={subjectMasteryData}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.15} horizontal={false} />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis
                  dataKey="code"
                  type="category"
                  width={58}
                  tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 700 }}
                  axisLine={false}
                  tickLine={false}
                />
                <RechartsTooltip
                  cursor={{ fill: 'rgba(99, 102, 241, 0.08)' }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const item = payload[0].payload;
                    return (
                      <div className="p-3 rounded-xl bg-slate-900/95 border border-slate-700 text-white text-xs shadow-xl space-y-1">
                        <p className="font-bold text-indigo-300">
                          {item.code}: {item.title}
                        </p>
                        <p>
                          Mastery Score: <strong className="text-emerald-400">{item.mastery}%</strong>
                        </p>
                        <p>
                          Attendance: <strong className="text-cyan-400">{item.attendance}%</strong>
                        </p>
                      </div>
                    );
                  }}
                />
                <Bar dataKey="mastery" radius={[0, 8, 8, 0]} barSize={14}>
                  {subjectMasteryData.map((entry) => (
                    <Cell key={entry.code} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/70 dark:border-slate-800">
            <span>Highest: CSE 202 / CSE 201 (94%+)</span>
            <button
              onClick={() => onNavigate('courses')}
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              All Courses →
            </button>
          </div>
        </GlassCard>

        {/* NEW CHART CARD 3: Cumulative Grade Breakdown Donut + Pills */}
        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Cumulative Grade Breakdown</h2>
              <Badge variant="emerald">{metrics.completedCourses.length} Graded</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Distribution of letter grades earned (Semesters 1–3)
            </p>
          </div>

          <div className="h-44 w-full relative my-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gradeBreakdownData.filter((g) => g.count > 0)}
                  dataKey="count"
                  nameKey="grade"
                  cx="50%"
                  cy="50%"
                  innerRadius={46}
                  outerRadius={68}
                  paddingAngle={5}
                >
                  {gradeBreakdownData
                    .filter((g) => g.count > 0)
                    .map((g) => (
                      <Cell key={g.short} fill={g.color} stroke="transparent" />
                    ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                  formatter={(val) => [`${val} Courses`, 'Count']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-extrabold text-emerald-500">{metrics.cgpa.toFixed(2)}</span>
              <span className="text-[10px] font-semibold text-slate-400">CGPA</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
            {gradeBreakdownData.map((g) => (
              <div
                key={g.short}
                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-center"
              >
                <span className="text-xs font-extrabold block" style={{ color: g.color }}>
                  {g.short}
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{g.count}</span>
                <span className="text-[10px] text-slate-400 block">{g.pct}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* SCHEDULE & ATTENDANCE ROW: Today's Class Schedule + Attendance Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Class Schedule */}
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-500" />
                {todayName === 'Friday' ? "Saturday's Upcoming Classes" : `Today's Schedule (${effectiveDay})`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {todayName === 'Friday' ? 'Friday is weekly university holiday at BUBT' : 'Real-time classroom & faculty schedule'}
              </p>
            </div>
            <button
              onClick={() => onNavigate('routine')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Weekly View →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {todaysClasses.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center col-span-2">No scheduled classes for this day.</p>
            ) : (
              todaysClasses.map((cls, i) => (
                <div
                  key={cls.id}
                  className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={cls.type === 'Lab' ? 'emerald' : 'indigo'}>{cls.courseCode}</Badge>
                      <Badge variant={i === 0 ? 'emerald' : 'cyan'}>{i === 0 ? 'Next / Active' : 'Upcoming'}</Badge>
                    </div>
                    <p className="font-bold text-sm text-slate-900 dark:text-white pt-1">{cls.courseTitle}</p>
                  </div>
                  <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" />
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{cls.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                      <span>{cls.room}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-violet-500" />
                      <span>{cls.teacher}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </GlassCard>

        {/* Attendance Circular Overview */}
        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Attendance Ring</h2>
              <button
                onClick={() => onNavigate('attendance')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Full Report →
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">4th Semester Active Courses</p>
          </div>

          <div className="my-3 flex items-center justify-center relative">
            <svg className="w-36 h-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="58"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-slate-200 dark:text-slate-800"
              />
              <motion.circle
                cx="72"
                cy="72"
                r="58"
                stroke="url(#attRingGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={364.42}
                initial={{ strokeDashoffset: 364.42 }}
                animate={{ strokeDashoffset: 364.42 * (1 - metrics.overallAttendancePct / 100) }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="attRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {metrics.overallAttendancePct}%
              </span>
              <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                Target: {attendanceThreshold}%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Present</p>
              <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">{metrics.totalPresent}</p>
            </div>
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Late</p>
              <p className="text-base font-bold text-amber-600 dark:text-amber-400">{metrics.totalLate}</p>
            </div>
            <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Absent</p>
              <p className="text-base font-bold text-rose-600 dark:text-rose-400">{metrics.totalAbsent}</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* BOTTOM ROW: Recent Academic Activities + Degree Progress & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Academic Activities</h2>
          <div className="space-y-3">
            {recentActivities.map((act) => (
              <div
                key={act.id}
                className="flex items-start justify-between gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-200/60 dark:hover:border-slate-800"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Badge variant={act.variant}>{act.badge}</Badge>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{act.title}</p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{act.desc}</p>
                </div>
                <span className="text-[11px] text-slate-400 whitespace-nowrap">{act.time}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Degree Progress</h2>
              <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                {metrics.completionPct}%
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              B.Sc. in CSE (Demo Target: 148.0 Credits)
            </p>
            <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${metrics.completionPct}%` }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500"
              />
            </div>
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-2">
              <span>Earned: {metrics.completedCredits.toFixed(1)} Cr</span>
              <span>In Progress: {metrics.ongoingCredits.toFixed(1)} Cr</span>
              <span>Left: {metrics.remainingCredits.toFixed(1)} Cr</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Quick Actions</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onNavigate('courses')}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-indigo-50/50 dark:hover:bg-indigo-500/10 transition-all flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-indigo-500" />
                View Courses
              </button>
              <button
                onClick={() => onNavigate('attendance')}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-cyan-50/50 dark:hover:bg-cyan-500/10 transition-all flex items-center gap-2"
              >
                <UserCheck className="w-4 h-4 text-cyan-500" />
                Attendance
              </button>
              <button
                onClick={() => onNavigate('documents')}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-violet-500/50 text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-violet-50/50 dark:hover:bg-violet-500/10 transition-all flex items-center gap-2"
              >
                <FolderOpen className="w-4 h-4 text-violet-500" />
                Documents
              </button>
              <button
                onClick={() => {
                  onDownloadTranscript();
                  notify('Demo unofficial transcript downloaded!');
                }}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 text-left text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/10 transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-emerald-500" />
                Get Transcript
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ============================================================================
// 5. MODULE 2: COURSE MANAGEMENT
// ============================================================================

function CourseManagementModule({ courses, notify }) {
  const [search, setSearch] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('semester');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const semesters = ['All', '1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester'];
  const statuses = ['All', 'Completed', 'In Progress', 'Upcoming'];

  const filteredCourses = useMemo(() => {
    return courses
      .filter((c) => {
        const matchesSearch =
          c.code.toLowerCase().includes(search.toLowerCase()) ||
          c.title.toLowerCase().includes(search.toLowerCase()) ||
          c.instructor.toLowerCase().includes(search.toLowerCase());
        const matchesSem = semesterFilter === 'All' || c.semester === semesterFilter;
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        return matchesSearch && matchesSem && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'credits-desc') return b.credits - a.credits;
        if (sortBy === 'credits-asc') return a.credits - b.credits;
        if (sortBy === 'code') return a.code.localeCompare(b.code);
        return a.semesterNum - b.semesterNum;
      });
  }, [courses, search, semesterFilter, statusFilter, sortBy]);

  const handleDownloadCourseBrief = (course) => {
    const text = `BUBT COURSE SYLLABUS & INFORMATION (DEMO)\n=========================================\nCourse Code: ${course.code}\nCourse Title: ${course.title}\nCredits: ${course.credits.toFixed(1)}\nSemester: ${course.semester}\nStatus: ${course.status}\nInstructor: ${course.instructor} (${course.instructorDesignation})\nPrerequisites: ${course.prerequisites.join(', ')}\nRegistration Date: ${course.regDate}\n\nDESCRIPTION:\n${course.description}\n\nSYLLABUS OUTLINE:\n${course.syllabus.map((s) => `- ${s}`).join('\n')}`;
    downloadTextFile(`${course.code.replace(/\s+/g, '_')}_Syllabus_Demo.txt`, text);
    notify(`Downloaded syllabus brief for ${course.code}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Course Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Explore semester-wise CSE curriculum, syllabus modules, prerequisites & faculty details
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="indigo">{filteredCourses.length} Courses Shown</Badge>
          <Badge variant="emerald">
            {filteredCourses.reduce((s, c) => s + c.credits, 0).toFixed(1)} Total Credits
          </Badge>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <GlassCard className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search code, title, instructor..."
              className="w-full pl-10 pr-4 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <select
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {semesters.map((sem) => (
              <option key={sem} value={sem}>
                {sem === 'All' ? 'All Semesters' : sem}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {statuses.map((st) => (
              <option key={st} value={st}>
                {st === 'All' ? 'All Statuses' : st}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3.5 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="semester">Sort: Semester Order</option>
            <option value="code">Sort: Course Code (A–Z)</option>
            <option value="credits-desc">Sort: Credits (High → Low)</option>
            <option value="credits-asc">Sort: Credits (Low → High)</option>
          </select>
        </div>
      </GlassCard>

      {/* Course Cards Grid */}
      {filteredCourses.length === 0 ? (
        <GlassCard className="p-12 text-center">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-2" />
          <p className="font-semibold text-slate-700 dark:text-slate-300">No courses match your filters</p>
          <button
            onClick={() => {
              setSearch('');
              setSemesterFilter('All');
              setStatusFilter('All');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredCourses.map((course) => {
            const statusVariant =
              course.status === 'Completed'
                ? 'emerald'
                : course.status === 'In Progress'
                ? 'indigo'
                : 'slate';
            return (
              <GlassCard key={course.id} hover className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-bold">
                        {course.code}
                      </span>
                      <Badge variant="violet">{course.credits.toFixed(1)} Cr</Badge>
                    </div>
                    <Badge variant={statusVariant}>{course.status}</Badge>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-1">{course.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{course.description}</p>

                  <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Instructor:</span>
                      <span className="font-medium truncate max-w-[180px]">{course.instructor}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Semester:</span>
                      <span className="font-medium">{course.semester}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Prerequisites:</span>
                      <span className="font-mono text-[11px]">{course.prerequisites.join(', ')}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-500">Syllabus Progress</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{course.progress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-4">
                    <div
                      style={{ width: `${course.progress}%` }}
                      className={`h-full rounded-full ${
                        course.status === 'Completed'
                          ? 'bg-emerald-500'
                          : 'bg-gradient-to-r from-indigo-500 to-cyan-500'
                      }`}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedCourse(course)}
                      className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                    >
                      Syllabus & Details
                    </button>
                    <button
                      onClick={() => handleDownloadCourseBrief(course)}
                      className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                      title="Download Course Info"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {/* Course Details Modal */}
      <Modal
        isOpen={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        title={selectedCourse ? `${selectedCourse.code} — ${selectedCourse.title}` : ''}
        subtitle={selectedCourse ? `${selectedCourse.semester} • ${selectedCourse.credits.toFixed(1)} Credits` : ''}
      >
        {selectedCourse && (
          <div className="space-y-5 text-sm">
            <div className="flex flex-wrap gap-2">
              <Badge variant={selectedCourse.status === 'Completed' ? 'emerald' : 'indigo'}>
                {selectedCourse.status}
              </Badge>
              <Badge variant="violet">Registered: {selectedCourse.regDate}</Badge>
              {selectedCourse.grade && <Badge variant="cyan">Earned Grade: {selectedCourse.grade} ({selectedCourse.gradePoint.toFixed(2)})</Badge>}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-1">
              <p className="text-xs font-semibold uppercase text-slate-400">Course Instructor</p>
              <p className="font-bold text-slate-900 dark:text-white">{selectedCourse.instructor}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{selectedCourse.instructorDesignation}</p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-1">Course Overview</h4>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{selectedCourse.description}</p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">Prerequisites</h4>
              <div className="flex flex-wrap gap-2">
                {selectedCourse.prerequisites.map((pre) => (
                  <Badge key={pre} variant="amber">
                    {pre}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">Course Syllabus Outline</h4>
              <div className="space-y-2">
                {selectedCourse.syllabus.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-3"
                  >
                    <span className="w-6 h-6 rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => handleDownloadCourseBrief(selectedCourse)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Syllabus Brief
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ============================================================================
// 6. MODULE 3: CLASS & ROUTINE MANAGEMENT
// ============================================================================

function ClassRoutineModule({ routine, reminders, onAddReminder, onDeleteReminder, notify }) {
  const days = ['All Days', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
  const [selectedDay, setSelectedDay] = useState('All Days');
  const [courseFilter, setCourseFilter] = useState('All');
  const [reminderTitle, setReminderTitle] = useState('');
  const [reminderTime, setReminderTime] = useState('Saturday • 08:30 AM');
  const [selectedClass, setSelectedClass] = useState(null);

  const uniqueCourses = ['All', ...new Set(routine.map((r) => r.courseCode))];

  const filteredRoutine = useMemo(() => {
    return routine.filter((r) => {
      const dayMatch = selectedDay === 'All Days' || r.day === selectedDay;
      const courseMatch = courseFilter === 'All' || r.courseCode === courseFilter;
      return dayMatch && courseMatch;
    });
  }, [routine, selectedDay, courseFilter]);

  const handleCreateReminder = (e) => {
    e.preventDefault();
    if (!reminderTitle.trim()) return;
    onAddReminder({
      id: `rem-${Date.now()}`,
      title: reminderTitle.trim(),
      when: reminderTime,
    });
    setReminderTitle('');
    notify('Personal class reminder saved!');
  };

  const handleDownloadRoutine = () => {
    const content = [
      'BANGLADESH UNIVERSITY OF BUSINESS AND TECHNOLOGY (BUBT)',
      `WEEKLY CLASS ROUTINE (DEMO) — ${STUDENT_PROFILE.name} (${STUDENT_PROFILE.studentId})`,
      `Department: ${STUDENT_PROFILE.shortDept} | Intake: ${STUDENT_PROFILE.intake} | Section: ${STUDENT_PROFILE.section}`,
      '========================================================================',
      ...routine.map(
        (r) =>
          `${r.day.padEnd(10)} | ${r.time.padEnd(20)} | ${r.courseCode} (${r.type}) - ${r.courseTitle} | ${r.room} | ${r.teacher}`
      ),
    ].join('\n');
    downloadTextFile('BUBT_Fall2026_Class_Routine_Demo.txt', content);
    notify('Class routine exported successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Class & Weekly Routine</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Saturday to Thursday BUBT academic schedule, classrooms & personal reminders
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            Print Routine
          </button>
          <button
            onClick={handleDownloadRoutine}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
          >
            <Download className="w-4 h-4" />
            Export Routine
          </button>
        </div>
      </div>

      {/* Day Pills & Course Filter */}
      <GlassCard className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedDay === day
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
        >
          {uniqueCourses.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? 'Filter: All Courses' : c}
            </option>
          ))}
        </select>
      </GlassCard>

      {/* Weekly Routine Cards by Day */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday']
          .filter((d) => selectedDay === 'All Days' || selectedDay === d)
          .map((dayName) => {
            const dayClasses = filteredRoutine.filter((r) => r.day === dayName);
            return (
              <GlassCard key={dayName} className="p-5 flex flex-col">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/80 dark:border-slate-800">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{dayName}</h3>
                  <Badge variant={dayClasses.length > 0 ? 'indigo' : 'slate'}>
                    {dayClasses.length} {dayClasses.length === 1 ? 'Class' : 'Classes'}
                  </Badge>
                </div>

                {dayClasses.length === 0 ? (
                  <p className="text-xs text-slate-400 py-8 text-center">No classes matching filter on {dayName}.</p>
                ) : (
                  <div className="space-y-3">
                    {dayClasses.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => setSelectedClass(item)}
                        className="cursor-pointer p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-indigo-500/50 transition-all space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <Badge variant={item.color}>{item.courseCode}</Badge>
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            {item.time}
                          </span>
                        </div>
                        <p className="font-bold text-sm text-slate-900 dark:text-white">{item.courseTitle}</p>
                        <div className="flex flex-col gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                            {item.room}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-cyan-500" />
                            {item.teacher}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </GlassCard>
            );
          })}
      </div>

      {/* Bottom Row: Personal Reminders + Schedule Changes/Cancellations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Personal Study & Class Reminders</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Saved locally in your browser for quick class preparation
          </p>

          <form onSubmit={handleCreateReminder} className="flex flex-col sm:flex-row gap-2 mb-4">
            <input
              type="text"
              value={reminderTitle}
              onChange={(e) => setReminderTitle(e.target.value)}
              placeholder="e.g., Bring Packet Tracer lab file for CSE 304..."
              className="flex-1 px-3.5 py-2 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
            <input
              type="text"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="sm:w-44 px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </form>

          <div className="space-y-2">
            {reminders.map((rem) => (
              <div
                key={rem.id}
                className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">{rem.title}</p>
                  <p className="text-[11px] text-indigo-600 dark:text-indigo-400">{rem.when}</p>
                </div>
                <button
                  onClick={() => onDeleteReminder(rem.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                  title="Delete reminder"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Schedule Changes & Cancellation History
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Official room shifts and makeup class announcements (Demo)
          </p>
          <div className="space-y-3">
            {SCHEDULE_NOTICES.map((notice) => (
              <div
                key={notice.id}
                className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <Badge variant={notice.type === 'Cancelled' ? 'rose' : 'amber'}>{notice.type}</Badge>
                  <span className="text-[11px] text-slate-400">{notice.date}</span>
                </div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">{notice.course}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{notice.detail}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Class Detail Popup */}
      <Modal
        isOpen={Boolean(selectedClass)}
        onClose={() => setSelectedClass(null)}
        title={selectedClass ? `${selectedClass.courseCode}: ${selectedClass.courseTitle}` : ''}
        subtitle={selectedClass ? `${selectedClass.day} • ${selectedClass.time}` : ''}
        maxWidth="max-w-md"
      >
        {selectedClass && (
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-slate-800">
              <span className="text-slate-500">Session Type</span>
              <Badge variant={selectedClass.color}>{selectedClass.type}</Badge>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-slate-800">
              <span className="text-slate-500">Classroom / Lab</span>
              <span className="font-semibold text-slate-900 dark:text-white">{selectedClass.room}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-slate-800">
              <span className="text-slate-500">Faculty</span>
              <span className="font-semibold text-slate-900 dark:text-white">{selectedClass.teacher}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ============================================================================
// 7. MODULE 4: ATTENDANCE MANAGEMENT
// ============================================================================

function AttendanceManagementModule({
  courses,
  metrics,
  attendanceThreshold,
  onUpdateThreshold,
  notify,
}) {
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const activeCourses = useMemo(
    () => courses.filter((c) => c.semesterNum === 4),
    [courses]
  );

  const courseAttendanceStats = useMemo(() => {
    return activeCourses.map((c) => {
      const { totalClasses, present, late, absent } = c.attendance;
      const effective = present + late * 0.5;
      const pct = totalClasses > 0 ? Number(((effective / totalClasses) * 100).toFixed(1)) : 100;
      return {
        ...c,
        pct,
        isShortage: pct < attendanceThreshold,
      };
    });
  }, [activeCourses, attendanceThreshold]);

  const shortageCourses = courseAttendanceStats.filter((c) => c.isShortage);

  const filteredLogs = useMemo(() => {
    return INITIAL_ATTENDANCE_LOGS.filter((log) => {
      const cMatch = selectedCourseFilter === 'All' || log.courseCode === selectedCourseFilter;
      const sMatch = statusFilter === 'All' || log.status === statusFilter;
      return cMatch && sMatch;
    });
  }, [selectedCourseFilter, statusFilter]);

  const handleExportCSV = () => {
    const headers = ['Course Code', 'Course Title', 'Total Classes', 'Present', 'Late', 'Absent', 'Percentage'];
    const rows = courseAttendanceStats.map((c) => [
      c.code,
      `"${c.title}"`,
      c.attendance.totalClasses,
      c.attendance.present,
      c.attendance.late,
      c.attendance.absent,
      `${c.pct}%`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    downloadTextFile('BUBT_Attendance_Report_Demo.csv', csv, 'text/csv;charset=utf-8');
    notify('Attendance report exported as CSV!');
  };

  // November 2026 calendar days (Nov 1, 2026 is Sunday)
  const novDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const logByDay = useMemo(() => {
    const map = {};
    INITIAL_ATTENDANCE_LOGS.forEach((l) => {
      const dayNum = Number(l.date.split('-')[2]);
      if (!map[dayNum]) map[dayNum] = [];
      map[dayNum].push(l);
    });
    return map;
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Attendance Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track daily presence, course-wise percentages & configurable eligibility thresholds
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-2 self-start"
        >
          <Download className="w-4 h-4" />
          Export CSV Report
        </button>
      </div>

      {/* Shortage Alert Banner if any course falls below configured threshold */}
      {shortageCourses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl border border-amber-500/40 bg-amber-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-amber-800 dark:text-amber-300">
                Attendance Threshold Warning ({shortageCourses.length} Course{shortageCourses.length > 1 ? 's' : ''}{' '}
                below {attendanceThreshold}%)
              </p>
              <p className="text-xs text-amber-700/90 dark:text-amber-200/80 mt-0.5">
                {shortageCourses.map((c) => `${c.code} (${c.pct}%)`).join(', ')} — Attend upcoming classes to stay
                above your configured {attendanceThreshold}% demo eligibility target.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Configurable Policy Threshold + Summary Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Configurable Demo Policy
              </span>
              <Badge variant="indigo">{attendanceThreshold}% Min Required</Badge>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Attendance Threshold Simulator</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Adjust the minimum required attendance threshold to test exam eligibility warnings dynamically.
            </p>
          </div>

          <div className="my-5 space-y-2">
            <input
              type="range"
              min="60"
              max="95"
              step="5"
              value={attendanceThreshold}
              onChange={(e) => onUpdateThreshold(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>60%</span>
              <span>75% (Default)</span>
              <span>85%</span>
              <span>95%</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/70 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Overall Semester Rate:</span>
            <span className="font-extrabold text-base text-slate-900 dark:text-white">
              {metrics.overallAttendancePct}%
            </span>
          </div>
        </GlassCard>

        {/* Course-wise Attendance Progress Bars */}
        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Course-wise Attendance Breakdown (4th Semester)
          </h3>
          <div className="space-y-4">
            {courseAttendanceStats.map((c) => (
              <div key={c.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{c.code}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{c.title}</span>
                    {c.isShortage && <Badge variant="amber">Below {attendanceThreshold}%</Badge>}
                  </div>
                  <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                    <span>
                      P: <strong className="text-emerald-600 dark:text-emerald-400">{c.attendance.present}</strong> | L:{' '}
                      <strong className="text-amber-600 dark:text-amber-400">{c.attendance.late}</strong> | A:{' '}
                      <strong className="text-rose-600 dark:text-rose-400">{c.attendance.absent}</strong>
                    </span>
                    <span className="font-extrabold text-slate-900 dark:text-white w-12 text-right">{c.pct}%</span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${c.pct}%` }}
                    transition={{ duration: 0.7 }}
                    className={`h-full rounded-full ${
                      c.isShortage
                        ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                        : 'bg-gradient-to-r from-emerald-500 to-cyan-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Monthly Attendance Calendar + Detailed Log History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">November 2026 Calendar</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Daily class presence indicators</p>
            </div>
            <Badge variant="cyan">Fall 2026</Badge>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-slate-400 mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {novDays.map((day) => {
              const dayLogs = logByDay[day] || [];
              const hasAbsent = dayLogs.some((l) => l.status === 'Absent');
              const hasLate = dayLogs.some((l) => l.status === 'Late');
              const hasPresent = dayLogs.some((l) => l.status === 'Present');
              const isFriday = (day - 1) % 7 === 5;

              let cellStyle =
                'bg-slate-100/80 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-transparent';
              if (isFriday) {
                cellStyle = 'bg-slate-200/50 dark:bg-slate-900 text-slate-400 opacity-50';
              } else if (hasAbsent) {
                cellStyle = 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/40 font-bold';
              } else if (hasLate) {
                cellStyle = 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/40 font-bold';
              } else if (hasPresent) {
                cellStyle = 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/40 font-bold';
              }

              return (
                <div
                  key={day}
                  title={
                    dayLogs.length > 0
                      ? dayLogs.map((l) => `${l.courseCode}: ${l.status}`).join(' | ')
                      : isFriday
                      ? 'Friday Holiday'
                      : 'No logged anomalies'
                  }
                  className={`h-9 rounded-lg border flex items-center justify-center text-xs ${cellStyle}`}
                >
                  {day}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/40" /> Present
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500/40" /> Late
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-rose-500/40" /> Absent
            </span>
          </div>
        </GlassCard>

        {/* Detailed Attendance Log Table */}
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Detailed Attendance History</h3>
            <div className="flex gap-2">
              <select
                value={selectedCourseFilter}
                onChange={(e) => setSelectedCourseFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200"
              >
                <option value="All">All Courses</option>
                {activeCourses.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200"
              >
                <option value="All">All Status</option>
                <option value="Present">Present</option>
                <option value="Late">Late</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold uppercase text-slate-400">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Course</th>
                  <th className="py-2.5 px-3">Lecture Topic</th>
                  <th className="py-2.5 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 text-xs">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 px-3 font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {log.date}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                      {log.courseCode}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{log.topic}</td>
                    <td className="py-2.5 px-3 text-right">
                      <Badge
                        variant={
                          log.status === 'Present' ? 'emerald' : log.status === 'Late' ? 'amber' : 'rose'
                        }
                      >
                        {log.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ============================================================================
// 8. MODULE 5: EXAMINATION MANAGEMENT
// ============================================================================

function ExaminationManagementModule({ exams, onUpdatePrepStatus, notify }) {
  const [typeFilter, setTypeFilter] = useState('All');
  const [selectedExam, setSelectedExam] = useState(null);

  const types = ['All', 'CT', 'Midterm', 'Final', 'Lab'];

  const filteredExams = useMemo(() => {
    return exams.filter((e) => typeFilter === 'All' || e.type === typeFilter);
  }, [exams, typeFilter]);

  const cyclePrepStatus = (exam) => {
    const order = ['Not Started', 'In Progress', 'Ready'];
    const next = order[(order.indexOf(exam.prepStatus) + 1) % order.length];
    onUpdatePrepStatus(exam.id, next);
    notify(`${exam.courseCode} (${exam.type}) preparation marked as "${next}"`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Examination Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Live CT, Midterm, Final & Lab exam schedules, seat plans and preparation tracker
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-2 self-start"
        >
          <Printer className="w-4 h-4" />
          Print Exam Routine
        </button>
      </div>

      {/* Exam Type Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              typeFilter === t
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-500/40'
            }`}
          >
            {t === 'All' ? 'All Examinations' : `${t} Exams`}
          </button>
        ))}
      </div>

      {/* Exam Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredExams.map((exam) => {
          const typeBadge =
            exam.type === 'Final'
              ? 'rose'
              : exam.type === 'CT'
              ? 'amber'
              : exam.type === 'Lab'
              ? 'cyan'
              : 'violet';
          const prepBadge =
            exam.prepStatus === 'Ready'
              ? 'emerald'
              : exam.prepStatus === 'In Progress'
              ? 'indigo'
              : 'slate';

          return (
            <GlassCard key={exam.id} hover className="p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Badge variant={typeBadge}>{exam.type} Exam</Badge>
                    <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {exam.courseCode}
                    </span>
                  </div>
                  <CountdownPill targetTimestamp={exam.targetTimestamp} />
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">{exam.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{exam.courseTitle}</p>

                <div className="mt-4 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Date & Time:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {exam.dateLabel} • {exam.timeLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Exam Hall:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{exam.hall}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Seat Plan:</span>
                    <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{exam.seat}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                <button
                  onClick={() => cyclePrepStatus(exam)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600"
                  title="Click to toggle preparation status"
                >
                  <span>Prep:</span>
                  <Badge variant={prepBadge}>{exam.prepStatus}</Badge>
                </button>

                <button
                  onClick={() => setSelectedExam(exam)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-600 dark:text-indigo-300 text-xs font-semibold transition-colors"
                >
                  View Seat Plan & Scope
                </button>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Seat Plan & Exam Details Modal */}
      <Modal
        isOpen={Boolean(selectedExam)}
        onClose={() => setSelectedExam(null)}
        title={selectedExam ? `${selectedExam.courseCode} — Seat Plan & Exam Details` : ''}
        subtitle={selectedExam ? `${selectedExam.title} (${selectedExam.dateLabel})` : ''}
      >
        {selectedExam && (
          <div className="space-y-4 text-sm">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white space-y-2">
              <p className="text-xs uppercase tracking-wider text-indigo-200 font-semibold">
                Official Demo Seat Allocation
              </p>
              <p className="text-lg font-extrabold">{selectedExam.hall}</p>
              <p className="font-mono text-sm bg-white/15 inline-block px-3 py-1 rounded-lg">
                {selectedExam.seat}
              </p>
            </div>

            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Candidate Name</span>
                <span className="font-semibold text-slate-900 dark:text-white">{STUDENT_PROFILE.name}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Student ID</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">
                  {STUDENT_PROFILE.studentId}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Exam Window</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {selectedExam.dateLabel} ({selectedExam.timeLabel})
                </span>
              </div>
              <div className="pt-2">
                <p className="text-slate-500 mb-1">Exam Syllabus Scope:</p>
                <p className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 font-medium text-slate-800 dark:text-slate-200">
                  {selectedExam.syllabusScope}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ============================================================================
// 9. MODULE 6: RESULT MANAGEMENT
// ============================================================================

function ResultManagementModule({ courses, metrics, onDownloadTranscript }) {
  const [selectedSemester, setSelectedSemester] = useState('All');
  const [expandedRow, setExpandedRow] = useState(null);

  const completedSemesters = ['All', '1st Semester', '2nd Semester', '3rd Semester'];

  const displayedCourses = useMemo(() => {
    return metrics.completedCourses.filter(
      (c) => selectedSemester === 'All' || c.semester === selectedSemester
    );
  }, [metrics.completedCourses, selectedSemester]);

  const activeGpaSummary = useMemo(() => {
    if (selectedSemester === 'All') {
      return {
        label: 'Cumulative CGPA (Semesters 1–3)',
        gpa: metrics.cgpa,
        credits: metrics.completedCredits,
      };
    }
    const semObj = metrics.semesterHistory.find((s) => s.semester === selectedSemester);
    return {
      label: `${selectedSemester} GPA`,
      gpa: semObj ? semObj.gpa : 0,
      credits: semObj ? semObj.credits : 0,
    };
  }, [selectedSemester, metrics]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Result & Transcript Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Mathematically verified GPA/CGPA history and course-wise marks breakdown (CT, Mid, Final & Lab)
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            Print Results
          </button>
          <button
            onClick={onDownloadTranscript}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Download Transcript
          </button>
        </div>
      </div>

      {/* GPA Cards + Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="p-6 flex flex-col justify-between bg-gradient-to-br from-indigo-600/10 via-violet-600/5 to-cyan-600/10">
          <div>
            <Badge variant="indigo">Consistent Demo Calculation</Badge>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-3">{activeGpaSummary.label}</h2>
            <p className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-2">
              {activeGpaSummary.gpa.toFixed(2)} <span className="text-base font-medium text-slate-400">/ 4.00</span>
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Credits Evaluated:</span>
              <span className="font-bold text-slate-900 dark:text-white">{activeGpaSummary.credits.toFixed(1)} Cr</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Cumulative CGPA:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{metrics.cgpa.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Academic Standing:</span>
              <span className="font-bold text-slate-900 dark:text-white">Good Standing (Honors)</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Semester-wise GPA Comparison</h3>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.semesterHistory} margin={{ top: 10, right: 20, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.18} />
                <XAxis dataKey="semester" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 4.0]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="gpa" name="Semester GPA" radius={[8, 8, 0, 0]} maxBarSize={52}>
                  {metrics.semesterHistory.map((_, idx) => (
                    <Cell key={idx} fill={['#6366F1', '#8B5CF6', '#06B6D4'][idx % 3]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Semester Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {completedSemesters.map((sem) => (
          <button
            key={sem}
            onClick={() => setSelectedSemester(sem)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedSemester === sem
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {sem === 'All' ? 'All Completed Semesters' : sem}
          </button>
        ))}
      </div>

      {/* Results Table with Expandable Marks Breakdown */}
      <GlassCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3.5 px-4">Course Code</th>
                <th className="py-3.5 px-4">Course Title</th>
                <th className="py-3.5 px-4">Semester</th>
                <th className="py-3.5 px-4 text-center">Credits</th>
                <th className="py-3.5 px-4 text-center">Total Marks</th>
                <th className="py-3.5 px-4 text-center">Grade</th>
                <th className="py-3.5 px-4 text-center">Grade Point</th>
                <th className="py-3.5 px-4 text-right">Breakdown</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 text-xs sm:text-sm">
              {displayedCourses.map((c) => {
                const isExpanded = expandedRow === c.id;
                return (
                  <React.Fragment key={c.id}>
                    <tr
                      onClick={() => setExpandedRow(isExpanded ? null : c.id)}
                      className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {c.code}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white">{c.title}</td>
                      <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 text-xs">{c.semester}</td>
                      <td className="py-3.5 px-4 text-center font-medium">{c.credits.toFixed(1)}</td>
                      <td className="py-3.5 px-4 text-center font-bold">{c.marks?.total ?? '-'} / 100</td>
                      <td className="py-3.5 px-4 text-center">
                        <Badge variant={c.grade === 'A+' ? 'emerald' : c.grade === 'A' ? 'indigo' : 'cyan'}>
                          {c.grade}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-900 dark:text-white">
                        {c.gradePoint.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                          {isExpanded ? 'Hide' : 'Details'}
                        </button>
                      </td>
                    </tr>
                    {isExpanded && c.marks && (
                      <tr className="bg-indigo-50/40 dark:bg-indigo-950/20">
                        <td colSpan={8} className="px-6 py-4">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                            {c.marks.lab > 0 ? (
                              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                <span className="text-slate-400 block">Lab Assessment & Viva</span>
                                <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                                  {c.marks.lab} / 100
                                </span>
                              </div>
                            ) : (
                              <>
                                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                  <span className="text-slate-400 block">Class Tests & Attendance</span>
                                  <span className="text-base font-extrabold text-indigo-600 dark:text-indigo-400">
                                    {c.marks.ct} / 20
                                  </span>
                                </div>
                                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                  <span className="text-slate-400 block">Midterm Exam</span>
                                  <span className="text-base font-extrabold text-violet-600 dark:text-violet-400">
                                    {c.marks.mid} / 30
                                  </span>
                                </div>
                                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                  <span className="text-slate-400 block">Final Term Exam</span>
                                  <span className="text-base font-extrabold text-cyan-600 dark:text-cyan-400">
                                    {c.marks.final} / 50
                                  </span>
                                </div>
                              </>
                            )}
                            <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                              <span className="text-slate-400 block">Quality Points Earned</span>
                              <span className="text-base font-extrabold text-slate-900 dark:text-white">
                                {(c.credits * c.gradePoint).toFixed(2)} pts
                              </span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 10. MODULE 7: ACADEMIC PROGRESS TRACKING
// ============================================================================

function AcademicProgressModule({
  courses,
  metrics,
  targetCredits,
  onUpdateTargetCredits,
  onToggleDemoCourseCompletion,
  onResetDemoData,
}) {
  const [courseFilter, setCourseFilter] = useState('All');

  const filteredCourses = useMemo(() => {
    if (courseFilter === 'All') return courses;
    return courses.filter((c) => c.status === courseFilter);
  }, [courses, courseFilter]);

  // Estimate remaining semesters assuming ~15 credits per semester
  const estimatedSemestersLeft = Math.ceil(metrics.remainingCredits / 15);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Academic Progress & Graduation</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Interactive credit tracker, semester timeline & graduation projection simulator
          </p>
        </div>
        <button
          onClick={onResetDemoData}
          className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center gap-1.5 self-start"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset Demo Simulation
        </button>
      </div>

      {/* Top Row: Graduation Ring + Configurable Degree Target */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
          <div className="relative flex items-center justify-center">
            <svg className="w-44 h-44 transform -rotate-90">
              <circle
                cx="88"
                cy="88"
                r="72"
                stroke="currentColor"
                strokeWidth="14"
                fill="transparent"
                className="text-slate-200 dark:text-slate-800"
              />
              <motion.circle
                cx="88"
                cy="88"
                r="72"
                stroke="url(#gradRing)"
                strokeWidth="14"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={452.39}
                initial={{ strokeDashoffset: 452.39 }}
                animate={{ strokeDashoffset: 452.39 * (1 - metrics.completionPct / 100) }}
                transition={{ duration: 0.9 }}
              />
              <defs>
                <linearGradient id="gradRing" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="50%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{metrics.completionPct}%</span>
              <span className="text-xs text-slate-500">Completed</span>
            </div>
          </div>
          <p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
            {metrics.completedCredits.toFixed(1)} / {targetCredits} Credits Earned
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Est. {estimatedSemestersLeft} semesters remaining at 15 Cr/sem
          </p>
        </GlassCard>

        <GlassCard className="lg:col-span-2 p-6 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Configurable Degree Credit Requirement (Demo)
              </h3>
              <Badge variant="violet">Target: {targetCredits} Credits</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Because university curriculum credit requirements can vary by intake/catalog, adjust the demo target
              below to recalculate graduation progress dynamically.
            </p>
            <div className="mt-4 flex items-center gap-4">
              <input
                type="range"
                min="120"
                max="165"
                step="2"
                value={targetCredits}
                onChange={(e) => onUpdateTargetCredits(Number(e.target.value))}
                className="flex-1 accent-indigo-600 cursor-pointer"
              />
              <span className="font-mono font-bold text-sm px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                {targetCredits} Cr
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <p className="text-xs text-slate-500 dark:text-slate-400">Earned Credits</p>
              <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                {metrics.completedCredits.toFixed(1)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <p className="text-xs text-slate-500 dark:text-slate-400">Ongoing (Sem 4)</p>
              <p className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
                {metrics.ongoingCredits.toFixed(1)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <p className="text-xs text-slate-500 dark:text-slate-400">Remaining</p>
              <p className="text-lg font-extrabold text-amber-600 dark:text-amber-400">
                {metrics.remainingCredits.toFixed(1)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
              <p className="text-xs text-slate-500 dark:text-slate-400">Retake Courses</p>
              <p className="text-lg font-extrabold text-cyan-600 dark:text-cyan-400">0 Courses</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Interactive Course Completion Simulator */}
      <GlassCard className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Curriculum Roadmap & Completion Simulator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Toggle 4th/5th semester courses to simulate passing with an A (3.75) and see live CGPA & credit updates
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Completed', 'In Progress', 'Upcoming'].map((st) => (
              <button
                key={st}
                onClick={() => setCourseFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                  courseFilter === st
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredCourses.map((c) => {
            const isSimulatable = c.semesterNum >= 4;
            return (
              <div
                key={c.id}
                className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.code}</span>
                    <span className="text-[11px] text-slate-400">({c.credits.toFixed(1)} Cr)</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate mt-0.5">{c.title}</p>
                  <p className="text-[11px] text-slate-500">{c.semester}</p>
                </div>

                {isSimulatable ? (
                  <button
                    onClick={() => onToggleDemoCourseCompletion(c.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 ${
                      c.status === 'Completed'
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {c.status === 'Completed' ? 'Simulated Pass ✓' : 'Simulate Pass'}
                  </button>
                ) : (
                  <Badge variant="emerald">Passed ({c.grade})</Badge>
                )}
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 11. MODULE 8: ACADEMIC DOCUMENT MANAGEMENT
// ============================================================================

function AcademicDocumentsModule({ documents, onUploadDocument, onDeleteDocument, notify }) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [previewDoc, setPreviewDoc] = useState(null);
  const fileInputRef = useRef(null);

  const categories = ['All', 'Transcript', 'Registration', 'Admit Card', 'Profile', 'User Upload'];

  const filteredDocs = useMemo(() => {
    return documents.filter((d) => {
      const mSearch =
        d.title.toLowerCase().includes(search.toLowerCase()) ||
        d.fileName.toLowerCase().includes(search.toLowerCase());
      const mCat = categoryFilter === 'All' || d.category === categoryFilter;
      return mSearch && mCat;
    });
  }, [documents, search, categoryFilter]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const newDoc = {
      id: `doc-user-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      category: 'User Upload',
      fileName: file.name,
      fileSize: `${sizeKb} KB`,
      uploadDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'User Uploaded Demo File — Not Officially Verified',
      summary: `Local browser demo upload (${file.type || 'Document'}). Stored in LocalStorage metadata.`,
      contentPreview: `USER UPLOADED DEMO FILE (NOT OFFICIALLY VERIFIED BY BUBT)\n\nFile Name: ${file.name}\nFile Size: ${sizeKb} KB\nUploaded By: ${STUDENT_PROFILE.name} (${STUDENT_PROFILE.studentId})\nNote: This document is stored locally in your browser session for demonstration purposes only.`,
      isUserUploaded: true,
    };
    onUploadDocument(newDoc);
    notify(`Uploaded "${file.name}" to local demo vault!`);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Academic Documents</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Digital transcripts, admit cards, registration slips & local demo document storage
          </p>
        </div>
        <div>
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            className="hidden"
            accept=".pdf,.png,.jpg,.jpeg,.txt,.doc,.docx"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-2 shadow-sm"
          >
            <Upload className="w-4 h-4" />
            Upload Demo Document
          </button>
        </div>
      </div>

      {/* Disclaimer Banner */}
      <div className="p-3.5 rounded-2xl border border-indigo-500/25 bg-indigo-500/10 flex items-center gap-3 text-xs text-indigo-800 dark:text-indigo-200">
        <Info className="w-4 h-4 text-indigo-500 shrink-0" />
        <span>
          <strong>Demo Vault Notice:</strong> All documents below are simulated student records or locally uploaded
          browser files and are <strong>not officially verified</strong> by BUBT servers.
        </span>
      </div>

      {/* Search & Category Filter */}
      <GlassCard className="p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents by title or filename..."
            className="w-full pl-10 pr-4 py-2 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                categoryFilter === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredDocs.map((doc) => (
          <GlassCard key={doc.id} hover className="p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <Badge variant={doc.isUserUploaded ? 'amber' : 'cyan'}>{doc.status}</Badge>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white">{doc.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{doc.summary}</p>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400">
                <span>{doc.fileName}</span>
                <span>•</span>
                <span>{doc.fileSize}</span>
                <span>•</span>
                <span>{doc.uploadDate}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPreviewDoc(doc)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-600 dark:text-indigo-300 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </button>
                <button
                  onClick={() => {
                    downloadTextFile(doc.fileName.replace('.pdf', '.txt'), doc.contentPreview);
                    notify(`Downloaded ${doc.title}`);
                  }}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
              </div>

              {doc.isUserUploaded && (
                <button
                  onClick={() => {
                    onDeleteDocument(doc.id);
                    notify('Uploaded demo document removed.');
                  }}
                  className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-colors"
                  title="Delete uploaded file"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Modal for document preview */}
      <Modal
        isOpen={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc ? previewDoc.title : ''}
        subtitle={previewDoc ? `${previewDoc.fileName} • ${previewDoc.status}` : ''}
      >
        {previewDoc && (
          <div className="space-y-4">
            <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed whitespace-pre-wrap overflow-x-auto border border-slate-800">
              {previewDoc.contentPreview}
            </pre>
            <div className="flex justify-end">
              <button
                onClick={() => {
                  downloadTextFile(previewDoc.fileName.replace('.pdf', '.txt'), previewDoc.contentPreview);
                  notify(`Downloaded ${previewDoc.title}`);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Copy
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ============================================================================
// 11. MAIN APPLICATION SHELL (SIDEBAR, TOPBAR, GLOBAL SEARCH, TOASTS)
// ============================================================================

export default function App() {
  // Persistent State with Safe LocalStorage Initialization
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COURSES);
      return saved ? JSON.parse(saved) : INITIAL_COURSES;
    } catch {
      return INITIAL_COURSES;
    }
  });

  const [reminders, setReminders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REMINDERS);
      return saved
        ? JSON.parse(saved)
        : [
            { id: 'rem-init-1', title: 'Submit CSE 302 ER Diagram Lab Report', when: 'Sunday • 02:00 PM' },
            { id: 'rem-init-2', title: 'Review Normalization (3NF & BCNF) before lecture', when: 'Wednesday • 08:00 PM' },
          ];
    } catch {
      return [];
    }
  });

  const [documents, setDocuments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DOCS);
      return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
    } catch {
      return INITIAL_DOCUMENTS;
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? JSON.parse(saved) : { attendanceThreshold: 75, targetCredits: 148 };
    } catch {
      return { attendanceThreshold: 75, targetCredits: 148 };
    }
  });

  // Navigation & UI Chrome States
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [selectedSemesterHeader, setSelectedSemesterHeader] = useState('4th Semester (Fall 2026)');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Sync Dark Mode class to document root & LocalStorage
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(darkMode));
    } catch {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
    } catch {}
  }, [courses]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(reminders));
    } catch {}
  }, [reminders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DOCS, JSON.stringify(documents));
    } catch {}
  }, [documents]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch {}
  }, [settings]);

  // Toast Notification Dispatcher
  const notify = (message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  // Derived Mathematically Consistent Metrics
  const metrics = useMemo(
    () => calculateAcademicMetrics(courses, settings.targetCredits),
    [courses, settings.targetCredits]
  );

  // Navigation Menu Items (7 Core Academic Modules)
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'courses', label: 'Course Management', icon: BookOpen },
    { id: 'routine', label: 'Class & Routine', icon: Calendar },
    { id: 'attendance', label: 'Attendance', icon: UserCheck },
    { id: 'results', label: 'Results & GPA', icon: Award },
    { id: 'progress', label: 'Academic Progress', icon: TrendingUp },
    { id: 'documents', label: 'Academic Documents', icon: FolderOpen },
  ];

  // Global Search Results across Modules, Courses & Documents
  const globalSearchResults = useMemo(() => {
    const q = globalSearchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    navItems.forEach((item) => {
      if (item.label.toLowerCase().includes(q)) {
        results.push({ type: 'Module', label: item.label, sub: 'Navigate to module', tab: item.id });
      }
    });

    courses.forEach((c) => {
      if (c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)) {
        results.push({ type: 'Course', label: `${c.code}: ${c.title}`, sub: `${c.semester} • ${c.instructor}`, tab: 'courses' });
      }
    });

    documents.forEach((d) => {
      if (d.title.toLowerCase().includes(q)) {
        results.push({ type: 'Document', label: d.title, sub: d.category, tab: 'documents' });
      }
    });

    return results.slice(0, 7);
  }, [globalSearchQuery, courses, documents]);

  // Handlers
  const handleDownloadTranscript = () => {
    const lines = [
      '========================================================================',
      'BANGLADESH UNIVERSITY OF BUSINESS AND TECHNOLOGY (BUBT)',
      'UNOFFICIAL STUDENT ACADEMIC TRANSCRIPT (DEMO MODE)',
      '========================================================================',
      `Student Name : ${STUDENT_PROFILE.name}`,
      `Student ID   : ${STUDENT_PROFILE.studentId}`,
      `Department   : ${STUDENT_PROFILE.department}`,
      `Intake / Sec : Intake ${STUDENT_PROFILE.intake} | Section ${STUDENT_PROFILE.section}`,
      `Earned Cr    : ${metrics.completedCredits.toFixed(1)} / ${settings.targetCredits}.0`,
      `Cumulative   : CGPA ${metrics.cgpa.toFixed(2)} / 4.00`,
      '------------------------------------------------------------------------',
      ...metrics.completedCourses.map(
        (c) =>
          `${c.semester.padEnd(13)} | ${c.code.padEnd(8)} | ${c.title.padEnd(36)} | ${c.credits.toFixed(1)} Cr | ${c.grade.padEnd(2)} (${c.gradePoint.toFixed(2)})`
      ),
      '========================================================================',
      'Disclaimer: Generated locally for BUBT Academic Portal UI Demo.',
    ];
    downloadTextFile('BUBT_Unofficial_Transcript_Demo.txt', lines.join('\n'));
    notify('Unofficial demo transcript downloaded!');
  };

  const handleToggleDemoCourseCompletion = (courseId) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        if (c.status === 'Completed') {
          return {
            ...c,
            status: c.semesterNum === 4 ? 'In Progress' : 'Upcoming',
            grade: null,
            gradePoint: null,
            progress: c.semesterNum === 4 ? 70 : 0,
          };
        }
        return {
          ...c,
          status: 'Completed',
          grade: 'A',
          gradePoint: 3.75,
          progress: 100,
          marks: { ct: 18, mid: 26, final: 40, lab: 0, total: 84 },
        };
      })
    );
    notify('Updated course completion simulation!');
  };

  const handleResetDemoData = () => {
    setCourses(INITIAL_COURSES);
    setSettings({ attendanceThreshold: 75, targetCredits: 148 });
    notify('Demo academic records reset to default baseline.');
  };

  const activeNavObj = navItems.find((n) => n.id === activeTab) || navItems[0];

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex flex-col h-full justify-between p-4 select-none">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between gap-2 pb-5 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-base shadow-lg shadow-indigo-500/25 shrink-0">
              B
            </div>
            {(!sidebarCollapsed || isMobile) && (
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                    BUBT Portal
                  </span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                    Demo
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">Academic Management</p>
              </div>
            )}
          </div>
          {isMobile && (
            <button
              onClick={() => setMobileDrawerOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Compact Student Badge */}
        {(!sidebarCollapsed || isMobile) && (
          <div className="my-4 p-3 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{STUDENT_PROFILE.name}</p>
            <p className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 mt-0.5">
              {STUDENT_PROFILE.studentId}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
              {STUDENT_PROFILE.shortDept} • Intake {STUDENT_PROFILE.intake} • Sec {STUDENT_PROFILE.section}
            </p>
          </div>
        )}

        {/* Primary Navigation Links */}
        <nav className="mt-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (isMobile) setMobileDrawerOpen(false);
                }}
                title={sidebarCollapsed && !isMobile ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all relative ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {(!sidebarCollapsed || isMobile) && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Utility Links */}
      <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1">
        <button
          onClick={() => {
            setSettingsModalOpen(true);
            if (isMobile) setMobileDrawerOpen(false);
          }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
        >
          <Settings className="w-4 h-4 shrink-0" />
          {(!sidebarCollapsed || isMobile) && <span>Settings</span>}
        </button>

        <button
          onClick={() => {
            setHelpModalOpen(true);
            if (isMobile) setMobileDrawerOpen(false);
          }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
        >
          <HelpCircle className="w-4 h-4 shrink-0" />
          {(!sidebarCollapsed || isMobile) && <span>Help & Support</span>}
        </button>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400 shrink-0" /> : <Moon className="w-4 h-4 text-indigo-600 shrink-0" />}
          {(!sidebarCollapsed || isMobile) && <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>

        <button
          onClick={() => notify('Demo Session Active — Local storage state preserved.')}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {(!sidebarCollapsed || isMobile) && <span>Exit Demo Session</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 transition-colors duration-200 flex">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl sticky top-0 h-screen transition-all duration-300 ${
          sidebarCollapsed ? 'w-20' : 'w-68'
        }`}
      >
        <SidebarContent />
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-600 shadow-sm"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>
      </aside>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              className="relative z-10 w-72 max-w-[82vw] h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <SidebarContent isMobile />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl flex items-center justify-between gap-3">
          {/* Left: Mobile Menu + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs">
              <span className="text-slate-400">BUBT</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-900 dark:text-white">{activeNavObj.label}</span>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
              DEMO MODE
            </span>
          </div>

          {/* Center: Global Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={globalSearchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              placeholder="Global search: courses, modules, docs..."
              className="w-full pl-9 pr-4 py-1.5 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-800/70 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {searchFocused && globalSearchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden z-50">
                {globalSearchResults.map((res, i) => (
                  <button
                    key={i}
                    onMouseDown={() => {
                      setActiveTab(res.tab);
                      setGlobalSearchQuery('');
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-2 border-b last:border-b-0 border-slate-100 dark:border-slate-800"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{res.label}</p>
                      <p className="text-[11px] text-slate-500">{res.sub}</p>
                    </div>
                    <Badge variant="indigo">{res.type}</Badge>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Semester Selector, Notifications, Theme & Profile */}
          <div className="flex items-center gap-2">
            <select
              value={selectedSemesterHeader}
              onChange={(e) => {
                setSelectedSemesterHeader(e.target.value);
                notify(`Switched header context to ${e.target.value}`);
              }}
              className="hidden xl:block px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              <option>4th Semester (Fall 2026)</option>
              <option>3rd Semester (Summer 2026)</option>
              <option>2nd Semester (Spring 2026)</option>
              <option>1st Semester (Fall 2025)</option>
            </select>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileMenuOpen(false);
                }}
                className="relative p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-4 z-50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">Academic Alerts (Demo)</span>
                    <Badge variant="indigo">3 New</Badge>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                      <p className="font-semibold text-slate-900 dark:text-white">4th Semester Registration Slip Ready</p>
                      <p className="text-slate-500 mt-0.5">Available in Academic Documents vault.</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                      <p className="font-semibold text-slate-900 dark:text-white">CSE 301 Room Reminder</p>
                      <p className="text-slate-500 mt-0.5">Building 2 - Room 405 at 09:00 AM.</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                      <p className="font-semibold text-slate-900 dark:text-white">Attendance Watch: CSE 305</p>
                      <p className="text-slate-500 mt-0.5">Currently at 72.5% — attend next lecture.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileMenuOpen(!profileMenuOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-indigo-500/50"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-white font-bold text-xs flex items-center justify-center">
                  AK
                </div>
                <span className="hidden md:block text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {STUDENT_PROFILE.firstName}
                </span>
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-4 z-50 space-y-3 text-xs">
                  <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
                    <p className="font-bold text-slate-900 dark:text-white">{STUDENT_PROFILE.name}</p>
                    <p className="font-mono text-indigo-600 dark:text-indigo-400">{STUDENT_PROFILE.studentId}</p>
                    <p className="text-slate-500 mt-0.5">Intake {STUDENT_PROFILE.intake} • Sec {STUDENT_PROFILE.section}</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('documents');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full text-left py-1.5 px-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold"
                  >
                    Student Dossier & Documents
                  </button>
                  <button
                    onClick={() => {
                      setSettingsModalOpen(true);
                      setProfileMenuOpen(false);
                    }}
                    className="w-full text-left py-1.5 px-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold"
                  >
                    Portal Preferences
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Active Module Content with Smooth Page Transition */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {activeTab === 'overview' && (
                <OverviewModule
                  metrics={metrics}
                  courses={courses}
                  routine={INITIAL_ROUTINE}
                  attendanceThreshold={settings.attendanceThreshold}
                  onNavigate={setActiveTab}
                  onDownloadTranscript={handleDownloadTranscript}
                  notify={notify}
                />
              )}

              {activeTab === 'courses' && (
                <CourseManagementModule courses={courses} notify={notify} />
              )}

              {activeTab === 'routine' && (
                <ClassRoutineModule
                  routine={INITIAL_ROUTINE}
                  reminders={reminders}
                  onAddReminder={(rem) => setReminders((prev) => [rem, ...prev])}
                  onDeleteReminder={(id) => setReminders((prev) => prev.filter((r) => r.id !== id))}
                  notify={notify}
                />
              )}

              {activeTab === 'attendance' && (
                <AttendanceManagementModule
                  courses={courses}
                  metrics={metrics}
                  attendanceThreshold={settings.attendanceThreshold}
                  onUpdateThreshold={(val) => setSettings((s) => ({ ...s, attendanceThreshold: val }))}
                  notify={notify}
                />
              )}

              {activeTab === 'results' && (
                <ResultManagementModule
                  courses={courses}
                  metrics={metrics}
                  onDownloadTranscript={handleDownloadTranscript}
                />
              )}

              {activeTab === 'progress' && (
                <AcademicProgressModule
                  courses={courses}
                  metrics={metrics}
                  targetCredits={settings.targetCredits}
                  onUpdateTargetCredits={(val) => setSettings((s) => ({ ...s, targetCredits: val }))}
                  onToggleDemoCourseCompletion={handleToggleDemoCourseCompletion}
                  onResetDemoData={handleResetDemoData}
                />
              )}

              {activeTab === 'documents' && (
                <AcademicDocumentsModule
                  documents={documents}
                  onUploadDocument={(doc) => setDocuments((prev) => [doc, ...prev])}
                  onDeleteDocument={(id) => setDocuments((prev) => prev.filter((d) => d.id !== id))}
                  notify={notify}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Settings Modal */}
      <Modal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        title="Portal Settings & Demo Configuration"
        subtitle="Customize local persistence, theme & academic policy parameters"
      >
        <div className="space-y-4 text-sm">
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Interface Appearance</p>
              <p className="text-xs text-slate-500">Toggle between Light (#F8FAFC) and Dark (#0F172A) themes</p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
            >
              {darkMode ? 'Switch to Light' : 'Switch to Dark'}
            </button>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex justify-between">
              <span className="font-bold text-slate-900 dark:text-white">Minimum Attendance Threshold</span>
              <span className="font-mono font-bold text-indigo-600">{settings.attendanceThreshold}%</span>
            </div>
            <input
              type="range"
              min="60"
              max="95"
              step="5"
              value={settings.attendanceThreshold}
              onChange={(e) => setSettings((s) => ({ ...s, attendanceThreshold: Number(e.target.value) }))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/5">
            <div>
              <p className="font-bold text-rose-600 dark:text-rose-400">Reset All Local Demo Data</p>
              <p className="text-xs text-slate-500">Restore initial courses, reminders, and settings</p>
            </div>
            <button
              onClick={() => {
                handleResetDemoData();
                setSettingsModalOpen(false);
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </Modal>

      {/* Help & Support Modal */}
      <Modal
        isOpen={helpModalOpen}
        onClose={() => setHelpModalOpen(false)}
        title="BUBT Student Help & Demo Guide"
        subtitle="Bangladesh University of Business and Technology — Academic Portal Demo"
      >
        <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <p>
            Welcome to the <strong>BUBT Academic Management System</strong> interactive UI showcase built for{' '}
            <strong>{STUDENT_PROFILE.name}</strong> ({STUDENT_PROFILE.studentId}).
          </p>
          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 space-y-1.5">
            <p className="font-bold text-slate-900 dark:text-white">Key Interactive Features:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>All GPA, CGPA, credit totals, and attendance rates are mathematically synchronized.</li>
              <li>Use <strong>Academic Progress</strong> to simulate passing ongoing courses and watch CGPA recalculate live.</li>
              <li>Use <strong>Attendance Management</strong> to adjust the minimum required attendance policy slider.</li>
              <li>All reminders, uploaded demo documents, and theme preferences persist automatically via LocalStorage.</li>
            </ul>
          </div>
        </div>
      </Modal>

      {/* Floating Toast Stack */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="pointer-events-auto px-4 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold shadow-xl border border-slate-700 dark:border-slate-200 flex items-center gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}