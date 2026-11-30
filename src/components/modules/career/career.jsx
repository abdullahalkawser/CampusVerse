"use client";
import React, { useState } from "react";
import { Compass, CheckCircle2, Circle, Sparkles, TrendingUp, BookOpen } from "lucide-react";

const TRACKS = {
  "Full-Stack Developer": {
    match: "92%",
    salary: "৳45k – ৳90k / mo (Entry)",
    skills: ["Next.js & React", "Node.js & Express", "PostgreSQL / MongoDB", "REST & GraphQL", "Docker & CI/CD"],
    milestones: [
      { id: 1, title: "Master React Hooks, State & SSR (Next.js)", done: true },
      { id: 2, title: "Build REST API with Auth & Database", done: true },
      { id: 3, title: "Deploy Full-Stack App on Vercel & Render", done: true },
      { id: 4, title: "Learn System Design & Caching (Redis)", done: false },
      { id: 5, title: "Complete 2 Production-Grade Team Projects", done: false },
    ],
  },
  "AI & ML Engineer": {
    match: "84%",
    salary: "৳55k – ৳110k / mo (Entry)",
    skills: ["Python & NumPy", "PyTorch / TensorFlow", "LLM & RAG Pipelines", "Vector Databases", "FastAPI"],
    milestones: [
      { id: 1, title: "Linear Algebra, Calculus & Probability Basics", done: true },
      { id: 2, title: "Supervised & Unsupervised ML with Scikit-Learn", done: true },
      { id: 3, title: "Build an AI Chatbot using Gemini / OpenAI API", done: false },
      { id: 4, title: "Fine-tune Open Source Models & Deploy", done: false },
    ],
  },
  "Competitive Programmer & SWE": {
    match: "89%",
    salary: "৳60k – ৳120k / mo (Entry)",
    skills: ["C++ STL & OOP", "Graph & DP Algorithms", "OS & DBMS", "System Design", "Clean Code"],
    milestones: [
      { id: 1, title: "Master C++ OOP, Pointers & Templates", done: true },
      { id: 2, title: "Solve 300+ Problems on Codeforces / LeetCode", done: true },
      { id: 3, title: "Master Dynamic Programming & Segment Trees", done: false },
      { id: 4, title: "Participate in ICPC / NCPC Regional Contests", done: false },
    ],
  },
};

export default function CareerPathView({ notify = () => {} }) {
  const [selectedTrack, setSelectedTrack] = useState("Full-Stack Developer");
  const [completedIds, setCompletedIds] = useState([1, 2, 3]);

  const current = TRACKS[selectedTrack];

  const toggleMilestone = (id) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    notify("Milestone progress updated!");
  };

  const progress = Math.round(
    (current.milestones.filter((m) => completedIds.includes(m.id)).length /
      current.milestones.length) *
      100
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl p-6 sm:p-9 bg-gradient-to-br from-cyan-950/60 via-[#0e152b] to-blue-950/50 border border-cyan-500/30">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-extrabold uppercase tracking-wider mb-3">
          <Compass className="w-3.5 h-3.5" /> 01 · CareerDNA Roadmap
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
          AI-Guided Career Path
        </h2>
        <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
          Choose your target tech track, track skill milestones, and bridge industry gaps before graduation.
        </p>

        {/* Track Switcher */}
        <div className="flex flex-wrap gap-2 mt-6">
          {Object.keys(TRACKS).map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => {
                setSelectedTrack(track);
                notify(`Switched roadmap to ${track}`);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition ${
                selectedTrack === track
                  ? "bg-cyan-500 text-slate-950 border-cyan-300"
                  : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
              }`}
            >
              {track}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Profile Match Score
          </div>
          <div className="text-3xl font-extrabold text-cyan-300 mt-1">{current.match}</div>
          <p className="text-xs text-slate-400 mt-2">Based on your CSE coursework & GitHub stack.</p>
        </div>

        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> Roadmap Completion
          </div>
          <div className="text-3xl font-extrabold text-emerald-300 mt-1">{progress}%</div>
          <div className="w-full h-2 rounded-full bg-white/10 mt-3 overflow-hidden">
            <div
              className="h-full bg-emerald-400 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Expected Starting Range
          </div>
          <div className="text-xl font-extrabold text-amber-300 mt-1">{current.salary}</div>
          <button
            type="button"
            onClick={() => notify(`Weekly study plan generated for ${selectedTrack}!`)}
            className="mt-4 w-full py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-xs font-bold text-cyan-200 transition"
          >
            Generate Weekly Action Plan
          </button>
        </div>
      </div>

      {/* Interactive Checklist & Required Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-3xl bg-[#101629]/85 border border-white/10 p-6 space-y-3">
          <h3 className="text-base font-extrabold text-white mb-2">Interactive Milestone Checklist</h3>
          {current.milestones.map((item) => {
            const isDone = completedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleMilestone(item.id)}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                  isDone
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                }`}
              >
                <span className="text-xs sm:text-sm font-bold flex items-center gap-3">
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  {item.title}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-black/30">
                  {isDone ? "Done" : "Pending"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <h3 className="text-base font-extrabold text-white mb-3">Core Skills Needed</h3>
          <div className="flex flex-wrap gap-2">
            {current.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-200 text-xs font-bold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}