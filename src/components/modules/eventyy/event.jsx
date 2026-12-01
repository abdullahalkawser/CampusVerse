"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  LayoutDashboard,
  Calendar,
  PlusCircle,
  UserPlus,
  QrCode,
  Building2,
  Users,
  CheckSquare,
  Bell,
  BarChart3,
  GraduationCap,
  Settings,
  Search,
  Filter,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  Tag,
  Trash2,
  Edit3,
  Eye,
  Download,
  Send,
  Star,
  AlertTriangle,
  ShieldAlert,
  Sparkles,
  RefreshCw,
  Ticket,
  Camera,
  FileText,
  ChevronRight,
  Award,
  TrendingUp,
  Layers,
  Check,
  Mail,
  Info,
  ArrowUpRight,
  Grid,
  List as ListIcon,
  Printer,
  Share2,
} from "lucide-react";

// ============================================================================
// UTILITY: DETERMINISTIC QR CODE SVG GENERATOR (ZERO EXTERNAL DEPENDENCIES)
// Generates a clean, scannable-style matrix pattern with finder patterns
// uniquely seeded from any registration ID string.
// ============================================================================
function generateDeterministicQRMatrix(text) {
  const size = 25;
  const grid = Array.from({ length: size }, () => Array(size).fill(0));

  // Place 7x7 Finder Patterns (Top-Left, Top-Right, Bottom-Left)
  const placeFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = isBorder || isCenter ? 1 : 0;
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0 ? 1 : 0;
    grid[i][6] = i % 2 === 0 ? 1 : 0;
  }

  // Deterministic PRNG seeded from input text
  let seed = 2166136261;
  for (let i = 0; i < text.length; i++) {
    seed ^= text.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  const nextBit = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) % 2;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTL = r < 8 && c < 8;
      const inTR = r < 8 && c >= size - 8;
      const inBL = r >= size - 8 && c < 8;
      const onTiming = r === 6 || c === 6;
      if (!inTL && !inTR && !inBL && !onTiming) {
        grid[r][c] = nextBit();
      }
    }
  }
  return grid;
}

function QRCodeGraphic({ value, size = 140 }) {
  const matrix = useMemo(() => generateDeterministicQRMatrix(value || "BUBT-EVENT"), [value]);
  const cellCount = matrix.length;
  return (
    <div
      className="inline-flex flex-col items-center justify-center bg-white p-3 rounded-xl border border-slate-200 shadow-sm"
      style={{ width: size + 24 }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${cellCount} ${cellCount}`}
        shapeRendering="crispEdges"
        aria-label={`QR Code for ${value}`}
      >
        <rect width={cellCount} height={cellCount} fill="#FFFFFF" />
        {matrix.map((row, r) =>
          row.map((cell, c) =>
            cell === 1 ? (
              <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0F172A" />
            ) : null
          )
        )}
      </svg>
      <span className="mt-1.5 text-[10px] font-mono font-bold tracking-wider text-slate-800 select-all">
        {value}
      </span>
    </div>
  );
}

// ============================================================================
// DEMONSTRATION SEED DATA (BUBT UNIVERSITY CONTEXT)
// ============================================================================
const INITIAL_DEPARTMENTS = [
  { id: "DEPT-CSE", code: "CSE", name: "Computer Science & Engineering", head: "Prof. Dr. M. Ameer Ali", students: 2450 },
  { id: "DEPT-EEE", code: "EEE", name: "Electrical & Electronic Engineering", head: "Dr. Md. Anwarul Kabir", students: 1320 },
  { id: "DEPT-BBA", code: "BBA", name: "Business Administration", head: "Prof. Dr. Syed Masud Husain", students: 1890 },
  { id: "DEPT-ENG", code: "ENG", name: "English", head: "Prof. Syed Anwarul Huq", students: 780 },
  { id: "DEPT-ECO", code: "ECO", name: "Economics", head: "Dr. Muhammad Mahboob Ali", students: 640 },
  { id: "DEPT-LAW", code: "LAW", name: "Law & Justice", head: "Prof. Dr. Syed Sarfaraj Hamid", students: 810 },
  { id: "DEPT-TEX", code: "TEX", name: "Textile Engineering", head: "Prof. Dr. Engr. Md. Rubaiyat Chowdhury", students: 920 },
];

const INITIAL_CLUBS = [
  {
    id: "CLUB-IT",
    name: "BUBT IT Club",
    department: "CSE",
    president: "Tariqul Islam (2021-2-60-042)",
    advisor: "Md. Saifur Rahman, Asst. Prof.",
    members: 420,
    status: "Active",
    description: "Fostering software engineering, competitive programming, and hackathon culture across BUBT.",
  },
  {
    id: "CLUB-ROBO",
    name: "BUBT Robotics & Automation Club",
    department: "EEE",
    president: "Nusrat Jahan Mim (2021-1-80-019)",
    advisor: "Engr. Farhana Akter, Lecturer",
    members: 215,
    status: "Active",
    description: "Hands-on embedded systems, IoT prototypes, drone racing, and national robotics competitions.",
  },
  {
    id: "CLUB-BIZ",
    name: "BUBT Business & Entrepreneurship Club",
    department: "BBA",
    president: "Sajid Hasan (2020-3-10-088)",
    advisor: "Dr. Kamrul Hasan, Assoc. Prof.",
    members: 340,
    status: "Active",
    description: "Case competitions, startup incubation workshops, and corporate networking summits.",
  },
  {
    id: "CLUB-CULT",
    name: "BUBT Cultural & Debating Society",
    department: "ENG",
    president: "Maliha Tabassum (2022-1-40-011)",
    advisor: "Tasnim Rahman, Asst. Prof.",
    members: 390,
    status: "Active",
    description: "Inter-university parliamentary debate, annual cultural fest, music, and drama.",
  },
  {
    id: "CLUB-SPORTS",
    name: "BUBT Sports & Athletics Club",
    department: "TEX",
    president: "Rafiul Karim (2021-2-50-064)",
    advisor: "Md. Zahidul Islam, Sports Officer",
    members: 510,
    status: "Active",
    description: "Organizing intra-BUBT cricket, football, badminton, and indoor chess tournaments.",
  },
];

const INITIAL_ORGANIZERS = [
  { id: "ORG-01", name: "Md. Saifur Rahman", role: "Faculty Convener", department: "CSE", club: "BUBT IT Club", email: "saifur.cse@bubt.edu.bd" },
  { id: "ORG-02", name: "Tariqul Islam", role: "Lead Student Organizer", department: "CSE", club: "BUBT IT Club", email: "tariqul.2021@bubt.edu.bd" },
  { id: "ORG-03", name: "Nusrat Jahan Mim", role: "Technical Coordinator", department: "EEE", club: "BUBT Robotics & Automation Club", email: "nusrat.2021@bubt.edu.bd" },
  { id: "ORG-04", name: "Sajid Hasan", role: "Sponsorship & PR Lead", department: "BBA", club: "BUBT Business & Entrepreneurship Club", email: "sajid.2020@bubt.edu.bd" },
  { id: "ORG-05", name: "Maliha Tabassum", role: "Stage & Logistics Lead", department: "ENG", club: "BUBT Cultural & Debating Society", email: "maliha.2022@bubt.edu.bd" },
  { id: "ORG-06", name: "Rafiul Karim", role: "Field Operations Lead", department: "TEX", club: "BUBT Sports & Athletics Club", email: "rafiul.2021@bubt.edu.bd" },
];

const INITIAL_VOLUNTEERS = [
  { id: "VOL-101", name: "Arifur Rahman", studentId: "22234103012", department: "CSE", assignedEventId: "EVT-001", role: "Registration Desk" },
  { id: "VOL-102", name: "Sumaiya Akter", studentId: "22234103045", department: "CSE", assignedEventId: "EVT-001", role: "QR Gate Scanner" },
  { id: "VOL-103", name: "Tanvir Ahmed", studentId: "21225108019", department: "EEE", assignedEventId: "EVT-002", role: "Hardware Lab Support" },
  { id: "VOL-104", name: "Fariha Sultana", studentId: "22231101077", department: "BBA", assignedEventId: "EVT-003", role: "Guest Hospitality" },
  { id: "VOL-105", name: "Mehedi Hasan", studentId: "23141104021", department: "ENG", assignedEventId: "EVT-004", role: "Backstage Coordination" },
  { id: "VOL-106", name: "Nayeem Siddiqui", studentId: "21226105033", department: "TEX", assignedEventId: "EVT-006", role: "Scoreboard & Referee" },
];

const INITIAL_EVENTS = [
  {
    id: "EVT-001",
    name: "BUBT Intra-University Programming Contest 2026",
    description: "Annual algorithmic problem-solving showdown hosted at BUBT Permanent Campus computer labs. Teams compete across 5 hours on data structures, graph theory, and dynamic programming.",
    date: "2026-12-12",
    startTime: "09:00",
    endTime: "15:00",
    venue: "Building 2, Labs 401–404",
    category: "Competition",
    capacity: 150,
    organizer: "BUBT IT Club",
    status: "Upcoming",
    approvalStatus: "Approved",
    posterUrl: "",
    gradient: "from-indigo-600 via-blue-700 to-slate-900",
  },
  {
    id: "EVT-002",
    name: "AI & Edge Robotics Hands-on Workshop",
    description: "Practical workshop covering ESP32 microcontroller programming, computer vision inference on edge devices, and autonomous line-follower calibration.",
    date: "2026-12-02",
    startTime: "10:00",
    endTime: "16:00",
    venue: "International Conference Hall, BUBT",
    category: "Workshop",
    capacity: 90,
    organizer: "BUBT Robotics & Automation Club",
    status: "Ongoing",
    approvalStatus: "Approved",
    posterUrl: "",
    gradient: "from-violet-600 via-purple-700 to-indigo-950",
  },
  {
    id: "EVT-003",
    name: "National Business Case & Startup Summit",
    description: "Pitching innovative fintech and sustainable supply-chain solutions before leading Dhaka venture capitalists and corporate executives.",
    date: "2026-12-18",
    startTime: "10:30",
    endTime: "17:00",
    venue: "BUBT Auditorium (Building 1)",
    category: "Career",
    capacity: 220,
    organizer: "BUBT Business & Entrepreneurship Club",
    status: "Upcoming",
    approvalStatus: "Approved",
    posterUrl: "",
    gradient: "from-blue-600 via-indigo-700 to-slate-900",
  },
  {
    id: "EVT-004",
    name: "Autumn Cultural Fest & Inter-Dept Debate",
    description: "Celebrating Bangladeshi heritage with classical music, stage drama, poetry recitation, and the Grand Finale of the BUBT Parliamentary Debate Championship.",
    date: "2026-11-20",
    startTime: "14:00",
    endTime: "20:30",
    venue: "BUBT Central Courtyard & Auditorium",
    category: "Cultural",
    capacity: 300,
    organizer: "BUBT Cultural & Debating Society",
    status: "Completed",
    approvalStatus: "Approved",
    posterUrl: "",
    gradient: "from-fuchsia-600 via-violet-700 to-slate-900",
  },
  {
    id: "EVT-005",
    name: "Seminar on Next-Gen Cloud Architecture & DevOps",
    description: "Industry keynote by Principal Cloud Architects discussing Kubernetes orchestration, zero-trust security, and career roadmaps for graduating CSE/EEE students.",
    date: "2026-11-14",
    startTime: "11:00",
    endTime: "13:30",
    venue: "Seminar Hall 302, Building 3",
    category: "Seminar",
    capacity: 120,
    organizer: "BUBT IT Club",
    status: "Completed",
    approvalStatus: "Approved",
    posterUrl: "",
    gradient: "from-sky-600 via-blue-800 to-slate-950",
  },
  {
    id: "EVT-006",
    name: "BUBT Premier Futsal & Badminton Championship",
    description: "Inter-departmental knockout tournament featuring men's and women's divisions with live commentary and trophy ceremony.",
    date: "2026-12-22",
    startTime: "08:30",
    endTime: "17:30",
    venue: "BUBT Indoor Sports Complex",
    category: "Sports",
    capacity: 180,
    organizer: "BUBT Sports & Athletics Club",
    status: "Upcoming",
    approvalStatus: "Approved",
    posterUrl: "",
    gradient: "from-emerald-600 via-teal-800 to-slate-950",
  },
  {
    id: "EVT-007",
    name: "Academic Research Methodology & IEEE Paper Writing",
    description: "Faculty-led intensive session on literature review synthesis, LaTeX typesetting, statistical validation, and IEEE/Springer journal submission.",
    date: "2026-12-27",
    startTime: "10:00",
    endTime: "14:00",
    venue: "Conference Room 501, Building 2",
    category: "Academic",
    capacity: 80,
    organizer: "Dept. of CSE & EEE",
    status: "Upcoming",
    approvalStatus: "Pending",
    posterUrl: "",
    gradient: "from-indigo-700 via-slate-800 to-slate-950",
  },
  {
    id: "EVT-008",
    name: "Sustainable Textile Innovation Expo 2026",
    description: "Showcasing waterless dyeing research, biodegradable fabrics, and circular apparel manufacturing models developed by BUBT Textile students.",
    date: "2026-11-05",
    startTime: "09:30",
    endTime: "16:00",
    venue: "BUBT Exhibition Plaza",
    category: "Other",
    capacity: 140,
    organizer: "Dept. of Textile Engineering",
    status: "Completed",
    approvalStatus: "Approved",
    posterUrl: "",
    gradient: "from-purple-600 via-indigo-800 to-slate-950",
  },
];

const INITIAL_REGISTRATIONS = [
  { id: "BUBT-REG-1001", eventId: "EVT-001", studentName: "Afsana Mimi", studentId: "22234103001", department: "CSE", email: "afsana.001@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-25 10:14" },
  { id: "BUBT-REG-1002", eventId: "EVT-001", studentName: "Mahmudul Hasan", studentId: "22234103018", department: "CSE", email: "mahmud.018@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-25 11:42" },
  { id: "BUBT-REG-1003", eventId: "EVT-001", studentName: "Raisul Islam", studentId: "21225108044", department: "EEE", email: "raisul.044@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-26 09:30" },
  { id: "BUBT-REG-1004", eventId: "EVT-002", studentName: "Jannatul Ferdous", studentId: "21225108012", department: "EEE", email: "jannat.012@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-12-02 09:48", registeredAt: "2026-11-24 15:20" },
  { id: "BUBT-REG-1005", eventId: "EVT-002", studentName: "Shadman Sakib", studentId: "22234103089", department: "CSE", email: "shadman.089@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-12-02 09:55", registeredAt: "2026-11-24 16:05" },
  { id: "BUBT-REG-1006", eventId: "EVT-002", studentName: "Nadia Sultana", studentId: "22234103104", department: "CSE", email: "nadia.104@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-27 14:10" },
  { id: "BUBT-REG-1007", eventId: "EVT-002", studentName: "Kamrul Ahsan", studentId: "21225108067", department: "EEE", email: "kamrul.067@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-12-02 10:03", registeredAt: "2026-11-28 12:00" },
  { id: "BUBT-REG-1008", eventId: "EVT-003", studentName: "Tanjila Rahman", studentId: "22231101015", department: "BBA", email: "tanjila.015@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-28 17:45" },
  { id: "BUBT-REG-1009", eventId: "EVT-003", studentName: "Farhan Sadik", studentId: "22231101052", department: "BBA", email: "farhan.052@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-29 10:12" },
  { id: "BUBT-REG-1010", eventId: "EVT-003", studentName: "Sadia Afrin", studentId: "23142102009", department: "ECO", email: "sadia.009@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-29 13:20" },
  { id: "BUBT-REG-1011", eventId: "EVT-004", studentName: "Zarin Tasnim", studentId: "22232104022", department: "ENG", email: "zarin.022@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-11-20 13:50", registeredAt: "2026-11-15 11:00" },
  { id: "BUBT-REG-1012", eventId: "EVT-004", studentName: "Imran Hossain", studentId: "21223107031", department: "LAW", email: "imran.031@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-11-20 14:05", registeredAt: "2026-11-16 09:40" },
  { id: "BUBT-REG-1013", eventId: "EVT-004", studentName: "Rubaiya Zaman", studentId: "22231101099", department: "BBA", email: "rubaiya.099@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-11-20 14:12", registeredAt: "2026-11-16 14:22" },
  { id: "BUBT-REG-1014", eventId: "EVT-004", studentName: "Hasibul Alam", studentId: "22234103112", department: "CSE", email: "hasib.112@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-18 16:30" },
  { id: "BUBT-REG-1015", eventId: "EVT-005", studentName: "Nafis Fuad", studentId: "21224103007", department: "CSE", email: "nafis.007@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-11-14 10:52", registeredAt: "2026-11-10 09:15" },
  { id: "BUBT-REG-1016", eventId: "EVT-005", studentName: "Priyanka Das", studentId: "21224103054", department: "CSE", email: "priyanka.054@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-11-14 10:58", registeredAt: "2026-11-10 12:30" },
  { id: "BUBT-REG-1017", eventId: "EVT-005", studentName: "Ashfaqur Rahman", studentId: "21225108091", department: "EEE", email: "ashfaq.091@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-11-14 11:04", registeredAt: "2026-11-11 15:10" },
  { id: "BUBT-REG-1018", eventId: "EVT-006", studentName: "Sabbir Ahmed", studentId: "22236105014", department: "TEX", email: "sabbir.014@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-30 11:05" },
  { id: "BUBT-REG-1019", eventId: "EVT-006", studentName: "Mushfiqur Rahim", studentId: "22231101071", department: "BBA", email: "mushfiq.071@bubt.edu.bd", status: "Confirmed", attended: false, checkInTime: null, registeredAt: "2026-11-30 14:40" },
  { id: "BUBT-REG-1020", eventId: "EVT-008", studentName: "Tahmidul Haque", studentId: "21226105008", department: "TEX", email: "tahmid.008@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-11-05 09:28", registeredAt: "2026-11-01 10:00" },
  { id: "BUBT-REG-1021", eventId: "EVT-008", studentName: "Anika Tabassum", studentId: "21226105029", department: "TEX", email: "anika.029@bubt.edu.bd", status: "Confirmed", attended: true, checkInTime: "2026-11-05 09:41", registeredAt: "2026-11-02 13:18" },
  { id: "BUBT-REG-1022", eventId: "EVT-001", studentName: "Redwanul Kabir", studentId: "23144103033", department: "CSE", email: "redwan.033@bubt.edu.bd", status: "Cancelled", attended: false, checkInTime: null, registeredAt: "2026-11-27 08:50" },
];

const INITIAL_TASKS = [
  { id: "TSK-01", title: "Configure Judge0 & Contest Network in Labs 401–404", eventId: "EVT-001", assignee: "Tariqul Islam", priority: "High", status: "In Progress", dueDate: "2026-12-10" },
  { id: "TSK-02", title: "Print QR Entry Badges & Volunteer Lanyards", eventId: "EVT-001", assignee: "Arifur Rahman", priority: "Medium", status: "Pending", dueDate: "2026-12-11" },
  { id: "TSK-03", title: "Verify ESP32 Kits & Soldering Stations", eventId: "EVT-002", assignee: "Nusrat Jahan Mim", priority: "High", status: "Completed", dueDate: "2026-12-01" },
  { id: "TSK-04", title: "Confirm Corporate Judge Panel Arrival & Parking", eventId: "EVT-003", assignee: "Sajid Hasan", priority: "High", status: "In Progress", dueDate: "2026-12-16" },
  { id: "TSK-05", title: "Auditorium Sound Check & LED Backdrop Setup", eventId: "EVT-003", assignee: "Fariha Sultana", priority: "Medium", status: "Pending", dueDate: "2026-12-17" },
  { id: "TSK-06", title: "Indoor Court Line Marking & Scoreboard Calibration", eventId: "EVT-006", assignee: "Rafiul Karim", priority: "Medium", status: "Pending", dueDate: "2026-12-20" },
];

const INITIAL_NOTIFICATIONS = [
  { id: "NOT-01", title: "Live Workshop Check-In Active", message: "AI & Edge Robotics Workshop is currently Ongoing at International Conference Hall. QR Gate Scanner is live.", type: "Reminder", target: "All Departments", timestamp: "2026-12-02 09:30", read: false },
  { id: "NOT-02", title: "New Event Awaiting Admin Approval", message: "Academic Research Methodology & IEEE Paper Writing (EVT-007) has been submitted for Super Admin review.", type: "New Event", target: "Super Admin", timestamp: "2026-12-01 18:15", read: false },
  { id: "NOT-03", title: "Programming Contest Registration Milestone", message: "BUBT Intra-University Programming Contest 2026 crossed 100+ early inquiries from CSE & EEE.", type: "Club Announcement", target: "BUBT IT Club", timestamp: "2026-12-01 14:20", read: false },
  { id: "NOT-04", title: "Schedule Reminder: Business Case Summit", message: "Team deck submissions for National Business Case & Startup Summit close 48 hours before event start.", type: "Schedule Update", target: "BBA", timestamp: "2026-11-30 16:00", read: true },
  { id: "NOT-05", title: "Futsal Fixture Draw Released", message: "Inter-departmental Futsal group stage brackets are now posted at the BUBT Indoor Sports Complex.", type: "Club Announcement", target: "BUBT Sports & Athletics Club", timestamp: "2026-11-29 12:45", read: true },
  { id: "NOT-06", title: "CSE Lab Maintenance Notice", message: "Building 2 Labs 401–404 will be reserved on Dec 11 from 2:00 PM for contest environment testing.", type: "Department Notice", target: "CSE", timestamp: "2026-11-28 11:10", read: true },
  { id: "NOT-07", title: "Feedback Portal Open for Cultural Fest", message: "Attendees of Autumn Cultural Fest & Inter-Dept Debate can now submit 5-star ratings and reviews.", type: "Reminder", target: "All Departments", timestamp: "2026-11-21 10:00", read: true },
  { id: "NOT-08", title: "Cloud Architecture Seminar Slides Published", message: "Speaker slides from the Next-Gen Cloud Architecture Seminar are archived in the CSE repository.", type: "Department Notice", target: "CSE", timestamp: "2026-11-15 15:30", read: true },
  { id: "NOT-09", title: "Volunteer Shift Roster Updated", message: "Morning registration shift volunteers for Dec 2 must report by 09:15 AM sharp.", type: "Schedule Update", target: "EEE", timestamp: "2026-12-01 20:00", read: false },
  { id: "NOT-10", title: "Textile Expo Attendance Report Finalized", message: "100% of checked-in participants for Sustainable Textile Innovation Expo 2026 have been verified.", type: "Club Announcement", target: "TEX", timestamp: "2026-11-06 17:00", read: true },
];

const INITIAL_FEEDBACK = [
  { id: "FB-01", eventId: "EVT-004", studentName: "Zarin Tasnim", studentId: "22232104022", rating: 5, comment: "Incredible stage production and well-moderated parliamentary debate rounds!", date: "2026-11-21" },
  { id: "FB-02", eventId: "EVT-004", studentName: "Imran Hossain", studentId: "21223107031", rating: 4, comment: "Great energy across departments. Would love extra seating in the auditorium next time.", date: "2026-11-21" },
  { id: "FB-03", eventId: "EVT-005", studentName: "Nafis Fuad", studentId: "21224103007", rating: 5, comment: "The live Kubernetes deployment demo gave crystal-clear insight into production DevOps.", date: "2026-11-15" },
  { id: "FB-04", eventId: "EVT-005", studentName: "Priyanka Das", studentId: "21224103054", rating: 5, comment: "Very informative Q&A session with industry alumni from BUBT.", date: "2026-11-15" },
  { id: "FB-05", eventId: "EVT-008", studentName: "Tahmidul Haque", studentId: "21226105008", rating: 4, comment: "Well-organized booths and insightful feedback from visiting textile engineers.", date: "2026-11-06" },
  { id: "FB-06", eventId: "EVT-002", studentName: "Jannatul Ferdous", studentId: "21225108012", rating: 5, comment: "Hands-on ESP32 kits worked smoothly and mentors helped debug every circuit.", date: "2026-12-02" },
];

const CATEGORIES = ["Seminar", "Workshop", "Cultural", "Sports", "Competition", "Career", "Academic", "Other"];
const EVENT_STATUSES = ["Upcoming", "Ongoing", "Completed", "Cancelled"];

const ROLE_CONFIG = {
  "Super Admin": {
    badge: "bg-indigo-600 text-white",
    description: "Full administrative access: approve/reject events, manage clubs, departments, organizers, QR check-in, and full analytics.",
    allowedTabs: [
      "dashboard", "events", "create-event", "registration", "qr-attendance",
      "clubs-depts", "organizers-volunteers", "tasks", "notifications",
      "analytics", "student-portal", "settings"
    ],
  },
  "Event Organizer": {
    badge: "bg-violet-600 text-white",
    description: "Create & manage events, coordinate volunteers & tasks, operate QR attendance scanner, and inspect event analytics.",
    allowedTabs: [
      "dashboard", "events", "create-event", "registration", "qr-attendance",
      "organizers-volunteers", "tasks", "notifications", "analytics", "settings"
    ],
  },
  "Club Admin": {
    badge: "bg-blue-600 text-white",
    description: "Manage club events, assign volunteers, post club-wide announcements, and monitor club event registrations.",
    allowedTabs: [
      "dashboard", "events", "create-event", "registration", "qr-attendance",
      "clubs-depts", "organizers-volunteers", "tasks", "notifications", "settings"
    ],
  },
  "Student": {
    badge: "bg-emerald-600 text-white",
    description: "Browse approved university events, register online, access digital QR passes, cancel eligible tickets, and submit event ratings.",
    allowedTabs: [
      "dashboard", "events", "registration", "student-portal", "notifications", "settings"
    ],
  },
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function BUBTEventManagementSystem() {
  // Hydration guard
  const [mounted, setMounted] = useState(false);

  // Theme & Layout State
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Demo Role State
  const [currentRole, setCurrentRole] = useState("Super Admin");
  const [activeStudentId, setActiveStudentId] = useState("22234103001"); // Afsana Mimi default for Student Portal

  // Core Persistent Application State
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [registrations, setRegistrations] = useState(INITIAL_REGISTRATIONS);
  const [clubs, setClubs] = useState(INITIAL_CLUBS);
  const [departments, setDepartments] = useState(INITIAL_DEPARTMENTS);
  const [organizers, setOrganizers] = useState(INITIAL_ORGANIZERS);
  const [volunteers, setVolunteers] = useState(INITIAL_VOLUNTEERS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [feedbacks, setFeedbacks] = useState(INITIAL_FEEDBACK);

  // Toast Notification Queue
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = "success") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  // Load from localStorage after mount to prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("bubt_ems_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.events) setEvents(parsed.events);
        if (parsed.registrations) setRegistrations(parsed.registrations);
        if (parsed.clubs) setClubs(parsed.clubs);
        if (parsed.departments) setDepartments(parsed.departments);
        if (parsed.organizers) setOrganizers(parsed.organizers);
        if (parsed.volunteers) setVolunteers(parsed.volunteers);
        if (parsed.tasks) setTasks(parsed.tasks);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.feedbacks) setFeedbacks(parsed.feedbacks);
        if (typeof parsed.darkMode === "boolean") setDarkMode(parsed.darkMode);
        if (parsed.currentRole && ROLE_CONFIG[parsed.currentRole]) setCurrentRole(parsed.currentRole);
      }
    } catch {
      // Fallback to initial seed data safely
    }
  }, []);

  // Persist changes to localStorage
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(
        "bubt_ems_v1",
        JSON.stringify({
          events,
          registrations,
          clubs,
          departments,
          organizers,
          volunteers,
          tasks,
          notifications,
          feedbacks,
          darkMode,
          currentRole,
        })
      );
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [
    mounted,
    events,
    registrations,
    clubs,
    departments,
    organizers,
    volunteers,
    tasks,
    notifications,
    feedbacks,
    darkMode,
    currentRole,
  ]);

  // Reset Demo Data Handler
  const handleResetDemoData = () => {
    setEvents(INITIAL_EVENTS);
    setRegistrations(INITIAL_REGISTRATIONS);
    setClubs(INITIAL_CLUBS);
    setDepartments(INITIAL_DEPARTMENTS);
    setOrganizers(INITIAL_ORGANIZERS);
    setVolunteers(INITIAL_VOLUNTEERS);
    setTasks(INITIAL_TASKS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setFeedbacks(INITIAL_FEEDBACK);
    localStorage.removeItem("bubt_ems_v1");
    addToast("All demonstration data restored to factory defaults.", "info");
  };

  // Switch Role cleanly and redirect if current tab is restricted
  const handleRoleChange = (newRole) => {
    setCurrentRole(newRole);
    const allowed = ROLE_CONFIG[newRole]?.allowedTabs || ["dashboard"];
    if (!allowed.includes(activeTab)) {
      setActiveTab(allowed[0]);
    }
    addToast(`Switched demo view to ${newRole}`, "info");
  };

  // ============================================================================
  // DYNAMIC DERIVED METRICS
  // ============================================================================
  const stats = useMemo(() => {
    const totalEvents = events.length;
    const upcomingEvents = events.filter((e) => e.status === "Upcoming").length;
    const ongoingEvents = events.filter((e) => e.status === "Ongoing").length;
    const completedEvents = events.filter((e) => e.status === "Completed").length;
    const confirmedRegs = registrations.filter((r) => r.status === "Confirmed");
    const totalRegistered = confirmedRegs.length;
    const totalAttendance = confirmedRegs.filter((r) => r.attended).length;
    const activeClubs = clubs.filter((c) => c.status === "Active").length;
    const totalOrganizers = organizers.length;
    const unreadNotifications = notifications.filter((n) => !n.read).length;

    return {
      totalEvents,
      upcomingEvents,
      ongoingEvents,
      completedEvents,
      totalRegistered,
      totalAttendance,
      activeClubs,
      totalOrganizers,
      unreadNotifications,
    };
  }, [events, registrations, clubs, organizers, notifications]);

  // ============================================================================
  // MODULE 1 STATE & HANDLERS: EVENT CREATION, EDITING, APPROVAL, FILTERING
  // ============================================================================
  const [eventSearch, setEventSearch] = useState("");
  const [eventCategoryFilter, setEventCategoryFilter] = useState("All");
  const [eventStatusFilter, setEventStatusFilter] = useState("All");
  const [eventApprovalFilter, setEventApprovalFilter] = useState("All");
  const [eventViewMode, setEventViewMode] = useState("grid"); // 'grid' | 'list'
  const [selectedEventModal, setSelectedEventModal] = useState(null);
  const [editingEventId, setEditingEventId] = useState(null);
  const [deleteConfirmEvent, setDeleteConfirmEvent] = useState(null);

  const emptyEventForm = {
    name: "",
    description: "",
    date: "2026-12-20",
    startTime: "10:00",
    endTime: "14:00",
    venue: "",
    category: "Seminar",
    capacity: 100,
    organizer: INITIAL_CLUBS[0].name,
    status: "Upcoming",
    posterUrl: "",
  };
  const [eventForm, setEventForm] = useState(emptyEventForm);
  const [eventFormError, setEventFormError] = useState("");

  const handlePosterUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setEventFormError("Please select a valid image file (PNG, JPG, WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setEventForm((prev) => ({ ...prev, posterUrl: String(reader.result || "") }));
      setEventFormError("");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (!eventForm.name.trim() || !eventForm.description.trim() || !eventForm.venue.trim() || !eventForm.date) {
      setEventFormError("Event Name, Description, Date, and Venue are required.");
      return;
    }
    if (Number(eventForm.capacity) < 5) {
      setEventFormError("Event capacity must be at least 5 seats.");
      return;
    }

    if (editingEventId) {
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === editingEventId
            ? {
                ...ev,
                ...eventForm,
                capacity: Number(eventForm.capacity),
              }
            : ev
        )
      );
      addToast(`Updated "${eventForm.name}" successfully.`);
      setEditingEventId(null);
      setEventForm(emptyEventForm);
      setActiveTab("events");
    } else {
      const nextNum = events.length + 1;
      const newId = `EVT-${String(nextNum).padStart(3, "0")}-${Math.floor(10 + Math.random() * 89)}`;
      const isAutoApproved = currentRole === "Super Admin";
      const newEvent = {
        ...eventForm,
        id: newId,
        capacity: Number(eventForm.capacity),
        approvalStatus: isAutoApproved ? "Approved" : "Pending",
        gradient: "from-indigo-600 via-violet-700 to-slate-900",
      };
      setEvents((prev) => [newEvent, ...prev]);
      setNotifications((prev) => [
        {
          id: `NOT-${Date.now()}`,
          title: isAutoApproved ? "New Event Published" : "New Event Submitted for Approval",
          message: `"${newEvent.name}" scheduled on ${newEvent.date} at ${newEvent.venue}.`,
          type: "New Event",
          target: "All Departments",
          timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
          read: false,
        },
        ...prev,
      ]);
      addToast(
        isAutoApproved
          ? `Event "${newEvent.name}" created & published!`
          : `Event "${newEvent.name}" submitted for Super Admin approval.`
      );
      setEventForm(emptyEventForm);
      setActiveTab("events");
    }
    setEventFormError("");
  };

  const startEditEvent = (ev) => {
    setEditingEventId(ev.id);
    setEventForm({
      name: ev.name,
      description: ev.description,
      date: ev.date,
      startTime: ev.startTime,
      endTime: ev.endTime,
      venue: ev.venue,
      category: ev.category,
      capacity: ev.capacity,
      organizer: ev.organizer,
      status: ev.status,
      posterUrl: ev.posterUrl || "",
    });
    setEventFormError("");
    setActiveTab("create-event");
  };

  const handleDeleteEvent = (ev) => {
    setEvents((prev) => prev.filter((item) => item.id !== ev.id));
    setDeleteConfirmEvent(null);
    if (selectedEventModal?.id === ev.id) setSelectedEventModal(null);
    addToast(`Deleted event "${ev.name}".`, "info");
  };

  const handleApprovalAction = (eventId, decision) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === eventId ? { ...ev, approvalStatus: decision } : ev))
    );
    const targetEv = events.find((e) => e.id === eventId);
    if (targetEv) {
      setNotifications((prev) => [
        {
          id: `NOT-${Date.now()}`,
          title: `Event ${decision}`,
          message: `"${targetEv.name}" has been marked as ${decision} by Super Admin.`,
          type: decision === "Approved" ? "New Event" : "Cancellation",
          target: targetEv.organizer,
          timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
          read: false,
        },
        ...prev,
      ]);
      addToast(`Event "${targetEv.name}" ${decision.toLowerCase()}.`);
    }
  };

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      // Students only see Approved events
      if (currentRole === "Student" && ev.approvalStatus !== "Approved") return false;
      const matchesSearch =
        ev.name.toLowerCase().includes(eventSearch.toLowerCase()) ||
        ev.venue.toLowerCase().includes(eventSearch.toLowerCase()) ||
        ev.organizer.toLowerCase().includes(eventSearch.toLowerCase());
      const matchesCat = eventCategoryFilter === "All" || ev.category === eventCategoryFilter;
      const matchesStatus = eventStatusFilter === "All" || ev.status === eventStatusFilter;
      const matchesApproval = eventApprovalFilter === "All" || ev.approvalStatus === eventApprovalFilter;
      return matchesSearch && matchesCat && matchesStatus && matchesApproval;
    });
  }, [events, currentRole, eventSearch, eventCategoryFilter, eventStatusFilter, eventApprovalFilter]);

  // ============================================================================
  // MODULE 2 STATE & HANDLERS: REGISTRATION & QR ATTENDANCE
  // ============================================================================
  const [regForm, setRegForm] = useState({
    studentName: "",
    studentId: "",
    department: "CSE",
    email: "",
    eventId: INITIAL_EVENTS[0].id,
  });
  const [regError, setRegError] = useState("");
  const [latestTicket, setLatestTicket] = useState(null);
  const [regSearch, setRegSearch] = useState("");
  const [regEventFilter, setRegEventFilter] = useState("All");

  // QR Attendance Scanner States
  const [manualQrInput, setManualQrInput] = useState("");
  const [lastScanResult, setLastScanResult] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStatusMessage, setCameraStatusMessage] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const scanIntervalRef = useRef(null);

  const handleStudentRegister = (e) => {
    e.preventDefault();
    setRegError("");
    const cleanName = regForm.studentName.trim();
    const cleanId = regForm.studentId.trim();
    const cleanEmail = regForm.email.trim().toLowerCase();

    if (!cleanName || !cleanId || !cleanEmail || !regForm.eventId) {
      setRegError("Please complete all required registration fields.");
      return;
    }
    if (!cleanEmail.includes("@")) {
      setRegError("Please enter a valid university or personal email address.");
      return;
    }

    const targetEvent = events.find((ev) => ev.id === regForm.eventId);
    if (!targetEvent) {
      setRegError("Selected event does not exist.");
      return;
    }
    if (targetEvent.approvalStatus !== "Approved") {
      setRegError("Registrations are only open for Approved events.");
      return;
    }
    if (targetEvent.status === "Cancelled" || targetEvent.status === "Completed") {
      setRegError(`Cannot register: this event is ${targetEvent.status}.`);
      return;
    }

    // Duplicate registration prevention
    const alreadyRegistered = registrations.some(
      (r) =>
        r.eventId === regForm.eventId &&
        r.status === "Confirmed" &&
        (r.studentId.toLowerCase() === cleanId.toLowerCase() || r.email === cleanEmail)
    );
    if (alreadyRegistered) {
      setRegError(`Duplicate blocked: Student ID ${cleanId} or email is already registered for this event.`);
      return;
    }

    // Capacity check
    const currentConfirmed = registrations.filter(
      (r) => r.eventId === regForm.eventId && r.status === "Confirmed"
    ).length;
    if (currentConfirmed >= targetEvent.capacity) {
      setRegError("Event capacity reached. No remaining seats available.");
      return;
    }

    const uniqueRegId = `BUBT-REG-${Math.floor(1000 + Math.random() * 9000)}-${cleanId.slice(-3)}`;
    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");

    const newReg = {
      id: uniqueRegId,
      eventId: regForm.eventId,
      studentName: cleanName,
      studentId: cleanId,
      department: regForm.department,
      email: cleanEmail,
      status: "Confirmed",
      attended: false,
      checkInTime: null,
      registeredAt: nowStr,
    };

    setRegistrations((prev) => [newReg, ...prev]);
    setLatestTicket(newReg);
    setRegForm({
      studentName: "",
      studentId: "",
      department: "CSE",
      email: "",
      eventId: regForm.eventId,
    });
    addToast(`Registration confirmed! Ticket ID: ${uniqueRegId}`);
  };

  const handleCancelRegistration = (regId) => {
    setRegistrations((prev) =>
      prev.map((r) => (r.id === regId ? { ...r, status: "Cancelled" } : r))
    );
    addToast(`Registration ${regId} cancelled.`, "info");
  };

  // Process Check-In (from QR camera decode OR manual entry)
  const processAttendanceCheckIn = (rawCode) => {
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) {
      setLastScanResult({
        status: "error",
        title: "Empty Code",
        detail: "Enter or scan a valid Registration ID (e.g., BUBT-REG-1001).",
      });
      return;
    }

    const regIndex = registrations.findIndex((r) => r.id.toUpperCase() === code);
    if (regIndex === -1) {
      setLastScanResult({
        status: "error",
        title: "Invalid Registration ID",
        detail: `No ticket found matching "${code}". Verify the QR code or Registration ID.`,
      });
      addToast(`Invalid ticket code: ${code}`, "error");
      return;
    }

    const reg = registrations[regIndex];
    const ev = events.find((e) => e.id === reg.eventId);

    if (reg.status !== "Confirmed") {
      setLastScanResult({
        status: "error",
        title: "Ticket Cancelled",
        detail: `Ticket ${reg.id} (${reg.studentName}) was cancelled and cannot check in.`,
      });
      addToast(`Ticket ${reg.id} is cancelled.`, "error");
      return;
    }

    if (reg.attended) {
      setLastScanResult({
        status: "duplicate",
        title: "Duplicate Check-In Blocked",
        detail: `${reg.studentName} (${reg.studentId}) already checked in at ${reg.checkInTime}.`,
        reg,
        eventName: ev?.name || reg.eventId,
      });
      addToast(`Duplicate check-in blocked for ${reg.studentName}`, "warning");
      return;
    }

    const timestamp = new Date().toISOString().slice(0, 16).replace("T", " ");
    setRegistrations((prev) =>
      prev.map((item) =>
        item.id === reg.id ? { ...item, attended: true, checkInTime: timestamp } : item
      )
    );

    const updatedReg = { ...reg, attended: true, checkInTime: timestamp };
    setLastScanResult({
      status: "success",
      title: "Attendance Verified & Recorded",
      detail: `${reg.studentName} (${reg.studentId} • ${reg.department}) checked in at ${timestamp}.`,
      reg: updatedReg,
      eventName: ev?.name || reg.eventId,
    });
    setManualQrInput("");
    addToast(`Checked in ${reg.studentName}!`);
  };

  // Real Browser Camera + BarcodeDetector API QR Scanner (with honest status reporting)
  const stopCameraScanner = () => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const startCameraScanner = async () => {
    setCameraStatusMessage("");
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setCameraStatusMessage("Camera API unavailable in this browser context. Use the Manual Registration ID Check-In below.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 100);

      if ("BarcodeDetector" in window) {
        // @ts-ignore
        const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
        setCameraStatusMessage("Camera active. Point a QR ticket at the lens to scan automatically.");
        scanIntervalRef.current = setInterval(async () => {
          if (videoRef.current && videoRef.current.readyState === 4) {
            try {
              const barcodes = await detector.detect(videoRef.current);
              if (barcodes.length > 0 && barcodes[0].rawValue) {
                processAttendanceCheckIn(barcodes[0].rawValue);
              }
            } catch {
              // Ignore frame read errors
            }
          }
        }, 900);
      } else {
        setCameraStatusMessage(
          "Camera preview active, but native BarcodeDetector is not supported by this browser. Use Manual Registration ID entry below."
        );
      }
    } catch {
      setCameraStatusMessage(
        "Camera permission denied or no camera hardware detected. Use the Manual Registration ID Check-In fallback."
      );
      setCameraActive(false);
    }
  };

  useEffect(() => {
    return () => stopCameraScanner();
  }, []);

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((r) => {
      const matchesEvent = regEventFilter === "All" || r.eventId === regEventFilter;
      const q = regSearch.toLowerCase();
      const matchesQuery =
        r.studentName.toLowerCase().includes(q) ||
        r.studentId.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q);
      return matchesEvent && matchesQuery;
    });
  }, [registrations, regEventFilter, regSearch]);

  // ============================================================================
  // MODULE 3 STATE & HANDLERS: CLUBS, DEPARTMENTS, ORGANIZERS, VOLUNTEERS, TASKS
  // ============================================================================
  const [clubForm, setClubForm] = useState({
    id: "",
    name: "",
    department: "CSE",
    president: "",
    advisor: "",
    members: 50,
    description: "",
  });
  const [editingClubId, setEditingClubId] = useState(null);

  const [deptForm, setDeptForm] = useState({ code: "", name: "", head: "", students: 500 });
  const [orgForm, setOrgForm] = useState({ name: "", role: "Event Coordinator", department: "CSE", club: INITIAL_CLUBS[0].name, email: "" });
  const [volForm, setVolForm] = useState({ name: "", studentId: "", department: "CSE", assignedEventId: INITIAL_EVENTS[0].id, role: "Gate & QR Check-In" });
  const [taskForm, setTaskForm] = useState({ title: "", eventId: INITIAL_EVENTS[0].id, assignee: INITIAL_ORGANIZERS[0].name, priority: "Medium", dueDate: "2026-12-15" });

  const handleSaveClub = (e) => {
    e.preventDefault();
    if (!clubForm.name.trim() || !clubForm.president.trim()) {
      addToast("Club name and president are required.", "error");
      return;
    }
    if (editingClubId) {
      setClubs((prev) =>
        prev.map((c) => (c.id === editingClubId ? { ...c, ...clubForm, members: Number(clubForm.members) } : c))
      );
      addToast(`Updated ${clubForm.name}.`);
      setEditingClubId(null);
    } else {
      const newClub = {
        ...clubForm,
        id: `CLUB-${Date.now().toString().slice(-4)}`,
        members: Number(clubForm.members) || 25,
        status: "Active",
      };
      setClubs((prev) => [...prev, newClub]);
      addToast(`Added club: ${newClub.name}`);
    }
    setClubForm({ id: "", name: "", department: "CSE", president: "", advisor: "", members: 50, description: "" });
  };

  const handleAddDepartment = (e) => {
    e.preventDefault();
    if (!deptForm.code.trim() || !deptForm.name.trim()) {
      addToast("Department code and name are required.", "error");
      return;
    }
    const newDept = {
      id: `DEPT-${deptForm.code.toUpperCase()}`,
      code: deptForm.code.toUpperCase(),
      name: deptForm.name.trim(),
      head: deptForm.head.trim() || "TBD",
      students: Number(deptForm.students) || 300,
    };
    setDepartments((prev) => [...prev, newDept]);
    setDeptForm({ code: "", name: "", head: "", students: 500 });
    addToast(`Department ${newDept.code} added.`);
  };

  const handleAddOrganizer = (e) => {
    e.preventDefault();
    if (!orgForm.name.trim() || !orgForm.email.trim()) {
      addToast("Organizer name and email are required.", "error");
      return;
    }
    setOrganizers((prev) => [
      ...prev,
      { id: `ORG-${Date.now().toString().slice(-3)}`, ...orgForm },
    ]);
    setOrgForm({ name: "", role: "Event Coordinator", department: "CSE", club: clubs[0]?.name || "", email: "" });
    addToast(`Assigned organizer ${orgForm.name}.`);
  };

  const handleAddVolunteer = (e) => {
    e.preventDefault();
    if (!volForm.name.trim() || !volForm.studentId.trim()) {
      addToast("Volunteer name and BUBT Student ID are required.", "error");
      return;
    }
    setVolunteers((prev) => [
      ...prev,
      { id: `VOL-${Date.now().toString().slice(-3)}`, ...volForm },
    ]);
    setVolForm({ name: "", studentId: "", department: "CSE", assignedEventId: events[0]?.id || "", role: "Gate & QR Check-In" });
    addToast(`Added volunteer ${volForm.name}.`);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskForm.title.trim()) {
      addToast("Task description is required.", "error");
      return;
    }
    setTasks((prev) => [
      {
        id: `TSK-${Date.now().toString().slice(-3)}`,
        ...taskForm,
        status: "Pending",
      },
      ...prev,
    ]);
    setTaskForm({ title: "", eventId: events[0]?.id || "", assignee: organizers[0]?.name || "", priority: "Medium", dueDate: "2026-12-15" });
    addToast("Event task created & assigned.");
  };

  const handleTaskStatusCycle = (taskId, nextStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t)));
    addToast(`Task updated to ${nextStatus}.`, "info");
  };

  // ============================================================================
  // MODULE 4 STATE & HANDLERS: NOTIFICATIONS & EMAIL DISPATCH DEMO
  // ============================================================================
  const [notifForm, setNotifForm] = useState({
    title: "",
    message: "",
    type: "Department Notice",
    target: "All Departments",
    queueEmail: false,
    emailRecipient: "students@bubt.edu.bd",
  });
  const [emailOutboxQueue, setEmailOutboxQueue] = useState([]);

  const handleSendAnnouncement = (e) => {
    e.preventDefault();
    if (!notifForm.title.trim() || !notifForm.message.trim()) {
      addToast("Notification title and message are required.", "error");
      return;
    }
    const timestamp = new Date().toISOString().slice(0, 16).replace("T", " ");
    const newNotif = {
      id: `NOT-${Date.now()}`,
      title: notifForm.title.trim(),
      message: notifForm.message.trim(),
      type: notifForm.type,
      target: notifForm.target,
      timestamp,
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);

    if (notifForm.queueEmail) {
      setEmailOutboxQueue((prev) => [
        {
          id: `MAIL-${Date.now().toString().slice(-4)}`,
          to: notifForm.emailRecipient || "all-students@bubt.edu.bd",
          subject: `[BUBT Events] ${newNotif.title}`,
          status: "Pending SMTP Config (Local Demo Queue)",
          createdAt: timestamp,
        },
        ...prev,
      ]);
      addToast("In-app alert published & email queued in Local Demo Outbox (no live SMTP connected).", "info");
    } else {
      addToast("Announcement published to Notification Center.");
    }

    setNotifForm({
      title: "",
      message: "",
      type: "Department Notice",
      target: "All Departments",
      queueEmail: false,
      emailRecipient: "students@bubt.edu.bd",
    });
  };

  // ============================================================================
  // MODULE 5 STATE & HANDLERS: ANALYTICS, FEEDBACK & PRINT/PDF REPORT
  // ============================================================================
  const [analyticsDateFrom, setAnalyticsDateFrom] = useState("2026-11-01");
  const [analyticsDateTo, setAnalyticsDateTo] = useState("2026-12-31");
  const [feedbackForm, setFeedbackForm] = useState({
    eventId: INITIAL_EVENTS[3].id,
    studentName: "Afsana Mimi",
    studentId: "22234103001",
    rating: 5,
    comment: "",
  });

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!feedbackForm.comment.trim() || !feedbackForm.studentName.trim()) {
      addToast("Please write a comment and your name before submitting feedback.", "error");
      return;
    }
    const newFb = {
      id: `FB-${Date.now().toString().slice(-4)}`,
      ...feedbackForm,
      rating: Number(feedbackForm.rating),
      date: new Date().toISOString().slice(0, 10),
    };
    setFeedbacks((prev) => [newFb, ...prev]);
    setFeedbackForm((prev) => ({ ...prev, comment: "", rating: 5 }));
    addToast("Thank you! Your event rating and feedback have been recorded.");
  };

  const analyticsData = useMemo(() => {
    const filteredEvs = events.filter(
      (ev) => ev.date >= analyticsDateFrom && ev.date <= analyticsDateTo
    );
    const filteredEvIds = new Set(filteredEvs.map((e) => e.id));

    const eventBreakdown = filteredEvs.map((ev) => {
      const evRegs = registrations.filter((r) => r.eventId === ev.id && r.status === "Confirmed");
      const attended = evRegs.filter((r) => r.attended).length;
      const evFeedbacks = feedbacks.filter((f) => f.eventId === ev.id);
      const avgRating =
        evFeedbacks.length > 0
          ? (evFeedbacks.reduce((sum, f) => sum + f.rating, 0) / evFeedbacks.length).toFixed(1)
          : "N/A";
      return {
        ...ev,
        registeredCount: evRegs.length,
        attendedCount: attended,
        attendanceRate: evRegs.length > 0 ? Math.round((attended / evRegs.length) * 100) : 0,
        avgRating,
        feedbackCount: evFeedbacks.length,
      };
    });

    const deptBreakdown = departments.map((d) => {
      const deptRegs = registrations.filter(
        (r) => r.department === d.code && r.status === "Confirmed" && filteredEvIds.has(r.eventId)
      );
      const deptAttended = deptRegs.filter((r) => r.attended).length;
      return {
        code: d.code,
        name: d.name,
        registrations: deptRegs.length,
        attended: deptAttended,
      };
    });

    const categoryBreakdown = CATEGORIES.map((cat) => ({
      category: cat,
      count: filteredEvs.filter((e) => e.category === cat).length,
    })).filter((c) => c.count > 0);

    const topEvents = [...eventBreakdown]
      .sort((a, b) => b.registeredCount - a.registeredCount)
      .slice(0, 5);

    return {
      eventBreakdown,
      deptBreakdown,
      categoryBreakdown,
      topEvents,
    };
  }, [events, registrations, departments, feedbacks, analyticsDateFrom, analyticsDateTo]);

  const handleExportCSVReport = () => {
    const headers = ["Event ID", "Event Name", "Category", "Date", "Venue", "Status", "Capacity", "Confirmed Registrations", "Checked-In Attendance", "Attendance %", "Avg Rating"];
    const rows = analyticsData.eventBreakdown.map((ev) => [
      ev.id,
      `"${ev.name.replace(/"/g, '""')}"`,
      ev.category,
      ev.date,
      `"${ev.venue.replace(/"/g, '""')}"`,
      ev.status,
      ev.capacity,
      ev.registeredCount,
      ev.attendedCount,
      `${ev.attendanceRate}%`,
      ev.avgRating,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `BUBT_Event_Analytics_${analyticsDateFrom}_to_${analyticsDateTo}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast("Downloaded CSV Analytics Report.");
  };

  const handlePrintPDFReport = () => {
    addToast("Opening browser Print / Save as PDF dialog...", "info");
    setTimeout(() => {
      if (typeof window !== "undefined") window.print();
    }, 300);
  };

  // ============================================================================
  // NAVIGATION MENU CONFIGURATION
  // ============================================================================
  const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "events", label: "All Events", icon: Calendar, badge: events.length },
    { id: "create-event", label: editingEventId ? "Edit Event" : "Create Event", icon: PlusCircle },
    { id: "registration", label: "Online Registration", icon: UserPlus },
    { id: "qr-attendance", label: "QR Attendance", icon: QrCode },
    { id: "clubs-depts", label: "Clubs & Departments", icon: Building2 },
    { id: "organizers-volunteers", label: "Organizers & Volunteers", icon: Users },
    { id: "tasks", label: "Task Management", icon: CheckSquare },
    { id: "notifications", label: "Notifications", icon: Bell, badge: stats.unreadNotifications },
    { id: "analytics", label: "Analytics & Reports", icon: BarChart3 },
    { id: "student-portal", label: "Student Portal", icon: GraduationCap },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const allowedNavItems = NAV_ITEMS.filter((item) =>
    ROLE_CONFIG[currentRole]?.allowedTabs.includes(item.id)
  );

  // Theme helper classes
  const bgMain = darkMode
    ? "bg-slate-950 text-slate-100"
    : "bg-gradient-to-br from-slate-50 via-indigo-50/40 to-violet-50/40 text-slate-900";
  const cardSurface = darkMode
    ? "bg-slate-900/80 border-slate-800 backdrop-blur-xl"
    : "bg-white/85 border-slate-200/80 backdrop-blur-xl shadow-sm";
  const inputSurface = darkMode
    ? "bg-slate-800/90 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-indigo-500"
    : "bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-indigo-600";
  const subText = darkMode ? "text-slate-400" : "text-slate-500";

  // Hydration Skeleton
  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 animate-pulse flex items-center justify-center font-bold text-xl">
            B
          </div>
          <p className="text-sm text-slate-300 font-medium tracking-wide">
            Initializing BUBT Event Management System...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bgMain} overflow-x-hidden`}>
      {/* Inline Keyframe Animations */}
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-panel {
          animation: fadeSlideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; color: black !important; }
        }
      `}</style>

      {/* TOAST NOTIFICATIONS */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0 no-print">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium transition-all animate-panel ${
              toast.type === "error"
                ? "bg-rose-950/95 border-rose-700 text-rose-100"
                : toast.type === "warning"
                ? "bg-amber-950/95 border-amber-700 text-amber-100"
                : toast.type === "info"
                ? "bg-indigo-950/95 border-indigo-700 text-indigo-100"
                : "bg-slate-900/95 border-emerald-600/60 text-white"
            }`}
          >
            {toast.type === "error" ? (
              <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : toast.type === "warning" ? (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span className="flex-1">{toast.message}</span>
          </div>
        ))}
      </div>

      {/* MOBILE SIDEBAR DRAWER OVERLAY */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden no-print"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-72 transition-transform duration-300 ease-out border-r no-print flex flex-col ${
          darkMode
            ? "bg-slate-900/95 border-slate-800"
            : "bg-gradient-to-b from-[#0B132B] via-[#131E42] to-[#1B1F4B] text-white border-indigo-950"
        } ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Brand Header */}
        <div className="p-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-indigo-500/30">
              B
            </div>
            <div>
              <h1 className="font-bold text-base tracking-tight text-white leading-tight">
                BUBT EMS
              </h1>
              <p className="text-[11px] text-indigo-200/80 font-medium">
                Bangladesh Univ. of Business & Tech
              </p>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Active Demo Role Pill */}
        <div className="px-4 py-3 border-b border-white/10 bg-white/5">
          <div className="flex items-center justify-between text-[11px] text-indigo-200 mb-1.5">
            <span className="uppercase tracking-wider font-semibold">Demo Role Switcher</span>
            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200 text-[10px]">
              Frontend Demo
            </span>
          </div>
          <select
            value={currentRole}
            onChange={(e) => handleRoleChange(e.target.value)}
            className="w-full rounded-lg bg-slate-900/90 border border-indigo-400/30 text-white text-xs font-semibold px-2.5 py-2 focus:outline-none focus:border-indigo-400"
          >
            {Object.keys(ROLE_CONFIG).map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {allowedNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === "create-event" && activeTab !== "create-event") {
                    setEditingEventId(null);
                    setEventForm(emptyEventForm);
                  }
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-950/50"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-indigo-300"}`} />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${
                      isActive ? "bg-white/20 text-white" : "bg-indigo-500/30 text-indigo-200"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Disclaimer */}
        <div className="p-4 border-t border-white/10 text-[11px] text-indigo-200/75 space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-indigo-200">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Local Demo Environment</span>
          </div>
          <p className="leading-relaxed">
            Preloaded with BUBT demonstration records stored in browser localStorage.
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT SHELL */}
      <div className="lg:pl-72 flex flex-col min-h-screen">
        {/* TOP HEADER BAR */}
        <header
          className={`sticky top-0 z-30 border-b px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 no-print ${
            darkMode
              ? "bg-slate-950/85 border-slate-800 backdrop-blur-xl"
              : "bg-white/80 border-slate-200/80 backdrop-blur-xl"
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`lg:hidden p-2 rounded-xl border ${
                darkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-100"
              }`}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                  {NAV_ITEMS.find((n) => n.id === activeTab)?.label || "Dashboard"}
                </h2>
                <span className={`hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${ROLE_CONFIG[currentRole].badge}`}>
                  {currentRole}
                </span>
              </div>
              <p className={`text-xs hidden md:block ${subText}`}>
                Rupnagar R/A, Mirpur-2, Dhaka • Academic Session 2026 • Demo Mode
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Notifications Button */}
            <button
              onClick={() => setActiveTab("notifications")}
              className={`relative p-2.5 rounded-xl border transition ${
                darkMode
                  ? "border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-200"
                  : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
              }`}
              title="Notification Center"
            >
              <Bell className="w-4 h-4" />
              {stats.unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {stats.unreadNotifications}
                </span>
              )}
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDarkMode((d) => !d)}
              className={`p-2.5 rounded-xl border transition ${
                darkMode
                  ? "border-slate-800 bg-slate-900 hover:bg-slate-800 text-amber-400"
                  : "border-slate-200 bg-white hover:bg-slate-50 text-indigo-700"
              }`}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Quick Action CTA */}
            {currentRole !== "Student" ? (
              <button
                onClick={() => {
                  setEditingEventId(null);
                  setEventForm(emptyEventForm);
                  setActiveTab("create-event");
                }}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold shadow-md shadow-indigo-500/25 transition"
              >
                <PlusCircle className="w-4 h-4" />
                <span>New Event</span>
              </button>
            ) : (
              <button
                onClick={() => setActiveTab("registration")}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-semibold shadow-md transition"
              >
                <Ticket className="w-4 h-4" />
                <span>Register Now</span>
              </button>
            )}
          </div>
        </header>

        {/* ROLE DEMO BANNER */}
        <div
          className={`px-4 sm:px-6 py-2 text-xs border-b flex flex-wrap items-center justify-between gap-2 no-print ${
            darkMode
              ? "bg-indigo-950/40 border-indigo-900/50 text-indigo-200"
              : "bg-indigo-50/90 border-indigo-100 text-indigo-900"
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span>
              <strong>Active Demo Role ({currentRole}):</strong> {ROLE_CONFIG[currentRole].description}
            </span>
          </span>
          <span className="text-[11px] opacity-80">
            Note: Role switcher is a frontend UI demonstration, not production SSO authentication.
          </span>
        </div>

        {/* MAIN PAGE VIEWPORT */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto animate-panel">
          {/* ================================================================
              VIEW 1: MAIN DASHBOARD
          ================================================================ */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* 8 KPI Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Events", value: stats.totalEvents, sub: "All university & club events", icon: Calendar, accent: "from-indigo-600 to-blue-600" },
                  { label: "Upcoming Events", value: stats.upcomingEvents, sub: "Scheduled & open for booking", icon: Clock, accent: "from-violet-600 to-purple-600" },
                  { label: "Ongoing Events", value: stats.ongoingEvents, sub: "Live campus sessions today", icon: Sparkles, accent: "from-amber-500 to-orange-600" },
                  { label: "Completed Events", value: stats.completedEvents, sub: "Successfully concluded", icon: CheckCircle2, accent: "from-emerald-600 to-teal-600" },
                  { label: "Registered Students", value: stats.totalRegistered, sub: "Confirmed seat bookings", icon: UserPlus, accent: "from-blue-600 to-cyan-600" },
                  { label: "Total Attendance", value: stats.totalAttendance, sub: `${stats.totalRegistered ? Math.round((stats.totalAttendance / stats.totalRegistered) * 100) : 0}% check-in rate`, icon: QrCode, accent: "from-fuchsia-600 to-pink-600" },
                  { label: "Active Clubs", value: stats.activeClubs, sub: "BUBT registered student clubs", icon: Building2, accent: "from-indigo-700 to-slate-800" },
                  { label: "Total Organizers", value: stats.totalOrganizers, sub: "Faculty & student leads", icon: Users, accent: "from-violet-700 to-indigo-900" },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className={`rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${cardSurface}`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className={`text-xs font-semibold uppercase tracking-wider ${subText}`}>
                            {kpi.label}
                          </p>
                          <p className="text-3xl font-extrabold mt-1.5 tracking-tight">
                            {kpi.value}
                          </p>
                          <p className={`text-xs mt-1 ${subText}`}>{kpi.sub}</p>
                        </div>
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${kpi.accent} text-white flex items-center justify-center shadow-md`}>
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Actions Bar */}
              <div className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${cardSurface}`}>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-indigo-500" />
                  <span className="text-sm font-bold">Quick Actions</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentRole !== "Student" && (
                    <button
                      onClick={() => {
                        setEditingEventId(null);
                        setEventForm(emptyEventForm);
                        setActiveTab("create-event");
                      }}
                      className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Create Event
                    </button>
                  )}
                  <button
                    onClick={() => setActiveTab("registration")}
                    className="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center gap-1.5 transition"
                  >
                    <UserPlus className="w-3.5 h-3.5" /> Register Student
                  </button>
                  {currentRole !== "Student" && (
                    <button
                      onClick={() => setActiveTab("qr-attendance")}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <QrCode className="w-3.5 h-3.5" /> Scan QR Check-In
                    </button>
                  )}
                  <button
                    onClick={() => setActiveTab("student-portal")}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
                      darkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    <Ticket className="w-3.5 h-3.5 text-indigo-500" /> View Digital Tickets
                  </button>
                </div>
              </div>

              {/* Dynamic Charts Row (Live computed from current events & registrations) */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart 1: Registrations vs Attendance by Event */}
                <div className={`lg:col-span-2 rounded-2xl border p-5 ${cardSurface}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-base">Registration & Attendance Analytics</h3>
                      <p className={`text-xs ${subText}`}>Live confirmed seats vs verified QR check-ins per event</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Registered
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Attended
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3.5">
                    {events.slice(0, 6).map((ev) => {
                      const regCount = registrations.filter((r) => r.eventId === ev.id && r.status === "Confirmed").length;
                      const attCount = registrations.filter((r) => r.eventId === ev.id && r.status === "Confirmed" && r.attended).length;
                      const maxRef = Math.max(ev.capacity, 20);
                      const regPct = Math.min(100, Math.round((regCount / maxRef) * 100));
                      const attPct = Math.min(100, Math.round((attCount / maxRef) * 100));
                      return (
                        <div key={ev.id} className="space-y-1">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="truncate max-w-[65%]">{ev.name}</span>
                            <span className={subText}>
                              {regCount} reg / {attCount} attended (Cap {ev.capacity})
                            </span>
                          </div>
                          <div className={`w-full h-3 rounded-full overflow-hidden flex ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                            <div
                              className="bg-emerald-500 h-full transition-all duration-500"
                              style={{ width: `${attPct}%` }}
                              title={`Attended: ${attCount}`}
                            />
                            <div
                              className="bg-indigo-500 h-full transition-all duration-500"
                              style={{ width: `${Math.max(0, regPct - attPct)}%` }}
                              title={`Registered (Not yet checked in): ${regCount - attCount}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Chart 2: Event Category Distribution */}
                <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                  <h3 className="font-bold text-base">Event Category Distribution</h3>
                  <p className={`text-xs mb-4 ${subText}`}>Breakdown across BUBT event domains</p>
                  <div className="space-y-3">
                    {CATEGORIES.map((cat) => {
                      const count = events.filter((e) => e.category === cat).length;
                      const pct = events.length > 0 ? Math.round((count / events.length) * 100) : 0;
                      return (
                        <div key={cat} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-semibold">{cat}</span>
                            <span className={subText}>{count} ({pct}%)</span>
                          </div>
                          <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom 3-Column Operational Feed: Upcoming Events, Recent Registrations, Recent Activities */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Upcoming Events */}
                <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-base">Upcoming & Live Events</h3>
                    <button
                      onClick={() => setActiveTab("events")}
                      className="text-xs font-semibold text-indigo-500 hover:underline flex items-center gap-0.5"
                    >
                      View all <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {events
                      .filter((e) => e.status === "Upcoming" || e.status === "Ongoing")
                      .slice(0, 4)
                      .map((ev) => (
                        <div
                          key={ev.id}
                          onClick={() => setSelectedEventModal(ev)}
                          className={`p-3 rounded-xl border cursor-pointer transition hover:border-indigo-500 ${
                            darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50/80 border-slate-200/70"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-500">
                              {ev.category}
                            </span>
                            <span
                              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                                ev.status === "Ongoing"
                                  ? "bg-amber-500/20 text-amber-500"
                                  : "bg-emerald-500/15 text-emerald-500"
                              }`}
                            >
                              {ev.status}
                            </span>
                          </div>
                          <p className="font-semibold text-sm line-clamp-1">{ev.name}</p>
                          <p className={`text-xs mt-1 flex items-center gap-2 ${subText}`}>
                            <span>{ev.date}</span> • <span className="truncate">{ev.venue}</span>
                          </p>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Recent Registrations */}
                <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-base">Recent Registrations</h3>
                    <button
                      onClick={() => setActiveTab("registration")}
                      className="text-xs font-semibold text-indigo-500 hover:underline flex items-center gap-0.5"
                    >
                      Manage <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {registrations.slice(0, 5).map((reg) => {
                      const ev = events.find((e) => e.id === reg.eventId);
                      return (
                        <div
                          key={reg.id}
                          className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                            darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50/80 border-slate-200/70"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold truncate">{reg.studentName}</p>
                            <p className={`text-xs truncate ${subText}`}>
                              {reg.studentId} ({reg.department}) • {ev?.name || reg.eventId}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                              reg.attended
                                ? "bg-emerald-500/20 text-emerald-500"
                                : reg.status === "Cancelled"
                                ? "bg-rose-500/20 text-rose-500"
                                : "bg-indigo-500/15 text-indigo-500"
                            }`}
                          >
                            {reg.attended ? "Present" : reg.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent Activities & Notifications */}
                <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-base">Recent Campus Activity</h3>
                    <button
                      onClick={() => setActiveTab("notifications")}
                      className="text-xs font-semibold text-indigo-500 hover:underline flex items-center gap-0.5"
                    >
                      Alerts <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {notifications.slice(0, 4).map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 rounded-xl border ${
                          darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50/80 border-slate-200/70"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[11px] font-semibold text-violet-500">{n.type}</span>
                          <span className={`text-[10px] ${subText}`}>{n.timestamp}</span>
                        </div>
                        <p className="text-xs font-bold">{n.title}</p>
                        <p className={`text-xs mt-0.5 line-clamp-2 ${subText}`}>{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 2: ALL EVENTS (SEARCH, FILTER, CARD/LIST VIEW, APPROVALS)
          ================================================================ */}
          {activeTab === "events" && (
            <div className="space-y-6">
              {/* Filter & Search Toolbar */}
              <div className={`rounded-2xl border p-4 space-y-4 ${cardSurface}`}>
                <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                  <div className="relative flex-1">
                    <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${subText}`} />
                    <input
                      type="text"
                      value={eventSearch}
                      onChange={(e) => setEventSearch(e.target.value)}
                      placeholder="Search events by title, venue, or organizing club..."
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={eventCategoryFilter}
                      onChange={(e) => setEventCategoryFilter(e.target.value)}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-semibold ${inputSurface}`}
                    >
                      <option value="All">All Categories</option>
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <select
                      value={eventStatusFilter}
                      onChange={(e) => setEventStatusFilter(e.target.value)}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-semibold ${inputSurface}`}
                    >
                      <option value="All">All Statuses</option>
                      {EVENT_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {currentRole !== "Student" && (
                      <select
                        value={eventApprovalFilter}
                        onChange={(e) => setEventApprovalFilter(e.target.value)}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-semibold ${inputSurface}`}
                      >
                        <option value="All">All Approvals</option>
                        <option value="Approved">Approved</option>
                        <option value="Pending">Pending Approval</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    )}
                    <div className={`inline-flex rounded-xl border p-1 ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-slate-100"}`}>
                      <button
                        onClick={() => setEventViewMode("grid")}
                        className={`p-1.5 rounded-lg ${eventViewMode === "grid" ? "bg-indigo-600 text-white" : subText}`}
                        title="Card Grid View"
                      >
                        <Grid className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEventViewMode("list")}
                        className={`p-1.5 rounded-lg ${eventViewMode === "list" ? "bg-indigo-600 text-white" : subText}`}
                        title="Table List View"
                      >
                        <ListIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Empty State */}
              {filteredEvents.length === 0 ? (
                <div className={`rounded-2xl border p-12 text-center ${cardSurface}`}>
                  <Calendar className="w-12 h-12 mx-auto text-indigo-400 mb-3" />
                  <h3 className="text-lg font-bold">No matching events found</h3>
                  <p className={`text-sm mt-1 ${subText}`}>
                    Try adjusting your search query or clearing category/status filters.
                  </p>
                  <button
                    onClick={() => {
                      setEventSearch("");
                      setEventCategoryFilter("All");
                      setEventStatusFilter("All");
                      setEventApprovalFilter("All");
                    }}
                    className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : eventViewMode === "grid" ? (
                /* CARD GRID VIEW */
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredEvents.map((ev) => {
                    const regCount = registrations.filter(
                      (r) => r.eventId === ev.id && r.status === "Confirmed"
                    ).length;
                    const seatsLeft = Math.max(0, ev.capacity - regCount);
                    return (
                      <div
                        key={ev.id}
                        className={`rounded-2xl border overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${cardSurface}`}
                      >
                        {/* Poster Header */}
                        <div className={`relative h-40 bg-gradient-to-br ${ev.gradient || "from-indigo-700 to-slate-900"} p-4 flex flex-col justify-between text-white`}>
                          {ev.posterUrl && (
                            <img
                              src={ev.posterUrl}
                              alt={ev.name}
                              className="absolute inset-0 w-full h-full object-cover opacity-65"
                            />
                          )}
                          <div className="relative z-10 flex items-center justify-between gap-2">
                            <span className="px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-md text-xs font-semibold">
                              {ev.category}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                  ev.approvalStatus === "Approved"
                                    ? "bg-emerald-500/90 text-white"
                                    : ev.approvalStatus === "Rejected"
                                    ? "bg-rose-500/90 text-white"
                                    : "bg-amber-500/90 text-slate-950"
                                }`}
                              >
                                {ev.approvalStatus}
                              </span>
                              <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold">
                                {ev.status}
                              </span>
                            </div>
                          </div>
                          <div className="relative z-10">
                            <p className="text-[11px] font-mono text-indigo-200">{ev.id}</p>
                            <h3 className="font-bold text-base leading-snug line-clamp-2">
                              {ev.name}
                            </h3>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2.5">
                            <p className={`text-xs line-clamp-2 ${subText}`}>{ev.description}</p>
                            <div className={`space-y-1.5 text-xs ${subText}`}>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                                <span>{ev.date} • {ev.startTime} – {ev.endTime}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                                <span className="truncate">{ev.venue}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Building2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                                <span className="truncate">{ev.organizer}</span>
                              </div>
                            </div>
                          </div>

                          {/* Capacity Bar */}
                          <div className="space-y-1.5 pt-2 border-t border-slate-200/40 dark:border-slate-800">
                            <div className="flex justify-between text-xs font-semibold">
                              <span>{regCount} / {ev.capacity} Registered</span>
                              <span className={seatsLeft === 0 ? "text-rose-500" : "text-emerald-500"}>
                                {seatsLeft} seats left
                              </span>
                            </div>
                            <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                              <div
                                className="h-full bg-gradient-to-r from-indigo-600 to-violet-600"
                                style={{ width: `${Math.min(100, Math.round((regCount / ev.capacity) * 100))}%` }}
                              />
                            </div>
                          </div>

                          {/* Super Admin Approval Controls */}
                          {currentRole === "Super Admin" && ev.approvalStatus === "Pending" && (
                            <div className="flex items-center gap-2 pt-1">
                              <button
                                onClick={() => handleApprovalAction(ev.id, "Approved")}
                                className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1"
                              >
                                <Check className="w-3.5 h-3.5" /> Approve
                              </button>
                              <button
                                onClick={() => handleApprovalAction(ev.id, "Rejected")}
                                className="flex-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center justify-center gap-1"
                              >
                                <X className="w-3.5 h-3.5" /> Reject
                              </button>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => setSelectedEventModal(ev)}
                              className={`flex-1 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                                darkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-300 hover:bg-slate-100"
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5" /> Details
                            </button>
                            {ev.approvalStatus === "Approved" && (ev.status === "Upcoming" || ev.status === "Ongoing") && (
                              <button
                                onClick={() => {
                                  setRegForm((prev) => ({ ...prev, eventId: ev.id }));
                                  setActiveTab("registration");
                                }}
                                className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                              >
                                <UserPlus className="w-3.5 h-3.5" /> Register
                              </button>
                            )}
                            {currentRole !== "Student" && (
                              <>
                                <button
                                  onClick={() => startEditEvent(ev)}
                                  className={`p-2 rounded-xl border transition ${
                                    darkMode ? "border-slate-700 hover:bg-slate-800 text-indigo-400" : "border-slate-300 hover:bg-slate-100 text-indigo-600"
                                  }`}
                                  title="Edit Event"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => setDeleteConfirmEvent(ev)}
                                  className={`p-2 rounded-xl border transition ${
                                    darkMode ? "border-slate-700 hover:bg-rose-950 text-rose-400" : "border-slate-300 hover:bg-rose-50 text-rose-600"
                                  }`}
                                  title="Delete Event"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* TABLE LIST VIEW */
                <div className={`rounded-2xl border overflow-hidden ${cardSurface}`}>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className={`border-b ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
                          <th className="p-3.5 font-bold">Event</th>
                          <th className="p-3.5 font-bold">Category</th>
                          <th className="p-3.5 font-bold">Date & Time</th>
                          <th className="p-3.5 font-bold">Venue</th>
                          <th className="p-3.5 font-bold">Seats</th>
                          <th className="p-3.5 font-bold">Status</th>
                          <th className="p-3.5 font-bold">Approval</th>
                          <th className="p-3.5 font-bold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/40 dark:divide-slate-800">
                        {filteredEvents.map((ev) => {
                          const regCount = registrations.filter((r) => r.eventId === ev.id && r.status === "Confirmed").length;
                          return (
                            <tr key={ev.id} className={darkMode ? "hover:bg-slate-800/40" : "hover:bg-slate-50/80"}>
                              <td className="p-3.5 font-semibold max-w-xs">
                                <div className="truncate">{ev.name}</div>
                                <div className={`text-[11px] font-normal ${subText}`}>{ev.organizer}</div>
                              </td>
                              <td className="p-3.5">{ev.category}</td>
                              <td className="p-3.5 whitespace-nowrap">{ev.date} ({ev.startTime})</td>
                              <td className="p-3.5 max-w-[180px] truncate">{ev.venue}</td>
                              <td className="p-3.5 whitespace-nowrap font-semibold">{regCount} / {ev.capacity}</td>
                              <td className="p-3.5">{ev.status}</td>
                              <td className="p-3.5">
                                <span
                                  className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
                                    ev.approvalStatus === "Approved"
                                      ? "bg-emerald-500/15 text-emerald-500"
                                      : ev.approvalStatus === "Rejected"
                                      ? "bg-rose-500/15 text-rose-500"
                                      : "bg-amber-500/15 text-amber-500"
                                  }`}
                                >
                                  {ev.approvalStatus}
                                </span>
                              </td>
                              <td className="p-3.5 text-right whitespace-nowrap space-x-1.5">
                                {currentRole === "Super Admin" && ev.approvalStatus === "Pending" && (
                                  <>
                                    <button
                                      onClick={() => handleApprovalAction(ev.id, "Approved")}
                                      className="px-2 py-1 rounded bg-emerald-600 text-white font-semibold"
                                    >
                                      Approve
                                    </button>
                                    <button
                                      onClick={() => handleApprovalAction(ev.id, "Rejected")}
                                      className="px-2 py-1 rounded bg-rose-600 text-white font-semibold"
                                    >
                                      Reject
                                    </button>
                                  </>
                                )}
                                <button
                                  onClick={() => setSelectedEventModal(ev)}
                                  className="px-2.5 py-1 rounded border border-indigo-500/40 text-indigo-500 font-semibold"
                                >
                                  View
                                </button>
                                {currentRole !== "Student" && (
                                  <>
                                    <button
                                      onClick={() => startEditEvent(ev)}
                                      className="px-2.5 py-1 rounded border border-slate-400/40 font-semibold"
                                    >
                                      Edit
                                    </button>
                                    <button
                                      onClick={() => setDeleteConfirmEvent(ev)}
                                      className="px-2.5 py-1 rounded border border-rose-500/40 text-rose-500 font-semibold"
                                    >
                                      Delete
                                    </button>
                                  </>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              VIEW 3: CREATE / EDIT EVENT
          ================================================================ */}
          {activeTab === "create-event" && (
            <div className="max-w-4xl mx-auto">
              <div className={`rounded-2xl border p-6 sm:p-8 ${cardSurface}`}>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/50 dark:border-slate-800">
                  <div>
                    <h3 className="text-xl font-bold">
                      {editingEventId ? `Edit Event (${editingEventId})` : "Create New University Event"}
                    </h3>
                    <p className={`text-xs mt-1 ${subText}`}>
                      {currentRole === "Super Admin"
                        ? "Events created by Super Admin are automatically Approved and published."
                        : "Submitted events enter Pending status until reviewed by Super Admin."}
                    </p>
                  </div>
                  {editingEventId && (
                    <button
                      onClick={() => {
                        setEditingEventId(null);
                        setEventForm(emptyEventForm);
                      }}
                      className="text-xs font-semibold text-rose-500 hover:underline"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                {eventFormError && (
                  <div className="mb-5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-500 text-xs font-semibold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{eventFormError}</span>
                  </div>
                )}

                <form onSubmit={handleSaveEvent} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold mb-1.5">Event Name *</label>
                      <input
                        type="text"
                        value={eventForm.name}
                        onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })}
                        placeholder="e.g., BUBT National Hackathon 2026"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold mb-1.5">Event Description *</label>
                      <textarea
                        rows={3}
                        value={eventForm.description}
                        onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                        placeholder="Provide agenda, eligibility, guest speakers, and key highlights..."
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1.5">Event Date *</label>
                      <input
                        type="date"
                        value={eventForm.date}
                        onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold mb-1.5">Start Time *</label>
                        <input
                          type="time"
                          value={eventForm.startTime}
                          onChange={(e) => setEventForm({ ...eventForm, startTime: e.target.value })}
                          className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1.5">End Time *</label>
                        <input
                          type="time"
                          value={eventForm.endTime}
                          onChange={(e) => setEventForm({ ...eventForm, endTime: e.target.value })}
                          className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1.5">Event Venue *</label>
                      <input
                        type="text"
                        value={eventForm.venue}
                        onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
                        placeholder="e.g., BUBT Auditorium / Building 2 Lab 401"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1.5">Event Category *</label>
                      <select
                        value={eventForm.category}
                        onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1.5">Organizing Club / Department *</label>
                      <select
                        value={eventForm.organizer}
                        onChange={(e) => setEventForm({ ...eventForm, organizer: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                      >
                        {clubs.map((c) => (
                          <option key={c.id} value={c.name}>{c.name}</option>
                        ))}
                        {departments.map((d) => (
                          <option key={d.id} value={`Dept. of ${d.name}`}>Dept. of {d.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold mb-1.5">Seat Capacity *</label>
                        <input
                          type="number"
                          min={5}
                          max={2000}
                          value={eventForm.capacity}
                          onChange={(e) => setEventForm({ ...eventForm, capacity: e.target.value })}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1.5">Event Status *</label>
                        <select
                          value={eventForm.status}
                          onChange={(e) => setEventForm({ ...eventForm, status: e.target.value })}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                        >
                          {EVENT_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Poster Upload with Live Image Preview */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold mb-1.5">Event Poster Image (Optional)</label>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePosterUpload}
                          className={`text-xs file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-500 ${subText}`}
                        />
                        {eventForm.posterUrl && (
                          <div className="relative w-32 h-20 rounded-xl overflow-hidden border border-indigo-500/40">
                            <img src={eventForm.posterUrl} alt="Poster Preview" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setEventForm({ ...eventForm, posterUrl: "" })}
                              className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-0.5"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200/50 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setActiveTab("events")}
                      className={`px-4 py-2.5 rounded-xl border text-xs font-semibold ${
                        darkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/25"
                    >
                      {editingEventId ? "Save Event Changes" : "Publish / Submit Event"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 4: ONLINE REGISTRATION & DIGITAL TICKET GENERATION
          ================================================================ */}
          {activeTab === "registration" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Student Registration Form */}
                <div className={`lg:col-span-5 rounded-2xl border p-6 ${cardSurface}`}>
                  <h3 className="text-lg font-bold">Student Event Registration</h3>
                  <p className={`text-xs mt-1 mb-5 ${subText}`}>
                    Instant digital pass & unique QR code issued upon confirmation. Duplicate Student IDs per event are blocked automatically.
                  </p>

                  {regError && (
                    <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-500 text-xs font-semibold flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{regError}</span>
                    </div>
                  )}

                  <form onSubmit={handleStudentRegister} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Select Approved Event *</label>
                      <select
                        value={regForm.eventId}
                        onChange={(e) => setRegForm({ ...regForm, eventId: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold focus:outline-none ${inputSurface}`}
                      >
                        {events
                          .filter((e) => e.approvalStatus === "Approved" && e.status !== "Cancelled")
                          .map((ev) => {
                            const count = registrations.filter((r) => r.eventId === ev.id && r.status === "Confirmed").length;
                            return (
                              <option key={ev.id} value={ev.id}>
                                {ev.name} ({count}/{ev.capacity} seats)
                              </option>
                            );
                          })}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1">Student Full Name *</label>
                      <input
                        type="text"
                        value={regForm.studentName}
                        onChange={(e) => setRegForm({ ...regForm, studentName: e.target.value })}
                        placeholder="e.g., Tanvir Hasan"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold mb-1">BUBT Student ID *</label>
                        <input
                          type="text"
                          value={regForm.studentId}
                          onChange={(e) => setRegForm({ ...regForm, studentId: e.target.value })}
                          placeholder="e.g., 22234103099"
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">Department *</label>
                        <select
                          value={regForm.department}
                          onChange={(e) => setRegForm({ ...regForm, department: e.target.value })}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                        >
                          {departments.map((d) => (
                            <option key={d.id} value={d.code}>{d.code} — {d.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1">University / Email Address *</label>
                      <input
                        type="email"
                        value={regForm.email}
                        onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                        placeholder="student@bubt.edu.bd"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 transition"
                    >
                      Confirm Registration & Generate QR Ticket
                    </button>
                  </form>
                </div>

                {/* Live Digital Event Ticket Preview */}
                <div className={`lg:col-span-7 rounded-2xl border p-6 flex flex-col justify-between ${cardSurface}`}>
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold">Digital Event Pass & QR Code</h3>
                        <p className={`text-xs ${subText}`}>
                          Present this QR code at the venue gate for instant attendance check-in
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-500 text-xs font-bold">
                        E-Ticket Ready
                      </span>
                    </div>

                    {(() => {
                      const ticketToShow = latestTicket || registrations.find((r) => r.status === "Confirmed");
                      if (!ticketToShow) {
                        return (
                          <div className="p-8 text-center border border-dashed rounded-2xl">
                            <p className={`text-sm ${subText}`}>No active registrations yet. Complete the form to generate a pass.</p>
                          </div>
                        );
                      }
                      const ticketEvent = events.find((e) => e.id === ticketToShow.eventId);
                      return (
                        <div className="rounded-2xl overflow-hidden border border-indigo-500/30 bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#312E81] text-white p-6 shadow-xl">
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="space-y-3 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded bg-indigo-500/40 text-indigo-200 text-[11px] font-bold uppercase tracking-wider">
                                  BUBT Official Pass
                                </span>
                                <span className="text-xs font-mono text-emerald-300 font-bold">
                                  {ticketToShow.status}
                                </span>
                              </div>
                              <h4 className="text-lg sm:text-xl font-extrabold leading-snug">
                                {ticketEvent?.name || ticketToShow.eventId}
                              </h4>
                              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-white/15">
                                <div>
                                  <span className="text-indigo-300 block text-[11px]">Attendee Name</span>
                                  <span className="font-bold">{ticketToShow.studentName}</span>
                                </div>
                                <div>
                                  <span className="text-indigo-300 block text-[11px]">Student ID & Dept</span>
                                  <span className="font-bold">{ticketToShow.studentId} ({ticketToShow.department})</span>
                                </div>
                                <div>
                                  <span className="text-indigo-300 block text-[11px]">Date & Time</span>
                                  <span className="font-semibold">{ticketEvent?.date} • {ticketEvent?.startTime}</span>
                                </div>
                                <div>
                                  <span className="text-indigo-300 block text-[11px]">Venue</span>
                                  <span className="font-semibold">{ticketEvent?.venue}</span>
                                </div>
                              </div>
                            </div>

                            <div className="shrink-0 flex flex-col items-center">
                              <QRCodeGraphic value={ticketToShow.id} size={132} />
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className={subText}>
                      Tip: Copy the Registration ID under the QR code to test check-in in the QR Attendance tab.
                    </span>
                    {latestTicket && (
                      <button
                        onClick={() => {
                          setManualQrInput(latestTicket.id);
                          setActiveTab("qr-attendance");
                        }}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold flex items-center gap-1.5"
                      >
                        <QrCode className="w-3.5 h-3.5" /> Test Scan This Ticket
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Registration Directory Table */}
              <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <h3 className="text-base font-bold">All Event Registrations ({filteredRegistrations.length})</h3>
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={regSearch}
                      onChange={(e) => setRegSearch(e.target.value)}
                      placeholder="Search name, ID, ticket code..."
                      className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                    />
                    <select
                      value={regEventFilter}
                      onChange={(e) => setRegEventFilter(e.target.value)}
                      className={`px-3 py-2 rounded-xl border text-xs font-semibold ${inputSurface}`}
                    >
                      <option value="All">All Events</option>
                      {events.map((ev) => (
                        <option key={ev.id} value={ev.id}>{ev.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className={`border-b ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
                        <th className="p-3 font-bold">Registration ID</th>
                        <th className="p-3 font-bold">Student</th>
                        <th className="p-3 font-bold">Dept</th>
                        <th className="p-3 font-bold">Event</th>
                        <th className="p-3 font-bold">Status</th>
                        <th className="p-3 font-bold">Attendance</th>
                        <th className="p-3 font-bold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/40 dark:divide-slate-800">
                      {filteredRegistrations.map((reg) => {
                        const ev = events.find((e) => e.id === reg.eventId);
                        return (
                          <tr key={reg.id} className={darkMode ? "hover:bg-slate-800/40" : "hover:bg-slate-50/70"}>
                            <td className="p-3 font-mono font-bold text-indigo-500">{reg.id}</td>
                            <td className="p-3">
                              <div className="font-semibold">{reg.studentName}</div>
                              <div className={`text-[11px] ${subText}`}>{reg.studentId}</div>
                            </td>
                            <td className="p-3 font-semibold">{reg.department}</td>
                            <td className="p-3 max-w-xs truncate">{ev?.name || reg.eventId}</td>
                            <td className="p-3">
                              <span
                                className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
                                  reg.status === "Confirmed"
                                    ? "bg-indigo-500/15 text-indigo-500"
                                    : "bg-rose-500/15 text-rose-500"
                                }`}
                              >
                                {reg.status}
                              </span>
                            </td>
                            <td className="p-3">
                              {reg.attended ? (
                                <span className="text-emerald-500 font-bold">
                                  Present ({reg.checkInTime})
                                </span>
                              ) : (
                                <span className={subText}>Absent / Pending</span>
                              )}
                            </td>
                            <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                              <button
                                onClick={() => setLatestTicket(reg)}
                                className="px-2.5 py-1 rounded border border-indigo-500/40 text-indigo-500 font-semibold"
                              >
                                Pass
                              </button>
                              {reg.status === "Confirmed" && !reg.attended && (
                                <button
                                  onClick={() => handleCancelRegistration(reg.id)}
                                  className="px-2.5 py-1 rounded border border-rose-500/40 text-rose-500 font-semibold"
                                >
                                  Cancel
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 5: QR ATTENDANCE SCANNER & ATTENDANCE REPORT
          ================================================================ */}
          {activeTab === "qr-attendance" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Camera & Manual Check-In Terminal */}
                <div className={`lg:col-span-6 rounded-2xl border p-6 space-y-5 ${cardSurface}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold">QR Gate Check-In Terminal</h3>
                      <p className={`text-xs ${subText}`}>
                        Scan student QR passes via camera or enter Registration ID manually
                      </p>
                    </div>
                    {!cameraActive ? (
                      <button
                        onClick={startCameraScanner}
                        className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <Camera className="w-4 h-4" /> Start Camera
                      </button>
                    ) : (
                      <button
                        onClick={stopCameraScanner}
                        className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <X className="w-4 h-4" /> Stop Camera
                      </button>
                    )}
                  </div>

                  {/* Camera Viewport */}
                  <div className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 relative min-h-[210px] flex flex-col items-center justify-center p-4 text-center">
                    {cameraActive ? (
                      <video
                        ref={videoRef}
                        className="w-full max-h-60 object-cover rounded-xl"
                        muted
                        playsInline
                      />
                    ) : (
                      <div className="space-y-2 text-slate-400">
                        <QrCode className="w-12 h-12 mx-auto text-indigo-400 opacity-80" />
                        <p className="text-xs font-medium text-slate-300">Camera Scanner Standby</p>
                        <p className="text-[11px] max-w-xs mx-auto">
                          Click &ldquo;Start Camera&rdquo; to request browser webcam access, or use Manual Registration ID verification below.
                        </p>
                      </div>
                    )}
                    {cameraStatusMessage && (
                      <p className="mt-2 text-[11px] text-amber-300 bg-amber-950/70 px-3 py-1.5 rounded-lg">
                        {cameraStatusMessage}
                      </p>
                    )}
                  </div>

                  {/* Manual Registration ID Entry Fallback */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      processAttendanceCheckIn(manualQrInput);
                    }}
                    className="space-y-2"
                  >
                    <label className="block text-xs font-bold">
                      Manual QR / Registration ID Verification
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={manualQrInput}
                        onChange={(e) => setManualQrInput(e.target.value)}
                        placeholder="e.g., BUBT-REG-1001"
                        className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm font-mono uppercase focus:outline-none ${inputSurface}`}
                      />
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                      >
                        Verify & Check In
                      </button>
                    </div>
                  </form>

                  {/* Quick Test Chips for Pending Registrations */}
                  <div className="pt-2 border-t border-slate-200/50 dark:border-slate-800">
                    <p className={`text-[11px] font-semibold mb-2 ${subText}`}>
                      Quick-Fill Unchecked Demo Tickets:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {registrations
                        .filter((r) => r.status === "Confirmed" && !r.attended)
                        .slice(0, 5)
                        .map((r) => (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => setManualQrInput(r.id)}
                            className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition ${
                              darkMode
                                ? "border-slate-700 bg-slate-800 hover:border-indigo-500"
                                : "border-slate-300 bg-slate-50 hover:border-indigo-500"
                            }`}
                          >
                            {r.id} ({r.studentName.split(" ")[0]})
                          </button>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Live Scan Verification Status & Summary */}
                <div className={`lg:col-span-6 rounded-2xl border p-6 flex flex-col justify-between space-y-5 ${cardSurface}`}>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Last Check-In Verification</h3>
                    <p className={`text-xs mb-4 ${subText}`}>
                      Real-time duplicate prevention & timestamp logging
                    </p>

                    {lastScanResult ? (
                      <div
                        className={`p-5 rounded-2xl border ${
                          lastScanResult.status === "success"
                            ? "bg-emerald-500/10 border-emerald-500/40"
                            : lastScanResult.status === "duplicate"
                            ? "bg-amber-500/10 border-amber-500/40"
                            : "bg-rose-500/10 border-rose-500/40"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 mb-2">
                          {lastScanResult.status === "success" ? (
                            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                          ) : lastScanResult.status === "duplicate" ? (
                            <AlertTriangle className="w-6 h-6 text-amber-500" />
                          ) : (
                            <XCircle className="w-6 h-6 text-rose-500" />
                          )}
                          <h4 className="font-bold text-base">{lastScanResult.title}</h4>
                        </div>
                        <p className="text-xs leading-relaxed">{lastScanResult.detail}</p>
                        {lastScanResult.eventName && (
                          <p className={`text-xs font-semibold mt-2 ${subText}`}>
                            Event: {lastScanResult.eventName}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className={`p-8 rounded-2xl border border-dashed text-center ${darkMode ? "border-slate-800" : "border-slate-300"}`}>
                        <p className={`text-xs ${subText}`}>
                          No check-in performed in this session yet. Scan a QR code or enter a Registration ID to verify attendance.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Attendance Ratio Cards */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className={`p-3.5 rounded-xl border ${darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                      <span className={`text-[11px] font-semibold ${subText}`}>Confirmed</span>
                      <p className="text-2xl font-extrabold mt-0.5">{stats.totalRegistered}</p>
                    </div>
                    <div className={`p-3.5 rounded-xl border ${darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                      <span className="text-[11px] font-semibold text-emerald-500">Present</span>
                      <p className="text-2xl font-extrabold text-emerald-500 mt-0.5">{stats.totalAttendance}</p>
                    </div>
                    <div className={`p-3.5 rounded-xl border ${darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                      <span className="text-[11px] font-semibold text-amber-500">Absent</span>
                      <p className="text-2xl font-extrabold text-amber-500 mt-0.5">
                        {Math.max(0, stats.totalRegistered - stats.totalAttendance)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Event-Wise Present / Absent Attendance Report */}
              <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                <h3 className="text-base font-bold mb-4">Attendance Report by Event</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className={`border-b ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
                        <th className="p-3 font-bold">Event Name</th>
                        <th className="p-3 font-bold">Date</th>
                        <th className="p-3 font-bold">Confirmed</th>
                        <th className="p-3 font-bold">Present</th>
                        <th className="p-3 font-bold">Absent</th>
                        <th className="p-3 font-bold">Turnout %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/40 dark:divide-slate-800">
                      {events.map((ev) => {
                        const conf = registrations.filter((r) => r.eventId === ev.id && r.status === "Confirmed");
                        const pres = conf.filter((r) => r.attended).length;
                        const abs = conf.length - pres;
                        const rate = conf.length > 0 ? Math.round((pres / conf.length) * 100) : 0;
                        return (
                          <tr key={ev.id}>
                            <td className="p-3 font-semibold">{ev.name}</td>
                            <td className="p-3 whitespace-nowrap">{ev.date}</td>
                            <td className="p-3 font-bold">{conf.length}</td>
                            <td className="p-3 font-bold text-emerald-500">{pres}</td>
                            <td className="p-3 font-bold text-amber-500">{abs}</td>
                            <td className="p-3 font-bold">{rate}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 6: CLUBS & DEPARTMENTS MANAGEMENT
          ================================================================ */}
          {activeTab === "clubs-depts" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                {/* Add / Edit Club Form */}
                <div className={`xl:col-span-4 rounded-2xl border p-6 ${cardSurface}`}>
                  <h3 className="text-base font-bold mb-1">
                    {editingClubId ? "Edit BUBT Club" : "Register New BUBT Club"}
                  </h3>
                  <p className={`text-xs mb-4 ${subText}`}>Demonstration club directory management</p>
                  <form onSubmit={handleSaveClub} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Club Name (e.g., BUBT Photography Club)"
                      value={clubForm.name}
                      onChange={(e) => setClubForm({ ...clubForm, name: e.target.value })}
                      className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={clubForm.department}
                        onChange={(e) => setClubForm({ ...clubForm, department: e.target.value })}
                        className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                      >
                        {departments.map((d) => (
                          <option key={d.id} value={d.code}>{d.code}</option>
                        ))}
                      </select>
                      <input
                        type="number"
                        placeholder="Members"
                        value={clubForm.members}
                        onChange={(e) => setClubForm({ ...clubForm, members: e.target.value })}
                        className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Student President & ID"
                      value={clubForm.president}
                      onChange={(e) => setClubForm({ ...clubForm, president: e.target.value })}
                      className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                    />
                    <input
                      type="text"
                      placeholder="Faculty Advisor"
                      value={clubForm.advisor}
                      onChange={(e) => setClubForm({ ...clubForm, advisor: e.target.value })}
                      className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                    />
                    <textarea
                      rows={2}
                      placeholder="Club mission & activities..."
                      value={clubForm.description}
                      onChange={(e) => setClubForm({ ...clubForm, description: e.target.value })}
                      className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                      >
                        {editingClubId ? "Update Club" : "Add Club"}
                      </button>
                      {editingClubId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingClubId(null);
                            setClubForm({ id: "", name: "", department: "CSE", president: "", advisor: "", members: 50, description: "" });
                          }}
                          className="px-3 py-2.5 rounded-xl border text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Clubs List */}
                <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {clubs.map((club) => (
                    <div key={club.id} className={`rounded-2xl border p-5 flex flex-col justify-between ${cardSurface}`}>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-500 text-xs font-bold">
                            {club.department}
                          </span>
                          <span className="text-xs font-semibold text-emerald-500">{club.members} Members</span>
                        </div>
                        <h4 className="font-bold text-base">{club.name}</h4>
                        <p className={`text-xs mt-1.5 ${subText}`}>{club.description}</p>
                        <div className={`mt-3 pt-3 border-t border-slate-200/40 dark:border-slate-800 space-y-1 text-xs ${subText}`}>
                          <p><strong>President:</strong> {club.president}</p>
                          <p><strong>Advisor:</strong> {club.advisor}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-2 mt-4">
                        <button
                          onClick={() => {
                            setEditingClubId(club.id);
                            setClubForm(club);
                          }}
                          className="px-3 py-1.5 rounded-lg border border-indigo-500/40 text-indigo-500 text-xs font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            setClubs((prev) => prev.filter((c) => c.id !== club.id));
                            addToast(`Removed ${club.name}.`, "info");
                          }}
                          className="px-3 py-1.5 rounded-lg border border-rose-500/40 text-rose-500 text-xs font-semibold"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Academic Departments Section */}
              <div className={`rounded-2xl border p-6 ${cardSurface}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                  <div>
                    <h3 className="text-base font-bold">BUBT Academic Departments ({departments.length})</h3>
                    <p className={`text-xs ${subText}`}>Departments linked to event participation & student registration</p>
                  </div>
                  <form onSubmit={handleAddDepartment} className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      placeholder="Code (e.g., ARCH)"
                      value={deptForm.code}
                      onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value })}
                      className={`w-28 px-3 py-2 rounded-xl border text-xs uppercase ${inputSurface}`}
                    />
                    <input
                      type="text"
                      placeholder="Department Full Name"
                      value={deptForm.name}
                      onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
                      className={`w-48 px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                    />
                    <input
                      type="text"
                      placeholder="Department Head"
                      value={deptForm.head}
                      onChange={(e) => setDeptForm({ ...deptForm, head: e.target.value })}
                      className={`w-44 px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold"
                    >
                      + Add Dept
                    </button>
                  </form>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {departments.map((d) => (
                    <div key={d.id} className={`p-4 rounded-xl border ${darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-sm text-indigo-500">{d.code}</span>
                        <span className={`text-[11px] ${subText}`}>{d.students} students</span>
                      </div>
                      <p className="font-bold text-xs mt-1">{d.name}</p>
                      <p className={`text-[11px] mt-1 ${subText}`}>Chair: {d.head}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 7: ORGANIZERS & VOLUNTEERS MANAGEMENT
          ================================================================ */}
          {activeTab === "organizers-volunteers" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Event Organizers Panel */}
              <div className={`rounded-2xl border p-6 space-y-5 ${cardSurface}`}>
                <div>
                  <h3 className="text-base font-bold">Event Organizers ({organizers.length})</h3>
                  <p className={`text-xs ${subText}`}>Faculty conveners and student organizing committee leads</p>
                </div>

                <form onSubmit={handleAddOrganizer} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="Organizer Name"
                    value={orgForm.name}
                    onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })}
                    className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                  />
                  <input
                    type="text"
                    placeholder="Role (e.g., Technical Lead)"
                    value={orgForm.role}
                    onChange={(e) => setOrgForm({ ...orgForm, role: e.target.value })}
                    className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                  />
                  <input
                    type="email"
                    placeholder="BUBT Email"
                    value={orgForm.email}
                    onChange={(e) => setOrgForm({ ...orgForm, email: e.target.value })}
                    className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                  />
                  <select
                    value={orgForm.club}
                    onChange={(e) => setOrgForm({ ...orgForm, club: e.target.value })}
                    className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                  >
                    {clubs.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="sm:col-span-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                  >
                    + Assign Event Organizer
                  </button>
                </form>

                <div className="space-y-2.5">
                  {organizers.map((org) => (
                    <div
                      key={org.id}
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                        darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold">{org.name} <span className="text-indigo-500">({org.role})</span></p>
                        <p className={`text-[11px] ${subText}`}>{org.club} • {org.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          setOrganizers((prev) => prev.filter((o) => o.id !== org.id));
                          addToast(`Removed organizer ${org.name}.`, "info");
                        }}
                        className="text-rose-500 hover:bg-rose-500/10 p-1.5 rounded-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Student Volunteers Panel */}
              <div className={`rounded-2xl border p-6 space-y-5 ${cardSurface}`}>
                <div>
                  <h3 className="text-base font-bold">Student Volunteers ({volunteers.length})</h3>
                  <p className={`text-xs ${subText}`}>On-ground registration, QR gate scanning, and logistics volunteers</p>
                </div>

                <form onSubmit={handleAddVolunteer} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="Volunteer Full Name"
                    value={volForm.name}
                    onChange={(e) => setVolForm({ ...volForm, name: e.target.value })}
                    className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                  />
                  <input
                    type="text"
                    placeholder="Student ID"
                    value={volForm.studentId}
                    onChange={(e) => setVolForm({ ...volForm, studentId: e.target.value })}
                    className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                  />
                  <select
                    value={volForm.assignedEventId}
                    onChange={(e) => setVolForm({ ...volForm, assignedEventId: e.target.value })}
                    className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                  >
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.id}>{ev.name}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Duty (e.g., QR Gate Scanner)"
                    value={volForm.role}
                    onChange={(e) => setVolForm({ ...volForm, role: e.target.value })}
                    className={`px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                  />
                  <button
                    type="submit"
                    className="sm:col-span-2 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold"
                  >
                    + Add Volunteer to Event
                  </button>
                </form>

                <div className="space-y-2.5">
                  {volunteers.map((vol) => {
                    const ev = events.find((e) => e.id === vol.assignedEventId);
                    return (
                      <div
                        key={vol.id}
                        className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                          darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold">
                            {vol.name} <span className={`font-normal ${subText}`}>({vol.studentId})</span>
                          </p>
                          <p className="text-[11px] text-violet-500 font-semibold">{vol.role}</p>
                          <p className={`text-[11px] truncate ${subText}`}>{ev?.name || vol.assignedEventId}</p>
                        </div>
                        <button
                          onClick={() => {
                            setVolunteers((prev) => prev.filter((v) => v.id !== vol.id));
                            addToast(`Removed volunteer ${vol.name}.`, "info");
                          }}
                          className="text-rose-500 hover:bg-rose-500/10 p-1.5 rounded-lg shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 8: TASK MANAGEMENT & RESPONSIBILITY TRACKING
          ================================================================ */}
          {activeTab === "tasks" && (
            <div className="space-y-6">
              {/* Create Task Bar */}
              <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                <h3 className="text-base font-bold mb-3">Assign New Event Task</h3>
                <form onSubmit={handleAddTask} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <input
                    type="text"
                    placeholder="Task title & deliverable..."
                    value={taskForm.title}
                    onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                    className={`lg:col-span-2 px-3 py-2.5 rounded-xl border text-xs ${inputSurface}`}
                  />
                  <select
                    value={taskForm.eventId}
                    onChange={(e) => setTaskForm({ ...taskForm, eventId: e.target.value })}
                    className={`px-3 py-2.5 rounded-xl border text-xs ${inputSurface}`}
                  >
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.id}>{ev.name}</option>
                    ))}
                  </select>
                  <select
                    value={taskForm.assignee}
                    onChange={(e) => setTaskForm({ ...taskForm, assignee: e.target.value })}
                    className={`px-3 py-2.5 rounded-xl border text-xs ${inputSurface}`}
                  >
                    {organizers.map((o) => (
                      <option key={o.id} value={o.name}>{o.name}</option>
                    ))}
                    {volunteers.map((v) => (
                      <option key={v.id} value={v.name}>{v.name} (Vol)</option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                  >
                    + Assign Task
                  </button>
                </form>
              </div>

              {/* 3-Column Kanban Status Board */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {["Pending", "In Progress", "Completed"].map((statusCol) => {
                  const colTasks = tasks.filter((t) => t.status === statusCol);
                  return (
                    <div key={statusCol} className={`rounded-2xl border p-4 space-y-3 ${cardSurface}`}>
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200/40 dark:border-slate-800">
                        <span className="font-bold text-sm">{statusCol}</span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-500/15 text-indigo-500">
                          {colTasks.length}
                        </span>
                      </div>
                      <div className="space-y-3">
                        {colTasks.map((task) => {
                          const ev = events.find((e) => e.id === task.eventId);
                          return (
                            <div
                              key={task.id}
                              className={`p-4 rounded-xl border space-y-2.5 ${
                                darkMode ? "bg-slate-800/60 border-slate-700" : "bg-white border-slate-200 shadow-xs"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                    task.priority === "High"
                                      ? "bg-rose-500/15 text-rose-500"
                                      : "bg-amber-500/15 text-amber-500"
                                  }`}
                                >
                                  {task.priority} Priority
                                </span>
                                <span className={`text-[11px] ${subText}`}>Due {task.dueDate}</span>
                              </div>
                              <p className="text-xs font-bold leading-snug">{task.title}</p>
                              <p className={`text-[11px] truncate ${subText}`}>{ev?.name || task.eventId}</p>
                              <div className="flex items-center justify-between pt-2 border-t border-slate-200/40 dark:border-slate-700">
                                <span className="text-[11px] font-semibold text-indigo-500">
                                  @{task.assignee}
                                </span>
                                <select
                                  value={task.status}
                                  onChange={(e) => handleTaskStatusCycle(task.id, e.target.value)}
                                  className={`text-[11px] font-semibold px-2 py-1 rounded-lg border ${inputSurface}`}
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="In Progress">In Progress</option>
                                  <option value="Completed">Completed</option>
                                </select>
                              </div>
                            </div>
                          );
                        })}
                        {colTasks.length === 0 && (
                          <p className={`text-xs text-center py-6 ${subText}`}>No tasks in {statusCol}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 9: NOTIFICATIONS & ANNOUNCEMENTS CENTER
          ================================================================ */}
          {activeTab === "notifications" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Broadcast Announcement Composer */}
              {currentRole !== "Student" && (
                <div className={`lg:col-span-5 rounded-2xl border p-6 space-y-4 ${cardSurface}`}>
                  <div>
                    <h3 className="text-base font-bold">Publish Campus Announcement</h3>
                    <p className={`text-xs ${subText}`}>
                      Send department-wise, club-wise, or schedule update notifications
                    </p>
                  </div>

                  <form onSubmit={handleSendAnnouncement} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold mb-1">Notification Type</label>
                      <select
                        value={notifForm.type}
                        onChange={(e) => setNotifForm({ ...notifForm, type: e.target.value })}
                        className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                      >
                        <option value="New Event">New Event Notification</option>
                        <option value="Reminder">Event Reminder</option>
                        <option value="Schedule Update">Schedule Update Notification</option>
                        <option value="Cancellation Alert">Event Cancellation Alert</option>
                        <option value="Department Notice">Department-wise Announcement</option>
                        <option value="Club Announcement">Club-wise Announcement</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1">Target Audience</label>
                      <select
                        value={notifForm.target}
                        onChange={(e) => setNotifForm({ ...notifForm, target: e.target.value })}
                        className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                      >
                        <option value="All Departments">All Departments & Students</option>
                        {departments.map((d) => (
                          <option key={d.id} value={d.code}>Department: {d.name} ({d.code})</option>
                        ))}
                        {clubs.map((c) => (
                          <option key={c.id} value={c.name}>Club: {c.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1">Headline *</label>
                      <input
                        type="text"
                        value={notifForm.title}
                        onChange={(e) => setNotifForm({ ...notifForm, title: e.target.value })}
                        placeholder="e.g., Venue Updated to International Conference Hall"
                        className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1">Announcement Message *</label>
                      <textarea
                        rows={3}
                        value={notifForm.message}
                        onChange={(e) => setNotifForm({ ...notifForm, message: e.target.value })}
                        placeholder="Write clear details for students and volunteers..."
                        className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                      />
                    </div>

                    {/* Honest Email Notification Demo Toggle */}
                    <div className={`p-3 rounded-xl border space-y-2 ${darkMode ? "bg-slate-800/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}>
                      <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifForm.queueEmail}
                          onChange={(e) => setNotifForm({ ...notifForm, queueEmail: e.target.checked })}
                          className="rounded text-indigo-600"
                        />
                        <Mail className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Also queue Email Dispatch (Local Demo Mode)</span>
                      </label>
                      {notifForm.queueEmail && (
                        <>
                          <input
                            type="email"
                            value={notifForm.emailRecipient}
                            onChange={(e) => setNotifForm({ ...notifForm, emailRecipient: e.target.value })}
                            placeholder="Recipient email list"
                            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs ${inputSurface}`}
                          />
                          <p className="text-[11px] text-amber-500">
                            No external SMTP/SendGrid provider is connected in this standalone build. Queued emails are logged locally as pending delivery.
                          </p>
                        </>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" /> Publish Notification
                    </button>
                  </form>

                  {/* Local Demo Email Queue Log */}
                  {emailOutboxQueue.length > 0 && (
                    <div className="pt-3 border-t border-slate-200/40 dark:border-slate-800 space-y-2">
                      <p className="text-xs font-bold">Local Email Outbox Log ({emailOutboxQueue.length})</p>
                      {emailOutboxQueue.map((mail) => (
                        <div key={mail.id} className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px]">
                          <p className="font-bold">{mail.subject}</p>
                          <p className={subText}>To: {mail.to} • {mail.status}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* In-App Notification Feed */}
              <div className={`${currentRole !== "Student" ? "lg:col-span-7" : "lg:col-span-12"} rounded-2xl border p-6 space-y-4 ${cardSurface}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold">
                      Notification Center ({stats.unreadNotifications} Unread)
                    </h3>
                    <p className={`text-xs ${subText}`}>Real-time campus alerts, reminders, and schedule updates</p>
                  </div>
                  <button
                    onClick={() => {
                      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
                      addToast("All notifications marked as read.", "info");
                    }}
                    className="px-3 py-1.5 rounded-xl border border-indigo-500/40 text-indigo-500 text-xs font-semibold"
                  >
                    Mark All Read
                  </button>
                </div>

                <div className="space-y-3">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-4 rounded-xl border transition flex items-start justify-between gap-3 ${
                        !n.read
                          ? darkMode
                            ? "bg-indigo-950/30 border-indigo-700/60"
                            : "bg-indigo-50/70 border-indigo-200"
                          : darkMode
                          ? "bg-slate-800/40 border-slate-800"
                          : "bg-white border-slate-200/70"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {!n.read && <span className="w-2 h-2 rounded-full bg-indigo-500" />}
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-violet-500/15 text-violet-500">
                            {n.type}
                          </span>
                          <span className="text-[11px] font-semibold text-indigo-500">
                            Target: {n.target}
                          </span>
                          <span className={`text-[11px] ${subText}`}>{n.timestamp}</span>
                        </div>
                        <h4 className="text-sm font-bold">{n.title}</h4>
                        <p className={`text-xs leading-relaxed ${subText}`}>{n.message}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {!n.read && (
                          <button
                            onClick={() =>
                              setNotifications((prev) =>
                                prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                              )
                            }
                            className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-500/10"
                            title="Mark as Read"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() =>
                            setNotifications((prev) => prev.filter((item) => item.id !== n.id))
                          }
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10"
                          title="Delete Notification"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 10: EVENT ANALYTICS, FEEDBACK & PDF/CSV REPORTS
          ================================================================ */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              {/* Date Filter & Export Controls */}
              <div className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-4 ${cardSurface}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold">Date Range:</span>
                  <input
                    type="date"
                    value={analyticsDateFrom}
                    onChange={(e) => setAnalyticsDateFrom(e.target.value)}
                    className={`px-3 py-1.5 rounded-xl border text-xs ${inputSurface}`}
                  />
                  <span className="text-xs">to</span>
                  <input
                    type="date"
                    value={analyticsDateTo}
                    onChange={(e) => setAnalyticsDateTo(e.target.value)}
                    className={`px-3 py-1.5 rounded-xl border text-xs ${inputSurface}`}
                  />
                </div>
                <div className="flex items-center gap-2 no-print">
                  <button
                    onClick={handleExportCSVReport}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Export CSV Report
                  </button>
                  <button
                    onClick={handlePrintPDFReport}
                    className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                  </button>
                </div>
              </div>

              {/* Department-Wise Participation & Top Performing Events */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Department Participation Chart */}
                <div className={`rounded-2xl border p-6 ${cardSurface}`}>
                  <h3 className="text-base font-bold">Department-Wise Participation</h3>
                  <p className={`text-xs mb-4 ${subText}`}>Registrations & verified attendance across BUBT departments</p>
                  <div className="space-y-3">
                    {analyticsData.deptBreakdown.map((dept) => {
                      const maxReg = Math.max(...analyticsData.deptBreakdown.map((d) => d.registrations), 1);
                      const pct = Math.round((dept.registrations / maxReg) * 100);
                      return (
                        <div key={dept.code} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-bold">{dept.code} — {dept.name}</span>
                            <span className={subText}>{dept.registrations} reg • {dept.attended} present</span>
                          </div>
                          <div className={`w-full h-2.5 rounded-full overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Top Performing Events */}
                <div className={`rounded-2xl border p-6 ${cardSurface}`}>
                  <h3 className="text-base font-bold">Top Performing Events</h3>
                  <p className={`text-xs mb-4 ${subText}`}>Ranked by confirmed student registrations & ratings</p>
                  <div className="space-y-3">
                    {analyticsData.topEvents.map((ev, idx) => (
                      <div
                        key={ev.id}
                        className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                          darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                            #{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate">{ev.name}</p>
                            <p className={`text-[11px] ${subText}`}>
                              {ev.registeredCount} registered • {ev.attendanceRate}% turnout
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-amber-500 font-bold text-xs shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-500" />
                          <span>{ev.avgRating}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Event-Wise Detailed Performance Table */}
              <div className={`rounded-2xl border p-6 ${cardSurface}`}>
                <h3 className="text-base font-bold mb-4">Event-Wise Performance & Rating Report</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className={`border-b ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
                        <th className="p-3 font-bold">Event</th>
                        <th className="p-3 font-bold">Category</th>
                        <th className="p-3 font-bold">Date</th>
                        <th className="p-3 font-bold">Capacity</th>
                        <th className="p-3 font-bold">Registered</th>
                        <th className="p-3 font-bold">Attended</th>
                        <th className="p-3 font-bold">Attendance Rate</th>
                        <th className="p-3 font-bold">Avg Rating</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/40 dark:divide-slate-800">
                      {analyticsData.eventBreakdown.map((ev) => (
                        <tr key={ev.id}>
                          <td className="p-3 font-semibold">{ev.name}</td>
                          <td className="p-3">{ev.category}</td>
                          <td className="p-3 whitespace-nowrap">{ev.date}</td>
                          <td className="p-3">{ev.capacity}</td>
                          <td className="p-3 font-bold text-indigo-500">{ev.registeredCount}</td>
                          <td className="p-3 font-bold text-emerald-500">{ev.attendedCount}</td>
                          <td className="p-3 font-bold">{ev.attendanceRate}%</td>
                          <td className="p-3 font-bold text-amber-500">
                            {ev.avgRating} {ev.feedbackCount > 0 ? `(${ev.feedbackCount})` : ""}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Student Feedback & Reviews Showcase */}
              <div className={`rounded-2xl border p-6 ${cardSurface}`}>
                <h3 className="text-base font-bold mb-4">Verified Student Feedback & Ratings ({feedbacks.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {feedbacks.map((fb) => {
                    const ev = events.find((e) => e.id === fb.eventId);
                    return (
                      <div
                        key={fb.id}
                        className={`p-4 rounded-xl border space-y-2 ${
                          darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-0.5 text-amber-500">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${i < fb.rating ? "fill-amber-500" : "opacity-25"}`}
                              />
                            ))}
                          </div>
                          <span className={`text-[11px] ${subText}`}>{fb.date}</span>
                        </div>
                        <p className="text-xs italic">&ldquo;{fb.comment}&rdquo;</p>
                        <div className="pt-1 border-t border-slate-200/40 dark:border-slate-700">
                          <p className="text-xs font-bold">{fb.studentName} ({fb.studentId})</p>
                          <p className={`text-[11px] truncate ${subText}`}>{ev?.name || fb.eventId}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 11: STUDENT PORTAL (MY TICKETS, HISTORY & FEEDBACK FORM)
          ================================================================ */}
          {activeTab === "student-portal" && (
            <div className="space-y-6">
              {/* Student Profile Switcher for Demo Testing */}
              <div className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${cardSurface}`}>
                <div>
                  <h3 className="text-base font-bold">BUBT Student Self-Service Portal</h3>
                  <p className={`text-xs ${subText}`}>
                    View digital QR passes, cancel eligible upcoming registrations, and submit event ratings
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold">Active Student ID:</span>
                  <select
                    value={activeStudentId}
                    onChange={(e) => setActiveStudentId(e.target.value)}
                    className={`px-3 py-2 rounded-xl border text-xs font-bold ${inputSurface}`}
                  >
                    {Array.from(new Set(registrations.map((r) => r.studentId))).map((sid) => {
                      const st = registrations.find((r) => r.studentId === sid);
                      return (
                        <option key={sid} value={sid}>
                          {st?.studentName} ({sid})
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              {/* Student's Digital Tickets & Registration History */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-4">
                  <h4 className="font-bold text-sm">My Registered Events & Digital Passes</h4>
                  {registrations
                    .filter((r) => r.studentId === activeStudentId)
                    .map((reg) => {
                      const ev = events.find((e) => e.id === reg.eventId);
                      return (
                        <div key={reg.id} className={`rounded-2xl border p-5 flex flex-col sm:flex-row items-center justify-between gap-4 ${cardSurface}`}>
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                  reg.attended
                                    ? "bg-emerald-500/20 text-emerald-500"
                                    : reg.status === "Cancelled"
                                    ? "bg-rose-500/20 text-rose-500"
                                    : "bg-indigo-500/15 text-indigo-500"
                                }`}
                              >
                                {reg.attended ? "Attended" : reg.status}
                              </span>
                              <span className={`text-xs font-mono ${subText}`}>{reg.id}</span>
                            </div>
                            <h5 className="font-bold text-base">{ev?.name || reg.eventId}</h5>
                            <p className={`text-xs ${subText}`}>
                              {ev?.date} • {ev?.startTime} – {ev?.endTime} • {ev?.venue}
                            </p>
                            {reg.status === "Confirmed" && !reg.attended && ev?.status === "Upcoming" && (
                              <button
                                onClick={() => handleCancelRegistration(reg.id)}
                                className="mt-2 px-3 py-1.5 rounded-xl border border-rose-500/40 text-rose-500 text-xs font-semibold hover:bg-rose-500/10"
                              >
                                Cancel Registration
                              </button>
                            )}
                          </div>
                          {reg.status === "Confirmed" && (
                            <div className="shrink-0">
                              <QRCodeGraphic value={reg.id} size={110} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>

                {/* Submit Event Feedback & Star Rating */}
                <div className={`lg:col-span-5 rounded-2xl border p-6 h-fit ${cardSurface}`}>
                  <h4 className="font-bold text-base mb-1">Rate & Review an Event</h4>
                  <p className={`text-xs mb-4 ${subText}`}>
                    Share your experience to help BUBT clubs improve campus events
                  </p>
                  <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Select Event</label>
                      <select
                        value={feedbackForm.eventId}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, eventId: e.target.value })}
                        className={`w-full px-3 py-2.5 rounded-xl border text-xs font-semibold ${inputSurface}`}
                      >
                        {events
                          .filter((e) => e.approvalStatus === "Approved")
                          .map((ev) => (
                            <option key={ev.id} value={ev.id}>{ev.name}</option>
                          ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold mb-1">Your Name</label>
                        <input
                          type="text"
                          value={feedbackForm.studentName}
                          onChange={(e) => setFeedbackForm({ ...feedbackForm, studentName: e.target.value })}
                          className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">Student ID</label>
                        <input
                          type="text"
                          value={feedbackForm.studentId}
                          onChange={(e) => setFeedbackForm({ ...feedbackForm, studentId: e.target.value })}
                          className={`w-full px-3 py-2 rounded-xl border text-xs ${inputSurface}`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1.5">Event Rating (1–5 Stars)</label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <button
                            key={starVal}
                            type="button"
                            onClick={() => setFeedbackForm({ ...feedbackForm, rating: starVal })}
                            className={`p-2 rounded-xl border transition ${
                              feedbackForm.rating >= starVal
                                ? "border-amber-500 bg-amber-500/15 text-amber-500"
                                : darkMode
                                ? "border-slate-700 text-slate-500"
                                : "border-slate-200 text-slate-400"
                            }`}
                          >
                            <Star className={`w-5 h-5 ${feedbackForm.rating >= starVal ? "fill-amber-500" : ""}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1">Your Review *</label>
                      <textarea
                        rows={3}
                        value={feedbackForm.comment}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, comment: e.target.value })}
                        placeholder="What did you enjoy most? Any suggestions for organizers?"
                        className={`w-full px-3 py-2.5 rounded-xl border text-xs ${inputSurface}`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold"
                    >
                      Submit Event Rating
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 12: SYSTEM SETTINGS & DEMO DATA CONTROLS
          ================================================================ */}
          {activeTab === "settings" && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className={`rounded-2xl border p-6 space-y-5 ${cardSurface}`}>
                <div>
                  <h3 className="text-lg font-bold">System Settings & Demonstration Controls</h3>
                  <p className={`text-xs mt-1 ${subText}`}>
                    Configure appearance, active frontend role simulation, and local browser persistence
                  </p>
                </div>

                {/* Theme Preference */}
                <div className="flex items-center justify-between py-3 border-b border-slate-200/40 dark:border-slate-800">
                  <div>
                    <p className="text-sm font-bold">Interface Theme</p>
                    <p className={`text-xs ${subText}`}>Toggle between Navy/Indigo Dark Mode and Daylight SaaS Mode</p>
                  </div>
                  <button
                    onClick={() => setDarkMode((d) => !d)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold flex items-center gap-2"
                  >
                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>{darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
                  </button>
                </div>

                {/* Role Simulation Selector */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 border-b border-slate-200/40 dark:border-slate-800">
                  <div>
                    <p className="text-sm font-bold">Frontend Role Demonstration</p>
                    <p className={`text-xs ${subText}`}>
                      Switch roles to inspect navigation visibility & permission guards (demo only, not backend auth)
                    </p>
                  </div>
                  <select
                    value={currentRole}
                    onChange={(e) => handleRoleChange(e.target.value)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold ${inputSurface}`}
                  >
                    {Object.keys(ROLE_CONFIG).map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                {/* Reset Demo Data */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <div>
                    <p className="text-sm font-bold text-rose-500">Reset Demonstration Database</p>
                    <p className={`text-xs ${subText}`}>
                      Clear localStorage changes and restore the original BUBT events, students, clubs, and notifications
                    </p>
                  </div>
                  <button
                    onClick={handleResetDemoData}
                    className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-2 shrink-0"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Reset Demo Data</span>
                  </button>
                </div>
              </div>

              {/* Architecture Transparency Notice */}
              <div className={`rounded-2xl border p-5 text-xs space-y-2 ${cardSurface}`}>
                <p className="font-bold flex items-center gap-1.5 text-indigo-500">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Production vs. Local Demo Architecture Note</span>
                </p>
                <p className={subText}>
                  This single-file Next.js application persists all state locally in <code>localStorage</code> so every CRUD action, QR check-in, approval workflow, and analytics chart works immediately without external servers. In a production BUBT deployment, role authentication would be enforced via university SSO/JWT middleware, data stored in PostgreSQL/MongoDB, and emails dispatched via an authenticated SMTP gateway.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ====================================================================
          MODAL 1: EVENT DETAILS MODAL
      ==================================================================== */}
      {selectedEventModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 no-print"
          onClick={() => setSelectedEventModal(null)}
        >
          <div
            className={`max-w-xl w-full rounded-2xl border overflow-hidden shadow-2xl animate-panel ${
              darkMode ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`p-6 bg-gradient-to-r ${selectedEventModal.gradient || "from-indigo-700 to-violet-800"} text-white flex items-start justify-between`}>
              <div>
                <span className="px-2.5 py-0.5 rounded bg-white/20 text-xs font-bold">
                  {selectedEventModal.category} • {selectedEventModal.status}
                </span>
                <h3 className="text-xl font-extrabold mt-2">{selectedEventModal.name}</h3>
                <p className="text-xs text-indigo-100 mt-1">Organized by {selectedEventModal.organizer}</p>
              </div>
              <button
                onClick={() => setSelectedEventModal(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-xs">
              <p className="text-sm leading-relaxed">{selectedEventModal.description}</p>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200/40 dark:border-slate-800">
                <div>
                  <span className={subText}>Date & Schedule</span>
                  <p className="font-bold mt-0.5">{selectedEventModal.date} ({selectedEventModal.startTime} – {selectedEventModal.endTime})</p>
                </div>
                <div>
                  <span className={subText}>Campus Venue</span>
                  <p className="font-bold mt-0.5">{selectedEventModal.venue}</p>
                </div>
                <div>
                  <span className={subText}>Approval Status</span>
                  <p className="font-bold mt-0.5">{selectedEventModal.approvalStatus}</p>
                </div>
                <div>
                  <span className={subText}>Seat Capacity</span>
                  <p className="font-bold mt-0.5">
                    {registrations.filter((r) => r.eventId === selectedEventModal.id && r.status === "Confirmed").length} / {selectedEventModal.capacity} Registered
                  </p>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <button
                  onClick={() => setSelectedEventModal(null)}
                  className="px-4 py-2 rounded-xl border border-slate-400/40 font-semibold"
                >
                  Close
                </button>
                {selectedEventModal.approvalStatus === "Approved" && (
                  <button
                    onClick={() => {
                      setRegForm((prev) => ({ ...prev, eventId: selectedEventModal.id }));
                      setSelectedEventModal(null);
                      setActiveTab("registration");
                    }}
                    className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold"
                  >
                    Register for This Event
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 2: DELETE EVENT CONFIRMATION DIALOG
      ==================================================================== */}
      {deleteConfirmEvent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 no-print"
          onClick={() => setDeleteConfirmEvent(null)}
        >
          <div
            className={`max-w-md w-full rounded-2xl border p-6 space-y-4 shadow-2xl animate-panel ${
              darkMode ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-rose-500">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="text-base font-bold">Confirm Event Deletion</h3>
            </div>
            <p className={`text-xs leading-relaxed ${subText}`}>
              Are you sure you want to permanently delete <strong>&ldquo;{deleteConfirmEvent.name}&rdquo;</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirmEvent(null)}
                className="px-4 py-2 rounded-xl border border-slate-400/40 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteEvent(deleteConfirmEvent)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
              >
                Delete Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}