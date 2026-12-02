"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Calendar,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Lock,
  Mail,
  User,
  Hash,
  Building2,
  Layers,
  Phone,
  ArrowRight,
  ShieldCheck,
  X,
  KeyRound,
  Sparkles,
  Loader2,
  Info,
  Check,
  Compass,
  BadgeCheck,
  ChevronRight,
  Zap,
  Globe,
  UserCheck,
} from "lucide-react";

// ============================================================================
// CONSTANTS & CONFIGURATION
// ============================================================================
const STORAGE_KEYS = {
  STUDENTS: "bubt_students",
  AUTH_SESSION: "bubt_auth_session",
  TEMP_SESSION: "bubt_temp_session",
};

const DEPARTMENTS = [
  "Computer Science & Engineering (CSE)",
  "Electrical & Electronic Engineering (EEE)",
  "Business Administration (BBA)",
  "English",
  "Economics",
  "Law",
  "Textile Engineering",
  "Other",
];

const PRESET_INTAKES = Array.from({ length: 20 }, (_, i) => `${55 - i}`);
const PRESET_SECTIONS = ["1", "2", "3", "4", "5", "6", "7", "8", "A", "B", "C", "D"];

// ============================================================================
// SECURITY & CRYPTO UTILITIES (WEB CRYPTO API - SHA-256)
// ============================================================================
async function hashPassword(plainPassword) {
  if (typeof window === "undefined" || !window.crypto || !window.crypto.subtle) {
    throw new Error("Web Crypto API is unavailable.");
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(plainPassword);
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeParseJSON(raw, fallback) {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed !== null && typeof parsed === "object" ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function getPasswordStrength(password) {
  if (!password) {
    return {
      score: 0,
      label: "",
      color: "bg-slate-400",
      textColor: "text-slate-400",
      checks: { length: false, upper: false, lower: false, number: false },
    };
  }
  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
  const passed = Object.values(checks).filter(Boolean).length;
  if (passed <= 2)
    return {
      score: 1,
      label: "Weak",
      color: "bg-gradient-to-r from-rose-500 to-pink-500",
      textColor: "text-rose-400",
      checks,
    };
  if (passed === 3)
    return {
      score: 2,
      label: "Fair",
      color: "bg-gradient-to-r from-amber-500 to-orange-500",
      textColor: "text-amber-400",
      checks,
    };
  if (passed === 4)
    return {
      score: 3,
      label: "Good",
      color: "bg-gradient-to-r from-cyan-500 to-blue-500",
      textColor: "text-cyan-400",
      checks,
    };
  return {
    score: 4,
    label: "Strong",
    color: "bg-gradient-to-r from-emerald-400 to-teal-500",
    textColor: "text-emerald-400",
    checks,
  };
}

// ============================================================================
// COMPACT & RESPONSIVE ANIMATED INPUT FIELD (DARK THEME)
// ============================================================================
function AnimatedInputBox({
  id,
  label,
  required = false,
  optionalText = "",
  icon: Icon,
  accentGradient = "from-cyan-500 via-blue-600 to-indigo-600",
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  isValid = false,
  list,
  autoComplete,
  rightElement,
  compact = false,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="space-y-1 group">
      <div className="flex items-center justify-between px-0.5">
        <label
          htmlFor={id}
          className={`text-[11px] sm:text-xs font-bold tracking-wide transition-colors duration-200 ${
            focused
              ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400"
              : "text-slate-300"
          }`}
        >
          {label} {required && <span className="text-rose-500">*</span>}
          {optionalText && <span className="font-normal text-[10px] text-slate-500">{optionalText}</span>}
        </label>
      </div>

      <motion.div
        animate={{ scale: focused ? 1.01 : 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className={`relative rounded-xl p-[1.5px] transition-all duration-300 ${
          error
            ? "bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 shadow-[0_0_16px_-4px_rgba(244,63,94,0.4)]"
            : focused
            ? `bg-gradient-to-r ${accentGradient} shadow-[0_0_20px_-4px_rgba(56,189,248,0.45)]`
            : isValid
            ? "bg-gradient-to-r from-emerald-400/70 to-teal-500/70"
            : "bg-slate-800/90 hover:bg-gradient-to-r hover:from-blue-500/40 hover:to-purple-500/40"
        }`}
      >
        <div
          className={`relative flex items-center rounded-[10.5px] transition-colors duration-300 ${
            focused ? "bg-[#08122E]" : "bg-[#060D21]"
          }`}
        >
          {Icon && (
            <motion.div
              animate={focused ? { scale: [1, 1.2, 1.06], rotate: [0, -8, 0] } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.4 }}
              className={`ml-1.5 flex ${compact ? "h-7 w-7" : "h-8 w-8"} shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                error
                  ? "bg-gradient-to-br from-rose-500 to-pink-600 text-white"
                  : focused
                  ? `bg-gradient-to-br ${accentGradient} text-white shadow-md shadow-blue-500/30`
                  : isValid
                  ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white"
                  : "bg-slate-800/90 text-cyan-400 group-hover:text-white group-hover:bg-slate-700"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </motion.div>
          )}

          <input
            id={id}
            type={type}
            list={list}
            autoComplete={autoComplete}
            value={value}
            onChange={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            className={`w-full bg-transparent px-2.5 ${
              compact ? "py-1.5 text-xs sm:text-[13px]" : "py-2 text-xs sm:text-sm"
            } font-medium text-white placeholder-slate-500 outline-none`}
          />

          <AnimatePresence>
            {isValid && !error && !rightElement && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="mr-2.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 shrink-0"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
              </motion.div>
            )}
          </AnimatePresence>

          {rightElement && <div className="mr-1.5 shrink-0">{rightElement}</div>}

          <motion.div
            initial={false}
            animate={{ scaleX: focused ? 1 : 0, opacity: focused ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className={`pointer-events-none absolute bottom-0 left-3 right-3 h-[2px] origin-center rounded-full bg-gradient-to-r ${accentGradient}`}
          />
        </div>
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="flex items-center gap-1 text-[10px] font-semibold text-rose-400 pl-0.5 leading-tight"
          >
            <AlertCircle className="h-3 w-3 shrink-0" />
            <span>{error}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// SHIMMER ANIMATED PRIMARY ACTION BUTTON
// ============================================================================
function ShimmerActionButton({ loading, loadingText, children, icon: Icon }) {
  return (
    <motion.button
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 450, damping: 25 }}
      type="submit"
      disabled={loading}
      className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-extrabold tracking-wide text-white shadow-[0_10px_28px_-6px_rgba(59,130,246,0.6)] hover:shadow-[0_14px_36px_-4px_rgba(99,102,241,0.75)] disabled:opacity-60 transition-shadow duration-300"
    >
      <motion.span
        aria-hidden="true"
        initial={{ x: "-120%" }}
        animate={{ x: "220%" }}
        transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut", repeatDelay: 1.2 }}
        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          <span>{children}</span>
          {Icon && (
            <motion.span
              className="inline-flex"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon className="h-4 w-4" />
            </motion.span>
          )}
        </>
      )}
    </motion.button>
  );
}

// ============================================================================
// MAIN PAGE COMPONENT: FIXED VIEWPORT & RESPONSIVE
// ============================================================================
export default function BUBTCampusVerseAuthPage() {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("login");
  const [activeModal, setActiveModal] = useState(null);
  const [toast, setToast] = useState(null);

  // Login Form State
  const [loginIdentifier, setLoginIdentifier] = useState("24357101057@cse.bubt.edu.bd");
  const [loginPassword, setLoginPassword] = useState("BubtCampus2026");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [welcomeProfile, setWelcomeProfile] = useState(null);

  // Registration Form State
  const [regForm, setRegForm] = useState({
    fullName: "",
    studentId: "",
    universityEmail: "",
    personalEmail: "",
    department: "",
    intake: "",
    section: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);
  const [regErrors, setRegErrors] = useState({});
  const [regLoading, setRegLoading] = useState(false);
  const [deptFocused, setDeptFocused] = useState(false);

  // Forgot Password Demo State
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotData, setForgotData] = useState({
    studentId: "",
    universityEmail: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [forgotError, setForgotError] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);

  const triggerToast = useCallback((type, title, message) => {
    setToast({ type, title, message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    setMounted(true);

    try {
      const persistentRaw = localStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
      const tempRaw = sessionStorage.getItem(STORAGE_KEYS.TEMP_SESSION);
      const session = safeParseJSON(persistentRaw, null) || safeParseJSON(tempRaw, null);

      if (session?.profile?.studentId && session?.profile?.universityEmail) {
        router.replace("/home");
      } else {
        if (persistentRaw && !safeParseJSON(persistentRaw, null)?.profile) {
          localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
        }
        if (tempRaw && !safeParseJSON(tempRaw, null)?.profile) {
          sessionStorage.removeItem(STORAGE_KEYS.TEMP_SESSION);
        }
      }
    } catch {
      // Safe fallback
    }
  }, [router]);

  const getStoredStudents = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.STUDENTS);
      const parsed = safeParseJSON(raw, []);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const saveStoredStudents = (students) => {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  };

  // ==========================================================================
  // QUICK DEMO STUDENT CREDENTIAL AUTO-SETUP
  // ==========================================================================
  const handleFillDemoStudent = async () => {
    setDemoLoading(true);
    setLoginError("");

    try {
      const demoId = "24357101057";
      const demoEmail = "24357101057@cse.bubt.edu.bd";
      const demoPass = "BubtCampus2026";
      const demoHash = await hashPassword(demoPass);
      const students = getStoredStudents();

      // Create the demo student if it does not exist; otherwise refresh its
      // demo profile and password so the one-click demo always works.
      const existingIndex = students.findIndex(
        (student) =>
          student?.profile?.studentId?.toLowerCase() === demoId.toLowerCase()
      );

      const demoRecord = {
        ...(existingIndex >= 0 ? students[existingIndex] : {}),
        id: existingIndex >= 0 ? students[existingIndex].id : "bubt_demo_student",
        profile: {
          ...(existingIndex >= 0 ? students[existingIndex]?.profile : {}),
          fullName: "Abdullah Al Kawser",
          studentId: demoId,
          universityEmail: demoEmail,
          personalEmail: "abdullahalkawser1@gmail.com",
          department: "Computer Science & Engineering (CSE)",
          intake: "57",
          section: "4",
          phone: "+8801700000000",
          joinedAt:
            existingIndex >= 0
              ? students[existingIndex]?.profile?.joinedAt || new Date().toISOString()
              : new Date().toISOString(),
        },
        credentials: {
          ...(existingIndex >= 0 ? students[existingIndex]?.credentials : {}),
          passwordHash: demoHash,
          algorithm: "SHA-256",
          updatedAt: new Date().toISOString(),
        },
      };

      if (existingIndex >= 0) {
        const updatedStudents = [...students];
        updatedStudents[existingIndex] = demoRecord;
        saveStoredStudents(updatedStudents);
      } else {
        saveStoredStudents([...students, demoRecord]);
      }

      // Keep the email and password visible in the login input fields.
      setLoginIdentifier(demoEmail);
      setLoginPassword(demoPass);
      setRememberMe(true);

      const profile = {
        fullName: demoRecord.profile.fullName,
        studentId: demoRecord.profile.studentId,
        universityEmail: demoRecord.profile.universityEmail,
        department: demoRecord.profile.department,
        intake: demoRecord.profile.intake,
        section: demoRecord.profile.section,
        phone: demoRecord.profile.phone || "Not provided",
      };

      // One click creates a persistent local demo session and opens Home.
      const sessionPayload = {
        authenticated: true,
        rememberMe: true,
        loginAt: new Date().toISOString(),
        profile,
      };

      localStorage.setItem(
        STORAGE_KEYS.AUTH_SESSION,
        JSON.stringify(sessionPayload)
      );
      sessionStorage.removeItem(STORAGE_KEYS.TEMP_SESSION);

      setWelcomeProfile(profile);
      triggerToast("success", "Demo Login Successful", "Opening CampusVerse Home...");

      setTimeout(() => {
        router.push("/home");
      }, 1200);
    } catch (error) {
      setLoginError("Could not start the demo session. Please try again.");
    } finally {
      setDemoLoading(false);
    }
  };

  // ==========================================================================
  // REGISTRATION VALIDATION & SUBMISSION
  // ==========================================================================
  const validateRegistration = () => {
    const errors = {};
    const trimmedName = regForm.fullName.trim();
    const trimmedId = regForm.studentId.trim();
    const trimmedUniEmail = regForm.universityEmail.trim().toLowerCase();
    const trimmedPersonalEmail = regForm.personalEmail.trim().toLowerCase();
    const trimmedIntake = regForm.intake.trim();
    const trimmedSection = regForm.section.trim();
    const trimmedPhone = regForm.phone.trim();

    if (!trimmedName || trimmedName.length < 3) {
      errors.fullName = "Min. 3 characters required.";
    }
    if (!trimmedId || !/^[A-Za-z0-9-]{4,20}$/.test(trimmedId)) {
      errors.studentId = "Enter valid BUBT Student ID.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedUniEmail || !emailRegex.test(trimmedUniEmail)) {
      errors.universityEmail = "Enter valid BUBT email.";
    }
    if (trimmedPersonalEmail && !emailRegex.test(trimmedPersonalEmail)) {
      errors.personalEmail = "Invalid personal email.";
    }
    if (!regForm.department) {
      errors.department = "Select your department.";
    }
    if (!trimmedIntake) {
      errors.intake = "Required.";
    }
    if (!trimmedSection) {
      errors.section = "Required.";
    }
    if (trimmedPhone && !/^[+]?[\d\s-]{7,18}$/.test(trimmedPhone)) {
      errors.phone = "Invalid phone.";
    }

    const strength = getPasswordStrength(regForm.password);
    if (regForm.password.length < 8 || strength.score < 2) {
      errors.password = "Use 8+ chars (A-Z, a-z, 0-9).";
    }
    if (regForm.password !== regForm.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }
    if (!regForm.agreeTerms) {
      errors.agreeTerms = "Please accept Terms & Privacy Policy.";
    }

    const existingStudents = getStoredStudents();
    if (
      !errors.studentId &&
      existingStudents.some((s) => s?.profile?.studentId?.toLowerCase() === trimmedId.toLowerCase())
    ) {
      errors.studentId = "Student ID already registered.";
    }
    if (
      !errors.universityEmail &&
      existingStudents.some((s) => s?.profile?.universityEmail?.toLowerCase() === trimmedUniEmail)
    ) {
      errors.universityEmail = "Email already registered.";
    }

    setRegErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!validateRegistration()) {
      triggerToast("error", "Check Highlighted Fields", "Please complete all required registration details.");
      return;
    }

    setRegLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 650));

      const passwordHash = await hashPassword(regForm.password);
      const students = getStoredStudents();

      const newStudentRecord = {
        id: `bubt_${Date.now()}`,
        profile: {
          fullName: regForm.fullName.trim(),
          studentId: regForm.studentId.trim(),
          universityEmail: regForm.universityEmail.trim().toLowerCase(),
          personalEmail: regForm.personalEmail.trim().toLowerCase() || null,
          department: regForm.department,
          intake: regForm.intake.trim(),
          section: regForm.section.trim().toUpperCase(),
          phone: regForm.phone.trim() || null,
          joinedAt: new Date().toISOString(),
        },
        credentials: {
          passwordHash,
          algorithm: "SHA-256",
          updatedAt: new Date().toISOString(),
        },
      };

      saveStoredStudents([...students, newStudentRecord]);

      const registeredId = newStudentRecord.profile.studentId;
      setRegForm({
        fullName: "",
        studentId: "",
        universityEmail: "",
        personalEmail: "",
        department: "",
        intake: "",
        section: "",
        phone: "",
        password: "",
        confirmPassword: "",
        agreeTerms: false,
      });
      setRegErrors({});

      triggerToast(
        "success",
        "Registration Successful!",
        `Welcome ${newStudentRecord.profile.fullName}! Sign in now using your ID or BUBT Email.`
      );

      setLoginIdentifier(registeredId);
      setLoginPassword("");
      setLoginError("");
      setActiveTab("login");
    } catch {
      triggerToast("error", "Registration Failed", "Unable to store your profile locally. Try again.");
    } finally {
      setRegLoading(false);
    }
  };

  // ==========================================================================
  // LOGIN AUTHENTICATION & SESSION MANAGEMENT
  // ==========================================================================
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");

    const identifier = loginIdentifier.trim().toLowerCase();
    if (!identifier || !loginPassword) {
      setLoginError("Enter your Student ID / University Email and Password.");
      return;
    }

    setLoginLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));

      const students = getStoredStudents();
      if (students.length === 0) {
        setLoginError("No registered student accounts found. Create one or click Demo Student.");
        setLoginLoading(false);
        return;
      }

      const matchedStudent = students.find(
        (s) =>
          s?.profile?.studentId?.toLowerCase() === identifier ||
          s?.profile?.universityEmail?.toLowerCase() === identifier
      );

      if (!matchedStudent || !matchedStudent.credentials?.passwordHash) {
        setLoginError("Invalid credentials. Check your Student ID, University Email, or Password.");
        setLoginLoading(false);
        return;
      }

      const enteredHash = await hashPassword(loginPassword);
      if (enteredHash !== matchedStudent.credentials.passwordHash) {
        setLoginError("Invalid credentials. Check your Student ID, University Email, or Password.");
        setLoginLoading(false);
        return;
      }

      const sessionPayload = {
        authenticated: true,
        rememberMe,
        loginAt: new Date().toISOString(),
        profile: {
          fullName: matchedStudent.profile.fullName,
          studentId: matchedStudent.profile.studentId,
          universityEmail: matchedStudent.profile.universityEmail,
          department: matchedStudent.profile.department,
          intake: matchedStudent.profile.intake,
          section: matchedStudent.profile.section,
          phone: matchedStudent.profile.phone || "Not provided",
        },
      };

      localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
      sessionStorage.removeItem(STORAGE_KEYS.TEMP_SESSION);

      if (rememberMe) {
        localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(sessionPayload));
      } else {
        sessionStorage.setItem(STORAGE_KEYS.TEMP_SESSION, JSON.stringify(sessionPayload));
      }

      setWelcomeProfile(sessionPayload.profile);
      setTimeout(() => {
        router.push("/home");
      }, 2100);
    } catch {
      setLoginError("Authentication failed due to a browser error. Please retry.");
    } finally {
      setLoginLoading(false);
    }
  };

  // ==========================================================================
  // FORGOT PASSWORD DEMO FLOW
  // ==========================================================================
  const handleForgotVerify = (e) => {
    e.preventDefault();
    setForgotError("");
    const id = forgotData.studentId.trim().toLowerCase();
    const email = forgotData.universityEmail.trim().toLowerCase();

    if (!id || !email) {
      setForgotError("Enter both your Student ID and registered University Email.");
      return;
    }

    const students = getStoredStudents();
    const found = students.find(
      (s) =>
        s?.profile?.studentId?.toLowerCase() === id &&
        s?.profile?.universityEmail?.toLowerCase() === email
    );

    if (!found) {
      setForgotError("No matching student record found for that Student ID and University Email.");
      return;
    }

    setForgotStep(2);
  };

  const handleForgotReset = async (e) => {
    e.preventDefault();
    setForgotError("");

    const strength = getPasswordStrength(forgotData.newPassword);
    if (forgotData.newPassword.length < 8 || strength.score < 2) {
      setForgotError("Password must be 8+ characters with uppercase, lowercase, and numbers.");
      return;
    }

    if (forgotData.newPassword !== forgotData.confirmNewPassword) {
      setForgotError("New passwords do not match.");
      return;
    }

    setForgotLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 550));
      const newHash = await hashPassword(forgotData.newPassword);
      const students = getStoredStudents();
      const id = forgotData.studentId.trim().toLowerCase();

      const updatedStudents = students.map((s) => {
        if (s?.profile?.studentId?.toLowerCase() === id) {
          return {
            ...s,
            credentials: {
              ...s.credentials,
              passwordHash: newHash,
              updatedAt: new Date().toISOString(),
            },
          };
        }
        return s;
      });

      saveStoredStudents(updatedStudents);
      setLoginIdentifier(forgotData.studentId.trim());
      setForgotData({ studentId: "", universityEmail: "", newPassword: "", confirmNewPassword: "" });
      setForgotStep(1);
      setActiveModal(null);
      setActiveTab("login");
      triggerToast("success", "Password Updated!", "Your local demo password has been reset. Please sign in.");
    } catch {
      setForgotError("Unable to update password. Please try again.");
    } finally {
      setForgotLoading(false);
    }
  };

  // ==========================================================================
  // LIVE FIELD VALIDATION FLAGS & PROGRESS
  // ==========================================================================
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const validFlags = {
    fullName: regForm.fullName.trim().length >= 3,
    studentId: /^[A-Za-z0-9-]{4,20}$/.test(regForm.studentId.trim()),
    universityEmail: emailRegex.test(regForm.universityEmail.trim()),
    personalEmail: regForm.personalEmail.trim().length > 0 && emailRegex.test(regForm.personalEmail.trim()),
    department: Boolean(regForm.department),
    intake: regForm.intake.trim().length > 0,
    section: regForm.section.trim().length > 0,
    phone: regForm.phone.trim().length > 0 && /^[+]?[\d\s-]{7,18}$/.test(regForm.phone.trim()),
    password: regForm.password.length >= 8 && getPasswordStrength(regForm.password).score >= 2,
    confirmPassword: regForm.confirmPassword.length > 0 && regForm.password === regForm.confirmPassword,
  };

  const requiredProgressList = [
    validFlags.fullName,
    validFlags.studentId,
    validFlags.universityEmail,
    validFlags.department,
    validFlags.intake,
    validFlags.section,
    validFlags.password,
    validFlags.confirmPassword,
    regForm.agreeTerms,
  ];
  const regProgress = Math.round((requiredProgressList.filter(Boolean).length / requiredProgressList.length) * 100);
  const passwordStrength = getPasswordStrength(regForm.password);

  if (!mounted) {
    return (
      <div className="h-[100dvh] bg-[#030614] flex items-center justify-center">
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-3 text-cyan-300"
        >
          <Loader2 className="w-10 h-10 animate-spin text-cyan-400" />
          <span className="text-xs font-extrabold tracking-widest uppercase">BUBT CampusVerse</span>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[100dvh] lg:h-[100dvh] w-full overflow-x-hidden lg:overflow-hidden flex items-center justify-center bg-[#030614] text-slate-100 px-3 py-2.5 sm:px-6 sm:py-4">
      {/* ==================================================================== */}
      {/* COLORFUL DARK AURORA MESH & PARTICLE BACKGROUND                      */}
      {/* ==================================================================== */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 60, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.2, 0.95, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-36 left-1/5 h-[30rem] w-[30rem] rounded-full bg-cyan-500/25 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -50, 35, 0], y: [0, 50, -25, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-1/5 h-[32rem] w-[32rem] rounded-full bg-purple-600/25 blur-[125px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf824_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      {/* ==================================================================== */}
      {/* TOAST NOTIFICATION BANNER                                            */}
      {/* ==================================================================== */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.94 }}
            className="fixed top-3 right-3 left-3 sm:left-auto sm:w-[24rem] z-50"
          >
            <div
              className={`flex items-start gap-3 rounded-2xl border p-3.5 backdrop-blur-2xl shadow-2xl ${
                toast.type === "success"
                  ? "bg-emerald-950/95 border-emerald-400/50 text-emerald-100"
                  : toast.type === "error"
                  ? "bg-rose-950/95 border-rose-400/50 text-rose-100"
                  : "bg-blue-950/95 border-cyan-400/50 text-blue-100"
              }`}
            >
              {toast.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : toast.type === "error" ? (
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              ) : (
                <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              )}
              <div className="flex-1 text-xs">
                <p className="font-bold text-sm">{toast.title}</p>
                <p className="opacity-90 mt-0.5 leading-relaxed">{toast.message}</p>
              </div>
              <button onClick={() => setToast(null)} aria-label="Close notification" className="opacity-70 hover:opacity-100">
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================================================================== */}
      {/* SUCCESSFUL LOGIN WELCOME CELEBRATION OVERLAY                         */}
      {/* ==================================================================== */}
      <AnimatePresence>
        {welcomeProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-2xl p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="relative max-w-md w-full overflow-hidden rounded-3xl border border-cyan-400/40 bg-gradient-to-b from-[#0E1E4A] via-[#0A1436] to-[#050A1C] p-7 text-center text-white shadow-[0_0_95px_rgba(34,211,238,0.4)]"
            >
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />
              <motion.div
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 280 }}
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-600 to-purple-600 shadow-xl shadow-cyan-500/40"
              >
                <BadgeCheck className="h-9 w-9 text-white" />
              </motion.div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/35 px-3 py-1 text-xs font-bold text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" /> BUBT Session Active
              </span>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white">
                Welcome Back, {welcomeProfile.fullName}!
              </h2>

              <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-slate-950/65 p-3.5 text-left space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Student ID</span>
                  <span className="font-mono font-bold text-cyan-300">{welcomeProfile.studentId}</span>
                </div>
                <div className="flex items-center justify-between text-xs gap-4">
                  <span className="text-slate-400 shrink-0">Department</span>
                  <span className="font-semibold text-slate-100 text-right truncate">{welcomeProfile.department}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Batch</span>
                  <span className="font-medium text-blue-200">
                    Intake {welcomeProfile.intake} • Section {welcomeProfile.section}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-cyan-300">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Redirecting to CampusVerse Home...</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================================================================== */}
      {/* MAIN FIXED-FIT SPLIT-SHELL AUTHENTICATION CONTAINER                  */}
      {/* ==================================================================== */}
      <main className="relative z-10 mx-auto w-full max-w-6xl flex items-center justify-center min-h-0">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full lg:max-h-[calc(100dvh-2rem)] rounded-[1.75rem] p-[1.5px] flex bg-gradient-to-br from-cyan-500/40 via-blue-600/25 to-purple-600/40 shadow-[0_25px_90px_-15px_rgba(2,6,23,0.95)]"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[calc(1.75rem-1.5px)] bg-[#070D20]/92 backdrop-blur-2xl">
            {/* ============================================================== */}
            {/* LEFT PANEL: VIBRANT BUBT CAMPUSVERSE SHOWCASE (5 COLS)         */}
            {/* ============================================================== */}
            <div className="relative lg:col-span-5 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1D51] via-[#172B7A] to-[#26145E] p-5 sm:p-6 lg:p-7 text-white">
              <div className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-purple-500/25 blur-3xl" />

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-dashed border-cyan-300/30"
              />

              {/* Top Brand Identity */}
              <div className="relative z-10 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-cyan-400/15 px-3 py-0.5 text-[10px] font-extrabold tracking-wider uppercase text-cyan-200">
                  <Compass className="h-3 w-3 animate-spin" style={{ animationDuration: "10s" }} />
                  <span>Next-Gen Student Portal</span>
                </div>

                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-[2rem] font-black tracking-tight text-white leading-tight">
                    BUBT{" "}
                    <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300 bg-clip-text text-transparent">
                      CampusVerse
                    </span>
                  </h1>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-cyan-100">
                    &ldquo;Your Campus. Your Community. Your Future.&rdquo;
                  </p>
                </div>

                <p className="hidden sm:block text-xs leading-relaxed text-blue-100/85">
                  Connect across departments, join intake study circles, track campus events, and build your digital
                  university network.
                </p>
              </div>

              {/* Center Interactive Campus Pulse Graphic (Desktop Only) */}
              <div className="hidden lg:flex relative z-10 my-3 flex-col items-center justify-center rounded-2xl border border-cyan-300/25 bg-slate-950/40 p-3 backdrop-blur-md">
                <svg viewBox="0 0 320 105" className="w-full h-22 overflow-visible" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="campusArc" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22D3EE" />
                      <stop offset="50%" stopColor="#60A5FA" />
                      <stop offset="100%" stopColor="#C084FC" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M 40 80 Q 160 4 280 80"
                    stroke="url(#campusArc)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    animate={{ strokeDashoffset: [0, -24] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <rect x="75" y="44" width="36" height="46" rx="5" fill="#1E3A8A" stroke="#38BDF8" strokeWidth="1.4" />
                  <rect x="122" y="22" width="76" height="68" rx="7" fill="#2563EB" stroke="#BAE6FD" strokeWidth="1.6" />
                  <rect x="209" y="38" width="36" height="52" rx="5" fill="#312E81" stroke="#C084FC" strokeWidth="1.4" />

                  {[32, 46, 60, 74].map((y, i) => (
                    <g key={i}>
                      <rect x="135" y={y} width="18" height="5" rx="1.5" fill="#E0F2FE" fillOpacity="0.9" />
                      <rect x="167" y={y} width="18" height="5" rx="1.5" fill="#38BDF8" fillOpacity="0.95" />
                    </g>
                  ))}

                  <motion.circle
                    cx="42"
                    cy="78"
                    r="5.5"
                    fill="#22D3EE"
                    animate={{ scale: [1, 1.35, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="278"
                    cy="78"
                    r="5.5"
                    fill="#C084FC"
                    animate={{ scale: [1.35, 1, 1.35] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  />
                  <line x1="25" y1="90" x2="295" y2="90" stroke="url(#campusArc)" strokeOpacity="0.7" strokeWidth="2" />
                </svg>
                <div className="mt-1 flex w-full items-center justify-between text-[10px] font-mono font-bold text-cyan-300">
                  <span className="flex items-center gap-1">
                    <Globe className="h-3 w-3" /> RUPNAGAR CAMPUS
                  </span>
                  <span>EST. 2003</span>
                </div>
              </div>

              {/* Bottom 3 Feature Highlights */}
              <div className="relative z-10 mt-3 lg:mt-0 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
                {[
                  {
                    icon: Users,
                    gradient: "from-cyan-400 to-blue-500",
                    title: "Campus Community",
                    desc: "Connect by department & intake",
                  },
                  {
                    icon: Calendar,
                    gradient: "from-purple-400 to-pink-500",
                    title: "Student Events",
                    desc: "Workshops, fests & contests",
                  },
                  {
                    icon: BookOpen,
                    gradient: "from-emerald-400 to-teal-500",
                    title: "Academic Hub",
                    desc: "Study groups & mentorship",
                  },
                ].map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <motion.div
                      key={feat.title}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 p-2 sm:p-2.5 backdrop-blur-md transition-all hover:bg-white/15"
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${feat.gradient} text-white shadow-sm`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs font-extrabold text-white truncate">{feat.title}</h3>
                        <p className="text-[10px] sm:text-[11px] text-blue-100/85 truncate">{feat.desc}</p>
                      </div>
                      <ChevronRight className="ml-auto hidden lg:block h-3.5 w-3.5 text-cyan-300/80 shrink-0" />
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* ============================================================== */}
            {/* RIGHT PANEL: ZERO-SCROLL FIT AUTHENTICATION FORMS (7 COLS)     */}
            {/* ============================================================== */}
            <div className="lg:col-span-7 p-4 sm:p-6 lg:p-7 flex flex-col justify-between lg:overflow-y-auto">
              <div>
                {/* Colorful Sliding Pill Tab Switcher */}
                <div className="relative grid grid-cols-2 rounded-xl p-1 mb-4 bg-[#040816] border border-slate-800/90">
                  {[
                    { id: "login", label: "Student Login", icon: Zap },
                    { id: "register", label: "Student Registration", icon: Sparkles },
                  ].map((tab) => {
                    const isActive = activeTab === tab.id;
                    const TabIcon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(tab.id);
                          setLoginError("");
                        }}
                        className={`relative z-10 flex items-center justify-center gap-1.5 py-2 text-xs sm:text-sm font-extrabold rounded-lg transition-colors ${
                          isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="bubtVibrantTab"
                            transition={{ type: "spring", stiffness: 440, damping: 30 }}
                            className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 shadow-md shadow-blue-600/35"
                          />
                        )}
                        <TabIcon className={`h-3.5 w-3.5 ${isActive ? "text-cyan-200" : ""}`} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Form Viewport */}
                <AnimatePresence mode="wait">
                  {activeTab === "login" ? (
                    /* ====================================================== */
                    /* TAB 1: STUDENT LOGIN FORM + QUICK DEMO FILL            */
                    /* ====================================================== */
                    <motion.form
                      key="login-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22 }}
                      onSubmit={handleLoginSubmit}
                      noValidate
                      className="space-y-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                            Welcome Back, Student!
                          </h2>
                          <p className="text-xs mt-0.5 text-slate-400">
                            Sign in with your BUBT Student ID or University Email.
                          </p>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          onClick={handleFillDemoStudent}
                          disabled={demoLoading}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-[11px] font-bold text-cyan-300 hover:bg-cyan-500/20 transition-colors shrink-0"
                        >
                          {demoLoading ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <UserCheck className="h-3.5 w-3.5" />
                          )}
                          <span>Demo Student</span>
                        </motion.button>
                      </div>

                      {loginError && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs font-medium text-rose-300"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                          <span>{loginError}</span>
                        </motion.div>
                      )}

                      <AnimatedInputBox
                        id="login-identifier"
                        label="Student ID or BUBT Email"
                        required
                        icon={User}
                        accentGradient="from-cyan-400 via-blue-500 to-indigo-600"
                        type="text"
                        autoComplete="username"
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        placeholder="e.g., 24357101057 or id@cse.bubt.edu.bd"
                        isValid={loginIdentifier.trim().length >= 4}
                      />

                      <div className="space-y-1">
                        <div className="flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              setForgotStep(1);
                              setForgotError("");
                              setActiveModal("forgot");
                            }}
                            className="text-[11px] sm:text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 hover:opacity-80"
                          >
                            Forgot Password?
                          </button>
                        </div>

                        <AnimatedInputBox
                          id="login-password"
                          label="Password"
                          required
                          icon={Lock}
                          accentGradient="from-indigo-500 via-purple-500 to-pink-500"
                          type={showLoginPassword ? "text" : "password"}
                          autoComplete="current-password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Enter your account password"
                          rightElement={
                            <motion.button
                              whileTap={{ scale: 0.85 }}
                              type="button"
                              onClick={() => setShowLoginPassword((prev) => !prev)}
                              aria-label={showLoginPassword ? "Hide password" : "Show password"}
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-500/15 hover:text-cyan-400"
                            >
                              {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </motion.button>
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between pt-0.5">
                        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-xs font-semibold text-slate-300">
                            Remember Me <span className="font-normal text-[11px] text-slate-400">(Keep session saved)</span>
                          </span>
                        </label>
                      </div>

                      <ShimmerActionButton
                        loading={loginLoading}
                        loadingText="Verifying Student Credentials..."
                        icon={ArrowRight}
                      >
                        Sign In to BUBT CampusVerse
                      </ShimmerActionButton>

                      <p className="text-center text-xs pt-1 text-slate-400">
                        New student at BUBT?{" "}
                        <button
                          type="button"
                          onClick={() => setActiveTab("register")}
                          className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 hover:underline"
                        >
                          Create your student account
                        </button>
                      </p>
                    </motion.form>
                  ) : (
                    /* ====================================================== */
                    /* TAB 2: COMPACT ZERO-SCROLL STUDENT REGISTRATION FORM   */
                    /* ====================================================== */
                    <motion.form
                      key="register-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22 }}
                      onSubmit={handleRegisterSubmit}
                      noValidate
                      className="space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h2 className="text-lg sm:text-xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                            Student Registration
                          </h2>
                          <p className="text-[11px] text-slate-400">Enter your BUBT academic credentials.</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-[11px] font-extrabold text-cyan-400">{regProgress}%</span>
                          <div className="mt-0.5 h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                            <motion.div
                              animate={{ width: `${regProgress}%` }}
                              transition={{ type: "spring", stiffness: 200, damping: 25 }}
                              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 1: Full Name & Student ID */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <AnimatedInputBox
                          id="reg-fullname"
                          label="Full Name"
                          required
                          compact
                          icon={User}
                          accentGradient="from-cyan-400 to-blue-600"
                          value={regForm.fullName}
                          onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                          placeholder="e.g., Abdullah Al Kawser"
                          error={regErrors.fullName}
                          isValid={validFlags.fullName}
                        />

                        <AnimatedInputBox
                          id="reg-studentid"
                          label="Student ID"
                          required
                          compact
                          icon={Hash}
                          accentGradient="from-blue-500 to-indigo-600"
                          value={regForm.studentId}
                          onChange={(e) => setRegForm({ ...regForm, studentId: e.target.value })}
                          placeholder="e.g., 24357101057"
                          error={regErrors.studentId}
                          isValid={validFlags.studentId}
                        />
                      </div>

                      {/* Row 2: BUBT University Email & Personal Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <AnimatedInputBox
                          id="reg-uniemail"
                          label="BUBT University Email"
                          required
                          compact
                          icon={Mail}
                          accentGradient="from-indigo-500 to-purple-600"
                          type="email"
                          value={regForm.universityEmail}
                          onChange={(e) => setRegForm({ ...regForm, universityEmail: e.target.value })}
                          placeholder="id@cse.bubt.edu.bd"
                          error={regErrors.universityEmail}
                          isValid={validFlags.universityEmail}
                        />

                        <AnimatedInputBox
                          id="reg-personalemail"
                          label="Personal Email"
                          optionalText="(Opt.)"
                          compact
                          icon={Mail}
                          accentGradient="from-purple-500 to-pink-500"
                          type="email"
                          value={regForm.personalEmail}
                          onChange={(e) => setRegForm({ ...regForm, personalEmail: e.target.value })}
                          placeholder="name@gmail.com"
                          error={regErrors.personalEmail}
                          isValid={validFlags.personalEmail}
                        />
                      </div>

                      {/* Row 3: Department & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <div className="sm:col-span-7 space-y-1">
                          <label
                            htmlFor="reg-department"
                            className={`block text-[11px] sm:text-xs font-bold tracking-wide transition-colors ${
                              deptFocused
                                ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400"
                                : "text-slate-300"
                            }`}
                          >
                            Department <span className="text-rose-500">*</span>
                          </label>
                          <div
                            className={`rounded-xl p-[1.5px] transition-all duration-300 ${
                              regErrors.department
                                ? "bg-gradient-to-r from-rose-500 to-pink-500"
                                : deptFocused
                                ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_20px_-4px_rgba(59,130,246,0.45)]"
                                : validFlags.department
                                ? "bg-gradient-to-r from-emerald-400/70 to-teal-500/70"
                                : "bg-slate-800/90 hover:bg-gradient-to-r hover:from-blue-500/40 hover:to-purple-500/40"
                            }`}
                          >
                            <div
                              className={`relative flex items-center rounded-[10.5px] ${
                                deptFocused ? "bg-[#08122E]" : "bg-[#060D21]"
                              }`}
                            >
                              <div
                                className={`ml-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all ${
                                  deptFocused
                                    ? "bg-gradient-to-br from-cyan-500 to-purple-600 text-white"
                                    : validFlags.department
                                    ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white"
                                    : "bg-slate-800/90 text-cyan-400"
                                }`}
                              >
                                <Building2 className="h-3.5 w-3.5" />
                              </div>
                              <select
                                id="reg-department"
                                value={regForm.department}
                                onFocus={() => setDeptFocused(true)}
                                onBlur={() => setDeptFocused(false)}
                                onChange={(e) => setRegForm({ ...regForm, department: e.target.value })}
                                className="w-full bg-transparent px-2 py-1.5 text-xs sm:text-[13px] font-medium text-white outline-none"
                              >
                                <option value="" className="bg-slate-900">
                                  Select department
                                </option>
                                {DEPARTMENTS.map((dept) => (
                                  <option key={dept} value={dept} className="bg-slate-900">
                                    {dept}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                          {regErrors.department && (
                            <p className="flex items-center gap-1 text-[10px] font-semibold text-rose-400">
                              <AlertCircle className="h-3 w-3" />
                              <span>{regErrors.department}</span>
                            </p>
                          )}
                        </div>

                        <div className="sm:col-span-5">
                          <AnimatedInputBox
                            id="reg-phone"
                            label="Phone"
                            optionalText="(Opt.)"
                            compact
                            icon={Phone}
                            accentGradient="from-emerald-400 to-teal-600"
                            type="tel"
                            value={regForm.phone}
                            onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                            placeholder="017XXXXXXXX"
                            error={regErrors.phone}
                            isValid={validFlags.phone}
                          />
                        </div>
                      </div>

                      {/* Row 4: Intake & Section */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <AnimatedInputBox
                            id="reg-intake"
                            label="Intake"
                            required
                            compact
                            icon={Layers}
                            accentGradient="from-teal-400 to-cyan-600"
                            list="bubt-intake-options"
                            value={regForm.intake}
                            onChange={(e) => setRegForm({ ...regForm, intake: e.target.value })}
                            placeholder="e.g., 57"
                            error={regErrors.intake}
                            isValid={validFlags.intake}
                          />
                          <datalist id="bubt-intake-options">
                            {PRESET_INTAKES.map((item) => (
                              <option key={item} value={item} />
                            ))}
                          </datalist>
                        </div>

                        <div>
                          <AnimatedInputBox
                            id="reg-section"
                            label="Section"
                            required
                            compact
                            icon={Layers}
                            accentGradient="from-cyan-500 to-blue-600"
                            list="bubt-section-options"
                            value={regForm.section}
                            onChange={(e) => setRegForm({ ...regForm, section: e.target.value })}
                            placeholder="e.g., 4 or A"
                            error={regErrors.section}
                            isValid={validFlags.section}
                          />
                          <datalist id="bubt-section-options">
                            {PRESET_SECTIONS.map((sec) => (
                              <option key={sec} value={sec} />
                            ))}
                          </datalist>
                        </div>
                      </div>

                      {/* Row 5: Password & Confirm Password */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <AnimatedInputBox
                          id="reg-password"
                          label="Password"
                          required
                          compact
                          icon={Lock}
                          accentGradient="from-indigo-500 to-purple-600"
                          type={showRegPassword ? "text" : "password"}
                          value={regForm.password}
                          onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                          placeholder="Min. 8 characters"
                          error={regErrors.password}
                          rightElement={
                            <motion.button
                              whileTap={{ scale: 0.85 }}
                              type="button"
                              onClick={() => setShowRegPassword((p) => !p)}
                              aria-label="Toggle password visibility"
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-500/15 hover:text-cyan-400"
                            >
                              {showRegPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                            </motion.button>
                          }
                        />

                        <AnimatedInputBox
                          id="reg-confirmpassword"
                          label="Confirm Password"
                          required
                          compact
                          icon={Lock}
                          accentGradient="from-purple-500 to-pink-600"
                          type={showRegConfirmPassword ? "text" : "password"}
                          value={regForm.confirmPassword}
                          onChange={(e) => setRegForm({ ...regForm, confirmPassword: e.target.value })}
                          placeholder="Re-enter password"
                          error={regErrors.confirmPassword}
                          isValid={validFlags.confirmPassword}
                          rightElement={
                            <motion.button
                              whileTap={{ scale: 0.85 }}
                              type="button"
                              onClick={() => setShowRegConfirmPassword((p) => !p)}
                              aria-label="Toggle confirm password visibility"
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-500/15 hover:text-cyan-400"
                            >
                              {showRegConfirmPassword ? (
                                <EyeOff className="h-3.5 w-3.5" />
                              ) : (
                                <Eye className="h-3.5 w-3.5" />
                              )}
                            </motion.button>
                          }
                        />
                      </div>

                      {/* Compact Password Strength Bar */}
                      <AnimatePresence>
                        {regForm.password && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-center justify-between gap-3 rounded-xl border border-cyan-500/20 bg-slate-900/40 px-3 py-1.5"
                          >
                            <div className="flex-1 grid grid-cols-4 gap-1">
                              {[1, 2, 3, 4].map((level) => (
                                <div
                                  key={level}
                                  className={`h-1.5 rounded-full transition-all duration-300 ${
                                    passwordStrength.score >= level ? passwordStrength.color : "bg-slate-700/40"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className={`text-[10px] font-extrabold shrink-0 ${passwordStrength.textColor}`}>
                              {passwordStrength.label}
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Terms & Conditions Checkbox */}
                      <div className="pt-0.5">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={regForm.agreeTerms}
                            onChange={(e) => setRegForm({ ...regForm, agreeTerms: e.target.checked })}
                            className="h-3.5 w-3.5 rounded border-slate-600 bg-slate-900 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[11px] text-slate-300">
                            I agree to the{" "}
                            <button
                              type="button"
                              onClick={() => setActiveModal("terms")}
                              className="font-bold text-cyan-400 hover:underline"
                            >
                              Terms &amp; Conditions
                            </button>{" "}
                            and{" "}
                            <button
                              type="button"
                              onClick={() => setActiveModal("privacy")}
                              className="font-bold text-purple-400 hover:underline"
                            >
                              Privacy Policy
                            </button>
                            .
                          </span>
                        </label>
                        {regErrors.agreeTerms && (
                          <p className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-rose-400">
                            <AlertCircle className="h-3 w-3" />
                            <span>{regErrors.agreeTerms}</span>
                          </p>
                        )}
                      </div>

                      <ShimmerActionButton
                        loading={regLoading}
                        loadingText="Registering Student Profile..."
                        icon={Check}
                      >
                        Complete Student Registration
                      </ShimmerActionButton>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Compact Dark Security Footer */}
              <div className="mt-3 rounded-xl border border-slate-800/90 bg-slate-950/65 px-3 py-2 text-[10px] leading-snug text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                  <p className="truncate sm:whitespace-normal">
                    <strong className="text-slate-200">Frontend Demo:</strong> Credentials hashed via{" "}
                    <code className="font-mono text-cyan-300">SHA-256</code> &amp; stored in{" "}
                    <code className="font-mono text-purple-300">localStorage</code>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* ==================================================================== */}
      {/* MODALS: FORGOT PASSWORD DEMO, TERMS & CONDITIONS, PRIVACY POLICY     */}
      {/* ==================================================================== */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-cyan-500/30 bg-[#0A1128] text-slate-100 p-5 sm:p-6 shadow-2xl"
            >
              {activeModal === "forgot" && (
                <div>
                  <div className="flex items-center justify-between border-b border-slate-700/30 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white">
                        <KeyRound className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold">Reset Student Password</h3>
                        <p className="text-xs text-slate-400">Local Identity Verification Demo</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-lg p-1.5 opacity-70 hover:opacity-100"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="mt-3.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-300">
                    <strong>Local Demo Notice:</strong> Verifies Student ID &amp; University Email against local browser
                    storage.
                  </div>

                  {forgotError && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-300">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{forgotError}</span>
                    </div>
                  )}

                  {forgotStep === 1 ? (
                    <form onSubmit={handleForgotVerify} className="mt-3.5 space-y-3">
                      <AnimatedInputBox
                        id="forgot-studentid"
                        label="Registered Student ID"
                        required
                        icon={Hash}
                        value={forgotData.studentId}
                        onChange={(e) => setForgotData({ ...forgotData, studentId: e.target.value })}
                        placeholder="e.g., 24357101057"
                      />
                      <AnimatedInputBox
                        id="forgot-uniemail"
                        label="Registered University Email"
                        required
                        icon={Mail}
                        type="email"
                        value={forgotData.universityEmail}
                        onChange={(e) => setForgotData({ ...forgotData, universityEmail: e.target.value })}
                        placeholder="id@cse.bubt.edu.bd"
                      />
                      <div className="flex justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          className="rounded-xl border border-slate-600/40 px-4 py-2 text-xs font-bold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-xs font-bold text-white shadow-md"
                        >
                          Verify Identity
                        </button>
                      </div>
                    </form>
                  ) : (
                    <form onSubmit={handleForgotReset} className="mt-3.5 space-y-3">
                      <p className="text-xs text-emerald-400 font-semibold">
                        Student ID {forgotData.studentId} verified. Choose a new password:
                      </p>
                      <AnimatedInputBox
                        id="forgot-newpass"
                        label="New Password"
                        required
                        icon={Lock}
                        type="password"
                        value={forgotData.newPassword}
                        onChange={(e) => setForgotData({ ...forgotData, newPassword: e.target.value })}
                        placeholder="Min. 8 characters"
                      />
                      <AnimatedInputBox
                        id="forgot-confirmpass"
                        label="Confirm New Password"
                        required
                        icon={Lock}
                        type="password"
                        value={forgotData.confirmNewPassword}
                        onChange={(e) => setForgotData({ ...forgotData, confirmNewPassword: e.target.value })}
                        placeholder="Re-enter new password"
                      />
                      <div className="flex justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setForgotStep(1)}
                          className="rounded-xl border border-slate-600/40 px-4 py-2 text-xs font-bold"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={forgotLoading}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-xs font-bold text-white shadow-md disabled:opacity-60"
                        >
                          {forgotLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                          <span>Update Password</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {activeModal === "terms" && (
                <div>
                  <div className="flex items-center justify-between border-b border-slate-700/30 pb-3">
                    <h3 className="text-base sm:text-lg font-extrabold">BUBT CampusVerse — Terms &amp; Conditions</h3>
                    <button onClick={() => setActiveModal(null)} className="p-1 opacity-70 hover:opacity-100">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-3.5 max-h-64 overflow-y-auto space-y-2.5 text-xs leading-relaxed pr-1 text-slate-400">
                    <p>
                      <strong className="text-slate-200">1. Student Eligibility:</strong> BUBT CampusVerse is built for
                      students of Bangladesh University of Business and Technology (BUBT).
                    </p>
                    <p>
                      <strong className="text-slate-200">2. Authentic Student Identity:</strong> Register using your
                      accurate Student ID, University Email, Department, Intake, and Section.
                    </p>
                    <p>
                      <strong className="text-slate-200">3. Community Guidelines:</strong> Maintain academic integrity and
                      respectful communication across all clubs and study groups.
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setRegForm({ ...regForm, agreeTerms: true });
                        setActiveModal(null);
                      }}
                      className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-xs font-bold text-white shadow-md"
                    >
                      Accept &amp; Close
                    </button>
                  </div>
                </div>
              )}

              {activeModal === "privacy" && (
                <div>
                  <div className="flex items-center justify-between border-b border-slate-700/30 pb-3">
                    <h3 className="text-base sm:text-lg font-extrabold">BUBT CampusVerse — Privacy Policy</h3>
                    <button onClick={() => setActiveModal(null)} className="p-1 opacity-70 hover:opacity-100">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-3.5 max-h-64 overflow-y-auto space-y-2.5 text-xs leading-relaxed pr-1 text-slate-400">
                    <p>
                      <strong className="text-slate-200">1. Browser-Local Storage:</strong> Registration records are
                      stored under <code className="font-mono text-cyan-300">bubt_students</code> in your browser&apos;s{" "}
                      <code className="font-mono text-purple-300">localStorage</code>.
                    </p>
                    <p>
                      <strong className="text-slate-200">2. Password Hashing:</strong> Plaintext passwords are never
                      saved; they are hashed with SHA-256 via the Web Crypto API.
                    </p>
                    <p>
                      <strong className="text-slate-200">3. Session Control:</strong> Active sessions are stored in{" "}
                      <code className="font-mono text-cyan-300">bubt_auth_session</code> or{" "}
                      <code className="font-mono text-purple-300">bubt_temp_session</code>.
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-xs font-bold text-white shadow-md"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}