"use client";
import React from "react";
import { Award, BarChart3, Flame, TrendingUp } from "lucide-react";

const SEMESTER_SGPA = [
  { sem: "1st", gpa: 3.65 },
  { sem: "2nd", gpa: 3.74 },
  { sem: "3rd", gpa: 3.81 },
  { sem: "4th", gpa: 3.89 },
];

const SUBJECT_METRICS = [
  { subject: "OOP (C++)", attendance: 95, quizAvg: 88, gradePrediction: "A+" },
  { subject: "Data Structures", attendance: 88, quizAvg: 82, gradePrediction: "A" },
  { subject: "Vector Calculus", attendance: 92, quizAvg: 85, gradePrediction: "A" },
  { subject: "Digital Logic", attendance: 80, quizAvg: 76, gradePrediction: "A-" },
];

export default function PerformanceAnalyticsView({ notify }) {
  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-3xl bg-[#0d1428] border border-emerald-500/20 p-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">Cumulative GPA (CGPA)</div>
            <div className="text-3xl font-extrabold text-emerald-400 mt-1">3.78</div>
            <div className="text-xs text-emerald-300 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +0.08 from last semester
            </div>
          </div>
          <Award className="w-10 h-10 text-emerald-400/40" />
        </div>

        <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">Overall Attendance</div>
            <div className="text-3xl font-extrabold text-cyan-400 mt-1">89%</div>
            <div className="text-xs text-slate-400 mt-1">Above 75% exam threshold</div>
          </div>
          <BarChart3 className="w-10 h-10 text-cyan-400/40" />
        </div>

        <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">Study & Coding Streak</div>
            <div className="text-3xl font-extrabold text-amber-400 mt-1">19 Days</div>
            <div className="text-xs text-slate-400 mt-1">Top 8% in CSE Department</div>
          </div>
          <Flame className="w-10 h-10 text-amber-400/40" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SGPA Bar Chart */}
        <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold">Semester SGPA Progression</h2>
            <button
              type="button"
              onClick={() => notify("Exported Academic Transcript PDF")}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 transition"
            >
              Export Report
            </button>
          </div>

          <div className="h-52 flex items-end justify-around gap-4 pt-6 px-4 rounded-2xl bg-white/[0.02] border border-white/5">
            {SEMESTER_SGPA.map((item) => {
              const heightPercent = (item.gpa / 4.0) * 100;
              return (
                <div key={item.sem} className="flex flex-col items-center gap-2 flex-1">
                  <span className="text-xs font-extrabold text-emerald-300">
                    {item.gpa.toFixed(2)}
                  </span>
                  <div className="w-full max-w-[48px] h-36 bg-slate-800/80 rounded-t-xl flex items-end overflow-hidden">
                    <div
                      className="w-full bg-gradient-to-t from-emerald-600 to-cyan-400 rounded-t-xl transition-all duration-500"
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 font-semibold">{item.sem} Sem</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Course-wise Breakdown */}
        <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-6 space-y-4">
          <h2 className="text-base font-extrabold">Subject-wise Performance & Prediction</h2>
          <div className="space-y-3">
            {SUBJECT_METRICS.map((sub) => (
              <div
                key={sub.subject}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 flex items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1">
                  <div className="font-bold text-sm text-white">{sub.subject}</div>
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span>Attendance: <strong className="text-cyan-300">{sub.attendance}%</strong></span>
                    <span>Quiz Avg: <strong className="text-emerald-300">{sub.quizAvg}%</strong></span>
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-sm font-extrabold text-emerald-300">
                  {sub.gradePrediction}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}