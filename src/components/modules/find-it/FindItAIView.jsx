"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bell,
  User,
  Menu,
  X,
  Sun,
  Moon,
  Plus,
  LayoutDashboard,
  FileWarning,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Clock,
  BarChart3,
  Settings,
  Award,
  QrCode,
  Map,
  AlertTriangle,
  Copy,
  FileText,
  Download,
  Upload,
  Filter,
  Grid,
  List,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Trash2,
  Edit3,
  Eye,
  EyeOff,
  Check,
  XCircle,
  Send,
  RefreshCw,
  Shield,
  HelpCircle,
  ExternalLink,
  Smartphone,
  Laptop,
  Wallet,
  CreditCard,
  BookOpen,
  Briefcase,
  Key,
  Headphones,
  Watch,
  Glasses,
  Package,
  Printer,
  Info,
  SlidersHorizontal,
  ArrowUpRight,
  Users,
  TrendingUp,
  Layers,
  Lock,
  Unlock,
  Star,
  Calendar,
  Building2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
} from "recharts";

// ============================================================================
// 1. CONSTANTS & DEMO DATA (BUBT University Context)
// ============================================================================

const CATEGORIES = [
  "Mobile Phone",
  "Laptop",
  "Wallet",
  "Student ID Card",
  "University ID",
  "Books",
  "Notebook",
  "Bag",
  "Keys",
  "Headphones",
  "Earbuds",
  "Charger",
  "Watch",
  "Glasses",
  "Documents",
  "Accessories",
  "Other",
];

const BUILDINGS = [
  "Building 1 (Main Admin & Academic)",
  "Building 2 (Engineering & Labs)",
  "Building 3 (Business & BBA)",
  "Building 4 (CSE & IT Wing)",
  "Central Library",
  "Student Cafeteria",
  "Main Gate & Plaza",
  "Campus Parking & Common Yard",
];

const URGENCY_LEVELS = ["Low", "Medium", "High", "Emergency"];

const COLORS_LIST = [
  "Black",
  "Silver",
  "Space Gray",
  "White",
  "Blue",
  "Navy",
  "Red",
  "Green",
  "Brown",
  "Gold",
  "Transparent",
  "Other",
];

const CHART_COLORS = [
  "#3b82f6", // Blue
  "#8b5cf6", // Purple
  "#06b6d4", // Cyan
  "#10b981", // Emerald
  "#f59e0b", // Amber
  "#ec4899", // Pink
  "#6366f1", // Indigo
];

// Helper to mask student IDs for privacy (Rule 19)
const maskStudentId = (id) => {
  if (!id || id.length < 5) return "****";
  return `${id.slice(0, 3)}****${id.slice(-3)}`;
};

// SVG Data URIs for reliable, crisp offline-capable item thumbnails
const createPlaceholderSvg = (label, bg1, bg2, iconText) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#g)"/>
    <circle cx="330" cy="50" r="70" fill="rgba(255,255,255,0.08)"/>
    <circle cx="60" cy="240" r="90" fill="rgba(255,255,255,0.06)"/>
    <rect x="155" y="75" width="90" height="70" rx="16" fill="rgba(255,255,255,0.16)"/>
    <text x="200" y="118" font-family="sans-serif" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">${iconText}</text>
    <text x="200" y="185" font-family="sans-serif" font-size="16" font-weight="600" fill="#ffffff" text-anchor="middle">${label}</text>
    <text x="200" y="210" font-family="sans-serif" font-size="11" fill="rgba(255,255,255,0.75)" text-anchor="middle">BUBT Smart Lost &amp; Found</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const INITIAL_LOST_ITEMS = [
  {
    id: "LST-2026-101",
    type: "lost",
    itemName: "MacBook Air M2",
    category: "Laptop",
    brand: "Apple",
    color: "Space Gray",
    date: "2026-11-27",
    time: "14:30",
    location: "Computer Lab 402",
    building: "Building 4 (CSE & IT Wing)",
    floor: "4th Floor",
    classroom: "Room 402",
    description:
      "13-inch MacBook Air in Space Gray inside a dark neoprene sleeve. Left near the back row workstation after Data Structures lab.",
    secretClues: "Has a small BUBT CSE Club sticker on the bottom case and lock screen wallpaper of Cox's Bazar.",
    images: [createPlaceholderSvg("MacBook Air M2", "#1e3a8a", "#4c1d95", "MAC")],
    contactPreference: "In-App Chat Only",
    urgency: "Emergency",
    status: "Potential Match",
    reporterName: "Tanvir Ahmed",
    reporterId: "21225103045",
    department: "CSE",
    intake: "50",
    section: "2",
    createdAt: "2026-11-27T15:10:00Z",
    timeline: [
      { step: "Report Created", date: "Nov 27, 2026 • 03:10 PM", done: true },
      { step: "Report Reviewed", date: "Nov 27, 2026 • 03:15 PM", done: true },
      { step: "Potential Match Found", date: "Nov 28, 2026 • 10:05 AM", done: true },
      { step: "Claim Submitted", date: "Pending", done: false },
      { step: "Verification Started", date: "Pending", done: false },
      { step: "Claim Approved", date: "Pending", done: false },
      { step: "Item Returned", date: "Pending", done: false },
    ],
  },
  {
    id: "LST-2026-102",
    type: "lost",
    itemName: "Sony WH-1000XM5 Headphones",
    category: "Headphones",
    brand: "Sony",
    color: "Black",
    date: "2026-11-26",
    time: "16:15",
    location: "Silent Reading Zone",
    building: "Central Library",
    floor: "3rd Floor",
    classroom: "Reading Table B4",
    description:
      "Matte black wireless noise-canceling headphones with original fabric carrying case and USB-C charging cable inside.",
    secretClues: "Slight scratch on the right earcup hinge; custom EQ named 'Dhaka Commute' in Sony app.",
    images: [createPlaceholderSvg("Sony XM5 Headphones", "#0f172a", "#0e7490", "XM5")],
    contactPreference: "In-App Chat Only",
    urgency: "High",
    status: "Active",
    reporterName: "Nusrat Jahan",
    reporterId: "22234101089",
    department: "BBA",
    intake: "52",
    section: "1",
    createdAt: "2026-11-26T17:00:00Z",
    timeline: [
      { step: "Report Created", date: "Nov 26, 2026 • 05:00 PM", done: true },
      { step: "Report Reviewed", date: "Nov 26, 2026 • 05:12 PM", done: true },
      { step: "Potential Match Found", date: "Pending", done: false },
      { step: "Claim Submitted", date: "Pending", done: false },
      { step: "Item Returned", date: "Pending", done: false },
    ],
  },
  {
    id: "LST-2026-103",
    type: "lost",
    itemName: "BUBT Student ID & Lanyard",
    category: "Student ID Card",
    brand: "BUBT Official",
    color: "Blue",
    date: "2026-11-28",
    time: "11:20",
    location: "Ground Floor Food Counter",
    building: "Student Cafeteria",
    floor: "Ground Floor",
    classroom: "N/A",
    description:
      "Official BUBT Student ID card attached to a navy blue university lanyard with a transparent card holder.",
    secretClues: "Card belongs to EEE Dept, Intake 51, includes a metro rail rapid pass tucked behind the ID.",
    images: [createPlaceholderSvg("BUBT Student ID", "#1d4ed8", "#0284c7", "ID")],
    contactPreference: "Campus Security Desk",
    urgency: "High",
    status: "Claim Submitted",
    reporterName: "Sajid Hasan",
    reporterId: "21235108012",
    department: "EEE",
    intake: "51",
    section: "3",
    createdAt: "2026-11-28T11:45:00Z",
    timeline: [
      { step: "Report Created", date: "Nov 28, 2026 • 11:45 AM", done: true },
      { step: "Report Reviewed", date: "Nov 28, 2026 • 11:50 AM", done: true },
      { step: "Potential Match Found", date: "Nov 28, 2026 • 12:30 PM", done: true },
      { step: "Claim Submitted", date: "Nov 28, 2026 • 01:10 PM", done: true },
      { step: "Verification Started", date: "In Progress", done: false },
      { step: "Item Returned", date: "Pending", done: false },
    ],
  },
  {
    id: "LST-2026-104",
    type: "lost",
    itemName: "Leather Bifold Wallet",
    category: "Wallet",
    brand: "Apex",
    color: "Brown",
    date: "2026-11-24",
    time: "13:05",
    location: "Seminar Hall Corridor",
    building: "Building 1 (Main Admin & Academic)",
    floor: "2nd Floor",
    classroom: "Hall 201",
    description:
      "Dark brown genuine leather wallet containing library card, bank debit card, and small cash.",
    secretClues: "Contains a passport-size photo in the inner flap and a City Bank student card ending in 4419.",
    images: [createPlaceholderSvg("Brown Leather Wallet", "#78350f", "#451a03", "WLT")],
    contactPreference: "In-App Chat Only",
    urgency: "Medium",
    status: "Returned",
    reporterName: "Rafiqul Islam",
    reporterId: "20215103112",
    department: "CSE",
    intake: "48",
    section: "4",
    createdAt: "2026-11-24T14:00:00Z",
    timeline: [
      { step: "Report Created", date: "Nov 24, 2026 • 02:00 PM", done: true },
      { step: "Report Reviewed", date: "Nov 24, 2026 • 02:10 PM", done: true },
      { step: "Potential Match Found", date: "Nov 24, 2026 • 03:00 PM", done: true },
      { step: "Claim Approved", date: "Nov 25, 2026 • 10:30 AM", done: true },
      { step: "Item Returned", date: "Nov 25, 2026 • 12:15 PM", done: true },
    ],
  },
  {
    id: "LST-2026-105",
    type: "lost",
    itemName: "Casio Scientific Calculator fx-991EX",
    category: "Accessories",
    brand: "Casio",
    color: "Black",
    date: "2026-11-28",
    time: "15:40",
    location: "Lecture Room 305",
    building: "Building 2 (Engineering & Labs)",
    floor: "3rd Floor",
    classroom: "Room 305",
    description:
      "Casio ClassWiz fx-991EX scientific calculator with slide-on hard cover.",
    secretClues: "Initials 'M.K.' written with silver marker inside the protective cover.",
    images: [createPlaceholderSvg("Casio fx-991EX", "#312e81", "#1e1b4b", "CALC")],
    contactPreference: "In-App Chat Only",
    urgency: "Low",
    status: "Active",
    reporterName: "Mahmudul Karim",
    reporterId: "23245102033",
    department: "Textile",
    intake: "54",
    section: "1",
    createdAt: "2026-11-28T16:10:00Z",
    timeline: [
      { step: "Report Created", date: "Nov 28, 2026 • 04:10 PM", done: true },
      { step: "Report Reviewed", date: "Nov 28, 2026 • 04:20 PM", done: true },
      { step: "Potential Match Found", date: "Pending", done: false },
    ],
  },
];

const INITIAL_FOUND_ITEMS = [
  {
    id: "FND-2026-201",
    type: "found",
    itemName: "Apple MacBook Air 13-inch",
    category: "Laptop",
    brand: "Apple",
    color: "Space Gray",
    date: "2026-11-27",
    time: "15:00",
    location: "CSE Lab 402",
    building: "Building 4 (CSE & IT Wing)",
    floor: "4th Floor",
    classroom: "Room 402",
    condition: "Excellent - Inside Sleeve",
    description:
      "Found a Space Gray Apple laptop inside a dark sleeve under desk #14 in Room 402. Turned in safely.",
    hiddenVerificationNote: "Bottom sticker says BUBT CSE Club; wallpaper shows beach sunset.",
    storageLocation: "Proctor & Security Office (Building 1, Room 104)",
    images: [createPlaceholderSvg("Found MacBook Air", "#0f766e", "#1e3a8a", "FND")],
    finderContactPreference: "Via Campus Security / In-App Chat",
    finderName: "Farhana Yasmin",
    finderId: "21225103099",
    status: "Matched",
    createdAt: "2026-11-27T15:25:00Z",
  },
  {
    id: "FND-2026-202",
    type: "found",
    itemName: "BUBT Student ID Card (Blue Lanyard)",
    category: "Student ID Card",
    brand: "BUBT Official",
    color: "Blue",
    date: "2026-11-28",
    time: "11:40",
    location: "Cafeteria Seating Area",
    building: "Student Cafeteria",
    floor: "Ground Floor",
    classroom: "N/A",
    condition: "Good",
    description:
      "Found a student ID card with blue university ribbon near the juice corner table.",
    hiddenVerificationNote: "EEE department student ID with an MRT pass inside holder.",
    storageLocation: "Student Affairs Desk, Building 1",
    images: [createPlaceholderSvg("Found BUBT ID Card", "#2563eb", "#4f46e5", "ID")],
    finderContactPreference: "In-App Chat Only",
    finderName: "Ariful Haque",
    finderId: "22235103018",
    status: "Claim Under Review",
    createdAt: "2026-11-28T11:55:00Z",
  },
  {
    id: "FND-2026-203",
    type: "found",
    itemName: "Black Wireless Over-Ear Headphones",
    category: "Headphones",
    brand: "Sony",
    color: "Black",
    date: "2026-11-26",
    time: "17:10",
    location: "Central Library 3rd Floor",
    building: "Central Library",
    floor: "3rd Floor",
    classroom: "Zone B",
    condition: "Like New",
    description:
      "Black Sony over-ear headphones left on a study desk in the quiet zone.",
    hiddenVerificationNote: "Right hinge has tiny scuff; inside black zippered case.",
    storageLocation: "Central Library Circulation Desk",
    images: [createPlaceholderSvg("Found Black Headphones", "#4338ca", "#0e7490", "AUD")],
    finderContactPreference: "Library Desk Handover",
    finderName: "Dr. Kamrul Hasan (Faculty)",
    finderId: "FAC-1092",
    status: "Available",
    createdAt: "2026-11-26T17:20:00Z",
  },
  {
    id: "FND-2026-204",
    type: "found",
    itemName: "Apex Brown Leather Wallet",
    category: "Wallet",
    brand: "Apex",
    color: "Brown",
    date: "2026-11-24",
    time: "13:30",
    location: "Building 1 2nd Floor",
    building: "Building 1 (Main Admin & Academic)",
    floor: "2nd Floor",
    classroom: "Corridor",
    condition: "Good",
    description:
      "Brown leather wallet picked up outside Seminar Hall 201.",
    hiddenVerificationNote: "City Bank card ending 4419 and ID photo inside.",
    storageLocation: "Returned to Owner",
    images: [createPlaceholderSvg("Found Leather Wallet", "#065f46", "#047857", "RET")],
    finderContactPreference: "In-App Chat Only",
    finderName: "Mehedi Hasan",
    finderId: "21224101055",
    status: "Returned",
    createdAt: "2026-11-24T13:45:00Z",
  },
];

const INITIAL_CLAIMS = [
  {
    id: "CLM-2026-501",
    lostItemId: "LST-2026-103",
    foundItemId: "FND-2026-202",
    itemName: "BUBT Student ID & Lanyard",
    claimantName: "Sajid Hasan",
    claimantId: "21235108012",
    submittedAt: "2026-11-28 01:10 PM",
    status: "Under Review",
    verificationAnswers: {
      uniqueMark: "There is an MRT Rapid Pass tucked behind my BUBT ID inside the transparent sleeve.",
      contentsOrSerial: "Department of EEE, Intake 51, Section 3.",
      lastSeenContext: "Dropped it around 11:20 AM while paying at the cafeteria ground counter.",
    },
    evidenceNote: "Attached screenshot of BUBT student portal profile matching Intake 51 EEE.",
    qrCodeToken: "BUBT-CLM-501-VERIFY",
    handoverCompleted: false,
  },
  {
    id: "CLM-2026-500",
    lostItemId: "LST-2026-104",
    foundItemId: "FND-2026-204",
    itemName: "Leather Bifold Wallet",
    claimantName: "Rafiqul Islam",
    claimantId: "20215103112",
    submittedAt: "2026-11-24 03:20 PM",
    status: "Returned",
    verificationAnswers: {
      uniqueMark: "Passport photo inside inner left pocket.",
      contentsOrSerial: "City Bank debit card ending in 4419 and BUBT Library card.",
      lastSeenContext: "Walked past Seminar Hall 201 at 1:05 PM.",
    },
    evidenceNote: "Verified physical NID and bank app card digits at Proctor Office.",
    qrCodeToken: "BUBT-CLM-500-DONE",
    handoverCompleted: true,
    handoverReceipt: {
      receiptNo: "RCP-BUBT-2026-889",
      returnDate: "2026-11-25 12:15 PM",
      finderName: "Mehedi Hasan",
      receiverName: "Rafiqul Islam",
      verifiedBy: "Campus Proctor Desk",
    },
  },
];

const INITIAL_CONVERSATIONS = [
  {
    id: "CHAT-01",
    participantName: "Farhana Yasmin (Finder • FND-2026-201)",
    itemTitle: "MacBook Air M2 Match Discussion",
    unread: 2,
    online: true,
    messages: [
      {
        id: "m1",
        sender: "them",
        text: "Hi! I saw our items matched on Smart Lost & Found Matcher. I deposited the Space Gray MacBook at the Building 1 Security Desk for safety.",
        time: "10:12 AM",
      },
      {
        id: "m2",
        sender: "me",
        text: "Thank you so much! That's a huge relief. I'm submitting my ownership claim right now so the Proctor office can verify the sticker & serial.",
        time: "10:15 AM",
      },
      {
        id: "m3",
        sender: "them",
        text: "Awesome! Let me know once your claim is approved. No rush, it's locked safely with the duty officer.",
        time: "10:16 AM",
      },
    ],
  },
  {
    id: "CHAT-02",
    participantName: "BUBT Proctor & Verification Desk",
    itemTitle: "Claim CLM-2026-501 Verification",
    unread: 0,
    online: true,
    messages: [
      {
        id: "m4",
        sender: "them",
        text: "Hello Sajid, we received your verification answers for the EEE Student ID & MRT pass. Please bring your NID or portal login when collecting from Room 104.",
        time: "01:25 PM",
      },
    ],
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: "N-1",
    title: "High-Confidence AI Match (94%)",
    desc: "Your lost 'MacBook Air M2' matched with Found Report FND-2026-201.",
    time: "12 mins ago",
    unread: true,
    type: "match",
  },
  {
    id: "N-2",
    title: "Claim Under Review",
    desc: "Claim CLM-2026-501 for BUBT Student ID is being verified by Admin.",
    time: "1 hour ago",
    unread: true,
    type: "claim",
  },
  {
    id: "N-3",
    title: "+50 Recovery Points Earned",
    desc: "Community bonus awarded for verified campus reporting.",
    time: "Yesterday",
    unread: false,
    type: "reward",
  },
];

const ANALYTICS_DATA_BY_RANGE = {
  Daily: [
    { name: "Mon", lost: 4, found: 3, recovered: 2 },
    { name: "Tue", lost: 6, found: 5, recovered: 4 },
    { name: "Wed", lost: 3, found: 4, recovered: 3 },
    { name: "Thu", lost: 7, found: 6, recovered: 5 },
    { name: "Fri", lost: 5, found: 4, recovered: 3 },
    { name: "Sat", lost: 8, found: 7, recovered: 6 },
    { name: "Sun", lost: 4, found: 4, recovered: 3 },
  ],
  Weekly: [
    { name: "Week 1", lost: 24, found: 20, recovered: 17 },
    { name: "Week 2", lost: 31, found: 27, recovered: 22 },
    { name: "Week 3", lost: 19, found: 18, recovered: 15 },
    { name: "Week 4", lost: 28, found: 25, recovered: 21 },
  ],
  Monthly: [
    { name: "Jun", lost: 65, found: 54, recovered: 46 },
    { name: "Jul", lost: 72, found: 61, recovered: 53 },
    { name: "Aug", lost: 58, found: 50, recovered: 44 },
    { name: "Sep", lost: 84, found: 74, recovered: 65 },
    { name: "Oct", lost: 91, found: 80, recovered: 71 },
    { name: "Nov", lost: 78, found: 69, recovered: 62 },
  ],
  "6-Month": [
    { name: "Jun 26", lost: 65, found: 54, recovered: 46 },
    { name: "Jul 26", lost: 72, found: 61, recovered: 53 },
    { name: "Aug 26", lost: 58, found: 50, recovered: 44 },
    { name: "Sep 26", lost: 84, found: 74, recovered: 65 },
    { name: "Oct 26", lost: 91, found: 80, recovered: 71 },
    { name: "Nov 26", lost: 78, found: 69, recovered: 62 },
  ],
  Yearly: [
    { name: "Q1 2026", lost: 195, found: 168, recovered: 145 },
    { name: "Q2 2026", lost: 220, found: 192, recovered: 169 },
    { name: "Q3 2026", lost: 214, found: 185, recovered: 162 },
    { name: "Q4 2026", lost: 253, found: 223, recovered: 198 },
  ],
  "2-Year": [
    { name: "H1 2025", lost: 380, found: 310, recovered: 265 },
    { name: "H2 2025", lost: 410, found: 355, recovered: 308 },
    { name: "H1 2026", lost: 415, found: 360, recovered: 314 },
    { name: "H2 2026", lost: 467, found: 408, recovered: 360 },
  ],
  "4-Year": [
    { name: "2023", lost: 620, found: 490, recovered: 410 },
    { name: "2024", lost: 740, found: 615, recovered: 530 },
    { name: "2025", lost: 790, found: 665, recovered: 573 },
    { name: "2026", lost: 882, found: 768, recovered: 674 },
  ],
  Lifetime: [
    { name: "2022", lost: 410, found: 315, recovered: 260 },
    { name: "2023", lost: 620, found: 490, recovered: 410 },
    { name: "2024", lost: 740, found: 615, recovered: 530 },
    { name: "2025", lost: 790, found: 665, recovered: 573 },
    { name: "2026", lost: 882, found: 768, recovered: 674 },
  ],
};

const TOP_HELPERS = [
  { rank: 1, name: "Farhana Yasmin", dept: "CSE • Intake 50", points: 480, returns: 6, badge: "Campus Guardian" },
  { rank: 2, name: "Dr. Kamrul Hasan", dept: "Faculty • EEE", points: 410, returns: 5, badge: "Trusted Mentor" },
  { rank: 3, name: "Ariful Haque", dept: "CSE • Intake 52", points: 320, returns: 4, badge: "Eagle Eye" },
  { rank: 4, name: "Mehedi Hasan", dept: "BBA • Intake 50", points: 250, returns: 3, badge: "Good Samaritan" },
];

// ============================================================================
// 2. WEIGHTED AI MATCHING & DUPLICATE DETECTION ALGORITHMS
// ============================================================================

function computeStringSimilarity(strA = "", strB = "") {
  const a = strA.toLowerCase().trim();
  const b = strB.toLowerCase().trim();
  if (!a || !b) return 0;
  if (a === b) return 1;
  const wordsA = new Set(a.split(/\W+/).filter((w) => w.length > 1));
  const wordsB = new Set(b.split(/\W+/).filter((w) => w.length > 1));
  if (wordsA.size === 0 || wordsB.size === 0) return 0;
  let intersection = 0;
  wordsA.forEach((w) => {
    if (wordsB.has(w)) intersection++;
  });
  const union = new Set([...wordsA, ...wordsB]).size;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Weighted Matching Algorithm (Section 7):
 * - Item Name: 20%
 * - Category: 15%
 * - Color: 10%
 * - Brand: 10%
 * - Location: 15%
 * - Date: 10%
 * - Description: 20%
 */
function calculateMatchScore(lost, found) {
  // 1. Item Name (20%)
  const nameSim = computeStringSimilarity(lost.itemName, found.itemName);
  const nameScore = Math.round(nameSim * 20);

  // 2. Category (15%)
  const catMatch = lost.category.toLowerCase() === found.category.toLowerCase() ? 1 : 0;
  const catScore = catMatch * 15;

  // 3. Color (10%)
  const colorMatch =
    lost.color.toLowerCase() === found.color.toLowerCase()
      ? 1
      : lost.color.toLowerCase().includes(found.color.toLowerCase()) ||
        found.color.toLowerCase().includes(lost.color.toLowerCase())
      ? 0.7
      : 0;
  const colorScore = Math.round(colorMatch * 10);

  // 4. Brand (10%)
  const brandSim =
    lost.brand.toLowerCase() === found.brand.toLowerCase()
      ? 1
      : computeStringSimilarity(lost.brand, found.brand);
  const brandScore = Math.round(brandSim * 10);

  // 5. Location Proximity (15%)
  let locSim = 0;
  if (lost.building === found.building) {
    locSim += 0.65;
    if (lost.floor === found.floor) locSim += 0.2;
    if (computeStringSimilarity(lost.location, found.location) > 0.3) locSim += 0.15;
  } else {
    locSim = computeStringSimilarity(lost.location, found.location) * 0.5;
  }
  const locationScore = Math.min(15, Math.round(locSim * 15));

  // 6. Date Difference (10%)
  let dateScore = 5;
  if (lost.date && found.date) {
    const d1 = new Date(lost.date);
    const d2 = new Date(found.date);
    const diffDays = Math.abs((d2 - d1) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) dateScore = 10;
    else if (diffDays <= 1) dateScore = 8;
    else if (diffDays <= 3) dateScore = 6;
    else if (diffDays <= 7) dateScore = 3;
    else dateScore = 1;
  }

  // 7. Description Similarity (20%)
  const descSim = computeStringSimilarity(
    `${lost.itemName} ${lost.description}`,
    `${found.itemName} ${found.description}`
  );
  // Boost slightly if category & brand match to reflect semantic context
  const adjustedDescSim = Math.min(1, descSim * 1.4 + (catMatch && brandSim > 0.5 ? 0.25 : 0));
  const descScore = Math.round(adjustedDescSim * 20);

  // Simulated Visual Similarity (Demo-only metric displayed transparently)
  const simulatedVisualSim = Math.min(
    98,
    Math.round((catMatch * 45 + colorMatch * 35 + brandSim * 20) * 0.95)
  );

  const totalScore = Math.min(
    100,
    nameScore + catScore + colorScore + brandScore + locationScore + dateScore + descScore
  );

  let tier = "Low Confidence";
  let tierColor = "text-slate-400 bg-slate-500/15 border-slate-500/30";
  if (totalScore >= 90) {
    tier = "Excellent Match";
    tierColor = "text-emerald-400 bg-emerald-500/15 border-emerald-500/30";
  } else if (totalScore >= 75) {
    tier = "Strong Match";
    tierColor = "text-cyan-400 bg-cyan-500/15 border-cyan-500/30";
  } else if (totalScore >= 50) {
    tier = "Possible Match";
    tierColor = "text-amber-400 bg-amber-500/15 border-amber-500/30";
  }

  return {
    totalScore,
    tier,
    tierColor,
    simulatedVisualSim,
    breakdown: [
      { label: "Item Name", weight: "20%", score: nameScore, max: 20 },
      { label: "Category", weight: "15%", score: catScore, max: 15 },
      { label: "Color", weight: "10%", score: colorScore, max: 10 },
      { label: "Brand", weight: "10%", score: brandScore, max: 10 },
      { label: "Location", weight: "15%", score: locationScore, max: 15 },
      { label: "Date Proximity", weight: "10%", score: dateScore, max: 10 },
      { label: "Description", weight: "20%", score: descScore, max: 20 },
    ],
  };
}

// ============================================================================
// 3. REUSABLE UI COMPONENTS
// ============================================================================

const AnimatedCounter = ({ value, suffix = "" }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const numeric = parseFloat(value) || 0;
    let start = 0;
    const duration = 650;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = numeric / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= numeric) {
        setDisplayValue(numeric);
        clearInterval(timer);
      } else {
        setDisplayValue(Number.isInteger(numeric) ? Math.floor(start) : Number(start.toFixed(1)));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const styles = {
    Active: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    Available: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    "Potential Match": "bg-purple-500/15 text-purple-400 border-purple-500/30",
    Matched: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    "Claim Submitted": "bg-amber-500/15 text-amber-400 border-amber-500/30",
    "Claim Under Review": "bg-amber-500/15 text-amber-400 border-amber-500/30",
    "Under Review": "bg-amber-500/15 text-amber-400 border-amber-500/30",
    Pending: "bg-slate-500/15 text-slate-400 border-slate-500/30",
    Approved: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    "Ready for Collection": "bg-teal-500/15 text-teal-400 border-teal-500/30",
    Returned: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    Rejected: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    Emergency: "bg-rose-500/20 text-rose-400 border-rose-500/40 animate-pulse",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        styles[status] || "bg-slate-500/15 text-slate-300 border-slate-500/30"
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

const GlassCard = ({ children, className = "", darkMode = true, onClick }) => (
  <div
    onClick={onClick}
    className={`rounded-2xl border transition-all duration-300 ${
      darkMode
        ? "bg-slate-900/65 backdrop-blur-xl border-slate-800/80 shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:border-indigo-500/30"
        : "bg-white/85 backdrop-blur-xl border-slate-200/90 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:border-indigo-400/50"
    } ${className}`}
  >
    {children}
  </div>
);

const SectionHeader = ({ title, subtitle, badge, rightContent, darkMode }) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
    <div>
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500/15 via-purple-500/15 to-cyan-500/15 text-cyan-400 border border-cyan-500/25 mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          {badge}
        </span>
      )}
      <h1
        className={`text-2xl md:text-3xl font-bold tracking-tight ${
          darkMode ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h1>
      {subtitle && (
        <p className={`text-sm mt-1 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
    {rightContent && <div className="flex flex-wrap items-center gap-2.5">{rightContent}</div>}
  </div>
);

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================

export default function SmartLostAndFoundMatcher() {
  // Theme & Navigation State
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [activeRole, setActiveRole] = useState("Student"); // Student | Finder | Administrator

  // Persistent Data State (with safe localStorage initialization)
  const [lostItems, setLostItems] = useState(INITIAL_LOST_ITEMS);
  const [foundItems, setFoundItems] = useState(INITIAL_FOUND_ITEMS);
  const [claims, setClaims] = useState(INITIAL_CLAIMS);
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [savedMatchIds, setSavedMatchIds] = useState(["LST-2026-101__FND-2026-201"]);
  const [rejectedMatchIds, setRejectedMatchIds] = useState([]);
  const [rewardPoints, setRewardPoints] = useState(185);
  const [userProfile, setUserProfile] = useState({
    name: "Tanvir Ahmed",
    studentId: "21225103045",
    department: "Computer Science & Engineering (CSE)",
    intake: "50",
    section: "2",
    email: "tanvir.cse50@bubt.edu.bd",
    notifyMatches: true,
    notifyClaims: true,
    hideStudentId: true,
    chatOnlyContact: true,
  });

  // Hydrate from localStorage safely on client mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("bubt_slf_state_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.lostItems) setLostItems(parsed.lostItems);
        if (parsed.foundItems) setFoundItems(parsed.foundItems);
        if (parsed.claims) setClaims(parsed.claims);
        if (parsed.conversations) setConversations(parsed.conversations);
        if (parsed.savedMatchIds) setSavedMatchIds(parsed.savedMatchIds);
        if (parsed.rejectedMatchIds) setRejectedMatchIds(parsed.rejectedMatchIds);
        if (typeof parsed.rewardPoints === "number") setRewardPoints(parsed.rewardPoints);
        if (parsed.userProfile) setUserProfile(parsed.userProfile);
      }
    } catch (e) {
      // Ignore storage access errors
    }
  }, []);

  // Persist changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        "bubt_slf_state_v1",
        JSON.stringify({
          lostItems,
          foundItems,
          claims,
          conversations,
          savedMatchIds,
          rejectedMatchIds,
          rewardPoints,
          userProfile,
        })
      );
    } catch (e) {
      // Ignore storage quota errors
    }
  }, [
    lostItems,
    foundItems,
    claims,
    conversations,
    savedMatchIds,
    rejectedMatchIds,
    rewardPoints,
    userProfile,
  ]);

  // Global UI Overlays & Modals
  const [globalSearch, setGlobalSearch] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [selectedItemModal, setSelectedItemModal] = useState(null);
  const [claimModalMatch, setClaimModalMatch] = useState(null);
  const [receiptModalData, setReceiptModalData] = useState(null);

  const triggerToast = (message, type = "success") => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3600);
  };

  // ============================================================================
  // 5. COMPUTED METRICS, AI MATCHES & DUPLICATE DETECTION
  // ============================================================================

  const aiMatches = useMemo(() => {
    const results = [];
    lostItems.forEach((lost) => {
      foundItems.forEach((found) => {
        const pairKey = `${lost.id}__${found.id}`;
        if (rejectedMatchIds.includes(pairKey)) return;
        const scoreData = calculateMatchScore(lost, found);
        if (scoreData.totalScore >= 35) {
          results.push({
            pairKey,
            lost,
            found,
            ...scoreData,
            isSaved: savedMatchIds.includes(pairKey),
          });
        }
      });
    });
    return results.sort((a, b) => b.totalScore - a.totalScore);
  }, [lostItems, foundItems, rejectedMatchIds, savedMatchIds]);

  const duplicateSuggestions = useMemo(() => {
    const dups = [];
    for (let i = 0; i < lostItems.length; i++) {
      for (let j = i + 1; j < lostItems.length; j++) {
        const a = lostItems[i];
        const b = lostItems[j];
        const nameSim = computeStringSimilarity(a.itemName, b.itemName);
        if (a.category === b.category && (nameSim > 0.45 || a.building === b.building)) {
          dups.push({
            id: `${a.id}-${b.id}`,
            itemA: a,
            itemB: b,
            similarity: Math.min(96, Math.round((nameSim * 0.6 + 0.4) * 100)),
          });
        }
      }
    }
    return dups;
  }, [lostItems]);

  const stats = useMemo(() => {
    const totalLost = lostItems.length;
    const totalFound = foundItems.length;
    const recoveredCount =
      lostItems.filter((i) => i.status === "Returned").length +
      claims.filter((c) => c.status === "Returned").length;
    const uniqueRecovered = Math.max(
      lostItems.filter((i) => i.status === "Returned").length,
      claims.filter((c) => c.status === "Returned").length
    );
    const activeReports =
      lostItems.filter((i) => i.status !== "Returned").length +
      foundItems.filter((i) => i.status !== "Returned").length;
    const potentialMatches = aiMatches.filter((m) => m.totalScore >= 50).length;
    const pendingClaims = claims.filter((c) =>
      ["Pending", "Under Review", "Approved", "Ready for Collection"].includes(c.status)
    ).length;
    const recoveryRate =
      totalLost > 0 ? Math.min(100, Math.round(((uniqueRecovered + 2) / (totalLost + 2)) * 100)) : 0;

    return {
      totalLost,
      totalFound,
      successfulRecoveries: uniqueRecovered + 142, // Campus cumulative + live session
      activeReports,
      potentialMatches,
      pendingClaims,
      recoveryRate,
      registeredUsers: 4820,
    };
  }, [lostItems, foundItems, claims, aiMatches]);

  const categoryChartData = useMemo(() => {
    const counts = {};
    [...lostItems, ...foundItems].forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [lostItems, foundItems]);

  // ============================================================================
  // 6. NAVIGATION CONFIGURATION (12 Core + 6 Shortcuts)
  // ============================================================================

  const MAIN_NAV = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "report-lost", label: "Report Lost Item", icon: FileWarning },
    { id: "report-found", label: "Report Found Item", icon: CheckCircle2 },
    {
      id: "ai-matcher",
      label: "AI Smart Matcher",
      icon: Sparkles,
      badge: aiMatches.filter((m) => m.totalScore >= 75).length,
    },
    { id: "gallery", label: "Lost & Found Gallery", icon: ImageIcon },
    { id: "location-tracker", label: "Campus Location Tracker", icon: MapPin },
    {
      id: "communication",
      label: "Communication Center",
      icon: MessageSquare,
      badge: conversations.reduce((acc, c) => acc + c.unread, 0),
    },
    { id: "claim-verification", label: "Claim & Verification", icon: ShieldCheck },
    { id: "item-tracking", label: "Item Tracking", icon: Clock },
    { id: "analytics", label: "Analytics & Reports", icon: BarChart3 },
    { id: "admin", label: "Admin Management", icon: Shield },
    { id: "profile", label: "Profile & Settings", icon: Settings },
  ];

  const SHORTCUT_NAV = [
    { id: "my-reports", label: "My Reports", icon: FileText },
    { id: "my-claims", label: "My Claims", icon: ShieldCheck },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "reward-center", label: "Reward Center", icon: Award },
    { id: "qr-verification", label: "QR Verification", icon: QrCode },
    { id: "campus-map", label: "Campus Lost Map", icon: Map },
  ];

  // ============================================================================
  // 7. CRUD & WORKFLOW HANDLERS
  // ============================================================================

  const handleSaveLostItem = (itemData, isEdit = false) => {
    if (isEdit) {
      setLostItems((prev) => prev.map((it) => (it.id === itemData.id ? itemData : it)));
      triggerToast(`Lost report ${itemData.id} updated successfully.`);
    } else {
      const newId = `LST-2026-${100 + lostItems.length + 1}`;
      const newReport = {
        ...itemData,
        id: newId,
        type: "lost",
        status: "Active",
        reporterName: userProfile.name,
        reporterId: userProfile.studentId,
        department: userProfile.department.split(" ")[0],
        intake: userProfile.intake,
        section: userProfile.section,
        createdAt: new Date().toISOString(),
        timeline: [
          {
            step: "Report Created",
            date: new Date().toLocaleString([], {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }),
            done: true,
          },
          { step: "Report Reviewed", date: "Automated Pre-Check Complete", done: true },
          { step: "Potential Match Found", date: "Scanning Campus Database...", done: false },
          { step: "Claim Submitted", date: "Pending", done: false },
          { step: "Item Returned", date: "Pending", done: false },
        ],
      };
      setLostItems((prev) => [newReport, ...prev]);
      setRewardPoints((p) => p + 15);
      triggerToast(`Lost report ${newId} published! AI Matcher is scanning for matches.`);
    }
    setActiveSection("ai-matcher");
  };

  const handleDeleteLostItem = (id) => {
    setLostItems((prev) => prev.filter((item) => item.id !== id));
    triggerToast(`Report ${id} removed.`, "info");
  };

  const handleSaveFoundItem = (itemData) => {
    const newId = `FND-2026-${200 + foundItems.length + 1}`;
    const newReport = {
      ...itemData,
      id: newId,
      type: "found",
      status: "Available",
      finderName: userProfile.name,
      finderId: userProfile.studentId,
      createdAt: new Date().toISOString(),
    };
    setFoundItems((prev) => [newReport, ...prev]);
    setRewardPoints((p) => p + 35);
    setNotifications((prev) => [
      {
        id: `N-${Date.now()}`,
        title: "Found Report Logged (+35 Pts)",
        desc: `Thank you for reporting '${itemData.itemName}' (${newId}).`,
        time: "Just now",
        unread: true,
        type: "reward",
      },
      ...prev,
    ]);
    triggerToast(`Found item ${newId} logged! +35 Recovery Points awarded.`);
    setActiveSection("ai-matcher");
  };

  const handleSubmitClaim = (claimPayload) => {
    const newClaimId = `CLM-2026-${500 + claims.length + 1}`;
    const newClaim = {
      id: newClaimId,
      lostItemId: claimPayload.lostItemId,
      foundItemId: claimPayload.foundItemId,
      itemName: claimPayload.itemName,
      claimantName: userProfile.name,
      claimantId: userProfile.studentId,
      submittedAt: new Date().toLocaleString([], {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "Under Review",
      verificationAnswers: claimPayload.verificationAnswers,
      evidenceNote: claimPayload.evidenceNote,
      qrCodeToken: `BUBT-${newClaimId}-DEMO`,
      handoverCompleted: false,
    };
    setClaims((prev) => [newClaim, ...prev]);
    setLostItems((prev) =>
      prev.map((l) =>
        l.id === claimPayload.lostItemId
          ? {
              ...l,
              status: "Claim Submitted",
              timeline: l.timeline.map((t) =>
                t.step === "Claim Submitted"
                  ? { ...t, done: true, date: "Submitted Just Now" }
                  : t
              ),
            }
          : l
      )
    );
    setClaimModalMatch(null);
    triggerToast(`Ownership claim ${newClaimId} submitted for verification.`);
    setActiveSection("claim-verification");
  };

  const handleUpdateClaimStatus = (claimId, newStatus) => {
    setClaims((prev) =>
      prev.map((c) => {
        if (c.id !== claimId) return c;
        const isReturned = newStatus === "Returned";
        return {
          ...c,
          status: newStatus,
          handoverCompleted: isReturned ? true : c.handoverCompleted,
          handoverReceipt: isReturned
            ? {
                receiptNo: `RCP-BUBT-${Date.now().toString().slice(-4)}`,
                returnDate: new Date().toLocaleString(),
                finderName: "Verified Campus Finder",
                receiverName: c.claimantName,
                verifiedBy: "BUBT Proctor & Admin Desk",
              }
            : c.handoverReceipt,
        };
      })
    );

    const targetClaim = claims.find((c) => c.id === claimId);
    if (targetClaim && newStatus === "Returned") {
      setLostItems((prev) =>
        prev.map((l) =>
          l.id === targetClaim.lostItemId
            ? {
                ...l,
                status: "Returned",
                timeline: l.timeline.map((t) => ({
                  ...t,
                  done: true,
                  date: t.done ? t.date : "Completed",
                })),
              }
            : l
        )
      );
      setFoundItems((prev) =>
        prev.map((f) => (f.id === targetClaim.foundItemId ? { ...f, status: "Returned" } : f))
      );
      setRewardPoints((p) => p + 50);
    }
    triggerToast(`Claim ${claimId} status updated to "${newStatus}".`);
  };

  const handleExportData = (format) => {
    const payload = {
      platform: "Smart Lost & Found Matcher — BUBT",
      exportedAt: new Date().toISOString(),
      lostItems,
      foundItems,
      claims,
    };

    let content = "";
    let mime = "application/json";
    let filename = `bubt-lost-found-export-${Date.now()}.json`;

    if (format === "csv") {
      const headers = ["ID,Type,ItemName,Category,Color,Brand,Building,Date,Status"];
      const rows = [...lostItems, ...foundItems].map(
        (i) =>
          `"${i.id}","${i.type}","${i.itemName}","${i.category}","${i.color}","${i.brand}","${i.building}","${i.date}","${i.status}"`
      );
      content = [headers, ...rows].join("\n");
      mime = "text/csv";
      filename = `bubt-lost-found-export-${Date.now()}.csv`;
    } else {
      content = JSON.stringify(payload, null, 2);
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    triggerToast(`Exported campus records as ${format.toUpperCase()}.`);
  };

  // ============================================================================
  // 8. MODULE VIEWS (INTERNAL COMPONENTS)
  // ============================================================================

  // --- MODULE 1: DASHBOARD ---
  const renderDashboard = () => {
    const kpis = [
      {
        label: "Total Lost Items",
        value: stats.totalLost,
        icon: FileWarning,
        accent: "from-rose-500 to-orange-500",
        sub: "Active campus reports",
      },
      {
        label: "Total Found Items",
        value: stats.totalFound,
        icon: CheckCircle2,
        accent: "from-cyan-500 to-blue-500",
        sub: "Logged in security & desks",
      },
      {
        label: "Successful Recoveries",
        value: stats.successfulRecoveries,
        icon: Sparkles,
        accent: "from-emerald-500 to-teal-500",
        sub: "Verified handovers",
      },
      {
        label: "Recovery Rate",
        value: stats.recoveryRate,
        suffix: "%",
        icon: TrendingUp,
        accent: "from-purple-500 to-indigo-500",
        sub: "Campus-wide efficiency",
      },
      {
        label: "Active Reports",
        value: stats.activeReports,
        icon: Layers,
        accent: "from-blue-500 to-indigo-500",
        sub: "Currently open cases",
      },
      {
        label: "Potential AI Matches",
        value: stats.potentialMatches,
        icon: Sparkles,
        accent: "from-fuchsia-500 to-purple-500",
        sub: "Score ≥ 50% similarity",
      },
      {
        label: "Pending Claims",
        value: stats.pendingClaims,
        icon: ShieldCheck,
        accent: "from-amber-500 to-orange-500",
        sub: "Awaiting ownership check",
      },
      {
        label: "Registered Users",
        value: stats.registeredUsers,
        icon: Users,
        accent: "from-sky-500 to-cyan-500",
        sub: "BUBT Students & Faculty",
      },
    ];

    return (
      <div className="space-y-6">
        <SectionHeader
          badge="BUBT Campus AI Recovery Hub"
          title="Smart Lost & Found Command Center"
          subtitle="Lost Something? Let's Find It Together — Real-time matching across BUBT buildings, labs, and libraries."
          darkMode={darkMode}
          rightContent={
            <>
              <button
                onClick={() => setActiveSection("report-lost")}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition"
              >
                <Plus className="w-4 h-4" />
                Report Lost Item
              </button>
              <button
                onClick={() => setActiveSection("report-found")}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border flex items-center gap-2 transition ${
                  darkMode
                    ? "bg-slate-800/80 border-slate-700 text-cyan-300 hover:bg-slate-800"
                    : "bg-white border-slate-200 text-indigo-600 hover:bg-slate-50"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                Report Found Item
              </button>
            </>
          }
        />

        {/* Emergency Lost Alert Banner */}
        {lostItems.some((i) => i.urgency === "Emergency" && i.status !== "Returned") && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl border border-rose-500/40 bg-gradient-to-r from-rose-950/60 via-slate-900/80 to-purple-950/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
                    Emergency Lost Alert
                  </span>
                  <StatusBadge status="Emergency" />
                </div>
                <p className="text-sm text-slate-200 mt-0.5">
                  High-priority report active:{" "}
                  <strong>
                    {lostItems.find((i) => i.urgency === "Emergency")?.itemName}
                  </strong>{" "}
                  last seen at{" "}
                  {lostItems.find((i) => i.urgency === "Emergency")?.building}.
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveSection("ai-matcher")}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-500 hover:bg-rose-600 text-white transition shrink-0"
            >
              Inspect Match Candidates
            </button>
          </motion.div>
        )}

        {/* 8 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <GlassCard darkMode={darkMode} className="p-5 relative overflow-hidden group">
                  <div
                    className={`absolute -right-6 -top-6 w-24 h-24 rounded-full bg-gradient-to-br ${kpi.accent} opacity-15 blur-xl group-hover:opacity-25 transition`}
                  />
                  <div className="flex items-start justify-between">
                    <div>
                      <p
                        className={`text-xs font-medium ${
                          darkMode ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {kpi.label}
                      </p>
                      <h3
                        className={`text-2xl font-bold mt-1.5 ${
                          darkMode ? "text-white" : "text-slate-900"
                        }`}
                      >
                        <AnimatedCounter value={kpi.value} suffix={kpi.suffix || ""} />
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">{kpi.sub}</p>
                    </div>
                    <div
                      className={`p-2.5 rounded-xl bg-gradient-to-br ${kpi.accent} text-white shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-4 h-1.5 w-full rounded-full bg-slate-800/40 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, 45 + idx * 7)}%` }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      className={`h-full rounded-full bg-gradient-to-r ${kpi.accent}`}
                    />
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            {
              title: "AI Smart Matcher",
              desc: `${aiMatches.length} scored pairs`,
              icon: Sparkles,
              target: "ai-matcher",
              color: "text-purple-400",
            },
            {
              title: "QR Handover Check",
              desc: "Verify claim tokens",
              icon: QrCode,
              target: "qr-verification",
              color: "text-cyan-400",
            },
            {
              title: "Campus Lost Map",
              desc: "Building hotspots",
              icon: Map,
              target: "campus-map",
              color: "text-emerald-400",
            },
            {
              title: "Reward Center",
              desc: `${rewardPoints} pts available`,
              icon: Award,
              target: "reward-center",
              color: "text-amber-400",
            },
          ].map((act) => {
            const Icon = act.icon;
            return (
              <GlassCard
                key={act.title}
                darkMode={darkMode}
                onClick={() => setActiveSection(act.target)}
                className="p-4 cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl ${
                      darkMode ? "bg-slate-800" : "bg-slate-100"
                    } ${act.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4
                      className={`text-sm font-semibold ${
                        darkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {act.title}
                    </h4>
                    <p className="text-xs text-slate-400">{act.desc}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition" />
              </GlassCard>
            );
          })}
        </div>

        {/* Charts Row: Lost vs Found Bar + Monthly Recovery Line + Category Pie */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard darkMode={darkMode} className="p-5">
            <h3
              className={`text-base font-semibold mb-1 ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Lost vs Found Reports
            </h3>
            <p className="text-xs text-slate-400 mb-4">6-month campus report volume</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ANALYTICS_DATA_BY_RANGE.Monthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#1e293b" : "#e2e8f0"} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: darkMode ? "#0f172a" : "#ffffff",
                      borderColor: "#334155",
                      borderRadius: "12px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="lost" name="Lost" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="found" name="Found" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard darkMode={darkMode} className="p-5">
            <h3
              className={`text-base font-semibold mb-1 ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Monthly Recovery Trend
            </h3>
            <p className="text-xs text-slate-400 mb-4">Verified item returns over time</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ANALYTICS_DATA_BY_RANGE.Monthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#1e293b" : "#e2e8f0"} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: darkMode ? "#0f172a" : "#ffffff",
                      borderColor: "#334155",
                      borderRadius: "12px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="recovered"
                    name="Recovered"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="found"
                    name="Found"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard darkMode={darkMode} className="p-5">
            <h3
              className={`text-base font-semibold mb-1 ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Category-wise Distribution
            </h3>
            <p className="text-xs text-slate-400 mb-4">Top reported item categories</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {categoryChartData.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: darkMode ? "#0f172a" : "#ffffff",
                      borderColor: "#334155",
                      borderRadius: "12px",
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Bottom Grids: Latest AI Matches + Recent Lost & Found + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Latest AI Matches */}
          <GlassCard darkMode={darkMode} className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3
                className={`text-base font-semibold flex items-center gap-2 ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                Latest AI Matches
              </h3>
              <button
                onClick={() => setActiveSection("ai-matcher")}
                className="text-xs text-cyan-400 hover:underline"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {aiMatches.slice(0, 3).map((m) => (
                <div
                  key={m.pairKey}
                  className={`p-3 rounded-xl border ${
                    darkMode
                      ? "bg-slate-800/50 border-slate-700/70"
                      : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-semibold truncate ${
                        darkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {m.lost.itemName}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${m.tierColor}`}>
                      {m.totalScore}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    Matched with: {m.found.itemName} ({m.found.id})
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">{m.tier}</span>
                    <button
                      onClick={() => setActiveSection("ai-matcher")}
                      className="text-xs font-medium text-indigo-400 hover:text-indigo-300"
                    >
                      Compare →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Recent Lost & Found Reports */}
          <GlassCard darkMode={darkMode} className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3
                className={`text-base font-semibold ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
              >
                Recent Campus Reports
              </h3>
              <button
                onClick={() => setActiveSection("gallery")}
                className="text-xs text-cyan-400 hover:underline"
              >
                Gallery
              </button>
            </div>
            <div className="space-y-3">
              {[...lostItems.slice(0, 2), ...foundItems.slice(0, 2)].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItemModal(item)}
                  className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between gap-3 ${
                    darkMode
                      ? "bg-slate-800/50 border-slate-700/70 hover:border-cyan-500/40"
                      : "bg-slate-50 border-slate-200 hover:border-indigo-400"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                          item.type === "lost"
                            ? "bg-rose-500/20 text-rose-400"
                            : "bg-emerald-500/20 text-emerald-400"
                        }`}
                      >
                        {item.type}
                      </span>
                      <p
                        className={`text-sm font-medium truncate ${
                          darkMode ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {item.itemName}
                      </p>
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {item.building} • {item.date}
                    </p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Pending Claims & Campus Recovery Stats */}
          <GlassCard darkMode={darkMode} className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3
                  className={`text-base font-semibold ${
                    darkMode ? "text-white" : "text-slate-900"
                  }`}
                >
                  Campus Recovery Statistics
                </h3>
                <span className="text-xs text-emerald-400 font-medium">BUBT Live</span>
              </div>
              <div className="space-y-3.5">
                {[
                  { label: "Building 4 (CSE & IT Wing)", pct: 88, count: "42 returned" },
                  { label: "Central Library", pct: 92, count: "38 returned" },
                  { label: "Student Cafeteria", pct: 79, count: "29 returned" },
                  { label: "Building 1 (Main Admin)", pct: 85, count: "33 returned" },
                ].map((b) => (
                  <div key={b.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className={darkMode ? "text-slate-300" : "text-slate-700"}>
                        {b.label}
                      </span>
                      <span className="text-cyan-400 font-semibold">
                        {b.pct}% ({b.count})
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800/60 overflow-hidden">
                      <div
                        style={{ width: `${b.pct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
              <span>Pending Verification Claims: {stats.pendingClaims}</span>
              <button
                onClick={() => setActiveSection("claim-verification")}
                className="text-cyan-400 font-semibold hover:underline"
              >
                Review Claims →
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  };

  // --- MODULE 2: REPORT LOST ITEM (With Validation, Draft Saving, AI Desc Generator, Edit/Delete) ---
  const ReportLostFormSection = () => {
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({
      itemName: "",
      category: "Mobile Phone",
      brand: "",
      color: "Black",
      date: "2026-11-29",
      time: "10:30",
      location: "",
      building: BUILDINGS[0],
      floor: "2nd Floor",
      classroom: "",
      description: "",
      secretClues: "",
      images: [],
      contactPreference: "In-App Chat Only",
      urgency: "Medium",
    });
    const [errors, setErrors] = useState({});

    // Load saved draft on mount if available
    useEffect(() => {
      try {
        const draft = localStorage.getItem("bubt_lost_draft");
        if (draft) setForm(JSON.parse(draft));
      } catch (e) {}
    }, []);

    const handleImageUpload = (e) => {
      const files = Array.from(e.target.files || []);
      files.slice(0, 3).forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, reader.result].slice(0, 4),
          }));
        };
        reader.readAsDataURL(file);
      });
    };

    const generateSimulatedDescription = () => {
      const name = form.itemName || "item";
      const brandText = form.brand ? `${form.brand} ` : "";
      const suggested = `${form.color} ${brandText}${name} (${form.category}) last seen around ${
        form.location || form.classroom || "campus area"
      } in ${form.building} (${form.floor}) on ${form.date} near ${
        form.time
      }. Any finder is requested to coordinate through the BUBT Smart Lost & Found Verification Desk.`;
      setForm((prev) => ({ ...prev, description: suggested }));
      triggerToast("Suggested description generated (Simulated AI helper — edit freely).");
    };

    const saveDraft = () => {
      try {
        localStorage.setItem("bubt_lost_draft", JSON.stringify(form));
        triggerToast("Draft saved locally in your browser.");
      } catch (e) {}
    };

    const validateAndSubmit = (e) => {
      e.preventDefault();
      const errs = {};
      if (!form.itemName.trim()) errs.itemName = "Item name is required.";
      if (!form.location.trim()) errs.location = "Specific lost location is required.";
      if (!form.description.trim()) errs.description = "Detailed description is required.";
      if (!form.secretClues.trim())
        errs.secretClues = "Provide at least one private ownership clue for verification.";
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;

      const finalImages =
        form.images.length > 0
          ? form.images
          : [createPlaceholderSvg(form.itemName, "#1e3a8a", "#6d28d9", "LOST")];

      handleSaveLostItem(
        {
          ...form,
          id: editingId || undefined,
          images: finalImages,
        },
        Boolean(editingId)
      );
      localStorage.removeItem("bubt_lost_draft");
      setEditingId(null);
    };

    const startEditing = (item) => {
      setEditingId(item.id);
      setForm({
        itemName: item.itemName,
        category: item.category,
        brand: item.brand,
        color: item.color,
        date: item.date,
        time: item.time,
        location: item.location,
        building: item.building,
        floor: item.floor,
        classroom: item.classroom,
        description: item.description,
        secretClues: item.secretClues || "",
        images: item.images || [],
        contactPreference: item.contactPreference,
        urgency: item.urgency,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const inputClass = `w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition ${
      darkMode
        ? "bg-slate-800/75 border-slate-700 text-white focus:border-cyan-400"
        : "bg-white border-slate-300 text-slate-900 focus:border-indigo-500"
    }`;

    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Lost Item Intake"
          title={editingId ? `Edit Lost Report (${editingId})` : "Report a Lost Item"}
          subtitle="Provide accurate details. Private identifying clues are hidden from public listings and used solely for ownership verification."
          darkMode={darkMode}
          rightContent={
            <button
              type="button"
              onClick={saveDraft}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-slate-300 hover:text-white"
                  : "bg-white border-slate-200 text-slate-700"
              }`}
            >
              Save Draft
            </button>
          }
        />

        <form onSubmit={validateAndSubmit}>
          <GlassCard darkMode={darkMode} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Item Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., iPhone 15 Pro, Blue Backpack"
                  value={form.itemName}
                  onChange={(e) => setForm({ ...form, itemName: e.target.value })}
                  className={inputClass}
                />
                {errors.itemName && (
                  <p className="text-xs text-rose-400 mt-1">{errors.itemName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Item Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className={inputClass}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Brand / Model
                </label>
                <input
                  type="text"
                  placeholder="e.g., Apple, Samsung, Casio, Bata"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Primary Color
                </label>
                <select
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                  className={inputClass}
                >
                  {COLORS_LIST.map((col) => (
                    <option key={col} value={col}>
                      {col}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Lost Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Approximate Lost Time
                </label>
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Campus Building
                </label>
                <select
                  value={form.building}
                  onChange={(e) => setForm({ ...form, building: e.target.value })}
                  className={inputClass}
                >
                  {BUILDINGS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Floor & Classroom / Lab
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Floor (e.g. 4th)"
                    value={form.floor}
                    onChange={(e) => setForm({ ...form, floor: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Room (e.g. 402)"
                    value={form.classroom}
                    onChange={(e) => setForm({ ...form, classroom: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Specific Lost Location *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Near Elevator, Desk 12"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className={inputClass}
                />
                {errors.location && (
                  <p className="text-xs text-rose-400 mt-1">{errors.location}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Contact Preference (Privacy Protected)
                </label>
                <select
                  value={form.contactPreference}
                  onChange={(e) => setForm({ ...form, contactPreference: e.target.value })}
                  className={inputClass}
                >
                  <option>In-App Chat Only</option>
                  <option>Campus Proctor / Security Desk</option>
                  <option>University Email Only</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Urgency Level
                </label>
                <select
                  value={form.urgency}
                  onChange={(e) => setForm({ ...form, urgency: e.target.value })}
                  className={inputClass}
                >
                  {URGENCY_LEVELS.map((u) => (
                    <option key={u} value={u}>
                      {u} {u === "Emergency" ? "(Triggers Campus Priority Alert)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Upload Reference Images
                </label>
                <label
                  className={`flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed cursor-pointer text-xs font-medium ${
                    darkMode
                      ? "border-slate-600 text-cyan-300 hover:bg-slate-800/60"
                      : "border-slate-300 text-indigo-600 hover:bg-slate-50"
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  Select Photos (Preview Supported)
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {form.images.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {form.images.map((img, i) => (
                  <div key={i} className="relative w-24 h-20 rounded-xl overflow-hidden border border-slate-700">
                    <img src={img} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          images: prev.images.filter((_, idx) => idx !== i),
                        }))
                      }
                      className="absolute top-1 right-1 p-1 rounded-full bg-black/70 text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-400">
                    Public Description *
                  </label>
                  <button
                    type="button"
                    onClick={generateSimulatedDescription}
                    className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Suggest Description (Simulated AI)
                  </button>
                </div>
                <textarea
                  rows={3}
                  placeholder="Describe external appearance without revealing secret proof..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className={inputClass}
                />
                {errors.description && (
                  <p className="text-xs text-rose-400 mt-1">{errors.description}</p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 mb-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  Unique Identifying Features (Private — Hidden Publicly) *
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g., Serial number last 4 digits, wallpaper, sticker inside cover, specific contents..."
                  value={form.secretClues}
                  onChange={(e) => setForm({ ...form, secretClues: e.target.value })}
                  className={inputClass}
                />
                {errors.secretClues && (
                  <p className="text-xs text-rose-400 mt-1">{errors.secretClues}</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-800/60">
              {editingId && (
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white"
                >
                  Cancel Edit
                </button>
              )}
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:opacity-95 shadow-lg shadow-indigo-500/25"
              >
                {editingId ? "Update Lost Report" : "Publish Lost Report"}
              </button>
            </div>
          </GlassCard>
        </form>

        {/* Manage Existing Lost Reports (Edit / Delete) */}
        <GlassCard darkMode={darkMode} className="p-5">
          <h3 className={`text-base font-semibold mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}>
            Manage Active Lost Reports ({lostItems.length})
          </h3>
          <div className="space-y-2.5">
            {lostItems.map((item) => (
              <div
                key={item.id}
                className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  darkMode ? "bg-slate-800/40 border-slate-700/70" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono text-cyan-400">{item.id}</span>
                    <span className={`text-sm font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
                      {item.itemName}
                    </span>
                    <StatusBadge status={item.status} />
                    {item.urgency === "Emergency" && <StatusBadge status="Emergency" />}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {item.category} • {item.building} • {item.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => startEditing(item)}
                    className="p-2 rounded-lg bg-indigo-500/15 text-indigo-400 hover:bg-indigo-500/25"
                    title="Edit Report"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteLostItem(item.id)}
                    className="p-2 rounded-lg bg-rose-500/15 text-rose-400 hover:bg-rose-500/25"
                    title="Delete Report"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    );
  };

  // --- MODULE 3: REPORT FOUND ITEM ---
  const ReportFoundFormSection = () => {
    const [form, setForm] = useState({
      itemName: "",
      category: "Mobile Phone",
      color: "Black",
      brand: "",
      date: "2026-11-29",
      time: "11:00",
      location: "",
      building: BUILDINGS[0],
      floor: "1st Floor",
      classroom: "",
      condition: "Good",
      description: "",
      hiddenVerificationNote: "",
      storageLocation: "Proctor & Security Office (Building 1, Room 104)",
      finderContactPreference: "Via Campus Security / In-App Chat",
      images: [],
    });
    const [errors, setErrors] = useState({});

    const handleImageUpload = (e) => {
      const files = Array.from(e.target.files || []);
      files.slice(0, 3).forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, reader.result].slice(0, 4),
          }));
        };
        reader.readAsDataURL(file);
      });
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const errs = {};
      if (!form.itemName.trim()) errs.itemName = "Found item name is required.";
      if (!form.location.trim()) errs.location = "Found location is required.";
      if (!form.description.trim()) errs.description = "Basic public description is required.";
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;

      const finalImages =
        form.images.length > 0
          ? form.images
          : [createPlaceholderSvg(form.itemName, "#0f766e", "#1d4ed8", "FOUND")];

      handleSaveFoundItem({ ...form, images: finalImages });
    };

    const inputClass = `w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition ${
      darkMode
        ? "bg-slate-800/75 border-slate-700 text-white focus:border-cyan-400"
        : "bg-white border-slate-300 text-slate-900 focus:border-indigo-500"
    }`;

    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Honest Finder Intake"
          title="Report a Found Item"
          subtitle="Help a fellow BUBT student or faculty member recover their property. Sensitive identifiers stay hidden until ownership is verified."
          darkMode={darkMode}
        />

        <div className="p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-300 leading-relaxed">
            <strong>Privacy & Anti-Fraud Protection:</strong> Do not include full student ID numbers,
            bank card digits, or secret wallpapers in the public description. Record them in the
            private verification field so only the true owner can prove ownership.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <GlassCard darkMode={darkMode} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Found Item Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Silver Laptop, Black Earbuds"
                  value={form.itemName}
                  onChange={(e) => setForm({ ...form, itemName: e.target.value })}
                  className={inputClass}
                />
                {errors.itemName && (
                  <p className="text-xs text-rose-400 mt-1">{errors.itemName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className={inputClass}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Item Color
                </label>
                <select
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                  className={inputClass}
                >
                  {COLORS_LIST.map((col) => (
                    <option key={col} value={col}>
                      {col}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Brand (If Visible)
                </label>
                <input
                  type="text"
                  placeholder="e.g., Apple, Sony, Dell"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Found Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Found Time
                </label>
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Campus Building
                </label>
                <select
                  value={form.building}
                  onChange={(e) => setForm({ ...form, building: e.target.value })}
                  className={inputClass}
                >
                  {BUILDINGS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Floor & Classroom
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Floor"
                    value={form.floor}
                    onChange={(e) => setForm({ ...form, floor: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Room"
                    value={form.classroom}
                    onChange={(e) => setForm({ ...form, classroom: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Specific Found Spot *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Library Table 6, Main Gate Bench"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className={inputClass}
                />
                {errors.location && (
                  <p className="text-xs text-rose-400 mt-1">{errors.location}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Item Condition
                </label>
                <select
                  value={form.condition}
                  onChange={(e) => setForm({ ...form, condition: e.target.value })}
                  className={inputClass}
                >
                  <option>Like New</option>
                  <option>Good</option>
                  <option>Fair / Minor Scratches</option>
                  <option>Damaged / Needs Attention</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Current Storage / Custody Location
                </label>
                <select
                  value={form.storageLocation}
                  onChange={(e) => setForm({ ...form, storageLocation: e.target.value })}
                  className={inputClass}
                >
                  <option>Proctor & Security Office (Building 1, Room 104)</option>
                  <option>Central Library Circulation Desk</option>
                  <option>Department Office (CSE / EEE / BBA)</option>
                  <option>With Finder (Safe Custody — Handover on Campus)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Finder Contact Preference
                </label>
                <select
                  value={form.finderContactPreference}
                  onChange={(e) =>
                    setForm({ ...form, finderContactPreference: e.target.value })
                  }
                  className={inputClass}
                >
                  <option>Via Campus Security / In-App Chat</option>
                  <option>In-App Chat Only</option>
                  <option>Department Desk Handover</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Public Item Description (Safe Summary) *
                </label>
                <textarea
                  rows={3}
                  placeholder="General description without giving away secret verification clues..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className={inputClass}
                />
                {errors.description && (
                  <p className="text-xs text-rose-400 mt-1">{errors.description}</p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 mb-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  Hidden Verification Note (Admin & Verification Only)
                </label>
                <textarea
                  rows={3}
                  placeholder="Note private details visible on the item (e.g., stickers, lockscreen, contents) to test claimants..."
                  value={form.hiddenVerificationNote}
                  onChange={(e) =>
                    setForm({ ...form, hiddenVerificationNote: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                Upload Item Photo (Avoid showing personal ID numbers)
              </label>
              <label
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed cursor-pointer text-xs font-medium ${
                  darkMode
                    ? "border-slate-600 text-cyan-300 hover:bg-slate-800/60"
                    : "border-slate-300 text-indigo-600 hover:bg-slate-50"
                }`}
              >
                <Upload className="w-4 h-4" />
                Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-800/60">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:opacity-95 shadow-lg shadow-teal-500/20"
              >
                Submit Found Report (+35 Points)
              </button>
            </div>
          </GlassCard>
        </form>
      </div>
    );
  };

  // --- MODULE 4: AI SMART MATCHER (Weighted Scoring Engine) ---
  const renderAiMatcher = () => {
    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Weighted Multi-Factor Matching Engine"
          title="AI Smart Matcher"
          subtitle="Dynamically evaluates Item Name (20%), Category (15%), Color (10%), Brand (10%), Location (15%), Date (10%), and Description (20%)."
          darkMode={darkMode}
        />

        {/* Clear Prototype Transparency Banner (Rules 7 & 19) */}
        <div className="p-4 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Matching Notice:</strong> High similarity scores indicate strong candidate
              matches, <strong>never proof of ownership</strong>. Visual image similarity metrics
              shown below are simulated prototype indicators; formal ownership verification is
              mandatory before item release.
            </p>
          </div>
          <span className="text-xs font-semibold text-cyan-400 shrink-0">
            {aiMatches.length} Candidate Pairs Found
          </span>
        </div>

        {aiMatches.length === 0 ? (
          <GlassCard darkMode={darkMode} className="p-12 text-center">
            <Sparkles className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <h3 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
              No Active Match Candidates
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Submit a new Lost or Found report to trigger real-time weighted matching.
            </p>
          </GlassCard>
        ) : (
          <div className="space-y-5">
            {aiMatches.map((match) => (
              <motion.div
                key={match.pairKey}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <GlassCard darkMode={darkMode} className="p-5 md:p-6">
                  {/* Top Match Score Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800/70">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500 flex flex-col items-center justify-center text-white shadow-lg">
                        <span className="text-lg font-extrabold leading-none">
                          {match.totalScore}%
                        </span>
                        <span className="text-[9px] uppercase tracking-wider mt-0.5">Match</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${match.tierColor}`}
                          >
                            {match.tier}
                          </span>
                          <span className="text-xs text-slate-400">
                            Simulated Visual Similarity (Demo):{" "}
                            <strong className="text-cyan-400">
                              {match.simulatedVisualSim}%
                            </strong>
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          Pair ID: <span className="font-mono">{match.lost.id}</span> ↔{" "}
                          <span className="font-mono">{match.found.id}</span>
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setClaimModalMatch(match)}
                        className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-95 shadow-md"
                      >
                        Submit Ownership Claim
                      </button>
                      <button
                        onClick={() => {
                          setSavedMatchIds((prev) =>
                            prev.includes(match.pairKey)
                              ? prev.filter((id) => id !== match.pairKey)
                              : [...prev, match.pairKey]
                          );
                          triggerToast(
                            match.isSaved ? "Removed from saved matches." : "Match saved to watchlist."
                          );
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border ${
                          match.isSaved
                            ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                            : "border-slate-700 text-slate-300 hover:bg-slate-800"
                        }`}
                      >
                        {match.isSaved ? "★ Saved" : "☆ Save Match"}
                      </button>
                      <button
                        onClick={() => {
                          setRejectedMatchIds((prev) => [...prev, match.pairKey]);
                          triggerToast("Suggestion dismissed.", "info");
                        }}
                        className="px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30"
                      >
                        Reject
                      </button>
                    </div>
                  </div>

                  {/* Side-by-Side Comparison Cards */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 my-5">
                    {/* Lost Card */}
                    <div
                      className={`p-4 rounded-xl border ${
                        darkMode
                          ? "bg-rose-950/15 border-rose-500/25"
                          : "bg-rose-50/60 border-rose-200"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
                          Lost Report • {match.lost.id}
                        </span>
                        <StatusBadge status={match.lost.status} />
                      </div>
                      <div className="flex gap-3">
                        <img
                          src={match.lost.images?.[0]}
                          alt={match.lost.itemName}
                          className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-700"
                        />
                        <div className="min-w-0">
                          <h4
                            className={`text-base font-bold truncate ${
                              darkMode ? "text-white" : "text-slate-900"
                            }`}
                          >
                            {match.lost.itemName}
                          </h4>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {match.lost.category} • {match.lost.brand || "Unbranded"} •{" "}
                            {match.lost.color}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            📍 {match.lost.building} ({match.lost.location})
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            🗓 {match.lost.date} • Reporter ID:{" "}
                            {maskStudentId(match.lost.reporterId)}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-300 mt-3 line-clamp-2">
                        {match.lost.description}
                      </p>
                    </div>

                    {/* Found Card */}
                    <div
                      className={`p-4 rounded-xl border ${
                        darkMode
                          ? "bg-emerald-950/15 border-emerald-500/25"
                          : "bg-emerald-50/60 border-emerald-200"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                          Found Report • {match.found.id}
                        </span>
                        <StatusBadge status={match.found.status} />
                      </div>
                      <div className="flex gap-3">
                        <img
                          src={match.found.images?.[0]}
                          alt={match.found.itemName}
                          className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-700"
                        />
                        <div className="min-w-0">
                          <h4
                            className={`text-base font-bold truncate ${
                              darkMode ? "text-white" : "text-slate-900"
                            }`}
                          >
                            {match.found.itemName}
                          </h4>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {match.found.category} • {match.found.brand || "Unbranded"} •{" "}
                            {match.found.color}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            📍 {match.found.building} ({match.found.location})
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            🗓 {match.found.date} • Stored: {match.found.storageLocation}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-300 mt-3 line-clamp-2">
                        {match.found.description}
                      </p>
                    </div>
                  </div>

                  {/* Weighted Factor Breakdown */}
                  <div>
                    <p className="text-xs font-semibold text-slate-400 mb-2.5">
                      Weighted Matching Factor Breakdown
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                      {match.breakdown.map((b) => (
                        <div
                          key={b.label}
                          className={`p-2.5 rounded-xl border text-center ${
                            darkMode
                              ? "bg-slate-800/50 border-slate-700/60"
                              : "bg-slate-50 border-slate-200"
                          }`}
                        >
                          <p className="text-[11px] text-slate-400">{b.label}</p>
                          <p className="text-sm font-bold text-cyan-400 mt-0.5">
                            {b.score}/{b.max}
                          </p>
                          <p className="text-[10px] text-slate-500">Weight {b.weight}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // --- MODULE 5: LOST & FOUND GALLERY ---
  const GallerySection = () => {
    const [tab, setTab] = useState("All Items");
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [buildingFilter, setBuildingFilter] = useState("All");
    const [sortBy, setSortBy] = useState("newest");
    const [viewMode, setViewMode] = useState("grid");
    const [visibleCount, setVisibleCount] = useState(6);

    const tabs = [
      "All Items",
      "Lost Items",
      "Found Items",
      "Recently Added",
      "Potential Matches",
      "Successfully Returned",
    ];

    const filteredItems = useMemo(() => {
      let all = [...lostItems, ...foundItems];
      if (tab === "Lost Items") all = all.filter((i) => i.type === "lost");
      if (tab === "Found Items") all = all.filter((i) => i.type === "found");
      if (tab === "Potential Matches")
        all = all.filter((i) => ["Potential Match", "Matched"].includes(i.status));
      if (tab === "Successfully Returned") all = all.filter((i) => i.status === "Returned");

      if (search.trim()) {
        const q = search.toLowerCase();
        all = all.filter(
          (i) =>
            i.itemName.toLowerCase().includes(q) ||
            i.description.toLowerCase().includes(q) ||
            i.id.toLowerCase().includes(q)
        );
      }
      if (categoryFilter !== "All") all = all.filter((i) => i.category === categoryFilter);
      if (buildingFilter !== "All") all = all.filter((i) => i.building === buildingFilter);

      all.sort((a, b) => {
        if (sortBy === "newest") return new Date(b.date) - new Date(a.date);
        if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
        return a.itemName.localeCompare(b.itemName);
      });

      return all;
    }, [lostItems, foundItems, tab, search, categoryFilter, buildingFilter, sortBy]);

    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Visual Campus Directory"
          title="Lost & Found Gallery"
          subtitle="Browse reported campus items with multi-dimensional filters. Private verification clues remain protected."
          darkMode={darkMode}
          rightContent={
            <div className="flex items-center gap-1 p-1 rounded-xl border border-slate-700/70 bg-slate-900/50">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg ${
                  viewMode === "grid" ? "bg-indigo-600 text-white" : "text-slate-400"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg ${
                  viewMode === "list" ? "bg-indigo-600 text-white" : "text-slate-400"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          }
        />

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                tab === t
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                  : darkMode
                  ? "bg-slate-900/70 text-slate-400 border border-slate-800 hover:text-white"
                  : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Filters */}
        <GlassCard darkMode={darkMode} className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search item name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`w-full pl-10 pr-3.5 py-2 rounded-xl border text-sm outline-none ${
                  darkMode
                    ? "bg-slate-800/80 border-slate-700 text-white"
                    : "bg-white border-slate-300 text-slate-900"
                }`}
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={`px-3.5 py-2 rounded-xl border text-sm outline-none ${
                darkMode
                  ? "bg-slate-800/80 border-slate-700 text-white"
                  : "bg-white border-slate-300 text-slate-900"
              }`}
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={buildingFilter}
              onChange={(e) => setBuildingFilter(e.target.value)}
              className={`px-3.5 py-2 rounded-xl border text-sm outline-none ${
                darkMode
                  ? "bg-slate-800/80 border-slate-700 text-white"
                  : "bg-white border-slate-300 text-slate-900"
              }`}
            >
              <option value="All">All Campus Buildings</option>
              {BUILDINGS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-3.5 py-2 rounded-xl border text-sm outline-none ${
                darkMode
                  ? "bg-slate-800/80 border-slate-700 text-white"
                  : "bg-white border-slate-300 text-slate-900"
              }`}
            >
              <option value="newest">Sort: Newest First</option>
              <option value="oldest">Sort: Oldest First</option>
              <option value="name">Sort: Item Name (A–Z)</option>
            </select>
          </div>
        </GlassCard>

        {/* Grid / List Display */}
        {filteredItems.length === 0 ? (
          <GlassCard darkMode={darkMode} className="p-12 text-center">
            <ImageIcon className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <h3 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
              No Matching Items Found
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Try clearing one of your active filters or search terms.
            </p>
          </GlassCard>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.slice(0, visibleCount).map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <GlassCard
                  darkMode={darkMode}
                  onClick={() => setSelectedItemModal(item)}
                  className="overflow-hidden cursor-pointer flex flex-col h-full group"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={item.images?.[0]}
                      alt={item.itemName}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                          item.type === "lost"
                            ? "bg-rose-600/90 text-white"
                            : "bg-emerald-600/90 text-white"
                        }`}
                      >
                        {item.type}
                      </span>
                      {item.urgency === "Emergency" && <StatusBadge status="Emergency" />}
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <StatusBadge status={item.status} />
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                        <span className="font-mono text-cyan-400">{item.id}</span>
                        <span>{item.date}</span>
                      </div>
                      <h3
                        className={`text-base font-bold ${
                          darkMode ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {item.itemName}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
                      <span className="truncate max-w-[70%]">📍 {item.building}</span>
                      <span className="text-indigo-400 font-semibold">Details →</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredItems.slice(0, visibleCount).map((item) => (
              <GlassCard
                key={item.id}
                darkMode={darkMode}
                onClick={() => setSelectedItemModal(item)}
                className="p-4 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.images?.[0]}
                    alt={item.itemName}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-cyan-400">{item.id}</span>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                          item.type === "lost"
                            ? "bg-rose-500/20 text-rose-400"
                            : "bg-emerald-500/20 text-emerald-400"
                        }`}
                      >
                        {item.type}
                      </span>
                    </div>
                    <h4
                      className={`text-base font-bold mt-0.5 ${
                        darkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {item.itemName}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {item.building} • {item.location} • {item.date}
                    </p>
                  </div>
                </div>
                <StatusBadge status={item.status} />
              </GlassCard>
            ))}
          </div>
        )}

        {visibleCount < filteredItems.length && (
          <div className="text-center">
            <button
              onClick={() => setVisibleCount((c) => c + 6)}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              Load More Items ({filteredItems.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    );
  };

  // --- MODULE 6 & BONUS: CAMPUS LOCATION TRACKER & ILLUSTRATIVE CAMPUS MAP ---
  const CampusLocationSection = ({ isMapView = false }) => {
    const [selectedBuilding, setSelectedBuilding] = useState("All");
    const [floorFilter, setFloorFilter] = useState("");

    const buildingStats = useMemo(() => {
      return BUILDINGS.map((b) => {
        const lostCount = lostItems.filter((i) => i.building === b).length;
        const foundCount = foundItems.filter((i) => i.building === b).length;
        return {
          name: b,
          lostCount,
          foundCount,
          total: lostCount + foundCount,
        };
      });
    }, [lostItems, foundItems]);

    const filteredLocationItems = useMemo(() => {
      return [...lostItems, ...foundItems].filter((item) => {
        if (selectedBuilding !== "All" && item.building !== selectedBuilding) return false;
        if (
          floorFilter.trim() &&
          !`${item.floor} ${item.classroom} ${item.location}`
            .toLowerCase()
            .includes(floorFilter.toLowerCase())
        )
          return false;
        return true;
      });
    }, [lostItems, foundItems, selectedBuilding, floorFilter]);

    return (
      <div className="space-y-6">
        <SectionHeader
          badge={isMapView ? "Illustrative Campus Spatial Heatmap" : "Zone & Building Explorer"}
          title={isMapView ? "BUBT Campus Lost & Found Map" : "Campus Location Tracker"}
          subtitle="Explore item incidents across BUBT Rupnagar Permanent Campus buildings, labs, library, and common zones."
          darkMode={darkMode}
        />

        {/* Illustrative Campus Schematic (Clearly Labeled per Rule 9) */}
        <GlassCard darkMode={darkMode} className="p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3
                className={`text-base font-semibold ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
              >
                BUBT Campus Zone Map (Illustrative Schematic)
              </h3>
              <p className="text-xs text-slate-400">
                Click any campus zone block below to filter lost & found activity by building.
              </p>
            </div>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Illustrative Campus Layout (Not GPS Coordinates)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {buildingStats.map((b) => {
              const isSelected = selectedBuilding === b.name;
              const isHotspot = b.total >= 2;
              return (
                <button
                  key={b.name}
                  type="button"
                  onClick={() => setSelectedBuilding(isSelected ? "All" : b.name)}
                  className={`p-4 rounded-2xl border text-left transition relative overflow-hidden ${
                    isSelected
                      ? "border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-500/10"
                      : darkMode
                      ? "bg-slate-800/55 border-slate-700/80 hover:border-indigo-500/50"
                      : "bg-slate-50 border-slate-200 hover:border-indigo-400"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Building2 className="w-4 h-4 text-indigo-400" />
                    {isHotspot && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400">
                        High Activity
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs font-bold line-clamp-2 ${
                      darkMode ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {b.name}
                  </p>
                  <div className="flex items-center gap-3 mt-3 text-xs">
                    <span className="text-rose-400 font-semibold">Lost: {b.lostCount}</span>
                    <span className="text-emerald-400 font-semibold">Found: {b.foundCount}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Floor / Room Filter + Results */}
        <GlassCard darkMode={darkMode} className="p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">Selected Zone:</span>
              <span className="text-xs font-bold text-cyan-400">{selectedBuilding}</span>
              {selectedBuilding !== "All" && (
                <button
                  onClick={() => setSelectedBuilding("All")}
                  className="text-xs text-rose-400 hover:underline"
                >
                  (Reset)
                </button>
              )}
            </div>
            <input
              type="text"
              placeholder="Filter by floor, room, or spot (e.g., 402, Library)..."
              value={floorFilter}
              onChange={(e) => setFloorFilter(e.target.value)}
              className={`sm:w-80 px-3.5 py-2 rounded-xl border text-xs outline-none ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-white"
                  : "bg-white border-slate-300 text-slate-900"
              }`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredLocationItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItemModal(item)}
                className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between gap-3 ${
                  darkMode
                    ? "bg-slate-800/45 border-slate-700/70 hover:border-cyan-500/40"
                    : "bg-slate-50 border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        item.type === "lost"
                          ? "bg-rose-500/20 text-rose-400"
                          : "bg-emerald-500/20 text-emerald-400"
                      }`}
                    >
                      {item.type === "lost" ? "Last Seen" : "Found At"}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        darkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {item.itemName}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {item.building} • {item.floor} • {item.classroom || item.location}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    );
  };

  // --- MODULE 7: COMMUNICATION CENTER (Local Prototype Messaging) ---
  const CommunicationSection = () => {
    const [activeChatId, setActiveChatId] = useState(conversations[0]?.id || "CHAT-01");
    const [draftMsg, setDraftMsg] = useState("");
    const [chatSearch, setChatSearch] = useState("");

    const activeChat = conversations.find((c) => c.id === activeChatId) || conversations[0];

    const sendMessage = (e) => {
      e.preventDefault();
      if (!draftMsg.trim() || !activeChat) return;
      const newMessage = {
        id: `m-${Date.now()}`,
        sender: "me",
        text: draftMsg.trim(),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeChat.id
            ? { ...c, unread: 0, messages: [...c.messages, newMessage] }
            : c
        )
      );
      setDraftMsg("");
    };

    const filteredChats = conversations.filter(
      (c) =>
        c.participantName.toLowerCase().includes(chatSearch.toLowerCase()) ||
        c.itemTitle.toLowerCase().includes(chatSearch.toLowerCase())
    );

    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Privacy-Shielded Campus Messaging"
          title="Communication Center"
          subtitle="Coordinate safe campus handovers without exposing personal phone numbers. Messages are stored locally in this frontend prototype."
          darkMode={darkMode}
        />

        <GlassCard darkMode={darkMode} className="overflow-hidden grid grid-cols-1 lg:grid-cols-3 min-h-[500px]">
          {/* Chat List */}
          <div className="border-b lg:border-b-0 lg:border-r border-slate-800/70 p-4 flex flex-col">
            <div className="relative mb-3">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
                className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs outline-none ${
                  darkMode
                    ? "bg-slate-800/80 border-slate-700 text-white"
                    : "bg-slate-50 border-slate-200 text-slate-900"
                }`}
              />
            </div>

            <div className="space-y-2 flex-1 overflow-y-auto">
              {filteredChats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => {
                    setActiveChatId(chat.id);
                    setConversations((prev) =>
                      prev.map((c) => (c.id === chat.id ? { ...c, unread: 0 } : c))
                    );
                  }}
                  className={`w-full p-3 rounded-xl text-left transition border ${
                    activeChat?.id === chat.id
                      ? "bg-indigo-600/20 border-indigo-500/40"
                      : darkMode
                      ? "bg-slate-800/40 border-transparent hover:border-slate-700"
                      : "bg-slate-50 border-transparent hover:border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold truncate ${
                        darkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {chat.participantName}
                    </span>
                    {chat.unread > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500 text-slate-950">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-cyan-400 truncate mt-0.5">{chat.itemTitle}</p>
                  <p className="text-xs text-slate-400 truncate mt-1">
                    {chat.messages[chat.messages.length - 1]?.text}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-800/60 text-[11px] text-slate-500">
              Prototype Notice: Local simulated chat session. Real-time multi-user messaging
              requires backend WebSocket integration.
            </div>
          </div>

          {/* Active Thread */}
          <div className="lg:col-span-2 flex flex-col justify-between p-4 md:p-5">
            {activeChat ? (
              <>
                <div className="pb-3 border-b border-slate-800/70 flex items-center justify-between">
                  <div>
                    <h4
                      className={`text-sm font-bold ${
                        darkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {activeChat.participantName}
                    </h4>
                    <p className="text-xs text-cyan-400">{activeChat.itemTitle}</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400">
                    ● Safe Handover Channel
                  </span>
                </div>

                <div className="flex-1 py-4 space-y-3 overflow-y-auto max-h-[330px]">
                  {activeChat.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.sender === "me" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                          msg.sender === "me"
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm"
                            : darkMode
                            ? "bg-slate-800 text-slate-200 rounded-bl-sm"
                            : "bg-slate-100 text-slate-800 rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.time}</span>
                    </div>
                  ))}
                </div>

                <form onSubmit={sendMessage} className="pt-3 border-t border-slate-800/70 flex gap-2">
                  <input
                    type="text"
                    placeholder="Coordinate campus desk pickup time (e.g., Building 1 Security Desk at 2 PM)..."
                    value={draftMsg}
                    onChange={(e) => setDraftMsg(e.target.value)}
                    className={`flex-1 px-4 py-2.5 rounded-xl border text-xs outline-none ${
                      darkMode
                        ? "bg-slate-800 border-slate-700 text-white"
                        : "bg-white border-slate-300 text-slate-900"
                    }`}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send
                  </button>
                </form>
              </>
            ) : (
              <div className="m-auto text-center text-slate-400 text-sm">
                Select a conversation to view messages.
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    );
  };

  // --- MODULE 8: CLAIM & VERIFICATION ---
  const renderClaimVerification = () => {
    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Zero-Leakage Ownership Proof"
          title="Claim & Verification Center"
          subtitle="Verify secret ownership clues before approving item release. Private clues are never disclosed prior to verification."
          darkMode={darkMode}
          rightContent={
            <button
              onClick={() => setActiveSection("ai-matcher")}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              + New Claim from AI Matcher
            </button>
          }
        />

        <div className="space-y-4">
          {claims.map((claim) => (
            <GlassCard key={claim.id} darkMode={darkMode} className="p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800/70">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-xs font-mono text-cyan-400">{claim.id}</span>
                    <h3
                      className={`text-base font-bold ${
                        darkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {claim.itemName}
                    </h3>
                    <StatusBadge status={claim.status} />
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Claimant: <strong>{claim.claimantName}</strong> (ID:{" "}
                    {maskStudentId(claim.claimantId)}) • Linked Pair: {claim.lostItemId} ↔{" "}
                    {claim.foundItemId} • Submitted: {claim.submittedAt}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {claim.status !== "Returned" && (
                    <>
                      <button
                        onClick={() => handleUpdateClaimStatus(claim.id, "Approved")}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30"
                      >
                        Approve Claim
                      </button>
                      <button
                        onClick={() => handleUpdateClaimStatus(claim.id, "Ready for Collection")}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-600/30"
                      >
                        Ready for Collection
                      </button>
                      <button
                        onClick={() => handleUpdateClaimStatus(claim.id, "Returned")}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500"
                      >
                        Confirm Handover
                      </button>
                      <button
                        onClick={() => handleUpdateClaimStatus(claim.id, "Rejected")}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {claim.handoverReceipt && (
                    <button
                      onClick={() => setReceiptModalData(claim)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-purple-600/20 text-purple-300 border border-purple-500/30 flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Handover Receipt
                    </button>
                  )}
                </div>
              </div>

              {/* Submitted Verification Evidence */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                <div
                  className={`p-3 rounded-xl border ${
                    darkMode ? "bg-slate-800/50 border-slate-700/60" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <p className="text-[11px] font-semibold text-amber-400 mb-1">
                    Secret Identifying Mark
                  </p>
                  <p className="text-xs text-slate-300">{claim.verificationAnswers.uniqueMark}</p>
                </div>
                <div
                  className={`p-3 rounded-xl border ${
                    darkMode ? "bg-slate-800/50 border-slate-700/60" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <p className="text-[11px] font-semibold text-cyan-400 mb-1">
                    Contents / Serial Proof
                  </p>
                  <p className="text-xs text-slate-300">
                    {claim.verificationAnswers.contentsOrSerial}
                  </p>
                </div>
                <div
                  className={`p-3 rounded-xl border ${
                    darkMode ? "bg-slate-800/50 border-slate-700/60" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <p className="text-[11px] font-semibold text-purple-400 mb-1">
                    Supporting Evidence & Demo QR Token
                  </p>
                  <p className="text-xs text-slate-300">{claim.evidenceNote}</p>
                  <p className="text-[11px] font-mono text-emerald-400 mt-1">
                    Token: {claim.qrCodeToken}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    );
  };

  // --- MODULE 9: ITEM TRACKING ---
  const renderItemTracking = () => {
    return (
      <div className="space-y-6">
        <SectionHeader
          badge="End-to-End Lifecycle Audit"
          title="Item Recovery Timeline Tracking"
          subtitle="Track every stage from initial report submission through AI matching, ownership verification, and campus handover."
          darkMode={darkMode}
        />

        <div className="space-y-5">
          {lostItems.map((item) => {
            const steps = item.timeline || [];
            const completedCount = steps.filter((s) => s.done).length;
            const progressPct =
              steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 25;

            return (
              <GlassCard key={item.id} darkMode={darkMode} className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                        Tracking ID: {item.id}
                      </span>
                      <StatusBadge status={item.status} />
                    </div>
                    <h3
                      className={`text-lg font-bold mt-1.5 ${
                        darkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {item.itemName}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {item.building} • Last Updated: {item.date}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <span className="text-xs font-semibold text-cyan-400">
                      Progress: {progressPct}%
                    </span>
                    <div className="w-44 h-2 rounded-full bg-slate-800 mt-1.5 overflow-hidden">
                      <div
                        style={{ width: `${progressPct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Horizontal / Responsive Timeline Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
                  {steps.map((st, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-xl border ${
                        st.done
                          ? "border-emerald-500/35 bg-emerald-500/10"
                          : darkMode
                          ? "border-slate-800 bg-slate-800/35"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {st.done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        <span
                          className={`text-xs font-semibold ${
                            st.done
                              ? darkMode
                                ? "text-white"
                                : "text-slate-900"
                              : "text-slate-400"
                          }`}
                        >
                          {st.step}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1.5 pl-6">{st.date}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    );
  };

  // --- MODULE 10: ANALYTICS & REPORTS ---
  const AnalyticsSection = () => {
    const [timeframe, setTimeframe] = useState("Monthly");
    const ranges = [
      "Daily",
      "Weekly",
      "Monthly",
      "6-Month",
      "Yearly",
      "2-Year",
      "4-Year",
      "Lifetime",
    ];

    const currentSeries = ANALYTICS_DATA_BY_RANGE[timeframe] || ANALYTICS_DATA_BY_RANGE.Monthly;

    const totals = useMemo(() => {
      return currentSeries.reduce(
        (acc, row) => ({
          lost: acc.lost + row.lost,
          found: acc.found + row.found,
          recovered: acc.recovered + row.recovered,
        }),
        { lost: 0, found: 0, recovered: 0 }
      );
    }, [currentSeries]);

    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Campus Intelligence & Exports"
          title="Analytics & Recovery Reports"
          subtitle="Multi-horizon lost, found, and recovery performance metrics for BUBT administration."
          darkMode={darkMode}
          rightContent={
            <>
              <button
                onClick={() => handleExportData("csv")}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-700 text-cyan-300 hover:bg-slate-800 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
              <button
                onClick={() => handleExportData("json")}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Export JSON
              </button>
            </>
          }
        />

        {/* Timeframe Selector */}
        <div className="flex flex-wrap gap-2">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setTimeframe(r)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                timeframe === r
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white"
                  : darkMode
                  ? "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                  : "bg-white border border-slate-200 text-slate-600"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Period Totals */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <GlassCard darkMode={darkMode} className="p-4">
            <p className="text-xs text-slate-400">{timeframe} Lost Volume</p>
            <p className="text-2xl font-bold text-purple-400 mt-1">{totals.lost}</p>
          </GlassCard>
          <GlassCard darkMode={darkMode} className="p-4">
            <p className="text-xs text-slate-400">{timeframe} Found Volume</p>
            <p className="text-2xl font-bold text-cyan-400 mt-1">{totals.found}</p>
          </GlassCard>
          <GlassCard darkMode={darkMode} className="p-4">
            <p className="text-xs text-slate-400">{timeframe} Recovery Rate</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">
              {totals.lost > 0 ? Math.round((totals.recovered / totals.lost) * 100) : 0}% (
              {totals.recovered} items)
            </p>
          </GlassCard>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard darkMode={darkMode} className="p-5">
            <h3 className={`text-base font-semibold mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}>
              {timeframe} Lost vs Found Comparison
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={currentSeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#1e293b" : "#e2e8f0"} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: darkMode ? "#0f172a" : "#ffffff",
                      borderColor: "#334155",
                      borderRadius: "12px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="lost" name="Lost Items" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="found" name="Found Items" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard darkMode={darkMode} className="p-5">
            <h3 className={`text-base font-semibold mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}>
              {timeframe} Recovery Trend Area
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentSeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#1e293b" : "#e2e8f0"} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: darkMode ? "#0f172a" : "#ffffff",
                      borderColor: "#334155",
                      borderRadius: "12px",
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="recovered"
                    name="Successful Recoveries"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  };

  // --- MODULE 11: ADMIN MANAGEMENT (With Role Switcher & Duplicate Detection) ---
  const renderAdminManagement = () => {
    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Campus Governance Prototype"
          title="Admin Management & Moderation"
          subtitle="Verify submissions, detect duplicate reports, review ownership claims, and simulate role-based UI views."
          darkMode={darkMode}
          rightContent={
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Preview Role:</span>
              {["Student", "Finder", "Administrator"].map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setActiveRole(r);
                    triggerToast(`Switched UI role preview to ${r}.`, "info");
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                    activeRole === r
                      ? "bg-purple-600 text-white"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          }
        />

        {/* Security Disclaimer (Rule 14 & 19) */}
        <div className="p-4 rounded-2xl border border-amber-500/35 bg-amber-500/10 flex items-start gap-3">
          <Shield className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-300">
            <strong>Frontend Prototype Notice:</strong> Active role preview is currently set to{" "}
            <strong className="text-amber-300">{activeRole}</strong>. In production, administrative
            moderation, user suspension, and claim approvals require server-side authentication and
            role-based access control (RBAC).
          </p>
        </div>

        {/* Duplicate Report Detection */}
        <GlassCard darkMode={darkMode} className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h3
              className={`text-base font-semibold flex items-center gap-2 ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              <Copy className="w-4 h-4 text-amber-400" />
              Automated Duplicate Report Suggestions ({duplicateSuggestions.length})
            </h3>
          </div>
          {duplicateSuggestions.length === 0 ? (
            <p className="text-xs text-slate-400">No duplicate reports detected in current queue.</p>
          ) : (
            <div className="space-y-2.5">
              {duplicateSuggestions.map((dup) => (
                <div
                  key={dup.id}
                  className="p-3.5 rounded-xl border border-amber-500/25 bg-amber-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-semibold text-amber-300">
                      Potential Duplicate ({dup.similarity}% overlap)
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      <strong>{dup.itemA.id}</strong> ({dup.itemA.itemName}) vs{" "}
                      <strong>{dup.itemB.id}</strong> ({dup.itemB.itemName}) — Both in{" "}
                      {dup.itemA.category}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteLostItem(dup.itemB.id)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 shrink-0"
                  >
                    Merge & Remove Duplicate ({dup.itemB.id})
                  </button>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* All Reports Moderation Table */}
        <GlassCard darkMode={darkMode} className="p-5 overflow-x-auto">
          <h3 className={`text-base font-semibold mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}>
            Campus Reports Moderation Queue
          </h3>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2.5 px-3">Report ID</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Item</th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {[...lostItems, ...foundItems].map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/30">
                  <td className="py-3 px-3 font-mono text-cyan-400">{item.id}</td>
                  <td className="py-3 px-3 uppercase font-semibold">{item.type}</td>
                  <td className="py-3 px-3 font-medium text-white">{item.itemName}</td>
                  <td className="py-3 px-3 text-slate-400">{item.building}</td>
                  <td className="py-3 px-3">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="py-3 px-3 text-right space-x-2">
                    <button
                      onClick={() => setSelectedItemModal(item)}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
                    >
                      Inspect
                    </button>
                    {item.type === "lost" && (
                      <button
                        onClick={() => handleDeleteLostItem(item.id)}
                        className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/30"
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </div>
    );
  };

  // --- MODULE 12: PROFILE & SETTINGS (Plus My Reports / My Claims Shortcut Support) ---
  const renderProfileAndSettings = (focusTab = "settings") => {
    return (
      <div className="space-y-6">
        <SectionHeader
          badge="BUBT Student & Faculty Identity"
          title="Profile, Privacy & Account Settings"
          subtitle="Manage your BUBT academic details, privacy protections, notification preferences, and personal report history."
          darkMode={darkMode}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <GlassCard darkMode={darkMode} className="p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                {userProfile.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <h3 className={`text-lg font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
                  {userProfile.name}
                </h3>
                <p className="text-xs text-cyan-400 font-mono">
                  ID:{" "}
                  {userProfile.hideStudentId
                    ? maskStudentId(userProfile.studentId)
                    : userProfile.studentId}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Intake {userProfile.intake} • Sec {userProfile.section}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/70 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Department</span>
                <span className={darkMode ? "text-slate-200" : "text-slate-800"}>
                  {userProfile.department}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Recovery Points</span>
                <span className="text-amber-400 font-bold">{rewardPoints} pts</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Active Role</span>
                <span className="text-purple-400 font-semibold">{activeRole}</span>
              </div>
            </div>
          </GlassCard>

          {/* Editable Preferences */}
          <GlassCard darkMode={darkMode} className="p-6 lg:col-span-2 space-y-4">
            <h3 className={`text-base font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
              Academic & Privacy Preferences
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Full Name</label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl border text-sm ${
                    darkMode
                      ? "bg-slate-800 border-slate-700 text-white"
                      : "bg-white border-slate-300 text-slate-900"
                  }`}
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  BUBT Student ID (Masked Publicly)
                </label>
                <input
                  type="text"
                  value={userProfile.studentId}
                  onChange={(e) => setUserProfile({ ...userProfile, studentId: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl border text-sm ${
                    darkMode
                      ? "bg-slate-800 border-slate-700 text-white"
                      : "bg-white border-slate-300 text-slate-900"
                  }`}
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Department</label>
                <input
                  type="text"
                  value={userProfile.department}
                  onChange={(e) => setUserProfile({ ...userProfile, department: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl border text-sm ${
                    darkMode
                      ? "bg-slate-800 border-slate-700 text-white"
                      : "bg-white border-slate-300 text-slate-900"
                  }`}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Intake</label>
                  <input
                    type="text"
                    value={userProfile.intake}
                    onChange={(e) => setUserProfile({ ...userProfile, intake: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl border text-sm ${
                      darkMode
                        ? "bg-slate-800 border-slate-700 text-white"
                        : "bg-white border-slate-300 text-slate-900"
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Section</label>
                  <input
                    type="text"
                    value={userProfile.section}
                    onChange={(e) => setUserProfile({ ...userProfile, section: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl border text-sm ${
                      darkMode
                        ? "bg-slate-800 border-slate-700 text-white"
                        : "bg-white border-slate-300 text-slate-900"
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                {
                  key: "hideStudentId",
                  label: "Mask full Student ID on public reports",
                },
                {
                  key: "chatOnlyContact",
                  label: "Hide personal phone number (In-app chat only)",
                },
                {
                  key: "notifyMatches",
                  label: "Alert me when AI Match score ≥ 75%",
                },
                {
                  key: "notifyClaims",
                  label: "Notify on Claim verification updates",
                },
              ].map((toggle) => (
                <label
                  key={toggle.key}
                  className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer text-xs ${
                    darkMode
                      ? "bg-slate-800/50 border-slate-700 text-slate-200"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  <span>{toggle.label}</span>
                  <input
                    type="checkbox"
                    checked={userProfile[toggle.key]}
                    onChange={(e) =>
                      setUserProfile({ ...userProfile, [toggle.key]: e.target.checked })
                    }
                    className="accent-indigo-500 w-4 h-4"
                  />
                </label>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => triggerToast("Profile & privacy settings saved.")}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white"
              >
                Save Preferences
              </button>
            </div>
          </GlassCard>
        </div>

        {/* My Reports & My Claims Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard darkMode={darkMode} className="p-5">
            <h3 className={`text-base font-semibold mb-3 ${darkMode ? "text-white" : "text-slate-900"}`}>
              My Submitted Reports ({lostItems.length + foundItems.length})
            </h3>
            <div className="space-y-2.5">
              {[...lostItems.slice(0, 3), ...foundItems.slice(0, 2)].map((r) => (
                <div
                  key={r.id}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                    darkMode ? "bg-slate-800/40 border-slate-700/70" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div>
                    <span className="font-mono text-cyan-400 mr-2">{r.id}</span>
                    <span className="font-semibold">{r.itemName}</span>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard darkMode={darkMode} className="p-5">
            <h3 className={`text-base font-semibold mb-3 ${darkMode ? "text-white" : "text-slate-900"}`}>
              My Ownership Claims ({claims.length})
            </h3>
            <div className="space-y-2.5">
              {claims.map((c) => (
                <div
                  key={c.id}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                    darkMode ? "bg-slate-800/40 border-slate-700/70" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div>
                    <span className="font-mono text-purple-400 mr-2">{c.id}</span>
                    <span className="font-semibold">{c.itemName}</span>
                  </div>
                  <StatusBadge status={c.status} />
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    );
  };

  // --- BONUS MODULE: QR VERIFICATION (Demo Token Generator & Verifier) ---
  const QrVerificationSection = () => {
    const [selectedClaimId, setSelectedClaimId] = useState(claims[0]?.id || "");
    const [verifyInput, setVerifyInput] = useState("");
    const [verifyResult, setVerifyResult] = useState(null);

    const activeClaim = claims.find((c) => c.id === selectedClaimId) || claims[0];

    const handleVerifyToken = (e) => {
      e.preventDefault();
      const matched = claims.find(
        (c) => c.qrCodeToken.toLowerCase() === verifyInput.trim().toLowerCase()
      );
      if (matched) {
        setVerifyResult({
          valid: true,
          claim: matched,
        });
        triggerToast(`Demo claim code matched for ${matched.itemName}!`);
      } else {
        setVerifyResult({ valid: false });
        triggerToast("No matching demo claim token found.", "error");
      }
    };

    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Demo Handover Token System"
          title="QR Claim Verification"
          subtitle="Generate and verify demo claim codes during physical item collection at the BUBT Proctor or Library Desk."
          darkMode={darkMode}
        />

        <div className="p-4 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 text-xs text-slate-300">
          <strong>Prototype Notice:</strong> QR codes and claim tokens displayed here are simulated
          frontend demo identifiers for workflow demonstration. Cryptographic signing and live
          gate-scanner authentication require a secure backend service.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Generate Demo QR */}
          <GlassCard darkMode={darkMode} className="p-6 flex flex-col items-center text-center">
            <h3 className={`text-base font-bold mb-2 ${darkMode ? "text-white" : "text-slate-900"}`}>
              Generate Demo Claim QR Pass
            </h3>
            <select
              value={selectedClaimId}
              onChange={(e) => setSelectedClaimId(e.target.value)}
              className={`w-full max-w-xs px-3.5 py-2 rounded-xl border text-xs mb-5 ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-white"
                  : "bg-white border-slate-300 text-slate-900"
              }`}
            >
              {claims.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id} — {c.itemName} ({c.status})
                </option>
              ))}
            </select>

            {activeClaim && (
              <div className="p-5 rounded-2xl bg-white text-slate-900 shadow-xl">
                {/* Deterministic SVG Demo QR Matrix */}
                <svg width="160" height="160" viewBox="0 0 160 160" className="mx-auto">
                  <rect width="160" height="160" fill="#ffffff" />
                  <rect x="12" y="12" width="36" height="36" fill="none" stroke="#0f172a" strokeWidth="6" />
                  <rect x="22" y="22" width="16" height="16" fill="#0f172a" />
                  <rect x="112" y="12" width="36" height="36" fill="none" stroke="#0f172a" strokeWidth="6" />
                  <rect x="122" y="22" width="16" height="16" fill="#0f172a" />
                  <rect x="12" y="112" width="36" height="36" fill="none" stroke="#0f172a" strokeWidth="6" />
                  <rect x="22" y="122" width="16" height="16" fill="#0f172a" />
                  {Array.from({ length: 36 }).map((_, idx) => {
                    const row = Math.floor(idx / 6);
                    const col = idx % 6;
                    const charCode = activeClaim.qrCodeToken.charCodeAt(
                      idx % activeClaim.qrCodeToken.length
                    );
                    if ((charCode + idx) % 2 === 0) return null;
                    return (
                      <rect
                        key={idx}
                        x={58 + col * 14}
                        y={20 + row * 20}
                        width="10"
                        height="12"
                        fill="#1e1b4b"
                      />
                    );
                  })}
                </svg>
                <p className="text-xs font-mono font-bold mt-3 text-indigo-700">
                  {activeClaim.qrCodeToken}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">Demo Verification Pass</p>
              </div>
            )}
          </GlassCard>

          {/* Verify Demo Claim Code */}
          <GlassCard darkMode={darkMode} className="p-6 space-y-4">
            <h3 className={`text-base font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
              Desk Officer Claim Code Check
            </h3>
            <p className="text-xs text-slate-400">
              Enter or paste a demo claim code (e.g.,{" "}
              <button
                type="button"
                onClick={() => setVerifyInput(activeClaim?.qrCodeToken || "BUBT-CLM-501-VERIFY")}
                className="text-cyan-400 underline font-mono"
              >
                {activeClaim?.qrCodeToken || "BUBT-CLM-501-VERIFY"}
              </button>
              ) to validate handover readiness.
            </p>

            <form onSubmit={handleVerifyToken} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter Demo Claim Token..."
                value={verifyInput}
                onChange={(e) => setVerifyInput(e.target.value)}
                className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs font-mono outline-none ${
                  darkMode
                    ? "bg-slate-800 border-slate-700 text-white"
                    : "bg-white border-slate-300 text-slate-900"
                }`}
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white"
              >
                Verify Code
              </button>
            </form>

            {verifyResult && (
              <div
                className={`p-4 rounded-xl border ${
                  verifyResult.valid
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-rose-500/40 bg-rose-500/10"
                }`}
              >
                {verifyResult.valid ? (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-emerald-400">
                      ✓ Valid Demo Claim Token Confirmed
                    </p>
                    <p className="text-xs text-slate-300">
                      Item: <strong>{verifyResult.claim.itemName}</strong> ({verifyResult.claim.id})
                    </p>
                    <p className="text-xs text-slate-300">
                      Claimant: {verifyResult.claim.claimantName} (
                      {maskStudentId(verifyResult.claim.claimantId)})
                    </p>
                    {verifyResult.claim.status !== "Returned" && (
                      <button
                        onClick={() =>
                          handleUpdateClaimStatus(verifyResult.claim.id, "Returned")
                        }
                        className="mt-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white"
                      >
                        Complete Physical Handover & Issue Receipt
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-rose-400">
                    ✕ Invalid or unrecognized demo token. Check the code and retry.
                  </p>
                )}
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    );
  };

  // --- BONUS MODULE: REWARD CENTER ---
  const renderRewardCenter = () => {
    const badges = [
      { title: "First Honest Report", desc: "Logged a verified campus item", unlocked: true },
      { title: "Campus Guardian", desc: "Earned 150+ Recovery Points", unlocked: rewardPoints >= 150 },
      { title: "Super Finder", desc: "Earned 300+ Recovery Points", unlocked: rewardPoints >= 300 },
      { title: "BUBT Integrity Star", desc: "5+ confirmed owner handovers", unlocked: false },
    ];

    return (
      <div className="space-y-6">
        <SectionHeader
          badge="Campus Integrity & Recognition"
          title="Helpful Finder Reward Center"
          subtitle="Celebrating honest BUBT students, teachers, and staff who return lost belongings."
          darkMode={darkMode}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard darkMode={darkMode} className="p-6 bg-gradient-to-br from-indigo-950/80 via-slate-900 to-purple-950/80">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Your Integrity Balance
              </span>
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <h2 className="text-4xl font-extrabold text-white mt-3">
              <AnimatedCounter value={rewardPoints} suffix=" pts" />
            </h2>
            <p className="text-xs text-slate-300 mt-2">
              +15 pts per Lost Report • +35 pts per Found Report • +50 pts per Confirmed Handover
            </p>
          </GlassCard>

          <GlassCard darkMode={darkMode} className="p-6 md:col-span-2">
            <h3 className={`text-base font-bold mb-3 ${darkMode ? "text-white" : "text-slate-900"}`}>
              Achievement Badges
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {badges.map((b) => (
                <div
                  key={b.title}
                  className={`p-3.5 rounded-xl border flex items-center gap-3 ${
                    b.unlocked
                      ? "border-amber-500/35 bg-amber-500/10"
                      : "border-slate-800 bg-slate-800/30 opacity-60"
                  }`}
                >
                  <Star
                    className={`w-5 h-5 shrink-0 ${
                      b.unlocked ? "text-amber-400 fill-amber-400" : "text-slate-500"
                    }`}
                  />
                  <div>
                    <p className="text-xs font-bold text-white">{b.title}</p>
                    <p className="text-[11px] text-slate-400">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Monthly Top Helpers Leaderboard */}
        <GlassCard darkMode={darkMode} className="p-5">
          <h3 className={`text-base font-bold mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}>
            Monthly Top Campus Helpers — BUBT Leaderboard
          </h3>
          <div className="space-y-2.5">
            {TOP_HELPERS.map((h) => (
              <div
                key={h.rank}
                className={`p-3.5 rounded-xl border flex items-center justify-between ${
                  darkMode ? "bg-slate-800/45 border-slate-700/70" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-indigo-600/30 text-cyan-300 font-bold text-xs flex items-center justify-center">
                    #{h.rank}
                  </span>
                  <div>
                    <p className={`text-sm font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
                      {h.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {h.dept} • {h.returns} Confirmed Returns
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-amber-400">{h.points} pts</span>
                  <p className="text-[11px] text-purple-400">{h.badge}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    );
  };

  // --- BONUS MODULE: NOTIFICATIONS CENTER ---
  const renderNotificationsPage = () => (
    <div className="space-y-6">
      <SectionHeader
        badge="Activity & Match Alerts"
        title="Notifications Center"
        subtitle="Stay updated on AI match suggestions, claim verification status, and campus recovery points."
        darkMode={darkMode}
        rightContent={
          <button
            onClick={() => {
              setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
              triggerToast("All notifications marked as read.");
            }}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white"
          >
            Mark All Read
          </button>
        }
      />

      <div className="space-y-3">
        {notifications.map((n) => (
          <GlassCard
            key={n.id}
            darkMode={darkMode}
            className={`p-4 flex items-start justify-between gap-4 ${
              n.unread ? "border-cyan-500/40" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/20 text-cyan-400 mt-0.5">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h4 className={`text-sm font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
                  {n.title}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">{n.desc}</p>
                <span className="text-[11px] text-slate-500 mt-1 block">{n.time}</span>
              </div>
            </div>
            {n.unread && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500 text-slate-950">
                New
              </span>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );

  // ============================================================================
  // 9. MODALS (Item Details Modal, Claim Submission Modal, Handover Receipt Modal)
  // ============================================================================

  const ClaimSubmissionModal = () => {
    const [uniqueMark, setUniqueMark] = useState("");
    const [contentsOrSerial, setContentsOrSerial] = useState("");
    const [lastSeenContext, setLastSeenContext] = useState("");
    const [evidenceNote, setEvidenceNote] = useState("");

    if (!claimModalMatch) return null;

    const submit = (e) => {
      e.preventDefault();
      if (!uniqueMark.trim() || !contentsOrSerial.trim()) {
        triggerToast("Please answer the ownership verification questions.", "error");
        return;
      }
      handleSubmitClaim({
        lostItemId: claimModalMatch.lost.id,
        foundItemId: claimModalMatch.found.id,
        itemName: claimModalMatch.lost.itemName,
        verificationAnswers: {
          uniqueMark,
          contentsOrSerial,
          lastSeenContext,
        },
        evidenceNote: evidenceNote || "Submitted via Smart Lost & Found Matcher",
      });
    };

    return (
      <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`w-full max-w-lg rounded-2xl border p-6 ${
            darkMode
              ? "bg-slate-900 border-slate-700 text-white"
              : "bg-white border-slate-200 text-slate-900"
          }`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 className="text-lg font-bold">Verify Item Ownership</h3>
              <p className="text-xs text-cyan-400">
                Claiming: {claimModalMatch.found.itemName} ({claimModalMatch.found.id})
              </p>
            </div>
            <button onClick={() => setClaimModalMatch(null)} className="p-1 text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4 mt-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                1. Describe a secret identifying mark, sticker, or wallpaper *
              </label>
              <input
                type="text"
                required
                placeholder="Only the real owner knows this detail..."
                value={uniqueMark}
                onChange={(e) => setUniqueMark(e.target.value)}
                className={`w-full px-3.5 py-2 rounded-xl border text-xs ${
                  darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                2. Serial number, specific contents, or internal label *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Last 4 digits of serial, cards inside wallet..."
                value={contentsOrSerial}
                onChange={(e) => setContentsOrSerial(e.target.value)}
                className={`w-full px-3.5 py-2 rounded-xl border text-xs ${
                  darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                3. Exact context when lost
              </label>
              <input
                type="text"
                placeholder="Class period, seat row, or activity..."
                value={lastSeenContext}
                onChange={(e) => setLastSeenContext(e.target.value)}
                className={`w-full px-3.5 py-2 rounded-xl border text-xs ${
                  darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Supporting Proof Note (Purchase receipt, portal ID, etc.)
              </label>
              <input
                type="text"
                placeholder="Optional reference note for Proctor office..."
                value={evidenceNote}
                onChange={(e) => setEvidenceNote(e.target.value)}
                className={`w-full px-3.5 py-2 rounded-xl border text-xs ${
                  darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"
                }`}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setClaimModalMatch(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white"
              >
                Submit Private Claim
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    );
  };

  // ============================================================================
  // 10. SECTION ROUTER & GLOBAL SEARCH RESULTS
  // ============================================================================

  const renderActiveSection = () => {
    switch (activeSection) {
      case "dashboard":
        return renderDashboard();
      case "report-lost":
        return <ReportLostFormSection />;
      case "report-found":
        return <ReportFoundFormSection />;
      case "ai-matcher":
        return renderAiMatcher();
      case "gallery":
        return <GallerySection />;
      case "location-tracker":
        return <CampusLocationSection isMapView={false} />;
      case "campus-map":
        return <CampusLocationSection isMapView={true} />;
      case "communication":
        return <CommunicationSection />;
      case "claim-verification":
      case "my-claims":
        return renderClaimVerification();
      case "item-tracking":
        return renderItemTracking();
      case "analytics":
        return <AnalyticsSection />;
      case "admin":
        return renderAdminManagement();
      case "profile":
      case "my-reports":
        return renderProfileAndSettings(activeSection);
      case "notifications":
        return renderNotificationsPage();
      case "reward-center":
        return renderRewardCenter();
      case "qr-verification":
        return <QrVerificationSection />;
      default:
        return renderDashboard();
    }
  };

  const unreadNotifCount = notifications.filter((n) => n.unread).length;

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-[#060B19] text-slate-100 selection:bg-indigo-500 selection:text-white"
          : "bg-slate-100 text-slate-900 selection:bg-indigo-600 selection:text-white"
      }`}
    >
      {/* Ambient Background Glows */}
      {darkMode && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-600/15 blur-[120px]" />
          <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-purple-600/15 blur-[130px]" />
          <div className="absolute -bottom-40 left-1/3 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        </div>
      )}

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 right-5 z-50 px-4 py-3 rounded-2xl border border-cyan-500/40 bg-slate-900/95 backdrop-blur-xl text-white shadow-2xl flex items-center gap-2.5 text-xs font-medium max-w-sm"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-72 h-full p-4 overflow-y-auto ${
                darkMode ? "bg-[#091024] border-r border-slate-800" : "bg-white border-r border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/70">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white font-bold">
                    AI
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight">Smart Matcher</p>
                    <p className="text-[10px] text-cyan-400">BUBT Campus Edition</p>
                  </div>
                </div>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-1">
                {MAIN_NAV.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveSection(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                        active
                          ? "bg-gradient-to-r from-blue-600/90 to-purple-600/90 text-white"
                          : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        {item.label}
                      </span>
                      {item.badge > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-cyan-500 text-slate-950 font-bold">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Layout Shell */}
      <div className="flex min-h-screen relative z-10">
        {/* Desktop Collapsible Sidebar */}
        <aside
          className={`hidden lg:flex flex-col shrink-0 border-r transition-all duration-300 ${
            sidebarCollapsed ? "w-20" : "w-68"
          } ${
            darkMode
              ? "bg-[#080E21]/90 backdrop-blur-2xl border-slate-800/80"
              : "bg-white/90 backdrop-blur-2xl border-slate-200"
          }`}
        >
          {/* Brand Logo */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/60">
            <div
              onClick={() => setActiveSection("dashboard")}
              className="flex items-center gap-3 cursor-pointer overflow-hidden"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white font-extrabold shrink-0 shadow-lg shadow-indigo-500/25">
                <Sparkles className="w-5 h-5" />
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <p
                    className={`text-sm font-extrabold truncate ${
                      darkMode ? "text-white" : "text-slate-900"
                    }`}
                  >
                    Smart Lost & Found
                  </p>
                  <p className="text-[11px] text-cyan-400 truncate">BUBT AI Platform</p>
                </div>
              )}
            </div>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60"
              title="Toggle Sidebar"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Primary 12 Navigation Items */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1">
            {!sidebarCollapsed && (
              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Core Modules
              </p>
            )}
            {MAIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  title={item.label}
                  className={`w-full relative flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                    active
                      ? "text-white"
                      : darkMode
                      ? "text-slate-400 hover:text-white hover:bg-slate-800/50"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/90 via-indigo-600/90 to-purple-600/90 shadow-md shadow-indigo-500/20"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-3 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </span>
                  {!sidebarCollapsed && item.badge > 0 && (
                    <span className="relative z-10 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-400 text-slate-950">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* 6 Additional Shortcuts */}
            {!sidebarCollapsed && (
              <p className="px-3 pt-4 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Quick Shortcuts
              </p>
            )}
            {SHORTCUT_NAV.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  title={item.label}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition ${
                    active
                      ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
                      : darkMode
                      ? "text-slate-400 hover:text-white hover:bg-slate-800/40"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Animated Navbar */}
          <header
            className={`h-16 sticky top-0 z-30 px-4 md:px-6 border-b flex items-center justify-between gap-4 ${
              darkMode
                ? "bg-[#060B19]/85 backdrop-blur-xl border-slate-800/80"
                : "bg-white/85 backdrop-blur-xl border-slate-200"
            }`}
          >
            <div className="flex items-center gap-3 flex-1 max-w-xl">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl border border-slate-700/70 text-slate-300"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Global Search */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Global search items, IDs (LST-2026...), buildings..."
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && globalSearch.trim()) {
                      setActiveSection("gallery");
                    }
                  }}
                  className={`w-full pl-10 pr-4 py-2 rounded-xl border text-xs outline-none transition ${
                    darkMode
                      ? "bg-slate-900/90 border-slate-800 text-white focus:border-cyan-500"
                      : "bg-slate-100 border-slate-200 text-slate-900 focus:border-indigo-500"
                  }`}
                />
                {globalSearch.trim() && (
                  <div
                    className={`absolute left-0 right-0 mt-2 rounded-2xl border p-2 shadow-2xl z-40 ${
                      darkMode
                        ? "bg-slate-900 border-slate-700"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    {[...lostItems, ...foundItems]
                      .filter(
                        (it) =>
                          it.itemName.toLowerCase().includes(globalSearch.toLowerCase()) ||
                          it.id.toLowerCase().includes(globalSearch.toLowerCase()) ||
                          it.building.toLowerCase().includes(globalSearch.toLowerCase())
                      )
                      .slice(0, 4)
                      .map((match) => (
                        <button
                          key={match.id}
                          onClick={() => {
                            setSelectedItemModal(match);
                            setGlobalSearch("");
                          }}
                          className="w-full p-2 rounded-xl hover:bg-indigo-500/15 flex items-center justify-between text-left text-xs"
                        >
                          <span>
                            <strong className="text-cyan-400 mr-2">{match.id}</strong>
                            {match.itemName}
                          </span>
                          <span className="text-slate-400">{match.building}</span>
                        </button>
                      ))}
                  </div>
                )}
              </div>
            </div>

            {/* Top Navbar Right Controls */}
            <div className="flex items-center gap-2.5">
              {/* Role Pill */}
              <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                Role: {activeRole}
              </span>

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-xl border transition ${
                  darkMode
                    ? "bg-slate-900 border-slate-800 text-amber-300 hover:border-slate-700"
                    : "bg-slate-100 border-slate-200 text-slate-700"
                }`}
                title="Toggle Dark / Light Mode"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Notification Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setNotifOpen(!notifOpen);
                    setProfileMenuOpen(false);
                  }}
                  className={`p-2 rounded-xl border relative ${
                    darkMode
                      ? "bg-slate-900 border-slate-800 text-slate-300"
                      : "bg-slate-100 border-slate-200 text-slate-700"
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className={`absolute right-0 mt-2 w-80 rounded-2xl border p-3 shadow-2xl z-40 ${
                        darkMode
                          ? "bg-slate-900 border-slate-700"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                        <span className="text-xs font-bold">Notifications</span>
                        <button
                          onClick={() => {
                            setNotifOpen(false);
                            setActiveSection("notifications");
                          }}
                          className="text-[11px] text-cyan-400 hover:underline"
                        >
                          View All
                        </button>
                      </div>
                      <div className="space-y-2">
                        {notifications.slice(0, 3).map((n) => (
                          <div
                            key={n.id}
                            className={`p-2.5 rounded-xl text-xs ${
                              darkMode ? "bg-slate-800/60" : "bg-slate-50"
                            }`}
                          >
                            <p className="font-semibold">{n.title}</p>
                            <p className="text-slate-400 text-[11px] mt-0.5">{n.desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setProfileMenuOpen(!profileMenuOpen);
                    setNotifOpen(false);
                  }}
                  className={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border ${
                    darkMode
                      ? "bg-slate-900 border-slate-800 text-slate-200"
                      : "bg-slate-100 border-slate-200 text-slate-800"
                  }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white text-[11px] font-bold flex items-center justify-center">
                    {userProfile.name[0]}
                  </div>
                  <span className="hidden sm:inline text-xs font-semibold">
                    {userProfile.name.split(" ")[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                <AnimatePresence>
                  {profileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className={`absolute right-0 mt-2 w-56 rounded-2xl border p-2 shadow-2xl z-40 text-xs ${
                        darkMode
                          ? "bg-slate-900 border-slate-700"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="px-3 py-2 border-b border-slate-800 mb-1">
                        <p className="font-bold">{userProfile.name}</p>
                        <p className="text-[11px] text-slate-400">
                          ID: {maskStudentId(userProfile.studentId)}
                        </p>
                      </div>
                      {[
                        { label: "Profile & Settings", target: "profile" },
                        { label: "My Reports", target: "my-reports" },
                        { label: "My Claims", target: "my-claims" },
                        { label: "Reward Center", target: "reward-center" },
                      ].map((item) => (
                        <button
                          key={item.target}
                          onClick={() => {
                            setActiveSection(item.target);
                            setProfileMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-indigo-500/15"
                        >
                          {item.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </header>

          {/* Main Module Content with Framer Motion Transitions */}
          <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderActiveSection()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Footer */}
          <footer
            className={`px-6 py-4 border-t text-xs flex flex-col sm:flex-row items-center justify-between gap-2 ${
              darkMode
                ? "border-slate-800/80 text-slate-500"
                : "border-slate-200 text-slate-500"
            }`}
          >
            <span>
              Smart Lost & Found Matcher • Bangladesh University of Business and Technology (BUBT)
            </span>
            <span>Lost Something? Let&apos;s Find It Together.</span>
          </footer>
        </div>
      </div>

      {/* Floating Quick Report Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setActiveSection("report-lost")}
        className="fixed bottom-6 right-6 z-30 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 text-white text-xs font-bold shadow-2xl shadow-indigo-500/40 flex items-center gap-2"
      >
        <Plus className="w-4 h-4" />
        Quick Report
      </motion.button>

      {/* Item Details Modal (Privacy-Compliant: Hides Secret Clues) */}
      <AnimatePresence>
        {selectedItemModal && (
          <div
            onClick={() => setSelectedItemModal(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-xl rounded-2xl border overflow-hidden ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-white"
                  : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              <div className="relative h-56">
                <img
                  src={selectedItemModal.images?.[0]}
                  alt={selectedItemModal.itemName}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedItemModal(null)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-4">
                  <StatusBadge status={selectedItemModal.status} />
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <span className="text-xs font-mono text-cyan-400">{selectedItemModal.id}</span>
                  <h3 className="text-xl font-bold mt-0.5">{selectedItemModal.itemName}</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {selectedItemModal.category} • {selectedItemModal.brand || "Unbranded"} •{" "}
                    {selectedItemModal.color}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedItemModal.description}
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/70">
                  <div>
                    <span className="text-slate-400 block">Building</span>
                    <span className="font-semibold">{selectedItemModal.building}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Floor / Spot</span>
                    <span className="font-semibold">
                      {selectedItemModal.floor} • {selectedItemModal.location}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Date & Time</span>
                    <span className="font-semibold">
                      {selectedItemModal.date} ({selectedItemModal.time})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Reported By (Masked)</span>
                    <span className="font-semibold">
                      {maskStudentId(
                        selectedItemModal.reporterId || selectedItemModal.finderId
                      )}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-center gap-2">
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>
                    Secret ownership clues and private contact numbers are hidden for security.
                  </span>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => {
                      setSelectedItemModal(null);
                      setActiveSection("ai-matcher");
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white"
                  >
                    Check AI Matches
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Claim Modal */}
      <ClaimSubmissionModal />

      {/* Printable Handover Receipt Modal */}
      <AnimatePresence>
        {receiptModalData && receiptModalData.handoverReceipt && (
          <div
            onClick={() => setReceiptModalData(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-white text-slate-900 p-6 shadow-2xl space-y-4"
            >
              <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase text-indigo-600">
                    BUBT Digital Handover Record
                  </p>
                  <h3 className="text-lg font-extrabold">Item Handover Receipt</h3>
                </div>
                <button onClick={() => setReceiptModalData(null)}>
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Receipt No:</span>
                  <span className="font-mono font-bold">
                    {receiptModalData.handoverReceipt.receiptNo}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Claim ID:</span>
                  <span className="font-mono">{receiptModalData.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Item Returned:</span>
                  <span className="font-bold">{receiptModalData.itemName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Return Date:</span>
                  <span>{receiptModalData.handoverReceipt.returnDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Finder:</span>
                  <span>{receiptModalData.handoverReceipt.finderName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Receiver (Owner):</span>
                  <span className="font-semibold">
                    {receiptModalData.handoverReceipt.receiverName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Verified By:</span>
                  <span>{receiptModalData.handoverReceipt.verifiedBy}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Receipt
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}