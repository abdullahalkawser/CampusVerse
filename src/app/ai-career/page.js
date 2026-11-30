"use client";
import React, { useState } from "react";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Compass,
  FolderGit2,
  Mic,
  Repeat,
  Sparkles,
} from "lucide-react";
import CareerPathView from "@/components/modules/career/career";
import ExchangeSkillsView from "@/components/modules/Skill Exchange/Skill Exchange";
import PortfolioView from "@/components/modules/PortfolioX/PortfolioX";
import PracticeInterviewsView from "@/components/modules/interviews/interviews";
import ProjectsHubView from "@/components/modules/projects/projects";



const MODULES = [
  {
    id: "career-path",
    label: "Career Path",
    subtitle: "AI Roadmap & Roles",
    icon: Compass,
    activeNavClass: "bg-cyan-500 text-slate-950 border-cyan-300",
  },
  {
    id: "exchange-skills",
    label: "Exchange Skills",
    subtitle: "Peer Skill Barter",
    icon: Repeat,
    activeNavClass: "bg-amber-500 text-slate-950 border-amber-300",
  },
  {
    id: "portfolio",
    label: "Portfolio",
    subtitle: "Live CV & Stats",
    icon: Briefcase,
    activeNavClass: "bg-fuchsia-500 text-white border-fuchsia-300",
  },
  {
    id: "practice-interviews",
    label: "Practice Interviews",
    subtitle: "AI & Peer Mocks",
    icon: Mic,
    activeNavClass: "bg-emerald-500 text-slate-950 border-emerald-300",
  },
  {
    id: "projects",
    label: "Projects",
    subtitle: "Build & Team Up",
    icon: FolderGit2,
    activeNavClass: "bg-indigo-500 text-white border-indigo-300",
  },
];

export default function CareerHubPage() {
  const [activeModule, setActiveModule] = useState("career-path");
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

        {/* Top Navbar with 5 Modules */}
        <header className="sticky top-3 z-40 rounded-3xl bg-[#0d1428]/90 backdrop-blur-xl border border-white/10 px-4 sm:px-6 py-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                  Career & Skill Hub
                </div>
                <div className="text-[11px] text-slate-400">
                  Select any module from navbar to view details
                </div>
              </div>
            </div>

            {activeModule !== "career-path" && (
              <button
                type="button"
                onClick={() => setActiveModule("career-path")}
                className="xl:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-200"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Career Path
              </button>
            )}
          </div>

          <nav aria-label="Career Modules" className="flex flex-wrap items-center gap-2">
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
          {activeModule === "career-path" && <CareerPathView notify={notify} />}
          {activeModule === "exchange-skills" && <ExchangeSkillsView notify={notify} />}
          {activeModule === "portfolio" && <PortfolioView notify={notify} />}
          {activeModule === "practice-interviews" && <PracticeInterviewsView notify={notify} />}
          {activeModule === "projects" && <ProjectsHubView notify={notify} />}
        </section>
      </div>
    </main>
  );
}