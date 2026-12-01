"use client";
import React, { useState, useEffect } from "react";
import {
  GraduationCap,
  ScanSearch,
  Sparkles,
  Wallet,
  Bell,
  Compass,
  Zap,
  CheckCircle2,
  ArrowUpRight,
  BarChart3,
  PieChart,
  Activity,
  TrendingUp,
  ShieldCheck,
  Layers,
  Bus,
  SearchCheck,
  CalendarDays,
} from "lucide-react";

import PocketCampusView from "@/components/modules/pocket-campus/PocketCampusView";
import FindItAIView from "@/components/modules/find-it/FindItAIView";
import Hostel from "@/components/modules/hostel/hostelFiinder";
import BUBTEventManagementSystem from "@/components/modules/eventyy/event";

// Responsive 3D Tilt Wrapper (Touch/Mobile-এ অটো-ডিসেবলড যাতে স্ক্রলিং বা ট্যাপে কোনো সমস্যা না হয়)
function Tilt3DCard({ children, className = "", intensity = 10 }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
      setCanHover(mq.matches);
    }
  }, []);

  const handleMouseMove = (e) => {
    if (!canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -(y * intensity),
      rotateY: x * intensity,
      scale: 1.015,
    });
  };

  const handleMouseLeave = () => {
    if (!canHover) return;
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  return (
    <div
      style={canHover ? { perspective: "1100px" } : undefined}
      className="h-full w-full min-w-0"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        style={
          canHover
            ? {
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${tilt.scale}, ${tilt.scale}, ${tilt.scale})`,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className={`transition-transform duration-200 ease-out h-full w-full min-w-0 ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

const MODULES = [
  {
    id: "pocket-campus",
    label: "Expense & Bill Split",
    mobileLabel: "Expense Split",
    shortLabel: "Pocket Campus",
    subtitle: "Group Expense Tracking, Instant Bill Split & Ledger",
    icon: Wallet,
    gradient: "from-amber-400 via-orange-500 to-yellow-400",
    glow: "shadow-[0_10px_28px_-8px_rgba(245,158,11,0.65)]",
    borderActive: "border-amber-300/80",
    iconBg: "bg-amber-500/20 text-amber-300",
    dotColor: "bg-amber-400",
    status: "Operational · 99.9%",
    whatYouCanDo: [
      "মেস, ট্যুর বা রুমমেটদের যৌথ খরচ সেকেন্ডে সমান বা কাস্টম ভাগে ভাগ করা যাবে।",
      "কে কার কাছে কত টাকা পাবে বা দেবে তার রিয়েল-টাইম ব্যালেন্স ও সেটেলমেন্ট হিসাব রাখা যাবে।",
      "দৈনিক, সাপ্তাহিক ও মাসিক খরচের ক্যাটাগরিভিত্তিক রিপোর্ট দেখা যাবে।",
    ],
  },
  {
    id: "find-it",
    label: "Lost & Found Hub",
    mobileLabel: "Lost & Found",
    shortLabel: "FindIt AI",
    subtitle: "Smart Lost Item Reporting, Matching & Campus Recovery",
    icon: ScanSearch,
    gradient: "from-fuchsia-500 via-purple-500 to-pink-500",
    glow: "shadow-[0_10px_28px_-8px_rgba(217,70,239,0.65)]",
    borderActive: "border-fuchsia-300/80",
    iconBg: "bg-fuchsia-500/20 text-fuchsia-300",
    dotColor: "bg-fuchsia-400",
    status: "AI Matcher Active",
    whatYouCanDo: [
      "ক্যাম্পাসে হারানো আইডি কার্ড, ল্যাপটপ, চাবি বা ব্যাগের পোস্ট ছবি ও লোকেশনসহ দেওয়া যাবে।",
      "পাওয়া জিনিসের বিবরণের সাথে হারানো পোস্টের স্মার্ট ম্যাচিং ও দ্রুত ক্লেইম প্রসেস করা যাবে।",
      "বিল্ডিং, লাইব্রেরি বা ক্যান্টিন অনুযায়ী ফিল্টার করে সাম্প্রতিক আপডেট দেখা যাবে।",
    ],
  },
  {
    id: "listing-form",
    label: "Hostel & Transit",
    mobileLabel: "Hostel & Bus",
    shortLabel: "Hostel Finder",
    subtitle: "Hall Seat Availability, Room Listing & Shuttle Schedules",
    icon: GraduationCap,
    gradient: "from-emerald-400 via-teal-500 to-cyan-400",
    glow: "shadow-[0_10px_28px_-8px_rgba(16,185,129,0.65)]",
    borderActive: "border-emerald-300/80",
    iconBg: "bg-emerald-500/20 text-emerald-300",
    dotColor: "bg-emerald-400",
    status: "Live Routes Synced",
    whatYouCanDo: [
      "হল ও আশেপাশের হোস্টেলের খালি সিট, রুম টাইপ, ভাড়া ও সুবিধাবলি যাচাই করা যাবে।",
      "ক্যাম্পাস শাটল বাসের রুট ও সময়সূচি দেখে যাতায়াতের পরিকল্পনা করা যাবে।",
      "নতুন লিস্টিং বা সিট আপডেটের জন্য অ্যালার্ট ও রিমাইন্ডার চালু রাখা যাবে।",
    ],
  },
  {
    id: "bubt-events",
    label: "BUBT Events & QR",
    mobileLabel: "Events & QR",
    shortLabel: "BUBT EMS",
    subtitle: "University Event Management, Online Registration & QR Check-In",
    icon: CalendarDays,
    gradient: "from-indigo-400 via-violet-500 to-sky-400",
    glow: "shadow-[0_10px_28px_-8px_rgba(99,102,241,0.65)]",
    borderActive: "border-indigo-300/80",
    iconBg: "bg-indigo-500/20 text-indigo-300",
    dotColor: "bg-indigo-400",
    status: "QR Gate Active",
    whatYouCanDo: [
      "BUBT-এর সেমিনার, ওয়ার্কশপ, কালচারাল ফেস্ট ও ক্লাব ইভেন্ট তৈরি, অনুমোদন ও ম্যানেজ করা যাবে।",
      "অনলাইনে রেজিস্ট্রেশন করে তাৎক্ষণিক ডিজিটাল পাস ও ইউনিক QR কোড টিকিট জেনারেট করা যাবে।",
      "ভেন্যু গেটে ক্যামেরা বা ম্যানুয়াল আইডি দিয়ে অ্যাটেনডেন্স চেক-ইন এবং রিপোর্ট ডাউনলোড করা যাবে।",
    ],
  },
];

// ৫টি অ্যানিমেটেড চার্ট ও রিপোর্ট সেকশন (Mobile, Tablet, Laptop & Desktop Responsive)
function AnalyticsAndStatusSection({ currentMod, notify }) {
  const weeklyBars = [
    { day: "Sat", val: 62, color: "from-cyan-400 to-blue-500" },
    { day: "Sun", val: 78, color: "from-fuchsia-400 to-purple-500" },
    { day: "Mon", val: 54, color: "from-amber-400 to-orange-500" },
    { day: "Tue", val: 88, color: "from-emerald-400 to-teal-500" },
    { day: "Wed", val: 70, color: "from-sky-400 to-indigo-500" },
    { day: "Thu", val: 94, color: "from-pink-400 to-rose-500" },
    { day: "Fri", val: 66, color: "from-violet-400 to-fuchsia-500" },
  ];

  const categoryMix = [
    { label: "Food & Mess", pct: 42, bar: "bg-amber-400" },
    { label: "Hostel & Rent", pct: 31, bar: "bg-emerald-400" },
    { label: "Shuttle & Travel", pct: 15, bar: "bg-cyan-400" },
    { label: "Study & Misc", pct: 12, bar: "bg-fuchsia-400" },
  ];

  const shuttleTrend = [24, 38, 52, 46, 68, 82, 75, 91];
  const recoveryPct = 84;
  const engagementSegments = [90, 75, 85, 60, 95, 80, 88];

  return (
    <div className="space-y-5 sm:space-y-6 pt-2 sm:pt-4">
      {/* Status & Capabilities Report Banner */}
      <Tilt3DCard intensity={5}>
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl p-[1.5px] bg-gradient-to-r from-cyan-500/40 via-fuchsia-500/40 to-emerald-500/40">
          <div className="rounded-[15px] sm:rounded-[23px] bg-[#0a1024]/95 backdrop-blur-2xl p-4 sm:p-6 lg:p-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-white/10">
              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                  <Activity className="w-3.5 h-3.5 animate-pulse shrink-0" />
                  <span className="truncate">Status & Capabilities · {currentMod.shortLabel}</span>
                </div>
                <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-white leading-snug">
                  এখানে কী কী কাজ করা যাবে ও বর্তমান স্ট্যাটাস
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {currentMod.subtitle} — সক্রিয় মডিউলের পূর্ণাঙ্গ কার্যকারিতা ও লাইভ মেট্রিক্স নিচে দেওয়া হলো।
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
                <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-xl sm:rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] sm:text-xs font-bold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{currentMod.status}</span>
                </span>
                <button
                  type="button"
                  onClick={() => notify(`${currentMod.label} status report refreshed!`)}
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl sm:rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 active:scale-95 text-slate-950 text-[11px] sm:text-xs font-extrabold transition shadow-lg cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 shrink-0" />
                  <span>Sync Report</span>
                </button>
              </div>
            </div>

            {/* 3 Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-5">
              {currentMod.whatYouCanDo.map((desc, idx) => (
                <div
                  key={idx}
                  className="rounded-xl sm:rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 p-3.5 sm:p-4 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-cyan-300">
                      Feature 0{idx + 1}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Tilt3DCard>

      {/* 5 Interactive Visual Charts Grid */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h3 className="text-sm sm:text-base lg:text-lg font-extrabold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0" />
            <span>৫টি লাইভ চার্ট ও অ্যানালিটিক্স ড্যাশবোর্ড</span>
          </h3>
          <span className="text-[10px] sm:text-[11px] text-slate-400">
            All Devices Adaptive · 5 Charts
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {/* Chart 1: Weekly Activity & Expense Bar Chart */}
          <Tilt3DCard intensity={8}>
            <div className="rounded-2xl sm:rounded-3xl bg-[#0b1226]/90 border border-white/10 hover:border-cyan-400/40 p-4 sm:p-5 h-full flex flex-col justify-between transition-colors">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] sm:text-xs font-bold text-cyan-300 uppercase tracking-wider">
                    Chart 01 · Bar Chart
                  </span>
                  <BarChart3 className="w-4 h-4 text-cyan-400 shrink-0" />
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-white">
                  সাপ্তাহিক খরচ ও লেনদেনের চাপ
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  শনি থেকে শুক্র পর্যন্ত ক্যাম্পাস ট্রানজেকশন ইনডেক্স
                </p>
              </div>

              <div className="mt-5 sm:mt-6 flex items-end justify-between gap-1.5 sm:gap-2 h-32 sm:h-36 px-1 pt-4 border-b border-white/10">
                {weeklyBars.map((item) => (
                  <div key={item.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <span className="text-[9px] sm:text-[10px] font-bold text-slate-300 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      {item.val}%
                    </span>
                    <div
                      style={{ height: `${item.val}%` }}
                      className={`w-full max-w-[24px] sm:max-w-[26px] rounded-t-lg sm:rounded-t-xl bg-gradient-to-t ${item.color} opacity-90 group-hover:opacity-100 transition-all duration-300 shadow-md`}
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-between px-1 pt-2 text-[10px] sm:text-[11px] font-semibold text-slate-400">
                {weeklyBars.map((item) => (
                  <span key={item.day} className="flex-1 text-center">
                    {item.day}
                  </span>
                ))}
              </div>
            </div>
          </Tilt3DCard>

          {/* Chart 2: Category Distribution Horizontal Progress Chart */}
          <Tilt3DCard intensity={8}>
            <div className="rounded-2xl sm:rounded-3xl bg-[#0b1226]/90 border border-white/10 hover:border-amber-400/40 p-4 sm:p-5 h-full flex flex-col justify-between transition-colors">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] sm:text-xs font-bold text-amber-300 uppercase tracking-wider">
                    Chart 02 · Distribution
                  </span>
                  <PieChart className="w-4 h-4 text-amber-400 shrink-0" />
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-white">
                  খাত অনুযায়ী বাজেট বণ্টন
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  খাবার, হোস্টেল, শাটল ও অন্যান্য খাতের শতকরা হিসাব
                </p>
              </div>

              <div className="mt-4 sm:mt-5 space-y-3 sm:space-y-3.5">
                {categoryMix.map((cat) => (
                  <div key={cat.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-200">{cat.label}</span>
                      <span className="text-slate-300 font-bold">{cat.pct}%</span>
                    </div>
                    <div className="w-full h-2 sm:h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        style={{ width: `${cat.pct}%` }}
                        className={`h-full rounded-full ${cat.bar} transition-all duration-500`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Tilt3DCard>

          {/* Chart 3: Lost & Found Recovery Gauge Chart */}
          <Tilt3DCard intensity={8}>
            <div className="rounded-2xl sm:rounded-3xl bg-[#0b1226]/90 border border-white/10 hover:border-fuchsia-400/40 p-4 sm:p-5 h-full flex flex-col justify-between transition-colors">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] sm:text-xs font-bold text-fuchsia-300 uppercase tracking-wider">
                    Chart 03 · Recovery Gauge
                  </span>
                  <SearchCheck className="w-4 h-4 text-fuchsia-400 shrink-0" />
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-white">
                  হারানো জিনিস ফেরত পাওয়ার হার
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  ভেরিফায়েড ক্লেইম ও দ্রুত ম্যাচিং সাফল্যের হার
                </p>
              </div>

              <div className="my-4 sm:my-5 flex items-center justify-center">
                <div
                  style={{
                    background: `conic-gradient(#e879f9 ${recoveryPct * 3.6}deg, rgba(255,255,255,0.08) 0deg)`,
                  }}
                  className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(232,121,249,0.25)]"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#0b1226] flex flex-col items-center justify-center">
                    <span className="text-xl sm:text-2xl font-black text-white">{recoveryPct}%</span>
                    <span className="text-[9px] sm:text-[10px] font-bold text-fuchsia-300">Recovered</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/10">
                <span>Active Cases: <strong className="text-white">14</strong></span>
                <span>Returned: <strong className="text-emerald-400">74 Items</strong></span>
              </div>
            </div>
          </Tilt3DCard>

          {/* Chart 4: Shuttle & Hall Occupancy Sparkline Chart */}
          <Tilt3DCard intensity={8}>
            <div className="rounded-2xl sm:rounded-3xl bg-[#0b1226]/90 border border-white/10 hover:border-emerald-400/40 p-4 sm:p-5 h-full flex flex-col justify-between transition-colors">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] sm:text-xs font-bold text-emerald-300 uppercase tracking-wider">
                    Chart 04 · Transit Flow
                  </span>
                  <Bus className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-white">
                  শাটল ও সিট অকুপেন্সি ট্রেন্ড
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  পিক আওয়ারে যাতায়াত ও হল সিট ব্যবহারের গ্রাফ
                </p>
              </div>

              <div className="mt-5 sm:mt-6 flex items-end gap-1.5 h-28 sm:h-32 px-2 py-3 rounded-xl sm:rounded-2xl bg-emerald-500/5 border border-emerald-500/15">
                {shuttleTrend.map((pt, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                    <div
                      style={{ height: `${pt}%` }}
                      className="w-full rounded-t-md sm:rounded-t-lg bg-gradient-to-t from-emerald-500/40 to-emerald-300 transition-all duration-300"
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 mt-3">
                <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" /> +18% Peak Efficiency
                </span>
                <span>8 Routes Live</span>
              </div>
            </div>
          </Tilt3DCard>

          {/* Chart 5: Student Engagement & Split Speed Segmented Chart */}
          <Tilt3DCard intensity={8} className="sm:col-span-2 xl:col-span-2">
            <div className="rounded-2xl sm:rounded-3xl bg-[#0b1226]/90 border border-white/10 hover:border-indigo-400/40 p-4 sm:p-5 h-full flex flex-col justify-between transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] sm:text-xs font-bold text-indigo-300 uppercase tracking-wider">
                      Chart 05 · Engagement & Settlement
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-white">
                    ক্যাম্পাস এনগেজমেন্ট ও দ্রুত বিল সেটেলমেন্ট পারফরম্যান্স
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    সক্রিয় শিক্ষার্থী গ্রুপ, দ্রুত সেটেলমেন্ট এবং রিয়েল-টাইম আপডেটের সামগ্রিক রিপোর্ট
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs shrink-0">
                  <span className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 font-bold">
                    Avg Settlement: &lt; 2h
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5 mt-5 sm:mt-6 items-end h-24 sm:h-28">
                {engagementSegments.map((score, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <div className="w-full bg-white/5 rounded-lg sm:rounded-xl p-0.5 sm:p-1 h-full flex items-end border border-white/10">
                      <div
                        style={{ height: `${score}%` }}
                        className="w-full rounded-md sm:rounded-lg bg-gradient-to-t from-indigo-600 via-cyan-500 to-teal-300 transition-all duration-500"
                      />
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-bold text-slate-400">W0{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </div>
  );
}

function Page() {
  const [activeModule, setActiveModule] = useState("pocket-campus");
  const [toast, setToast] = useState(null);
  const [animKey, setAnimKey] = useState(0);

  const currentMod = MODULES.find((m) => m.id === activeModule) || MODULES[0];

  const notify = (msg) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleModuleSwitch = (mod) => {
    if (mod.id === activeModule) return;
    setActiveModule(mod.id);
    setAnimKey((prev) => prev + 1);
    notify(`Opened ${mod.label}`);
  };

  return (
    <main className="relative min-h-screen w-full max-w-[100vw] bg-[#050814] text-white overflow-x-clip selection:bg-cyan-500/30 selection:text-cyan-200 pb-20 lg:pb-8">
      {/* Global Keyframe Animations */}
      <style jsx global>{`
        @keyframes floatSlow {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(24px, -18px) scale(1.06); }
        }
        @keyframes slideUpFade {
          0% { opacity: 0; transform: translateY(14px) scale(0.99); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes toastPop {
          0% { opacity: 0; transform: translateY(16px) scale(0.94); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-blob-1 { animation: floatSlow 9s ease-in-out infinite; }
        .animate-blob-2 { animation: floatSlow 12s ease-in-out infinite reverse; }
        .animate-view-enter { animation: slideUpFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-toast { animation: toastPop 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Ambient Background Blobs & Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: "46px 46px",
          }}
        />
        <div className="animate-blob-1 absolute -top-28 -left-24 w-[280px] sm:w-[440px] h-[280px] sm:h-[440px] rounded-full bg-cyan-500/15 blur-[100px] sm:blur-[115px]" />
        <div className="animate-blob-2 absolute top-1/3 -right-28 w-[300px] sm:w-[460px] h-[300px] sm:h-[460px] rounded-full bg-fuchsia-600/15 blur-[110px] sm:blur-[125px]" />
        <div className="animate-blob-1 absolute -bottom-32 left-1/4 w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] rounded-full bg-amber-500/10 blur-[100px] sm:blur-[115px]" />
      </div>

      {/* Responsive Toast Notification (Mobile-এ Bottom Nav-এর উপরে বসবে) */}
      {toast && (
        <div className="animate-toast fixed bottom-20 lg:bottom-5 left-3 right-3 sm:left-auto sm:right-5 sm:w-auto sm:max-w-sm z-50 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0d152c]/95 backdrop-blur-xl border border-cyan-400/40 shadow-[0_12px_40px_rgba(6,182,212,0.35)]">
          <div className="w-7 h-7 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-300 shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-white tracking-wide truncate">{toast}</p>
            <p className="text-[10px] text-cyan-300/80">CampusVerse 3D Hub</p>
          </div>
        </div>
      )}

      {/* Main Responsive Container (Mobile -> Tablet -> Laptop -> Wide Desktop) */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-2.5 sm:px-5 md:px-6 lg:px-8 py-3 sm:py-6 lg:py-7 space-y-4 sm:space-y-6">
        {/* Responsive Top Header */}
        <Tilt3DCard intensity={4}>
          <header className="sticky top-2 sm:top-3 z-40 rounded-2xl sm:rounded-3xl p-[1.5px] bg-gradient-to-r from-cyan-500/50 via-fuchsia-500/50 to-amber-500/50 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]">
            <div className="rounded-[15px] sm:rounded-[23px] bg-[#0a1022]/92 backdrop-blur-2xl px-3.5 sm:px-6 py-3 sm:py-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-3 sm:gap-4">
              {/* Brand Section */}
              <div className="flex items-center justify-between gap-3 min-w-0">
                <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                  <div className="relative group shrink-0">
                    <div className="absolute -inset-1 rounded-xl sm:rounded-2xl bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-400 opacity-70 blur group-hover:opacity-100 transition duration-500" />
                    <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-[#0d152b] border border-white/15 flex items-center justify-center text-cyan-300">
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <h1 className="text-sm sm:text-lg font-black tracking-tight bg-gradient-to-r from-white via-cyan-200 to-fuchsia-200 bg-clip-text text-transparent truncate">
                        CampusVerse 3D
                      </h1>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        LIVE 3D
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-400 flex items-center gap-1.5 mt-0.5 truncate">
                      <Compass className="w-3 h-3 text-cyan-400 shrink-0" />
                      <span className="truncate">{currentMod.subtitle}</span>
                    </p>
                  </div>
                </div>

                {/* Mobile & Tablet Quick Status Button */}
                <button
                  type="button"
                  onClick={() => notify("All 4 campus modules & 5 charts are live!")}
                  className="xl:hidden p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 active:scale-95 transition cursor-pointer shrink-0"
                  aria-label="Campus Status"
                >
                  <Bell className="w-4 h-4" />
                </button>
              </div>

              {/* Tablet, Laptop & Desktop Navigation Pills (Grid on Tablet, Flex-wrap/Row on Desktop) */}
              <nav
                aria-label="Campus Modules"
                className="hidden sm:grid sm:grid-cols-2 lg:flex lg:flex-wrap xl:flex-nowrap items-center gap-2"
              >
                {MODULES.map((mod) => {
                  const Icon = mod.icon;
                  const isActive = activeModule === mod.id;

                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => handleModuleSwitch(mod)}
                      className={`group relative flex items-center justify-between lg:justify-start gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold border transition-all duration-300 whitespace-nowrap cursor-pointer ${
                        isActive
                          ? `bg-gradient-to-r ${mod.gradient} text-slate-950 ${mod.borderActive} ${mod.glow}`
                          : "bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.09] hover:text-white hover:border-white/25"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`p-1.5 rounded-xl transition-transform duration-300 ${
                            isActive
                              ? "bg-slate-950/20 text-slate-950"
                              : `${mod.iconBg} group-hover:scale-110`
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span>{mod.label}</span>
                      </span>

                      {isActive && (
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-85 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </header>
        </Tilt3DCard>

        {/* Active Module Status Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2.5 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-white/[0.035] border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs text-slate-300 min-w-0">
            <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${currentMod.dotColor} animate-pulse shrink-0`} />
            <span className="font-semibold text-white shrink-0">Active:</span>
            <span className="text-cyan-200 font-bold truncate">{currentMod.label}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-slate-400">
            <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 shrink-0" />
            <span>Responsive Multi-Device UI · Instant Switch</span>
          </div>
        </div>

        {/* Main Active Module View + Status Report + 5 Charts */}
        <section key={animKey} className="animate-view-enter space-y-6 sm:space-y-8">
          <div className="rounded-2xl sm:rounded-3xl bg-[#090e1f]/75 border border-white/10 p-2.5 sm:p-5 lg:p-6 backdrop-blur-xl shadow-2xl overflow-x-auto">
            <div className="min-w-0 w-full">
              {activeModule === "bubt-events" && <BUBTEventManagementSystem notify={notify} />}
              {activeModule === "pocket-campus" && <PocketCampusView notify={notify} />}
              {activeModule === "find-it" && <FindItAIView notify={notify} />}
              {activeModule === "listing-form" && <Hostel notify={notify} />}
            </div>
          </div>

          <AnalyticsAndStatusSection currentMod={currentMod} notify={notify} />
        </section>
      </div>

      {/* Mobile Bottom Navigation Bar (শুধুমাত্র মোবাইলে < 640px স্ক্রিনে দেখাবে, থাম্ব-ফ্রেন্ডলি) */}
      <nav
        aria-label="Mobile Bottom Module Navigation"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#080d1e]/95 backdrop-blur-2xl border-t border-white/15 px-1.5 py-1.5 grid grid-cols-4 gap-1 shadow-[0_-10px_30px_rgba(0,0,0,0.8)]"
      >
        {MODULES.map((mod) => {
          const Icon = mod.icon;
          const isActive = activeModule === mod.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleModuleSwitch(mod)}
              className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[10px] font-bold transition-all active:scale-95 cursor-pointer ${
                isActive
                  ? `bg-gradient-to-r ${mod.gradient} text-slate-950 shadow-md`
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5 shrink-0" />
              <span className="truncate w-full text-center leading-tight">
                {mod.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </main>
  );
}

export default Page;