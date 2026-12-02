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
  Sparkles, GraduationCap, Building2, Wallet,
  House, Target, Mic, Rocket,
  Users, FileText, CalendarDays, ChartNoAxesCombined,
  MessageCircle, Network, BookOpen, Library,
  BrainCircuit, Layers, Zap, CheckCircle2,
  Code2, Database, Cloud, BookMarked, Lightbulb, Cpu, ShieldCheck,ClipboardList,
  Receipt, HelpCircle
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";

/* ----------------------------------
   DATA: 4 CORE MODULES & ALL FEATURES
---------------------------------- */

const categories = [
  {
    id: "campus",
    number: "MODULE 01",
    name: "Campus Life & Daily Utility",
    bangla: "স্মার্ট ক্যাম্পাস লাইফ",
    description: "প্রতিদিনের খরচ হিসাব, বিল স্প্লিট, হারানো জিনিস খোঁজা, হোস্টেল/মেস ফাইন্ডার এবং BUBT ইভেন্ট ম্যানেজমেন্ট সিস্টেম।",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    icon: Building2,
    color: "cyan",
    gradient: "from-cyan-500 to-blue-600",
    glow: "bg-cyan-500/20",
    features: [
      {
        name: "Easy Expense Tracker",
        subtitle: "Smart Student Budget & Daily Cost",
        icon: Wallet,
        phase: 1,
        tag: "Finance",
        description: "শিক্ষার্থীদের প্রতিদিনের নাশতা, যাতায়াত, বই ও টিউশন ফির খরচ সহজে ট্র্যাক এবং মাসিক বাজেট নিয়ন্ত্রণের স্মার্ট সিস্টেম।",
        example: "এই সপ্তাহে কত টাকা খরচ হয়েছে এবং মাসের বাকি দিনগুলোতে প্রতিদিন সর্বোচ্চ কত খরচ করা যাবে তা অটোমেটিক দেখাবে।",
        features: [
          "Daily Expense & Income Logging",
          "Category-wise Spending Analytics (Food, Transport, Study)",
          "Monthly Budget Alert & Limit Setter",
          "Semester Tuition Fee Installment Reminder",
          "Visual Expense Charts & Savings Goal"
        ]
      },
      {
        name: "Smart Bill Split",
        subtitle: "Group & Mess Bill Splitter",
        icon: Receipt,
        phase: 1,
        tag: "Utility",
        description: "বন্ধুদের সাথে রেস্টুরেন্ট বিল, ট্যুরের খরচ কিংবা মেসের বাজার ও ইউটিলিটি বিল ঝামেলা ছাড়াই সমানভাবে ভাগ করার টুল।",
        example: "ক্যাম্পাস ক্যান্টিনে ৫ বন্ধুর বিল ৮৫০ টাকা হলে কে কত টাকা দেবে এবং কার কাছে কত পাওনা আছে তা এক ক্লিকে হিসাব করবে।",
        features: [
          "Instant Group Bill Splitting",
          "Mess Meal & Utility Cost Calculator",
          "Who-Owes-Whom Debt Simplifier",
          "bKash / Nagad Payment Note Tracker",
          "Split History & Group Settlement"
        ]
      },
      {
        name: "BUBT Lost & Found",
        subtitle: "Campus Item Recovery Hub",
        icon: Search,
        phase: 1,
        tag: "AI Vision",
        description: "ক্যাম্পাস প্রাঙ্গণ, লাইব্রেরি বা ল্যাবে হারানো আইডি কার্ড, মানিব্যাগ, ডিভাইস বা বই দ্রুত খুঁজে পাওয়ার প্ল্যাটফর্ম।",
        example: "Annex-2 এর ৪০৩ নম্বর রুমে তোমার আইডি কার্ড বা ক্যালকুলেটর ফেলে আসলে ছবি ও লোকেশনসহ পোস্ট করে সহজেই ফিরে পাবে।",
        features: [
          "Lost & Found Item Reporting with Photo",
          "Building & Floor-wise Location Filter",
          "AI Visual & Keyword Item Matching",
          "Owner Verification before Handover",
          "Instant Campus Alert Notification"
        ]
      },
      {
        name: "Hostel & Mess Finder",
        subtitle: "Verified Student Accommodation",
        icon: House,
        phase: 1,
        tag: "Accommodation",
        description: "রূপনগর ও মিরপুর-২ ক্যাম্পাসের আশেপাশে বাজেট অনুযায়ী নিরাপদ হোস্টেল, মেস, সিট এবং রুমমেট খুঁজে পাওয়ার ব্যবস্থা।",
        example: "রূপনগর আবাসিক এলাকায় ৩,৫০০–৪,৫০০ টাকার মধ্যে ওয়াইফাই ও মিল সুবিধাসহ খালি সিট খুঁজে বের করা।",
        features: [
          "Rupnagar & Mirpur-2 Area Filter",
          "Seat Rent & Meal Cost Comparison",
          "Male & Female Separate Hostel Listings",
          "Roommate Matching by Department & Batch",
          "Direct Landlord / Seat Owner Contact"
        ]
      },
      {
        name: "BUBT Event Management System",
        subtitle: "Club Events, Seminars & Tech Fest",
        icon: CalendarDays,
        phase: 1,
        tag: "Campus Events",
        description: "BUBT-এর সকল ক্লাব প্রোগ্রাম, টেক ফেস্ট, সেমিনার, ওয়ার্কশপ ও কালচারাল ইভেন্টের রেজিস্ট্রেশন ও আপডেট এক জায়গায়।",
        example: "BUBT EEE Tech Fest বা CSE Programming Contest-এর রেজিস্ট্রেশন, সিডিউল ও ডিজিটাল পাস সরাসরি এখান থেকেই নেওয়া যাবে।",
        features: [
          "Centralized BUBT Club & Dept Event Feed",
          "One-Click Team & Solo Registration",
          "QR Code Digital Event Entry Pass",
          "Event Deadline & Schedule Reminders",
          "Certificate & Winner Archive"
        ]
      }
    ]
  },
  {
    id: "career",
    number: "MODULE 02",
    name: "AI Career & Team Builder",
    bangla: "AI ক্যারিয়ার ও স্কিল",
    description: "BUBT-এর সকল ডিপার্টমেন্টের জন্য AI ক্যারিয়ার পাথ, প্র্যাকটিস ইন্টারভিউ এবং প্রজেক্ট টিম ফাইন্ডার।",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    icon: Target,
    color: "purple",
    gradient: "from-purple-500 to-fuchsia-600",
    glow: "bg-purple-500/20",
    features: [
      {
        name: "AI Career Path (All BUBT Depts)",
        subtitle: "Department-wise Career Roadmap",
        icon: Target,
        phase: 1,
        tag: "AI Powered",
        description: "CSE, EEE, BBA, English, Law, Textile ও Economics সহ BUBT-এর সকল ডিপার্টমেন্টের শিক্ষার্থীদের জন্য পার্সোনালাইজড AI ক্যারিয়ার রোডম্যাপ।",
        example: "একজন CSE বা BBA শিক্ষার্থী নিজের আগ্রহ অনুযায়ী কোন স্কিল শিখবে, কী প্রজেক্ট করবে এবং কোন জব সেক্টরে যাবে তার ধাপে ধাপে গাইডলাইন।",
        features: [
          "All BUBT Departments Support (CSE, EEE, BBA, Law, Textile, Eng)",
          "AI Skill-Gap & Interest Assessment",
          "Semester-by-Semester Career Roadmap",
          "Industry-aligned Course & Tool Suggestions",
          "Internship & Job Role Matching"
        ]
      },
      {
        name: "AI Practice Interview",
        subtitle: "Mock Technical & HR Simulator",
        icon: Mic,
        phase: 2,
        tag: "AI Practice",
        description: "চাকরি বা ইন্টার্নশিপের আগে বাস্তব ইন্টারভিউয়ের অভিজ্ঞতা নিতে AI ইন্টারভিউয়ারের সাথে টেকনিক্যাল ও ভাইভা প্র্যাকটিস।",
        example: "Software Engineer বা Management Trainee পদের জন্য AI প্রশ্ন করবে, তোমার উত্তর বিশ্লেষণ করে ভুলগুলো শুধরে দেবে।",
        features: [
          "Department & Role-Specific Mock Interviews",
          "Technical, Viva & HR Question Bank",
          "Real-Time AI Answer Evaluation & Scoring",
          "Communication & Confidence Feedback",
          "Bangla & English Interview Practice Mode"
        ]
      },
      {
        name: "Project Team Finder",
        subtitle: "Hackathon & SDP Teammate Matcher",
        icon: Rocket,
        phase: 1,
        tag: "Collaboration",
        description: "Software Development Project (SDP), থিসিস, হ্যাকাথন বা রিসার্চের জন্য দক্ষ টিমমেট খুঁজে পাওয়ার স্মার্ট প্ল্যাটফর্ম।",
        example: "তোমার প্রজেক্টের জন্য একজন Frontend Developer ও একজন UI/UX Designer প্রয়োজন—স্কিল ফিল্টার করে সহজেই টিম গঠন করো।",
        features: [
          "Skill & Tech-Stack Based Teammate Search",
          "SDP, Thesis & Hackathon Team Recruitment",
          "Project Idea Pitch & Role Listing",
          "Cross-Department Collaboration (CSE + BBA + EEE)",
          "In-App Team Request & Profile Preview"
        ]
      }
    ]
  },
  {
    id: "academic",
    number: "MODULE 03",
    name: "Academic & Alumni Network",
    bangla: "একাডেমিক ও কমিউনিটি",
    description: "একাডেমিক ম্যানেজমেন্ট, পারফরম্যান্স অ্যানালাইসিস এবং স্টুডেন্ট-অ্যালামনাই কমিউনিটি ও মেন্টরশিপ নেটওয়ার্ক।",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
    icon: GraduationCap,
    color: "blue",
    gradient: "from-blue-500 to-indigo-600",
    glow: "bg-blue-500/20",
    features: [
      {
        name: "Academic Management",
        subtitle: "Routine, Attendance & Deadline Tracker",
        icon: ClipboardList,
        phase: 1,
        tag: "Management",
        description: "ক্লাস রুটিন, অ্যাসাইনমেন্ট ডেডলাইন, প্রেজেন্টেশন সিডিউল এবং ল্যাব রিপোর্ট জমা দেওয়ার সব তথ্য এক ড্যাশবোর্ডে।",
        example: "আগামীকাল কোন রুমে কয়টায় ক্লাস এবং কোন কোর্সের অ্যাসাইনমেন্ট জমা দেওয়ার শেষ সময়—তা অটোমেটিক রিমাইন্ডার দেবে।",
        features: [
          "Intake & Section-wise Class Routine",
          "Assignment, Quiz & Lab Deadline Alerts",
          "Attendance Percentage Calculator",
          "Course Outline & Faculty Office Hours",
          "CR Notice & Academic Announcement Board"
        ]
      },
      {
        name: "Performance Analysis",
        subtitle: "CGPA & Course Analytics Engine",
        icon: ChartNoAxesCombined,
        phase: 1,
        tag: "Analytics",
        description: "প্রতি সেমিস্টারের রেজাল্ট, মিডটার্ম মার্কস ও CGPA গ্রাফ বিশ্লেষণ করে কোন বিষয়ে বেশি গুরুত্ব দিতে হবে তা নির্ণয় করা।",
        example: "বর্তমান CGPA থেকে টার্গেট CGPA অর্জন করতে পরবর্তী সেমিস্টারে প্রতিটি কোর্সে কত গ্রেড পেতে হবে তা ক্যালকুলেট করবে।",
        features: [
          "BUBT Grading Scale CGPA Calculator",
          "Semester-wise GPA Progress Graph",
          "Weak Subject & Low-Mark Detection",
          "Target CGPA Simulator & Study Advice",
          "Midterm vs Final Performance Comparison"
        ]
      },
      {
        name: "Student-Alumni Community",
        subtitle: "BUBT Campus Social & Q&A Hub",
        icon: Users,
        phase: 2,
        tag: "Community",
        description: "বর্তমান শিক্ষার্থী এবং দেশ-বিদেশে কর্মরত BUBT অ্যালামনাইদের সাথে যুক্ত হওয়া, অভিজ্ঞতা শেয়ার ও একাডেমিক আলোচনার প্ল্যাটফর্ম।",
        example: "কোর্স সিলেকশন, থিসিস টপিক বা ইন্ডাস্ট্রি ট্রেন্ড নিয়ে সিনিয়র ও অ্যালামনাইদের প্রশ্ন করে সরাসরি পরামর্শ পাওয়া।",
        features: [
          "Department & Intake-wise Discussion Forum",
          "Verified BUBT Alumni Directory",
          "Academic & Career Q&A Thread",
          "Higher Study & Job Referral Updates",
          "Peer Knowledge Sharing & Upvote System"
        ]
      },
      {
        name: "Network & Mentorship",
        subtitle: "1-on-1 Senior & Alumni Guidance",
        icon: Network,
        phase: 2,
        tag: "Mentorship",
        description: "অভিজ্ঞ সিনিয়র ও অ্যালামনাই মেন্টরদের কাছ থেকে প্রোগ্রামিং, রিসার্চ, কর্পোরেট ক্যারিয়ার ও স্কিল ডেভেলপমেন্টে সরাসরি মেন্টরশিপ।",
        example: "AI/ML বা Software Engineering সেক্টরে কর্মরত একজন BUBT অ্যালামনাইয়ের সাথে সিভি রিভিউ বা গাইডলাইন সেশন বুক করা।",
        features: [
          "Domain-based Mentor Matching",
          "1-on-1 Mentorship Session Booking",
          "CV, Portfolio & Thesis Review Support",
          "Alumni Success Stories & Roadmap Talks",
          "Direct Professional Networking"
        ]
      }
    ]
  },
  {
    id: "resources",
    number: "MODULE 04",
    name: "BUBT Resource Hub & Exam AI",
    bangla: "রিসোর্স হাব ও Exam AI",
    description: "সকল ডিপার্টমেন্টের সেমিস্টার-ওয়াইজ নোট, লেকচার, বই, প্রিভিয়াস কোয়েশ্চেন এবং BUBT Exam AI Quiz ও Question Maker।",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
    icon: Library,
    color: "pink",
    gradient: "from-pink-500 to-rose-600",
    glow: "bg-pink-500/20",
    features: [
      {
        name: "Semester-wise Notes & Lectures",
        subtitle: "All Departments Organized Archive",
        icon: BookOpen,
        phase: 1,
        tag: "Resources",
        description: "BUBT-এর সকল ডিপার্টমেন্টের ১ম থেকে শেষ সেমিস্টার পর্যন্ত কোর্সভিত্তিক হ্যান্ডনোট, ফ্যাকাল্টি লেকচার স্লাইড ও শর্ট সাজেশন।",
        example: "CSE 3rd Semester সিলেক্ট করলে Data Structures বা Algorithms কোর্সের সব লেকচার শিট ও টপারদের নোট এক ক্লিকে ডাউনলোড করা যাবে।",
        features: [
          "All BUBT Departments & Semesters (1st–12th)",
          "Course Code-wise Lecture Slides & PDFs",
          "Verified Top-Scorer Handwritten Notes",
          "Chapter-wise Quick Revision Sheets",
          "Bookmark & Offline Reading Support"
        ]
      },
      {
        name: "E-Books & Reference Library",
        subtitle: "Course Textbooks & Guides",
        icon: BookMarked,
        phase: 1,
        tag: "Books",
        description: "প্রতিটি কোর্সের সিলেবাস অনুযায়ী প্রয়োজনীয় টেক্সটবুক, রেফারেন্স বই এবং সমাধান গাইডের ডিজিটাল সংগ্রহশালা।",
        example: "সিলেবাসের রেফারেন্স বই খুঁজতে আর ওয়েবসাইটে ঘুরতে হবে না—কোর্স কোড দিলেই মূল বইয়ের PDF পাওয়া যাবে।",
        features: [
          "Syllabus-Matched Course Textbooks",
          "Solution Manuals & Lab Guides",
          "Instant In-Browser PDF Reader",
          "Topic-wise Book Chapter Indexing",
          "Student Recommended Study Guides"
        ]
      },
      {
        name: "Previous Exam Question Bank",
        subtitle: "Midterm & Final Question Archive",
        icon: FileText,
        phase: 1,
        tag: "Question Bank",
        description: "বিগত সেমিস্টারগুলোর মিডটার্ম ও ফাইনাল পরীক্ষার প্রশ্নপত্র, সল্যুশন এবং রিপিটেড টপিক বিশ্লেষণের ভান্ডার।",
        example: "গত ৫ সেমিস্টারের ফাইনাল প্রশ্ন দেখে কোন অধ্যায় থেকে বারবার প্রশ্ন আসে তা সহজেই বুঝে নেওয়া যাবে।",
        features: [
          "Semester-wise Midterm & Final Questions",
          "Department & Course Code Filter",
          "Solved Previous Questions Archive",
          "Most Repeated Topic Highlighter",
          "Easy Print & PDF Download"
        ]
      },
      {
        name: "BUBT Exam AI (Quiz & Question Maker)",
        subtitle: "AI Self-Test & Custom Question Generator",
        icon: BrainCircuit,
        phase: 1,
        tag: "Exam AI",
        description: "যেকোনো লেকচার PDF বা টপিক আপলোড করলে AI অটোমেটিক BUBT পরীক্ষার প্যাটার্নে কুইজ, MCQ ও ব্রড কোয়েশ্চেন তৈরি করে পরীক্ষা নেবে।",
        example: "তোমার কোর্সের লেকচার স্লাইড দিয়ে বলবে 'মিডটার্মের জন্য ১০টি MCQ ও ৫টি সৃজনশীল প্রশ্ন দাও'—AI সাথে সাথে কুইজ নিয়ে রেজাল্ট ও ব্যাখ্যা দেবে।",
        features: [
          "Upload Lecture PDF/Notes to Generate Questions",
          "Interactive Timed MCQ & Short Quiz Mode",
          "BUBT Midterm & Final Pattern Question Maker",
          "Instant Answer Evaluation with Explanations",
          "Weak Topic Detection before Exam"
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
    title: "MVP — Core Campus & Exam AI",
    subtitle: "প্রাথমিক ধাপে লাইভ হওয়া মূল ফিচারসমূহ",
    color: "from-cyan-400 to-blue-500",
    items: [
      "Easy Expense Tracker & Bill Split",
      "BUBT Lost & Found & Hostel Finder",
      "BUBT Event Management System",
      "AI Career Path & Project Team Finder",
      "Academic Management & Performance Analysis",
      "Semester-wise Notes, Question Bank & BUBT Exam AI"
    ]
  },
  {
    number: "PHASE 02",
    title: "Growth — AI Interview & Mentorship",
    subtitle: "দ্বিতীয় ধাপে যুক্ত হওয়া অ্যাডভান্সড ফিচার",
    color: "from-purple-400 to-pink-500",
    items: [
      "AI Practice Interview Simulator",
      "Student-Alumni Community Forum",
      "1-on-1 Network & Mentorship Booking",
      "AI Question Pattern Prediction"
    ]
  },
  {
    number: "PHASE 03",
    title: "Scale — Full BUBT Ecosystem",
    subtitle: "সম্পূর্ণ ক্যাম্পাস অটোমেশন ও মোবাইল অ্যাপ",
    color: "from-emerald-400 to-cyan-500",
    items: [
      "Real-time Campus Shuttle & Notice Sync",
      "Alumni Job & Internship Portal",
      "AI Personalized Study Planner",
      "Dedicated Android & iOS Mobile App"
    ]
  }
];

const technologies = [
  { name: "Next.js", desc: "Full-Stack Web Framework", icon: Code2 },
  { name: "React", desc: "Interactive Component UI", icon: Layers },
  { name: "Tailwind CSS", desc: "Modern Responsive Design", icon: Zap },
  { name: "Framer Motion", desc: "3D & Smooth Animations", icon: Sparkles },
  { name: "Node.js", desc: "REST API & Backend", icon: Database },
  { name: "PostgreSQL", desc: "Relational Data Storage", icon: Database },
  { name: "Firebase", desc: "Auth & Cloud Storage", icon: Cloud },
  { name: "Generative AI", desc: "Exam AI & Career Engine", icon: BrainCircuit }
];

const faqs = [
  {
    q: "এই সফটওয়্যারটি কাদের জন্য তৈরি করা হয়েছে?",
    a: "এটি বিশেষভাবে BUBT-এর সকল ডিপার্টমেন্টের (CSE, EEE, BBA, Textile, Law, English, Economics) শিক্ষার্থীদের দৈনন্দিন ক্যাম্পাস লাইফ, একাডেমিক পড়াশোনা, রিসোর্স সংগ্রহ এবং ক্যারিয়ার প্রস্তুতি সহজ করার জন্য তৈরি করা হয়েছে।"
  },
  {
    q: "BUBT Exam AI কীভাবে কাজ করে?",
    a: "শিক্ষার্থীরা তাদের কোর্সের লেকচার স্লাইড, নোট PDF বা নির্দিষ্ট টপিক সিলেক্ট করলে AI স্বয়ংক্রিয়ভাবে MCQ কুইজ, শর্ট কোয়েশ্চেন ও সম্ভাব্য পরীক্ষার প্রশ্ন তৈরি করে এবং পরীক্ষা শেষে তাৎক্ষণিক ফলাফল ও ব্যাখ্যা দেয়।"
  },
  {
    q: "সকল ডিপার্টমেন্টের নোট ও প্রশ্ন কি পাওয়া যাবে?",
    a: "হ্যাঁ, Study Resource Hub মডিউলে BUBT-এর সকল ডিপার্টমেন্টের ১ম থেকে শেষ সেমিস্টার পর্যন্ত কোর্সভিত্তিক নোট, লেকচার স্লাইড, বই এবং বিগত বছরের মিডটার্ম ও ফাইনাল প্রশ্ন সাজানো থাকবে।"
  },
  {
    q: "ক্যারিয়ার ও প্রজেক্ট টিম ফাইন্ডার কীভাবে সাহায্য করবে?",
    a: "AI Career Path ডিপার্টমেন্ট অনুযায়ী জব রোডম্যাপ দেবে, Practice Interview মক ভাইভা নেবে এবং Project Team Finder-এর মাধ্যমে SDP, থিসিস বা হ্যাকাথনের জন্য দক্ষ টিমমেট খুঁজে পাওয়া যাবে।"
  }
];

const heroHighlights = [
  {
    title: "Module 1: Campus Life",
    desc: "Expense Tracker, Bill Split, Lost & Found, Hostel Finder ও BUBT Event System।",
    icon: Building2,
    accent: "text-cyan-400"
  },
  {
    title: "Module 2: AI Career",
    desc: "সকল ডিপার্টমেন্টের AI Career Path, Practice Interview ও Project Team Finder।",
    icon: Target,
    accent: "text-purple-400"
  },
  {
    title: "Module 3: Academic & Alumni",
    desc: "Academic Management, CGPA Analysis, Student-Alumni Community ও Mentorship।",
    icon: GraduationCap,
    accent: "text-blue-400"
  },
  {
    title: "Module 4: Resource & Exam AI",
    desc: "সেমিস্টার নোটস, বই, প্রিভিয়াস প্রশ্ন এবং BUBT Exam AI Quiz & Question Maker।",
    icon: BrainCircuit,
    accent: "text-pink-400"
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
            <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[10px] font-bold text-slate-300">
              {feature.tag}
            </span>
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
              {feature.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white transition group-hover:translate-x-0.5 group-hover:text-cyan-300">
              Details & Example <ArrowUpRight size={15} />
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
              <Lightbulb size={15} /> ফিচারটি কীভাবে কাজ করবে?
            </div>
            <p className="text-sm leading-8 text-slate-300">
              {feature.description}
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-purple-400/20 bg-purple-400/[0.06] p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-300">
              <MessageCircle size={15} /> বাস্তব উদাহরণ (Real Example)
            </div>
            <p className="text-sm leading-7 text-slate-300">
              {feature.example}
            </p>
          </div>

          <div className="mt-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-white">মূল সুবিধাসমূহ (Key Capabilities)</h3>
              <span className={`rounded-full bg-gradient-to-r ${feature.categoryGradient} px-3 py-1.5 text-[10px] font-bold text-white`}>
                {feature.category}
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
            <span className="text-xs text-slate-500">BUBT Smart Student Ecosystem</span>
            <button
              onClick={onClose}
              className="rounded-xl bg-white px-5 py-3 text-xs font-bold text-slate-950 transition hover:bg-cyan-200"
            >
              বন্ধ করুন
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

  // Interactive Live Demo State for BUBT Exam AI Preview
  const [demoSubject, setDemoSubject] = useState("CSE 221 · Algorithms");
  const [selectedOption, setSelectedOption] = useState(null);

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

      {/* AMBIENT ANIMATED GLOW ORBS */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-cyan-500 blur-[140px]"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.18, 0.12] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-0 top-1/4 h-[540px] w-[540px] rounded-full bg-purple-600 blur-[150px]"
        />
        <div className="absolute bottom-0 left-1/3 h-[460px] w-[460px] rounded-full bg-blue-600/12 blur-[140px]" />
      </div>

      {/* =================================================================
          HEADER / HERO SECTION (4 MODULES + 3D INTERACTIVE SHOWCASE)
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
              <span>BUBT Smart Student Ecosystem · 4 Core Modules</span>
            </div>

            <h1 className="text-3xl font-black leading-[1.18] tracking-tight text-white sm:text-5xl">
              ক্যাম্পাস লাইফ থেকে{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                AI Exam & Career
              </span>{" "}
              — সব এক প্ল্যাটফর্মে
            </h1>

            <p className="mt-5 text-sm leading-8 text-slate-300 sm:text-base">
              BUBT শিক্ষার্থীদের প্রতিদিনের খরচ হিসাব, বিল স্প্লিট, হোস্টেল খোঁজা ও ইভেন্ট ম্যানেজমেন্ট থেকে শুরু করে সকল ডিপার্টমেন্টের AI ক্যারিয়ার পাথ, অ্যালামনাই মেন্টরশিপ, সেমিস্টার নোটস এবং{" "}
              <span className="font-semibold text-cyan-300">
                BUBT Exam AI Quiz & Question Maker
              </span>{" "}
              নিয়ে তৈরি একটি পূর্ণাঙ্গ ওয়েব সফটওয়্যার।
            </p>

            {/* 4 MODULES HIGHLIGHTS BOX */}
            <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-2xl sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-300">
                  <Cpu size={16} /> ৪টি মূল মডিউলের সংক্ষিপ্ত বিবরণ
                </span>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300">
                  4 MODULES · 16 TOOLS
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {heroHighlights.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + index * 0.08 }}
                      whileHover={{ y: -2, scale: 1.01 }}
                      className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 transition hover:border-cyan-400/30 hover:bg-white/[0.05]"
                    >
                      <Icon size={18} className={`mt-0.5 shrink-0 ${item.accent}`} />
                      <div>
                        <p className="text-xs font-bold text-white">{item.title}</p>
                        <p className="mt-0.5 text-[11px] leading-5 text-slate-400">{item.desc}</p>
                      </div>
                    </motion.div>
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
                সব ফিচার এক্সপ্লোর করুন <ArrowRight size={17} />
              </button>

              <button
                type="button"
                onClick={() => goTo("exam-ai-demo")}
                className="inline-flex items-center gap-2 rounded-2xl border border-pink-400/30 bg-pink-500/10 px-6 py-3.5 text-sm font-bold text-pink-200 backdrop-blur-xl transition hover:border-pink-400/60 hover:bg-pink-500/20"
              >
                <BrainCircuit size={17} className="text-pink-400" /> BUBT Exam AI লাইভ ডেমো
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 3D ORBITAL SHOWCASE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-2xl py-6 [perspective:1400px]">
              {/* Ambient Glow & Rotating 3D Aura Rings */}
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
                {/* Top Browser Header Bar */}
                <div className="mb-2.5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-[11px] font-bold tracking-wider text-cyan-300">
                    BUBT SMART CAMPUS · UNIFIED PORTAL
                  </span>
                  <motion.span
                    animate={{ opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300"
                  >
                    ALL DEPTS
                  </motion.span>
                </div>

                {/* Main Image Showcase */}
                <div className="relative overflow-hidden rounded-2xl bg-[#070d1a]">
                  <img
                    src="/1.png"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85";
                    }}
                    alt="BUBT Smart Student Ecosystem"
                    className="block h-auto max-h-[360px] w-full object-cover transition duration-500 hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070b16] via-[#070b16]/40 to-transparent" />
                </div>

                {/* 4 Modules Quick Strip */}
                <div className="mt-2.5 grid grid-cols-4 gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-center">
                  <div>
                    <div className="text-[11px] font-black text-cyan-400">MOD 01</div>
                    <div className="text-[10px] text-slate-400">Campus Life</div>
                  </div>
                  <div className="border-l border-white/10">
                    <div className="text-[11px] font-black text-purple-400">MOD 02</div>
                    <div className="text-[10px] text-slate-400">AI Career</div>
                  </div>
                  <div className="border-l border-white/10">
                    <div className="text-[11px] font-black text-blue-400">MOD 03</div>
                    <div className="text-[10px] text-slate-400">Academic</div>
                  </div>
                  <div className="border-l border-white/10">
                    <div className="text-[11px] font-black text-pink-400">MOD 04</div>
                    <div className="text-[10px] text-slate-400">Exam AI Hub</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating 3D Badge (Top Right) */}
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [-1, 1.5, -1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-3 top-1 hidden rounded-2xl border border-pink-400/35 bg-[#111a30]/95 px-4 py-2.5 shadow-xl backdrop-blur-xl sm:flex sm:items-center sm:gap-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 text-white">
                  <BrainCircuit size={16} />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white">BUBT Exam AI</div>
                  <div className="text-[10px] text-pink-300">Quiz & Question Maker</div>
                </div>
              </motion.div>

              {/* Floating 3D Badge (Bottom Left) */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [1, -1.5, 1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-1 -left-3 hidden rounded-2xl border border-cyan-400/35 bg-[#111a30]/95 px-4 py-2.5 shadow-xl backdrop-blur-xl sm:flex sm:items-center sm:gap-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white">All BUBT Depts</div>
                  <div className="text-[10px] text-emerald-300">Notes, Books & Career</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* LIVE STATS BAR */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-[#0e1628]/80 p-6 backdrop-blur-2xl sm:grid-cols-4"
        >
          {[
            { value: "04", label: "Core Software Modules", color: "text-cyan-400" },
            { value: "16+", label: "Specialized Student Tools", color: "text-purple-400" },
            { value: "All Depts", label: "Semester Notes & AI Path", color: "text-emerald-400" },
            { value: "Exam AI", label: "Auto Quiz & Question Maker", color: "text-pink-400" }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className={`text-2xl font-black sm:text-3xl ${stat.color}`}>{stat.value}</div>
              <div className="mt-1 text-xs font-medium text-slate-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* =================================================================
          4 CORE MODULES OVERVIEW CARDS (3D TILT)
      ================================================================== */}
      <section id="pillars-section" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          label="4 CORE MODULES"
          title="চারটি মূল মডিউলে সাজানো সম্পূর্ণ সফটওয়্যার"
          description="প্রতিটি মডিউলে ক্লিক করলে নিচের ডিরেক্টরিতে শুধুমাত্র সেই মডিউলের ফিচারগুলো ফিল্টার হয়ে দেখাবে।"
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
                      <span className="absolute right-4 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-black tracking-widest text-white backdrop-blur-md">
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
                        <span>{cat.features.length} Core Tools</span>
                        <span className="inline-flex items-center gap-1 text-cyan-300">
                          Explore <ArrowUpRight size={14} />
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
          INTERACTIVE BUBT EXAM AI LIVE PREVIEW SECTION
      ================================================================== */}
      <section id="exam-ai-demo" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[32px] border border-pink-500/25 bg-gradient-to-br from-[#121a2f] via-[#0e1526] to-[#17112b] p-6 shadow-2xl sm:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/15 px-3.5 py-1.5 text-xs font-bold text-pink-300">
                <BrainCircuit size={15} /> MODULE 04 HIGHLIGHT · BUBT EXAM AI
              </div>
              <h2 className="mt-4 text-2xl font-black leading-snug text-white sm:text-4xl">
                লেকচার নোট থেকেই তৈরি হবে{" "}
                <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                  AI Quiz & Exam Question
                </span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                মিডটার্ম বা ফাইনাল পরীক্ষার আগে তোমার কোর্সের লেকচার স্লাইড, নোট বা প্রিভিয়াস কোয়েশ্চেন সিলেক্ট করলে{" "}
                <strong className="text-white">BUBT Exam AI</strong> সাথে সাথেই MCQ কুইজ ও সম্ভাব্য সৃজনশীল প্রশ্ন তৈরি করে তোমার প্রস্তুতি যাচাই করবে।
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["CSE 221 · Algorithms", "EEE 101 · Circuits", "BBA 203 · Marketing"].map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setDemoSubject(sub);
                      setSelectedOption(null);
                    }}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      demoSubject === sub
                        ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg"
                        : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Quiz Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-[#090e1a]/90 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                    <HelpCircle size={16} /> AI Generated Sample Quiz · {demoSubject}
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                    INSTANT CHECK
                  </span>
                </div>

                <p className="mt-5 text-sm font-bold text-white sm:text-base">
                  {demoSubject.startsWith("CSE")
                    ? "Q1. Dijkstra's Shortest Path Algorithm কোন ধরনের গ্রাফের ক্ষেত্রে সঠিক ফলাফল দিতে ব্যর্থ হয়?"
                    : demoSubject.startsWith("EEE")
                    ? "Q1. একটি আদর্শ ভোল্টেজ সোর্সের (Ideal Voltage Source) অভ্যন্তরীণ রোধ (Internal Resistance) কত?"
                    : "Q1. মার্কেটিং মিক্সের (4Ps of Marketing) অন্তর্ভুক্ত উপাদান কোনটি নয়?"}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {(demoSubject.startsWith("CSE")
                    ? [
                        { id: "A", text: "Directed Acyclic Graph", correct: false },
                        { id: "B", text: "Negative Weight Edge Graph", correct: true },
                        { id: "C", text: "Undirected Weighted Graph", correct: false },
                        { id: "D", text: "Connected Sparse Graph", correct: false }
                      ]
                    : demoSubject.startsWith("EEE")
                    ? [
                        { id: "A", text: "Zero (0 Ω)", correct: true },
                        { id: "B", text: "Infinite (∞ Ω)", correct: false },
                        { id: "C", text: "100 Ω", correct: false },
                        { id: "D", text: "Variable", correct: false }
                      ]
                    : [
                        { id: "A", text: "Product & Price", correct: false },
                        { id: "B", text: "Place & Promotion", correct: false },
                        { id: "C", text: "Production Cost", correct: true },
                        { id: "D", text: "সবগুলোই 4Ps এর অংশ", correct: false }
                      ]
                  ).map((opt) => {
                    const isPicked = selectedOption === opt.id;
                    let style = "border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40";
                    if (selectedOption) {
                      if (opt.correct) {
                        style = "border-emerald-400 bg-emerald-500/20 text-emerald-200";
                      } else if (isPicked && !opt.correct) {
                        style = "border-rose-400 bg-rose-500/20 text-rose-200";
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedOption(opt.id)}
                        className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left text-xs font-semibold transition ${style}`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10 font-black">
                          {opt.id}
                        </span>
                        <span>{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {selectedOption && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-2xl border border-cyan-400/25 bg-cyan-500/10 p-3.5 text-xs text-cyan-200"
                  >
                    <strong>AI Explanation:</strong> এভাবেই প্রতিটি অধ্যায়ের লেকচার থেকে আনলিমিটেড MCQ ও ব্রড কোয়েশ্চেন জেনারেট করে পরীক্ষার প্রস্তুতি নেওয়া যাবে।
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          ALL MODULES & FEATURES EXPLORER (SEARCH + FILTER + 3D GRID)
      ================================================================== */}
      <section id="features-section" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          label="COMPLETE FEATURE DIRECTORY"
          title="সবগুলো মডিউল ও ফিচারের বিস্তারিত তালিকা"
          description="যেকোনো কার্ডে ক্লিক করে ফিচারটির কাজ এবং ক্যাম্পাস জীবনের বাস্তব উদাহরণ দেখুন।"
        />

        {/* SEARCH & MODULE FILTER BAR */}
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
              All Modules ({allFeatures.length})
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
              placeholder="খুঁজুন (যেমন: Bill Split, Exam AI, Hostel)..."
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
            <p className="text-base font-bold text-white">কোনো ফিচার খুঁজে পাওয়া যায়নি</p>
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
          DEVELOPMENT ROADMAP (3 PHASES)
      ================================================================== */}
      <section id="roadmap-section" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          label="IMPLEMENTATION ROADMAP"
          title="তিনটি ধাপে ডেভেলপমেন্ট পরিকল্পনা"
          description="ধাপে ধাপে প্রতিটি মডিউল ও AI ফিচার যুক্ত করে একটি সম্পূর্ণ ক্যাম্পাস ইকোসিস্টেম গড়ে তোলা হয়েছে।"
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
          title="ব্যবহৃত আধুনিক টেকনোলজি স্ট্যাক"
          description="দ্রুতগতির পারফরম্যান্স, রিয়েল-টাইম ডেটা এবং AI ইন্টিগ্রেশনের জন্য নির্বাচিত প্রযুক্তিসমূহ।"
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
          description="সফটওয়্যারটির ৪টি মডিউল, BUBT Exam AI এবং ব্যবহারবিধি সম্পর্কে প্রয়োজনীয় তথ্য।"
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
              Campus<span className="text-cyan-400">Verse</span> · BUBT Edition
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Smart Campus Life, AI Career, Academic Network & BUBT Exam AI Resource Hub
            </p>
          </div>
          <p className="text-xs text-slate-500">
            © 2026 BUBT Smart Student Ecosystem. All rights reserved.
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