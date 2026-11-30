"use client";
import React, { useState } from "react";
import { Heart, MessageSquare, Send, Sparkles, Users } from "lucide-react";

const INITIAL_POSTS = [
  {
    id: 1,
    author: "Tanvir Ahmed",
    badge: "CSE '24",
    tag: "Study Help",
    title: "Anyone has clean handwritten notes on Virtual Base Class in C++?",
    content: "Preparing for the OOP lab viva tomorrow. Would appreciate if someone shares examples.",
    likes: 18,
    comments: 6,
    liked: false,
  },
  {
    id: 2,
    author: "Nusrat Jahan",
    badge: "Programming Club",
    tag: "Hackathon",
    title: "Intra-University Web & AI Hackathon registration closes this Friday!",
    content: "Form a team of 3-4 members. Beginners in Next.js and React are highly encouraged.",
    likes: 42,
    comments: 14,
    liked: true,
  },
];

export default function StudentCommunityView({ notify }) {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [postText, setPostText] = useState("");

  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postText.trim()) return;
    setPosts([
      {
        id: Date.now(),
        author: "Abdullah Al Kawser",
        badge: "CSE Student",
        tag: "Discussion",
        title: postText,
        content: "Posted to CampusVerse Student Feed.",
        likes: 1,
        comments: 0,
        liked: true,
      },
      ...posts,
    ]);
    setPostText("");
    notify("Post published to Student Community");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Feed */}
      <div className="lg:col-span-2 space-y-5">
        <form
          onSubmit={handleCreatePost}
          className="rounded-3xl bg-[#0d1428] border border-white/10 p-5 space-y-3"
        >
          <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Start a Campus Discussion
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder="Ask a question, share resources, or announce an event..."
              className="flex-1 rounded-2xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-2xl bg-amber-500 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 hover:bg-amber-400 transition"
            >
              <Send className="w-3.5 h-3.5" /> Post
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-3xl bg-[#0d1428] border border-white/10 p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-xs font-extrabold text-amber-300">
                    {post.author[0]}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{post.author}</div>
                    <div className="text-[11px] text-slate-400">{post.badge}</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold text-amber-300">
                  {post.tag}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-white">{post.title}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{post.content}</p>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleLike(post.id)}
                  className={`inline-flex items-center gap-1.5 text-xs font-bold transition ${
                    post.liked ? "text-rose-400" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.liked ? "fill-rose-400" : ""}`} />
                  <span>{post.likes}</span>
                </button>
                <button
                  type="button"
                  onClick={() => notify("Comments drawer opened")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{post.comments} Replies</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Clubs Sidebar */}
      <div className="rounded-3xl bg-[#0d1428] border border-white/10 p-6 space-y-4 h-fit">
        <h2 className="text-base font-extrabold flex items-center gap-2">
          <Users className="w-4 h-4 text-amber-400" /> Campus Clubs & Circles
        </h2>
        {[
          { name: "CSE Programming Club", members: "420 Members", status: "Joined" },
          { name: "AI & Robotics Society", members: "285 Members", status: "Join" },
          { name: "Debate & Leadership Forum", members: "190 Members", status: "Join" },
        ].map((club) => (
          <div
            key={club.name}
            className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 flex items-center justify-between"
          >
            <div>
              <div className="text-xs font-bold text-white">{club.name}</div>
              <div className="text-[11px] text-slate-400">{club.members}</div>
            </div>
            <button
              type="button"
              onClick={() => notify(`Updated membership for ${club.name}`)}
              className={`px-3 py-1 rounded-xl text-xs font-bold ${
                club.status === "Joined"
                  ? "bg-white/10 text-slate-300"
                  : "bg-amber-500 text-slate-950"
              }`}
            >
              {club.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}