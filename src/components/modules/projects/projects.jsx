"use client";
import React, { useState } from "react";
import { FolderGit2, Code2, Users, Check, PlusCircle } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "CampusVerse All-in-One Student OS",
    category: "Web App",
    stack: "Next.js · Tailwind · Lucide",
    members: "3 / 4 Members",
    desc: "Unified campus platform for Smart Campus Life, CareerDNA, and Study Resources.",
  },
  {
    id: 2,
    title: "StayMate Hostel & Mess Finder",
    category: "Full-Stack",
    stack: "React · Node.js · MongoDB",
    members: "2 / 4 Members",
    desc: "Verified student seat availability, mess meal calculator, and shuttle tracker.",
  },
  {
    id: 3,
    title: "C++ OOP & Vector Math Visualizer",
    category: "Academic Tool",
    stack: "C++ · WebAssembly · HTML5 Canvas",
    members: "1 / 3 Members",
    desc: "Interactive 3D vector differentiation and inheritance tree visualizer for CSE 111.",
  },
];

export default function ProjectsHubView({ notify = () => {} }) {
  const [joinedIds, setJoinedIds] = useState([]);

  const handleJoin = (proj) => {
    if (joinedIds.includes(proj.id)) return;
    setJoinedIds([...joinedIds, proj.id]);
    notify(`Collaboration request sent for "${proj.title}"!`);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-3xl p-6 sm:p-9 bg-gradient-to-br from-indigo-950/60 via-[#0e152b] to-violet-950/50 border border-indigo-500/30">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-extrabold uppercase tracking-wider mb-3">
          <FolderGit2 className="w-3.5 h-3.5" /> 05 · ProjectHub & Team Finder
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Campus Projects & Hackathon Teams
        </h2>
        <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
          Discover ongoing student software builds, team up for hackathons, and ship real-world repos together.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PROJECTS.map((proj) => {
          const isJoined = joinedIds.includes(proj.id);
          return (
            <div
              key={proj.id}
              className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-300 bg-indigo-500/15 px-2.5 py-1 rounded-lg">
                    <Code2 className="w-3.5 h-3.5" /> {proj.stack}
                  </span>
                  <span className="text-[11px] text-slate-400 font-bold">{proj.category}</span>
                </div>
                <h3 className="text-lg font-extrabold text-white">{proj.title}</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{proj.desc}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
                <div className="text-xs text-emerald-300 font-bold flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" /> {proj.members}
                </div>
                <button
                  type="button"
                  onClick={() => handleJoin(proj)}
                  disabled={isJoined}
                  className={`w-full py-2.5 rounded-xl border text-xs font-bold transition inline-flex items-center justify-center gap-1.5 ${
                    isJoined
                      ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200 cursor-default"
                      : "bg-indigo-500/20 hover:bg-indigo-500/30 border-indigo-400/40 text-indigo-200"
                  }`}
                >
                  {isJoined ? (
                    <>
                      <Check className="w-4 h-4" /> Join Request Sent
                    </>
                  ) : (
                    <>
                      <PlusCircle className="w-4 h-4" /> Request to Join Team
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}