"use client";

import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  CheckCircle2,
  FileText,
  FolderKanban,
  Sparkles,
} from "lucide-react";

import BUBTAcademicResourceHub from "@/components/modules/reourses/resourse";
import Exam from "@/components/modules/eaxm/eaxm";

const MODULES = [
  {
    id: "resource",
    label: "Resources",
    fullLabel: "Academic Resource Hub",
    subtitle: "Notes, Slides & Study Materials",
    icon: FolderKanban,
    gradient: "from-cyan-400 via-sky-500 to-indigo-600",
    glow: "shadow-cyan-500/35",
  },
  {
    id: "exam",
    label: "Exam Portal",
    fullLabel: "Exam & Assessment",
    subtitle: "Schedules, Seat Plan & Results",
    icon: FileText,
    gradient: "from-fuchsia-500 via-pink-500 to-rose-500",
    glow: "shadow-fuchsia-500/35",
  },
];

export default function CareerHubPage() {
  const [activeModule, setActiveModule] = useState("resource");
  const [toast, setToast] = useState(null);

  // 3D Tilt Motion Values for Navbar
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const navRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const navRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleNavMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleNavMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const currentModule =
    MODULES.find((m) => m.id === activeModule) || MODULES[0];

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#050814] text-white selection:bg-cyan-400 selection:text-slate-950">
      {/* Colorful Animated Ambient Glows + Modern 3D Floating Shapes */}
      <div
        style={{ perspective: 1200 }}
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.18, 0.28, 0.18],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-24 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-cyan-500/30 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
            x: [0, -30, 0],
            y: [0, 25, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 -right-24 h-80 w-80 sm:h-[30rem] sm:w-[30rem] rounded-full bg-fuchsia-600/25 blur-[130px]"
        />

        {/* 3D Rotating Orbital Ring (Top Right) */}
        <motion.div
          animate={{
            rotateX: [60, 72, 60],
            rotateY: [0, 180, 360],
            rotateZ: [0, 360],
            y: [-10, 14, -10],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
          className="hidden sm:block absolute top-24 right-[8%] w-36 h-36 rounded-full border border-cyan-400/20 shadow-[0_0_40px_rgba(34,211,238,0.12)]"
        />

        {/* 3D Floating Cube Frame (Bottom Left) */}
        <motion.div
          animate={{
            rotateX: [15, 35, 15],
            rotateY: [0, 180, 360],
            y: [0, -18, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
          className="hidden md:block absolute bottom-20 left-[6%] w-24 h-24 rounded-3xl border border-fuchsia-400/20 bg-gradient-to-br from-fuchsia-500/5 to-cyan-500/5 backdrop-blur-[2px]"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-7 space-y-6 sm:space-y-8">
        {/* Animated 3D Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.9, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 18, scale: 0.94, rotateX: 15 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              style={{ perspective: 800 }}
              className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 max-w-[90vw] px-4 py-3 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-cyan-400/40 text-xs sm:text-sm font-semibold text-cyan-100 shadow-2xl shadow-cyan-500/20 flex items-center gap-2.5"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400">
                <CheckCircle2 className="w-4 h-4" />
              </span>
              <span className="truncate">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top 3D Interactive Glassmorphic Navbar */}
        <div style={{ perspective: 1200 }} className="sticky top-2 sm:top-4 z-40">
          <motion.header
            onMouseMove={handleNavMouseMove}
            onMouseLeave={handleNavMouseLeave}
            initial={{ opacity: 0, y: -20, rotateX: -12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              rotateX: navRotateX,
              rotateY: navRotateY,
              transformStyle: "preserve-3d",
            }}
            className="rounded-3xl bg-[#0b1224]/85 backdrop-blur-2xl border border-white/10 p-3.5 sm:px-6 sm:py-4 shadow-[0_18px_50px_rgba(0,0,0,0.55)]"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Brand / 3D Badge Area */}
              <div
                style={{ transform: "translateZ(24px)" }}
                className="flex items-center gap-3 sm:gap-3.5"
              >
                <motion.div
                  whileHover={{ rotateY: 180, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${currentModule.gradient} p-[1.5px] shadow-lg ${currentModule.glow}`}
                >
                  <div className="w-full h-full rounded-[14.5px] bg-[#080e1e]/95 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                </motion.div>

                <div>
                  <h1 className="text-base sm:text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                    Academic & Campus Hub
                  </h1>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-medium">
                    {currentModule.subtitle}
                  </p>
                </div>
              </div>

              {/* 3D Tactile Pill Navigation for 2 Modules */}
              <nav
                aria-label="Academic Modules"
                style={{ transform: "translateZ(18px)" }}
                className="grid grid-cols-2 sm:flex items-center gap-2"
              >
                {MODULES.map((mod) => {
                  const Icon = mod.icon;
                  const isActive = activeModule === mod.id;

                  return (
                    <motion.button
                      key={mod.id}
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ y: 1, scale: 0.97 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 22,
                      }}
                      onClick={() => {
                        setActiveModule(mod.id);
                        notify(`Switched to ${mod.fullLabel}`);
                      }}
                      className={`relative inline-flex items-center justify-center gap-2 px-3.5 py-2.5 sm:px-5 rounded-2xl text-xs sm:text-sm font-bold transition-colors duration-200 focus:outline-none ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${mod.gradient} shadow-lg ${mod.glow}`}
                        />
                      )}

                      <span className="relative z-10 flex items-center gap-2">
                        <Icon
                          className={`w-4 h-4 ${
                            isActive ? "text-white" : "text-slate-400"
                          }`}
                        />
                        <span className="hidden sm:inline">{mod.fullLabel}</span>
                        <span className="sm:hidden">{mod.label}</span>
                      </span>
                    </motion.button>
                  );
                })}
              </nav>
            </div>
          </motion.header>
        </div>

        {/* Active Module View with 3D Depth Transition */}
        <section style={{ perspective: 1400 }} className="min-h-[60vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 22, rotateX: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, rotateX: 8, scale: 0.97 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {activeModule === "resource" && (
                <BUBTAcademicResourceHub notify={notify} />
              )}
              {activeModule === "exam" && <Exam notify={notify} />}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </main>
  );
}