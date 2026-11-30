"use client";
import React, { useState } from "react";
import { Mic, Play, Eye, EyeOff, RefreshCw } from "lucide-react";

const QUESTIONS = [
  {
    topic: "C++ OOP",
    q: "What problem does a Virtual Base Class solve in C++?",
    a: "It resolves the Diamond Problem in hybrid/multiple inheritance by ensuring only one shared copy of the base class subobject is inherited.",
  },
  {
    topic: "Next.js & React",
    q: "Why do Hydration Errors occur in Next.js App Router?",
    a: "They happen when the initial HTML rendered on the server does not match the first render tree on the client (e.g., using window, Math.random(), or browser extensions).",
  },
  {
    topic: "Data Structures",
    q: "What is the time complexity of searching in a balanced Binary Search Tree vs Hash Table?",
    a: "Balanced BST takes O(log n) worst-case, while a Hash Table takes O(1) average-case and O(n) worst-case on collisions.",
  },
];

export default function PracticeInterviewsView({ notify = () => {} }) {
  const [qIndex, setQIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const currentQ = QUESTIONS[qIndex];

  const nextQuestion = () => {
    setShowAnswer(false);
    setQIndex((prev) => (prev + 1) % QUESTIONS.length);
    notify("Loaded next mock interview question!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl p-6 sm:p-9 bg-gradient-to-br from-emerald-950/60 via-[#0e152b] to-teal-950/50 border border-emerald-500/30">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold uppercase tracking-wider mb-3">
          <Mic className="w-3.5 h-3.5" /> 04 · InterviewX Viva & Mock Arena
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Practice Technical Interviews
        </h2>
        <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
          Drill CSE viva questions, C++ OOP concepts, and full-stack system scenarios before your real interview.
        </p>
      </div>

      {/* Live Flashcard / Mock Drill */}
      <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold">
            Topic: {currentQ.topic}
          </span>
          <span className="text-xs text-slate-400 font-bold">
            Question {qIndex + 1} of {QUESTIONS.length}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
          “{currentQ.q}”
        </h3>

        {showAnswer && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-100 text-xs sm:text-sm leading-relaxed">
            <span className="font-extrabold text-emerald-300 block mb-1">Ideal Answer:</span>
            {currentQ.a}
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => setShowAnswer(!showAnswer)}
            className="px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-extrabold text-emerald-200 transition inline-flex items-center gap-2"
          >
            {showAnswer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showAnswer ? "Hide Sample Answer" : "Reveal Sample Answer"}
          </button>

          <button
            type="button"
            onClick={nextQuestion}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-extrabold text-white transition inline-flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Next Question
          </button>

          <button
            type="button"
            onClick={() => notify("Booked 1-on-1 Peer Mock Slot for 9:00 PM!")}
            className="px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-extrabold transition inline-flex items-center gap-2 ml-auto"
          >
            <Play className="w-4 h-4" /> Book Live Peer Mock
          </button>
        </div>
      </div>
    </div>
  );
}