"use client";
import React, { useState } from "react";
import {
  ArrowLeft,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  Handshake,
  Sparkles,
  Users,
} from "lucide-react";
import AcademicManagementView from "@/components/modules/academic/academic";
import PerformanceAnalyticsView from "@/components/modules/analytics/PerformanceAnalyticsView";
import StudentCommunityView from "@/components/modules/community/StudentCommunityView";
import MentorshipNetworkingView from "@/components/modules/mentorship/MentorshipNetworkingView";



const MODULES = [
  {
    id: "academic-management",
    label: "Academic Management",
    subtitle: "Courses, Routine & Tasks",
    icon: BookOpenCheck,
    activeNavClass: "bg-cyan-500 text-slate-950 border-cyan-300",
  },
  {
    id: "performance-analytics",
    label: "Performance Analytics",
    subtitle: "CGPA, Attendance & Insights",
    icon: BarChart3,
    activeNavClass: "bg-emerald-500 text-slate-950 border-emerald-300",
  },
  {
    id: "student-community",
    label: "Student Community",
    subtitle: "Forums, Clubs & Q&A",
    icon: Users,
    activeNavClass: "bg-amber-500 text-slate-950 border-amber-300",
  },
  {
    id: "mentorship-networking",
    label: "Networking & Mentorship",
    subtitle: "Alumni & Senior Guidance",
    icon: Handshake,
    activeNavClass: "bg-fuchsia-500 text-white border-fuchsia-300",
  },
];

export default function CareerHubPage() {
  const [activeModule, setActiveModule] = useState("academic-management");
  const [toast, setToast] = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  return (
    <main className="min-h-screen bg-[#070b16] text-white p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl bg-slate-900/95 border border-cyan-400/40 text-xs font-bold text-cyan-200 shadow-2xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>{toast}</span>
          </div>
        )}

        {/* Top Navbar with 4 Modules */}
        <header className="sticky top-3 z-40 rounded-3xl bg-[#0d1428]/90 backdrop-blur-xl border border-white/10 px-4 sm:px-6 py-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                  Academic & Campus Hub
                </div>
                <div className="text-[11px] text-slate-400">
                  Select any module from navbar to view details
                </div>
              </div>
            </div>

            {activeModule !== "academic-management" && (
              <button
                type="button"
                onClick={() => setActiveModule("academic-management")}
                className="xl:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-200"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Academic
              </button>
            )}
          </div>

          <nav aria-label="Academic Modules" className="flex flex-wrap items-center gap-2">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setActiveModule(mod.id);
                    notify(`Opened ${mod.label} details`);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-extrabold border transition ${
                    isActive
                      ? mod.activeNavClass
                      : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* Active Module Details View */}
        <section>
          {activeModule === "academic-management" && (
            <AcademicManagementView notify={notify} />
          )}
          {activeModule === "performance-analytics" && (
            <PerformanceAnalyticsView notify={notify} />
          )}
          {activeModule === "student-community" && (
            <StudentCommunityView notify={notify} />
          )}
          {activeModule === "mentorship-networking" && (
            <MentorshipNetworkingView notify={notify} />
          )}
        </section>
      </div>
    </main>
  );
}