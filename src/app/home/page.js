"use client";

import { useMemo, useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll
} from "framer-motion";
import {
  Search, ArrowRight, ArrowUpRight, ChevronDown, X,
  Sparkles, GraduationCap, Building2, Wallet, Car,
  House, Target, Repeat2, BriefcaseBusiness, Mic, Rocket,
  Users, FileText, CalendarDays, ChartNoAxesCombined,
  MessageCircle, Network, ScanText, BookOpen, Library,
  ClipboardList, BrainCircuit, Layers, Zap, CheckCircle2,
  Code2, Database, Cloud, BookMarked, Lightbulb, Cpu, ShieldCheck
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";

/* ----------------------------------
   DATA: 4 CATEGORIES & ALL 23 FEATURES
---------------------------------- */

const categories = [
  {
    id: "campus",
    number: "01",
    name: "Smart Campus Life",
    bangla: "ক্যাম্পাস লাইফ",
    description: "ক্যাম্পাসের প্রয়োজনীয় তথ্য, যাতায়াত, খরচ এবং দৈনন্দিন সুবিধা এক জায়গায়।",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    icon: Building2,
    color: "cyan",
    gradient: "from-cyan-500 to-blue-600",
    glow: "bg-cyan-500/20",
    features: [
      {
        name: "CampusIQ",
        subtitle: "AI Campus Guide",
        icon: BrainCircuit,
        phase: 1,
        tag: "AI Powered",
        description: "একটি AI-powered campus assistant, যেখানে শিক্ষার্থীরা বিশ্ববিদ্যালয়ের যেকোনো তথ্য প্রশ্ন করে জানতে পারবে।",
        example: "CSE Lab কোথায়? আগামীকাল কোন ক্লাস? Midterm notice প্রকাশ হয়েছে কি?",
        features: [
          "AI Campus Chatbot — ক্যাম্পাস সম্পর্কিত প্রশ্নের উত্তর",
          "Classroom & Lab Locator — রুম, ফ্লোর ও লোকেশন খোঁজা",
          "Teacher Information — শিক্ষকের যোগাযোগ ও অফিস সময়",
          "Department & Course Information",
          "Notice Intelligence — বড় নোটিশের সহজ summary",
          "Campus Event Finder — ইভেন্ট ও reminder",
          "Bangla + English Voice Assistant",
          "Live Campus Map Navigation"
        ]
      },
      {
        name: "PocketCampus",
        subtitle: "Student Finance Manager",
        icon: Wallet,
        phase: 2,
        tag: "Finance",
        description: "শিক্ষার্থীদের ব্যক্তিগত খরচ, মাসিক বাজেট, সঞ্চয় এবং tuition fee পরিচালনার স্মার্ট ব্যবস্থা।",
        example: "এই মাসে কত টাকা খরচ হয়েছে? আগামী মাসের সম্ভাব্য খরচ কত?",
        features: [
          "Daily Expense Tracking — প্রতিদিনের খরচ লিখে রাখা",
          "AI Budget Planner — মাসিক বাজেট তৈরি",
          "Monthly Expense Prediction",
          "Tuition Fee Reminder",
          "Shared Group Expenses — বন্ধুদের সঙ্গে বিল ভাগ",
          "Financial Analytics — খরচের চার্ট",
          "Savings Goals & Challenges",
          "Receipt Scanner (OCR)"
        ]
      },
      {
        name: "FindIt AI",
        subtitle: "Campus Lost & Found",
        icon: Search,
        phase: 1,
        tag: "AI Vision",
        description: "ক্যাম্পাসে হারানো বা পাওয়া জিনিসের ছবি ও লোকেশন দিয়ে খুঁজে পাওয়ার প্ল্যাটফর্ম।",
        example: "লাইব্রেরিতে Wallet হারিয়েছে। ছবি upload করলে সম্ভাব্য matching item দেখাবে।",
        features: [
          "Lost Item Reporting — হারানো জিনিসের রিপোর্ট",
          "AI Image Matching — ছবির মিল খোঁজা",
          "Found Item Upload",
          "Smart Matching Notifications",
          "Claim Verification — মালিকানা যাচাই",
          "Location-based Search",
          "QR Tags for Valuables",
          "Campus Lost-item Heatmap"
        ]
      },
      {
        name: "UniRide",
        subtitle: "Smart Campus Shuttle & Carpool",
        icon: Car,
        phase: 3,
        tag: "New · Mobility",
        description: "বিশ্ববিদ্যালয়ের বাসের রিয়েল-টাইম লোকেশন ট্র্যাকিং এবং একই রুটের শিক্ষার্থীদের সাথে নিরাপদ রাইড শেয়ারিং।",
        example: "মিরপুর-১০ থেকে সকাল ৮টার ক্যাম্পাস বাস এখন কোথায় আছে এবং কয়টি সিট খালি আছে তা দেখাবে।",
        features: [
          "Live University Bus GPS Tracking",
          "Route & Schedule Alerts",
          "Verified Student Carpooling",
          "Fare & Fuel Cost Splitter",
          "Emergency SOS & Trip Sharing",
          "Seat Availability Indicator",
          "Female-only Ride Filter",
          "Carbon Footprint Tracker"
        ]
      },
      {
        name: "StayMate",
        subtitle: "Student Accommodation Finder",
        icon: House,
        phase: 3,
        tag: "Accommodation",
        description: "বিশ্ববিদ্যালয়ের কাছে mess, hostel, বাসা এবং roommate খুঁজে পাওয়ার ব্যবস্থা।",
        example: "৩,০০০–৫,০০০ টাকার মধ্যে ক্যাম্পাসের কাছে একটি mess খুঁজে পাওয়া।",
        features: [
          "Mess & Hostel Search",
          "Roommate Matching",
          "Budget-based Filtering",
          "Campus Distance Filter",
          "Verified Accommodation Listings",
          "AI Accommodation Assistant",
          "Virtual 360° Room Tour",
          "Rent & Bill Splitter"
        ]
      }
    ]
  },
  {
    id: "career",
    number: "02",
    name: "AI Career & Skill Development",
    bangla: "ক্যারিয়ার ও স্কিল",
    description: "নিজের দক্ষতা তৈরি, career planning, interview practice ও project collaboration।",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    icon: Target,
    color: "purple",
    gradient: "from-purple-500 to-fuchsia-600",
    glow: "bg-purple-500/20",
    features: [
      {
        name: "CareerDNA",
        subtitle: "AI Career Intelligence",
        icon: Target,
        phase: 1,
        tag: "AI Powered",
        description: "শিক্ষার্থীর বর্তমান দক্ষতা, আগ্রহ এবং লক্ষ্য বিশ্লেষণ করে উপযুক্ত career path ও learning roadmap তৈরি করবে।",
        example: "একজন CSE student Data Analyst হতে চাইলে কোন skill শিখতে হবে এবং কীভাবে শুরু করবে তা দেখাবে।",
        features: [
          "Skill Assessment — নিজের দক্ষতা যাচাই",
          "AI Career Prediction",
          "Career Roadmap — ধাপে ধাপে পরিকল্পনা",
          "Skill Gap Analysis",
          "Job Role Recommendation",
          "Progress Tracking",
          "Live Job & Internship Feed",
          "Course & Certificate Suggestions"
        ]
      },
      {
        name: "SkillSwap",
        subtitle: "Peer-to-Peer Skill Exchange",
        icon: Repeat2,
        phase: 2,
        tag: "New · Community",
        description: "টাকা ছাড়াই একজন শিক্ষার্থী আরেকজনকে নিজের জানা স্কিল শিখিয়ে বিনিময়ে নতুন স্কিল শিখতে পারবে।",
        example: "তুমি UI/UX Design শেখাবে এবং বিনিময়ে অন্যজনের কাছ থেকে Python বা Video Editing শিখবে।",
        features: [
          "AI Skill-Pair Matchmaking",
          "1-on-1 Live Skill Exchange Sessions",
          "Skill Barter Credit System",
          "Verified Skill Badges",
          "Mini-Project Challenges Together",
          "Session Scheduling & Reminders",
          "Peer Endorsements & Reviews",
          "Campus Skill Leaderboard"
        ]
      },
      {
        name: "PortfolioX",
        subtitle: "AI Smart Portfolio Builder",
        icon: BriefcaseBusiness,
        phase: 2,
        tag: "New · Showcase",
        description: "GitHub প্রজেক্ট, সার্টিফিকেট এবং একাডেমিক অর্জন থেকে এক ক্লিকে আধুনিক ৩ডি পোর্টফোলিও ওয়েবসাইট তৈরি।",
        example: "তোমার GitHub লিংক ও প্রজেক্টগুলো দিলে AI স্বয়ংক্রিয়ভাবে একটি প্রফেশনাল পোর্টফোলিও তৈরি করবে।",
        features: [
          "One-Click GitHub & Behance Sync",
          "AI Project Case-Study Writer",
          "Custom Shareable Portfolio Link",
          "Interactive 3D & Modern Templates",
          "Recruiter View Analytics",
          "Verified Academic & Hackathon Badges",
          "Direct Contact & Resume Download",
          "SEO & LinkedIn Preview Ready"
        ]
      },
      {
        name: "InterviewX",
        subtitle: "AI Interview Simulator",
        icon: Mic,
        phase: 2,
        tag: "AI Practice",
        description: "বাস্তব চাকরির interview-এর মতো voice ও technical interview practice করার ব্যবস্থা।",
        example: "AI interviewer প্রশ্ন করবে, তুমি উত্তর দেবে এবং শেষে feedback পাবে।",
        features: [
          "Voice Interview Practice",
          "Technical Interview Questions",
          "Behavioral & HR Questions",
          "AI Answer Evaluation",
          "Confidence & Communication Analysis",
          "Interview Performance Report",
          "Company-specific Question Sets",
          "Bangla & English Interview Modes"
        ]
      },
      {
        name: "ProjectHub",
        subtitle: "Student Innovation Network",
        icon: Rocket,
        phase: 3,
        tag: "Innovation",
        description: "শিক্ষার্থীরা নিজেদের project idea, research এবং innovation প্রকাশ করবে এবং team তৈরি করতে পারবে।",
        example: "একজন ML developer খুঁজছে, অন্যজন Flutter developer খুঁজছে—AI তাদের team match করবে।",
        features: [
          "Project Publishing",
          "Team Member Finding",
          "AI Team Matching",
          "Project Tasks, Chat & File Sharing",
          "GitHub Integration",
          "Innovation Leaderboard",
          "Hackathon & Competition Finder",
          "AI Idea Validation Score"
        ]
      }
    ]
  },
  {
    id: "learning",
    number: "03",
    name: "Smart Learning & Academics",
    bangla: "লার্নিং ও একাডেমিক",
    description: "পড়াশোনা, academic performance, document analysis এবং student collaboration-এর স্মার্ট টুলস।",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
    icon: GraduationCap,
    color: "blue",
    gradient: "from-blue-500 to-indigo-600",
    glow: "bg-blue-500/20",
    features: [
      {
        name: "TutorConnect",
        subtitle: "Peer Learning Network",
        icon: Users,
        phase: 2,
        tag: "Learning",
        description: "একই বিশ্ববিদ্যালয়ের ভালো শিক্ষার্থী বা tutor-এর কাছ থেকে বিষয়ভিত্তিক সাহায্য পাওয়ার ব্যবস্থা।",
        example: "Data Structures বুঝতে সমস্যা হলে অভিজ্ঞ senior-এর সঙ্গে tutoring session বুক করতে পারবে।",
        features: [
          "Find Student Tutors",
          "Subject-wise Matching",
          "Session Booking",
          "Online Tutoring & Video Sessions",
          "Tutor Rating & Reviews",
          "AI Tutor Matching",
          "Group Study Rooms",
          "Tutor Verification by Results"
        ]
      },
      {
        name: "DocuMind",
        subtitle: "AI Document Intelligence",
        icon: FileText,
        phase: 2,
        tag: "AI Powered",
        description: "PDF, বই, lecture notes ও academic documents upload করে সেগুলোর তথ্য খোঁজা এবং বুঝতে সাহায্য করবে।",
        example: "১০০ পৃষ্ঠার PDF upload করে জিজ্ঞেস করবে: Deadlock কী? উত্তর ও page reference দেখাবে।",
        features: [
          "PDF Intelligence — PDF upload ও analysis",
          "Document Comparison",
          "Semantic Smart Search",
          "Information Extraction",
          "Document Classification",
          "AI Q&A with Page References",
          "Bangla & English Summaries",
          "Flashcards & Quiz Maker"
        ]
      },
      {
        name: "TaskFlow AI",
        subtitle: "Autonomous Student Workflow",
        icon: ClipboardList,
        phase: 3,
        tag: "Productivity",
        description: "AI-এর সাহায্যে assignment, deadline, study plan এবং দৈনন্দিন কাজ গুছিয়ে রাখবে।",
        example: "সকালে কোন assignment জমা দিতে হবে এবং কোন chapter পড়তে হবে—একটি daily briefing দেবে।",
        features: [
          "Smart Task Scheduling",
          "Deadline Monitoring & Alerts",
          "Workflow Automation",
          "Teacher Email Draft Assistant",
          "Calendar Integration",
          "Daily AI Briefing",
          "Focus Mode & Pomodoro Timer",
          "Mobile Reminders"
        ]
      },
      {
        name: "Academic Performance Tracker",
        subtitle: "Results & CGPA Analytics",
        icon: ChartNoAxesCombined,
        phase: 1,
        tag: "Analytics",
        description: "Semester-wise result, GPA, CGPA এবং course performance track করার ব্যবস্থা।",
        example: "CGPA 3.62 থেকে 3.75 করতে পরের semester-এ কত GPA প্রয়োজন তা হিসাব করবে।",
        features: [
          "CGPA Calculator",
          "Semester-wise Results",
          "Grade Tracking",
          "Course Performance Analysis",
          "Weak Subject Detection",
          "Academic Progress Analytics",
          "Target CGPA Planner",
          "Shareable Progress Report"
        ]
      },
      {
        name: "Student Discussion Forum",
        subtitle: "Course-wise Q&A Community",
        icon: MessageCircle,
        phase: 2,
        tag: "Community",
        description: "প্রতিটি course-এর জন্য আলাদা discussion space, যেখানে প্রশ্ন, উত্তর ও academic discussion হবে।",
        example: "Dijkstra algorithm বুঝতে সমস্যা হলে প্রশ্ন post করে senior ও classmates-এর উত্তর পাবে।",
        features: [
          "Course-wise Discussion",
          "Ask Questions with Images",
          "Answer Sharing",
          "Senior-Junior Help",
          "Upvote & Best Answer",
          "AI Answer Assistant",
          "Anonymous Posting",
          "Reputation Points & Badges"
        ]
      },
      {
        name: "Senior-Junior Connect",
        subtitle: "Student Mentorship Network",
        icon: Network,
        phase: 3,
        tag: "Mentorship",
        description: "Senior, alumni ও junior শিক্ষার্থীদের মধ্যে mentorship এবং অভিজ্ঞতা বিনিময়ের সুযোগ তৈরি করবে।",
        example: "একজন junior database course বা internship নিয়ে senior-এর সঙ্গে ৩০ মিনিটের session বুক করবে।",
        features: [
          "Senior Mentor Search",
          "Subject-wise Mentorship",
          "Experience Sharing",
          "One-to-one Mentor Booking",
          "Verified Student Profiles",
          "Alumni Career Stories",
          "Group Q&A Sessions",
          "Mentor Rating & Feedback"
        ]
      },
      {
        name: "Resume & CV Intelligence",
        subtitle: "AI Resume Analyzer",
        icon: FileText,
        phase: 2,
        tag: "Career AI",
        description: "CV upload করে ATS compatibility, keyword, formatting এবং job description অনুযায়ী উন্নতির পরামর্শ দেবে।",
        example: "একটি job post দিয়ে CV check করলে কোন keyword বা skill যোগ করা উচিত তা দেখাবে।",
        features: [
          "Resume Upload & Parsing",
          "ATS Score Checker",
          "Keyword Optimization",
          "AI Rewrite Suggestions",
          "Professional CV Templates",
          "Job Description Matching",
          "Cover Letter Generator",
          "LinkedIn Profile Optimizer"
        ]
      },
      {
        name: "Handwritten Note Scanner",
        subtitle: "Notes to Searchable Text",
        icon: ScanText,
        phase: 3,
        tag: "OCR",
        description: "হাতে লেখা class note-এর ছবি থেকে text বের করে digital, searchable ও shareable note তৈরি করবে।",
        example: "Stack ও Queue-এর handwritten note-এর ছবি দিলে typed text এবং summary তৈরি করবে।",
        features: [
          "Camera & Photo Capture",
          "Bangla and English Handwriting OCR",
          "Auto Crop, Clean-up & Enhancement",
          "Searchable Digital Notes",
          "AI Note Summary",
          "Export to PDF",
          "Lecture Voice-to-Note",
          "Private Classmate Note Sharing"
        ]
      }
    ]
  },
  {
    id: "resources",
    number: "04",
    name: "Study Resource Hub",
    bangla: "স্টাডি রিসোর্স হাব",
    description: "Semester-wise notes, books, previous questions ও exam preparation-এর সম্পূর্ণ resource center।",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
    icon: Library,
    color: "pink",
    gradient: "from-pink-500 to-rose-600",
    glow: "bg-pink-500/20",
    features: [
      {
        name: "Semester-wise Notes",
        subtitle: "Academic Notes Library",
        icon: BookOpen,
        phase: 1,
        tag: "Resources",
        description: "Semester 1 থেকে 12 পর্যন্ত course-wise, chapter-wise notes এবং learning resources সাজিয়ে রাখবে।",
        example: "Semester 5 নির্বাচন করে Algorithms course-এর chapter notes ও senior notes download করতে পারবে।",
        features: [
          "Semester 1–12 Organization",
          "Course-wise PDF Notes",
          "Chapter-wise Notes",
          "Senior Student Notes",
          "AI Notes Summarizer",
          "Offline Download Mode",
          "Note Rating & Contributor Points",
          "Bookmarks & Highlights"
        ]
      },
      {
        name: "Book Recommendation",
        subtitle: "Smart Reading Guide",
        icon: BookMarked,
        phase: 2,
        tag: "Books",
        description: "Course, topic ও skill level অনুযায়ী উপযুক্ত textbook, reference book এবং free learning resources সাজেস্ট করবে।",
        example: "CSE 221 নির্বাচন করে Beginner, Intermediate অথবা Advanced level-এর বই খুঁজে পাবে।",
        features: [
          "Recommended Books by Course",
          "Beginner to Advanced Levels",
          "Reference Book Collection",
          "Free Legal E-books & Resources",
          "AI Book Recommendation",
          "Reading Progress Tracker",
          "Library Availability Check",
          "Wishlists & Shared Lists"
        ]
      },
      {
        name: "Midterm & Final Preparation",
        subtitle: "Exam Preparation Center",
        icon: CalendarDays,
        phase: 1,
        tag: "Exam Prep",
        description: "Midterm ও final পরীক্ষার জন্য previous questions, important topics এবং personalized study plan তৈরি করবে।",
        example: "Exam date দিলে প্রতিদিন কোন chapter পড়তে হবে তার একটি preparation plan দেখাবে।",
        features: [
          "Midterm Question Collection",
          "Final Exam Question Collection",
          "Previous Year Questions",
          "Important Topic Identification",
          "Chapter-wise Preparation Guide",
          "AI Day-by-day Study Plan",
          "Exam Countdown & Reminders",
          "Mock Exam Timer Mode"
        ]
      },
      {
        name: "Question Bank",
        subtitle: "Practice & Generate",
        icon: Library,
        phase: 2,
        tag: "Practice",
        description: "Course ও topic অনুযায়ী MCQ, short question, broad question এবং previous exam questions-এর collection।",
        example: "Data Structures থেকে ১০টি MCQ quiz দিয়ে সঙ্গে সঙ্গে result ও explanation পাবে।",
        features: [
          "Course-wise Questions",
          "Topic-wise Questions",
          "MCQ with Instant Checking",
          "Short Questions",
          "Broad / Descriptive Questions",
          "Previous Exam Questions",
          "AI Question Generator",
          "Timed Practice Tests"
        ]
      },
      {
        name: "Question Pattern Analysis",
        subtitle: "Exam Intelligence",
        icon: ChartNoAxesCombined,
        phase: 2,
        tag: "AI Analysis",
        description: "আগের বছরের প্রশ্ন বিশ্লেষণ করে কোন chapter থেকে বেশি প্রশ্ন আসে এবং কোন topic গুরুত্বপূর্ণ তা দেখাবে।",
        example: "গত ৮ বছরের প্রশ্ন বিশ্লেষণ করে কোন chapter থেকে বেশি marks এসেছে তা বুঝতে পারবে।",
        features: [
          "Previous Year Question Analysis",
          "Frequently Repeated Questions",
          "Chapter-wise Question Frequency",
          "Marks Distribution",
          "Midterm vs Final Pattern",
          "Important Topic Identification",
          "Predicted Questions with Probability",
          "Personal Weak-topic Advice"
        ]
      }
    ]
  }
];

const allFeatures = categories.flatMap((category) =>
  category.features.map((feature, index) => ({
    ...feature,
    category: category.name,
    categoryId: category.id,
    categoryGradient: category.gradient,
    categoryGlow: category.glow,
    number: String(
      categories
        .slice(0, categories.indexOf(category))
        .reduce((sum, item) => sum + item.features.length, 0) + index + 1
    ).padStart(2, "0")
  }))
);

const phases = [
  {
    number: "PHASE 01",
    title: "MVP — Core Demo",
    subtitle: "প্রথমে যে ফিচারগুলো তৈরি হবে",
    color: "from-cyan-400 to-blue-500",
    items: [
      "CampusIQ",
      "FindIt AI",
      "CareerDNA",
      "Academic Performance Tracker",
      "Semester-wise Notes",
      "Midterm & Final Preparation"
    ]
  },
  {
    number: "PHASE 02",
    title: "Growth — AI & Community",
    subtitle: "পরবর্তী ধাপে যুক্ত হবে",
    color: "from-purple-400 to-pink-500",
    items: [
      "PocketCampus",
      "SkillSwap",
      "PortfolioX",
      "InterviewX",
      "TutorConnect",
      "DocuMind",
      "Student Discussion Forum",
      "Resume & CV Intelligence",
      "Book Recommendation",
      "Question Bank",
      "Question Pattern Analysis"
    ]
  },
  {
    number: "PHASE 03",
    title: "Scale — Advanced",
    subtitle: "সম্পূর্ণ ecosystem সম্প্রসারণ",
    color: "from-emerald-400 to-cyan-500",
    items: [
      "UniRide",
      "StayMate",
      "ProjectHub",
      "TaskFlow AI",
      "Senior-Junior Connect",
      "Handwritten Note Scanner"
    ]
  }
];

const technologies = [
  { name: "Next.js", desc: "Frontend Framework", icon: Code2 },
  { name: "React", desc: "Interactive UI", icon: Layers },
  { name: "Tailwind CSS", desc: "Modern Styling", icon: Zap },
  { name: "Node.js", desc: "Backend Services", icon: Database },
  { name: "PostgreSQL", desc: "Database", icon: Database },
  { name: "Firebase", desc: "Authentication & Storage", icon: Cloud },
  { name: "AI / ML", desc: "Intelligent Features", icon: BrainCircuit },
  { name: "OCR", desc: "Text Recognition", icon: ScanText }
];

const faqs = [
  {
    q: "What is CampusVerse?",
    a: "CampusVerse is an AI-powered student ecosystem that aims to connect campus services, academic resources, career development and student communities in one platform."
  },
  {
    q: "How many features are planned?",
    a: "The proposal includes 23 complete features divided into four categories: Smart Campus Life, AI Career & Skill Development, Smart Learning & Academics and Study Resource Hub."
  },
  {
    q: "Will all features be available at launch?",
    a: "No. The development plan is divided into three phases. Phase 1 focuses on a working MVP, Phase 2 expands AI and community tools, and Phase 3 introduces advanced campus services."
  },
  {
    q: "Will the platform support Bangla?",
    a: "Bangla support is planned for relevant AI tools, including the campus assistant, document summaries, interview practice and handwriting recognition."
  },
  {
    q: "Can students use the platform on mobile?",
    a: "The website is fully responsive for desktop, tablet and mobile screens. Dedicated mobile app support can be added as the project grows."
  },
  {
    q: "Are the AI features already connected?",
    a: "The homepage currently presents the proposed features and their intended functionality. AI APIs, authentication, database and individual modules are structured for phased deployment."
  }
];

const heroHighlights = [
  {
    title: "২৩টি স্মার্ট মডিউল",
    desc: "ক্যাম্পাস গাইড, লস্ট অ্যান্ড ফাউন্ড, UniRide ও মেস খোঁজা।",
    icon: Sparkles,
    accent: "text-cyan-400"
  },
  {
    title: "AI ক্যারিয়ার ইঞ্জিন",
    desc: "CareerDNA, মক ইন্টারভিউ, রিজিউমি বিশ্লেষণ ও PortfolioX।",
    icon: BrainCircuit,
    accent: "text-purple-400"
  },
  {
    title: "একাডেমিক ও রিসোর্স হাব",
    desc: "সেমিস্টার নোটস, প্রশ্নব্যাংক, প্যাটার্ন অ্যানালাইসিস ও CGPA ট্র্যাকার।",
    icon: GraduationCap,
    accent: "text-blue-400"
  },
  {
    title: "স্মার্ট নোট ও বাজেট",
    desc: "হাতে লেখা নোট OCR, PDF সামারি ও স্টুডেন্ট খরচ হিসাব।",
    icon: ScanText,
    accent: "text-emerald-400"
  },
  {
    title: "SkillSwap ও মেন্টরশিপ",
    desc: "পিয়ার স্কিল বিনিময়, সিনিয়র-জুনিয়র কানেক্ট ও প্রশ্নোত্তর।",
    icon: Users,
    accent: "text-pink-400"
  },
  {
    title: "বাংলা ও ইংরেজি সাপোর্ট",
    desc: "সহজ ইন্টারফেস, ভয়েস অ্যাসিস্ট্যান্ট ও রেসপন্সিভ ড্যাশবোর্ড।",
    icon: Zap,
    accent: "text-amber-400"
  }
];

/* ----------------------------------
   3D INTERACTIVE TILT WRAPPER
---------------------------------- */

function Tilt3DCard({ children, className = "" }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 260, damping: 24 });
  const mouseYSpring = useSpring(y, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className={`h-full transition-shadow duration-300 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ----------------------------------
   SMALL COMPONENTS
---------------------------------- */

function SectionTitle({ label, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-xs font-semibold tracking-widest text-cyan-300 backdrop-blur-xl">
        <Sparkles size={14} />
        {label}
      </div>
      <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-sm leading-8 text-slate-400 sm:text-base">
        {description}
      </p>
    </motion.div>
  );
}

function FeatureCard({ feature, onOpen, index }) {
  const Icon = feature.icon;
  const isNew = feature.tag?.startsWith("New");

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
      className="h-full"
    >
      <Tilt3DCard>
        <button
          type="button"
          onClick={() => onOpen(feature)}
          className="group relative flex h-full min-h-[295px] w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#131d33]/90 to-[#0d1424]/95 p-6 text-left shadow-xl shadow-black/25 backdrop-blur-2xl transition-all duration-300 hover:border-cyan-400/40 hover:shadow-cyan-500/10"
        >
          {/* Ambient Glow */}
          <div
            className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full ${feature.categoryGlow} opacity-55 blur-[65px] transition duration-500 group-hover:opacity-100`}
          />

          {/* Top Row */}
          <div
            style={{ transform: "translateZ(20px)" }}
            className="relative flex w-full items-start justify-between"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.categoryGradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
            >
              <Icon size={26} />
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[10px] font-bold text-slate-300">
                {feature.phase === 1
                  ? "PHASE 01"
                  : feature.phase === 2
                  ? "PHASE 02"
                  : "PHASE 03"}
              </span>
              {isNew && (
                <span className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-slate-950">
                  NEW ADDED
                </span>
              )}
            </div>
          </div>

          {/* Content */}
          <div style={{ transform: "translateZ(14px)" }} className="relative mt-6">
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
              FEATURE {feature.number}
            </div>
            <h3 className="mt-2 text-xl font-bold text-white transition group-hover:text-cyan-200">
              {feature.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-cyan-300">
              {feature.subtitle}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              {feature.description}
            </p>
          </div>

          {/* Footer */}
          <div className="relative mt-auto flex w-full items-center justify-between border-t border-white/10 pt-5">
            <span className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-400">
              {feature.tag}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white transition group-hover:translate-x-0.5 group-hover:text-cyan-300">
              Explore Details <ArrowUpRight size={15} />
            </span>
          </div>
        </button>
      </Tilt3DCard>
    </motion.div>
  );
}

function FeatureModal({ feature, onClose }) {
  if (!feature) return null;

  const Icon = feature.icon;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.25 }}
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-[30px] border border-white/15 bg-[#101a2d] shadow-2xl"
      >
        <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${feature.categoryGradient}`} />
        <div className={`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full ${feature.categoryGlow} blur-[90px]`} />

        <div className="relative p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.categoryGradient} text-white shadow-lg`}>
                <Icon size={27} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                  FEATURE {feature.number} · {feature.tag}
                </span>
                <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
                  {feature.name}
                </h2>
                <p className="mt-1 text-sm text-slate-400">{feature.subtitle}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Close details"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-300">
              <Lightbulb size={15} /> What is this feature?
            </div>
            <p className="text-sm leading-8 text-slate-300">
              {feature.description}
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-purple-400/20 bg-purple-400/[0.06] p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-300">
              <MessageCircle size={15} /> Example Use Case
            </div>
            <p className="text-sm leading-7 text-slate-300">
              {feature.example}
            </p>
          </div>

          <div className="mt-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-white">What You Can Do</h3>
              <span className={`rounded-full bg-gradient-to-r ${feature.categoryGradient} px-3 py-1.5 text-[10px] font-bold text-white`}>
                {feature.phase === 1 ? "MVP · PHASE 1" : feature.phase === 2 ? "GROWTH · PHASE 2" : "SCALE · PHASE 3"}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {feature.features.map((item, index) => (
                <div key={item} className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${feature.categoryGradient} text-[10px] font-black text-white`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-xs leading-6 text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="text-xs text-slate-500">{feature.category}</span>
            <button
              onClick={onClose}
              className="rounded-xl bg-white px-5 py-3 text-xs font-bold text-slate-950 transition hover:bg-cyan-200"
            >
              Close Details
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ----------------------------------
   MAIN HOMEPAGE
---------------------------------- */

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [activeFaq, setActiveFaq] = useState(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  const filteredFeatures = useMemo(() => {
    const query = search.toLowerCase().trim();

    return allFeatures.filter((feature) => {
      const categoryMatch =
        activeCategory === "all" ||
        feature.categoryId === activeCategory;

      const searchMatch =
        !query ||
        feature.name.toLowerCase().includes(query) ||
        feature.subtitle.toLowerCase().includes(query) ||
        feature.description.toLowerCase().includes(query) ||
        feature.category.toLowerCase().includes(query) ||
        feature.features.some((item) => item.toLowerCase().includes(query));

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#060a14] text-white selection:bg-cyan-400/30">
         {/* <Navbar /> */}
      {/* TOP SCROLL PROGRESS LINE */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
      />

      {/* CLEAN AMBIENT GLOW BACKGROUND (WITHOUT GRID BOXES) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-cyan-500/12 blur-[140px]" />
        <div className="absolute right-0 top-1/4 h-[540px] w-[540px] rounded-full bg-purple-600/12 blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 h-[460px] w-[460px] rounded-full bg-blue-600/12 blur-[140px]" />
      </div>

      {/* =================================================================
          HEADER / HERO SECTION (3D ANIMATED SHOWCASE + REAL VISUALS)
      ================================================================== */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-300 backdrop-blur-xl">
              <Sparkles size={14} className="text-cyan-400" />
              <span>Team Byteslab · BUBT CSE 57 (Section 4)</span>
            </div>

            <h1 className="text-3xl font-black leading-[1.18] tracking-tight text-white sm:text-5xl">
              কেন আমরা{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                CampusVerse
              </span>{" "}
              সফটওয়্যারটি তৈরি করেছি?
            </h1>

            <p className="mt-5 text-sm leading-8 text-slate-300 sm:text-base">
              বিশ্ববিদ্যালয় জীবনে শিক্ষার্থীদের প্রতিদিনের একাডেমিক পড়াশোনা, ক্যাম্পাস তথ্য, নোট সংগ্রহ, খরচ ব্যবস্থাপনা এবং ক্যারিয়ার প্রস্তুতি—সবকিছু ভিন্ন ভিন্ন জায়গায় ছড়িয়ে থাকায় অনেক সময় নষ্ট হয়।{" "}
              <span className="font-semibold text-cyan-300">
                “Turning Ideas into Impact”
              </span>{" "}
              লক্ষ্য নিয়ে আমরা এমন একটি অল-ইন-ওয়ান AI স্টুডেন্ট ইকোসিস্টেম তৈরি করেছি, যেখানে একটি প্ল্যাটফর্মেই ক্যাম্পাস লাইফ থেকে শুরু করে জব প্রিপারেশন পর্যন্ত সব সমাধান মিলবে।
            </p>

            {/* HIGHLIGHTS BOX */}
            <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-2xl sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-300">
                  <Cpu size={16} /> এই সফটওয়্যারে যা যা করা হয়েছে
                </span>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300">
                  23 COMPLETE MODULES
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {heroHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 transition hover:border-cyan-400/30 hover:bg-white/[0.05]"
                    >
                      <Icon size={18} className={`mt-0.5 shrink-0 ${item.accent}`} />
                      <div>
                        <p className="text-xs font-bold text-white">{item.title}</p>
                        <p className="mt-0.5 text-[11px] leading-5 text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => goTo("features-section")}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition hover:scale-[1.03] hover:from-cyan-400 hover:to-blue-500"
              >
                সব ২৩টি ফিচার দেখুন <ArrowRight size={17} />
              </button>

              <button
                type="button"
                onClick={() => goTo("roadmap-section")}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm font-bold text-slate-200 backdrop-blur-xl transition hover:border-white/30 hover:bg-white/10"
              >
                ডেভেলপমেন্ট রোডম্যাপ
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 3D ORBITAL RINGS, FLOATING BADGES & REAL IMAGE SHOWCASE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-2xl py-6 [perspective:1400px]">
              {/* Ambient Glow & Rotating 3D Aura Rings Behind Image */}
              <div className="pointer-events-none absolute -inset-5 rounded-[40px] bg-gradient-to-r from-cyan-500/25 via-blue-600/20 to-purple-600/25 blur-2xl" />

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-6 hidden rounded-[44px] border border-dashed border-cyan-400/20 sm:block"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-10 hidden rounded-[52px] border border-purple-400/15 sm:block"
              />

              {/* 3D Floating & Interactive Tilt Container */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{
                  rotateY: -6,
                  rotateX: 5,
                  scale: 1.015,
                  transition: { duration: 0.35 }
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative overflow-hidden rounded-[28px] border border-cyan-400/35 bg-[#0d1527]/95 p-2.5 shadow-[0_30px_80px_-15px_rgba(6,182,212,0.4)] backdrop-blur-2xl"
              >
                {/* Top Browser/Showcase Header Bar */}
                <div className="mb-2.5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-[11px] font-bold tracking-wider text-cyan-300">
                    TEAM BYTESLAB · SOFTWARE SHOWCASE
                  </span>
                  <motion.span
                    animate={{ opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="rounded-md bg-cyan-500/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-200"
                  >
                    LIVE VISION
                  </motion.span>
                </div>

                {/* Main Real Image Showcase */}
                <div className="relative overflow-hidden rounded-2xl bg-[#070d1a]">
                  <img
                    src="/1.png"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85";
                    }}
                    alt="Team Byteslab - Software Showcase Team (BUBT CSE 57 Section 4)"
                    className="block h-auto max-h-[380px] w-full object-cover transition duration-500 hover:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070b16] via-[#070b16]/40 to-transparent" />
                </div>

                {/* Image Bottom Caption Strip */}
                <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-center">
                  <motion.div whileHover={{ y: -2 }} className="transition">
                    <div className="text-xs font-black text-emerald-400">PLAN</div>
                    <div className="text-[11px] text-slate-400">Project Strategy</div>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} className="border-x border-white/10 transition">
                    <div className="text-xs font-black text-cyan-400">BUILD</div>
                    <div className="text-[11px] text-slate-400">Full-Stack & AI</div>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} className="transition">
                    <div className="text-xs font-black text-purple-400">INNOVATE</div>
                    <div className="text-[11px] text-slate-400">UI/UX & System</div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Floating 3D Badge (Top Right) */}
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [-1, 1.5, -1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-3 top-1 hidden rounded-2xl border border-purple-400/35 bg-[#111a30]/95 px-4 py-2.5 shadow-xl backdrop-blur-xl sm:flex sm:items-center sm:gap-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 text-white">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white">23 AI Modules</div>
                  <div className="text-[10px] text-cyan-300">Built for Students</div>
                </div>
              </motion.div>

              {/* Floating 3D Badge (Bottom Left) */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [1, -1.5, 1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-1 -left-3 hidden rounded-2xl border border-cyan-400/35 bg-[#111a30]/95 px-4 py-2.5 shadow-xl backdrop-blur-xl sm:flex sm:items-center sm:gap-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white">
                  <BrainCircuit size={16} />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white">BUBT CSE 57 · Sec 4</div>
                  <div className="text-[10px] text-emerald-300">Smart Campus Vision</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* LIVE IMPACT STATS BAR */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-[#0e1628]/80 p-6 backdrop-blur-2xl sm:grid-cols-4"
        >
          {[
            { value: "23+", label: "Integrated AI Modules", color: "text-cyan-400" },
            { value: "04", label: "Core Campus Pillars", color: "text-purple-400" },
            { value: "100%", label: "Bangla & English AI", color: "text-emerald-400" },
            { value: "03", label: "Structured Rollout Phases", color: "text-blue-400" }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className={`text-2xl font-black sm:text-4xl ${stat.color}`}>{stat.value}</div>
              <div className="mt-1 text-xs font-medium text-slate-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* =================================================================
          CATEGORY OVERVIEW CARDS (WITH REAL IMAGES & 3D TILT)
      ================================================================== */}
      <section id="pillars-section" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          label="ECOSYSTEM PILLARS"
          title="চারটি মূল বিভাগে সাজানো সম্পূর্ণ প্ল্যাটফর্ম"
          description="ক্যাম্পাস জীবন থেকে শুরু করে পড়াশোনা, রিসোর্স ও ক্যারিয়ার গঠনের প্রতিটি ধাপকে আলাদা চারটি ক্যাটাগরিতে ভাগ করা হয়েছে।"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="h-full"
              >
                <Tilt3DCard>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.id);
                      goTo("features-section");
                    }}
                    className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#10182a]/90 text-left backdrop-blur-2xl transition hover:border-cyan-400/40"
                  >
                    {/* Real Image Banner */}
                    <div className="relative h-36 w-full overflow-hidden">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#10182a] via-[#10182a]/50 to-transparent" />
                      <div
                        className={`absolute bottom-3 left-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.gradient} text-white shadow-lg`}
                      >
                        <Icon size={21} />
                      </div>
                      <span className="absolute right-4 top-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-black tracking-widest text-white backdrop-blur-md">
                        {cat.number}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 pt-3">
                      <span className="text-xs font-semibold text-cyan-300">{cat.bangla}</span>
                      <h3 className="mt-1 text-lg font-bold text-white group-hover:text-cyan-200">
                        {cat.name}
                      </h3>
                      <p className="mt-3 text-xs leading-6 text-slate-400">
                        {cat.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold text-slate-300">
                        <span>{cat.features.length} Features</span>
                        <span className="inline-flex items-center gap-1 text-cyan-300">
                          Filter <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                  </button>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          ALL 23 FEATURES EXPLORER (SEARCH + FILTER + 3D GRID)
      ================================================================== */}
      <section id="features-section" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          label="FEATURE DIRECTORY"
          title="সকল ২৩টি ফিচার ও বিস্তারিত কার্যকারিতা"
          description="নতুন যুক্ত হওয়া UniRide, SkillSwap ও PortfolioX সহ প্রতিটি ফিচার কার্ডে ক্লিক করে বাস্তব উদাহরণ দেখুন।"
        />

        {/* SEARCH & CATEGORY FILTER BAR */}
        <div className="mb-10 flex flex-col gap-4 rounded-3xl border border-white/10 bg-[#10182a]/85 p-4 backdrop-blur-2xl lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                activeCategory === "all"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20"
                  : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10"
              }`}
            >
              All ({allFeatures.length})
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  activeCategory === cat.id
                    ? `bg-gradient-to-r ${cat.gradient} text-white shadow-lg`
                    : "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10"
                }`}
              >
                {cat.bangla} ({cat.features.length})
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ফিচার বা টপিক খুঁজুন (যেমন: UniRide, SkillSwap)..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.05] py-2.5 pl-10 pr-9 text-xs text-white placeholder-slate-400 outline-none transition focus:border-cyan-400/50 focus:bg-white/[0.08]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* FEATURE GRID */}
        {filteredFeatures.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFeatures.map((feature, index) => (
              <FeatureCard
                key={feature.name}
                feature={feature}
                index={index}
                onOpen={setSelectedFeature}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-[#10182a]/70 p-12 text-center backdrop-blur-xl">
            <p className="text-base font-bold text-white">কোনো ফিচার খুঁজে পাওয়া যায়নি</p>
            <p className="mt-2 text-xs text-slate-400">অন্য কোনো শব্দ দিয়ে সার্চ করুন অথবা ফিল্টার রিসেট করুন।</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearch("");
              }}
              className="mt-5 rounded-xl bg-cyan-500 px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-400"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* =================================================================
          REAL CAMPUS VISUAL EXPERIENCE GALLERY
      ================================================================== */}
      <section id="experience-section" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          label="REAL CAMPUS EXPERIENCE"
          title="বাস্তব ক্যাম্পাস জীবনের ডিজিটাল রূপান্তর"
          description="ক্লাসরুম, লাইব্রেরি, যাতায়াত এবং টিম কোলাবোরেশনের প্রতিটি মুহূর্তকে স্মার্ট প্রযুক্তির সাথে যুক্ত করা হয়েছে।"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "AI-Assisted Study & Research",
              subtitle: "DocuMind & Question Pattern Intelligence",
              image:
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
              badge: "Smart Academics"
            },
            {
              title: "Peer SkillSwap & Innovation",
              subtitle: "ProjectHub & PortfolioX Collaboration",
              image:
                "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
              badge: "Career & Community"
            },
            {
              title: "Connected Campus Mobility",
              subtitle: "UniRide Live Bus & CampusIQ Navigation",
              image:
                "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
              badge: "Smart Campus"
            }
          ].map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <Tilt3DCard>
                <div className="group relative h-80 overflow-hidden rounded-3xl border border-white/10 bg-[#10182a]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060a14] via-[#060a14]/45 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full border border-cyan-400/30 bg-black/55 px-3 py-1 text-[10px] font-bold text-cyan-300 backdrop-blur-md">
                    {card.badge}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-lg font-bold text-white">{card.title}</h3>
                    <p className="mt-1 text-xs text-slate-300">{card.subtitle}</p>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =================================================================
          DEVELOPMENT ROADMAP (3 PHASES)
      ================================================================== */}
      <section id="roadmap-section" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          label="IMPLEMENTATION ROADMAP"
          title="তিনটি ধাপে বাস্তবায়ন পরিকল্পনা"
          description="সম্পূর্ণ প্ল্যাটফর্মটি ধাপে ধাপে তৈরি করা হবে যাতে শুরু থেকেই কার্যকর MVP ব্যবহার করা যায়।"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {phases.map((phase, idx) => (
            <motion.div
              key={phase.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="h-full"
            >
              <Tilt3DCard>
                <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#10182a]/85 p-7 backdrop-blur-2xl">
                  <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${phase.color}`} />

                  <span className={`inline-block rounded-full bg-gradient-to-r ${phase.color} px-3.5 py-1 text-[10px] font-black tracking-widest text-slate-950`}>
                    {phase.number}
                  </span>

                  <h3 className="mt-4 text-2xl font-black text-white">{phase.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{phase.subtitle}</p>

                  <ul className="mt-6 space-y-3">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
                        <CheckCircle2 size={16} className="shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =================================================================
          TECHNOLOGY STACK
      ================================================================== */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          label="ARCHITECTURE & STACK"
          title="আধুনিক ও স্কেলেবল টেকনোলজি স্ট্যাক"
          description="দ্রুতগতির পারফরম্যান্স, রিয়েল-টাইম ডেটা এবং AI ইন্টিগ্রেশনের জন্য নির্বাচিত প্রযুক্তিসমূহ।"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {technologies.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#10182a]/85 p-5 backdrop-blur-xl transition hover:border-cyan-400/35 hover:bg-[#162138]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                  <Icon size={22} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{tech.name}</div>
                  <div className="text-xs text-slate-400">{tech.desc}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          FAQ SECTION
      ================================================================== */}
      <section id="faq-section" className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          label="FREQUENTLY ASKED QUESTIONS"
          title="সাধারণ জিজ্ঞাসা ও উত্তর"
          description="CampusVerse-এর পরিকল্পনা, ফিচার এবং ভবিষ্যৎ রোডম্যাপ সম্পর্কে প্রয়োজনীয় তথ্য।"
        />

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#10182a]/85 backdrop-blur-xl"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="text-sm font-bold text-white sm:text-base">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-cyan-300 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="border-t border-white/10 px-6 pb-6 pt-4 text-sm leading-7 text-slate-400">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          FOOTER
      ================================================================== */}
      <footer className="relative z-10 border-t border-white/10 bg-[#050811] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <div className="text-lg font-black tracking-tight text-white">
              Campus<span className="text-cyan-400">Verse</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              AI-Powered Unified Student Ecosystem & Smart Campus Platform
            </p>
          </div>
          <p className="text-xs text-slate-500">
            © 2026 Team Byteslab · BUBT CSE 57 (Section 4). All rights reserved.
          </p>
        </div>
      </footer>

      {/* FEATURE DETAILS MODAL */}
      <AnimatePresence>
        {selectedFeature && (
          <FeatureModal
            feature={selectedFeature}
            onClose={() => setSelectedFeature(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}