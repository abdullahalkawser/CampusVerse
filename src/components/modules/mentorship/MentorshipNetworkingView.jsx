"use client";
import React, { useState } from "react";
import { Briefcase, CalendarCheck, GraduationCap, Search, UserPlus } from "lucide-react";

const MENTORS = [
  {
    id: 1,
    name: "Farhan Sadik",
    role: "Software Engineer @ Pathao",
    batch: "CSE Alumni '21",
    expertise: ["Next.js", "System Design", "Backend"],
    available: true,
  },
  {
    id: 2,
    name: "Sadia Afrin",
    role: "ML Researcher & Graduate TA",
    batch: "CSE Alumni '22",
    expertise: ["Python", "AI/ML", "Thesis Guide"],
    available: true,
  },
  {
    id: 3,
    name: "Mehedi Hasan",
    role: "Competitive Programmer (ICPC Regionalist)",
    batch: "CSE Senior '23",
    expertise: ["C++", "DSA", "Problem Solving"],
    available: false,
  },
];

export default function MentorshipNetworkingView({ notify }) {
  const [query, setQuery] = useState("");
  const [requestedIds, setRequestedIds] = useState([]);

  const filteredMentors = MENTORS.filter(
    (m) =>
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.expertise.some((skill) => skill.toLowerCase().includes(query.toLowerCase()))
  );

  const requestSession = (mentor) => {
    if (requestedIds.includes(mentor.id)) return;
    setRequestedIds([...requestedIds, mentor.id]);
    notify(`Mentorship request sent to ${mentor.name}`);
  };

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-white">
            Alumni & Senior Mentorship Network
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Connect with seniors and industry alumni for thesis, career, and coding guidance
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or skill (C++, Next.js)..."
            className="w-full rounded-2xl bg-white/5 border border-white/10 pl-9 pr-4 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-fuchsia-400"
          />
        </div>
      </div>

      {/* Mentor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filteredMentors.map((mentor) => {
          const isRequested = requestedIds.includes(mentor.id);
          return (
            <div
              key={mentor.id}
              className="rounded-3xl bg-[#0d1428] border border-white/10 p-6 flex flex-col justify-between space-y-5 hover:border-fuchsia-400/40 transition"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-fuchsia-500/20 border border-fuchsia-400/30 flex items-center justify-center text-base font-extrabold text-fuchsia-300">
                    {mentor.name[0]}
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      mentor.available
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {mentor.available ? "Available" : "Busy"}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-white">{mentor.name}</h3>
                  <div className="text-xs text-slate-300 flex items-center gap-1.5 mt-1">
                    <Briefcase className="w-3.5 h-3.5 text-fuchsia-400" /> {mentor.role}
                  </div>
                  <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                    <GraduationCap className="w-3.5 h-3.5 text-cyan-400" /> {mentor.batch}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {mentor.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-semibold text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={isRequested}
                onClick={() => requestSession(mentor)}
                className={`w-full py-2.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 transition ${
                  isRequested
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 cursor-default"
                    : "bg-fuchsia-500 text-white hover:bg-fuchsia-400"
                }`}
              >
                {isRequested ? (
                  <>
                    <CalendarCheck className="w-4 h-4" /> Session Requested
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" /> Book 1:1 Mentorship
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}