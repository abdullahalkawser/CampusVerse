"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  PlusCircle,
  ListOrdered,
  BarChart3,
  Target,
  Utensils,
  Split,
  GraduationCap,
  PiggyBank,
  FileSpreadsheet,
  Bell,
  Settings,
  Search,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Wallet,
  HandCoins,
  Calendar,
  Receipt,
  Repeat,
  FolderKanban,
  Sparkles,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Trash2,
  Edit3,
  CheckCircle2,
  AlertTriangle,
  Download,
  Printer,
  ArrowUpRight,
  ArrowDownRight,
  Flame,
  Users,
  Plus,
  Check,
  CreditCard,
  Smartphone,
  Building2,
  Clock,
  Info,
  Eye,
  Filter,
  ShieldCheck,
  Award,
  Activity
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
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
  Tooltip,
  Legend
} from "recharts";

// ============================================================================
// SECTION 1: CONSTANTS, INITIAL DATA & UTILITIES (BDT ৳)
// ============================================================================

const STORAGE_KEY = "spendwise_bd_student_v1";
const ANCHOR_DATE = "2026-12-01";

const shiftISODate = (baseISO, deltaDays = 0) => {
  const [y, m, d] = (baseISO || ANCHOR_DATE).split("-").map(Number);
  const dt = new Date(Date.UTC(y || 2026, (m || 12) - 1, (d || 1) - Number(deltaDays || 0)));
  const year = dt.getUTCFullYear();
  const month = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const day = String(dt.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const todayISO = (refDate = ANCHOR_DATE) => shiftISODate(refDate, 0);

const daysAgoISO = (days, refDate = ANCHOR_DATE) => shiftISODate(refDate, days);

const DEFAULT_CATEGORIES = [
  { id: "c1", name: "Food & Dining", type: "Expense", color: "#38bdf8", icon: "Utensils" },
  { id: "c2", name: "Mess Bazar", type: "Expense", color: "#f97316", icon: "Flame" },
  { id: "c3", name: "Tuition Fee", type: "Expense", color: "#a855f7", icon: "GraduationCap" },
  { id: "c4", name: "Semester Fee", type: "Expense", color: "#8b5cf6", icon: "GraduationCap" },
  { id: "c5", name: "Transport", type: "Expense", color: "#06b6d4", icon: "Clock" },
  { id: "c6", name: "Bus / Rickshaw / CNG", type: "Expense", color: "#14b8a6", icon: "Clock" },
  { id: "c7", name: "Books & Stationery", type: "Expense", color: "#ec4899", icon: "FolderKanban" },
  { id: "c8", name: "Photocopy & Printing", type: "Expense", color: "#f43f5e", icon: "Receipt" },
  { id: "c9", name: "Mobile & Internet", type: "Expense", color: "#6366f1", icon: "Smartphone" },
  { id: "c10", name: "University Events", type: "Expense", color: "#eab308", icon: "Award" },
  { id: "c11", name: "Freelance / Coding", type: "Income", color: "#10b981", icon: "TrendingUp" },
  { id: "c12", name: "Tuition / Scholarship", type: "Income", color: "#22c55e", icon: "Award" },
  { id: "c13", name: "Family Allowance", type: "Income", color: "#34d399", icon: "Wallet" },
  { id: "c14", name: "Other Expense", type: "Expense", color: "#64748b", icon: "DollarSign" }
];

const PAYMENT_METHODS = ["Cash", "bKash", "Nagad", "Rocket", "Bank", "Card", "Other"];

const INITIAL_WALLETS = [
  { id: "w_cash", name: "Cash Wallet", type: "Cash", balance: 4250, color: "#10b981" },
  { id: "w_bkash", name: "bKash Personal", type: "bKash", balance: 6840, color: "#ec4899" },
  { id: "w_nagad", name: "Nagad Wallet", type: "Nagad", balance: 2350, color: "#f97316" },
  { id: "w_rocket", name: "Rocket DBBL", type: "Rocket", balance: 1500, color: "#8b5cf6" },
  { id: "w_bank", name: "Student Bank Account", type: "Bank", balance: 18500, color: "#38bdf8" }
];

const INITIAL_TRANSACTIONS = [
  {
    id: "TXN-1001",
    type: "Income",
    title: "Web & React Project Milestone",
    amount: 18000,
    category: "Freelance / Coding",
    date: ANCHOR_DATE,
    time: "14:20",
    paymentMethod: "bKash",
    walletId: "w_bkash",
    notes: "Frontend UI delivery for client",
    recurring: false,
    status: "Completed",
    isUniversity: false,
    receiptUrl: ""
  },
  {
    id: "TXN-1002",
    type: "Income",
    title: "Monthly Family Allowance",
    amount: 12000,
    category: "Family Allowance",
    date: "2026-11-30",
    time: "10:05",
    paymentMethod: "Bank",
    walletId: "w_bank",
    notes: "November living & campus support",
    recurring: true,
    status: "Completed",
    isUniversity: false,
    receiptUrl: ""
  },
  {
    id: "TXN-1003",
    type: "Expense",
    title: "Semester Registration & Lab Fee",
    amount: 6500,
    category: "Semester Fee",
    date: "2026-11-29",
    time: "11:30",
    paymentMethod: "Bank",
    walletId: "w_bank",
    notes: "CSE semester registration payment",
    recurring: false,
    status: "Completed",
    isUniversity: true,
    course: "CSE-221 / MAT-221",
    semester: "Fall 2026",
    receiptUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&auto=format&fit=crop"
  },
  {
    id: "TXN-1004",
    type: "Expense",
    title: "CNG & Bus Commute to Campus",
    amount: 320,
    category: "Bus / Rickshaw / CNG",
    date: ANCHOR_DATE,
    time: "08:15",
    paymentMethod: "Cash",
    walletId: "w_cash",
    notes: "Morning & evening campus commute",
    recurring: false,
    status: "Completed",
    isUniversity: true,
    course: "General Commute",
    semester: "Fall 2026",
    receiptUrl: ""
  },
  {
    id: "TXN-1005",
    type: "Expense",
    title: "Mess Weekly Bazar (Rice, Chicken, Veg)",
    amount: 2450,
    category: "Mess Bazar",
    date: "2026-11-28",
    time: "18:45",
    paymentMethod: "Nagad",
    walletId: "w_nagad",
    notes: "Shared bazar for 4 messmates",
    recurring: true,
    status: "Completed",
    isUniversity: false,
    receiptUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&auto=format&fit=crop"
  },
  {
    id: "TXN-1006",
    type: "Expense",
    title: "Discrete Math & Linear Algebra Notes",
    amount: 480,
    category: "Photocopy & Printing",
    date: "2026-11-27",
    time: "15:10",
    paymentMethod: "bKash",
    walletId: "w_bkash",
    notes: "Spiral binding & lecture sheets",
    recurring: false,
    status: "Completed",
    isUniversity: true,
    course: "MAT-221",
    semester: "Fall 2026",
    receiptUrl: ""
  },
  {
    id: "TXN-1007",
    type: "Expense",
    title: "Campus Cafeteria Lunch & Coffee",
    amount: 210,
    category: "Food & Dining",
    date: "2026-11-30",
    time: "13:15",
    paymentMethod: "Cash",
    walletId: "w_cash",
    notes: "Lunch break with project teammates",
    recurring: false,
    status: "Completed",
    isUniversity: true,
    course: "SDP-I",
    semester: "Fall 2026",
    receiptUrl: ""
  },
  {
    id: "TXN-1008",
    type: "Expense",
    title: "Mobile Data & Cloud Hosting Pack",
    amount: 599,
    category: "Mobile & Internet",
    date: "2026-11-26",
    time: "09:40",
    paymentMethod: "bKash",
    walletId: "w_bkash",
    notes: "30-day internet bundle",
    recurring: true,
    status: "Completed",
    isUniversity: true,
    course: "Online Lab",
    semester: "Fall 2026",
    receiptUrl: ""
  }
];

const INITIAL_MESS_STATE = {
  messName: "Rupnagar Tech & Scholars Mess",
  month: "December 2026",
  gasBill: 1200,
  electricityBill: 1850,
  wifiBill: 1000,
  otherSharedBill: 450,
  members: [
    { id: "m1", name: "Abdullah Al Kawser", role: "Mess Manager", contribution: 5200, breakfast: 18, lunch: 24, dinner: 22, guestMeals: 2 },
    { id: "m2", name: "Emon Islam", role: "Member", contribution: 3800, breakfast: 15, lunch: 22, dinner: 20, guestMeals: 1 },
    { id: "m3", name: "Faysal Islam Tamim", role: "Member", contribution: 3500, breakfast: 12, lunch: 20, dinner: 19, guestMeals: 0 },
    { id: "m4", name: "Piyash Kormokar", role: "Member", contribution: 3000, breakfast: 14, lunch: 18, dinner: 17, guestMeals: 1 }
  ],
  bazarEntries: [
    { id: "bz1", date: "2026-11-27", item: "Miniket Rice (25kg) & Lentils", category: "Grocery", amount: 2150, paidBy: "Abdullah Al Kawser" },
    { id: "bz2", date: "2026-11-29", item: "Broiler Chicken, Fish & Seasonal Vegetables", category: "Daily Bazar", amount: 2450, paidBy: "Emon Islam" },
    { id: "bz3", date: "2026-11-30", item: "Cooking Oil, Spices & Eggs", category: "Grocery", amount: 1320, paidBy: "Faysal Islam Tamim" }
  ]
};

const INITIAL_BILLS = [
  {
    id: "bill1",
    title: "Team Project Hosting & Domain",
    totalAmount: 2400,
    splitMode: "equal",
    paidBy: "Abdullah Al Kawser",
    participants: ["Abdullah Al Kawser", "Emon Islam", "Faysal Islam Tamim", "Piyash Kormokar"],
    customAmounts: { "Abdullah Al Kawser": 600, "Emon Islam": 600, "Faysal Islam Tamim": 600, "Piyash Kormokar": 600 },
    percentages: { "Abdullah Al Kawser": 25, "Emon Islam": 25, "Faysal Islam Tamim": 25, "Piyash Kormokar": 25 },
    settledMap: { "Abdullah Al Kawser": true, "Emon Islam": false, "Faysal Islam Tamim": true, "Piyash Kormokar": false },
    date: "2026-11-28"
  },
  {
    id: "bill2",
    title: "Post-Defense Group Treat at Cafe",
    totalAmount: 1600,
    splitMode: "equal",
    paidBy: "Emon Islam",
    participants: ["Abdullah Al Kawser", "Emon Islam", "Faysal Islam Tamim", "Piyash Kormokar"],
    customAmounts: { "Abdullah Al Kawser": 400, "Emon Islam": 400, "Faysal Islam Tamim": 400, "Piyash Kormokar": 400 },
    percentages: { "Abdullah Al Kawser": 25, "Emon Islam": 25, "Faysal Islam Tamim": 25, "Piyash Kormokar": 25 },
    settledMap: { "Abdullah Al Kawser": true, "Emon Islam": true, "Faysal Islam Tamim": false, "Piyash Kormokar": true },
    date: "2026-11-30"
  }
];

const INITIAL_GOALS = [
  { id: "g1", name: "Laptop Upgrade Fund", category: "Laptop Fund", target: 65000, current: 24500, deadline: "2027-04-15", color: "#38bdf8" },
  { id: "g2", name: "Next Semester Tuition Buffer", category: "Semester Fee Fund", target: 25000, current: 14000, deadline: "2027-01-10", color: "#a855f7" },
  { id: "g3", name: "Emergency Student Reserve", category: "Emergency Fund", target: 15000, current: 15000, deadline: "2026-12-30", color: "#10b981" },
  { id: "g4", name: "Cox's Bazar / Sylhet Trip", category: "Vacation Fund", target: 8000, current: 3200, deadline: "2027-02-20", color: "#f97316" }
];

const INITIAL_DEBTS = [
  { id: "d1", direction: "Lent", person: "Raiyan", amount: 1200, dueDate: "2026-12-08", settled: false, note: "Book & lab print advance" },
  { id: "d2", direction: "Borrowed", person: "Sahitto", amount: 800, dueDate: "2026-12-06", settled: false, note: "Emergency rickshaw & snacks" }
];

const INITIAL_SUBSCRIPTIONS = [
  { id: "s1", name: "GitHub Copilot / Cloud AI", amount: 1100, cycle: "Monthly", active: true },
  { id: "s2", name: "Spotify Student", amount: 199, cycle: "Monthly", active: true },
  { id: "s3", name: "Domain & Hosting Bundle", amount: 3600, cycle: "Yearly", active: true }
];

const INITIAL_NOTIFICATIONS = [
  { id: "n1", type: "Budget Warning", title: "Food & Dining nearing 80% monthly limit", time: "2h ago", read: false },
  { id: "n2", type: "Tuition Fee Reminder", title: "Upcoming semester fee milestone scheduled", time: "5h ago", read: false },
  { id: "n3", type: "Mess Payment Reminder", title: "Monthly mess meal & bazar reconciliation ready", time: "1d ago", read: true },
  { id: "n4", type: "Pending Debt Reminder", title: "1 lent & 1 borrowed balance pending settlement", time: "2d ago", read: false }
];

const formatBDT = (amount) => {
  const num = Number(amount) || 0;
  const absFormatted = Math.abs(num).toLocaleString("en-US", { maximumFractionDigits: 0 });
  return `${num < 0 ? "-" : ""}৳${absFormatted}`;
};

// Animated Counter Component
function AnimatedNumber({ value, prefix = "৳", suffix = "" }) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    let rafId;
    const start = displayValue;
    const end = Number(value) || 0;
    const duration = 450;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  const formatted = Math.abs(displayValue).toLocaleString("en-US");
  return (
    <span>
      {displayValue < 0 ? "-" : ""}
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

// Reusable Glass Card Wrapper
function GlassCard({ children, className = "", darkMode = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className={`rounded-2xl border backdrop-blur-xl transition-all duration-200 ${
        darkMode
          ? "bg-[#0d1631]/80 border-cyan-500/20 shadow-[0_8px_32px_rgba(2,6,23,0.65)] hover:border-cyan-400/35"
          : "bg-white/85 border-slate-200/90 shadow-lg hover:border-blue-400/50"
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

// ============================================================================
// SECTION 2: MAIN SPENDWISE APPLICATION COMPONENT
// ============================================================================

export default function SpendWisePage() {
  // Theme & Navigation State
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [toast, setToast] = useState(null);
  const [referenceDate, setReferenceDate] = useState(ANCHOR_DATE);

  useEffect(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    setReferenceDate(`${y}-${m}-${d}`);
  }, []);

  // Core Financial State (Persisted to localStorage)
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [wallets, setWallets] = useState(INITIAL_WALLETS);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [budgets, setBudgets] = useState({
    monthly: 22000,
    weekly: 5500,
    daily: 900,
    byCategory: {
      "Food & Dining": 3500,
      "Mess Bazar": 6500,
      "Semester Fee": 7000,
      "Bus / Rickshaw / CNG": 2000,
      "Photocopy & Printing": 1200,
      "Mobile & Internet": 1800
    }
  });
  const [messData, setMessData] = useState(INITIAL_MESS_STATE);
  const [bills, setBills] = useState(INITIAL_BILLS);
  const [goals, setGoals] = useState(INITIAL_GOALS);
  const [debts, setDebts] = useState(INITIAL_DEBTS);
  const [subscriptions, setSubscriptions] = useState(INITIAL_SUBSCRIPTIONS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [studentProfile, setStudentProfile] = useState({
    name: "Abdullah Al Kawser",
    university: "BUBT (Intake 57, Sec 5)",
    department: "B.Sc. in CSE",
    email: "kawser.cse@student.bubt.edu.bd"
  });

  // Load from localStorage safely on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.transactions)) {
          setTransactions(
            parsed.transactions.map((t, idx) => ({
              ...t,
              date: t.date || daysAgoISO(idx, ANCHOR_DATE)
            }))
          );
        }
        if (Array.isArray(parsed.wallets)) setWallets(parsed.wallets);
        if (Array.isArray(parsed.categories)) setCategories(parsed.categories);
        if (parsed.budgets) setBudgets(parsed.budgets);
        if (parsed.messData) setMessData(parsed.messData);
        if (Array.isArray(parsed.bills)) {
          setBills(
            parsed.bills.map((b, idx) => ({
              ...b,
              date: b.date || daysAgoISO(idx + 1, ANCHOR_DATE)
            }))
          );
        }
        if (Array.isArray(parsed.goals)) setGoals(parsed.goals);
        if (Array.isArray(parsed.debts)) setDebts(parsed.debts);
        if (Array.isArray(parsed.subscriptions)) setSubscriptions(parsed.subscriptions);
        if (Array.isArray(parsed.notifications)) setNotifications(parsed.notifications);
        if (parsed.studentProfile) setStudentProfile(parsed.studentProfile);
        if (typeof parsed.darkMode === "boolean") setDarkMode(parsed.darkMode);
      }
    } catch (err) {
      console.error("Failed to load SpendWise state:", err);
    }
  }, []);

  // Save to localStorage on state changes
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          transactions,
          wallets,
          categories,
          budgets,
          messData,
          bills,
          goals,
          debts,
          subscriptions,
          notifications,
          studentProfile,
          darkMode
        })
      );
    } catch (err) {
      console.error("Failed to persist SpendWise state:", err);
    }
  }, [
    transactions,
    wallets,
    categories,
    budgets,
    messData,
    bills,
    goals,
    debts,
    subscriptions,
    notifications,
    studentProfile,
    darkMode
  ]);

  const notify = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // ==========================================================================
  // SECTION 3: DERIVED FINANCIAL CALCULATIONS (SINGLE SOURCE OF TRUTH)
  // ==========================================================================

  const financialSummary = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === "Income")
      .reduce((acc, t) => acc + Number(t.amount || 0), 0);

    const totalExpense = transactions
      .filter((t) => t.type === "Expense")
      .reduce((acc, t) => acc + Number(t.amount || 0), 0);

    const netBalance = totalIncome - totalExpense;
    const netSavings = totalIncome - totalExpense;

    const todayStr = todayISO(referenceDate);
    const weekAgoStr = daysAgoISO(7, referenceDate);
    const monthPrefix = todayStr.slice(0, 7);

    const todayExpense = transactions
      .filter((t) => t.type === "Expense" && t.date === todayStr)
      .reduce((acc, t) => acc + Number(t.amount || 0), 0);

    const weekExpense = transactions
      .filter((t) => t.type === "Expense" && (t.date || "") >= weekAgoStr)
      .reduce((acc, t) => acc + Number(t.amount || 0), 0);

    const monthExpense = transactions
      .filter((t) => t.type === "Expense" && (t.date || "").startsWith(monthPrefix))
      .reduce((acc, t) => acc + Number(t.amount || 0), 0);

    const monthIncome = transactions
      .filter((t) => t.type === "Income" && (t.date || "").startsWith(monthPrefix))
      .reduce((acc, t) => acc + Number(t.amount || 0), 0);

    const savingsRate =
      monthIncome > 0 ? Math.max(0, Math.round(((monthIncome - monthExpense) / monthIncome) * 100)) : 0;

    const budgetUsagePct =
      budgets.monthly > 0 ? Math.min(150, Math.round((monthExpense / budgets.monthly) * 100)) : 0;

    const categoryTotals = {};
    transactions
      .filter((t) => t.type === "Expense")
      .forEach((t) => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount || 0);
      });

    const topCategories = Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const pendingBillDue = bills.reduce((sum, bill) => {
      const share = bill.totalAmount / Math.max(1, bill.participants.length);
      if (bill.paidBy !== studentProfile.name && !bill.settledMap?.[studentProfile.name]) {
        return sum + share;
      }
      return sum;
    }, 0);

    const healthScore = Math.max(
      25,
      Math.min(98, 82 + (savingsRate > 20 ? 10 : -5) - (budgetUsagePct > 100 ? 15 : 0))
    );

    return {
      totalIncome,
      totalExpense,
      netBalance,
      netSavings,
      todayExpense,
      weekExpense,
      monthExpense,
      monthIncome,
      savingsRate,
      budgetUsagePct,
      topCategories,
      pendingBillDue,
      healthScore
    };
  }, [transactions, budgets.monthly, bills, studentProfile.name, referenceDate]);

  const messSummary = useMemo(() => {
    const totalBazarCost = messData.bazarEntries.reduce((sum, b) => sum + Number(b.amount || 0), 0);
    const fixedSharedBills =
      Number(messData.gasBill || 0) +
      Number(messData.electricityBill || 0) +
      Number(messData.wifiBill || 0) +
      Number(messData.otherSharedBill || 0);

    const totalMeals = messData.members.reduce(
      (sum, m) =>
        sum +
        Number(m.breakfast || 0) +
        Number(m.lunch || 0) +
        Number(m.dinner || 0) +
        Number(m.guestMeals || 0),
      0
    );

    const mealRate = totalMeals > 0 ? totalBazarCost / totalMeals : 0;
    const perMemberFixedShare =
      messData.members.length > 0 ? fixedSharedBills / messData.members.length : 0;

    const memberRows = messData.members.map((m) => {
      const mealsCount =
        Number(m.breakfast || 0) +
        Number(m.lunch || 0) +
        Number(m.dinner || 0) +
        Number(m.guestMeals || 0);
      const individualMealCost = mealsCount * mealRate;
      const individualShare = individualMealCost + perMemberFixedShare;
      const balance = Number(m.contribution || 0) - individualShare;
      return {
        ...m,
        mealsCount,
        individualMealCost,
        perMemberFixedShare,
        individualShare,
        balance
      };
    });

    const totalMessExpense = totalBazarCost + fixedSharedBills;

    return {
      totalBazarCost,
      fixedSharedBills,
      totalMessExpense,
      totalMeals,
      mealRate,
      memberRows
    };
  }, [messData]);

  // ==========================================================================
  // SECTION 4: TRANSACTION CRUD & FILTERING STATES
  // ==========================================================================

  const [editingTxnId, setEditingTxnId] = useState(null);
  const [txnForm, setTxnForm] = useState({
    type: "Expense",
    title: "",
    amount: "",
    category: "Food & Dining",
    date: ANCHOR_DATE,
    time: "12:30",
    paymentMethod: "bKash",
    walletId: "w_bkash",
    notes: "",
    recurring: false,
    isUniversity: true,
    course: "CSE-221",
    semester: "Fall 2026",
    receiptUrl: ""
  });

  const handleSaveTransaction = (e) => {
    e.preventDefault();
    const numericAmount = parseFloat(txnForm.amount);
    if (!txnForm.title.trim() || isNaN(numericAmount) || numericAmount <= 0) {
      notify("Please enter a valid title and positive amount (৳).", "error");
      return;
    }

    if (editingTxnId) {
      setTransactions((prev) =>
        prev.map((item) =>
          item.id === editingTxnId ? { ...item, ...txnForm, amount: numericAmount } : item
        )
      );
      notify(`Updated transaction ${editingTxnId}`);
      setEditingTxnId(null);
    } else {
      const newTxn = {
        ...txnForm,
        id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
        amount: numericAmount,
        status: "Completed"
      };
      setTransactions((prev) => [newTxn, ...prev]);

      setWallets((prev) =>
        prev.map((w) => {
          if (w.id !== txnForm.walletId) return w;
          const delta = txnForm.type === "Income" ? numericAmount : -numericAmount;
          return { ...w, balance: w.balance + delta };
        })
      );

      notify(`Added ${txnForm.type}: ${formatBDT(numericAmount)}`);
    }

    setTxnForm({
      type: "Expense",
      title: "",
      amount: "",
      category: "Food & Dining",
      date: todayISO(referenceDate),
      time: "12:30",
      paymentMethod: "bKash",
      walletId: "w_bkash",
      notes: "",
      recurring: false,
      isUniversity: true,
      course: "CSE-221",
      semester: "Fall 2026",
      receiptUrl: ""
    });
    setActiveTab("transactions");
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    notify(`Deleted transaction ${id}`);
  };

  const startEditTransaction = (txn) => {
    setEditingTxnId(txn.id);
    setTxnForm({
      type: txn.type,
      title: txn.title,
      amount: String(txn.amount),
      category: txn.category,
      date: txn.date || todayISO(referenceDate),
      time: txn.time || "12:00",
      paymentMethod: txn.paymentMethod,
      walletId: txn.walletId || "w_bkash",
      notes: txn.notes || "",
      recurring: Boolean(txn.recurring),
      isUniversity: Boolean(txn.isUniversity),
      course: txn.course || "",
      semester: txn.semester || "Fall 2026",
      receiptUrl: txn.receiptUrl || ""
    });
    setActiveTab("add");
  };

  const [filterType, setFilterType] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterMethod, setFilterMethod] = useState("All");
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");
  const [sortBy, setSortBy] = useState("date_desc");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        const q = globalSearch.trim().toLowerCase();
        const tDate = t.date || "";
        const matchesSearch =
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.id.toLowerCase().includes(q) ||
          (t.notes || "").toLowerCase().includes(q);
        const matchesType = filterType === "All" || t.type === filterType;
        const matchesCat = filterCategory === "All" || t.category === filterCategory;
        const matchesPay = filterMethod === "All" || t.paymentMethod === filterMethod;
        const matchesFrom = !filterDateFrom || tDate >= filterDateFrom;
        const matchesTo = !filterDateTo || tDate <= filterDateTo;
        return matchesSearch && matchesType && matchesCat && matchesPay && matchesFrom && matchesTo;
      })
      .sort((a, b) => {
        if (sortBy === "amount_desc") return b.amount - a.amount;
        if (sortBy === "amount_asc") return a.amount - b.amount;
        if (sortBy === "date_asc") return (a.date || "").localeCompare(b.date || "");
        return (b.date || "").localeCompare(a.date || "");
      });
  }, [
    transactions,
    globalSearch,
    filterType,
    filterCategory,
    filterMethod,
    filterDateFrom,
    filterDateTo,
    sortBy
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / pageSize));
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const exportTransactionsCSV = (rows = filteredTransactions, filename = "spendwise_report.csv") => {
    const headers = ["ID,Title,Type,Category,Date,Time,PaymentMethod,Amount_BDT,Status"];
    const lines = rows.map(
      (r) =>
        `"${r.id}","${r.title.replace(/"/g, '""')}","${r.type}","${r.category}","${r.date || ""}","${r.time || ""}","${r.paymentMethod}",${r.amount},"${r.status}"`
    );
    const blob = new Blob([headers.concat(lines).join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    notify(`Exported ${filename}`);
  };

  const exportTransactionsJSON = (data = filteredTransactions, filename = "spendwise_report.json") => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    notify(`Exported ${filename}`);
  };

  // ==========================================================================
  // SECTION 5: ANALYTICS PERIOD FILTER & CHART SERIES
  // ==========================================================================

  const [analyticsPeriod, setAnalyticsPeriod] = useState("Monthly");
  const [customStart, setCustomStart] = useState("2026-11-01");
  const [customEnd, setCustomEnd] = useState(ANCHOR_DATE);

  const analyticsData = useMemo(() => {
    let cutoffDate = null;

    if (analyticsPeriod === "Last 7 Days") cutoffDate = daysAgoISO(7, referenceDate);
    else if (analyticsPeriod === "Monthly") cutoffDate = daysAgoISO(30, referenceDate);
    else if (analyticsPeriod === "Last 6 Months") cutoffDate = daysAgoISO(180, referenceDate);
    else if (analyticsPeriod === "Last 1 Year") cutoffDate = daysAgoISO(365, referenceDate);
    else if (analyticsPeriod === "Last 2 Years") cutoffDate = daysAgoISO(730, referenceDate);
    else if (analyticsPeriod === "Last 4 Years") cutoffDate = daysAgoISO(1460, referenceDate);
    else if (analyticsPeriod === "Custom Date Range") cutoffDate = customStart;

    const scopedTxns = transactions.filter((t) => {
      const tDate = t.date || "";
      if (analyticsPeriod === "Lifetime" || !cutoffDate) return true;
      if (analyticsPeriod === "Custom Date Range") {
        return tDate >= customStart && tDate <= customEnd;
      }
      return tDate >= cutoffDate;
    });

    const income = scopedTxns
      .filter((t) => t.type === "Income")
      .reduce((s, t) => s + Number(t.amount || 0), 0);
    const expense = scopedTxns
      .filter((t) => t.type === "Expense")
      .reduce((s, t) => s + Number(t.amount || 0), 0);
    const savings = income - expense;

    const dayMap = {};
    scopedTxns.forEach((t) => {
      const key = t.date || todayISO(referenceDate);
      if (!dayMap[key]) dayMap[key] = { date: key, income: 0, expense: 0, savings: 0 };
      if (t.type === "Income") dayMap[key].income += Number(t.amount || 0);
      else dayMap[key].expense += Number(t.amount || 0);
      dayMap[key].savings = dayMap[key].income - dayMap[key].expense;
    });

    const series = Object.values(dayMap).sort((a, b) => a.date.localeCompare(b.date));
    const expenseDays = series.filter((d) => d.expense > 0);
    const highestDay = expenseDays.length
      ? expenseDays.reduce((max, d) => (d.expense > max.expense ? d : max), expenseDays[0])
      : { date: "N/A", expense: 0 };
    const lowestDay = expenseDays.length
      ? expenseDays.reduce((min, d) => (d.expense < min.expense ? d : min), expenseDays[0])
      : { date: "N/A", expense: 0 };

    const daySpan = Math.max(1, series.length);
    const avgDailyExpense = Math.round(expense / daySpan);
    const avgMonthlyExpense = Math.round((expense / daySpan) * 30);

    const catMap = {};
    scopedTxns
      .filter((t) => t.type === "Expense")
      .forEach((t) => {
        catMap[t.category] = (catMap[t.category] || 0) + Number(t.amount || 0);
      });
    const categoryBreakdown = Object.entries(catMap).map(([name, value], idx) => ({
      name,
      value,
      color: categories[idx % categories.length]?.color || "#38bdf8"
    }));

    return {
      scopedTxns,
      income,
      expense,
      savings,
      series,
      highestDay,
      lowestDay,
      avgDailyExpense,
      avgMonthlyExpense,
      categoryBreakdown
    };
  }, [transactions, analyticsPeriod, customStart, customEnd, categories, referenceDate]);

  // ==========================================================================
  // SECTION 6: SUB-MODULE INTERACTIVE FORMS (MESS, BILLS, GOALS, DEBTS)
  // ==========================================================================

  const [bazarForm, setBazarForm] = useState({
    item: "",
    category: "Daily Bazar",
    amount: "",
    paidBy: "Abdullah Al Kawser"
  });
  const [newMemberName, setNewMemberName] = useState("");

  const handleAddBazar = (e) => {
    e.preventDefault();
    const amt = parseFloat(bazarForm.amount);
    if (!bazarForm.item.trim() || isNaN(amt) || amt <= 0) {
      notify("Enter bazar item and valid amount", "error");
      return;
    }
    setMessData((prev) => ({
      ...prev,
      bazarEntries: [
        { id: `bz_${Date.now()}`, date: todayISO(referenceDate), ...bazarForm, amount: amt },
        ...prev.bazarEntries
      ]
    }));
    setBazarForm({ item: "", category: "Daily Bazar", amount: "", paidBy: "Abdullah Al Kawser" });
    notify("Added Mess Bazar entry & recalculated Meal Rate");
  };

  const handleAddMessMember = (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    setMessData((prev) => ({
      ...prev,
      members: [
        ...prev.members,
        {
          id: `m_${Date.now()}`,
          name: newMemberName.trim(),
          role: "Member",
          contribution: 0,
          breakfast: 0,
          lunch: 0,
          dinner: 0,
          guestMeals: 0
        }
      ]
    }));
    setNewMemberName("");
    notify("Added new mess member");
  };

  const updateMemberMealOrContribution = (memberId, field, val) => {
    const num = Math.max(0, Number(val) || 0);
    setMessData((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === memberId ? { ...m, [field]: num } : m))
    }));
  };

  const [newBillTitle, setNewBillTitle] = useState("");
  const [newBillAmount, setNewBillAmount] = useState("");
  const [newBillPaidBy, setNewBillPaidBy] = useState("Abdullah Al Kawser");
  const [newBillMode, setNewBillMode] = useState("equal");

  const handleCreateBill = (e) => {
    e.preventDefault();
    const amt = parseFloat(newBillAmount);
    if (!newBillTitle.trim() || isNaN(amt) || amt <= 0) {
      notify("Provide bill title and valid amount", "error");
      return;
    }
    const membersList = messData.members.map((m) => m.name);
    const equalShare = amt / Math.max(1, membersList.length);
    const customAmounts = {};
    const percentages = {};
    const settledMap = {};
    membersList.forEach((name) => {
      customAmounts[name] = equalShare;
      percentages[name] = Number((100 / Math.max(1, membersList.length)).toFixed(1));
      settledMap[name] = name === newBillPaidBy;
    });

    setBills((prev) => [
      {
        id: `bill_${Date.now()}`,
        title: newBillTitle.trim(),
        totalAmount: amt,
        splitMode: newBillMode,
        paidBy: newBillPaidBy,
        participants: membersList,
        customAmounts,
        percentages,
        settledMap,
        date: todayISO(referenceDate)
      },
      ...prev
    ]);
    setNewBillTitle("");
    setNewBillAmount("");
    notify("Created shared group bill");
  };

  const toggleBillSettlement = (billId, personName) => {
    setBills((prev) =>
      prev.map((b) => {
        if (b.id !== billId) return b;
        return {
          ...b,
          settledMap: {
            ...b.settledMap,
            [personName]: !b.settledMap?.[personName]
          }
        };
      })
    );
    notify(`Updated settlement status for ${personName}`);
  };

  const [goalForm, setGoalForm] = useState({
    name: "",
    category: "Laptop Fund",
    target: "",
    deadline: "2027-06-01"
  });
  const [goalDeltaAmount, setGoalDeltaAmount] = useState(1000);

  const handleCreateGoal = (e) => {
    e.preventDefault();
    const targetNum = parseFloat(goalForm.target);
    if (!goalForm.name.trim() || isNaN(targetNum) || targetNum <= 0) {
      notify("Enter goal name and target amount", "error");
      return;
    }
    setGoals((prev) => [
      ...prev,
      {
        id: `g_${Date.now()}`,
        name: goalForm.name.trim(),
        category: goalForm.category,
        target: targetNum,
        current: 0,
        deadline: goalForm.deadline,
        color: "#38bdf8"
      }
    ]);
    setGoalForm({ name: "", category: "Laptop Fund", target: "", deadline: "2027-06-01" });
    notify("Created new savings goal");
  };

  const adjustGoalAmount = (goalId, delta) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== goalId) return g;
        const nextVal = Math.max(0, Math.min(g.target, g.current + delta));
        if (nextVal >= g.target && g.current < g.target) {
          notify(`🎉 Goal Completed: ${g.name}!`);
        }
        return { ...g, current: nextVal };
      })
    );
  };

  const [debtForm, setDebtForm] = useState({
    direction: "Lent",
    person: "",
    amount: "",
    dueDate: "2026-12-08",
    note: ""
  });

  const handleAddDebt = (e) => {
    e.preventDefault();
    const amt = parseFloat(debtForm.amount);
    if (!debtForm.person.trim() || isNaN(amt) || amt <= 0) return;
    setDebts((prev) => [
      { id: `d_${Date.now()}`, ...debtForm, amount: amt, settled: false },
      ...prev
    ]);
    setDebtForm({ direction: "Lent", person: "", amount: "", dueDate: daysAgoISO(-7, referenceDate), note: "" });
    notify("Recorded debt entry");
  };

  const [transferState, setTransferState] = useState({
    fromId: "w_bank",
    toId: "w_bkash",
    amount: ""
  });

  const handleWalletTransfer = (e) => {
    e.preventDefault();
    const amt = parseFloat(transferState.amount);
    if (transferState.fromId === transferState.toId || isNaN(amt) || amt <= 0) {
      notify("Select two distinct wallets and valid transfer amount", "error");
      return;
    }
    setWallets((prev) =>
      prev.map((w) => {
        if (w.id === transferState.fromId) return { ...w, balance: w.balance - amt };
        if (w.id === transferState.toId) return { ...w, balance: w.balance + amt };
        return w;
      })
    );
    setTransferState((prev) => ({ ...prev, amount: "" }));
    notify(`Transferred ${formatBDT(amt)} between wallets`);
  };

  const [customCatName, setCustomCatName] = useState("");
  const [customCatType, setCustomCatType] = useState("Expense");
  const [customCatColor, setCustomCatColor] = useState("#38bdf8");

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!customCatName.trim()) return;
    setCategories((prev) => [
      ...prev,
      {
        id: `cat_${Date.now()}`,
        name: customCatName.trim(),
        type: customCatType,
        color: customCatColor,
        icon: "FolderKanban"
      }
    ]);
    setCustomCatName("");
    notify("Added custom category");
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "add", label: "Add Transaction", icon: PlusCircle },
    { id: "transactions", label: "All Transactions", icon: ListOrdered },
    { id: "analytics", label: "Expense Analytics", icon: BarChart3 },
    { id: "budget", label: "Budget Planner", icon: Target },
    { id: "mess", label: "Mess Management", icon: Utensils },
    { id: "splitter", label: "Bill Splitter", icon: Split },
    { id: "university", label: "University Expenses", icon: GraduationCap },
    { id: "goals", label: "Savings Goals", icon: PiggyBank },
    { id: "reports", label: "Reports", icon: FileSpreadsheet },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "settings", label: "Profile & Settings", icon: Settings },
    { id: "extras", label: "Wallets, Debts & Tools", icon: Wallet }
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const monthlyTrendData = useMemo(() => {
    const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months.map((m, idx) => ({
      month: m,
      Income: idx === 5 ? financialSummary.monthIncome || 30000 : 22000 + idx * 1800,
      Expense: idx === 5 ? financialSummary.monthExpense || 10529 : 13500 + idx * 950,
      Savings:
        idx === 5
          ? Math.max(0, (financialSummary.monthIncome || 30000) - (financialSummary.monthExpense || 10529))
          : 7500 + idx * 800
    }));
  }, [financialSummary]);

  const pieData = useMemo(() => {
    if (financialSummary.topCategories.length > 0) {
      return financialSummary.topCategories.slice(0, 6).map((c, idx) => ({
        name: c.name,
        value: c.value,
        color: categories[idx % categories.length]?.color || "#38bdf8"
      }));
    }
    return [{ name: "No Expense Yet", value: 1, color: "#475569" }];
  }, [financialSummary.topCategories, categories]);

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        darkMode
          ? "bg-[#060b19] text-slate-100"
          : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* Subtle Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div
          className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-25 ${
            darkMode ? "bg-cyan-500" : "bg-blue-300"
          }`}
        />
        <div
          className={`absolute top-1/3 right-0 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            darkMode ? "bg-purple-600" : "bg-purple-200"
          }`}
        />
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.96 }}
            className={`fixed top-20 right-5 z-50 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl flex items-center gap-2.5 text-xs font-semibold ${
              toast.type === "error"
                ? "bg-rose-950/90 border-rose-500 text-rose-200"
                : "bg-emerald-950/90 border-emerald-400 text-emerald-200"
            }`}
          >
            {toast.type === "error" ? (
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          TOP NAVBAR
      ==================================================================== */}
      <header
        className={`sticky top-0 z-30 h-16 px-4 lg:px-6 border-b backdrop-blur-xl flex items-center justify-between ${
          darkMode
            ? "bg-[#080f24]/85 border-cyan-500/20"
            : "bg-white/85 border-slate-200"
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-cyan-500/30 hover:bg-cyan-500/10"
            aria-label="Toggle Menu"
          >
            <Menu className="w-4 h-4 text-cyan-400" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-blue-600 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.4)]">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-base bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  SpendWise
                </span>
                <span className="hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-full font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  BDT (৳)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden md:block">
                Track Every Taka. Manage Every Moment.
              </p>
            </div>
          </div>
        </div>

        {/* Top Global Search */}
        <div className="hidden md:flex items-center relative w-80 lg:w-96">
          <Search className="w-4 h-4 text-cyan-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Global search transactions, categories, notes..."
            className={`w-full pl-9 pr-8 py-1.5 rounded-xl text-xs border focus:outline-none focus:border-cyan-400 ${
              darkMode
                ? "bg-slate-900/90 border-slate-700 text-white placeholder-slate-400"
                : "bg-slate-100 border-slate-300 text-slate-900 placeholder-slate-500"
            }`}
          />
          {globalSearch && (
            <button
              onClick={() => setGlobalSearch("")}
              className="absolute right-2.5 text-slate-400 hover:text-cyan-400"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right Actions: Theme, Notifications, Profile */}
        <div className="flex items-center gap-2 relative">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-xl border transition ${
              darkMode
                ? "bg-slate-900 border-slate-700 text-amber-300 hover:border-cyan-400"
                : "bg-slate-100 border-slate-300 text-slate-700 hover:border-blue-500"
            }`}
            title="Toggle Dark / Light Mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notification Bell + Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifDropdown(!showNotifDropdown);
                setShowProfileDropdown(false);
              }}
              className={`p-2 rounded-xl border relative transition ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-cyan-300 hover:border-cyan-400"
                  : "bg-slate-100 border-slate-300 text-slate-700 hover:border-blue-500"
              }`}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className={`absolute right-0 mt-2 w-80 rounded-2xl border p-3 shadow-2xl z-40 ${
                    darkMode ? "bg-[#0d1631] border-cyan-500/30" : "bg-white border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-700/40">
                    <span className="text-xs font-bold">Notifications ({unreadCount} unread)</span>
                    <button
                      onClick={() => setActiveTab("notifications")}
                      className="text-[11px] text-cyan-400 hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-2 mt-2 max-h-60 overflow-y-auto">
                    {notifications.slice(0, 4).map((n) => (
                      <div
                        key={n.id}
                        className={`p-2 rounded-xl text-xs ${
                          n.read ? "opacity-65" : "bg-cyan-500/10 border border-cyan-500/20"
                        }`}
                      >
                        <div className="font-semibold">{n.title}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{n.time}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Badge + Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileDropdown(!showProfileDropdown);
                setShowNotifDropdown(false);
              }}
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-xl bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border border-cyan-500/30 hover:border-cyan-400"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                AK
              </div>
              <span className="hidden sm:inline text-xs font-semibold truncate max-w-[110px]">
                {studentProfile.name.split(" ")[0]}
              </span>
            </button>

            <AnimatePresence>
              {showProfileDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className={`absolute right-0 mt-2 w-64 rounded-2xl border p-3 shadow-2xl z-40 ${
                    darkMode ? "bg-[#0d1631] border-cyan-500/30" : "bg-white border-slate-200"
                  }`}
                >
                  <div className="text-xs font-bold">{studentProfile.name}</div>
                  <div className="text-[11px] text-cyan-400">{studentProfile.university}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{studentProfile.department}</div>
                  <button
                    onClick={() => {
                      setActiveTab("settings");
                      setShowProfileDropdown(false);
                    }}
                    className="mt-3 w-full py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-semibold"
                  >
                    Profile & Settings
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN BODY: DESKTOP SIDEBAR + MOBILE DRAWER + MAIN CONTENT
      ==================================================================== */}
      <div className="flex-1 flex relative z-10">
        {/* DESKTOP ANIMATED SIDEBAR */}
        <motion.aside
          animate={{ width: sidebarCollapsed ? 76 : 248 }}
          transition={{ duration: 0.25 }}
          className={`hidden lg:flex flex-col border-r shrink-0 sticky top-16 h-[calc(100vh-4rem)] ${
            darkMode
              ? "bg-[#080f24]/80 border-cyan-500/20"
              : "bg-white/80 border-slate-200"
          }`}
        >
          <div className="p-2.5 flex-1 overflow-y-auto space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "text-white"
                      : darkMode
                      ? "text-slate-400 hover:text-cyan-300 hover:bg-slate-800/60"
                      : "text-slate-600 hover:text-blue-600 hover:bg-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/30 via-blue-600/30 to-purple-600/30 border border-cyan-400/50 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <Icon className={`w-4 h-4 relative z-10 shrink-0 ${isActive ? "text-cyan-300" : ""}`} />
                  {!sidebarCollapsed && <span className="relative z-10 truncate">{item.label}</span>}
                  {!sidebarCollapsed && item.id === "notifications" && unreadCount > 0 && (
                    <span className="ml-auto relative z-10 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px]">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="m-2.5 py-2 rounded-xl border border-slate-700/60 hover:border-cyan-400 flex items-center justify-center text-xs text-slate-400 hover:text-cyan-300 transition"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </motion.aside>

        {/* MOBILE NAVIGATION DRAWER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ x: -280, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -280, opacity: 0 }}
              className={`fixed inset-y-16 left-0 w-64 z-40 p-3 border-r overflow-y-auto lg:hidden ${
                darkMode ? "bg-[#080f24] border-cyan-500/30" : "bg-white border-slate-200"
              }`}
            >
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                        active
                          ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50"
                          : "text-slate-400 hover:text-cyan-300"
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

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto pb-24">
          {/* Breadcrumbs & Animated Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
                <span>SpendWise</span>
                <span>/</span>
                <span className="text-cyan-400 font-semibold capitalize">
                  {navItems.find((n) => n.id === activeTab)?.label || activeTab}
                </span>
              </div>
              <motion.h1
                key={activeTab}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xl sm:text-2xl font-extrabold tracking-tight"
              >
                {navItems.find((n) => n.id === activeTab)?.label}
              </motion.h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab("add")}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-[0_0_20px_rgba(34,211,238,0.35)] transition"
              >
                <Plus className="w-4 h-4" /> Quick Transaction
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* ============================================================
                  1. DASHBOARD VIEW
              ============================================================ */}
              {activeTab === "dashboard" && (
                <div className="space-y-6">
                  {/* Top Metric Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400 font-medium">Total Balance</div>
                      <div className="text-xl font-extrabold text-cyan-400 mt-1">
                        <AnimatedNumber value={financialSummary.netBalance} />
                      </div>
                      <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                        <ArrowUpRight className="w-3.5 h-3.5" /> Income minus Expense
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400 font-medium">Total Income</div>
                      <div className="text-xl font-extrabold text-emerald-400 mt-1">
                        <AnimatedNumber value={financialSummary.totalIncome} />
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        {transactions.filter((t) => t.type === "Income").length} income entries
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400 font-medium">Total Expense</div>
                      <div className="text-xl font-extrabold text-rose-400 mt-1">
                        <AnimatedNumber value={financialSummary.totalExpense} />
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        Today: {formatBDT(financialSummary.todayExpense)} • Week:{" "}
                        {formatBDT(financialSummary.weekExpense)}
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400 font-medium">Net Savings & Rate</div>
                      <div className="text-xl font-extrabold text-purple-400 mt-1">
                        <AnimatedNumber value={financialSummary.netSavings} />
                      </div>
                      <div className="text-[11px] text-purple-300 mt-1">
                        Monthly Savings Rate: {financialSummary.savingsRate}%
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400 font-medium">
                        Monthly Budget & Mess Due
                      </div>
                      <div className="text-xl font-extrabold text-amber-400 mt-1">
                        {financialSummary.budgetUsagePct}%
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        Pending Split Due: {formatBDT(financialSummary.pendingBillDue)} •{" "}
                        {transactions.length} Txns
                      </div>
                    </GlassCard>
                  </div>

                  {/* Charts Row: Income vs Expense & Category Pie */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <GlassCard darkMode={darkMode} className="p-5 lg:col-span-2">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-sm font-bold">Income vs Expense & Savings Trend</h3>
                          <p className="text-xs text-slate-400">
                            6-month cashflow trajectory in BDT (৳)
                          </p>
                        </div>
                      </div>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={monthlyTrendData}>
                            <defs>
                              <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.45} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                              </linearGradient>
                              <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.45} />
                                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.35} />
                            <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                            <YAxis stroke="#94a3b8" fontSize={12} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#0f172a",
                                borderColor: "#38bdf8",
                                borderRadius: "12px",
                                fontSize: "12px"
                              }}
                            />
                            <Legend />
                            <Area
                              type="monotone"
                              dataKey="Income"
                              stroke="#10b981"
                              fillOpacity={1}
                              fill="url(#incGrad)"
                            />
                            <Area
                              type="monotone"
                              dataKey="Expense"
                              stroke="#38bdf8"
                              fillOpacity={1}
                              fill="url(#expGrad)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-5">
                      <h3 className="text-sm font-bold mb-1">Top Spending Categories</h3>
                      <p className="text-xs text-slate-400 mb-3">Dynamic expense distribution</p>
                      <div className="h-52 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={pieData}
                              dataKey="value"
                              nameKey="name"
                              cx="50%"
                              cy="50%"
                              innerRadius={45}
                              outerRadius={72}
                              paddingAngle={4}
                            >
                              {pieData.map((entry, idx) => (
                                <Cell key={idx} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip
                              formatter={(val) => formatBDT(val)}
                              contentStyle={{
                                backgroundColor: "#0f172a",
                                borderColor: "#818cf8",
                                borderRadius: "12px",
                                fontSize: "12px"
                              }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="space-y-1.5 mt-2">
                        {financialSummary.topCategories.slice(0, 3).map((cat, i) => (
                          <div key={i} className="flex items-center justify-between text-xs">
                            <span className="text-slate-300 truncate">{cat.name}</span>
                            <span className="font-bold text-cyan-300">{formatBDT(cat.value)}</span>
                          </div>
                        ))}
                      </div>
                    </GlassCard>
                  </div>

                  {/* Bottom Widgets: Recent Transactions, Budget & Health, Savings Goals */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <GlassCard darkMode={darkMode} className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold">Recent Transactions</h3>
                        <button
                          onClick={() => setActiveTab("transactions")}
                          className="text-xs text-cyan-400 hover:underline"
                        >
                          See All
                        </button>
                      </div>
                      <div className="space-y-2.5">
                        {transactions.slice(0, 5).map((t) => (
                          <div
                            key={t.id}
                            className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/40 border border-slate-700/40"
                          >
                            <div className="min-w-0 pr-2">
                              <div className="text-xs font-semibold truncate">{t.title}</div>
                              <div className="text-[10px] text-slate-400">
                                {t.category} • {t.date} • {t.paymentMethod}
                              </div>
                            </div>
                            <div
                              className={`text-xs font-bold shrink-0 ${
                                t.type === "Income" ? "text-emerald-400" : "text-rose-400"
                              }`}
                            >
                              {t.type === "Income" ? "+" : "-"}
                              {formatBDT(t.amount)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-5 space-y-4">
                      <h3 className="text-sm font-bold">Budget & Financial Health</h3>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-400">Monthly Budget Used</span>
                          <span className="font-bold text-cyan-300">
                            {formatBDT(financialSummary.monthExpense)} / {formatBDT(budgets.monthly)}
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-500"
                            style={{ width: `${Math.min(100, financialSummary.budgetUsagePct)}%` }}
                          />
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold flex items-center gap-1.5">
                            <Activity className="w-4 h-4 text-emerald-400" /> Financial Health Score
                          </span>
                          <span className="text-lg font-extrabold text-emerald-400">
                            {financialSummary.healthScore}/100
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Meal Rate: {formatBDT(Math.round(messSummary.mealRate))}/meal •{" "}
                          {subscriptions.length} active subscriptions
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-xs font-semibold text-slate-300">Upcoming Reminders</div>
                        {notifications.slice(0, 2).map((n) => (
                          <div key={n.id} className="text-[11px] text-amber-300/90 flex items-center gap-1.5">
                            <Clock className="w-3 h-3 shrink-0" /> <span className="truncate">{n.title}</span>
                          </div>
                        ))}
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold">Savings Goals Progress</h3>
                        <button
                          onClick={() => setActiveTab("goals")}
                          className="text-xs text-purple-400 hover:underline"
                        >
                          Manage Goals
                        </button>
                      </div>
                      <div className="space-y-3">
                        {goals.map((g) => {
                          const pct = Math.min(100, Math.round((g.current / Math.max(1, g.target)) * 100));
                          return (
                            <div key={g.id} className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span className="font-semibold truncate">{g.name}</span>
                                <span className="text-cyan-300 font-bold">{pct}%</span>
                              </div>
                              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {formatBDT(g.current)} of {formatBDT(g.target)}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </GlassCard>
                  </div>
                </div>
              )}

              {/* ============================================================
                  2. ADD / EDIT TRANSACTION VIEW
              ============================================================ */}
              {activeTab === "add" && (
                <GlassCard darkMode={darkMode} className="p-6 max-w-3xl">
                  <h2 className="text-base font-bold mb-4">
                    {editingTxnId ? `Edit Transaction (${editingTxnId})` : "Record New Income or Expense"}
                  </h2>
                  <form onSubmit={handleSaveTransaction} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {["Expense", "Income"].map((tType) => (
                        <button
                          type="button"
                          key={tType}
                          onClick={() => setTxnForm({ ...txnForm, type: tType })}
                          className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                            txnForm.type === tType
                              ? tType === "Income"
                                ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                                : "bg-rose-500/20 border-rose-400 text-rose-300"
                              : "border-slate-700 text-slate-400"
                          }`}
                        >
                          {tType}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 block mb-1.5">Quick Category Select</label>
                      <div className="flex flex-wrap gap-1.5">
                        {categories.slice(0, 8).map((c) => (
                          <button
                            type="button"
                            key={c.id}
                            onClick={() => setTxnForm({ ...txnForm, category: c.name, type: c.type })}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                              txnForm.category === c.name
                                ? "bg-cyan-500 text-slate-950 border-cyan-300"
                                : "border-slate-700 text-slate-300 hover:border-cyan-400"
                            }`}
                          >
                            {c.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold block mb-1">Title / Description *</label>
                        <input
                          type="text"
                          required
                          value={txnForm.title}
                          onChange={(e) => setTxnForm({ ...txnForm, title: e.target.value })}
                          placeholder="e.g., Campus Bus Fare or Lab Print"
                          className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold block mb-1">Amount (BDT ৳) *</label>
                        <input
                          type="number"
                          step="any"
                          min="1"
                          required
                          value={txnForm.amount}
                          onChange={(e) => setTxnForm({ ...txnForm, amount: e.target.value })}
                          placeholder="500"
                          className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="text-xs font-semibold block mb-1">Category</label>
                        <select
                          value={txnForm.category}
                          onChange={(e) => setTxnForm({ ...txnForm, category: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white"
                        >
                          {categories.map((c) => (
                            <option key={c.id} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold block mb-1">Payment Method</label>
                        <select
                          value={txnForm.paymentMethod}
                          onChange={(e) => setTxnForm({ ...txnForm, paymentMethod: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white"
                        >
                          {PAYMENT_METHODS.map((pm) => (
                            <option key={pm} value={pm}>
                              {pm}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold block mb-1">Wallet</label>
                        <select
                          value={txnForm.walletId}
                          onChange={(e) => setTxnForm({ ...txnForm, walletId: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white"
                        >
                          {wallets.map((w) => (
                            <option key={w.id} value={w.id}>
                              {w.name} ({formatBDT(w.balance)})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold block mb-1">Date</label>
                        <input
                          type="date"
                          value={txnForm.date}
                          onChange={(e) => setTxnForm({ ...txnForm, date: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold block mb-1">Time</label>
                        <input
                          type="time"
                          value={txnForm.time}
                          onChange={(e) => setTxnForm({ ...txnForm, time: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold block mb-1">Receipt Image URL (Optional)</label>
                      <input
                        type="text"
                        value={txnForm.receiptUrl}
                        onChange={(e) => setTxnForm({ ...txnForm, receiptUrl: e.target.value })}
                        placeholder="https://..."
                        className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white"
                      />
                      {txnForm.receiptUrl && (
                        <img
                          src={txnForm.receiptUrl}
                          alt="Receipt preview"
                          className="mt-2 h-24 rounded-xl object-cover border border-cyan-500/30"
                        />
                      )}
                    </div>

                    <div>
                      <label className="text-xs font-semibold block mb-1">Notes</label>
                      <textarea
                        rows={2}
                        value={txnForm.notes}
                        onChange={(e) => setTxnForm({ ...txnForm, notes: e.target.value })}
                        placeholder="Additional context or semester tag..."
                        className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          checked={txnForm.recurring}
                          onChange={(e) => setTxnForm({ ...txnForm, recurring: e.target.checked })}
                          className="accent-cyan-400"
                        />
                        Recurring monthly transaction
                      </label>
                      <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          checked={txnForm.isUniversity}
                          onChange={(e) => setTxnForm({ ...txnForm, isUniversity: e.target.checked })}
                          className="accent-purple-400"
                        />
                        Tag as University Expense
                      </label>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs"
                      >
                        {editingTxnId ? "Save Changes" : "Save Transaction"}
                      </button>
                      {editingTxnId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingTxnId(null);
                            setActiveTab("transactions");
                          }}
                          className="px-4 py-2.5 rounded-xl border border-slate-700 text-xs"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </GlassCard>
              )}

              {/* ============================================================
                  3. ALL TRANSACTIONS TABLE & FILTERS
              ============================================================ */}
              {activeTab === "transactions" && (
                <GlassCard darkMode={darkMode} className="p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs"
                      >
                        <option value="All">All Types</option>
                        <option value="Income">Income</option>
                        <option value="Expense">Expense</option>
                      </select>

                      <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs"
                      >
                        <option value="All">All Categories</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>

                      <select
                        value={filterMethod}
                        onChange={(e) => setFilterMethod(e.target.value)}
                        className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs"
                      >
                        <option value="All">All Payment Methods</option>
                        {PAYMENT_METHODS.map((pm) => (
                          <option key={pm} value={pm}>
                            {pm}
                          </option>
                        ))}
                      </select>

                      <input
                        type="date"
                        value={filterDateFrom}
                        onChange={(e) => setFilterDateFrom(e.target.value)}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs"
                      />
                      <input
                        type="date"
                        value={filterDateTo}
                        onChange={(e) => setFilterDateTo(e.target.value)}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs"
                      />

                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs"
                      >
                        <option value="date_desc">Date: Newest First</option>
                        <option value="date_asc">Date: Oldest First</option>
                        <option value="amount_desc">Amount: High to Low</option>
                        <option value="amount_asc">Amount: Low to High</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => exportTransactionsCSV()}
                        className="px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-semibold flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" /> CSV
                      </button>
                      <button
                        onClick={() => exportTransactionsJSON()}
                        className="px-3 py-1.5 rounded-xl bg-purple-500/20 border border-purple-400/40 text-purple-300 text-xs font-semibold flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" /> JSON
                      </button>
                      <button
                        onClick={() => window.print()}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold flex items-center gap-1"
                      >
                        <Printer className="w-3.5 h-3.5" /> Print
                      </button>
                    </div>
                  </div>

                  {paginatedTransactions.length === 0 ? (
                    <div className="py-12 text-center space-y-2">
                      <p className="text-sm font-semibold text-slate-400">
                        No transactions match your current filters.
                      </p>
                      <button
                        onClick={() => {
                          setFilterType("All");
                          setFilterCategory("All");
                          setFilterMethod("All");
                          setFilterDateFrom("");
                          setFilterDateTo("");
                          setGlobalSearch("");
                        }}
                        className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 text-xs font-semibold"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-700/60 text-slate-400">
                            <th className="py-2.5 px-3">ID</th>
                            <th className="py-2.5 px-3">Title</th>
                            <th className="py-2.5 px-3">Category</th>
                            <th className="py-2.5 px-3">Date</th>
                            <th className="py-2.5 px-3">Method</th>
                            <th className="py-2.5 px-3">Amount</th>
                            <th className="py-2.5 px-3">Status</th>
                            <th className="py-2.5 px-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedTransactions.map((t) => (
                            <tr
                              key={t.id}
                              className="border-b border-slate-800/60 hover:bg-slate-800/30"
                            >
                              <td className="py-2.5 px-3 font-mono text-[11px] text-cyan-400">
                                {t.id}
                              </td>
                              <td className="py-2.5 px-3 font-semibold">{t.title}</td>
                              <td className="py-2.5 px-3">{t.category}</td>
                              <td className="py-2.5 px-3 text-slate-400">{t.date}</td>
                              <td className="py-2.5 px-3">{t.paymentMethod}</td>
                              <td
                                className={`py-2.5 px-3 font-bold ${
                                  t.type === "Income" ? "text-emerald-400" : "text-rose-400"
                                }`}
                              >
                                {t.type === "Income" ? "+" : "-"}
                                {formatBDT(t.amount)}
                              </td>
                              <td className="py-2.5 px-3">
                                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/15 text-emerald-300">
                                  {t.status}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 text-right space-x-1.5">
                                <button
                                  onClick={() => startEditTransaction(t)}
                                  className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25"
                                  title="Edit"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteTransaction(t.id)}
                                  className="p-1.5 rounded-lg bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Pagination */}
                  <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
                    <span>
                      Showing {paginatedTransactions.length} of {filteredTransactions.length} entries
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        disabled={currentPage <= 1}
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        className="px-3 py-1 rounded-lg border border-slate-700 disabled:opacity-40"
                      >
                        Prev
                      </button>
                      <span>
                        Page {currentPage} of {totalPages}
                      </span>
                      <button
                        disabled={currentPage >= totalPages}
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        className="px-3 py-1 rounded-lg border border-slate-700 disabled:opacity-40"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </GlassCard>
              )}

              {/* ============================================================
                  4. EXPENSE ANALYTICS VIEW
              ============================================================ */}
              {activeTab === "analytics" && (
                <div className="space-y-6">
                  <GlassCard darkMode={darkMode} className="p-4 flex flex-wrap items-center gap-2">
                    {[
                      "Last 7 Days",
                      "Monthly",
                      "Last 6 Months",
                      "Last 1 Year",
                      "Last 2 Years",
                      "Last 4 Years",
                      "Lifetime",
                      "Custom Date Range"
                    ].map((period) => (
                      <button
                        key={period}
                        onClick={() => setAnalyticsPeriod(period)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                          analyticsPeriod === period
                            ? "bg-cyan-500 text-slate-950 border-cyan-300"
                            : "border-slate-700 text-slate-300 hover:border-cyan-400"
                        }`}
                      >
                        {period}
                      </button>
                    ))}
                    {analyticsPeriod === "Custom Date Range" && (
                      <div className="flex items-center gap-2 ml-auto">
                        <input
                          type="date"
                          value={customStart}
                          onChange={(e) => setCustomStart(e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs"
                        />
                        <input
                          type="date"
                          value={customEnd}
                          onChange={(e) => setCustomEnd(e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs"
                        />
                      </div>
                    )}
                  </GlassCard>

                  {/* Analytics KPI Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400">Period Income / Expense</div>
                      <div className="text-sm font-bold text-emerald-400 mt-1">
                        +{formatBDT(analyticsData.income)}
                      </div>
                      <div className="text-sm font-bold text-rose-400">
                        -{formatBDT(analyticsData.expense)}
                      </div>
                    </GlassCard>
                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400">Avg Daily / Monthly Expense</div>
                      <div className="text-base font-extrabold text-cyan-300 mt-1">
                        {formatBDT(analyticsData.avgDailyExpense)} / day
                      </div>
                      <div className="text-xs text-slate-400">
                        ~{formatBDT(analyticsData.avgMonthlyExpense)} / mo
                      </div>
                    </GlassCard>
                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400">Highest Spending Day</div>
                      <div className="text-base font-extrabold text-amber-400 mt-1">
                        {formatBDT(analyticsData.highestDay.expense)}
                      </div>
                      <div className="text-xs text-slate-400">{analyticsData.highestDay.date}</div>
                    </GlassCard>
                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400">Lowest Spending Day</div>
                      <div className="text-base font-extrabold text-purple-400 mt-1">
                        {formatBDT(analyticsData.lowestDay.expense)}
                      </div>
                      <div className="text-xs text-slate-400">{analyticsData.lowestDay.date}</div>
                    </GlassCard>
                  </div>

                  {/* Bar & Line Charts */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <GlassCard darkMode={darkMode} className="p-5">
                      <h3 className="text-sm font-bold mb-3">Daily Cashflow Bar Comparison</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={analyticsData.series}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.35} />
                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                            <YAxis stroke="#94a3b8" fontSize={11} />
                            <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px" }} />
                            <Legend />
                            <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="expense" name="Expense" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-5">
                      <h3 className="text-sm font-bold mb-3">Spending & Net Savings Line Trend</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={analyticsData.series}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.35} />
                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                            <YAxis stroke="#94a3b8" fontSize={11} />
                            <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px" }} />
                            <Legend />
                            <Line type="monotone" dataKey="expense" name="Expense" stroke="#38bdf8" strokeWidth={2.5} />
                            <Line type="monotone" dataKey="savings" name="Savings" stroke="#a855f7" strokeWidth={2.5} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </GlassCard>
                  </div>
                </div>
              )}

              {/* ============================================================
                  5. BUDGET PLANNER VIEW
              ============================================================ */}
              {activeTab === "budget" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <GlassCard darkMode={darkMode} className="p-5 space-y-4">
                    <h3 className="text-sm font-bold">Core Spending Limits (BDT ৳)</h3>
                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="block text-slate-400 mb-1">Monthly Budget</label>
                        <input
                          type="number"
                          value={budgets.monthly}
                          onChange={(e) => setBudgets({ ...budgets, monthly: Number(e.target.value) || 0 })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 mb-1">Weekly Budget</label>
                        <input
                          type="number"
                          value={budgets.weekly}
                          onChange={(e) => setBudgets({ ...budgets, weekly: Number(e.target.value) || 0 })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 mb-1">Daily Spending Limit</label>
                        <input
                          type="number"
                          value={budgets.daily}
                          onChange={(e) => setBudgets({ ...budgets, daily: Number(e.target.value) || 0 })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        />
                      </div>
                    </div>

                    {financialSummary.budgetUsagePct >= 100 && (
                      <div className="p-3 rounded-xl bg-rose-950/70 border border-rose-500 text-rose-200 text-xs font-semibold">
                        ⚠️ Monthly budget exceeded! Review high-spend categories below.
                      </div>
                    )}
                    {financialSummary.budgetUsagePct >= 80 && financialSummary.budgetUsagePct < 100 && (
                      <div className="p-3 rounded-xl bg-amber-950/70 border border-amber-400 text-amber-200 text-xs font-semibold">
                        ⚡ 80% monthly budget threshold reached.
                      </div>
                    )}
                  </GlassCard>

                  <GlassCard darkMode={darkMode} className="p-5 space-y-3">
                    <h3 className="text-sm font-bold">Category-Wise Budget vs Actual</h3>
                    {Object.entries(budgets.byCategory).map(([catName, limit]) => {
                      const spent = transactions
                        .filter((t) => t.type === "Expense" && t.category === catName)
                        .reduce((s, t) => s + Number(t.amount || 0), 0);
                      const remaining = limit - spent;
                      const pct = Math.min(100, Math.round((spent / Math.max(1, limit)) * 100));
                      return (
                        <div key={catName} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-semibold">{catName}</span>
                            <span className={remaining < 0 ? "text-rose-400 font-bold" : "text-cyan-300"}>
                              {formatBDT(spent)} / {formatBDT(limit)} (Rem: {formatBDT(remaining)})
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full ${
                                remaining < 0 ? "bg-rose-500" : pct >= 80 ? "bg-amber-400" : "bg-cyan-400"
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </GlassCard>
                </div>
              )}

              {/* ============================================================
                  6. MESS MANAGEMENT SYSTEM
              ============================================================ */}
              {activeTab === "mess" && (
                <div className="space-y-6">
                  {/* Mess Summary KPIs */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400">Total Bazar Cost</div>
                      <div className="text-xl font-extrabold text-orange-400 mt-1">
                        {formatBDT(messSummary.totalBazarCost)}
                      </div>
                    </GlassCard>
                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400">Total Meals Logged</div>
                      <div className="text-xl font-extrabold text-cyan-300 mt-1">
                        {messSummary.totalMeals} meals
                      </div>
                    </GlassCard>
                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400">Calculated Meal Rate</div>
                      <div className="text-xl font-extrabold text-emerald-400 mt-1">
                        {formatBDT(Math.round(messSummary.mealRate))} / meal
                      </div>
                    </GlassCard>
                    <GlassCard darkMode={darkMode} className="p-4">
                      <div className="text-xs text-slate-400">Total Mess Expense (w/ Bills)</div>
                      <div className="text-xl font-extrabold text-purple-400 mt-1">
                        {formatBDT(messSummary.totalMessExpense)}
                      </div>
                    </GlassCard>
                  </div>

                  {/* Fixed Utility Bills & Add Bazar */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <GlassCard darkMode={darkMode} className="p-5 space-y-3">
                      <h3 className="text-sm font-bold">Fixed Shared Mess Bills ({messData.month})</h3>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="text-slate-400 block mb-1">Gas Bill</label>
                          <input
                            type="number"
                            value={messData.gasBill}
                            onChange={(e) => setMessData({ ...messData, gasBill: Number(e.target.value) || 0 })}
                            className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700"
                          />
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-1">Electricity Bill</label>
                          <input
                            type="number"
                            value={messData.electricityBill}
                            onChange={(e) =>
                              setMessData({ ...messData, electricityBill: Number(e.target.value) || 0 })
                            }
                            className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700"
                          />
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-1">Wi-Fi Bill</label>
                          <input
                            type="number"
                            value={messData.wifiBill}
                            onChange={(e) => setMessData({ ...messData, wifiBill: Number(e.target.value) || 0 })}
                            className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700"
                          />
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-1">Other Shared</label>
                          <input
                            type="number"
                            value={messData.otherSharedBill}
                            onChange={(e) =>
                              setMessData({ ...messData, otherSharedBill: Number(e.target.value) || 0 })
                            }
                            className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700"
                          />
                        </div>
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-5">
                      <h3 className="text-sm font-bold mb-3">Daily Bazar / Grocery Entry</h3>
                      <form onSubmit={handleAddBazar} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <input
                          type="text"
                          value={bazarForm.item}
                          onChange={(e) => setBazarForm({ ...bazarForm, item: e.target.value })}
                          placeholder="Items (e.g., Rice, Chicken, Veg)"
                          className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        />
                        <input
                          type="number"
                          value={bazarForm.amount}
                          onChange={(e) => setBazarForm({ ...bazarForm, amount: e.target.value })}
                          placeholder="Amount (৳)"
                          className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        />
                        <select
                          value={bazarForm.paidBy}
                          onChange={(e) => setBazarForm({ ...bazarForm, paidBy: e.target.value })}
                          className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        >
                          {messData.members.map((m) => (
                            <option key={m.id} value={m.name}>
                              Paid by {m.name}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold"
                        >
                          + Add Bazar
                        </button>
                      </form>
                    </GlassCard>
                  </div>

                  {/* Member Meal & Balance Ledger */}
                  <GlassCard darkMode={darkMode} className="p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold">Member Meals, Contributions & Balances</h3>
                      <form onSubmit={handleAddMessMember} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={newMemberName}
                          onChange={(e) => setNewMemberName(e.target.value)}
                          placeholder="New member name..."
                          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
                        >
                          Add Member
                        </button>
                      </form>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-700/60 text-slate-400">
                            <th className="py-2 px-2">Member</th>
                            <th className="py-2 px-2">B / L / D / Guest</th>
                            <th className="py-2 px-2">Meals</th>
                            <th className="py-2 px-2">Deposit (৳)</th>
                            <th className="py-2 px-2">Total Share</th>
                            <th className="py-2 px-2">Balance (+Get / -Pay)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {messSummary.memberRows.map((m) => (
                            <tr key={m.id} className="border-b border-slate-800/60">
                              <td className="py-2.5 px-2 font-semibold">{m.name}</td>
                              <td className="py-2.5 px-2">
                                <div className="flex items-center gap-1">
                                  {["breakfast", "lunch", "dinner", "guestMeals"].map((fld) => (
                                    <input
                                      key={fld}
                                      type="number"
                                      min="0"
                                      value={m[fld]}
                                      onChange={(e) =>
                                        updateMemberMealOrContribution(m.id, fld, e.target.value)
                                      }
                                      className="w-11 px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-[11px]"
                                    />
                                  ))}
                                </div>
                              </td>
                              <td className="py-2.5 px-2 font-bold text-cyan-300">{m.mealsCount}</td>
                              <td className="py-2.5 px-2">
                                <input
                                  type="number"
                                  min="0"
                                  value={m.contribution}
                                  onChange={(e) =>
                                    updateMemberMealOrContribution(m.id, "contribution", e.target.value)
                                  }
                                  className="w-20 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[11px]"
                                />
                              </td>
                              <td className="py-2.5 px-2">
                                {formatBDT(Math.round(m.individualShare))}
                              </td>
                              <td
                                className={`py-2.5 px-2 font-extrabold ${
                                  m.balance >= 0 ? "text-emerald-400" : "text-rose-400"
                                }`}
                              >
                                {m.balance >= 0 ? "+" : ""}
                                {formatBDT(Math.round(m.balance))}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </GlassCard>
                </div>
              )}

              {/* ============================================================
                  7. BILL SPLITTER VIEW
              ============================================================ */}
              {activeTab === "splitter" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <GlassCard darkMode={darkMode} className="p-5">
                    <h3 className="text-sm font-bold mb-3">Create Shared Group Expense</h3>
                    <form onSubmit={handleCreateBill} className="space-y-3 text-xs">
                      <input
                        type="text"
                        value={newBillTitle}
                        onChange={(e) => setNewBillTitle(e.target.value)}
                        placeholder="Expense title (e.g., Lab Print or Dinner)"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      />
                      <input
                        type="number"
                        value={newBillAmount}
                        onChange={(e) => setNewBillAmount(e.target.value)}
                        placeholder="Total Amount (৳)"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      />
                      <select
                        value={newBillPaidBy}
                        onChange={(e) => setNewBillPaidBy(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      >
                        {messData.members.map((m) => (
                          <option key={m.id} value={m.name}>
                            Paid by: {m.name}
                          </option>
                        ))}
                      </select>
                      <select
                        value={newBillMode}
                        onChange={(e) => setNewBillMode(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      >
                        <option value="equal">Equal Split</option>
                        <option value="custom">Custom Split</option>
                        <option value="percentage">Percentage Split</option>
                        <option value="individual">Individual Split</option>
                      </select>
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold"
                      >
                        Split Bill
                      </button>
                    </form>
                  </GlassCard>

                  <div className="lg:col-span-2 space-y-4">
                    {bills.map((bill) => {
                      const share = bill.totalAmount / Math.max(1, bill.participants.length);
                      return (
                        <GlassCard key={bill.id} darkMode={darkMode} className="p-5 space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="text-sm font-bold">{bill.title}</h4>
                              <p className="text-xs text-slate-400">
                                Paid by <span className="text-cyan-300">{bill.paidBy}</span> •{" "}
                                {bill.date} • Mode: {bill.splitMode}
                              </p>
                            </div>
                            <div className="text-base font-extrabold text-cyan-300">
                              {formatBDT(bill.totalAmount)}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                            {bill.participants.map((person) => {
                              const isPaid = Boolean(bill.settledMap?.[person]);
                              return (
                                <div
                                  key={person}
                                  className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between text-xs"
                                >
                                  <div>
                                    <div className="font-semibold">{person}</div>
                                    <div className="text-[11px] text-slate-400">
                                      {person === bill.paidBy
                                        ? "Paid full bill"
                                        : `Owes ${formatBDT(Math.round(share))} to ${bill.paidBy}`}
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => toggleBillSettlement(bill.id, person)}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                                      isPaid
                                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                                        : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                                    }`}
                                  >
                                    {isPaid ? "Settled" : "Mark Paid"}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </GlassCard>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ============================================================
                  8. UNIVERSITY EXPENSE TRACKER
              ============================================================ */}
              {activeTab === "university" && (
                <div className="space-y-6">
                  <GlassCard darkMode={darkMode} className="p-5">
                    <h3 className="text-sm font-bold mb-2">Semester & Academic Expense Overview</h3>
                    <p className="text-xs text-slate-400 mb-4">
                      Covers Tuition, Semester/Registration/Exam Fees, Transport (Bus/Rickshaw/CNG), Lunch/Snacks/Tea, Books, Photocopy/Printing, Stationery, Internet & Events.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      {transactions
                        .filter((t) => t.isUniversity)
                        .map((ut) => (
                          <div
                            key={ut.id}
                            className="p-3 rounded-xl bg-slate-900/70 border border-purple-500/20"
                          >
                            <div className="font-bold text-purple-300 truncate">{ut.title}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">
                              {ut.category} {ut.course ? `• ${ut.course}` : ""}
                            </div>
                            <div className="text-sm font-extrabold text-white mt-1">
                              {formatBDT(ut.amount)}
                            </div>
                          </div>
                        ))}
                    </div>
                  </GlassCard>
                </div>
              )}

              {/* ============================================================
                  9. SAVINGS GOALS VIEW
              ============================================================ */}
              {activeTab === "goals" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <GlassCard darkMode={darkMode} className="p-5">
                    <h3 className="text-sm font-bold mb-3">Create New Savings Goal</h3>
                    <form onSubmit={handleCreateGoal} className="space-y-3 text-xs">
                      <input
                        type="text"
                        value={goalForm.name}
                        onChange={(e) => setGoalForm({ ...goalForm, name: e.target.value })}
                        placeholder="Goal Name (e.g., Mechanical Keyboard)"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      />
                      <select
                        value={goalForm.category}
                        onChange={(e) => setGoalForm({ ...goalForm, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      >
                        <option value="Emergency Fund">Emergency Fund</option>
                        <option value="Laptop Fund">Laptop Fund</option>
                        <option value="Semester Fee Fund">Semester Fee Fund</option>
                        <option value="Vacation Fund">Vacation Fund</option>
                      </select>
                      <input
                        type="number"
                        value={goalForm.target}
                        onChange={(e) => setGoalForm({ ...goalForm, target: e.target.value })}
                        placeholder="Target Amount (৳)"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      />
                      <input
                        type="date"
                        value={goalForm.deadline}
                        onChange={(e) => setGoalForm({ ...goalForm, deadline: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold"
                      >
                        Create Goal
                      </button>
                    </form>
                  </GlassCard>

                  <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {goals.map((g) => {
                      const pct = Math.min(100, Math.round((g.current / Math.max(1, g.target)) * 100));
                      return (
                        <GlassCard key={g.id} darkMode={darkMode} className="p-4 space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                                {g.category}
                              </span>
                              <h4 className="text-sm font-bold mt-1">{g.name}</h4>
                              <p className="text-[11px] text-slate-400">Target Date: {g.deadline}</p>
                            </div>
                            <span className="text-sm font-extrabold text-cyan-300">{pct}%</span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <div className="text-xs font-semibold">
                            {formatBDT(g.current)} / {formatBDT(g.target)}
                          </div>
                          <div className="flex items-center gap-2 pt-1">
                            <input
                              type="number"
                              value={goalDeltaAmount}
                              onChange={(e) => setGoalDeltaAmount(Math.max(50, Number(e.target.value) || 0))}
                              className="w-24 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs"
                            />
                            <button
                              onClick={() => adjustGoalAmount(g.id, goalDeltaAmount)}
                              className="flex-1 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold"
                            >
                              + Add
                            </button>
                            <button
                              onClick={() => adjustGoalAmount(g.id, -goalDeltaAmount)}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-bold"
                            >
                              -
                            </button>
                          </div>
                        </GlassCard>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ============================================================
                  10. REPORTS CENTER
              ============================================================ */}
              {activeTab === "reports" && (
                <GlassCard darkMode={darkMode} className="p-6 space-y-4">
                  <h3 className="text-sm font-bold">Financial, Mess & Academic Reports</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    {[
                      "Daily Report",
                      "Weekly Report",
                      "Monthly Report",
                      "6-Month Report",
                      "Yearly Report",
                      "2-Year Report",
                      "4-Year Report",
                      "Lifetime Report",
                      "Mess Report",
                      "University Expense Report",
                      "Income Report",
                      "Savings Report"
                    ].map((repName) => (
                      <div
                        key={repName}
                        className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between gap-3"
                      >
                        <div className="font-bold text-cyan-300">{repName}</div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() =>
                              exportTransactionsCSV(
                                transactions,
                                `${repName.toLowerCase().replace(/\s+/g, "_")}.csv`
                              )
                            }
                            className="flex-1 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-200 font-semibold"
                          >
                            CSV
                          </button>
                          <button
                            onClick={() =>
                              exportTransactionsJSON(
                                transactions,
                                `${repName.toLowerCase().replace(/\s+/g, "_")}.json`
                              )
                            }
                            className="flex-1 py-1.5 rounded-lg bg-purple-500/20 text-purple-200 font-semibold"
                          >
                            JSON
                          </button>
                          <button
                            onClick={() => window.print()}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold"
                            title="Print / Save PDF"
                          >
                            PDF
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              )}

              {/* ============================================================
                  11. NOTIFICATIONS CENTER
              ============================================================ */}
              {activeTab === "notifications" && (
                <GlassCard darkMode={darkMode} className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold">Alerts & Student Reminders</h3>
                    <button
                      onClick={() => setNotifications([])}
                      className="text-xs text-rose-400 hover:underline"
                    >
                      Clear All
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-400 py-6 text-center">No active notifications.</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 mr-2">
                            {n.type}
                          </span>
                          <span className="font-semibold">{n.title}</span>
                          <div className="text-[10px] text-slate-400 mt-1">{n.time}</div>
                        </div>
                        <button
                          onClick={() =>
                            setNotifications((prev) =>
                              prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                            )
                          }
                          className="px-2.5 py-1 rounded-lg bg-slate-800 text-cyan-300 text-[11px]"
                        >
                          {n.read ? "Read" : "Mark Read"}
                        </button>
                      </div>
                    ))
                  )}
                </GlassCard>
              )}

              {/* ============================================================
                  12. PROFILE & SETTINGS VIEW
              ============================================================ */}
              {activeTab === "settings" && (
                <GlassCard darkMode={darkMode} className="p-6 max-w-2xl space-y-4">
                  <h3 className="text-sm font-bold">Student Profile & Preferences</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Full Name</label>
                      <input
                        type="text"
                        value={studentProfile.name}
                        onChange={(e) => setStudentProfile({ ...studentProfile, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">University & Intake</label>
                      <input
                        type="text"
                        value={studentProfile.university}
                        onChange={(e) =>
                          setStudentProfile({ ...studentProfile, university: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => notify("Saved student profile settings")}
                      className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
                    >
                      Save Profile
                    </button>
                    <button
                      onClick={() => {
                        window.localStorage.removeItem(STORAGE_KEY);
                        window.location.reload();
                      }}
                      className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 font-semibold text-xs"
                    >
                      Reset Demo Data
                    </button>
                  </div>
                </GlassCard>
              )}

              {/* ============================================================
                  13. ADDITIONAL MODULES: WALLETS, DEBTS, SUBSCRIPTIONS, CATEGORIES & RECEIPTS
              ============================================================ */}
              {activeTab === "extras" && (
                <div className="space-y-6">
                  {/* Wallets & Transfer */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <GlassCard darkMode={darkMode} className="p-5 lg:col-span-2 space-y-3">
                      <h3 className="text-sm font-bold">Wallets (Cash, bKash, Nagad, Rocket, Bank)</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {wallets.map((w) => (
                          <div
                            key={w.id}
                            className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800"
                          >
                            <div className="text-xs text-slate-400">{w.name}</div>
                            <div className="text-base font-extrabold text-cyan-300 mt-1">
                              {formatBDT(w.balance)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-5">
                      <h3 className="text-sm font-bold mb-3">Wallet Transfer</h3>
                      <form onSubmit={handleWalletTransfer} className="space-y-2.5 text-xs">
                        <select
                          value={transferState.fromId}
                          onChange={(e) => setTransferState({ ...transferState, fromId: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        >
                          {wallets.map((w) => (
                            <option key={w.id} value={w.id}>
                              From: {w.name}
                            </option>
                          ))}
                        </select>
                        <select
                          value={transferState.toId}
                          onChange={(e) => setTransferState({ ...transferState, toId: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        >
                          {wallets.map((w) => (
                            <option key={w.id} value={w.id}>
                              To: {w.name}
                            </option>
                          ))}
                        </select>
                        <input
                          type="number"
                          value={transferState.amount}
                          onChange={(e) => setTransferState({ ...transferState, amount: e.target.value })}
                          placeholder="Amount (৳)"
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        />
                        <button
                          type="submit"
                          className="w-full py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold"
                        >
                          Transfer Funds
                        </button>
                      </form>
                    </GlassCard>
                  </div>

                  {/* Debt Manager & Subscriptions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <GlassCard darkMode={darkMode} className="p-5 space-y-3">
                      <h3 className="text-sm font-bold">Debt Manager (Lent & Borrowed)</h3>
                      <form onSubmit={handleAddDebt} className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        <select
                          value={debtForm.direction}
                          onChange={(e) => setDebtForm({ ...debtForm, direction: e.target.value })}
                          className="px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        >
                          <option value="Lent">Money Lent</option>
                          <option value="Borrowed">Money Borrowed</option>
                        </select>
                        <input
                          type="text"
                          value={debtForm.person}
                          onChange={(e) => setDebtForm({ ...debtForm, person: e.target.value })}
                          placeholder="Person Name"
                          className="px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        />
                        <input
                          type="number"
                          value={debtForm.amount}
                          onChange={(e) => setDebtForm({ ...debtForm, amount: e.target.value })}
                          placeholder="Amount (৳)"
                          className="px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700"
                        />
                        <button
                          type="submit"
                          className="sm:col-span-3 py-2 rounded-xl bg-purple-600 text-white font-bold"
                        >
                          + Add Debt Record
                        </button>
                      </form>
                      <div className="space-y-2 pt-2">
                        {debts.map((d) => (
                          <div
                            key={d.id}
                            className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between text-xs"
                          >
                            <div>
                              <span className="font-bold">{d.person}</span> ({d.direction}) •{" "}
                              <span className="text-cyan-300 font-bold">{formatBDT(d.amount)}</span>
                            </div>
                            <button
                              onClick={() =>
                                setDebts((prev) =>
                                  prev.map((item) =>
                                    item.id === d.id ? { ...item, settled: !item.settled } : item
                                  )
                                )
                              }
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                                d.settled ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
                              }`}
                            >
                              {d.settled ? "Settled" : "Unpaid"}
                            </button>
                          </div>
                        ))}
                      </div>
                    </GlassCard>

                    <GlassCard darkMode={darkMode} className="p-5 space-y-3">
                      <h3 className="text-sm font-bold">Subscriptions & Custom Categories</h3>
                      <div className="space-y-2 text-xs">
                        {subscriptions.map((s) => (
                          <div
                            key={s.id}
                            className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 flex justify-between"
                          >
                            <span>
                              {s.name} ({s.cycle})
                            </span>
                            <span className="font-bold text-purple-300">{formatBDT(s.amount)}</span>
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleAddCategory} className="flex gap-2 pt-2 text-xs">
                        <input
                          type="text"
                          value={customCatName}
                          onChange={(e) => setCustomCatName(e.target.value)}
                          placeholder="New category..."
                          className="flex-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700"
                        />
                        <select
                          value={customCatType}
                          onChange={(e) => setCustomCatType(e.target.value)}
                          className="px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700"
                        >
                          <option value="Expense">Expense</option>
                          <option value="Income">Income</option>
                        </select>
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold"
                        >
                          Add
                        </button>
                      </form>
                    </GlassCard>
                  </div>

                  {/* Receipt Gallery */}
                  <GlassCard darkMode={darkMode} className="p-5">
                    <h3 className="text-sm font-bold mb-3">Receipt Gallery</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {transactions
                        .filter((t) => t.receiptUrl)
                        .map((t) => (
                          <div
                            key={t.id}
                            className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2"
                          >
                            <img
                              src={t.receiptUrl}
                              alt={t.title}
                              className="w-full h-36 object-cover rounded-lg"
                            />
                            <div className="text-xs font-bold">{t.title}</div>
                            <div className="text-[11px] text-slate-400">
                              {t.id} • {formatBDT(t.amount)} • {t.date}
                            </div>
                          </div>
                        ))}
                    </div>
                  </GlassCard>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Quick Add Action Button */}
      <motion.button
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setActiveTab("add")}
        title="Quick Add Transaction"
        className="fixed bottom-6 right-6 z-30 w-13 h-13 p-3.5 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-600 to-purple-600 text-white shadow-[0_0_25px_rgba(56,189,248,0.5)] flex items-center justify-center"
      >
        <Plus className="w-6 h-6" />
      </motion.button>
    </div>
  );
}