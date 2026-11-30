"use client";
import React, { useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckSquare,
  Clock,
  FileText,
  Plus,
  Square,
} from "lucide-react";

const COURSES = [
  { code: "CSE-201", title: "Object Oriented Programming", credit: 3.0, progress: 78, instructor: "Dr. Rahman" },
  { code: "CSE-203", title: "Data Structures & Algorithms", credit: 3.0, progress: 65, instructor: "Prof. Nadia" },
  { code: "MAT-205", title: "Vector Calculus & Linear Algebra", credit: 3.0, progress: 82, instructor: "Ms. Farhana" },
  { code: "CSE-202", title: "OOP Lab & Project", credit: 1.5, progress: 90, instructor: "Mr. Tanvir" },
];

const INITIAL_TASKS = [
  { id: 1, title: "Submit C++ Operator Overloading Lab Report", course: "CSE-202", due: "Tomorrow, 11:59 PM", done: false },
  { id: 2, title: "Solve Vector Differentiation Practice Sheet", course: "MAT-205", due: "Thu, 5:00 PM", done: true },
  { id: 3, title: "Binary Search Tree Implementation Quiz Prep", course: "CSE-203", due: "Sat, 10:00 AM", done: false },
];

export default function AcademicManagementView({ notify }) {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [newTask, setNewTask] = useState("");

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
    notify("Task status updated");
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([
      { id: Date.now(), title: newTask, course: "GENERAL", due: "Upcoming", done: false },
      ...tasks,
    ]);
    setNewTask("");
    notify("New academic task added");
  };

  return (
    <div className="space-y-6">
      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-5">
          <div className="text-xs text-slate-400 font-semibold">Current Semester</div>
          <div className="text-2xl font-extrabold text-cyan-400 mt-1">Fall 2026</div>
          <div className="text-[11px] text-slate-400 mt-2">Week 9 of 14</div>
        </div>
        <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-5">
          <div className="text-xs text-slate-400 font-semibold">Enrolled Credits</div>
          <div className="text-2xl font-extrabold text-white mt-1">16.5 Credits</div>
          <div className="text-[11px] text-emerald-400 mt-2">6 Active Courses</div>
        </div>
        <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-5">
          <div className="text-xs text-slate-400 font-semibold">Pending Deadlines</div>
          <div className="text-2xl font-extrabold text-amber-400 mt-1">
            {tasks.filter((t) => !t.done).length} Tasks
          </div>
          <div className="text-[11px] text-slate-400 mt-2">Next due in 18 hrs</div>
        </div>
        <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-5">
          <div className="text-xs text-slate-400 font-semibold">Next Class</div>
          <div className="text-lg font-extrabold text-fuchsia-400 mt-1">CSE-201 (OOP)</div>
          <div className="text-[11px] text-slate-400 mt-2 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> 11:30 AM • Room 402
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrolled Courses */}
        <div className="lg:col-span-2 rounded-3xl bg-[#0d1428] border border-white/10 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" /> Enrolled Courses & Syllabus
            </h2>
            <span className="text-xs text-slate-400">4 Core Subjects</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COURSES.map((course) => (
              <div
                key={course.code}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-3 hover:border-cyan-400/40 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">
                    {course.code}
                  </span>
                  <span className="text-xs text-slate-400">{course.credit} Cr</span>
                </div>
                <div>
                  <div className="font-bold text-sm text-white">{course.title}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{course.instructor}</div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Syllabus Covered</span>
                    <span className="text-cyan-300 font-bold">{course.progress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-cyan-500 rounded-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assignment & Task Tracker */}
        <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-6 space-y-4">
          <h2 className="text-base font-extrabold flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" /> Assignment Tracker
          </h2>

          <form onSubmit={addTask} className="flex gap-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add assignment or exam task..."
              className="flex-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          <div className="space-y-2.5">
            {tasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleTask(task.id)}
                className="w-full text-left rounded-2xl bg-white/[0.03] border border-white/10 p-3 flex items-start gap-3 hover:bg-white/[0.06] transition"
              >
                {task.done ? (
                  <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-xs font-bold ${
                      task.done ? "line-through text-slate-500" : "text-slate-200"
                    }`}
                  >
                    {task.title}
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                    <span className="text-cyan-400 font-semibold">{task.course}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {task.due}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}