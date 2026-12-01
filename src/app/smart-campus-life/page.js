"use client";
import React, { useState } from "react";
import {
  ArrowLeft,
  Boxes,
  GraduationCap,
  Home,
  ScanSearch,
  Sparkles,
  Wallet,
} from "lucide-react";

import PocketCampusView from "@/components/modules/pocket-campus/PocketCampusView";
import FindItAIView from "@/components/modules/find-it/FindItAIView";
import Hostel from "@/components/modules/hostel/hostelFiinder";
// import BUBTCampusVerse3D from "@/components/modules/campus-iq/ampusIQView";


// 4th module placeholder view (jodi alada file thake, tahole direct import kore nite parbe)
function CampusHostelView({ notify = () => {} }) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl p-6 sm:p-9 bg-gradient-to-br from-emerald-950/60 via-[#0e152b] to-teal-950/50 border border-emerald-500/30">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold uppercase tracking-wider mb-3">
          <Home className="w-3.5 h-3.5" /> 04 · Campus Housing & Transit
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Hostel Seat & Shuttle Details
        </h2>
        <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
          Check hall seat availability, dining schedules, and campus shuttle timings in one place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <div className="text-xs text-slate-400">Available Hall Seats</div>
          <div className="text-2xl font-extrabold text-emerald-300 mt-1">12 Seats Open</div>
          <p className="text-xs text-slate-400 mt-2">Hall-01 & Hall-02 verified student quota.</p>
        </div>
        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <div className="text-xs text-slate-400">Next Campus Shuttle</div>
          <div className="text-2xl font-extrabold text-cyan-300 mt-1">08:15 AM</div>
          <p className="text-xs text-slate-400 mt-2">Route A: Main Gate to AB-01 & Library.</p>
        </div>
        <div className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6">
          <div className="text-xs text-slate-400">Medical & Support</div>
          <div className="text-2xl font-extrabold text-amber-300 mt-1">24/7 Active</div>
          <button
            type="button"
            onClick={() => notify("Hostel & shuttle alert enabled!", "emerald")}
            className="mt-4 w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-bold text-emerald-200 transition"
          >
            Enable Shuttle Reminder
          </button>
        </div>
      </div>
    </div>
  );
}

const MODULES = [
  {
    id: "campus-iq",
    label: "CampusIQ",
    subtitle: "3D Map & Crowd Radar",
    icon: Boxes,
    badgeClass: "text-cyan-300 bg-cyan-500/15 border-cyan-400/30",
    activeNavClass: "bg-cyan-500 text-slate-950 border-cyan-300",
  },
  {
    id: "pocket-campus",
    label: "Expense & Bill Split",
    subtitle: "Expense & Bill Split",
    icon: Wallet,
    badgeClass: "text-amber-300 bg-amber-500/15 border-amber-400/30",
    activeNavClass: "bg-amber-500 text-slate-950 border-amber-300",
  },
  {
    id: "find-it",
    label: "Lost & Found Hub",
    subtitle: "Lost & Found Hub",
    icon: ScanSearch,
    badgeClass: "text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30",
    activeNavClass: "bg-fuchsia-500 text-white border-fuchsia-300",
  },
  {
    id: "listing-form",
    label: "Hostel & Transit",
    subtitle: "Seats & Shuttle Routes",
    icon: GraduationCap,
    badgeClass: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
    activeNavClass: "bg-emerald-500 text-slate-950 border-emerald-300",
  },
];

function Page() {
  const [activeModule, setActiveModule] = useState("campus-iq");
  const [toast, setToast] = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  return (
    <main className="min-h-screen bg-[#070b16] text-white p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl bg-slate-900/95 border border-cyan-400/40 text-xs font-bold text-cyan-200 shadow-2xl">
            {toast}
          </div>
        )}

        {/* Top Navbar with 4 Modules */}
        <header className="sticky top-3 z-40 rounded-3xl bg-[#0d1428]/90 backdrop-blur-xl border border-white/10 px-4 sm:px-6 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                  CampusOS Hub
                </div>
                <div className="text-[11px] text-slate-400">
                  Select any module from navbar to view details
                </div>
              </div>
            </div>

            {activeModule !== "campus-iq" && (
              <button
                type="button"
                onClick={() => setActiveModule("campus-iq")}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-200"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> CampusIQ
              </button>
            )}
          </div>

          <nav aria-label="Campus Modules" className="flex flex-wrap items-center gap-2">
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
          {/* {activeModule === "campus-iq" && <BUBTCampusVerse3D notify={notify} />} */}
          {activeModule === "pocket-campus" && <PocketCampusView notify={notify} />}
          {activeModule === "listing-form" && <Hostel notify={notify} />}
          {activeModule === "find-it" && <FindItAIView notify={notify} />}

        </section>
      </div>
    </main>
  );
}

export default Page;