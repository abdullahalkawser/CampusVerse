"use client";
import React, { useState } from "react";
import { Repeat, Plus, Send, UserCheck } from "lucide-react";

const INITIAL_OFFERS = [
  { id: 1, name: "Tanvir Ahmed", dept: "CSE · 3rd Sem", teaches: "UI/UX & Figma", wants: "C++ OOP & DSA" },
  { id: 2, name: "Nusrat Jahan", dept: "CSE · 5th Sem", teaches: "Python & ML Basics", wants: "Next.js & Tailwind" },
  { id: 3, name: "Samiul Islam", dept: "EEE · 4th Sem", teaches: "Video Editing & Motion", wants: "Git, GitHub & Vercel" },
];

export default function ExchangeSkillsView({ notify = () => {} }) {
  const [offers, setOffers] = useState(INITIAL_OFFERS);
  const [teaches, setTeaches] = useState("");
  const [wants, setWants] = useState("");
  const [requestedIds, setRequestedIds] = useState([]);

  const handleAddOffer = (e) => {
    e.preventDefault();
    if (!teaches.trim() || !wants.trim()) return;
    const newOffer = {
      id: Date.now(),
      name: "Abdullah Al Kawser (You)",
      dept: "CSE · CampusVerse",
      teaches,
      wants,
    };
    setOffers([newOffer, ...offers]);
    setTeaches("");
    setWants("");
    notify("Your skill swap card is now live!");
  };

  const handleRequest = (offer) => {
    if (requestedIds.includes(offer.id)) return;
    setRequestedIds([...requestedIds, offer.id]);
    notify(`Swap request sent to ${offer.name}!`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl p-6 sm:p-9 bg-gradient-to-br from-amber-950/60 via-[#0e152b] to-orange-950/50 border border-amber-500/30">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-3">
          <Repeat className="w-3.5 h-3.5" /> 02 · SkillSwap Network
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Exchange Skills with Classmates
        </h2>
        <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
          Zero-cost peer learning: teach a skill you master and learn a new stack from fellow university students.
        </p>
      </div>

      {/* Post New Skill Swap Form */}
      <form
        onSubmit={handleAddOffer}
        className="rounded-3xl bg-[#101629]/85 border border-white/10 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Skill I Can Teach</label>
          <input
            type="text"
            value={teaches}
            onChange={(e) => setTeaches(e.target.value)}
            placeholder="e.g. Next.js, C++ OOP"
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">Skill I Want to Learn</label>
          <input
            type="text"
            value={wants}
            onChange={(e) => setWants(e.target.value)}
            placeholder="e.g. Figma, Competitive Programming"
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition inline-flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> Post Skill Swap Offer
        </button>
      </form>

      {/* Peers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {offers.map((offer) => {
          const isSent = requestedIds.includes(offer.id);
          return (
            <div
              key={offer.id}
              className="rounded-3xl bg-[#101629]/85 border border-white/10 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-white">{offer.name}</span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 text-slate-400">
                    {offer.dept}
                  </span>
                </div>
                <div className="mt-4 space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                    <span className="font-extrabold">Teaches:</span> {offer.teaches}
                  </div>
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300">
                    <span className="font-extrabold">Wants:</span> {offer.wants}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRequest(offer)}
                disabled={isSent}
                className={`mt-5 w-full py-2.5 rounded-xl border text-xs font-bold transition inline-flex items-center justify-center gap-1.5 ${
                  isSent
                    ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200 cursor-default"
                    : "bg-amber-500/20 hover:bg-amber-500/30 border-amber-400/40 text-amber-200"
                }`}
              >
                {isSent ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5" /> Request Sent
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> Connect & Swap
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