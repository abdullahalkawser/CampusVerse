"use client";
import React from "react";
import { Briefcase, ExternalLink, Download, Code2, Award, GitBranch } from "lucide-react";

export default function PortfolioView({ notify = () => {} }) {
  const skills = [
    { name: "C++ & OOP", level: "90%" },
    { name: "Next.js & React", level: "88%" },
    { name: "Tailwind CSS", level: "92%" },
    { name: "Data Structures & Algorithms", level: "82%" },
  ];

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("https://campusverse.vercel.app/u/abdullahalkawser");
    }
    notify("Public Portfolio URL copied to clipboard!");
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-3xl p-6 sm:p-9 bg-gradient-to-br from-fuchsia-950/60 via-[#0e152b] to-purple-950/50 border border-fuchsia-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/30 text-fuchsia-300 text-xs font-extrabold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" /> 03 · PortfolioX Live CV
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            Abdullah Al Kawser
          </h2>
          <p className="text-slate-300 max-w-xl text-sm sm:text-base">
            B.Sc. in Computer Science & Engineering · Full-Stack Web Developer & C++ Problem Solver.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopyLink}
            className="px-4 py-2.5 rounded-xl bg-fuchsia-500 hover:bg-fuchsia-400 text-white text-xs font-extrabold transition inline-flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" /> Share Portfolio Link
          </button>
          <button
            type="button"
            onClick={() => notify("Generating formatted PDF Resume...")}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-extrabold transition inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Export CV PDF
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <GitBranch className="w-3.5 h-3.5 text-fuchsia-400" /> GitHub Repositories
          </div>
          <div className="text-2xl font-extrabold text-fuchsia-300 mt-1">18 Public Repos</div>
          <p className="text-xs text-slate-400 mt-2">Featured: CampusVerse, OOP Lab Archive.</p>
        </div>
        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5 text-cyan-400" /> Coding Activity
          </div>
          <div className="text-2xl font-extrabold text-cyan-300 mt-1">350+ Problems</div>
          <p className="text-xs text-slate-400 mt-2">C++, STL, Vector Math & Algorithmic Logic.</p>
        </div>
        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-400" /> Campus Leadership
          </div>
          <div className="text-2xl font-extrabold text-amber-300 mt-1">Former CR & Builder</div>
          <p className="text-xs text-slate-400 mt-2">Led CSE batch coordination & academic seminars.</p>
        </div>
      </div>

      {/* Verified Skill Bars */}
      <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6 space-y-4">
        <h3 className="text-base font-extrabold text-white">Verified Technical Proficiency</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((s, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-white">{s.name}</span>
                <span className="text-fuchsia-300">{s.level}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-400" style={{ width: s.level }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}