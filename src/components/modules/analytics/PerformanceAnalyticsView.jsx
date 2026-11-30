import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
} from 'recharts';
import {
  LayoutDashboard,
  Building2,
  Users,
  UserCheck,
  BookOpen,
  Layers,
  Trophy,
  CalendarCheck,
  AlertTriangle,
  BrainCircuit,
  FileSpreadsheet,
  ShieldCheck,
  Settings,
  Bell,
  HelpCircle,
  Sun,
  Moon,
  Search,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Download,
  Printer,
  Filter,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  Award,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Info,
  Eye,
  SlidersHorizontal,
  ArrowUpDown,
  Send,
  Lock,
} from 'lucide-react';

// ============================================================================
// 1. DETERMINISTIC FICTIONAL UNIVERSITY DATASET (120 STUDENTS, 7 DEPTS, 14 COURSES)
// ============================================================================

const DEMO_DEPARTMENTS = [
  { code: 'CSE', name: 'Computer Science & Engineering', color: '#6366F1', targetCredits: 148, intakes: [55, 56, 57, 58] },
  { code: 'BBA', name: 'Business Administration', color: '#8B5CF6', targetCredits: 126, intakes: [48, 49, 50, 51] },
  { code: 'EEE', name: 'Electrical & Electronic Engineering', color: '#06B6D4', targetCredits: 152, intakes: [42, 43, 44, 45] },
  { code: 'ENG', name: 'English', color: '#10B981', targetCredits: 123, intakes: [36, 37, 38, 39] },
  { code: 'ECO', name: 'Economics', color: '#F59E0B', targetCredits: 124, intakes: [31, 32, 33, 34] },
  { code: 'LAW', name: 'Law & Justice', color: '#EC4899', targetCredits: 132, intakes: [29, 30, 31, 32] },
  { code: 'TEX', name: 'Textile Engineering', color: '#3B82F6', targetCredits: 160, intakes: [25, 26, 27, 28] },
];

const DEMO_COURSES = [
  { id: 'c1', code: 'CSE 101', title: 'Structured Programming', dept: 'CSE', semester: '1st', credits: 3.0, difficulty: 'Moderate' },
  { id: 'c2', code: 'CSE 201', title: 'Data Structures & Algorithms', dept: 'CSE', semester: '3rd', credits: 3.0, difficulty: 'Challenging' },
  { id: 'c3', code: 'CSE 301', title: 'Database Management Systems', dept: 'CSE', semester: '4th', credits: 3.0, difficulty: 'Moderate' },
  { id: 'c4', code: 'CSE 303', title: 'Computer Networks', dept: 'CSE', semester: '4th', credits: 3.0, difficulty: 'Challenging' },
  { id: 'c5', code: 'BBA 102', title: 'Principles of Accounting', dept: 'BBA', semester: '1st', credits: 3.0, difficulty: 'Moderate' },
  { id: 'c6', code: 'BBA 204', title: 'Financial Management', dept: 'BBA', semester: '3rd', credits: 3.0, difficulty: 'Challenging' },
  { id: 'c7', code: 'EEE 101', title: 'Electrical Circuits I', dept: 'EEE', semester: '1st', credits: 3.0, difficulty: 'Challenging' },
  { id: 'c8', code: 'EEE 205', title: 'Electronic Devices & Circuits', dept: 'EEE', semester: '3rd', credits: 3.0, difficulty: 'High' },
  { id: 'c9', code: 'ENG 103', title: 'Introduction to Linguistics', dept: 'ENG', semester: '2nd', credits: 3.0, difficulty: 'Moderate' },
  { id: 'c10', code: 'ENG 202', title: 'Victorian Literature', dept: 'ENG', semester: '4th', credits: 3.0, difficulty: 'Low' },
  { id: 'c11', code: 'ECO 101', title: 'Microeconomic Theory', dept: 'ECO', semester: '1st', credits: 3.0, difficulty: 'Moderate' },
  { id: 'c12', code: 'LAW 104', title: 'Constitutional Law of Bangladesh', dept: 'LAW', semester: '2nd', credits: 3.0, difficulty: 'Challenging' },
  { id: 'c13', code: 'TEX 102', title: 'Yarn Manufacturing Engineering', dept: 'TEX', semester: '2nd', credits: 3.0, difficulty: 'Moderate' },
  { id: 'c14', code: 'MAT 101', title: 'Differential & Integral Calculus', dept: 'CSE', semester: '1st', credits: 3.0, difficulty: 'High' },
];

const FIRST_NAMES = [
  'Abdullah', 'Nusrat', 'Tanvir', 'Farhana', 'Mahmudul', 'Sadia', 'Tariqul', 'Tahmina',
  'Sajjad', 'Rumana', 'Kamrul', 'Maliha', 'Rafiul', 'Samira', 'Nafis', 'Jannatul',
  'Shakil', 'Mehedi', 'Tanjina', 'Ariful', 'Fariha', 'Sabbir', 'Anika', 'Hasibul',
  'Nayeem', 'Sumaiya', 'Rakibul', 'Tasnim', 'Imran', 'Sharmin',
];

const LAST_NAMES = [
  'Al Kawser', 'Jahan', 'Ahmed', 'Yasmin', 'Hasan', 'Rahman', 'Islam', 'Akter',
  'Hossain', 'Haque', 'Ahsan', 'Chowdhury', 'Karim', 'Sultana', 'Siddiqui', 'Ferdous',
  'Mahmud', 'Kabir', 'Talukder', 'Bhuiyan',
];

const SEMESTERS_LIST = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
const SECTIONS_LIST = ['1', '2', '3', '4'];

// Deterministic pseudo-random helper so metrics & charts are 100% consistent across renders
function seededVal(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function generateFictionalStudents(count = 120) {
  const students = [];
  for (let i = 0; i < count; i++) {
    const deptObj = DEMO_DEPARTMENTS[i % DEMO_DEPARTMENTS.length];
    const intake = deptObj.intakes[i % deptObj.intakes.length];
    const section = SECTIONS_LIST[i % SECTIONS_LIST.length];
    const semesterIdx = (i % 6) + 1; // 2nd to 7th semester
    const semester = SEMESTERS_LIST[semesterIdx];

    const fName = i === 0 ? 'Abdullah' : FIRST_NAMES[(i * 7) % FIRST_NAMES.length];
    const lName = i === 0 ? 'Al Kawser' : LAST_NAMES[(i * 11) % LAST_NAMES.length];
    const fullName = `${fName} ${lName}`;
    const studentId = `202${(i % 3) + 3}${String(10 + (i % 89))}${String(1000 + i)}-DEMO`;

    // Generate realistic semester-by-semester GPA progression
    const baseAbility = 2.45 + seededVal(i + 1) * 1.5; // 2.45 to 3.95
    const trendSlope = (seededVal(i + 50) - 0.38) * 0.14; // slight upward or downward trajectory
    const gpaHistory = [];
    let runningSum = 0;

    for (let s = 1; s <= semesterIdx + 1; s++) {
      const noise = (seededVal(i * 17 + s) - 0.5) * 0.22;
      const semGpa = Math.min(4.0, Math.max(2.05, Number((baseAbility + trendSlope * (s - 1) + noise).toFixed(2))));
      runningSum += semGpa;
      gpaHistory.push({
        semester: `${s}${s === 1 ? 'st' : s === 2 ? 'nd' : s === 3 ? 'rd' : 'th'}`,
        gpa: semGpa,
        cgpa: Number((runningSum / s).toFixed(2)),
      });
    }

    const latestRecord = gpaHistory[gpaHistory.length - 1];
    const prevRecord = gpaHistory.length > 1 ? gpaHistory[gpaHistory.length - 2] : latestRecord;
    const cgpa = i === 0 ? 3.82 : latestRecord.cgpa;
    const prevCgpa = prevRecord.cgpa;
    const improvementDelta = Number((cgpa - prevCgpa).toFixed(2));

    // Attendance correlates modestly with CGPA
    const rawAtt = 62 + (cgpa - 2.0) * 14 + seededVal(i + 99) * 12;
    const attendance = i === 0 ? 91.5 : Math.min(99.5, Math.max(58.0, Number(rawAtt.toFixed(1))));

    const completedCredits = Math.min(deptObj.targetCredits, (semesterIdx + 1) * 14.5);
    const failedCourses = cgpa < 2.65 ? (seededVal(i + 7) > 0.5 ? 2 : 1) : cgpa < 2.95 && seededVal(i + 3) > 0.75 ? 1 : 0;
    const isActive = i % 29 !== 0; // ~96.6% active

    // Assign department-relevant courses with marks breakdown
    const deptCourses = DEMO_COURSES.filter((c) => c.dept === deptObj.code || c.code === 'MAT 101').slice(0, 4);
    const courseRecords = deptCourses.map((c, idx) => {
      const scoreBase = Math.min(97, Math.max(46, Math.round(cgpa * 21 + (seededVal(i + idx * 13) - 0.4) * 16)));
      const ct = Math.min(20, Math.max(9, Math.round(scoreBase * 0.2)));
      const mid = Math.min(30, Math.max(12, Math.round(scoreBase * 0.3)));
      const final = Math.min(50, Math.max(20, scoreBase - ct - mid));
      const lab = idx % 2 === 1 ? Math.min(98, scoreBase + 4) : null;
      const total = ct + mid + final;
      const grade =
        total >= 80 ? 'A+' : total >= 75 ? 'A' : total >= 70 ? 'A-' : total >= 65 ? 'B+' : total >= 60 ? 'B' : total >= 50 ? 'C+' : 'F';
      return {
        ...c,
        ct,
        mid,
        final,
        lab,
        total,
        grade,
        attendance: Math.min(100, Math.max(55, Math.round(attendance + (seededVal(i + idx) - 0.5) * 8))),
      };
    });

    students.push({
      id: `stu-${i + 1}`,
      name: fullName,
      studentId,
      department: deptObj.code,
      departmentName: deptObj.name,
      intake: String(intake),
      section,
      semester,
      session: i % 2 === 0 ? 'Fall 2026' : 'Summer 2026',
      cgpa,
      prevCgpa,
      improvementDelta,
      attendance,
      completedCredits,
      targetCredits: deptObj.targetCredits,
      failedCourses,
      isActive,
      gpaHistory,
      courseRecords,
      advisor: `Dr. ${LAST_NAMES[(i * 3) % LAST_NAMES.length]} (${deptObj.code})`,
    });
  }
  return students;
}

const ALL_FICTIONAL_STUDENTS = generateFictionalStudents(120);

const ROLES_CONFIG = [
  {
    id: 'Admin',
    label: 'University Admin',
    badge: 'Full University Scope',
    desc: 'Authorized access to all university-wide analytics, risk advisories, and report exports.',
    canExport: true,
    scopeDept: 'ALL',
  },
  {
    id: 'Department Head',
    label: 'Dept. Head (CSE)',
    badge: 'Department Scope',
    desc: 'Authorized access to CSE department cohorts, faculty courses, and student rankings.',
    canExport: true,
    scopeDept: 'CSE',
  },
  {
    id: 'Academic Advisor',
    label: 'Academic Advisor',
    badge: 'Advisory Scope',
    desc: 'Authorized access to assigned intake cohorts and advisory risk intervention workflows.',
    canExport: true,
    scopeDept: 'ALL',
  },
  {
    id: 'Course Coordinator',
    label: 'Course Coordinator',
    badge: 'Course Analytics',
    desc: 'Authorized access to multi-section course assessment distributions and pass/fail analytics.',
    canExport: true,
    scopeDept: 'ALL',
  },
  {
    id: 'Teacher',
    label: 'Faculty / Teacher',
    badge: 'Assigned Courses',
    desc: 'Authorized access to enrolled class attendance and exam performance metrics.',
    canExport: false,
    scopeDept: 'CSE',
  },
  {
    id: 'Student',
    label: 'Student (Private Mode)',
    badge: 'Own Record Only',
    desc: 'Restricted privacy mode: Student can only view their own private academic intelligence record.',
    canExport: true,
    scopeDept: 'SELF',
  },
];

// ============================================================================
// 2. HELPERS & REUSABLE UI COMPONENTS
// ============================================================================

const STORAGE_KEY_PREFS = 'bubt_pi_prefs_v1';

function computeRiskProfile(student, thresholds) {
  const factors = [];
  let score = 0;

  if (student.cgpa < thresholds.minCgpa) {
    score += 42;
    factors.push(`CGPA (${student.cgpa.toFixed(2)}) below ${thresholds.minCgpa.toFixed(2)} advisory threshold`);
  } else if (student.cgpa < thresholds.minCgpa + 0.3) {
    score += 18;
    factors.push(`CGPA (${student.cgpa.toFixed(2)}) near watch zone`);
  }

  if (student.attendance < thresholds.minAttendance) {
    score += 34;
    factors.push(`Attendance (${student.attendance}%) below ${thresholds.minAttendance}% requirement`);
  } else if (student.attendance < thresholds.minAttendance + 5) {
    score += 14;
    factors.push(`Attendance (${student.attendance}%) borderline`);
  }

  if (student.improvementDelta <= -0.15) {
    score += 22;
    factors.push(`Consecutive GPA decline (${student.improvementDelta.toFixed(2)})`);
  }

  if (student.failedCourses >= thresholds.maxRetakes) {
    score += 28;
    factors.push(`${student.failedCourses} retake/failed course(s) detected`);
  }

  const level = score >= 55 ? 'High Risk' : score >= 25 ? 'Moderate Risk' : 'Low Risk';
  return { score: Math.min(100, score), level, factors };
}

function exportToCSV(filename, headers, rows) {
  const csvLines = [
    headers.join(','),
    ...rows.map((r) =>
      r
        .map((cell) => {
          const str = String(cell ?? '');
          return str.includes(',') || str.includes('"') ? `"${str.replace(/"/g, '""')}"` : str;
        })
        .join(',')
    ),
  ];
  const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function AnimatedCounter({ value, decimals = 0, suffix = '', prefix = '' }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = null;
    const duration = 600;
    const target = Number(value) || 0;

    const frame = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(target * eased);
      if (p < 1) window.requestAnimationFrame(frame);
    };
    const id = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(id);
  }, [value]);

  return (
    <span>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function GlassCard({ children, className = '', hover = false, onClick }) {
  return (
    <motion.div
      whileHover={hover ? { y: -3, transition: { duration: 0.18 } } : undefined}
      onClick={onClick}
      className={`rounded-2xl border backdrop-blur-xl bg-white/85 dark:bg-slate-900/75 border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md dark:shadow-slate-950/40 transition-colors ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Badge({ children, variant = 'indigo', className = '' }) {
  const styles = {
    indigo: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
    violet: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25',
    cyan: 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
    emerald: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    amber: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
    rose: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
    slate: 'bg-slate-500/12 text-slate-700 dark:text-slate-300 border-slate-500/25',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
        styles[variant] || styles.indigo
      } ${className}`}
    >
      {children}
    </span>
  );
}

function Modal({ isOpen, onClose, title, subtitle, children, maxWidth = 'max-w-2xl' }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className={`relative z-10 w-full ${maxWidth} max-h-[88vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden`}
          >
            <div className="flex items-start justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
                {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// ============================================================================
// 3. MODULE 1: HOME DASHBOARD / OVERVIEW
// ============================================================================

function OverviewModule({
  filteredStudents,
  allStudents,
  departments,
  selectedDept,
  onSelectDept,
  riskThresholds,
  onNavigate,
  onOpenStudent,
}) {
  // Compute 8 University KPIs dynamically from filtered cohort
  const kpis = useMemo(() => {
    const total = filteredStudents.length;
    const active = filteredStudents.filter((s) => s.isActive).length;
    const avgCgpa = total > 0 ? filteredStudents.reduce((a, s) => a + s.cgpa, 0) / total : 0;
    const passed = filteredStudents.filter((s) => s.cgpa >= 2.25 && s.failedCourses === 0).length;
    const passRate = total > 0 ? (passed / total) * 100 : 0;
    const avgAtt = total > 0 ? filteredStudents.reduce((a, s) => a + s.attendance, 0) / total : 0;
    const atRisk = filteredStudents.filter((s) => computeRiskProfile(s, riskThresholds).level !== 'Low Risk').length;
    const improved = filteredStudents.filter((s) => s.improvementDelta > 0).length;
    const improvementRate = total > 0 ? (improved / total) * 100 : 0;

    return {
      total,
      active,
      avgCgpa,
      passRate,
      avgAtt,
      deptCount: departments.length,
      atRisk,
      improvementRate,
    };
  }, [filteredStudents, departments.length, riskThresholds]);

  // 1. University Performance Trend (Semester 1 to 6)
  const semesterTrendData = useMemo(() => {
    const sems = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
    return sems.map((semLabel) => {
      let sumGpa = 0;
      let count = 0;
      filteredStudents.forEach((s) => {
        const found = s.gpaHistory.find((h) => h.semester === semLabel);
        if (found) {
          sumGpa += found.gpa;
          count++;
        }
      });
      const avgGpa = count > 0 ? Number((sumGpa / count).toFixed(2)) : 3.2;
      return {
        semester: `${semLabel} Sem`,
        avgGpa,
        attendance: Number((76 + avgGpa * 4.2).toFixed(1)),
        passRate: Number(Math.min(99, 72 + avgGpa * 6.5).toFixed(1)),
      };
    });
  }, [filteredStudents]);

  // 2. Department Performance Comparison
  const deptComparisonData = useMemo(() => {
    return departments.map((d) => {
      const cohort = allStudents.filter((s) => s.department === d.code);
      const avgCgpa = cohort.length > 0 ? Number((cohort.reduce((a, s) => a + s.cgpa, 0) / cohort.length).toFixed(2)) : 0;
      const avgAtt = cohort.length > 0 ? Number((cohort.reduce((a, s) => a + s.attendance, 0) / cohort.length).toFixed(1)) : 0;
      const passRate =
        cohort.length > 0
          ? Number(((cohort.filter((s) => s.failedCourses === 0).length / cohort.length) * 100).toFixed(1))
          : 0;
      return {
        dept: d.code,
        name: d.name,
        avgCgpa,
        avgAtt,
        passRate,
        students: cohort.length,
        color: d.color,
      };
    });
  }, [allStudents, departments]);

  // 3. CGPA Distribution Histogram
  const cgpaHistogram = useMemo(() => {
    const buckets = [
      { range: '2.00–2.49', min: 2.0, max: 2.49, count: 0, color: '#EF4444' },
      { range: '2.50–2.99', min: 2.5, max: 2.99, count: 0, color: '#F59E0B' },
      { range: '3.00–3.49', min: 3.0, max: 3.49, count: 0, color: '#06B6D4' },
      { range: '3.50–3.74', min: 3.5, max: 3.74, count: 0, color: '#8B5CF6' },
      { range: '3.75–4.00', min: 3.75, max: 4.01, count: 0, color: '#10B981' },
    ];
    filteredStudents.forEach((s) => {
      const b = buckets.find((bk) => s.cgpa >= bk.min && s.cgpa <= bk.max);
      if (b) b.count++;
    });
    return buckets;
  }, [filteredStudents]);

  // 4. Letter Grade Distribution Pie
  const gradeDistributionPie = useMemo(() => {
    const counts = { 'A+': 0, A: 0, 'A-': 0, 'B+': 0, 'B / C+': 0 };
    filteredStudents.forEach((s) => {
      if (s.cgpa >= 3.85) counts['A+']++;
      else if (s.cgpa >= 3.65) counts['A']++;
      else if (s.cgpa >= 3.4) counts['A-']++;
      else if (s.cgpa >= 3.1) counts['B+']++;
      else counts['B / C+']++;
    });
    const colors = ['#10B981', '#6366F1', '#06B6D4', '#8B5CF6', '#F59E0B'];
    return Object.entries(counts).map(([name, value], idx) => ({
      name,
      value,
      color: colors[idx],
    }));
  }, [filteredStudents]);

  const kpiCards = [
    {
      label: 'Total Students (Demo)',
      value: kpis.total,
      decimals: 0,
      trend: '+6.4% vs Spring',
      desc: 'Fictional enrolled cohort',
      icon: Users,
      gradient: 'from-indigo-500 to-blue-600',
    },
    {
      label: 'Active Students',
      value: kpis.active,
      decimals: 0,
      trend: `${kpis.total > 0 ? ((kpis.active / kpis.total) * 100).toFixed(1) : 0}% Active`,
      desc: 'Registered in current term',
      icon: UserCheck,
      gradient: 'from-violet-500 to-purple-600',
    },
    {
      label: 'Avg University CGPA',
      value: kpis.avgCgpa,
      decimals: 2,
      suffix: ' / 4.00',
      trend: '+0.07 YoY Delta',
      desc: 'Weighted cohort CGPA',
      icon: Award,
      gradient: 'from-cyan-500 to-teal-600',
    },
    {
      label: 'Overall Pass Rate',
      value: kpis.passRate,
      decimals: 1,
      suffix: '%',
      trend: 'Clear Standing',
      desc: 'Zero-retake semester pass',
      icon: CheckCircle2,
      gradient: 'from-emerald-500 to-green-600',
    },
    {
      label: 'Average Attendance',
      value: kpis.avgAtt,
      decimals: 1,
      suffix: '%',
      trend: '75% Policy Baseline',
      desc: 'Across all active sections',
      icon: CalendarCheck,
      gradient: 'from-blue-500 to-indigo-600',
    },
    {
      label: 'Configured Depts',
      value: kpis.deptCount,
      decimals: 0,
      trend: 'Illustrative Scope',
      desc: 'Multi-faculty demo units',
      icon: Building2,
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      label: 'At-Risk Advisories',
      value: kpis.atRisk,
      decimals: 0,
      trend: 'Advisor Review',
      desc: 'Flagged for academic support',
      icon: AlertTriangle,
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      label: 'Improvement Rate',
      value: kpis.improvementRate,
      decimals: 1,
      suffix: '%',
      trend: 'Positive GPA Gain',
      desc: 'Improved vs prior semester',
      icon: TrendingUp,
      gradient: 'from-rose-500 to-pink-600',
    },
  ];

  const topDepartments = [...deptComparisonData].sort((a, b) => b.avgCgpa - a.avgCgpa).slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-600 text-white shadow-xl shadow-indigo-500/15"
      >
        <motion.div
          animate={{ y: [0, -12, 0], opacity: [0.22, 0.38, 0.22] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-white/25 blur-3xl"
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>DEMO MODE • SIMULATED UNIVERSITY ANALYTICS DATASET</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              BUBT Academic Performance Intelligence
            </h1>
            <p className="text-indigo-100 text-sm sm:text-base max-w-2xl">
              Understand, Analyze and Improve University Academic Performance across departments, intakes, sections, and courses.
            </p>
            <div className="flex flex-wrap gap-2 pt-2 text-xs">
              <span className="px-3 py-1 rounded-lg bg-slate-950/25 border border-white/15 font-medium">
                Academic Session: 2026–2027
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-950/25 border border-white/15 font-medium">
                Current Semester: Fall 2026
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-950/25 border border-white/15 font-medium">
                Last Sync: 30 Nov 2026 (Local Demo)
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => onNavigate('ai-intelligence')}
              className="px-4 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-xs sm:text-sm shadow-sm flex items-center gap-2"
            >
              <BrainCircuit className="w-4 h-4" />
              Simulated AI Insights
            </button>
            <button
              onClick={() => onNavigate('risk')}
              className="px-4 py-2.5 rounded-xl bg-slate-950/30 hover:bg-slate-950/45 border border-white/20 text-white font-semibold text-xs sm:text-sm flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4 text-amber-300" />
              Risk Advisory ({kpis.atRisk})
            </button>
          </div>
        </div>
      </motion.div>

      {/* Quick Department Filter Pills */}
      <GlassCard className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Quick Dept Scope:
          </span>
          <button
            onClick={() => onSelectDept('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedDept === 'ALL'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            All Departments
          </button>
          {departments.map((d) => (
            <button
              key={d.code}
              onClick={() => onSelectDept(d.code)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedDept === d.code
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {d.code}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-slate-400">
          Illustrative demo departments • Showing {filteredStudents.length} simulated records
        </span>
      </GlassCard>

      {/* 8 University KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white shadow-md`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <Badge variant="indigo">{card.trend}</Badge>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.label}</p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5 tracking-tight">
                <AnimatedCounter value={card.value} decimals={card.decimals} suffix={card.suffix || ''} />
              </p>
              <p className="text-[11px] text-slate-400 mt-1">{card.desc}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Main Analytics Row 1: University Performance Trend + Department Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">University Performance Trend</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Semester-over-semester GPA progression & pass rate trajectory
              </p>
            </div>
            <Badge variant="cyan">Sem 1 → Sem 6</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={semesterTrendData} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="uniGpaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} />
                <XAxis dataKey="semester" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[2.5, 4.0]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1120',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="avgGpa"
                  name="Avg Semester GPA"
                  stroke="#6366F1"
                  strokeWidth={3}
                  fill="url(#uniGpaFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Department Performance Comparison</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Average CGPA across illustrative demo departments
              </p>
            </div>
            <button
              onClick={() => onNavigate('departments')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Dept Analytics →
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptComparisonData} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} vertical={false} />
                <XAxis dataKey="dept" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 4.0]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1120',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="avgCgpa" name="Average CGPA" radius={[8, 8, 0, 0]} maxBarSize={42}>
                  {deptComparisonData.map((d) => (
                    <Cell key={d.dept} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Main Analytics Row 2: CGPA Histogram + Grade Distribution + Top Departments & Risk Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CGPA Distribution Histogram */}
        <GlassCard className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">CGPA Distribution Histogram</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Student count across CGPA brackets</p>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cgpaHistogram} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.15} vertical={false} />
                <XAxis dataKey="range" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1120',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="Students" radius={[6, 6, 0, 0]}>
                  {cgpaHistogram.map((b) => (
                    <Cell key={b.range} fill={b.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Grade Distribution Pie Chart */}
        <GlassCard className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Grade Tier Distribution</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Standing classification of active cohort</p>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gradeDistributionPie}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={72}
                  paddingAngle={4}
                >
                  {gradeDistributionPie.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1120',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Top Performing Departments & Recent Insights */}
        <GlassCard className="p-6 flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
              Top Performing Departments (Demo)
            </h2>
            <div className="space-y-2.5">
              {topDepartments.map((d, i) => (
                <div
                  key={d.dept}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-bold text-xs flex items-center justify-center">
                      #{i + 1}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{d.dept}</p>
                      <p className="text-[10px] text-slate-400">Pass Rate: {d.passRate}%</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                      {d.avgCgpa.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-slate-400 block">Avg CGPA</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-500">Top Student Spotlight:</span>
            <button
              onClick={() => onOpenStudent(allStudents[0])}
              className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {allStudents[0].name} ({allStudents[0].cgpa}) →
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ============================================================================
// 4. MODULE 2: UNIVERSITY ANALYTICS (HEATMAP, YEAR-OVER-YEAR, PASS/FAIL)
// ============================================================================

function UniversityAnalyticsModule({ filteredStudents, departments, onOpenStudent, notify }) {
  const [searchStudent, setSearchStudent] = useState('');

  // Pass vs Fail & Year-over-Year Comparison
  const yoyData = [
    { year: '2023 (Demo)', avgCgpa: 3.18, passRate: 84.2, retention: 91.5 },
    { year: '2024 (Demo)', avgCgpa: 3.24, passRate: 86.8, retention: 93.1 },
    { year: '2025 (Demo)', avgCgpa: 3.31, passRate: 88.5, retention: 94.6 },
    { year: '2026 (Demo)', avgCgpa: 3.38, passRate: 90.4, retention: 96.2 },
  ];

  // Department x Semester Performance Heatmap Matrix
  const heatmapSemesters = ['1st', '2nd', '3rd', '4th', '5th'];
  const heatmapMatrix = useMemo(() => {
    return departments.map((dept) => {
      const deptStudents = filteredStudents.filter((s) => s.department === dept.code);
      const cells = heatmapSemesters.map((sem) => {
        let sum = 0;
        let cnt = 0;
        deptStudents.forEach((s) => {
          const rec = s.gpaHistory.find((h) => h.semester === sem);
          if (rec) {
            sum += rec.gpa;
            cnt++;
          }
        });
        const val = cnt > 0 ? Number((sum / cnt).toFixed(2)) : Number((3.15 + seededVal(dept.code.charCodeAt(0) + sem.charCodeAt(0)) * 0.55).toFixed(2));
        return { sem, val };
      });
      return { dept: dept.code, name: dept.name, cells };
    });
  }, [filteredStudents, departments]);

  const matchingStudents = useMemo(() => {
    const q = searchStudent.trim().toLowerCase();
    if (!q) return filteredStudents.slice(0, 8);
    return filteredStudents
      .filter((s) => s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q))
      .slice(0, 8);
  }, [filteredStudents, searchStudent]);

  const handleExportUniversityCSV = () => {
    exportToCSV(
      'BUBT_University_Analytics_Demo.csv',
      ['Student ID', 'Name', 'Department', 'Intake', 'Section', 'Semester', 'CGPA', 'Attendance %', 'Failed Courses'],
      filteredStudents.map((s) => [
        s.studentId,
        s.name,
        s.department,
        s.intake,
        s.section,
        s.semester,
        s.cgpa.toFixed(2),
        s.attendance,
        s.failedCourses,
      ])
    );
    notify('Exported University Analytics CSV!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">University-Wide Analytics</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Macro institutional trends, department-semester heatmap & multi-year pass/retention comparison
          </p>
        </div>
        <button
          onClick={handleExportUniversityCSV}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-2 self-start"
        >
          <Download className="w-4 h-4" />
          Export Filtered Analytics
        </button>
      </div>

      {/* Year-over-Year Performance Chart + Pass/Fail Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            Year-over-Year Institutional Growth (Demo)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Annual Pass Rate % vs Student Retention Rate %
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yoyData} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[75, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1120',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="passRate" name="Pass Rate (%)" stroke="#10B981" strokeWidth={3} dot={{ r: 5 }} />
                <Line type="monotone" dataKey="retention" name="Retention (%)" stroke="#06B6D4" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Department x Semester Performance Heatmap */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Department × Semester GPA Heatmap
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Color-coded average GPA intensity across cohorts
              </p>
            </div>
            <Badge variant="violet">Matrix View</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse text-xs">
              <thead>
                <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <th className="py-2 text-left font-bold">Dept</th>
                  {heatmapSemesters.map((s) => (
                    <th key={s} className="py-2 font-bold">
                      {s} Sem
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800/50">
                {heatmapMatrix.map((row) => (
                  <tr key={row.dept}>
                    <td className="py-2 text-left font-extrabold text-slate-800 dark:text-slate-200">{row.dept}</td>
                    {row.cells.map((cell) => {
                      const bg =
                        cell.val >= 3.55
                          ? 'bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                          : cell.val >= 3.3
                          ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-500/30'
                          : 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30';
                      return (
                        <td key={cell.sem} className="p-1">
                          <div className={`py-1.5 px-2 rounded-lg border font-mono font-bold ${bg}`}>
                            {cell.val.toFixed(2)}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>

      {/* Quick Student Cohort Lookup */}
      <GlassCard className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Cohort Student Explorer</h2>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchStudent}
              onChange={(e) => setSearchStudent(e.target.value)}
              placeholder="Search student ID or name..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[11px]">
                <th className="py-2.5 px-3">Student ID</th>
                <th className="py-2.5 px-3">Name</th>
                <th className="py-2.5 px-3">Dept / Intake</th>
                <th className="py-2.5 px-3">CGPA</th>
                <th className="py-2.5 px-3">Attendance</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {matchingStudents.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-2.5 px-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">{s.studentId}</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">{s.name}</td>
                  <td className="py-2.5 px-3 text-slate-500">
                    {s.department} • Intake {s.intake} (Sec {s.section})
                  </td>
                  <td className="py-2.5 px-3 font-bold">{s.cgpa.toFixed(2)}</td>
                  <td className="py-2.5 px-3">{s.attendance}%</td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => onOpenStudent(s)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-300 font-semibold hover:bg-indigo-600/20"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 5. MODULE 3: STUDENT ANALYTICS (PRIVACY-AWARE INDIVIDUAL INTELLIGENCE)
// ============================================================================

function StudentAnalyticsModule({
  students,
  activeRole,
  selectedStudentId,
  onSelectStudentId,
  riskThresholds,
  notify,
}) {
  const [query, setQuery] = useState('');

  // Enforce Student Privacy Mode: in 'Student' role, user can only view their own record (students[0])
  const isStudentRole = activeRole === 'Student';
  const effectiveStudents = isStudentRole ? [students[0]] : students;

  const activeStudent = useMemo(() => {
    if (isStudentRole) return students[0];
    return effectiveStudents.find((s) => s.id === selectedStudentId) || effectiveStudents[0];
  }, [effectiveStudents, selectedStudentId, isStudentRole, students]);

  const searchMatches = useMemo(() => {
    if (isStudentRole) return [];
    const q = query.trim().toLowerCase();
    if (!q) return effectiveStudents.slice(0, 12);
    return effectiveStudents
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.studentId.toLowerCase().includes(q) ||
          s.department.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [effectiveStudents, query, isStudentRole]);

  const riskInfo = computeRiskProfile(activeStudent, riskThresholds);
  const completionPct = Math.min(100, Math.round((activeStudent.completedCredits / activeStudent.targetCredits) * 100));

  // Radar Chart Data for Subject Competency
  const radarData = activeStudent.courseRecords.map((cr) => ({
    subject: cr.code,
    score: cr.total,
    attendance: cr.attendance,
  }));

  const sortedCourses = [...activeStudent.courseRecords].sort((a, b) => b.total - a.total);
  const strongestCourse = sortedCourses[0];
  const weakestCourse = sortedCourses[sortedCourses.length - 1];

  const handleDownloadStudentReport = () => {
    exportToCSV(
      `${activeStudent.studentId}_Performance_Report.csv`,
      ['Course Code', 'Course Title', 'CT (20)', 'Midterm (30)', 'Final (50)', 'Total (100)', 'Grade', 'Attendance %'],
      activeStudent.courseRecords.map((c) => [c.code, c.title, c.ct, c.mid, c.final, c.total, c.grade, c.attendance])
    );
    notify(`Downloaded individual report for ${activeStudent.name}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Individual Student Analytics</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Deep-dive CGPA trajectory, subject mastery radar, credit completion & personalized diagnostics
          </p>
        </div>
        <button
          onClick={handleDownloadStudentReport}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-2 self-start"
        >
          <Download className="w-4 h-4" />
          Download Student Report
        </button>
      </div>

      {/* Role Privacy Notice or Student Selector */}
      {isStudentRole ? (
        <div className="p-3.5 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 flex items-center gap-3 text-xs text-cyan-800 dark:text-cyan-200">
          <Lock className="w-4 h-4 text-cyan-500 shrink-0" />
          <span>
            <strong>Student Privacy Mode Active:</strong> You are viewing your own private academic intelligence record. Switch role to Advisor, Dept Head, or Admin in the top bar to inspect cohort records.
          </span>
        </div>
      ) : (
        <GlassCard className="p-4 flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student by name, ID, or department..."
              className="w-full pl-10 pr-4 py-2 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <select
            value={activeStudent.id}
            onChange={(e) => onSelectStudentId(e.target.value)}
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
          >
            {searchMatches.map((s) => (
              <option key={s.id} value={s.id}>
                {s.studentId} — {s.name} ({s.department})
              </option>
            ))}
          </select>
        </GlassCard>
      )}

      {/* Student Profile Hero Card + Graduation Progress Ring */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-6 flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 text-white font-extrabold text-xl flex items-center justify-center shadow-lg">
                {activeStudent.name
                  .split(' ')
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{activeStudent.name}</h2>
                  <Badge variant={riskInfo.level === 'Low Risk' ? 'emerald' : riskInfo.level === 'Moderate Risk' ? 'amber' : 'rose'}>
                    {riskInfo.level}
                  </Badge>
                </div>
                <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400 mt-0.5">
                  {activeStudent.studentId}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {activeStudent.departmentName} • Intake {activeStudent.intake} • Section {activeStudent.section} • {activeStudent.semester} Semester
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-slate-400">Cumulative CGPA</p>
              <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {activeStudent.cgpa.toFixed(2)}
              </p>
              <span
                className={`text-xs font-semibold ${
                  activeStudent.improvementDelta >= 0 ? 'text-emerald-500' : 'text-rose-500'
                }`}
              >
                {activeStudent.improvementDelta >= 0 ? '+' : ''}
                {activeStudent.improvementDelta.toFixed(2)} vs prev sem
              </span>
            </div>
          </div>

          {/* Strength & Weakness Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
              <p className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                Academic Strength Identified
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                {strongestCourse?.code}: {strongestCourse?.title}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Score: {strongestCourse?.total}/100 ({strongestCourse?.grade}) • Attendance: {strongestCourse?.attendance}%
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25">
              <p className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">
                Focus Area / Weakest Subject
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                {weakestCourse?.code}: {weakestCourse?.title}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Score: {weakestCourse?.total}/100 ({weakestCourse?.grade}) • Recommended extra tutorial
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Graduation Credit Progress Ring */}
        <GlassCard className="p-6 flex flex-col items-center justify-center text-center">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Degree Credit Completion</h3>
          <div className="relative flex items-center justify-center my-2">
            <svg className="w-36 h-36 transform -rotate-90">
              <circle cx="72" cy="72" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-200 dark:text-slate-800" />
              <motion.circle
                cx="72"
                cy="72"
                r="58"
                stroke="#6366F1"
                strokeWidth="12"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={364.42}
                initial={{ strokeDashoffset: 364.42 }}
                animate={{ strokeDashoffset: 364.42 * (1 - completionPct / 100) }}
                transition={{ duration: 0.8 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{completionPct}%</span>
              <span className="text-[11px] text-slate-400">Earned</span>
            </div>
          </div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            {activeStudent.completedCredits.toFixed(1)} / {activeStudent.targetCredits} Credits
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Advisor: {activeStudent.advisor}</p>
        </GlassCard>
      </div>

      {/* Semester GPA Line Chart + Subject Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Semester-wise GPA & CGPA History</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activeStudent.gpaHistory} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} />
                <XAxis dataKey="semester" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[2.0, 4.0]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1120',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="gpa" name="Semester GPA" stroke="#06B6D4" strokeWidth={3} dot={{ r: 5 }} />
                <Line type="monotone" dataKey="cgpa" name="Cumulative CGPA" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Subject Mastery & Attendance Radar</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarData}>
                <PolarGrid stroke="#94a3b8" strokeOpacity={0.25} />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Exam Score (%)" dataKey="score" stroke="#6366F1" fill="#6366F1" fillOpacity={0.35} />
                <Radar name="Attendance (%)" dataKey="attendance" stroke="#10B981" fill="#10B981" fillOpacity={0.25} />
                <Legend />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1120',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Course-wise Assessment Marks Table */}
      <GlassCard className="overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Course-wise Marks & Assessment Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[11px]">
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4 text-center">CT (20)</th>
                <th className="py-3 px-4 text-center">Midterm (30)</th>
                <th className="py-3 px-4 text-center">Final (50)</th>
                <th className="py-3 px-4 text-center">Total (100)</th>
                <th className="py-3 px-4 text-center">Grade</th>
                <th className="py-3 px-4 text-right">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {activeStudent.courseRecords.map((cr) => (
                <tr key={cr.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-2">{cr.code}</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{cr.title}</span>
                  </td>
                  <td className="py-3 px-4 text-center">{cr.ct}</td>
                  <td className="py-3 px-4 text-center">{cr.mid}</td>
                  <td className="py-3 px-4 text-center">{cr.final}</td>
                  <td className="py-3 px-4 text-center font-bold">{cr.total}</td>
                  <td className="py-3 px-4 text-center">
                    <Badge variant={cr.grade === 'A+' || cr.grade === 'A' ? 'emerald' : 'indigo'}>{cr.grade}</Badge>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold">{cr.attendance}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 6. MODULE 4: DEPARTMENT ANALYTICS
// ============================================================================

function DepartmentAnalyticsModule({ allStudents, departments, onSelectDeptAndNavigate }) {
  const deptStats = useMemo(() => {
    return departments
      .map((d) => {
        const cohort = allStudents.filter((s) => s.department === d.code);
        const avgCgpa = cohort.length ? cohort.reduce((a, s) => a + s.cgpa, 0) / cohort.length : 0;
        const passRate = cohort.length ? (cohort.filter((s) => s.failedCourses === 0).length / cohort.length) * 100 : 0;
        const failRate = 100 - passRate;
        const improvementRate = cohort.length
          ? (cohort.filter((s) => s.improvementDelta > 0).length / cohort.length) * 100
          : 0;
        return {
          ...d,
          studentCount: cohort.length,
          avgCgpa: Number(avgCgpa.toFixed(2)),
          passRate: Number(passRate.toFixed(1)),
          failRate: Number(failRate.toFixed(1)),
          improvementRate: Number(improvementRate.toFixed(1)),
        };
      })
      .sort((a, b) => b.avgCgpa - a.avgCgpa);
  }, [allStudents, departments]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Department Performance Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Comparative leaderboard across illustrative demo academic departments (not an official BUBT registry)
        </p>
      </div>

      {/* Department Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {deptStats.map((d, idx) => (
          <GlassCard key={d.code} hover className="p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span
                  className="px-3 py-1 rounded-xl text-xs font-extrabold text-white"
                  style={{ backgroundColor: d.color }}
                >
                  {d.code}
                </span>
                <Badge variant="indigo">Rank #{idx + 1}</Badge>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{d.name}</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {d.studentCount} Demo Students • Target: {d.targetCredits} Credits
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <span className="text-[10px] text-slate-400 block">Avg CGPA</span>
                <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">{d.avgCgpa}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <span className="text-[10px] text-slate-400 block">Pass Rate</span>
                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">{d.passRate}%</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <span className="text-[10px] text-slate-400 block">Growth</span>
                <span className="text-sm font-extrabold text-cyan-600 dark:text-cyan-400">+{d.improvementRate}%</span>
              </div>
            </div>

            <button
              onClick={() => onSelectDeptAndNavigate(d.code)}
              className="w-full py-2 rounded-xl bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-600 dark:text-indigo-300 text-xs font-semibold transition-colors"
            >
              Filter Dashboard by {d.code} →
            </button>
          </GlassCard>
        ))}
      </div>

      {/* Comparative Leaderboard Bar Chart */}
      <GlassCard className="p-6">
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
          Department Pass Rate vs Improvement Rate (%)
        </h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptStats} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} vertical={false} />
              <XAxis dataKey="code" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: '#0B1120',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#f8fafc',
                  fontSize: '12px',
                }}
              />
              <Legend />
              <Bar dataKey="passRate" name="Pass Rate (%)" fill="#10B981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="improvementRate" name="Improvement Rate (%)" fill="#6366F1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 7. MODULE 5: COURSE ANALYTICS
// ============================================================================

function CourseAnalyticsModule({ allStudents, notify }) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courseMetrics = useMemo(() => {
    return DEMO_COURSES.map((course) => {
      // Aggregate scores across students taking this course
      const matchingRecords = [];
      allStudents.forEach((s) => {
        const rec = s.courseRecords.find((r) => r.code === course.code);
        if (rec) matchingRecords.push(rec);
      });

      const count = matchingRecords.length || 1;
      const avgTotal = matchingRecords.reduce((a, r) => a + r.total, 0) / count;
      const avgCt = matchingRecords.reduce((a, r) => a + r.ct, 0) / count;
      const avgMid = matchingRecords.reduce((a, r) => a + r.mid, 0) / count;
      const avgFinal = matchingRecords.reduce((a, r) => a + r.final, 0) / count;
      const highest = matchingRecords.length ? Math.max(...matchingRecords.map((r) => r.total)) : 92;
      const lowest = matchingRecords.length ? Math.min(...matchingRecords.map((r) => r.total)) : 54;
      const passed = matchingRecords.filter((r) => r.total >= 50).length;
      const passRate = matchingRecords.length ? (passed / matchingRecords.length) * 100 : 90;
      const avgGpa = Number(Math.min(4.0, Math.max(2.2, (avgTotal / 100) * 4.35)).toFixed(2));

      return {
        ...course,
        enrolled: matchingRecords.length,
        avgTotal: Number(avgTotal.toFixed(1)),
        avgCt: Number(avgCt.toFixed(1)),
        avgMid: Number(avgMid.toFixed(1)),
        avgFinal: Number(avgFinal.toFixed(1)),
        highest,
        lowest,
        passRate: Number(passRate.toFixed(1)),
        failRate: Number((100 - passRate).toFixed(1)),
        avgGpa,
      };
    }).filter((c) => {
      const mDept = deptFilter === 'ALL' || c.dept === deptFilter;
      const mSearch =
        c.code.toLowerCase().includes(search.toLowerCase()) || c.title.toLowerCase().includes(search.toLowerCase());
      return mDept && mSearch;
    });
  }, [allStudents, search, deptFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Course Performance Analytics</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Course-wise GPA, CT/Mid/Final component averages, difficulty index & retake statistics
          </p>
        </div>
        <button
          onClick={() => {
            exportToCSV(
              'BUBT_Course_Analytics_Demo.csv',
              ['Code', 'Title', 'Dept', 'Avg GPA', 'Pass Rate %', 'Highest', 'Lowest', 'Difficulty'],
              courseMetrics.map((c) => [c.code, c.title, c.dept, c.avgGpa, c.passRate, c.highest, c.lowest, c.difficulty])
            );
            notify('Exported Course Analytics CSV!');
          }}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-2 self-start"
        >
          <Download className="w-4 h-4" />
          Export Course Report
        </button>
      </div>

      {/* Filters */}
      <GlassCard className="p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search course code or title..."
            className="w-full pl-10 pr-4 py-2 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
        >
          <option value="ALL">All Departments</option>
          {DEMO_DEPARTMENTS.map((d) => (
            <option key={d.code} value={d.code}>
              {d.code}
            </option>
          ))}
        </select>
      </GlassCard>

      {/* Assessment Component Comparison Chart */}
      <GlassCard className="p-6">
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
          CT, Midterm & Final Exam Mean Marks Across Courses
        </h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={courseMetrics.slice(0, 8)} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} vertical={false} />
              <XAxis dataKey="code" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: '#0B1120',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#f8fafc',
                  fontSize: '12px',
                }}
              />
              <Legend />
              <Bar dataKey="avgCt" name="CT Avg (20)" stackId="a" fill="#06B6D4" />
              <Bar dataKey="avgMid" name="Midterm Avg (30)" stackId="a" fill="#8B5CF6" />
              <Bar dataKey="avgFinal" name="Final Avg (50)" stackId="a" fill="#6366F1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Course Analytics Table */}
      <GlassCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[11px]">
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4">Dept</th>
                <th className="py-3 px-4 text-center">Avg GPA</th>
                <th className="py-3 px-4 text-center">Pass Rate</th>
                <th className="py-3 px-4 text-center">High / Low</th>
                <th className="py-3 px-4 text-center">Difficulty</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {courseMetrics.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-2">{c.code}</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{c.title}</span>
                  </td>
                  <td className="py-3 px-4">{c.dept}</td>
                  <td className="py-3 px-4 text-center font-bold">{c.avgGpa.toFixed(2)}</td>
                  <td className="py-3 px-4 text-center text-emerald-600 dark:text-emerald-400 font-bold">
                    {c.passRate}%
                  </td>
                  <td className="py-3 px-4 text-center font-mono">
                    {c.highest} / {c.lowest}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Badge variant={c.difficulty === 'High' ? 'rose' : c.difficulty === 'Challenging' ? 'amber' : 'cyan'}>
                      {c.difficulty}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedCourse(c)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-300 font-semibold"
                    >
                      Breakdown
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <Modal
        isOpen={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        title={selectedCourse ? `${selectedCourse.code} — ${selectedCourse.title}` : ''}
        subtitle={selectedCourse ? `${selectedCourse.dept} Department • ${selectedCourse.semester} Semester` : ''}
      >
        {selectedCourse && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
              <span className="text-slate-400 block">Mean Total</span>
              <span className="text-lg font-extrabold text-indigo-600">{selectedCourse.avgTotal}%</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
              <span className="text-slate-400 block">Pass Rate</span>
              <span className="text-lg font-extrabold text-emerald-600">{selectedCourse.passRate}%</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
              <span className="text-slate-400 block">Highest Marks</span>
              <span className="text-lg font-extrabold text-cyan-600">{selectedCourse.highest}/100</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
              <span className="text-slate-400 block">Lowest Marks</span>
              <span className="text-lg font-extrabold text-amber-600">{selectedCourse.lowest}/100</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ============================================================================
// 8. MODULE 6: SEMESTER & INTAKE ANALYTICS
// ============================================================================

function SemesterIntakeAnalyticsModule({ filteredStudents, notify }) {
  const [selectedIntake, setSelectedIntake] = useState('ALL');

  const intakeGroups = useMemo(() => {
    const map = {};
    filteredStudents.forEach((s) => {
      const key = `${s.department}-${s.intake}`;
      if (!map[key]) {
        map[key] = {
          key,
          label: `${s.department} Intake ${s.intake}`,
          dept: s.department,
          intake: s.intake,
          students: [],
        };
      }
      map[key].students.push(s);
    });
    return Object.values(map)
      .map((g) => ({
        ...g,
        count: g.students.length,
        avgCgpa: Number((g.students.reduce((a, s) => a + s.cgpa, 0) / g.students.length).toFixed(2)),
        avgAtt: Number((g.students.reduce((a, s) => a + s.attendance, 0) / g.students.length).toFixed(1)),
      }))
      .sort((a, b) => b.avgCgpa - a.avgCgpa);
  }, [filteredStudents]);

  const sectionLeaderboard = useMemo(() => {
    const map = {};
    filteredStudents
      .filter((s) => selectedIntake === 'ALL' || `${s.department}-${s.intake}` === selectedIntake)
      .forEach((s) => {
        const key = `${s.department} Int-${s.intake} Sec-${s.section}`;
        if (!map[key]) map[key] = { section: key, count: 0, sumCgpa: 0, sumAtt: 0 };
        map[key].count++;
        map[key].sumCgpa += s.cgpa;
        map[key].sumAtt += s.attendance;
      });
    return Object.values(map)
      .map((sec) => ({
        section: sec.section,
        count: sec.count,
        avgCgpa: Number((sec.sumCgpa / sec.count).toFixed(2)),
        avgAtt: Number((sec.sumAtt / sec.count).toFixed(1)),
      }))
      .sort((a, b) => b.avgCgpa - a.avgCgpa)
      .slice(0, 10);
  }, [filteredStudents, selectedIntake]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Semester & Intake Batch Analytics</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Batch-to-batch CGPA benchmarking, section leaderboards & cohort progression
          </p>
        </div>
        <button
          onClick={() => {
            exportToCSV(
              'BUBT_Intake_Comparison_Demo.csv',
              ['Batch', 'Department', 'Intake', 'Students', 'Avg CGPA', 'Avg Attendance %'],
              intakeGroups.map((i) => [i.label, i.dept, i.intake, i.count, i.avgCgpa, i.avgAtt])
            );
            notify('Exported Intake Comparison CSV!');
          }}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-2 self-start"
        >
          <Download className="w-4 h-4" />
          Export Batch Report
        </button>
      </div>

      {/* Intake Comparison Bar Chart */}
      <GlassCard className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Top Intake Cohorts by Average CGPA</h2>
          <select
            value={selectedIntake}
            onChange={(e) => setSelectedIntake(e.target.value)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
          >
            <option value="ALL">All Intakes</option>
            {intakeGroups.map((g) => (
              <option key={g.key} value={g.key}>
                {g.label}
              </option>
            ))}
          </select>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={intakeGroups.slice(0, 10)} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[2.5, 4.0]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: '#0B1120',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#f8fafc',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="avgCgpa" name="Batch Avg CGPA" fill="#8B5CF6" radius={[6, 6, 0, 0]} maxBarSize={42} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Section Leaderboard */}
      <GlassCard className="p-6">
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">Section-wise Academic Leaderboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sectionLeaderboard.map((sec, idx) => (
            <div
              key={sec.section}
              className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-indigo-600/15 text-indigo-600 dark:text-indigo-300 font-bold text-xs flex items-center justify-center">
                  #{idx + 1}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{sec.section}</p>
                  <p className="text-[11px] text-slate-400">
                    {sec.count} Demo Students • Attendance: {sec.avgAtt}%
                  </p>
                </div>
              </div>
              <Badge variant="emerald">CGPA {sec.avgCgpa.toFixed(2)}</Badge>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 9. MODULE 7: STUDENT RANKING & LEADERBOARD
// ============================================================================

function StudentRankingModule({ filteredStudents, activeRole, onOpenStudent, notify }) {
  const [sortMetric, setSortMetric] = useState('cgpa');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // Privacy guard: Student role only sees their own standing, not full cohort ranking
  const isRestricted = activeRole === 'Student';

  const rankedList = useMemo(() => {
    const base = isRestricted ? [filteredStudents[0]].filter(Boolean) : [...filteredStudents];
    return base.sort((a, b) => {
      if (sortMetric === 'improvement') return b.improvementDelta - a.improvementDelta;
      if (sortMetric === 'attendance') return b.attendance - a.attendance;
      return b.cgpa - a.cgpa;
    });
  }, [filteredStudents, sortMetric, isRestricted]);

  const totalPages = Math.max(1, Math.ceil(rankedList.length / pageSize));
  const paginated = rankedList.slice((page - 1) * pageSize, page * pageSize);
  const top3 = rankedList.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Student Ranking & Dean's List</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Fictional academic excellence leaderboard, Dean's List honors & most improved scholars
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortMetric}
            onChange={(e) => {
              setSortMetric(e.target.value);
              setPage(1);
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
          >
            <option value="cgpa">Rank by Highest CGPA</option>
            <option value="improvement">Rank by Most Improved</option>
            <option value="attendance">Rank by Attendance %</option>
          </select>

          {!isRestricted && (
            <button
              onClick={() => {
                exportToCSV(
                  'BUBT_Deans_List_Ranking_Demo.csv',
                  ['Rank', 'Student ID', 'Name', 'Dept', 'Intake', 'CGPA', 'Improvement', 'Attendance %'],
                  rankedList.map((s, idx) => [
                    idx + 1,
                    s.studentId,
                    s.name,
                    s.department,
                    s.intake,
                    s.cgpa.toFixed(2),
                    s.improvementDelta,
                    s.attendance,
                  ])
                );
                notify('Exported Ranking Leaderboard CSV!');
              }}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          )}
        </div>
      </div>

      {isRestricted && (
        <div className="p-3.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 flex items-center gap-3 text-xs text-amber-800 dark:text-amber-200">
          <Lock className="w-4 h-4 text-amber-500 shrink-0" />
          <span>
            <strong>Privacy Protection Enabled:</strong> Full cohort leaderboards are hidden in Student role to protect peer privacy. Switch to Faculty, Advisor, or Admin role to view full rankings.
          </span>
        </div>
      )}

      {/* Top 3 Podium Cards */}
      {!isRestricted && top3.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {top3.map((stu, idx) => {
            const medals = [
              { title: '1st Place • Chancellor Scholar', ring: 'from-amber-400 to-yellow-600', badge: 'amber' },
              { title: '2nd Place • Dean’s Honors', ring: 'from-slate-300 to-slate-500', badge: 'indigo' },
              { title: '3rd Place • Merit Scholar', ring: 'from-orange-400 to-amber-700', badge: 'cyan' },
            ][idx];
            return (
              <GlassCard
                key={stu.id}
                hover
                onClick={() => onOpenStudent(stu)}
                className="cursor-pointer p-5 relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${medals.ring} text-white font-extrabold flex items-center justify-center shadow-md`}
                  >
                    <Trophy className="w-5 h-5" />
                  </div>
                  <Badge variant={medals.badge}>{medals.title}</Badge>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{stu.name}</h3>
                <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400">{stu.studentId}</p>
                <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    {stu.department} • Intake {stu.intake}
                  </span>
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                    {stu.cgpa.toFixed(2)}
                  </span>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {/* Ranking Table */}
      <GlassCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[11px]">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Dept / Intake</th>
                <th className="py-3 px-4 text-center">CGPA</th>
                <th className="py-3 px-4 text-center">Delta</th>
                <th className="py-3 px-4 text-center">Attendance</th>
                <th className="py-3 px-4 text-right">Standing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {paginated.map((s, idx) => {
                const rank = (page - 1) * pageSize + idx + 1;
                return (
                  <tr
                    key={s.id}
                    onClick={() => onOpenStudent(s)}
                    className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <td className="py-3 px-4 font-extrabold text-slate-700 dark:text-slate-200">#{rank}</td>
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-900 dark:text-white">{s.name}</p>
                      <p className="font-mono text-[11px] text-slate-400">{s.studentId}</p>
                    </td>
                    <td className="py-3 px-4">
                      {s.department} • Intake {s.intake} (Sec {s.section})
                    </td>
                    <td className="py-3 px-4 text-center font-extrabold text-indigo-600 dark:text-indigo-400">
                      {s.cgpa.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-center font-semibold text-emerald-600 dark:text-emerald-400">
                      {s.improvementDelta >= 0 ? `+${s.improvementDelta.toFixed(2)}` : s.improvementDelta.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-center">{s.attendance}%</td>
                    <td className="py-3 px-4 text-right">
                      <Badge variant={s.cgpa >= 3.75 ? 'emerald' : 'indigo'}>
                        {s.cgpa >= 3.75 ? "Dean's List" : 'Honors Track'}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              Page {page} of {totalPages} ({rankedList.length} records)
            </span>
            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
              >
                Prev
              </button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 10. MODULE 8: ATTENDANCE INTELLIGENCE (SCATTER CORRELATION & SHORTAGES)
// ============================================================================

function AttendanceIntelligenceModule({ filteredStudents, riskThresholds, notify }) {
  const scatterData = useMemo(() => {
    return filteredStudents.map((s) => ({
      name: s.name,
      dept: s.department,
      attendance: s.attendance,
      cgpa: s.cgpa,
      credits: s.completedCredits,
    }));
  }, [filteredStudents]);

  const shortageStudents = useMemo(() => {
    return filteredStudents
      .filter((s) => s.attendance < riskThresholds.minAttendance)
      .sort((a, b) => a.attendance - b.attendance);
  }, [filteredStudents, riskThresholds.minAttendance]);

  const monthlyTrend = [
    { month: 'Aug 2026', rate: 89.2 },
    { month: 'Sep 2026', rate: 87.5 },
    { month: 'Oct 2026', rate: 85.8 },
    { month: 'Nov 2026', rate: 86.9 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Attendance Intelligence</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Attendance vs CGPA correlation scatter plot, monthly attendance velocity & shortage detection
          </p>
        </div>
        <button
          onClick={() => {
            exportToCSV(
              'BUBT_Attendance_Intelligence_Demo.csv',
              ['Student ID', 'Name', 'Department', 'Attendance %', 'CGPA'],
              filteredStudents.map((s) => [s.studentId, s.name, s.department, s.attendance, s.cgpa])
            );
            notify('Exported Attendance Intelligence CSV!');
          }}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold flex items-center gap-2 self-start"
        >
          <Download className="w-4 h-4" />
          Export Attendance Data
        </button>
      </div>

      {/* Scatter Plot: Attendance vs CGPA Correlation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Attendance Rate (%) vs Cumulative CGPA Correlation
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Each point represents a simulated student cohort record (r = +0.74 positive correlation)
              </p>
            </div>
            <Badge variant="cyan">Scatter Analytics</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} />
                <XAxis
                  type="number"
                  dataKey="attendance"
                  name="Attendance"
                  unit="%"
                  domain={[55, 100]}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                />
                <YAxis
                  type="number"
                  dataKey="cgpa"
                  name="CGPA"
                  domain={[2.0, 4.0]}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                />
                <ZAxis range={[45, 45]} />
                <RechartsTooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const d = payload[0].payload;
                    return (
                      <div className="p-3 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs shadow-xl">
                        <p className="font-bold text-indigo-300">
                          {d.name} ({d.dept})
                        </p>
                        <p>Attendance: {d.attendance}%</p>
                        <p>CGPA: {d.cgpa.toFixed(2)}</p>
                      </div>
                    );
                  }}
                />
                <Scatter name="Students" data={scatterData} fill="#06B6D4" fillOpacity={0.75} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Monthly Attendance Trend */}
        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">Monthly Attendance Trend</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Fall 2026 Semester Progression</p>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrend} margin={{ top: 5, right: 8, left: -22, bottom: 0 }}>
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[75, 95]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Area type="monotone" dataKey="rate" stroke="#10B981" fill="#10B981" fillOpacity={0.25} strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs">
            <p className="font-bold text-amber-700 dark:text-amber-300">
              {shortageStudents.length} Students Below {riskThresholds.minAttendance}% Policy
            </p>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5">
              Eligible for early advisor counseling outreach.
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Low Attendance Detection List */}
      <GlassCard className="p-6">
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
          Low Attendance Detection (&lt; {riskThresholds.minAttendance}% Threshold)
        </h2>
        {shortageStudents.length === 0 ? (
          <p className="text-xs text-slate-500">All students in the selected filter meet the attendance threshold.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {shortageStudents.slice(0, 9).map((s) => (
              <div
                key={s.id}
                className="p-3.5 rounded-xl border border-amber-500/30 bg-amber-500/5 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{s.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {s.department} • Intake {s.intake} • CGPA {s.cgpa.toFixed(2)}
                  </p>
                </div>
                <Badge variant="rose">{s.attendance}%</Badge>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 11. MODULE 9: ACADEMIC RISK DETECTION (ADVISORY EARLY WARNING SYSTEM)
// ============================================================================

function AcademicRiskModule({ filteredStudents, riskThresholds, onUpdateThresholds, onOpenStudent, notify }) {
  const evaluated = useMemo(() => {
    return filteredStudents.map((s) => ({
      ...s,
      risk: computeRiskProfile(s, riskThresholds),
    }));
  }, [filteredStudents, riskThresholds]);

  const highRisk = evaluated.filter((s) => s.risk.level === 'High Risk');
  const modRisk = evaluated.filter((s) => s.risk.level === 'Moderate Risk');
  const lowRisk = evaluated.filter((s) => s.risk.level === 'Low Risk');

  const flaggedStudents = [...highRisk, ...modRisk].sort((a, b) => b.risk.score - a.risk.score);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Early Academic Risk Detection</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Configurable advisory early-warning indicators for proactive student mentorship
          </p>
        </div>
        <button
          onClick={() => {
            exportToCSV(
              'BUBT_Advisory_Risk_Report_Demo.csv',
              ['Student ID', 'Name', 'Department', 'CGPA', 'Attendance %', 'Risk Level', 'Advisory Factors'],
              flaggedStudents.map((s) => [
                s.studentId,
                s.name,
                s.department,
                s.cgpa,
                s.attendance,
                s.risk.level,
                s.risk.factors.join('; '),
              ])
            );
            notify('Exported Advisory Risk Report CSV!');
          }}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold flex items-center gap-2 self-start"
        >
          <Download className="w-4 h-4" />
          Export Advisory List
        </button>
      </div>

      {/* Mandatory Ethical / Advisory Governance Notice */}
      <div className="p-4 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 flex items-start gap-3 text-xs text-indigo-900 dark:text-indigo-200">
        <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
        <div>
          <strong>Advisory Governance Policy:</strong> Risk scores are supportive early-warning indicators only. They never automatically penalize, rank down, or stigmatize students. Authorized BUBT academic advisors review flagged cases to offer tutoring and counseling.
        </div>
      </div>

      {/* Risk Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard className="p-5 border-l-4 border-l-rose-500">
          <p className="text-xs font-bold uppercase text-rose-500">High Priority Advisory</p>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{highRisk.length}</p>
          <p className="text-xs text-slate-500 mt-1">Recommended immediate 1-on-1 advisor session</p>
        </GlassCard>
        <GlassCard className="p-5 border-l-4 border-l-amber-500">
          <p className="text-xs font-bold uppercase text-amber-500">Moderate Watchlist</p>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{modRisk.length}</p>
          <p className="text-xs text-slate-500 mt-1">Borderline attendance or GPA dip</p>
        </GlassCard>
        <GlassCard className="p-5 border-l-4 border-l-emerald-500">
          <p className="text-xs font-bold uppercase text-emerald-500">Low Risk / On-Track</p>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{lowRisk.length}</p>
          <p className="text-xs text-slate-500 mt-1">Meeting all academic & attendance benchmarks</p>
        </GlassCard>
      </div>

      {/* Configurable Advisory Threshold Controls */}
      <GlassCard className="p-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
          Configurable Advisory Detection Thresholds
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Minimum CGPA Trigger</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">
                {riskThresholds.minCgpa.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="2.20"
              max="3.20"
              step="0.05"
              value={riskThresholds.minCgpa}
              onChange={(e) => onUpdateThresholds({ ...riskThresholds, minCgpa: Number(e.target.value) })}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Minimum Attendance Trigger</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{riskThresholds.minAttendance}%</span>
            </div>
            <input
              type="range"
              min="60"
              max="85"
              step="5"
              value={riskThresholds.minAttendance}
              onChange={(e) => onUpdateThresholds({ ...riskThresholds, minAttendance: Number(e.target.value) })}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Retake Count Trigger</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{riskThresholds.maxRetakes} Course(s)</span>
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="1"
              value={riskThresholds.maxRetakes}
              onChange={(e) => onUpdateThresholds({ ...riskThresholds, maxRetakes: Number(e.target.value) })}
              className="w-full accent-indigo-600"
            />
          </div>
        </div>
      </GlassCard>

      {/* Flagged Advisory Cases Table */}
      <GlassCard className="overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Advisor Review Queue ({flaggedStudents.length} Cases)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[11px]">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Dept</th>
                <th className="py-3 px-4 text-center">CGPA</th>
                <th className="py-3 px-4 text-center">Attendance</th>
                <th className="py-3 px-4">Advisory Indicators</th>
                <th className="py-3 px-4 text-center">Level</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {flaggedStudents.slice(0, 15).map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900 dark:text-white">{s.name}</p>
                    <p className="font-mono text-[11px] text-slate-400">{s.studentId}</p>
                  </td>
                  <td className="py-3 px-4">{s.department}</td>
                  <td className="py-3 px-4 text-center font-bold">{s.cgpa.toFixed(2)}</td>
                  <td className="py-3 px-4 text-center">{s.attendance}%</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                    {s.risk.factors.join(' • ')}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Badge variant={s.risk.level === 'High Risk' ? 'rose' : 'amber'}>{s.risk.level}</Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onOpenStudent(s)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-300 font-semibold"
                    >
                      Advisor Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 12. MODULE 10: SIMULATED AI PERFORMANCE INTELLIGENCE
// ============================================================================

function AIPerformanceModule({ filteredStudents }) {
  const [promptInput, setPromptInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am the Simulated Rule-Based Academic Advisor Assistant. Ask me about cohort CGPA trends, attendance correlations, or high-difficulty courses in the current demo dataset.',
    },
  ]);

  // Transparent rule-based metrics computed directly from dataset
  const aiInsights = useMemo(() => {
    const total = Math.max(1, filteredStudents.length);
    const highAttCohort = filteredStudents.filter((s) => s.attendance >= 85);
    const lowAttCohort = filteredStudents.filter((s) => s.attendance < 75);

    const highAttCgpa = highAttCohort.length
      ? (highAttCohort.reduce((a, s) => a + s.cgpa, 0) / highAttCohort.length).toFixed(2)
      : '3.65';
    const lowAttCgpa = lowAttCohort.length
      ? (lowAttCohort.reduce((a, s) => a + s.cgpa, 0) / lowAttCohort.length).toFixed(2)
      : '2.78';

    const projectedNextAvg = (
      filteredStudents.reduce((a, s) => a + Math.min(4.0, s.cgpa + s.improvementDelta * 0.6), 0) / total
    ).toFixed(2);

    return {
      highAttCgpa,
      lowAttCgpa,
      projectedNextAvg,
      confidence: '87% (Rule-Based Heuristic)',
    };
  }, [filteredStudents]);

  const projectionData = [
    { term: 'Sem 3 (Actual)', cgpa: 3.31, projected: 3.31 },
    { term: 'Sem 4 (Actual)', cgpa: 3.38, projected: 3.38 },
    { term: 'Sem 5 (Sim Forecast)', cgpa: null, projected: Number(aiInsights.projectedNextAvg) },
    { term: 'Sem 6 (Sim Forecast)', cgpa: null, projected: Number(Math.min(3.95, Number(aiInsights.projectedNextAvg) + 0.05).toFixed(2)) },
  ];

  const handleAskAssistant = (e) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    const q = promptInput.trim();
    const lower = q.toLowerCase();

    let reply = `[Simulated Heuristic Insight] Based on ${filteredStudents.length} active demo records, students maintaining >=85% attendance achieve an average CGPA of ${aiInsights.highAttCgpa}, compared to ${aiInsights.lowAttCgpa} for students below 75%.`;
    if (lower.includes('course') || lower.includes('difficult') || lower.includes('hard')) {
      reply = `[Simulated Heuristic Insight] Courses tagged as High/Challenging difficulty (such as CSE 201 Data Structures, MAT 101 Calculus, and EEE 205) show the widest midterm-to-final score variance. Weekly peer lab clinics are recommended.`;
    } else if (lower.includes('predict') || lower.includes('next') || lower.includes('cgpa')) {
      reply = `[Simulated Heuristic Insight] Linear extrapolation of recent semester deltas projects next semester's cohort CGPA at ${aiInsights.projectedNextAvg} (Confidence: ${aiInsights.confidence}).`;
    }

    setChatHistory((prev) => [...prev, { sender: 'user', text: q }, { sender: 'ai', text: reply }]);
    setPromptInput('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-indigo-500" />
            AI Performance Intelligence (Simulated)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Transparent rule-based heuristic analytics, predictive trajectories & study recommendations
          </p>
        </div>
        <Badge variant="amber">Simulated Rule-Based Demo Engine • No External LLM Connected</Badge>
      </div>

      {/* 3 Simulated AI Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <GlassCard className="p-5 space-y-2 border-t-4 border-t-indigo-500">
          <div className="flex items-center justify-between">
            <Badge variant="indigo">Attendance-GPA Rule</Badge>
            <span className="text-[11px] font-mono text-slate-400">Conf: 91%</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Attendance Impact Finding</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Students attending ≥85% of lectures average <strong>{aiInsights.highAttCgpa} CGPA</strong> vs{' '}
            <strong>{aiInsights.lowAttCgpa} CGPA</strong> for cohorts under 75% attendance.
          </p>
        </GlassCard>

        <GlassCard className="p-5 space-y-2 border-t-4 border-t-cyan-500">
          <div className="flex items-center justify-between">
            <Badge variant="cyan">Trajectory Forecast</Badge>
            <span className="text-[11px] font-mono text-slate-400">Conf: 84%</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Next-Semester CGPA Projection</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Weighted semester delta analysis projects next term's cohort average at{' '}
            <strong>{aiInsights.projectedNextAvg} / 4.00</strong> assuming current attendance stability.
          </p>
        </GlassCard>

        <GlassCard className="p-5 space-y-2 border-t-4 border-t-emerald-500">
          <div className="flex items-center justify-between">
            <Badge variant="emerald">Intervention Action</Badge>
            <span className="text-[11px] font-mono text-slate-400">Conf: 89%</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Targeted Lab Mentorship</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Pairing students scoring &lt;60% in Midterm exams with senior lab teaching assistants lifts final exam pass probability by an estimated +18%.
          </p>
        </GlassCard>
      </div>

      {/* Prediction Chart + Simulated Advisor Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            Simulated CGPA Trajectory Projection
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Historical mean CGPA vs linear heuristic projection
          </p>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={projectionData} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.16} />
                <XAxis dataKey="term" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[2.8, 4.0]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1120',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="cgpa" name="Actual Demo CGPA" stroke="#6366F1" strokeWidth={3} />
                <Line
                  type="monotone"
                  dataKey="projected"
                  name="Simulated Forecast"
                  stroke="#06B6D4"
                  strokeDasharray="6 6"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Simulated Advisor Assistant</h3>
              <Badge variant="violet">Rule-Based Demo</Badge>
            </div>
            <div className="h-48 overflow-y-auto space-y-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 text-xs">
              {chatHistory.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl max-w-[88%] ${
                    m.sender === 'user'
                      ? 'ml-auto bg-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleAskAssistant} className="mt-3 flex gap-2">
            <input
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Ask about attendance correlation, difficult courses, or CGPA forecast..."
              className="flex-1 px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              Ask
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}

// ============================================================================
// 13. MODULE 11: REPORTS & INSIGHTS GENERATOR
// ============================================================================

function ReportsModule({ filteredStudents, departments, activeRole, notify }) {
  const [reportCategory, setReportCategory] = useState('Department Performance Report');
  const [deptScope, setDeptScope] = useState('ALL');

  const roleConfig = ROLES_CONFIG.find((r) => r.id === activeRole) || ROLES_CONFIG[0];

  const categories = [
    'University Annual Performance Report',
    'Department Performance Report',
    'Intake & Batch Comparison Report',
    'Course Assessment & Pass Rate Report',
    'Academic Risk Advisory Report',
    'Student Ranking & Dean’s List Report',
  ];

  const scopedRows = useMemo(() => {
    return filteredStudents.filter((s) => deptScope === 'ALL' || s.department === deptScope);
  }, [filteredStudents, deptScope]);

  const handleDownloadReportCSV = () => {
    if (!roleConfig.canExport) {
      notify('Current demo role does not have export permission. Switch to Admin or Dept Head.');
      return;
    }
    exportToCSV(
      `BUBT_${reportCategory.replace(/\s+/g, '_')}_Demo.csv`,
      ['Student ID', 'Name', 'Department', 'Intake', 'Section', 'Semester', 'CGPA', 'Attendance %'],
      scopedRows.map((s) => [s.studentId, s.name, s.department, s.intake, s.section, s.semester, s.cgpa, s.attendance])
    );
    notify(`Generated & downloaded "${reportCategory}" CSV!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Reports & Institutional Insights</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Generate, preview, print & export structured CSV academic intelligence reports
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>
          <button
            onClick={handleDownloadReportCSV}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Report Configuration Controls */}
      <GlassCard className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1.5">Report Category</label>
          <select
            value={reportCategory}
            onChange={(e) => setReportCategory(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1.5">Department Scope</label>
          <select
            value={deptScope}
            onChange={(e) => setDeptScope(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
          >
            <option value="ALL">All Configured Departments</option>
            {departments.map((d) => (
              <option key={d.code} value={d.code}>
                {d.code} — {d.name}
              </option>
            ))}
          </select>
        </div>
      </GlassCard>

      {/* Live Report Preview Sheet */}
      <GlassCard className="p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <Badge variant="amber">SIMULATED DEMO REPORT PREVIEW</Badge>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">{reportCategory}</h2>
            <p className="text-xs text-slate-500">
              Generated on 30 Nov 2026 • Role: {activeRole} • Records Included: {scopedRows.length}
            </p>
          </div>
          <div className="text-right text-xs">
            <p className="font-bold text-slate-900 dark:text-white">
              Mean Cohort CGPA:{' '}
              {(scopedRows.reduce((a, s) => a + s.cgpa, 0) / Math.max(1, scopedRows.length)).toFixed(2)}
            </p>
            <p className="text-slate-500">
              Mean Attendance:{' '}
              {(scopedRows.reduce((a, s) => a + s.attendance, 0) / Math.max(1, scopedRows.length)).toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[11px]">
                <th className="py-2.5 px-3">Student ID</th>
                <th className="py-2.5 px-3">Name</th>
                <th className="py-2.5 px-3">Dept</th>
                <th className="py-2.5 px-3">Intake / Sec</th>
                <th className="py-2.5 px-3 text-center">CGPA</th>
                <th className="py-2.5 px-3 text-right">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {scopedRows.slice(0, 10).map((s) => (
                <tr key={s.id}>
                  <td className="py-2.5 px-3 font-mono text-indigo-600 dark:text-indigo-400">{s.studentId}</td>
                  <td className="py-2.5 px-3 font-semibold">{s.name}</td>
                  <td className="py-2.5 px-3">{s.department}</td>
                  <td className="py-2.5 px-3">
                    Intake {s.intake} • Sec {s.section}
                  </td>
                  <td className="py-2.5 px-3 text-center font-bold">{s.cgpa.toFixed(2)}</td>
                  <td className="py-2.5 px-3 text-right">{s.attendance}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 14. MODULE 12: PRIVACY & ROLE-BASED ACCESS CONTROL (DEMO)
// ============================================================================

function PrivacyAccessModule({ activeRole, onChangeRole, accessLogs }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Privacy & Role-Based Access Control</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Interactive frontend role switcher, data visibility policies & simulated audit trail
        </p>
      </div>

      {/* Important Security Disclaimer */}
      <div className="p-4 rounded-2xl border border-amber-500/35 bg-amber-500/10 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
        <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <strong>Frontend Demo Security Notice:</strong> This role switcher demonstrates UI-level permission scoping and privacy controls (such as restricting Student mode to personal records only). Frontend-only demo mode does not replace server-side authentication or production encryption.
        </div>
      </div>

      {/* 6 Role Switcher Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ROLES_CONFIG.map((role) => {
          const isCurrent = activeRole === role.id;
          return (
            <GlassCard
              key={role.id}
              hover
              onClick={() => onChangeRole(role.id)}
              className={`cursor-pointer p-5 transition-all ${
                isCurrent ? 'ring-2 ring-indigo-500 border-indigo-500' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Badge variant={isCurrent ? 'emerald' : 'indigo'}>{role.badge}</Badge>
                {isCurrent && <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">Active Role ✓</span>}
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{role.label}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{role.desc}</p>
              <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">CSV Export:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {role.canExport ? 'Permitted' : 'Restricted'}
                </span>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Simulated Access Audit Log */}
      <GlassCard className="p-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Session Access & Governance Log</h3>
        <div className="space-y-2.5 text-xs">
          {accessLogs.map((log, i) => (
            <div
              key={i}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between"
            >
              <div>
                <span className="font-bold text-indigo-600 dark:text-indigo-400 mr-2">[{log.role}]</span>
                <span className="text-slate-800 dark:text-slate-200">{log.action}</span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">{log.time}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// 15. MAIN APPLICATION SHELL (12 MODULES, GLOBAL SEARCH, ROLE & FILTER BAR)
// ============================================================================

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PREFS);
      return saved ? JSON.parse(saved).darkMode : true;
    } catch {
      return true;
    }
  });

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global Analytical Filters
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [selectedSemester, setSelectedSemester] = useState('ALL');
  const [selectedSession, setSelectedSession] = useState('ALL');
  const [globalSearch, setGlobalSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  // Role & Risk Threshold States
  const [activeRole, setActiveRole] = useState('Admin');
  const [selectedStudentId, setSelectedStudentId] = useState('stu-1');
  const [riskThresholds, setRiskThresholds] = useState({
    minCgpa: 2.75,
    minAttendance: 75,
    maxRetakes: 1,
  });

  // Modals, Notifications & Toasts
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [accessLogs, setAccessLogs] = useState([
    { role: 'Admin', action: 'Initialized BUBT Performance Intelligence Demo Session', time: 'Just now' },
  ]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify({ darkMode }));
    } catch {}
  }, [darkMode]);

  const notify = (msg) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, msg }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200);
  };

  const handleRoleChange = (newRole) => {
    setActiveRole(newRole);
    const roleObj = ROLES_CONFIG.find((r) => r.id === newRole);
    if (roleObj && roleObj.scopeDept !== 'ALL' && roleObj.scopeDept !== 'SELF') {
      setSelectedDept(roleObj.scopeDept);
    } else if (roleObj?.scopeDept === 'ALL') {
      setSelectedDept('ALL');
    }
    setAccessLogs((prev) => [
      {
        role: newRole,
        action: `Switched demo role context to ${roleObj?.label || newRole}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev.slice(0, 9),
    ]);
    notify(`Switched demo role to ${roleObj?.label || newRole}`);
  };

  // Filtered Cohort across all modules
  const filteredStudents = useMemo(() => {
    return ALL_FICTIONAL_STUDENTS.filter((s) => {
      if (activeRole === 'Student' && s.id !== 'stu-1') return false;
      const mDept = selectedDept === 'ALL' || s.department === selectedDept;
      const mSem = selectedSemester === 'ALL' || s.semester === selectedSemester;
      const mSess = selectedSession === 'ALL' || s.session === selectedSession;
      return mDept && mSem && mSess;
    });
  }, [activeRole, selectedDept, selectedSemester, selectedSession]);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'university', label: 'University Analytics', icon: Building2 },
    { id: 'students', label: 'Student Analytics', icon: Users },
    { id: 'departments', label: 'Department Analytics', icon: Layers },
    { id: 'courses', label: 'Course Analytics', icon: BookOpen },
    { id: 'intakes', label: 'Semester & Intake', icon: GraduationCap },
    { id: 'ranking', label: 'Student Ranking', icon: Trophy },
    { id: 'attendance', label: 'Attendance Intelligence', icon: CalendarCheck },
    { id: 'risk', label: 'Academic Risk Detection', icon: AlertTriangle },
    { id: 'ai-intelligence', label: 'AI Performance Intel', icon: BrainCircuit },
    { id: 'reports', label: 'Reports & Insights', icon: FileSpreadsheet },
    { id: 'privacy', label: 'Privacy & Access', icon: ShieldCheck },
  ];

  const globalSearchMatches = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    navItems.forEach((n) => {
      if (n.label.toLowerCase().includes(q)) {
        results.push({ type: 'Module', title: n.label, sub: 'Open analytics module', action: () => setActiveTab(n.id) });
      }
    });

    ALL_FICTIONAL_STUDENTS.forEach((s) => {
      if (s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q)) {
        results.push({
          type: 'Student',
          title: `${s.name} (${s.studentId})`,
          sub: `${s.department} • CGPA ${s.cgpa.toFixed(2)}`,
          action: () => {
            setSelectedStudentId(s.id);
            setActiveTab('students');
          },
        });
      }
    });

    DEMO_COURSES.forEach((c) => {
      if (c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)) {
        results.push({
          type: 'Course',
          title: `${c.code}: ${c.title}`,
          sub: `${c.dept} • ${c.semester} Semester`,
          action: () => setActiveTab('courses'),
        });
      }
    });

    return results.slice(0, 7);
  }, [globalSearch]);

  const handleOpenStudent = (student) => {
    setSelectedStudentId(student.id);
    setActiveTab('students');
  };

  const resetAllFilters = () => {
    setSelectedDept('ALL');
    setSelectedSemester('ALL');
    setSelectedSession('ALL');
    setGlobalSearch('');
    notify('All global filters reset to university-wide view');
  };

  const activeNav = navItems.find((n) => n.id === activeTab) || navItems[0];

  const SidebarInner = ({ mobile = false }) => (
    <div className="flex flex-col h-full justify-between p-3.5 select-none">
      <div className="space-y-4 overflow-y-auto pr-0.5">
        {/* Brand */}
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-sm shadow-lg shrink-0">
              BI
            </div>
            {(!sidebarCollapsed || mobile) && (
              <div className="min-w-0">
                <p className="text-xs font-extrabold tracking-tight text-slate-900 dark:text-white truncate">
                  BUBT Intelligence
                </p>
                <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold truncate">
                  Academic Analytics SaaS
                </p>
              </div>
            )}
          </div>
          {mobile && (
            <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 rounded-lg text-slate-400">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* 12 Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (mobile) setMobileMenuOpen(false);
                }}
                title={sidebarCollapsed && !mobile ? item.label : undefined}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {(!sidebarCollapsed || mobile) && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Utility Actions */}
      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1">
        <button
          onClick={() => setSettingsOpen(true)}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
        >
          <Settings className="w-4 h-4 shrink-0" />
          {(!sidebarCollapsed || mobile) && <span>Settings</span>}
        </button>
        <button
          onClick={() => setHelpOpen(true)}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
        >
          <HelpCircle className="w-4 h-4 shrink-0" />
          {(!sidebarCollapsed || mobile) && <span>Help Center</span>}
        </button>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400 shrink-0" /> : <Moon className="w-4 h-4 text-indigo-600 shrink-0" />}
          {(!sidebarCollapsed || mobile) && <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors flex">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl sticky top-0 h-screen transition-all duration-300 ${
          sidebarCollapsed ? 'w-18' : 'w-64'
        }`}
      >
        <SidebarInner />
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="absolute -right-3 top-16 w-6 h-6 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-600 shadow-sm"
        >
          {sidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              className="relative z-10 w-64 h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800"
            >
              <SidebarInner mobile />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 min-h-16 px-4 sm:px-6 py-2 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3">
          {/* Left: Mobile Trigger + Breadcrumb */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-1.5 text-xs">
              <span className="text-slate-400 font-medium">BUBT Intelligence</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-900 dark:text-white">{activeNav.label}</span>
            </div>
            <Badge variant="amber">DEMO MODE</Badge>
          </div>

          {/* Center: Global Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={globalSearch}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search students, IDs, courses, modules..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs border border-slate-200 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-800/70 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {searchOpen && globalSearchMatches.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden z-50">
                {globalSearchMatches.map((m, idx) => (
                  <button
                    key={idx}
                    onMouseDown={() => {
                      m.action();
                      setGlobalSearch('');
                    }}
                    className="w-full px-3.5 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-2 border-b last:border-b-0 border-slate-100 dark:border-slate-800"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{m.title}</p>
                      <p className="text-[10px] text-slate-400 truncate">{m.sub}</p>
                    </div>
                    <Badge variant="indigo">{m.type}</Badge>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Session, Dept, Role Switcher, Theme & Notifications */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedSession}
              onChange={(e) => setSelectedSession(e.target.value)}
              className="hidden xl:block px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            >
              <option value="ALL">All Sessions</option>
              <option value="Fall 2026">Fall 2026</option>
              <option value="Summer 2026">Summer 2026</option>
            </select>

            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="hidden xl:block px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            >
              <option value="ALL">All Semesters</option>
              {['2nd', '3rd', '4th', '5th', '6th', '7th'].map((s) => (
                <option key={s} value={s}>
                  {s} Sem
                </option>
              ))}
            </select>

            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              disabled={activeRole === 'Student'}
              className="hidden md:block px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-50"
            >
              <option value="ALL">All Depts</option>
              {DEMO_DEPARTMENTS.map((d) => (
                <option key={d.code} value={d.code}>
                  {d.code}
                </option>
              ))}
            </select>

            {/* Demo Role Switcher */}
            <select
              value={activeRole}
              onChange={(e) => handleRoleChange(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl text-xs font-bold border border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
              title="Switch Demo Access Role"
            >
              {ROLES_CONFIG.map((r) => (
                <option key={r.id} value={r.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                  Role: {r.id}
                </option>
              ))}
            </select>

            {(selectedDept !== 'ALL' || selectedSemester !== 'ALL' || selectedSession !== 'ALL') && (
              <button
                onClick={resetAllFilters}
                className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-indigo-600"
                title="Reset Filters"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-4 z-50 space-y-2.5 text-xs">
                  <p className="font-bold text-slate-900 dark:text-white">Intelligence Alerts (Demo)</p>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                    <p className="font-semibold">Fall 2026 Cohort Sync Complete</p>
                    <p className="text-slate-400 mt-0.5">120 simulated student records analyzed.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                    <p className="font-semibold">Advisory Threshold Active</p>
                    <p className="text-slate-400 mt-0.5">Monitoring CGPA &lt; {riskThresholds.minCgpa.toFixed(2)}.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Active Module Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'overview' && (
                <OverviewModule
                  filteredStudents={filteredStudents}
                  allStudents={ALL_FICTIONAL_STUDENTS}
                  departments={DEMO_DEPARTMENTS}
                  selectedDept={selectedDept}
                  onSelectDept={setSelectedDept}
                  riskThresholds={riskThresholds}
                  onNavigate={setActiveTab}
                  onOpenStudent={handleOpenStudent}
                />
              )}

              {activeTab === 'university' && (
                <UniversityAnalyticsModule
                  filteredStudents={filteredStudents}
                  departments={DEMO_DEPARTMENTS}
                  onOpenStudent={handleOpenStudent}
                  notify={notify}
                />
              )}

              {activeTab === 'students' && (
                <StudentAnalyticsModule
                  students={ALL_FICTIONAL_STUDENTS}
                  activeRole={activeRole}
                  selectedStudentId={selectedStudentId}
                  onSelectStudentId={setSelectedStudentId}
                  riskThresholds={riskThresholds}
                  notify={notify}
                />
              )}

              {activeTab === 'departments' && (
                <DepartmentAnalyticsModule
                  allStudents={ALL_FICTIONAL_STUDENTS}
                  departments={DEMO_DEPARTMENTS}
                  onSelectDeptAndNavigate={(deptCode) => {
                    setSelectedDept(deptCode);
                    setActiveTab('overview');
                    notify(`Filtered platform analytics by ${deptCode}`);
                  }}
                />
              )}

              {activeTab === 'courses' && (
                <CourseAnalyticsModule allStudents={filteredStudents} notify={notify} />
              )}

              {activeTab === 'intakes' && (
                <SemesterIntakeAnalyticsModule filteredStudents={filteredStudents} notify={notify} />
              )}

              {activeTab === 'ranking' && (
                <StudentRankingModule
                  filteredStudents={filteredStudents}
                  activeRole={activeRole}
                  onOpenStudent={handleOpenStudent}
                  notify={notify}
                />
              )}

              {activeTab === 'attendance' && (
                <AttendanceIntelligenceModule
                  filteredStudents={filteredStudents}
                  riskThresholds={riskThresholds}
                  notify={notify}
                />
              )}

              {activeTab === 'risk' && (
                <AcademicRiskModule
                  filteredStudents={filteredStudents}
                  riskThresholds={riskThresholds}
                  onUpdateThresholds={setRiskThresholds}
                  onOpenStudent={handleOpenStudent}
                  notify={notify}
                />
              )}

              {activeTab === 'ai-intelligence' && (
                <AIPerformanceModule filteredStudents={filteredStudents} />
              )}

              {activeTab === 'reports' && (
                <ReportsModule
                  filteredStudents={filteredStudents}
                  departments={DEMO_DEPARTMENTS}
                  activeRole={activeRole}
                  notify={notify}
                />
              )}

              {activeTab === 'privacy' && (
                <PrivacyAccessModule
                  activeRole={activeRole}
                  onChangeRole={handleRoleChange}
                  accessLogs={accessLogs}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Settings Modal */}
      <Modal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Platform Settings & Demo Parameters"
        subtitle="Configure theme, advisory thresholds & reset filters"
      >
        <div className="space-y-4 text-xs sm:text-sm">
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <p className="font-bold">Theme Mode</p>
              <p className="text-xs text-slate-400">Switch between Light (#F8FAFC) and Dark (#0B1120)</p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
            >
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <p className="font-bold">Reset Global Filters & Thresholds</p>
              <p className="text-xs text-slate-400">Restore default demo parameters</p>
            </div>
            <button
              onClick={() => {
                resetAllFilters();
                setRiskThresholds({ minCgpa: 2.75, minAttendance: 75, maxRetakes: 1 });
                setSettingsOpen(false);
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold"
            >
              Reset Defaults
            </button>
          </div>
        </div>
      </Modal>

      {/* Help Center Modal */}
      <Modal
        isOpen={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="BUBT Performance Intelligence — Help Center"
        subtitle="University-wide Academic Performance Analytics & Student Intelligence Platform"
      >
        <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <p>
            This application is a frontend demonstration platform showcasing institutional performance intelligence across 120 fictional student records, 7 illustrative departments, and 14 courses.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Use the top bar filters or role switcher to inspect different institutional perspectives.</li>
            <li>All analytics, scatter plots, heatmaps, and CSV exports dynamically reflect active filters.</li>
            <li>Risk scores and simulated AI insights are rule-based advisory aids only.</li>
          </ul>
        </div>
      </Modal>

      {/* Floating Toasts */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="pointer-events-auto px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold shadow-xl flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
              <span>{t.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}