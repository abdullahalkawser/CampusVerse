import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home, Search, Building2, Utensils, Key, Users, Heart, Scale,
  LayoutDashboard, PlusCircle, Sun, Moon, Bell, MapPin, Star,
  ShieldCheck, Wifi, Zap, Droplets, ArrowUpDown, SlidersHorizontal,
  X, Check, ChevronRight, ChevronLeft, Phone, MessageCircle,
  Calendar, Clock, Share2, Flag, Calculator, Sparkles, Compass,
  Eye, Edit3, Trash2, CheckCircle2, AlertCircle, Menu, Grid,
  List, ExternalLink, GraduationCap, BedDouble, Bath, Info,
  TrendingUp, Award, HelpCircle, Send, Camera, RefreshCw, Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ============================================================================
// 1. RELIABLE UNSPLASH PHOTOGRAPHY & FALLBACKS
// ============================================================================
const FALLBACK_IMG = "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80";

const PHOTOS = {
  hero: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1400&q=85",
  rooms: [
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
  ],
  interiors: [
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80", // kitchen
    "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80", // study desk
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80", // bathroom
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80", // living room
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80", // apartment building
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"  // modern desk
  ],
  avatars: [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80"
  ]
};

// Reusable SafeImage component with fallback
function SafeImage({ src, alt, className = "", ...props }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMG);
  useEffect(() => {
    setImgSrc(src || FALLBACK_IMG);
  }, [src]);
  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (imgSrc !== FALLBACK_IMG) setImgSrc(FALLBACK_IMG);
      }}
      {...props}
    />
  );
}

// ============================================================================
// 2. DEMO DATA: LOCATIONS, 24 LISTINGS & 12 ROOMMATES
// ============================================================================
const LOCATIONS_DATA = [
  { name: "Rupnagar", distanceLabel: "~4 mins walk (Demo)", count: 8, tag: "Closest to Campus", desc: "Right beside BUBT permanent campus gates, ideal for early morning classes." },
  { name: "Mirpur-2", distanceLabel: "~10 mins walk (Demo)", count: 5, tag: "Most Popular", desc: "Vibrant student hub near Stadium & Commerce College with great food." },
  { name: "Mirpur-10", distanceLabel: "~12 mins rickshaw (Demo)", count: 3, tag: "Metro Connected", desc: "Direct MRT-6 metro access, coaching centers, and lively markets." },
  { name: "Pallabi", distanceLabel: "~8 mins rickshaw (Demo)", count: 3, tag: "Quiet & Affordable", desc: "Peaceful residential blocks with budget-friendly student messes." },
  { name: "Kazipara", distanceLabel: "~16 mins commute (Demo)", count: 2, tag: "Budget Friendly", desc: "Great shared flats and metro connectivity towards Farmgate." },
  { name: "Shewrapara", distanceLabel: "~18 mins commute (Demo)", count: 1, tag: "Sublet Hotspot", desc: "Well-connected apartments along Begum Rokeya Sarani." },
  { name: "Mirpur-11", distanceLabel: "~10 mins rickshaw (Demo)", count: 1, tag: "Family Blocks", desc: "Clean residential lanes with reliable utilities and markets." },
  { name: "Mirpur-12", distanceLabel: "~14 mins metro/bus (Demo)", count: 1, tag: "Spacious Flats", desc: "Modern apartment complexes with lift and generator backup." }
];

const INITIAL_LISTINGS = [
  // --- 6 HOSTELS ---
  {
    id: "lst-101",
    title: "Scholar's Haven Boys Hostel - Rupnagar Gate 2",
    type: "Hostel",
    location: "Rupnagar",
    address: "Road 14, House 22, Rupnagar R/A, Mirpur, Dhaka (Demo)",
    distance: "~3 mins walk from BUBT (Illustrative)",
    rent: 6500,
    advance: 6500,
    serviceCharge: 500,
    utilityCost: 800,
    gender: "Male",
    roomType: "Double",
    bathroom: "Attached",
    availableSeats: 3,
    totalSeats: 24,
    status: "Available",
    verified: true,
    featured: true,
    createdAt: "2026-11-25",
    availableFrom: "2026-12-01",
    rating: 4.9,
    reviewsCount: 38,
    popularity: 98,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "3 times hygienic home-style meals (Rice, Dal, Fish/Chicken/Egg & Bhorta). Optional monthly meal plan at ৳3,200/month.",
    houseRules: ["Gate closes at 11:00 PM (late pass for project/exam nights)", "Strictly no smoking inside rooms", "Maintain quiet study hours after 10:30 PM", "Valid BUBT Student ID required"],
    owner: { name: "Md. Shafiqul Islam", role: "Hostel Superintendent (Demo)", phone: "+880 1711-000101", responseTime: "Usually replies in 15 mins", verified: true },
    description: "Purpose-built modern student hostel located just a 3-minute walk from BUBT Permanent Campus. Features ergonomic study desks, high-speed 100 Mbps optical fiber Wi-Fi on every floor, IPS generator backup during load shedding, and purified RO drinking water.",
    images: [PHOTOS.rooms[0], PHOTOS.interiors[1], PHOTOS.interiors[0], PHOTOS.interiors[2]],
    reviews: [
      { id: "r1", author: "Tanvir Ahmed (CSE, Intake 48)", rating: 5, date: "2 weeks ago", comment: "Super close to BUBT! Never missed an 8:30 AM class since moving here. Wi-Fi is very stable for online contests." },
      { id: "r2", author: "Nayeem Hasan (BBA, Intake 50)", rating: 4.8, date: "1 month ago", comment: "Clean washrooms and supportive manager. Food quality is much better than typical messes." }
    ]
  },
  {
    id: "lst-102",
    title: "Noorjahan Female Student Residence",
    type: "Hostel",
    location: "Rupnagar",
    address: "Road 09, Plot 14, Rupnagar Residential Area, Dhaka (Demo)",
    distance: "~5 mins walk from BUBT (Illustrative)",
    rent: 7200,
    advance: 7200,
    serviceCharge: 600,
    utilityCost: 700,
    gender: "Female",
    roomType: "Double",
    bathroom: "Attached",
    availableSeats: 2,
    totalSeats: 30,
    status: "Available",
    verified: true,
    featured: true,
    createdAt: "2026-11-27",
    availableFrom: "2026-12-01",
    rating: 4.9,
    reviewsCount: 52,
    popularity: 99,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "Nutritious 3-time meals prepared by dedicated female cooks. Special Friday menu included in hostel package.",
    houseRules: ["24/7 Female warden & biometric entry", "Female guests allowed in lobby only till 7:00 PM", "Curfew at 9:30 PM with guardian notification system"],
    owner: { name: "Mrs. Farhana Yasmin", role: "Warden & Owner (Demo)", phone: "+880 1819-000102", responseTime: "Usually replies in 10 mins", verified: true },
    description: "Safe, secure, and peaceful female-only student residence in Rupnagar R/A. Equipped with CCTV surveillance, lift, full generator backup, rooftop drying area, and individual wardrobes with study tables.",
    images: [PHOTOS.rooms[1], PHOTOS.interiors[2], PHOTOS.interiors[3], PHOTOS.interiors[1]],
    reviews: [
      { id: "r3", author: "Sadia Afrin (CSE, Intake 49)", rating: 5, date: "5 days ago", comment: "Parents feel completely stress-free because of the security and female warden. Rooms are airy and bright." }
    ]
  },
  {
    id: "lst-103",
    title: "Mirpur-2 Executive Student Hostel",
    type: "Hostel",
    location: "Mirpur-2",
    address: "Block G, Road 4, Mirpur-2, Dhaka (Demo)",
    distance: "~10 mins walk from BUBT (Illustrative)",
    rent: 8500,
    advance: 8500,
    serviceCharge: 500,
    utilityCost: 900,
    gender: "Male",
    roomType: "Single",
    bathroom: "Attached",
    availableSeats: 1,
    totalSeats: 18,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-20",
    availableFrom: "2026-12-05",
    rating: 4.7,
    reviewsCount: 24,
    popularity: 88,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "Optional dining membership at ৳3,500/month or pay-per-meal token system.",
    houseRules: ["Single occupancy only", "No loud music after 10 PM", "1-month prior notice for seat cancellation"],
    owner: { name: "Engr. Kamrul Hasan", role: "Property Manager (Demo)", phone: "+880 1911-000103", responseTime: "Replies within 30 mins", verified: true },
    description: "Private single rooms designed for final-year thesis students and quiet learners. Includes orthopedic single bed, bookshelf, high-speed router per floor, and balcony.",
    images: [PHOTOS.rooms[2], PHOTOS.interiors[5], PHOTOS.interiors[4], PHOTOS.interiors[2]],
    reviews: [
      { id: "r4", author: "Rafiul Islam (EEE, Intake 47)", rating: 4.7, date: "3 weeks ago", comment: "Best option if you want privacy for thesis and coding without roommate distractions." }
    ]
  },
  {
    id: "lst-104",
    title: "Apanjan Girls Hostel - Pallabi Phase 1",
    type: "Hostel",
    location: "Pallabi",
    address: "Section 11, Block C, Pallabi, Mirpur (Demo)",
    distance: "~8 mins rickshaw from BUBT (Illustrative)",
    rent: 5500,
    advance: 5500,
    serviceCharge: 300,
    utilityCost: 600,
    gender: "Female",
    roomType: "Shared",
    bathroom: "Common",
    availableSeats: 4,
    totalSeats: 36,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-18",
    availableFrom: "2026-12-01",
    rating: 4.5,
    reviewsCount: 19,
    popularity: 82,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: true, security: true, generator: false },
    mealDetails: "Compulsory 2-time meal system (Lunch & Dinner) at ৳2,800/month.",
    houseRules: ["Gate closes at 9:30 PM", "Keep shared spaces tidy", "ID card mandatory"],
    owner: { name: "Salma Akter", role: "Hostel In-Charge (Demo)", phone: "+880 1611-000104", responseTime: "Replies within 1 hour", verified: true },
    description: "Affordable and friendly student hostel for BUBT female students in a serene Pallabi neighborhood. Easy rickshaw availability right outside the lane.",
    images: [PHOTOS.rooms[3], PHOTOS.interiors[0], PHOTOS.interiors[1], PHOTOS.rooms[5]],
    reviews: []
  },
  {
    id: "lst-105",
    title: "Campus Edge Boys Dormitory",
    type: "Hostel",
    location: "Rupnagar",
    address: "Road 18, House 7, Rupnagar, Mirpur (Demo)",
    distance: "~2 mins walk from BUBT (Illustrative)",
    rent: 4800,
    advance: 4800,
    serviceCharge: 300,
    utilityCost: 650,
    gender: "Male",
    roomType: "Shared",
    bathroom: "Common",
    availableSeats: 5,
    totalSeats: 40,
    status: "Available",
    verified: false,
    featured: false,
    createdAt: "2026-11-28",
    availableFrom: "2026-12-01",
    rating: 4.3,
    reviewsCount: 14,
    popularity: 79,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: true, security: false, generator: false },
    mealDetails: "Student-run dining committee with daily fresh bazaar.",
    houseRules: ["No smoking indoors", "Respect study environment", "Monthly rent due by the 7th"],
    owner: { name: "Abdul Karim", role: "Caretaker (Demo)", phone: "+880 1511-000105", responseTime: "Replies within 2 hours", verified: false },
    description: "Budget-friendly 3-bed shared hostel rooms right next to BUBT. Ideal for freshers looking for an active student community.",
    images: [PHOTOS.rooms[4], PHOTOS.interiors[1], PHOTOS.rooms[6], PHOTOS.interiors[0]],
    reviews: []
  },
  {
    id: "lst-106",
    title: "GreenView Premium Student Lodge",
    type: "Hostel",
    location: "Mirpur-10",
    address: "Senpara Parbata, Mirpur-10, Dhaka (Demo)",
    distance: "~12 mins rickshaw from BUBT (Illustrative)",
    rent: 7800,
    advance: 7800,
    serviceCharge: 500,
    utilityCost: 850,
    gender: "Male",
    roomType: "Double",
    bathroom: "Attached",
    availableSeats: 2,
    totalSeats: 20,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-15",
    availableFrom: "2026-12-10",
    rating: 4.6,
    reviewsCount: 21,
    popularity: 85,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "3 meals daily + evening tea snacks included in dining package.",
    houseRules: ["Biometric entry", "No overnight external guests", "Keep balcony clean"],
    owner: { name: "Tariqul Alam", role: "Managing Partner (Demo)", phone: "+880 1712-000106", responseTime: "Replies in 20 mins", verified: true },
    description: "Modern high-rise student lodge near Mirpur-10 Metro Station with rooftop hangout zone, high-speed Wi-Fi, and attached tiled bathrooms.",
    images: [PHOTOS.rooms[5], PHOTOS.interiors[4], PHOTOS.interiors[2], PHOTOS.interiors[3]],
    reviews: []
  },

  // --- 8 MESS LISTINGS ---
  {
    id: "lst-201",
    title: "BUBT CSE Boys Mess - 2 Seats Available",
    type: "Mess",
    location: "Rupnagar",
    address: "Road 11, House 31 (4th Floor), Rupnagar, Dhaka (Demo)",
    distance: "~4 mins walk from BUBT (Illustrative)",
    rent: 3400,
    advance: 3400,
    serviceCharge: 200,
    utilityCost: 750,
    gender: "Male",
    roomType: "Double",
    bathroom: "Attached",
    availableSeats: 2,
    totalSeats: 6,
    status: "Available",
    verified: true,
    featured: true,
    createdAt: "2026-11-29",
    availableFrom: "2026-12-01",
    rating: 4.8,
    reviewsCount: 16,
    popularity: 95,
    furnished: false,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: false, security: true, generator: false },
    mealDetails: "Self-managed BUBT student mess! Dedicated Khala cooks lunch & dinner. Average meal rate ~৳52/meal.",
    houseRules: ["BUBT students preferred", "Non-smoker room", "Shared bazar duty once a month", "No late-night loud gaming"],
    owner: { name: "Mahmudul Hasan (CSE 47)", role: "Mess Manager (Demo)", phone: "+880 1755-000201", responseTime: "Replies in 5 mins", verified: true },
    description: "Friendly, clean 3-room apartment shared by 6 BUBT CSE & EEE students. Looking for 2 studious roommates for a spacious south-facing master room with attached bath and balcony.",
    images: [PHOTOS.rooms[6], PHOTOS.interiors[0], PHOTOS.interiors[1], PHOTOS.interiors[3]],
    reviews: [
      { id: "r5", author: "Sabbir Hossain (CSE)", rating: 5, date: "1 week ago", comment: "Best mess environment around Rupnagar. Everyone is from BUBT so exam schedules match!" }
    ]
  },
  {
    id: "lst-202",
    title: "Mirpur-2 Clean Student Mess Seat (Master Bed)",
    type: "Mess",
    location: "Mirpur-2",
    address: "Block H, Road 2, Mirpur-2, Dhaka (Demo)",
    distance: "~9 mins walk from BUBT (Illustrative)",
    rent: 3800,
    advance: 3800,
    serviceCharge: 250,
    utilityCost: 800,
    gender: "Male",
    roomType: "Double",
    bathroom: "Attached",
    availableSeats: 1,
    totalSeats: 5,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-26",
    availableFrom: "2026-12-01",
    rating: 4.7,
    reviewsCount: 11,
    popularity: 87,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "2 meals daily cooked by experienced Khala. Friday special chicken/beef.",
    houseRules: ["Cleanliness is top priority", "Non-smoking flat", "Rent & utility by 5th of every month"],
    owner: { name: "Ashraful Alam (BBA 46)", role: "Senior Member (Demo)", phone: "+880 1822-000202", responseTime: "Replies in 15 mins", verified: true },
    description: "1 seat available in a sunlit master bedroom with attached washroom and balcony in a 5th-floor lift-equipped apartment near Mirpur-2 Love Road.",
    images: [PHOTOS.rooms[7], PHOTOS.interiors[3], PHOTOS.interiors[2], PHOTOS.interiors[0]],
    reviews: []
  },
  {
    id: "lst-203",
    title: "Budget Friendly Boys Mess - Pallabi",
    type: "Mess",
    location: "Pallabi",
    address: "Block D, Line 6, Pallabi, Mirpur (Demo)",
    distance: "~8 mins rickshaw from BUBT (Illustrative)",
    rent: 2800,
    advance: 2800,
    serviceCharge: 150,
    utilityCost: 600,
    gender: "Male",
    roomType: "Shared",
    bathroom: "Common",
    availableSeats: 3,
    totalSeats: 8,
    status: "Available",
    verified: false,
    featured: false,
    createdAt: "2026-11-24",
    availableFrom: "2026-12-01",
    rating: 4.4,
    reviewsCount: 9,
    popularity: 80,
    furnished: false,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: false, security: false, generator: false },
    mealDetails: "2 times meal (Lunch & Dinner). Very economical monthly meal cost (~৳2,400).",
    houseRules: ["Respect roommates", "Keep kitchen clean", "No outsiders after 10 PM"],
    owner: { name: "Mehedi Hasan", role: "Mess Coordinator (Demo)", phone: "+880 1633-000203", responseTime: "Replies in 40 mins", verified: false },
    description: "Super affordable student mess seats for students looking to keep total monthly living + meal expenses under ৳6,000.",
    images: [PHOTOS.rooms[8], PHOTOS.interiors[0], PHOTOS.rooms[9], PHOTOS.interiors[1]],
    reviews: []
  },
  {
    id: "lst-204",
    title: "Rupnagar Tin-Shed Duplex Student Mess",
    type: "Mess",
    location: "Rupnagar",
    address: "Road 21, Rupnagar Abashik, Mirpur (Demo)",
    distance: "~5 mins walk from BUBT (Illustrative)",
    rent: 3100,
    advance: 3100,
    serviceCharge: 150,
    utilityCost: 650,
    gender: "Male",
    roomType: "Double",
    bathroom: "Common",
    availableSeats: 2,
    totalSeats: 6,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-22",
    availableFrom: "2026-12-01",
    rating: 4.5,
    reviewsCount: 13,
    popularity: 84,
    furnished: false,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: false, security: true, generator: false },
    mealDetails: "Home-cooked meals twice a day with fresh vegetables from Rupnagar kitchen market.",
    houseRules: ["BUBT students only", "No smoking", "Shared cleaning roster"],
    owner: { name: "Rakibul Islam", role: "Flat In-charge (Demo)", phone: "+880 1744-000204", responseTime: "Replies in 20 mins", verified: true },
    description: "Cool, well-ventilated 2nd-floor concrete building in Rupnagar with open terrace access and 50 Mbps Wi-Fi.",
    images: [PHOTOS.rooms[9], PHOTOS.interiors[1], PHOTOS.interiors[0], PHOTOS.rooms[4]],
    reviews: []
  },
  {
    id: "lst-205",
    title: "Female Student Mess - Mirpur-2 Near Stadium",
    type: "Mess",
    location: "Mirpur-2",
    address: "Block C, Road 5, Mirpur-2, Dhaka (Demo)",
    distance: "~11 mins walk from BUBT (Illustrative)",
    rent: 4200,
    advance: 4200,
    serviceCharge: 300,
    utilityCost: 750,
    gender: "Female",
    roomType: "Double",
    bathroom: "Attached",
    availableSeats: 2,
    totalSeats: 5,
    status: "Available",
    verified: true,
    featured: true,
    createdAt: "2026-11-28",
    availableFrom: "2026-12-01",
    rating: 4.9,
    reviewsCount: 22,
    popularity: 93,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "Dedicated female cook prepares lunch and dinner. Clean filtered water.",
    houseRules: ["Female students only", "24/7 security guard in building", "No male visitors allowed"],
    owner: { name: "Nusrat Jahan (English Dept)", role: "Mess Manager (Demo)", phone: "+880 1855-000205", responseTime: "Replies in 10 mins", verified: true },
    description: "A cozy, family-like flat shared by 5 BUBT female students. Bed, mattress, and wardrobe are already provided in the room!",
    images: [PHOTOS.rooms[10], PHOTOS.interiors[3], PHOTOS.interiors[0], PHOTOS.interiors[2]],
    reviews: []
  },
  {
    id: "lst-206",
    title: "Kazipara Metro-Side Boys Mess Seat",
    type: "Mess",
    location: "Kazipara",
    address: "West Kazipara, Lane 3, Mirpur (Demo)",
    distance: "~16 mins commute to BUBT (Illustrative)",
    rent: 3200,
    advance: 3200,
    serviceCharge: 200,
    utilityCost: 700,
    gender: "Male",
    roomType: "Double",
    bathroom: "Common",
    availableSeats: 1,
    totalSeats: 6,
    status: "Available",
    verified: false,
    featured: false,
    createdAt: "2026-11-19",
    availableFrom: "2026-12-05",
    rating: 4.3,
    reviewsCount: 8,
    popularity: 74,
    furnished: false,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: false, security: false, generator: false },
    mealDetails: "2 meals daily, flexible meal off/on via mobile app sheet.",
    houseRules: ["Students or job holders", "Keep common bathroom clean"],
    owner: { name: "Jubayer Ahmed", role: "Manager (Demo)", phone: "+880 1966-000206", responseTime: "Replies in 1 hour", verified: false },
    description: "3-minute walk from Kazipara Metro Station. Easy bus/laguna/rickshaw connection to Rupnagar BUBT campus.",
    images: [PHOTOS.rooms[11], PHOTOS.interiors[0], PHOTOS.rooms[2], PHOTOS.interiors[1]],
    reviews: []
  },
  {
    id: "lst-207",
    title: "Mirpur-11 Block-C Student Mess (Single Room)",
    type: "Mess",
    location: "Mirpur-11",
    address: "Block C, Avenue 5, Mirpur-11, Dhaka (Demo)",
    distance: "~10 mins rickshaw from BUBT (Illustrative)",
    rent: 5200,
    advance: 5200,
    serviceCharge: 250,
    utilityCost: 800,
    gender: "Male",
    roomType: "Single",
    bathroom: "Common",
    availableSeats: 1,
    totalSeats: 4,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-21",
    availableFrom: "2026-12-01",
    rating: 4.6,
    reviewsCount: 15,
    popularity: 83,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: true, security: true, generator: false },
    mealDetails: "2 meals daily + morning breakfast option available.",
    houseRules: ["Quiet study atmosphere", "Non-smoker only"],
    owner: { name: "Fahim Shahriar", role: "Flat Leader (Demo)", phone: "+880 1777-000207", responseTime: "Replies in 25 mins", verified: true },
    description: "Private single room inside a 4-bedroom student mess flat. Comes with single cot, study table, and wall cabinet.",
    images: [PHOTOS.rooms[0], PHOTOS.interiors[5], PHOTOS.interiors[3], PHOTOS.interiors[0]],
    reviews: []
  },
  {
    id: "lst-208",
    title: "Rupnagar Road-7 Elite Boys Mess",
    type: "Mess",
    location: "Rupnagar",
    address: "Road 7, House 19, Rupnagar R/A, Dhaka (Demo)",
    distance: "~4 mins walk from BUBT (Illustrative)",
    rent: 4000,
    advance: 4000,
    serviceCharge: 300,
    utilityCost: 850,
    gender: "Male",
    roomType: "Double",
    bathroom: "Attached",
    availableSeats: 2,
    totalSeats: 6,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-27",
    availableFrom: "2026-12-01",
    rating: 4.8,
    reviewsCount: 19,
    popularity: 91,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "Quality 2-time meal with fridge and microwave access in kitchen.",
    houseRules: ["BUBT students only", "No smoking", "Pay utility bills on time"],
    owner: { name: "Tanvir Rahman (Textile 45)", role: "Manager (Demo)", phone: "+880 1888-000208", responseTime: "Replies in 10 mins", verified: true },
    description: "Newly tiled 6th-floor flat with lift, fridge, water filter, and 24/7 security guard. 4 minutes walking distance from BUBT gate.",
    images: [PHOTOS.rooms[2], PHOTOS.interiors[0], PHOTOS.interiors[2], PHOTOS.interiors[1]],
    reviews: []
  },

  // --- 5 SUBLETS ---
  {
    id: "lst-301",
    title: "Sunny Master Room Sublet in Family Flat - Rupnagar",
    type: "Sublet",
    location: "Rupnagar",
    address: "Road 15, House 10, Rupnagar R/A, Dhaka (Demo)",
    distance: "~3 mins walk from BUBT (Illustrative)",
    rent: 7500,
    advance: 7500,
    serviceCharge: 0,
    utilityCost: 500,
    gender: "Female",
    roomType: "Single",
    bathroom: "Attached",
    availableSeats: 1,
    totalSeats: 1,
    status: "Available",
    verified: true,
    featured: true,
    createdAt: "2026-11-29",
    availableFrom: "2026-12-01",
    rating: 4.9,
    reviewsCount: 14,
    popularity: 94,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "Home-cooked meals with the host family available at ৳3,000/month.",
    houseRules: ["Female student or female job holder only", "Respect family privacy", "No male guests"],
    owner: { name: "Mrs. Rowshan Ara", role: "Family Host (Demo)", phone: "+880 1713-000301", responseTime: "Replies in 15 mins", verified: true },
    description: "Spacious attached-bath master bedroom sublet inside a small, educated Bangladeshi family apartment right beside BUBT. Includes bed, wardrobe, study desk, and balcony.",
    images: [PHOTOS.rooms[1], PHOTOS.interiors[3], PHOTOS.interiors[2], PHOTOS.interiors[0]],
    reviews: [
      { id: "r6", author: "Tasnim Zara (Law, Intake 48)", rating: 5, date: "1 month ago", comment: "Aunty is so caring! Felt just like living at home during my semester finals." }
    ]
  },
  {
    id: "lst-302",
    title: "1 Room Sublet for Male Student - Mirpur-2",
    type: "Sublet",
    location: "Mirpur-2",
    address: "Block F, Road 3, Mirpur-2, Dhaka (Demo)",
    distance: "~10 mins walk from BUBT (Illustrative)",
    rent: 6800,
    advance: 6800,
    serviceCharge: 0,
    utilityCost: 600,
    gender: "Male",
    roomType: "Single",
    bathroom: "Common",
    availableSeats: 1,
    totalSeats: 1,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-23",
    availableFrom: "2026-12-01",
    rating: 4.6,
    reviewsCount: 9,
    popularity: 81,
    furnished: true,
    amenities: { wifi: true, meal: false, lift: false, electricity: true, water: true, furnished: true, security: true, generator: false },
    mealDetails: "Kitchen access for light cooking or nearby student dining hotels.",
    houseRules: ["Non-smoker male student", "Quiet lifestyle"],
    owner: { name: "Zahidul Islam", role: "Primary Tenant (Demo)", phone: "+880 1914-000302", responseTime: "Replies in 30 mins", verified: true },
    description: "Clean, furnished single room sublet in a quiet 2-bedroom flat shared with a senior BUBT graduate.",
    images: [PHOTOS.rooms[5], PHOTOS.interiors[5], PHOTOS.interiors[3], PHOTOS.interiors[1]],
    reviews: []
  },
  {
    id: "lst-303",
    title: "Shewrapara Metro Sublet Room (Female Only)",
    type: "Sublet",
    location: "Shewrapara",
    address: "East Shewrapara, Near Metro Station, Mirpur (Demo)",
    distance: "~18 mins commute to BUBT (Illustrative)",
    rent: 6200,
    advance: 6200,
    serviceCharge: 200,
    utilityCost: 500,
    gender: "Female",
    roomType: "Single",
    bathroom: "Attached",
    availableSeats: 1,
    totalSeats: 1,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-20",
    availableFrom: "2026-12-05",
    rating: 4.7,
    reviewsCount: 12,
    popularity: 85,
    furnished: false,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: false, security: true, generator: true },
    mealDetails: "Can join family meals or use kitchen.",
    houseRules: ["Female student only", "Gate closes at 10 PM"],
    owner: { name: "Shirin Sultana", role: "Host (Demo)", phone: "+880 1815-000303", responseTime: "Replies in 20 mins", verified: true },
    description: "Bright room with attached bath and South balcony in a modern lift-equipped family apartment.",
    images: [PHOTOS.rooms[10], PHOTOS.interiors[2], PHOTOS.interiors[3], PHOTOS.interiors[4]],
    reviews: []
  },
  {
    id: "lst-304",
    title: "Short-Term / Semester Sublet - Rupnagar",
    type: "Sublet",
    location: "Rupnagar",
    address: "Road 12, House 8, Rupnagar, Mirpur (Demo)",
    distance: "~4 mins walk from BUBT (Illustrative)",
    rent: 5800,
    advance: 5800,
    serviceCharge: 0,
    utilityCost: 550,
    gender: "Any",
    roomType: "Double",
    bathroom: "Common",
    availableSeats: 2,
    totalSeats: 2,
    status: "Available",
    verified: false,
    featured: false,
    createdAt: "2026-11-26",
    availableFrom: "2026-12-01",
    rating: 4.4,
    reviewsCount: 6,
    popularity: 76,
    furnished: true,
    amenities: { wifi: true, meal: false, lift: false, electricity: true, water: true, furnished: true, security: true, generator: false },
    mealDetails: "Full kitchen utensils available for self-cooking.",
    houseRules: ["Ideal for 2 friends taking together", "Keep flat neat"],
    owner: { name: "Imran Hossain", role: "Tenant (Demo)", phone: "+880 1616-000304", responseTime: "Replies in 45 mins", verified: false },
    description: "Subletting a large furnished room with 2 beds for 4-6 months while away on internship. Great for two classmates!",
    images: [PHOTOS.rooms[3], PHOTOS.interiors[0], PHOTOS.interiors[1], PHOTOS.rooms[7]],
    reviews: []
  },
  {
    id: "lst-305",
    title: "Kazipara Cozy Family Sublet Room",
    type: "Sublet",
    location: "Kazipara",
    address: "East Kazipara, Road 2, Dhaka (Demo)",
    distance: "~16 mins commute to BUBT (Illustrative)",
    rent: 5500,
    advance: 5500,
    serviceCharge: 0,
    utilityCost: 500,
    gender: "Female",
    roomType: "Single",
    bathroom: "Common",
    availableSeats: 1,
    totalSeats: 1,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-17",
    availableFrom: "2026-12-01",
    rating: 4.5,
    reviewsCount: 10,
    popularity: 78,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: true, security: true, generator: false },
    mealDetails: "Home-cooked meals available with family.",
    houseRules: ["Female student only", "No late night noise"],
    owner: { name: "Rehana Begum", role: "Homemaker (Demo)", phone: "+880 1717-000305", responseTime: "Replies in 30 mins", verified: true },
    description: "Peaceful, homelike environment with Wi-Fi, bed, and study table included.",
    images: [PHOTOS.rooms[8], PHOTOS.interiors[3], PHOTOS.interiors[1], PHOTOS.interiors[0]],
    reviews: []
  },

  // --- 5 SHARED FLATS ---
  {
    id: "lst-401",
    title: "Modern 3-BHK Student Shared Apartment - Rupnagar",
    type: "Flat Sharing",
    location: "Rupnagar",
    address: "Road 16, Plot 29, Rupnagar R/A, Dhaka (Demo)",
    distance: "~3 mins walk from BUBT (Illustrative)",
    rent: 9500,
    advance: 19000,
    serviceCharge: 600,
    utilityCost: 1100,
    gender: "Male",
    roomType: "Single",
    bathroom: "Attached",
    availableSeats: 2,
    totalSeats: 3,
    status: "Available",
    verified: true,
    featured: true,
    createdAt: "2026-11-29",
    availableFrom: "2026-12-01",
    rating: 4.9,
    reviewsCount: 27,
    popularity: 97,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "Shared fridge, gas stove, water purifier & hired cook for 2 meals/day.",
    houseRules: ["3 students total (1 per bedroom)", "BUBT students preferred", "Equal split of utilities & cook salary"],
    owner: { name: "Adnan Sami (CSE 46)", role: "Lead Flatmate (Demo)", phone: "+880 1718-000401", responseTime: "Replies in 10 mins", verified: true },
    description: "Luxury 1,450 sq ft 3-bedroom apartment just 3 minutes from BUBT. Each flatmate gets their own private bedroom! Includes drawing/dining lounge, 2 balconies, lift, and 24/7 security.",
    images: [PHOTOS.interiors[3], PHOTOS.rooms[0], PHOTOS.interiors[0], PHOTOS.interiors[4]],
    reviews: [
      { id: "r7", author: "Farhan Sadik (CSE)", rating: 5, date: "4 days ago", comment: "Living in a proper apartment right next to campus is unbeatable. Super clean and spacious." }
    ]
  },
  {
    id: "lst-402",
    title: "Spacious Female Shared Flat - Mirpur-2",
    type: "Flat Sharing",
    location: "Mirpur-2",
    address: "Block E, Road 6, Mirpur-2, Dhaka (Demo)",
    distance: "~9 mins walk from BUBT (Illustrative)",
    rent: 8800,
    advance: 17600,
    serviceCharge: 500,
    utilityCost: 950,
    gender: "Female",
    roomType: "Single",
    bathroom: "Attached",
    availableSeats: 1,
    totalSeats: 3,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-25",
    availableFrom: "2026-12-01",
    rating: 4.8,
    reviewsCount: 18,
    popularity: 90,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "Shared modern kitchen + Khala comes daily at noon.",
    houseRules: ["Female students only", "24/7 intercom & guard", "Clean common lounge"],
    owner: { name: "Maliha Tabassum (BBA 47)", role: "Flatmate Coordinator (Demo)", phone: "+880 1819-000402", responseTime: "Replies in 15 mins", verified: true },
    description: "Looking for 1 female flatmate to occupy the master bedroom with attached bath and private balcony in a sunlit 3-bedroom flat.",
    images: [PHOTOS.rooms[1], PHOTOS.interiors[3], PHOTOS.interiors[0], PHOTOS.interiors[2]],
    reviews: []
  },
  {
    id: "lst-403",
    title: "Mirpur-12 DOHS-Edge Luxury Shared Flat",
    type: "Flat Sharing",
    location: "Mirpur-12",
    address: "Block B, Mirpur-12 (Near Metro Station), Dhaka (Demo)",
    distance: "~14 mins metro/bus to BUBT (Illustrative)",
    rent: 11500,
    advance: 23000,
    serviceCharge: 800,
    utilityCost: 1200,
    gender: "Male",
    roomType: "Single",
    bathroom: "Attached",
    availableSeats: 1,
    totalSeats: 3,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-21",
    availableFrom: "2026-12-10",
    rating: 4.8,
    reviewsCount: 15,
    popularity: 86,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "Fully equipped kitchen with microwave, fridge & hired cook.",
    houseRules: ["Strictly non-smoking", "Respectful & tidy roommates"],
    owner: { name: "Rashedul Karim", role: "Apartment Owner (Demo)", phone: "+880 1720-000403", responseTime: "Replies in 25 mins", verified: true },
    description: "1,600 sq ft brand-new apartment with south-facing lake breeze, marble flooring, lift, generator, and private attached bath room.",
    images: [PHOTOS.interiors[4], PHOTOS.rooms[2], PHOTOS.interiors[3], PHOTOS.interiors[2]],
    reviews: []
  },
  {
    id: "lst-404",
    title: "Pallabi Budget 2-Bedroom Shared Flat (2 Seats)",
    type: "Flat Sharing",
    location: "Pallabi",
    address: "Section 12, Block A, Pallabi, Mirpur (Demo)",
    distance: "~9 mins rickshaw from BUBT (Illustrative)",
    rent: 5600,
    advance: 11200,
    serviceCharge: 300,
    utilityCost: 750,
    gender: "Male",
    roomType: "Double",
    bathroom: "Attached",
    availableSeats: 2,
    totalSeats: 4,
    status: "Available",
    verified: false,
    featured: false,
    createdAt: "2026-11-24",
    availableFrom: "2026-12-01",
    rating: 4.5,
    reviewsCount: 11,
    popularity: 82,
    furnished: false,
    amenities: { wifi: true, meal: true, lift: false, electricity: true, water: true, furnished: false, security: true, generator: false },
    mealDetails: "Self-managed cooking & meal system.",
    houseRules: ["BUBT students preferred", "Equal bill split"],
    owner: { name: "Shakil Mahmud", role: "Tenant (Demo)", phone: "+880 1521-000404", responseTime: "Replies in 40 mins", verified: false },
    description: "Affordable flat-sharing option where 4 students share a spacious 2-bedroom apartment with large dining space and rooftop access.",
    images: [PHOTOS.rooms[6], PHOTOS.interiors[0], PHOTOS.rooms[9], PHOTOS.interiors[1]],
    reviews: []
  },
  {
    id: "lst-405",
    title: "Rupnagar Corner Building 4-Bed Shared Flat",
    type: "Flat Sharing",
    location: "Rupnagar",
    address: "Road 10, House 4, Rupnagar, Mirpur (Demo)",
    distance: "~2 mins walk from BUBT (Illustrative)",
    rent: 8200,
    advance: 16400,
    serviceCharge: 500,
    utilityCost: 900,
    gender: "Female",
    roomType: "Single",
    bathroom: "Common",
    availableSeats: 1,
    totalSeats: 4,
    status: "Available",
    verified: true,
    featured: false,
    createdAt: "2026-11-28",
    availableFrom: "2026-12-01",
    rating: 4.7,
    reviewsCount: 20,
    popularity: 89,
    furnished: true,
    amenities: { wifi: true, meal: true, lift: true, electricity: true, water: true, furnished: true, security: true, generator: true },
    mealDetails: "Hired Khala cooks lunch & dinner; fridge & water filter available.",
    houseRules: ["Female BUBT students only", "24/7 security guard", "No male visitors"],
    owner: { name: "Fariha Noshin (CSE 48)", role: "Flat Coordinator (Demo)", phone: "+880 1822-000405", responseTime: "Replies in 12 mins", verified: true },
    description: "Private single room inside a cheerful 4-bedroom female student apartment right beside BUBT campus.",
    images: [PHOTOS.rooms[10], PHOTOS.interiors[1], PHOTOS.interiors[3], PHOTOS.interiors[0]],
    reviews: []
  }
];

const ROOMMATES_DATA = [
  {
    id: "rm-01",
    name: "Tariqul Islam",
    avatar: PHOTOS.avatars[1],
    university: "BUBT",
    department: "CSE",
    intake: "Intake 49",
    gender: "Male",
    budget: 5500,
    preferredLocation: "Rupnagar",
    roomType: "Double",
    lifestyle: "Studious & Quiet",
    cleanliness: "Very Neat",
    smoking: "Non-Smoker",
    sleepSchedule: "Early Bird (11 PM - 6:30 AM)",
    bio: "Looking for a clean, focused roommate near Rupnagar Gate 2. Into competitive programming and web dev.",
    interests: ["Coding", "Badminton", "Clean Space"]
  },
  {
    id: "rm-02",
    name: "Sadia Islam Mim",
    avatar: PHOTOS.avatars[0],
    university: "BUBT",
    department: "CSE",
    intake: "Intake 50",
    gender: "Female",
    budget: 7000,
    preferredLocation: "Rupnagar",
    roomType: "Double",
    lifestyle: "Balanced & Friendly",
    cleanliness: "Very Neat",
    smoking: "Non-Smoker",
    sleepSchedule: "Regular (12 AM - 7:30 AM)",
    bio: "Searching for a friendly female roommate for a 2-seat attached bath room in Rupnagar or Mirpur-2.",
    interests: ["UI Design", "Reading", "Cooking"]
  },
  {
    id: "rm-03",
    name: "Nafis Fuad",
    avatar: PHOTOS.avatars[3],
    university: "BUBT",
    department: "EEE",
    intake: "Intake 48",
    gender: "Male",
    budget: 4500,
    preferredLocation: "Mirpur-2",
    roomType: "Double",
    lifestyle: "Social & Active",
    cleanliness: "Moderate",
    smoking: "Non-Smoker",
    sleepSchedule: "Night Owl (1:30 AM - 8:30 AM)",
    bio: "Easygoing EEE student looking for a mess seat or shared flat around Mirpur-2 or Rupnagar.",
    interests: ["Cricket", "Robotics", "Gaming"]
  },
  {
    id: "rm-04",
    name: "Tasnim Tabassum",
    avatar: PHOTOS.avatars[2],
    university: "BUBT",
    department: "BBA",
    intake: "Intake 51",
    gender: "Female",
    budget: 8000,
    preferredLocation: "Mirpur-2",
    roomType: "Single",
    lifestyle: "Studious & Quiet",
    cleanliness: "Very Neat",
    smoking: "Non-Smoker",
    sleepSchedule: "Early Bird (11 PM - 6:30 AM)",
    bio: "Looking for a private room inside a safe female shared flat or family sublet near Mirpur-2.",
    interests: ["Debate", "Journaling", "Photography"]
  },
  {
    id: "rm-05",
    name: "Mehedi Hasan Rony",
    avatar: PHOTOS.avatars[5],
    university: "BUBT",
    department: "Textile",
    intake: "Intake 47",
    gender: "Male",
    budget: 3800,
    preferredLocation: "Pallabi",
    roomType: "Shared",
    lifestyle: "Balanced & Friendly",
    cleanliness: "Moderate",
    smoking: "Non-Smoker",
    sleepSchedule: "Regular (12 AM - 7:30 AM)",
    bio: "Budget-conscious student seeking a peaceful mess seat in Pallabi or Rupnagar with good meal management.",
    interests: ["Football", "Music", "Travel"]
  },
  {
    id: "rm-06",
    name: "Fariha Rahman",
    avatar: PHOTOS.avatars[4],
    university: "BUBT",
    department: "English",
    intake: "Intake 49",
    gender: "Female",
    budget: 6500,
    preferredLocation: "Rupnagar",
    roomType: "Double",
    lifestyle: "Studious & Quiet",
    cleanliness: "Very Neat",
    smoking: "Non-Smoker",
    sleepSchedule: "Regular (12 AM - 7:30 AM)",
    bio: "Love quiet mornings, books, and an organized room. Looking for a compatible female roommate.",
    interests: ["Literature", "Coffee", "Art"]
  },
  {
    id: "rm-07",
    name: "Ariful Islam",
    avatar: PHOTOS.avatars[7],
    university: "BUBT",
    department: "CSE",
    intake: "Intake 46",
    gender: "Male",
    budget: 9000,
    preferredLocation: "Rupnagar",
    roomType: "Single",
    lifestyle: "Night Owl & Tech",
    cleanliness: "Very Neat",
    smoking: "Non-Smoker",
    sleepSchedule: "Night Owl (1:30 AM - 8:30 AM)",
    bio: "Final year thesis & part-time remote developer. Want to team up with 2 others to rent a 3-BHK flat in Rupnagar.",
    interests: ["Full-Stack Dev", "Tech", "Fitness"]
  },
  {
    id: "rm-08",
    name: "Nusrat Jahan Shila",
    avatar: PHOTOS.avatars[6],
    university: "BUBT",
    department: "Law",
    intake: "Intake 50",
    gender: "Female",
    budget: 6000,
    preferredLocation: "Mirpur-10",
    roomType: "Double",
    lifestyle: "Balanced & Friendly",
    cleanliness: "Very Neat",
    smoking: "Non-Smoker",
    sleepSchedule: "Early Bird (11 PM - 6:30 AM)",
    bio: "Looking for a clean female hostel or flat-share close to Mirpur-10 metro or Rupnagar.",
    interests: ["Moot Court", "Movies", "Baking"]
  },
  {
    id: "rm-09",
    name: "Sajidul Karim",
    avatar: PHOTOS.avatars[9],
    university: "BUBT",
    department: "BBA",
    intake: "Intake 48",
    gender: "Male",
    budget: 5000,
    preferredLocation: "Mirpur-10",
    roomType: "Double",
    lifestyle: "Social & Active",
    cleanliness: "Moderate",
    smoking: "Non-Smoker",
    sleepSchedule: "Regular (12 AM - 7:30 AM)",
    bio: "Friendly BBA major looking for a roommate in Mirpur-10 or Mirpur-2 with easy commute to BUBT.",
    interests: ["Business Club", "Cycling", "Foodie"]
  },
  {
    id: "rm-10",
    name: "Jannatul Ferdous",
    avatar: PHOTOS.avatars[8],
    university: "BUBT",
    department: "CSE",
    intake: "Intake 52",
    gender: "Female",
    budget: 7200,
    preferredLocation: "Rupnagar",
    roomType: "Double",
    lifestyle: "Studious & Quiet",
    cleanliness: "Very Neat",
    smoking: "Non-Smoker",
    sleepSchedule: "Early Bird (11 PM - 6:30 AM)",
    bio: "Incoming CSE fresher looking for a supportive senior or classmate roommate near BUBT campus.",
    interests: ["Math", "Drawing", "Badminton"]
  },
  {
    id: "rm-11",
    name: "Rashedul Alam",
    avatar: PHOTOS.avatars[11],
    university: "BUBT",
    department: "EEE",
    intake: "Intake 50",
    gender: "Male",
    budget: 4200,
    preferredLocation: "Kazipara",
    roomType: "Double",
    lifestyle: "Balanced & Friendly",
    cleanliness: "Moderate",
    smoking: "Non-Smoker",
    sleepSchedule: "Regular (12 AM - 7:30 AM)",
    bio: "Looking for a student mess seat near Kazipara or Pallabi with fast internet.",
    interests: ["Electronics", "Chess", "Cricket"]
  },
  {
    id: "rm-12",
    name: "Maliha Chowdhury",
    avatar: PHOTOS.avatars[10],
    university: "BUBT",
    department: "Economics",
    intake: "Intake 49",
    gender: "Female",
    budget: 8500,
    preferredLocation: "Mirpur-2",
    roomType: "Single",
    lifestyle: "Studious & Quiet",
    cleanliness: "Very Neat",
    smoking: "Non-Smoker",
    sleepSchedule: "Regular (12 AM - 7:30 AM)",
    bio: "Prefer a sunlit single room in a peaceful female flat in Mirpur-2 or Rupnagar.",
    interests: ["Data Analysis", "Yoga", "Cooking"]
  }
];

const INITIAL_NOTIFICATIONS = [
  { id: "n1", title: "New Rupnagar Hostel Seats", desc: "Scholar's Haven Boys Hostel updated 3 available seats for December.", time: "10 mins ago", read: false, link: "/listing/lst-101" },
  { id: "n2", title: "Roommate Match Found (94%)", desc: "Tariqul Islam (CSE 49) matches your budget & Rupnagar preference.", time: "1 hour ago", read: false, link: "/roommates" },
  { id: "n3", title: "Welcome to BUBT StayFinder", desc: "Explore verified demo hostels, messes, sublets & shared flats near campus.", time: "1 day ago", read: true, link: "/explore" }
];

// ============================================================================
// 3. SMART MATCHING ALGORITHM (CLIENT-SIDE DEMO)
// ============================================================================
function calculateRoommateMatch(roommate, prefs) {
  let score = 45; // base compatibility
  const reasons = [];

  // 1. Gender match
  if (prefs.gender !== "Any" && roommate.gender === prefs.gender) {
    score += 15;
    reasons.push(`Matches ${prefs.gender} preference`);
  } else if (prefs.gender === "Any") {
    score += 10;
  } else {
    score -= 25;
  }

  // 2. Location match
  if (prefs.location === "Any" || roommate.preferredLocation === prefs.location) {
    score += 16;
    reasons.push(`Prefers ${roommate.preferredLocation}`);
  }

  // 3. Budget proximity
  const budgetDiff = Math.abs(roommate.budget - prefs.maxBudget);
  if (roommate.budget <= prefs.maxBudget) {
    score += 12;
    reasons.push(`Within ৳${prefs.maxBudget.toLocaleString()} budget`);
  } else if (budgetDiff <= 1200) {
    score += 5;
    reasons.push("Close to target budget");
  }

  // 4. Room type
  if (prefs.roomType === "Any" || roommate.roomType === prefs.roomType) {
    score += 7;
    reasons.push(`${roommate.roomType} room preference`);
  }

  // 5. Lifestyle
  if (prefs.lifestyle === "Any" || roommate.lifestyle.toLowerCase().includes(prefs.lifestyle.toLowerCase())) {
    score += 5;
    reasons.push(`${roommate.lifestyle} lifestyle`);
  }

  const finalScore = Math.max(42, Math.min(99, score));
  if (reasons.length === 0) reasons.push("Fellow BUBT student community member");
  return { score: finalScore, reasons: reasons.slice(0, 3) };
}

// ============================================================================
// 4. REUSABLE UI COMPONENTS (CARDS, MODALS, TOAST, BADGES)
// ============================================================================
function ListingCard({
  listing,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onNavigate,
  viewMode = "grid"
}) {
  const isBooked = listing.status === "Fully Booked";

  if (viewMode === "list") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="group relative flex flex-col md:flex-row bg-white dark:bg-[#111C3A] border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500/40 transition-all duration-300"
      >
        {/* Image */}
        <div
          onClick={() => onNavigate(`/listing/${listing.id}`)}
          className="relative md:w-80 h-56 md:h-auto shrink-0 cursor-pointer overflow-hidden"
        >
          <SafeImage
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-600 text-white shadow">
              {listing.type}
            </span>
            {listing.verified && (
              <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/95 text-white flex items-center gap-1 shadow">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified Demo
              </span>
            )}
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
            <span className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg">
              <Camera className="w-3.5 h-3.5" /> {listing.images.length} Photos
            </span>
            <span className={`px-2.5 py-1 rounded-lg font-semibold ${isBooked ? 'bg-rose-600' : 'bg-cyan-500/90 text-slate-950'}`}>
              {isBooked ? "Fully Booked" : `${listing.availableSeats} Seat${listing.availableSeats > 1 ? 's' : ''} Left`}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-cyan-400 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{listing.location}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500 dark:text-slate-400">{listing.distance}</span>
                </div>
                <h3
                  onClick={() => onNavigate(`/listing/${listing.id}`)}
                  className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  {listing.title}
                </h3>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => onToggleCompare(listing.id)}
                  title="Compare Property"
                  className={`p-2 rounded-xl border transition-all ${
                    isCompared
                      ? "bg-violet-600 text-white border-violet-600"
                      : "bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-violet-500"
                  }`}
                >
                  <Scale className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onToggleFavorite(listing.id)}
                  title="Save to Favorites"
                  className={`p-2 rounded-xl border transition-all ${
                    isFavorite
                      ? "bg-rose-500 text-white border-rose-500"
                      : "bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-500"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                {listing.gender}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                {listing.roomType} Room
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                {listing.bathroom} Bath
              </span>
              {listing.amenities.wifi && (
                <span className="px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center gap-1">
                  <Wifi className="w-3 h-3" /> Wi-Fi
                </span>
              )}
              {listing.amenities.meal && (
                <span className="px-2 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Utensils className="w-3 h-3" /> Meal
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  ৳{listing.rent.toLocaleString()}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">/ month</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                <span className="flex items-center gap-1 text-amber-500 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-current" /> {listing.rating}
                </span>
                <span>({listing.reviewsCount} reviews)</span>
                <span>•</span>
                <span className="text-emerald-600 dark:text-emerald-400">{listing.owner.responseTime}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate(`/listing/${listing.id}`)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold shadow-md shadow-blue-600/20 flex items-center gap-1.5 transition-all"
            >
              View Details <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // GRID VIEW
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col bg-white dark:bg-[#111C3A] border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-950/10 dark:hover:shadow-blue-950/40 hover:border-blue-500/40 transition-all duration-300"
    >
      {/* Photo Header */}
      <div className="relative h-52 overflow-hidden">
        <SafeImage
          src={listing.images[0]}
          alt={listing.title}
          onClick={() => onNavigate(`/listing/${listing.id}`)}
          className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
        />
        <div
          onClick={() => onNavigate(`/listing/${listing.id}`)}
          className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent cursor-pointer"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-600/95 text-white backdrop-blur-sm shadow">
            {listing.type}
          </span>
          {listing.verified && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/95 text-white flex items-center gap-1 backdrop-blur-sm shadow">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Demo
            </span>
          )}
        </div>

        {/* Top Right Actions */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(listing.id);
            }}
            title="Add to Compare"
            className={`p-2 rounded-full backdrop-blur-md transition-all shadow ${
              isCompared
                ? "bg-violet-600 text-white"
                : "bg-white/85 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-violet-600 hover:text-white"
            }`}
          >
            <Scale className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(listing.id);
            }}
            title="Save Listing"
            className={`p-2 rounded-full backdrop-blur-md transition-all shadow ${
              isFavorite
                ? "bg-rose-500 text-white"
                : "bg-white/85 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-rose-500 hover:text-white"
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Bottom Overlay Info */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs pointer-events-none">
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-md text-white font-medium">
            <Camera className="w-3.5 h-3.5 text-cyan-400" /> {listing.images.length}
          </span>
          <span
            className={`px-2.5 py-1 rounded-lg font-bold shadow ${
              isBooked
                ? "bg-rose-600 text-white"
                : "bg-cyan-400 text-slate-950"
            }`}
          >
            {isBooked ? "Fully Booked" : `${listing.availableSeats} Seat${listing.availableSeats > 1 ? "s" : ""} Available`}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="flex items-center gap-1 font-semibold text-blue-600 dark:text-cyan-400">
              <MapPin className="w-3.5 h-3.5 shrink-0" /> {listing.location}
            </span>
            <span className="text-slate-500 dark:text-slate-400 truncate max-w-[155px]">
              {listing.distance.replace(" (Illustrative)", "")}
            </span>
          </div>

          <h3
            onClick={() => onNavigate(`/listing/${listing.id}`)}
            className="font-bold text-base text-slate-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors cursor-pointer min-h-[44px]"
          >
            {listing.title}
          </h3>

          {/* Specs Pills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300">
              {listing.gender}
            </span>
            <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300">
              {listing.roomType}
            </span>
            <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300">
              {listing.bathroom} Bath
            </span>
          </div>

          {/* Amenity Icons */}
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-slate-500 dark:text-slate-400">
            {listing.amenities.wifi && (
              <span title="High-Speed Wi-Fi" className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400">
                <Wifi className="w-3.5 h-3.5" /> Wi-Fi
              </span>
            )}
            {listing.amenities.meal && (
              <span title="Meal Facility" className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400">
                <Utensils className="w-3.5 h-3.5" /> Meal
              </span>
            )}
            {listing.amenities.generator && (
              <span title="Generator Backup" className="flex items-center gap-1 text-xs text-violet-600 dark:text-violet-400">
                <Zap className="w-3.5 h-3.5" /> Backup
              </span>
            )}
          </div>
        </div>

        {/* Footer Price & CTA */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                ৳{listing.rent.toLocaleString()}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">/mo</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
              <span className="font-semibold text-slate-700 dark:text-slate-200">{listing.rating}</span>
              <span>({listing.reviewsCount})</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate(`/listing/${listing.id}`)}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1"
          >
            Details <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// 5. MAIN APPLICATION WITH ALL 14 ROUTES & STATE MANAGEMENT
// ============================================================================
export default function Hostel() {
  // --- Theme State ---
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem("bubt_sf_theme");
      return saved ? saved === "dark" : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bubt_sf_theme", darkMode ? "dark" : "light");
    } catch {}
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // --- Client-Side Routing State ---
  const [route, setRoute] = useState("/");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (path) => {
    setRoute(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- Persistent State via localStorage ---
  const [listings, setListings] = useState(() => {
    try {
      const saved = localStorage.getItem("bubt_sf_listings");
      return saved ? JSON.parse(saved) : INITIAL_LISTINGS;
    } catch {
      return INITIAL_LISTINGS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bubt_sf_listings", JSON.stringify(listings));
    } catch {}
  }, [listings]);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bubt_sf_favorites") || '["lst-101","lst-201"]');
    } catch {
      return ["lst-101", "lst-201"];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bubt_sf_favorites", JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const [compareIds, setCompareIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bubt_sf_compare") || '["lst-101","lst-201"]');
    } catch {
      return ["lst-101", "lst-201"];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bubt_sf_compare", JSON.stringify(compareIds));
    } catch {}
  }, [compareIds]);

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bubt_sf_recent") || '["lst-101","lst-102","lst-401"]');
    } catch {
      return ["lst-101", "lst-102", "lst-401"];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bubt_sf_recent", JSON.stringify(recentlyViewed));
    } catch {}
  }, [recentlyViewed]);

  const [visitRequests, setVisitRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bubt_sf_visits") || JSON.stringify([
        {
          id: "vr-1",
          listingId: "lst-101",
          listingTitle: "Scholar's Haven Boys Hostel - Rupnagar Gate 2",
          date: "2026-12-03",
          time: "04:30 PM",
          phone: "01712-998877",
          message: "Want to inspect the 2-seat attached bath room after my 3 PM lab.",
          status: "Confirmed (Demo)"
        }
      ]));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bubt_sf_visits", JSON.stringify(visitRequests));
    } catch {}
  }, [visitRequests]);

  const [roommateInterests, setRoommateInterests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bubt_sf_rm_interests") || '["rm-01"]');
    } catch {
      return ["rm-01"];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bubt_sf_rm_interests", JSON.stringify(roommateInterests));
    } catch {}
  }, [roommateInterests]);

  const [roommatePrefs, setRoommatePrefs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bubt_sf_rm_prefs") || JSON.stringify({
        gender: "Any",
        location: "Rupnagar",
        maxBudget: 7500,
        roomType: "Double",
        lifestyle: "Any"
      }));
    } catch {
      return { gender: "Any", location: "Rupnagar", maxBudget: 7500, roomType: "Double", lifestyle: "Any" };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bubt_sf_rm_prefs", JSON.stringify(roommatePrefs));
    } catch {}
  }, [roommatePrefs]);

  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [notifOpen, setNotifOpen] = useState(false);

  // --- Global Search & Explore Filter State ---
  const [globalFilters, setGlobalFilters] = useState({
    query: "",
    type: "All",
    location: "All",
    minRent: "",
    maxRent: "",
    gender: "Any",
    roomType: "Any",
    bathroom: "Any",
    wifi: false,
    meal: false,
    lift: false,
    electricity: false,
    water: false,
    furnished: false,
    verifiedOnly: false,
    sortBy: "popular"
  });

  const resetFilters = (forcedType = "All") => {
    setGlobalFilters({
      query: "",
      type: forcedType,
      location: "All",
      minRent: "",
      maxRent: "",
      gender: "Any",
      roomType: "Any",
      bathroom: "Any",
      wifi: false,
      meal: false,
      lift: false,
      electricity: false,
      water: false,
      furnished: false,
      verifiedOnly: false,
      sortBy: "popular"
    });
  };

  // --- Toast Notification System ---
  const [toast, setToast] = useState(null);
  const showToast = (message, type = "success") => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3200);
  };

  // --- Actions ---
  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      showToast(exists ? "Removed from saved favorites" : "Saved to your favorites!", exists ? "info" : "success");
      return updated;
    });
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        showToast("Removed from comparison list", "info");
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showToast("You can compare up to 3 properties at once.", "error");
        return prev;
      }
      showToast("Added to comparison list!", "success");
      return [...prev, id];
    });
  };

  const recordRecentlyViewed = (id) => {
    setRecentlyViewed((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 8));
  };

  const handleCopyText = (text, label = "Link copied to clipboard!") => {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast(label, "success");
    } catch {
      showToast("Copied!", "success");
    }
  };

  // Sync category routes with filter type
  useEffect(() => {
    if (route === "/hostels") setGlobalFilters((f) => ({ ...f, type: "Hostel" }));
    else if (route === "/mess") setGlobalFilters((f) => ({ ...f, type: "Mess" }));
    else if (route === "/sublet") setGlobalFilters((f) => ({ ...f, type: "Sublet" }));
    else if (route === "/flat-sharing") setGlobalFilters((f) => ({ ...f, type: "Flat Sharing" }));
    else if (route === "/explore") setGlobalFilters((f) => ({ ...f, type: "All" }));
  }, [route]);

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  // ==========================================================================
  // ROUTE RENDERER
  // ==========================================================================
  const renderCurrentRoute = () => {
    if (route === "/") {
      return (
        <HomePage
          listings={listings}
          roommates={ROOMMATES_DATA}
          favorites={favorites}
          compareIds={compareIds}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
          onNavigate={navigate}
          onHeroSearch={(searchParams) => {
            setGlobalFilters((prev) => ({
              ...prev,
              location: searchParams.location || "All",
              type: searchParams.type || "All",
              maxRent: searchParams.maxRent || ""
            }));
            navigate("/explore");
          }}
        />
      );
    }

    if (["/explore", "/hostels", "/mess", "/sublet", "/flat-sharing"].includes(route)) {
      const categoryTitles = {
        "/explore": { title: "Explore All Student Accommodations", subtitle: "Browse verified hostels, student messes, family sublets & shared apartments near BUBT." },
        "/hostels": { title: "Student Hostels Near BUBT", subtitle: "Managed residences with meals, security, study desks & high-speed Wi-Fi." },
        "/mess": { title: "Student Mess Seats Around Mirpur", subtitle: "Affordable, student-run shared flats with daily home-style meals." },
        "/sublet": { title: "Family & Private Sublets", subtitle: "Homelike single & shared rooms inside trusted residential apartments." },
        "/flat-sharing": { title: "Shared Student Apartments", subtitle: "Team up with BUBT classmates in spacious 2-BHK & 3-BHK flats." }
      };
      const meta = categoryTitles[route];
      return (
        <ExplorePage
          title={meta.title}
          subtitle={meta.subtitle}
          lockedType={route === "/explore" ? null : globalFilters.type}
          listings={listings}
          filters={globalFilters}
          setFilters={setGlobalFilters}
          resetFilters={() => resetFilters(route === "/explore" ? "All" : globalFilters.type)}
          favorites={favorites}
          compareIds={compareIds}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
          onNavigate={navigate}
        />
      );
    }

    if (route.startsWith("/listing/")) {
      const id = route.replace("/listing/", "");
      return (
        <ListingDetailPage
          listingId={id}
          listings={listings}
          favorites={favorites}
          compareIds={compareIds}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
          onNavigate={navigate}
          onRecordView={recordRecentlyViewed}
          onScheduleVisit={(visit) => {
            setVisitRequests((prev) => [visit, ...prev]);
            setNotifications((prev) => [
              {
                id: `n-${Date.now()}`,
                title: "Visit Request Submitted",
                desc: `Scheduled visit for ${visit.listingTitle} on ${visit.date}.`,
                time: "Just now",
                read: false,
                link: "/dashboard"
              },
              ...prev
            ]);
            showToast("Visit request sent & saved to your Student Dashboard!", "success");
          }}
          onCopyText={handleCopyText}
          showToast={showToast}
        />
      );
    }

    if (route === "/roommates") {
      return (
        <RoommatesPage
          roommates={ROOMMATES_DATA}
          prefs={roommatePrefs}
          setPrefs={setRoommatePrefs}
          interests={roommateInterests}
          onToggleInterest={(rmId, rmName) => {
            setRoommateInterests((prev) => {
              const exists = prev.includes(rmId);
              showToast(
                exists ? `Withdrew roommate request to ${rmName}` : `Demo interest sent to ${rmName}!`,
                exists ? "info" : "success"
              );
              return exists ? prev.filter((x) => x !== rmId) : [rmId, ...prev];
            });
          }}
        />
      );
    }

    if (route === "/favorites") {
      return (
        <FavoritesPage
          listings={listings}
          favorites={favorites}
          compareIds={compareIds}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
          onNavigate={navigate}
        />
      );
    }

    if (route === "/compare") {
      return (
        <ComparePage
          listings={listings}
          compareIds={compareIds}
          onRemoveCompare={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
          onAddCompare={(id) => toggleCompare(id)}
          onNavigate={navigate}
        />
      );
    }

    if (route === "/dashboard") {
      return (
        <StudentDashboardPage
          listings={listings}
          roommates={ROOMMATES_DATA}
          favorites={favorites}
          recentlyViewed={recentlyViewed}
          visitRequests={visitRequests}
          roommateInterests={roommateInterests}
          roommatePrefs={roommatePrefs}
          setRoommatePrefs={setRoommatePrefs}
          onToggleFavorite={toggleFavorite}
          onNavigate={navigate}
          showToast={showToast}
        />
      );
    }

    if (route === "/owner/dashboard") {
      return (
        <OwnerDashboardPage
          listings={listings}
          visitRequests={visitRequests}
          onNavigate={navigate}
          onToggleStatus={(id) => {
            setListings((prev) =>
              prev.map((item) =>
                item.id === id
                  ? { ...item, status: item.status === "Available" ? "Fully Booked" : "Available" }
                  : item
              )
            );
            showToast("Listing availability status updated!", "success");
          }}
          onDeleteListing={(id) => {
            setListings((prev) => prev.filter((item) => item.id !== id));
            showToast("Listing deleted from local browser storage.", "info");
          }}
        />
      );
    }

    if (route === "/owner/create-listing") {
      return (
        <ListingFormPage
          mode="create"
          onSave={(newListing) => {
            setListings((prev) => [newListing, ...prev]);
            showToast("New accommodation published successfully!", "success");
            navigate("/owner/dashboard");
          }}
          onCancel={() => navigate("/owner/dashboard")}
        />
      );
    }

    if (route.startsWith("/owner/edit-listing/")) {
      const editId = route.replace("/owner/edit-listing/", "");
      const target = listings.find((l) => l.id === editId);
      return (
        <ListingFormPage
          mode="edit"
          initialData={target}
          onSave={(updatedListing) => {
            setListings((prev) =>
              prev.map((item) => (item.id === updatedListing.id ? updatedListing : item))
            );
            showToast("Listing changes saved!", "success");
            navigate("/owner/dashboard");
          }}
          onCancel={() => navigate("/owner/dashboard")}
        />
      );
    }

    // Fallback 404
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center">
        <h2 className="text-3xl font-extrabold mb-3">Page Not Found</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          The page you are looking for does not exist in BUBT StayFinder.
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold"
        >
          Return to Homepage
        </button>
      </div>
    );
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B132B] text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-600 selection:text-white transition-colors duration-300">
        {/* ================================================================ */}
        {/* STICKY NAVBAR                                                    */}
        {/* ================================================================ */}
        <header className="sticky top-0 z-50 bg-white/85 dark:bg-[#0B132B]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-18 gap-3">
              {/* Brand Logo */}
              <button
                onClick={() => navigate("/")}
                className="flex items-center gap-2.5 text-left group shrink-0"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-600/25 group-hover:scale-105 transition-transform">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                      BUBT StayFinder
                    </span>
                  </div>
                  <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 -mt-0.5">
                    Campus Housing Marketplace
                  </p>
                </div>
              </button>

              {/* Desktop Navigation Links */}
              <nav className="hidden xl:flex items-center gap-1">
                {[
                  { label: "Home", path: "/" },
                  { label: "Explore", path: "/explore" },
                  { label: "Hostels", path: "/hostels" },
                  { label: "Mess", path: "/mess" },
                  { label: "Sublet", path: "/sublet" },
                  { label: "Flat Sharing", path: "/flat-sharing" },
                  { label: "Roommates", path: "/roommates" },
                  { label: "Dashboard", path: "/dashboard" }
                ].map((item) => {
                  const active = route === item.path;
                  return (
                    <button
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                        active
                          ? "bg-blue-600/10 text-blue-600 dark:bg-cyan-500/15 dark:text-cyan-400"
                          : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              {/* Right Utility Actions */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Favorites */}
                <button
                  onClick={() => navigate("/favorites")}
                  title="Saved Favorites"
                  className={`relative p-2.5 rounded-xl border transition-all ${
                    route === "/favorites"
                      ? "bg-rose-500/10 border-rose-500/40 text-rose-500"
                      : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favorites.length > 0 ? "text-rose-500 fill-rose-500" : ""}`} />
                  {favorites.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {favorites.length}
                    </span>
                  )}
                </button>

                {/* Compare */}
                <button
                  onClick={() => navigate("/compare")}
                  title="Compare Accommodations"
                  className={`relative p-2.5 rounded-xl border transition-all ${
                    route === "/compare"
                      ? "bg-violet-500/10 border-violet-500/40 text-violet-500"
                      : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <Scale className="w-4 h-4" />
                  {compareIds.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-violet-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {compareIds.length}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setNotifOpen(!notifOpen)}
                    title="Notifications"
                    className="relative p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                  >
                    <Bell className="w-4 h-4" />
                    {unreadNotifCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-extrabold flex items-center justify-center">
                        {unreadNotifCount}
                      </span>
                    )}
                  </button>

                  <AnimatePresence>
                    {notifOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-700 shadow-2xl p-4 z-50"
                      >
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                          <span className="font-bold text-sm">Notifications Center</span>
                          <button
                            onClick={() =>
                              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
                            }
                            className="text-xs text-blue-600 dark:text-cyan-400 font-semibold hover:underline"
                          >
                            Mark all read
                          </button>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
                          {notifications.map((n) => (
                            <div
                              key={n.id}
                              onClick={() => {
                                setNotifications((prev) =>
                                  prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                                );
                                setNotifOpen(false);
                                navigate(n.link);
                              }}
                              className={`py-3 px-2 rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors ${
                                !n.read ? "bg-blue-50/50 dark:bg-blue-950/20" : ""
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-xs font-bold text-slate-900 dark:text-white">{n.title}</p>
                                <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{n.desc}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Dark/Light Theme Toggle */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
                </button>

                {/* Post Accommodation CTA */}
                <button
                  onClick={() => navigate("/owner/create-listing")}
                  className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-blue-600/25 transition-all"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Post Accommodation</span>
                </button>

                {/* Mobile Drawer Trigger */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="xl:hidden p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                  aria-label="Toggle Menu"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="xl:hidden overflow-hidden bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800"
              >
                <div className="px-4 py-4 space-y-1.5">
                  {[
                    { label: "Home", path: "/", icon: Home },
                    { label: "Explore All", path: "/explore", icon: Compass },
                    { label: "Hostels", path: "/hostels", icon: Building2 },
                    { label: "Mess Seats", path: "/mess", icon: Utensils },
                    { label: "Sublets", path: "/sublet", icon: Key },
                    { label: "Flat Sharing", path: "/flat-sharing", icon: Users },
                    { label: "Roommate Finder", path: "/roommates", icon: Sparkles },
                    { label: "Saved Favorites", path: "/favorites", icon: Heart },
                    { label: "Compare Properties", path: "/compare", icon: Scale },
                    { label: "Student Dashboard", path: "/dashboard", icon: LayoutDashboard },
                    { label: "Owner Portal", path: "/owner/dashboard", icon: Award }
                  ].map((navItem) => {
                    const Icon = navItem.icon;
                    return (
                      <button
                        key={navItem.path}
                        onClick={() => navigate(navItem.path)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          route === navItem.path
                            ? "bg-blue-600 text-white"
                            : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {navItem.label}
                      </button>
                    );
                  })}
                  <div className="pt-2">
                    <button
                      onClick={() => navigate("/owner/create-listing")}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-sm"
                    >
                      <PlusCircle className="w-4 h-4" /> Post Accommodation
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* ================================================================ */}
        {/* MAIN PAGE CONTENT                                                */}
        {/* ================================================================ */}
        <main className="flex-1">{renderCurrentRoute()}</main>

        {/* ================================================================ */}
        {/* TOAST NOTIFICATION                                               */}
        {/* ================================================================ */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-2xl border border-slate-700 dark:border-slate-200 text-sm font-semibold"
            >
              {toast.type === "error" ? (
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              )}
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================================================================ */}
        {/* FOOTER                                                           */}
        {/* ================================================================ */}
        <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="font-extrabold text-lg text-white">BUBT StayFinder</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Built to help Bangladesh University of Business and Technology (BUBT) students find safe hostels, mess seats, sublets, and compatible roommates around Rupnagar & Mirpur.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-cyan-400">
                  <Sparkles className="w-3.5 h-3.5" /> Interactive Frontend Demo (LocalStorage)
                </div>
              </div>

              <div>
                <h4 className="font-bold text-white mb-4">Accommodation Types</h4>
                <ul className="space-y-2.5 text-sm text-slate-400">
                  <li><button onClick={() => navigate("/hostels")} className="hover:text-cyan-400 transition-colors">Student Hostels</button></li>
                  <li><button onClick={() => navigate("/mess")} className="hover:text-cyan-400 transition-colors">Student Mess Seats</button></li>
                  <li><button onClick={() => navigate("/sublet")} className="hover:text-cyan-400 transition-colors">Family & Private Sublets</button></li>
                  <li><button onClick={() => navigate("/flat-sharing")} className="hover:text-cyan-400 transition-colors">Shared Student Flats</button></li>
                  <li><button onClick={() => navigate("/roommates")} className="hover:text-cyan-400 transition-colors">Smart Roommate Finder</button></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white mb-4">Campus Areas (Demo)</h4>
                <ul className="space-y-2.5 text-sm text-slate-400">
                  {["Rupnagar", "Mirpur-2", "Mirpur-10", "Pallabi", "Kazipara", "Shewrapara"].map((loc) => (
                    <li key={loc}>
                      <button
                        onClick={() => {
                          setGlobalFilters((prev) => ({ ...prev, location: loc, type: "All" }));
                          navigate("/explore");
                        }}
                        className="hover:text-cyan-400 transition-colors"
                      >
                        Accommodations in {loc}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white mb-4">Student & Owner Tools</h4>
                <ul className="space-y-2.5 text-sm text-slate-400">
                  <li><button onClick={() => navigate("/dashboard")} className="hover:text-cyan-400 transition-colors">Student Dashboard</button></li>
                  <li><button onClick={() => navigate("/favorites")} className="hover:text-cyan-400 transition-colors">Saved Favorites</button></li>
                  <li><button onClick={() => navigate("/compare")} className="hover:text-cyan-400 transition-colors">Compare Properties (Up to 3)</button></li>
                  <li><button onClick={() => navigate("/owner/dashboard")} className="hover:text-cyan-400 transition-colors">Owner Demo Portal</button></li>
                  <li><button onClick={() => navigate("/owner/create-listing")} className="hover:text-cyan-400 transition-colors">Post Accommodation</button></li>
                </ul>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <p>© 2026 BUBT StayFinder. Designed for BUBT Students in Dhaka, Bangladesh. All listings, contacts & distances are sample demo data.</p>
              <p>Architected for multi-university expansion across Bangladesh.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

// ============================================================================
// 6. HOMEPAGE COMPONENT (/)
// ============================================================================
function HomePage({
  listings,
  roommates,
  favorites,
  compareIds,
  onToggleFavorite,
  onToggleCompare,
  onNavigate,
  onHeroSearch
}) {
  const [heroLoc, setHeroLoc] = useState("All");
  const [heroType, setHeroType] = useState("All");
  const [heroBudget, setHeroBudget] = useState("");

  const categories = [
    {
      title: "Hostel",
      route: "/hostels",
      count: listings.filter((l) => l.type === "Hostel").length,
      desc: "Managed student residences with meals, Wi-Fi & 24/7 security.",
      img: PHOTOS.rooms[0],
      icon: Building2,
      accent: "from-blue-600 to-cyan-500"
    },
    {
      title: "Mess",
      route: "/mess",
      count: listings.filter((l) => l.type === "Mess").length,
      desc: "Budget-friendly shared apartments run by fellow BUBT students.",
      img: PHOTOS.rooms[6],
      icon: Utensils,
      accent: "from-violet-600 to-fuchsia-500"
    },
    {
      title: "Sublet",
      route: "/sublet",
      count: listings.filter((l) => l.type === "Sublet").length,
      desc: "Homelike private rooms inside trusted residential family flats.",
      img: PHOTOS.rooms[1],
      icon: Key,
      accent: "from-emerald-600 to-teal-500"
    },
    {
      title: "Flat Sharing",
      route: "/flat-sharing",
      count: listings.filter((l) => l.type === "Flat Sharing").length,
      desc: "Spacious 2-BHK & 3-BHK apartments for classmates teaming up.",
      img: PHOTOS.interiors[3],
      icon: Users,
      accent: "from-amber-500 to-orange-600"
    }
  ];

  const featuredListings = listings.filter((l) => l.featured).slice(0, 6);
  const recentListings = [...listings]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B132B] text-white py-16 lg:py-24">
        {/* Background Image & Gradient Overlays */}
        <div className="absolute inset-0">
          <SafeImage
            src={PHOTOS.hero}
            alt="Student accommodation interior near BUBT"
            className="w-full h-full object-cover opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B132B] via-[#0B132B]/90 to-blue-950/85" />
          {/* Floating Glow Orbs */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-10 w-96 h-96 bg-violet-600/25 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy & Search Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-semibold text-cyan-300 mb-6">
                <GraduationCap className="w-4 h-4" />
                <span>Tailored for BUBT Students • Rupnagar & Mirpur</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
                Find Your Perfect{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  Student Home
                </span>{" "}
                Near BUBT
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Discover trusted hostels, mess seats, sublets and roommates around your campus. Compare monthly rent, meal plans, and campus walk times in seconds.
              </p>

              {/* Large Interactive Search Bar */}
              <div className="mt-8 p-3 sm:p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Location */}
                  <div className="bg-white dark:bg-slate-900 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Campus Area
                    </label>
                    <select
                      value={heroLoc}
                      onChange={(e) => setHeroLoc(e.target.value)}
                      className="w-full bg-transparent text-sm font-semibold focus:outline-none mt-0.5"
                    >
                      <option value="All">All Locations (Mirpur)</option>
                      {LOCATIONS_DATA.map((loc) => (
                        <option key={loc.name} value={loc.name}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Type */}
                  <div className="bg-white dark:bg-slate-900 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Accommodation Type
                    </label>
                    <select
                      value={heroType}
                      onChange={(e) => setHeroType(e.target.value)}
                      className="w-full bg-transparent text-sm font-semibold focus:outline-none mt-0.5"
                    >
                      <option value="All">All Types</option>
                      <option value="Hostel">Student Hostel</option>
                      <option value="Mess">Mess Seat</option>
                      <option value="Sublet">Sublet Room</option>
                      <option value="Flat Sharing">Flat Sharing</option>
                    </select>
                  </div>

                  {/* Max Budget */}
                  <div className="bg-white dark:bg-slate-900 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Max Monthly Rent (BDT)
                    </label>
                    <select
                      value={heroBudget}
                      onChange={(e) => setHeroBudget(e.target.value)}
                      className="w-full bg-transparent text-sm font-semibold focus:outline-none mt-0.5"
                    >
                      <option value="">Any Budget</option>
                      <option value="4000">Up to ৳4,000 / mo</option>
                      <option value="6000">Up to ৳6,000 / mo</option>
                      <option value="8000">Up to ৳8,000 / mo</option>
                      <option value="12000">Up to ৳12,000 / mo</option>
                    </select>
                  </div>
                </div>

                <div className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
                    <span className="text-slate-400">Quick picks:</span>
                    {["Rupnagar", "Mirpur-2", "Pallabi", "Mirpur-10"].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => onHeroSearch({ location: tag, type: "All", maxRent: "" })}
                        className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-cyan-500/25 hover:text-cyan-300 transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => onHeroSearch({ location: heroLoc, type: heroType, maxRent: heroBudget })}
                    className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all"
                  >
                    <Search className="w-4 h-4" /> Search Stays
                  </button>
                </div>
              </div>

              {/* Animated Demo Statistics */}
              <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-cyan-400">{listings.length}+</p>
                  <p className="text-xs text-slate-400 mt-0.5">Sample Campus Stays</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-violet-400">{roommates.length}+</p>
                  <p className="text-xs text-slate-400 mt-0.5">Demo Roommate Profiles</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">৳2,800</p>
                  <p className="text-xs text-slate-400 mt-0.5">Starting Monthly Seat (Demo)</p>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Showcase with Floating Mini Property Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 relative hidden md:block"
            >
              <div className="relative rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl">
                <SafeImage
                  src={PHOTOS.rooms[0]}
                  alt="Modern BUBT student room"
                  className="w-full h-[430px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/15">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                        Featured Campus Pick • Demo
                      </span>
                      <h4 className="font-bold text-white text-sm mt-0.5">
                        Scholar&apos;s Haven Boys Hostel
                      </h4>
                      <p className="text-xs text-slate-300">Rupnagar • ~3 mins walk from BUBT</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-extrabold text-cyan-400">৳6,500</p>
                      <p className="text-[10px] text-slate-400">/ month</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Mini Card 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                onClick={() => onNavigate("/roommates")}
                className="absolute -top-5 -left-6 cursor-pointer p-3.5 rounded-2xl bg-white dark:bg-[#111C3A] text-slate-900 dark:text-white shadow-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3"
              >
                <SafeImage src={PHOTOS.avatars[1]} alt="Roommate" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-xs font-extrabold text-emerald-500">94% Smart Match</p>
                  <p className="text-xs font-bold">Tariqul (CSE 49)</p>
                  <p className="text-[10px] text-slate-500">Rupnagar • ৳5,500 budget</p>
                </div>
              </motion.div>

              {/* Floating Mini Card 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                onClick={() => onNavigate("/listing/lst-102")}
                className="absolute -bottom-5 -right-4 cursor-pointer p-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-xl flex items-center gap-3"
              >
                <ShieldCheck className="w-7 h-7 text-cyan-300 shrink-0" />
                <div>
                  <p className="text-xs font-bold">Noorjahan Female Residence</p>
                  <p className="text-[11px] text-blue-100">2 Seats Left • Verified Demo</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              Browse by Living Style
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Accommodation Categories
            </h2>
          </div>
          <button
            onClick={() => onNavigate("/explore")}
            className="text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            View all {listings.length} properties <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                whileHover={{ y: -6 }}
                onClick={() => onNavigate(cat.route)}
                className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all"
              >
                <SafeImage
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.accent} text-white flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold">
                    {cat.count} Listings
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-extrabold group-hover:text-cyan-300 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">{cat.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              Top Rated Near Campus
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Featured Student Accommodations
            </h2>
          </div>
          <button
            onClick={() => onNavigate("/explore")}
            className="px-4 py-2 rounded-xl bg-slate-200/70 dark:bg-slate-800 text-sm font-semibold hover:bg-blue-600 hover:text-white transition-colors"
          >
            Explore All Stays
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredListings.map((item) => (
            <ListingCard
              key={item.id}
              listing={item}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={onToggleFavorite}
              isCompared={compareIds.includes(item.id)}
              onToggleCompare={onToggleCompare}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>

      {/* POPULAR LOCATIONS */}
      <section className="bg-slate-100/80 dark:bg-[#0F1836] py-16 border-y border-slate-200/70 dark:border-slate-800/80 my-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Neighborhood Guide
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Popular Locations Around BUBT
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Campus commute times shown below are illustrative demo estimates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LOCATIONS_DATA.map((loc) => (
              <motion.div
                key={loc.name}
                whileHover={{ y: -3 }}
                onClick={() => onHeroSearch({ location: loc.name, type: "All", maxRent: "" })}
                className="p-5 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 cursor-pointer shadow-sm transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400">
                    {loc.tag}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {listings.filter((l) => l.location === loc.name).length} stays
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-blue-600 dark:text-cyan-400" /> {loc.name}
                </h3>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                  {loc.distanceLabel}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">
                  {loc.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENTLY ADDED PROPERTIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Freshly Listed
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Recently Added Accommodations
            </h2>
          </div>
          <button
            onClick={() => onNavigate("/explore")}
            className="text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
          >
            See newest first →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentListings.map((item) => (
            <ListingCard
              key={item.id}
              listing={item}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={onToggleFavorite}
              isCompared={compareIds.includes(item.id)}
              onToggleCompare={onToggleCompare}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>

      {/* SMART ROOMMATE MATCHING BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-3xl bg-gradient-to-br from-[#0B132B] via-blue-950 to-violet-950 text-white p-8 sm:p-12 border border-blue-800/40 shadow-2xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold mb-4">
                <Sparkles className="w-3.5 h-3.5" /> Client-Side Compatibility Engine (Demo)
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                Find a Compatible BUBT Roommate Before Renting
              </h2>
              <p className="text-slate-300 mt-3 text-sm sm:text-base max-w-xl">
                Match with fellow CSE, EEE, BBA, Textile, and Law students based on budget, preferred Mirpur location, sleep schedule, cleanliness, and study habits.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate("/roommates")}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-extrabold text-sm shadow-lg hover:opacity-95 transition-all"
                >
                  Launch Roommate Finder
                </button>
                <button
                  onClick={() => onNavigate("/dashboard")}
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15 transition-all"
                >
                  Set My Preferences
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ROOMMATES_DATA.slice(0, 4).map((rm, idx) => (
                <div
                  key={rm.id}
                  onClick={() => onNavigate("/roommates")}
                  className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/15 cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <SafeImage src={rm.avatar} alt={rm.name} className="w-10 h-10 rounded-full object-cover" />
                    <div className="min-w-0">
                      <p className="font-bold text-xs truncate">{rm.name}</p>
                      <p className="text-[11px] text-cyan-300">{rm.department} • {rm.intake}</p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-300">
                    <span>{rm.preferredLocation}</span>
                    <span className="font-bold text-emerald-400">{95 - idx * 3}% Match</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS & STUDENT SAFETY GUIDELINES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* How It Works */}
          <div className="p-7 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
              Simple 3-Step Process
            </span>
            <h3 className="text-2xl font-extrabold mt-1 mb-6">How BUBT StayFinder Works</h3>
            <div className="space-y-5">
              {[
                { step: "01", title: "Filter by Campus Proximity & Budget", desc: "Narrow down hostels, messes, or sublets in Rupnagar, Mirpur-2, or Pallabi with real cost breakdowns." },
                { step: "02", title: "Compare & Calculate Monthly Expenses", desc: "Use our built-in Expense Calculator and side-by-side Compare tool to check meals, Wi-Fi, and utility bills." },
                { step: "03", title: "Schedule a Physical Visit", desc: "Book an in-person room visit or connect via demo WhatsApp/Call actions before paying any advance." }
              ].map((s) => (
                <div key={s.step} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 dark:bg-cyan-500/15 text-blue-600 dark:text-cyan-400 font-extrabold text-sm flex items-center justify-center shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <h4 className="font-bold text-base">{s.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Safety Guidelines */}
          <div className="p-7 rounded-3xl bg-gradient-to-br from-emerald-50 to-cyan-50 dark:from-emerald-950/30 dark:to-cyan-950/30 border border-emerald-200/80 dark:border-emerald-800/50">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> Student Safety First
            </div>
            <h3 className="text-2xl font-extrabold mt-1 mb-5">Student Safety Guidelines</h3>
            <ul className="space-y-3.5 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Always visit in person:</strong> Never transfer advance money before inspecting the room, washroom, and neighborhood with a friend.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Verify BUBT Student IDs:</strong> When joining a student mess or flat-share, exchange university IDs and agree on meal/utility rules in writing.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Clarify notice period & advance:</strong> Confirm whether the security deposit is adjusted in your final month&apos;s rent.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Report suspicious posts:</strong> Use the &ldquo;Report Listing&rdquo; button on any property page if details seem inaccurate.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* STUDENT TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            Sample Student Stories
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Loved by BUBT Students Across Intakes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Tanvir Ahmed",
              dept: "CSE, Intake 48",
              avatar: PHOTOS.avatars[1],
              quote: "Found a 2-seat attached bath hostel in Rupnagar within 2 days of arriving in Dhaka. The monthly expense calculator saved me from hidden utility surprises!"
            },
            {
              name: "Sadia Afrin",
              dept: "CSE, Intake 49",
              avatar: PHOTOS.avatars[0],
              quote: "Being able to filter specifically for Female Residences with warden security and compare meal facilities made my parents super confident."
            },
            {
              name: "Adnan Sami",
              dept: "BBA, Intake 47",
              avatar: PHOTOS.avatars[3],
              quote: "Used the Roommate Finder to team up with two classmates and rent a 3-BHK apartment near Mirpur-2. Smooth, fast, and stress-free."
            }
          ].map((t) => (
            <div
              key={t.name}
              className="p-6 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                <SafeImage src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">BUBT • {t.dept} (Demo)</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 7. EXPLORE & CATEGORY LISTINGS PAGE (/explore, /hostels, /mess, /sublet, /flat-sharing)
// ============================================================================
function ExplorePage({
  title,
  subtitle,
  lockedType,
  listings,
  filters,
  setFilters,
  resetFilters,
  favorites,
  compareIds,
  onToggleFavorite,
  onToggleCompare,
  onNavigate
}) {
  const [viewMode, setViewMode] = useState("grid");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  // Filter & Sort Logic
  const filteredListings = useMemo(() => {
    return listings
      .filter((item) => {
        const activeType = lockedType || filters.type;
        if (activeType !== "All" && item.type !== activeType) return false;
        if (filters.location !== "All" && item.location !== filters.location) return false;
        if (filters.minRent && item.rent < Number(filters.minRent)) return false;
        if (filters.maxRent && item.rent > Number(filters.maxRent)) return false;
        if (filters.gender !== "Any" && item.gender !== filters.gender) return false;
        if (filters.roomType !== "Any" && item.roomType !== filters.roomType) return false;
        if (filters.bathroom !== "Any" && item.bathroom !== filters.bathroom) return false;
        if (filters.wifi && !item.amenities.wifi) return false;
        if (filters.meal && !item.amenities.meal) return false;
        if (filters.lift && !item.amenities.lift) return false;
        if (filters.electricity && !item.amenities.electricity) return false;
        if (filters.water && !item.amenities.water) return false;
        if (filters.furnished && !item.amenities.furnished) return false;
        if (filters.verifiedOnly && !item.verified) return false;
        if (filters.query.trim()) {
          const q = filters.query.toLowerCase();
          const match =
            item.title.toLowerCase().includes(q) ||
            item.location.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q);
          if (!match) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === "rent-asc") return a.rent - b.rent;
        if (filters.sortBy === "rent-desc") return b.rent - a.rent;
        if (filters.sortBy === "rating") return b.rating - a.rating;
        if (filters.sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
        return b.popularity - a.popularity;
      });
  }, [listings, filters, lockedType]);

  const FilterControls = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-base flex items-center gap-2">
          <Filter className="w-4 h-4 text-blue-600 dark:text-cyan-400" /> Advanced Filters
        </h3>
        <button
          onClick={resetFilters}
          className="text-xs font-semibold text-rose-500 hover:underline flex items-center gap-1"
        >
          <RefreshCw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Keyword */}
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
          Search Keyword
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            placeholder="e.g., Rupnagar, attached bath..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Category Type (if not locked) */}
      {!lockedType && (
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
            Accommodation Type
          </label>
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
          >
            <option value="All">All Types</option>
            <option value="Hostel">Hostel</option>
            <option value="Mess">Mess</option>
            <option value="Sublet">Sublet</option>
            <option value="Flat Sharing">Flat Sharing</option>
          </select>
        </div>
      )}

      {/* Location */}
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
          Location
        </label>
        <select
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
        >
          <option value="All">All Mirpur Areas</option>
          {LOCATIONS_DATA.map((l) => (
            <option key={l.name} value={l.name}>{l.name}</option>
          ))}
        </select>
      </div>

      {/* Rent Range */}
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
          Monthly Rent (BDT ৳)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min ৳"
            value={filters.minRent}
            onChange={(e) => setFilters({ ...filters, minRent: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <input
            type="number"
            placeholder="Max ৳"
            value={filters.maxRent}
            onChange={(e) => setFilters({ ...filters, maxRent: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
          />
        </div>
      </div>

      {/* Gender */}
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
          Gender Preference
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {["Any", "Male", "Female"].map((g) => (
            <button
              key={g}
              onClick={() => setFilters({ ...filters, gender: g })}
              className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                filters.gender === g
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Room Type */}
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
          Room Type
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {["Any", "Single", "Double", "Shared"].map((rt) => (
            <button
              key={rt}
              onClick={() => setFilters({ ...filters, roomType: rt })}
              className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                filters.roomType === rt
                  ? "bg-violet-600 text-white border-violet-600"
                  : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700"
              }`}
            >
              {rt}
            </button>
          ))}
        </div>
      </div>

      {/* Bathroom */}
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
          Bathroom
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {["Any", "Attached", "Common"].map((b) => (
            <button
              key={b}
              onClick={() => setFilters({ ...filters, bathroom: b })}
              className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                filters.bathroom === b
                  ? "bg-cyan-600 text-white border-cyan-600"
                  : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Facilities Checkboxes */}
      <div>
        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
          Facilities & Verification
        </label>
        <div className="space-y-2">
          {[
            { key: "verifiedOnly", label: "Verified Demo Only" },
            { key: "wifi", label: "High-Speed Wi-Fi" },
            { key: "meal", label: "Meal Facility Available" },
            { key: "lift", label: "Lift / Elevator" },
            { key: "furnished", label: "Furnished Room" },
            { key: "electricity", label: "24/7 Electricity / IPS" },
            { key: "water", label: "Clean Water Supply" }
          ].map((fac) => (
            <label key={fac.key} className="flex items-center gap-2.5 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={filters[fac.key]}
                onChange={(e) => setFilters({ ...filters, [fac.key]: e.target.checked })}
                className="w-4 h-4 rounded accent-blue-600"
              />
              <span>{fac.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold">{title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{subtitle}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="sticky top-24 p-5 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm">
            <FilterControls />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
              <p className="text-sm font-semibold">
                Showing <span className="text-blue-600 dark:text-cyan-400 font-extrabold">{filteredListings.length}</span> accommodations
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Sort */}
              <div className="flex items-center gap-1.5">
                <ArrowUpDown className="w-4 h-4 text-slate-400 hidden sm:block" />
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rent-asc">Lowest Rent First</option>
                  <option value="rent-desc">Highest Rent First</option>
                  <option value="newest">Newest Added</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              {/* Grid / List Toggle */}
              <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => setViewMode("grid")}
                  title="Grid View"
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === "grid" ? "bg-white dark:bg-slate-800 text-blue-600 shadow-sm" : "text-slate-500"
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  title="List View"
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === "list" ? "bg-white dark:bg-slate-800 text-blue-600 shadow-sm" : "text-slate-500"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          {filteredListings.length === 0 ? (
            <div className="p-16 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 text-center">
              <Search className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-xl font-extrabold">No matching accommodations found</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                Try relaxing your budget range, changing location, or resetting filters to see all available student stays.
              </p>
              <button
                onClick={resetFilters}
                className="mt-5 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                    : "space-y-5"
                }
              >
                {filteredListings.slice(0, visibleCount).map((item) => (
                  <ListingCard
                    key={item.id}
                    listing={item}
                    viewMode={viewMode}
                    isFavorite={favorites.includes(item.id)}
                    onToggleFavorite={onToggleFavorite}
                    isCompared={compareIds.includes(item.id)}
                    onToggleCompare={onToggleCompare}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>

              {visibleCount < filteredListings.length && (
                <div className="mt-10 text-center">
                  <button
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="px-7 py-3 rounded-xl bg-white dark:bg-[#111C3A] border border-slate-300 dark:border-slate-700 hover:border-blue-500 font-bold text-sm shadow-sm transition-all"
                  >
                    Load More Listings ({filteredListings.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              className="relative w-80 max-w-[85vw] bg-white dark:bg-[#111C3A] h-full overflow-y-auto p-5 z-10"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                <span className="font-extrabold">Filter Stays</span>
                <button onClick={() => setMobileFilterOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterControls />
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full mt-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm"
              >
                Show {filteredListings.length} Results
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// 8. LISTING DETAIL PAGE (/listing/[id])
// ============================================================================
function ListingDetailPage({
  listingId,
  listings,
  favorites,
  compareIds,
  onToggleFavorite,
  onToggleCompare,
  onNavigate,
  onRecordView,
  onScheduleVisit,
  onCopyText,
  showToast
}) {
  const listing = listings.find((l) => l.id === listingId);
  const [activePhoto, setActivePhoto] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [visitModalOpen, setVisitModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // Visit Form State
  const [visitDate, setVisitDate] = useState("2026-12-05");
  const [visitTime, setVisitTime] = useState("04:00 PM");
  const [visitPhone, setVisitPhone] = useState("");
  const [visitMsg, setVisitMsg] = useState("Hi, I am a BUBT student interested in visiting this room.");

  // Monthly Expense Calculator State
  const [calcMeal, setCalcMeal] = useState(3200);
  const [calcTransport, setCalcTransport] = useState(800);
  const [calcWifi, setCalcWifi] = useState(300);

  useEffect(() => {
    if (listing) {
      setActivePhoto(0);
      onRecordView(listing.id);
    }
  }, [listingId]);

  if (!listing) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center">
        <h2 className="text-2xl font-extrabold">Accommodation Not Found</h2>
        <p className="text-sm text-slate-500 mt-2">This listing may have been removed or the URL is invalid.</p>
        <button
          onClick={() => onNavigate("/explore")}
          className="mt-5 px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold"
        >
          Browse All Listings
        </button>
      </div>
    );
  }

  const totalMonthlyEstimate =
    listing.rent + listing.serviceCharge + listing.utilityCost + Number(calcMeal) + Number(calcTransport) + Number(calcWifi);

  const relatedListings = listings
    .filter((l) => l.id !== listing.id && (l.location === listing.location || l.type === listing.type))
    .slice(0, 3);

  const handleVisitSubmit = (e) => {
    e.preventDefault();
    if (!visitPhone.trim() || visitPhone.length < 10) {
      showToast("Please enter a valid 11-digit Bangladeshi mobile number.", "error");
      return;
    }
    onScheduleVisit({
      id: `vr-${Date.now()}`,
      listingId: listing.id,
      listingTitle: listing.title,
      date: visitDate,
      time: visitTime,
      phone: visitPhone,
      message: visitMsg,
      status: "Pending Confirmation (Demo)"
    });
    setVisitModalOpen(false);
    setVisitPhone("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          onClick={() => onNavigate("/explore")}
          className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Listings
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleFavorite(listing.id)}
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
              favorites.includes(listing.id)
                ? "bg-rose-500 text-white border-rose-500"
                : "bg-white dark:bg-[#111C3A] border-slate-200 dark:border-slate-800"
            }`}
          >
            <Heart className={`w-4 h-4 ${favorites.includes(listing.id) ? "fill-current" : ""}`} />
            {favorites.includes(listing.id) ? "Saved" : "Save"}
          </button>

          <button
            onClick={() => onToggleCompare(listing.id)}
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
              compareIds.includes(listing.id)
                ? "bg-violet-600 text-white border-violet-600"
                : "bg-white dark:bg-[#111C3A] border-slate-200 dark:border-slate-800"
            }`}
          >
            <Scale className="w-4 h-4" /> Compare
          </button>

          <button
            onClick={() =>
              onCopyText(
                `${listing.title} - ৳${listing.rent}/mo in ${listing.location} (BUBT StayFinder Demo)`,
                "Property details copied to clipboard!"
              )
            }
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C3A] text-xs font-bold flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4" /> Share
          </button>

          <button
            onClick={() => setReportModalOpen(true)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C3A] text-slate-500 hover:text-rose-500"
            title="Report Listing"
          >
            <Flag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
        <div
          onClick={() => setLightboxOpen(true)}
          className="lg:col-span-8 relative h-72 sm:h-[420px] rounded-3xl overflow-hidden cursor-zoom-in group shadow-md"
        >
          <SafeImage
            src={listing.images[activePhoto] || listing.images[0]}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-xl bg-black/65 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1.5">
            <Camera className="w-4 h-4 text-cyan-400" /> Click to expand ({activePhoto + 1}/{listing.images.length})
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-4 lg:grid-cols-2 gap-3">
          {listing.images.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setActivePhoto(idx)}
              className={`relative h-20 sm:h-28 lg:h-[202px] rounded-2xl overflow-hidden cursor-pointer border-2 transition-all ${
                activePhoto === idx ? "border-blue-600 ring-2 ring-blue-600/30" : "border-transparent opacity-80 hover:opacity-100"
              }`}
            >
              <SafeImage src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Details */}
        <div className="lg:col-span-8 space-y-8">
          {/* Title & Badges */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">
                {listing.type}
              </span>
              {listing.verified && (
                <span className="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> Verified Demo Property
                </span>
              )}
              <span className="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-xs font-bold">
                {listing.status === "Available" ? `${listing.availableSeats} of ${listing.totalSeats} Seats Available` : "Fully Booked"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold">{listing.title}</h1>

            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1.5 font-semibold text-blue-600 dark:text-cyan-400">
                <MapPin className="w-4 h-4" /> {listing.address}
              </span>
              <span className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-current" /> {listing.rating} ({listing.reviewsCount} reviews)
              </span>
            </div>

            <div className="mt-3 inline-block px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs font-medium text-slate-600 dark:text-slate-300">
              Campus Distance: <strong>{listing.distance}</strong>
            </div>

            {/* Key Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70">
                <p className="text-[11px] text-slate-400 font-bold uppercase">Gender</p>
                <p className="text-sm font-extrabold mt-0.5">{listing.gender}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70">
                <p className="text-[11px] text-slate-400 font-bold uppercase">Room Type</p>
                <p className="text-sm font-extrabold mt-0.5">{listing.roomType}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70">
                <p className="text-[11px] text-slate-400 font-bold uppercase">Bathroom</p>
                <p className="text-sm font-extrabold mt-0.5">{listing.bathroom}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70">
                <p className="text-[11px] text-slate-400 font-bold uppercase">Available From</p>
                <p className="text-sm font-extrabold mt-0.5">{listing.availableFrom}</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-bold text-base mb-2">About This Accommodation</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {listing.description}
              </p>
            </div>
          </div>

          {/* Amenities & Meal Details */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-xl font-extrabold mb-5">Facilities & Utilities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "High-Speed Wi-Fi", active: listing.amenities.wifi, icon: Wifi },
                { label: "Meal Facility", active: listing.amenities.meal, icon: Utensils },
                { label: "Lift / Elevator", active: listing.amenities.lift, icon: Building2 },
                { label: "24/7 Electricity", active: listing.amenities.electricity, icon: Zap },
                { label: "Water Supply", active: listing.amenities.water, icon: Droplets },
                { label: "Furnished Room", active: listing.amenities.furnished, icon: BedDouble },
                { label: "Security Guard", active: listing.amenities.security, icon: ShieldCheck },
                { label: "Generator Backup", active: listing.amenities.generator, icon: Sparkles }
              ].map((fac) => {
                const Icon = fac.icon;
                return (
                  <div
                    key={fac.label}
                    className={`p-3.5 rounded-2xl border flex items-center gap-2.5 text-xs font-bold ${
                      fac.active
                        ? "bg-blue-50/70 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-cyan-300"
                        : "bg-slate-50 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800 text-slate-400 line-through"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{fac.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/40">
              <h4 className="text-sm font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                <Utensils className="w-4 h-4" /> Meal & Dining Arrangement
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                {listing.mealDetails}
              </p>
            </div>
          </div>

          {/* Interactive Monthly Expense Calculator */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-600/10 via-violet-600/10 to-cyan-500/10 border border-blue-500/25">
            <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-wider">
              <Calculator className="w-4 h-4" /> Interactive Budget Tool
            </div>
            <h2 className="text-xl font-extrabold mt-1">Monthly Student Expense Estimator</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Adjust your estimated meal, Wi-Fi, and campus commute costs to see your total monthly budget in BDT.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Estimated Monthly Meals</span>
                    <span className="text-blue-600 dark:text-cyan-400">৳{Number(calcMeal).toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="6000"
                    step="200"
                    value={calcMeal}
                    onChange={(e) => setCalcMeal(e.target.value)}
                    className="w-full accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Rickshaw / Bus to BUBT</span>
                    <span className="text-blue-600 dark:text-cyan-400">৳{Number(calcTransport).toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3000"
                    step="100"
                    value={calcTransport}
                    onChange={(e) => setCalcTransport(e.target.value)}
                    className="w-full accent-violet-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Shared Wi-Fi & Drinking Water</span>
                    <span className="text-blue-600 dark:text-cyan-400">৳{Number(calcWifi).toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1500"
                    step="50"
                    value={calcWifi}
                    onChange={(e) => setCalcWifi(e.target.value)}
                    className="w-full accent-cyan-500"
                  />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Base Seat / Room Rent:</span>
                    <span className="font-bold">৳{listing.rent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Service & Fixed Utilities:</span>
                    <span className="font-bold">৳{(listing.serviceCharge + listing.utilityCost).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Meals + Transport + Wi-Fi:</span>
                    <span className="font-bold">৳{(Number(calcMeal) + Number(calcTransport) + Number(calcWifi)).toLocaleString()}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-baseline justify-between">
                  <span className="text-xs font-bold uppercase text-slate-500">Total Monthly Est.</span>
                  <span className="text-2xl font-extrabold text-blue-600 dark:text-cyan-400">
                    ৳{totalMonthlyEstimate.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* House Rules */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-xl font-extrabold mb-4">House Rules & Policies</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {listing.houseRules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Illustrative Campus Area Map */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-xl font-extrabold">Neighborhood & Campus Proximity</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Illustrative area overview for {listing.location}, Mirpur, Dhaka (Not exact GPS coordinates).
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400 text-xs font-bold">
                {listing.distance}
              </span>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 h-64 relative bg-slate-100 dark:bg-slate-900">
              <iframe
                title="Mirpur Rupnagar Campus Area Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=90.3450%2C23.8020%2C90.3750%2C23.8220&layer=mapnik"
                className="w-full h-full border-0 opacity-90"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto px-3.5 py-2 rounded-xl bg-slate-950/85 backdrop-blur-md text-white text-xs flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Area: <strong>{listing.location}</strong> • Near BUBT Permanent Campus, Rupnagar</span>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-extrabold">Student Reviews ({listing.reviews.length})</h2>
              <span className="flex items-center gap-1 text-amber-500 font-extrabold">
                <Star className="w-5 h-5 fill-current" /> {listing.rating} / 5.0
              </span>
            </div>

            {listing.reviews.length === 0 ? (
              <p className="text-sm text-slate-500">No written reviews yet for this demo listing. Schedule a visit to inspect in person!</p>
            ) : (
              <div className="space-y-4">
                {listing.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-sm">{rev.author}</p>
                      <span className="text-xs text-slate-400">{rev.date}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sticky Rent & Owner Contact Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-xl">
              <div className="flex items-baseline justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                    ৳{listing.rent.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-500"> / month</span>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                  {listing.status}
                </span>
              </div>

              {/* Rent Breakdown */}
              <div className="py-4 space-y-2.5 text-xs border-b border-slate-100 dark:border-slate-800">
                <div className="flex justify-between">
                  <span className="text-slate-500">Advance / Security Deposit:</span>
                  <span className="font-bold">৳{listing.advance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Monthly Service Charge:</span>
                  <span className="font-bold">৳{listing.serviceCharge.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Est. Gas / Electricity / Water:</span>
                  <span className="font-bold">৳{listing.utilityCost.toLocaleString()}</span>
                </div>
              </div>

              {/* Owner Info */}
              <div className="py-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Contact & Management (Demo Data)
                </span>
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white font-extrabold flex items-center justify-center">
                    {listing.owner.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-sm flex items-center gap-1">
                      {listing.owner.name}
                      {listing.owner.verified && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
                    </p>
                    <p className="text-xs text-slate-500">{listing.owner.role}</p>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {listing.owner.responseTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* Primary CTA Buttons */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={() => setVisitModalOpen(true)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all"
                >
                  <Calendar className="w-4 h-4" /> Request Physical Visit
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() =>
                      onCopyText(listing.owner.phone, `Demo phone copied: ${listing.owner.phone}`)
                    }
                    className="py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" /> Call (Demo)
                  </button>
                  <button
                    onClick={() =>
                      showToast(`Demo WhatsApp message opened for ${listing.owner.name} (${listing.owner.phone})`, "success")
                    }
                    className="py-2.5 px-3 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Listings */}
      {relatedListings.length > 0 && (
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-extrabold mb-6">Similar Stays Near {listing.location}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedListings.map((item) => (
              <ListingCard
                key={item.id}
                listing={item}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={onToggleFavorite}
                isCompared={compareIds.includes(item.id)}
                onToggleCompare={onToggleCompare}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="max-w-4xl w-full">
              <SafeImage
                src={listing.images[activePhoto]}
                alt="Expanded view"
                className="w-full max-h-[75vh] object-contain rounded-2xl"
              />
              <div className="flex justify-center gap-2 mt-4">
                {listing.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhoto(i)}
                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 ${
                      activePhoto === i ? "border-cyan-400" : "border-transparent opacity-50"
                    }`}
                  >
                    <SafeImage src={img} alt="Thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Visit Request Modal */}
      <AnimatePresence>
        {visitModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-700 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-extrabold text-lg">Schedule a Room Visit</h3>
                <button onClick={() => setVisitModalOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleVisitSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Preferred Visit Date</label>
                  <input
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Preferred Time Slot</label>
                  <select
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                  >
                    <option>11:00 AM</option>
                    <option>02:30 PM</option>
                    <option>04:00 PM</option>
                    <option>05:30 PM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Your Mobile Number (BD)</label>
                  <input
                    type="tel"
                    required
                    placeholder="017XX-XXXXXX"
                    value={visitPhone}
                    onChange={(e) => setVisitPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Short Note for Host</label>
                  <textarea
                    rows={3}
                    value={visitMsg}
                    onChange={(e) => setVisitMsg(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-sm"
                >
                  Confirm Demo Visit Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Report Modal */}
      <AnimatePresence>
        {reportModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-700 p-6 shadow-2xl"
            >
              <h3 className="font-extrabold text-lg mb-2">Report Suspicious Listing</h3>
              <p className="text-xs text-slate-500 mb-4">
                Help keep BUBT StayFinder safe. Flagged listings are reviewed in our demo moderation queue.
              </p>
              <select className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm mb-4">
                <option>Incorrect rent or hidden charges</option>
                <option>Seats already full / unavailable</option>
                <option>Misleading photos or distance</option>
                <option>Unresponsive demo contact</option>
              </select>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setReportModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setReportModalOpen(false);
                    showToast("Thank you! Demo report submitted.", "success");
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white"
                >
                  Submit Report
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// 9. ROOMMATE FINDER & SMART MATCHING (/roommates)
// ============================================================================
function RoommatesPage({ roommates, prefs, setPrefs, interests, onToggleInterest }) {
  const [deptFilter, setDeptFilter] = useState("All");

  const scoredRoommates = useMemo(() => {
    return roommates
      .filter((rm) => {
        if (prefs.gender !== "Any" && rm.gender !== prefs.gender) return false;
        if (deptFilter !== "All" && rm.department !== deptFilter) return false;
        return true;
      })
      .map((rm) => ({
        ...rm,
        match: calculateRoommateMatch(rm, prefs)
      }))
      .sort((a, b) => b.match.score - a.match.score);
  }, [roommates, prefs, deptFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 text-violet-600 dark:text-violet-400 text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Smart Client-Side Compatibility Demo
        </div>
        <h1 className="text-3xl font-extrabold">BUBT Roommate Finder</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Adjust your preferences below to dynamically calculate compatibility scores with fellow BUBT students.
        </p>
      </div>

      {/* Interactive Preference Bar */}
      <div className="p-5 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Gender Preference
            </label>
            <select
              value={prefs.gender}
              onChange={(e) => setPrefs({ ...prefs, gender: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold"
            >
              <option value="Any">Any Gender</option>
              <option value="Male">Male Roommate</option>
              <option value="Female">Female Roommate</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Preferred Area
            </label>
            <select
              value={prefs.location}
              onChange={(e) => setPrefs({ ...prefs, location: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold"
            >
              <option value="Any">Any Mirpur Area</option>
              {LOCATIONS_DATA.map((l) => (
                <option key={l.name} value={l.name}>{l.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Max Budget: ৳{Number(prefs.maxBudget).toLocaleString()}
            </label>
            <input
              type="range"
              min="3000"
              max="12000"
              step="500"
              value={prefs.maxBudget}
              onChange={(e) => setPrefs({ ...prefs, maxBudget: Number(e.target.value) })}
              className="w-full accent-blue-600 mt-2"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Room Sharing Type
            </label>
            <select
              value={prefs.roomType}
              onChange={(e) => setPrefs({ ...prefs, roomType: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold"
            >
              <option value="Any">Any Room Type</option>
              <option value="Single">Single Room in Flat</option>
              <option value="Double">2-Seat Double Room</option>
              <option value="Shared">Shared Multi-Bed</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Department Filter
            </label>
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold"
            >
              <option value="All">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="EEE">EEE</option>
              <option value="BBA">BBA</option>
              <option value="Textile">Textile</option>
              <option value="English">English</option>
              <option value="Law">Law</option>
              <option value="Economics">Economics</option>
            </select>
          </div>
        </div>
      </div>

      {/* Roommate Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scoredRoommates.map((rm) => {
          const isInterested = interests.includes(rm.id);
          return (
            <motion.div
              key={rm.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <SafeImage
                      src={rm.avatar}
                      alt={rm.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-500/30"
                    />
                    <div>
                      <h3 className="font-extrabold text-base">{rm.name}</h3>
                      <p className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
                        {rm.university} • {rm.department} ({rm.intake})
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium">
                        {rm.gender} • {rm.smoking}
                      </span>
                    </div>
                  </div>

                  {/* Compatibility Badge */}
                  <div className="text-right shrink-0">
                    <div className="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm">
                      {rm.match.score}%
                    </div>
                    <span className="text-[10px] text-slate-400">Match</span>
                  </div>
                </div>

                {/* Match Reasons */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {rm.match.reasons.map((reason, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-700 dark:text-violet-300 text-[11px] font-semibold"
                    >
                      ✓ {reason}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  &ldquo;{rm.bio}&rdquo;
                </p>

                {/* Key Attributes */}
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Preferred Area</span>
                    <span className="font-bold">{rm.preferredLocation}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Target Budget</span>
                    <span className="font-bold text-blue-600 dark:text-cyan-400">৳{rm.budget.toLocaleString()}/mo</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Sleep Schedule</span>
                    <span className="font-semibold">{rm.sleepSchedule.split(" ")[0]} {rm.sleepSchedule.split(" ")[1]}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Cleanliness</span>
                    <span className="font-semibold">{rm.cleanliness}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onToggleInterest(rm.id, rm.name)}
                className={`w-full mt-5 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                  isInterested
                    ? "bg-emerald-600 text-white"
                    : "bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 text-white shadow-md"
                }`}
              >
                {isInterested ? (
                  <>
                    <Check className="w-4 h-4" /> Interest Sent (Demo)
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> Express Roommate Interest
                  </>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 10. FAVORITES PAGE (/favorites)
// ============================================================================
function FavoritesPage({
  listings,
  favorites,
  compareIds,
  onToggleFavorite,
  onToggleCompare,
  onNavigate
}) {
  const savedListings = listings.filter((l) => favorites.includes(l.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold">Saved Accommodations ({savedListings.length})</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Your bookmarked hostels, messes, and flats stored locally in your browser.
          </p>
        </div>
        {savedListings.length >= 2 && (
          <button
            onClick={() => onNavigate("/compare")}
            className="px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold flex items-center gap-2"
          >
            <Scale className="w-4 h-4" /> Compare Selected
          </button>
        )}
      </div>

      {savedListings.length === 0 ? (
        <div className="p-16 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 text-center">
          <Heart className="w-12 h-12 text-rose-400 mx-auto mb-3" />
          <h3 className="text-xl font-extrabold">No Saved Stays Yet</h3>
          <p className="text-sm text-slate-500 mt-1">
            Tap the heart icon on any listing card to shortlist properties here.
          </p>
          <button
            onClick={() => onNavigate("/explore")}
            className="mt-5 px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold"
          >
            Explore Accommodations
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedListings.map((item) => (
            <ListingCard
              key={item.id}
              listing={item}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              isCompared={compareIds.includes(item.id)}
              onToggleCompare={onToggleCompare}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 11. COMPARE PAGE (/compare)
// ============================================================================
function ComparePage({ listings, compareIds, onRemoveCompare, onAddCompare, onNavigate }) {
  const comparedListings = compareIds
    .map((id) => listings.find((l) => l.id === id))
    .filter(Boolean);

  const availableToAdd = listings.filter((l) => !compareIds.includes(l.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold">Compare Accommodations</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Compare up to 3 student accommodations side-by-side across rent, utilities, distance & facilities.
          </p>
        </div>

        {comparedListings.length < 3 && (
          <div className="flex items-center gap-2">
            <select
              onChange={(e) => {
                if (e.target.value) {
                  onAddCompare(e.target.value);
                  e.target.value = "";
                }
              }}
              defaultValue=""
              className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-700 text-xs font-bold"
            >
              <option value="" disabled>+ Add property to compare...</option>
              {availableToAdd.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title} (৳{l.rent})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {comparedListings.length === 0 ? (
        <div className="p-16 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 text-center">
          <Scale className="w-12 h-12 text-violet-500 mx-auto mb-3" />
          <h3 className="text-xl font-extrabold">No Properties Selected for Comparison</h3>
          <p className="text-sm text-slate-500 mt-1">
            Select properties using the scale icon on any listing card or use the dropdown above.
          </p>
          <button
            onClick={() => onNavigate("/explore")}
            className="mt-5 px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold"
          >
            Browse Listings
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="p-5 w-48 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Comparison Criteria
                </th>
                {comparedListings.map((item) => (
                  <th key={item.id} className="p-5 align-top">
                    <div className="relative rounded-2xl overflow-hidden h-36 mb-3">
                      <SafeImage src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                      <button
                        onClick={() => onRemoveCompare(item.id)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-rose-600"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => onNavigate(`/listing/${item.id}`)}
                      className="font-extrabold text-sm text-left hover:text-blue-600 dark:hover:text-cyan-400 line-clamp-2"
                    >
                      {item.title}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              <tr>
                <td className="p-4 font-bold text-slate-500">Monthly Rent</td>
                {comparedListings.map((l) => (
                  <td key={l.id} className="p-4 font-extrabold text-lg text-blue-600 dark:text-cyan-400">
                    ৳{l.rent.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-500">Advance Deposit</td>
                {comparedListings.map((l) => (
                  <td key={l.id} className="p-4 font-semibold">৳{l.advance.toLocaleString()}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-500">Est. Utilities & Service</td>
                {comparedListings.map((l) => (
                  <td key={l.id} className="p-4 font-semibold">
                    ৳{(l.serviceCharge + l.utilityCost).toLocaleString()} / mo
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-500">Type & Gender</td>
                {comparedListings.map((l) => (
                  <td key={l.id} className="p-4">{l.type} • {l.gender}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-500">Location & Distance</td>
                {comparedListings.map((l) => (
                  <td key={l.id} className="p-4">
                    <span className="font-bold block">{l.location}</span>
                    <span className="text-xs text-slate-400">{l.distance}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-500">Room & Bathroom</td>
                {comparedListings.map((l) => (
                  <td key={l.id} className="p-4">{l.roomType} • {l.bathroom} Bath</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-500">Available Seats</td>
                {comparedListings.map((l) => (
                  <td key={l.id} className="p-4 font-bold text-emerald-600 dark:text-emerald-400">
                    {l.availableSeats} / {l.totalSeats} Seats
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-500">Key Facilities</td>
                {comparedListings.map((l) => (
                  <td key={l.id} className="p-4 text-xs space-y-1">
                    <div>Wi-Fi: {l.amenities.wifi ? "✅ Yes" : "❌ No"}</div>
                    <div>Meal System: {l.amenities.meal ? "✅ Yes" : "❌ No"}</div>
                    <div>Lift: {l.amenities.lift ? "✅ Yes" : "❌ No"}</div>
                    <div>Furnished: {l.amenities.furnished ? "✅ Yes" : "❌ No"}</div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-500">Student Rating</td>
                {comparedListings.map((l) => (
                  <td key={l.id} className="p-4 font-bold text-amber-500">
                    ★ {l.rating} ({l.reviewsCount} reviews)
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 12. STUDENT DASHBOARD (/dashboard)
// ============================================================================
function StudentDashboardPage({
  listings,
  roommates,
  favorites,
  recentlyViewed,
  visitRequests,
  roommateInterests,
  roommatePrefs,
  setRoommatePrefs,
  onToggleFavorite,
  onNavigate,
  showToast
}) {
  const [activeTab, setActiveTab] = useState("overview");

  const savedItems = listings.filter((l) => favorites.includes(l.id));
  const recentItems = recentlyViewed
    .map((id) => listings.find((l) => l.id === id))
    .filter(Boolean);
  const interestedRoommates = roommates.filter((r) => roommateInterests.includes(r.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-64 shrink-0">
          <div className="p-5 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-slate-100 dark:border-slate-800">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold flex items-center justify-center">
                BS
              </div>
              <div>
                <p className="font-extrabold text-sm">BUBT Student</p>
                <p className="text-[11px] text-slate-500">Demo Session • CSE</p>
              </div>
            </div>

            <nav className="space-y-1">
              {[
                { id: "overview", label: "Overview", icon: LayoutDashboard },
                { id: "saved", label: `Saved Stays (${savedItems.length})`, icon: Heart },
                { id: "visits", label: `Visit Requests (${visitRequests.length})`, icon: Calendar },
                { id: "roommates", label: `Roommate Interests (${interestedRoommates.length})`, icon: Users },
                { id: "preferences", label: "Match Preferences", icon: SlidersHorizontal }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      activeTab === tab.id
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => onNavigate("/owner/dashboard")}
                className="w-full py-2.5 px-3 rounded-xl bg-violet-600/15 text-violet-600 dark:text-violet-300 hover:bg-violet-600 hover:text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
              >
                Switch to Owner Portal <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Panel */}
        <div className="flex-1 min-w-0 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-400 font-bold">Saved Stays</p>
              <p className="text-2xl font-extrabold text-rose-500 mt-1">{savedItems.length}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-400 font-bold">Visit Requests</p>
              <p className="text-2xl font-extrabold text-blue-600 dark:text-cyan-400 mt-1">{visitRequests.length}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-400 font-bold">Roommate Requests</p>
              <p className="text-2xl font-extrabold text-violet-500 mt-1">{interestedRoommates.length}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-400 font-bold">Recently Viewed</p>
              <p className="text-2xl font-extrabold text-emerald-500 mt-1">{recentItems.length}</p>
            </div>
          </div>

          {activeTab === "overview" && (
            <>
              {/* Visit Requests Summary */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
                <h2 className="text-lg font-extrabold mb-4">Scheduled Property Visits</h2>
                {visitRequests.length === 0 ? (
                  <p className="text-xs text-slate-500">No visit requests scheduled yet.</p>
                ) : (
                  <div className="space-y-3">
                    {visitRequests.map((v) => (
                      <div
                        key={v.id}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <button
                            onClick={() => onNavigate(`/listing/${v.listingId}`)}
                            className="font-bold text-sm hover:text-blue-600 text-left"
                          >
                            {v.listingTitle}
                          </button>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Date: <strong>{v.date}</strong> at <strong>{v.time}</strong> • Contact: {v.phone}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                          {v.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recently Viewed */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
                <h2 className="text-lg font-extrabold mb-4">Recently Viewed Properties</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recentItems.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => onNavigate(`/listing/${item.id}`)}
                      className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/70 hover:border-blue-500 border border-transparent cursor-pointer transition-all"
                    >
                      <SafeImage src={item.images[0]} alt={item.title} className="w-full h-32 object-cover rounded-xl mb-2.5" />
                      <p className="font-bold text-xs line-clamp-1">{item.title}</p>
                      <p className="text-xs text-blue-600 dark:text-cyan-400 font-extrabold mt-1">
                        ৳{item.rent.toLocaleString()}/mo • {item.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "saved" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedItems.map((item) => (
                <ListingCard
                  key={item.id}
                  listing={item}
                  isFavorite={true}
                  onToggleFavorite={onToggleFavorite}
                  isCompared={false}
                  onToggleCompare={() => {}}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}

          {activeTab === "visits" && (
            <div className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 space-y-3">
              <h2 className="text-lg font-extrabold mb-2">All Visit Requests</h2>
              {visitRequests.map((v) => (
                <div key={v.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70">
                  <div className="flex justify-between">
                    <p className="font-bold text-sm">{v.listingTitle}</p>
                    <span className="text-xs font-bold text-emerald-500">{v.status}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{v.date} • {v.time} • {v.phone}</p>
                  <p className="text-xs text-slate-400 mt-1 italic">&ldquo;{v.message}&rdquo;</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "roommates" && (
            <div className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-extrabold mb-4">Connected Roommate Interests</h2>
              {interestedRoommates.length === 0 ? (
                <p className="text-xs text-slate-500">You haven&apos;t expressed interest in any roommate profiles yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {interestedRoommates.map((rm) => (
                    <div key={rm.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 flex items-center gap-3">
                      <SafeImage src={rm.avatar} alt={rm.name} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <p className="font-bold text-sm">{rm.name}</p>
                        <p className="text-xs text-blue-600 dark:text-cyan-400">{rm.department} • {rm.preferredLocation}</p>
                        <p className="text-[11px] text-emerald-500 font-semibold mt-0.5">Demo Request Sent</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "preferences" && (
            <div className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 space-y-4">
              <h2 className="text-lg font-extrabold">Roommate Matching Preferences</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Preferred Area</label>
                  <select
                    value={roommatePrefs.location}
                    onChange={(e) => setRoommatePrefs({ ...roommatePrefs, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                  >
                    {LOCATIONS_DATA.map((l) => (
                      <option key={l.name} value={l.name}>{l.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Max Budget (BDT)</label>
                  <input
                    type="number"
                    value={roommatePrefs.maxBudget}
                    onChange={(e) => setRoommatePrefs({ ...roommatePrefs, maxBudget: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>
              </div>
              <button
                onClick={() => {
                  showToast("Preferences saved! Viewing updated roommate matches.", "success");
                  onNavigate("/roommates");
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                Save & View Matches
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 13. OWNER DASHBOARD (/owner/dashboard)
// ============================================================================
function OwnerDashboardPage({ listings, visitRequests, onNavigate, onToggleStatus, onDeleteListing }) {
  const totalSeats = listings.reduce((acc, l) => acc + Number(l.availableSeats || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            Host & Manager Workspace (Local Demo)
          </span>
          <h1 className="text-3xl font-extrabold mt-1">Owner Management Dashboard</h1>
        </div>

        <button
          onClick={() => onNavigate("/owner/create-listing")}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-bold shadow-lg flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" /> Create New Listing
        </button>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <div className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold text-slate-400 uppercase">Active Demo Listings</p>
          <p className="text-3xl font-extrabold text-blue-600 dark:text-cyan-400 mt-1">{listings.length}</p>
        </div>
        <div className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold text-slate-400 uppercase">Total Available Seats</p>
          <p className="text-3xl font-extrabold text-emerald-500 mt-1">{totalSeats}</p>
        </div>
        <div className="p-6 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold text-slate-400 uppercase">Student Visit Inquiries</p>
          <p className="text-3xl font-extrabold text-violet-500 mt-1">{visitRequests.length}</p>
        </div>
      </div>

      {/* Listings Management Table */}
      <div className="rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="font-extrabold text-lg">Manage Properties</h2>
          <span className="text-xs text-slate-400">Edits persist in localStorage</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/60 text-xs font-bold uppercase text-slate-400">
                <th className="p-4">Property</th>
                <th className="p-4">Type & Location</th>
                <th className="p-4">Monthly Rent</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {listings.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <SafeImage src={item.images[0]} alt={item.title} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div>
                        <p className="font-bold line-clamp-1 max-w-xs">{item.title}</p>
                        <p className="text-xs text-slate-400">{item.availableSeats} seats • {item.gender}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-semibold block">{item.type}</span>
                    <span className="text-xs text-slate-400">{item.location}</span>
                  </td>
                  <td className="p-4 font-extrabold text-blue-600 dark:text-cyan-400">
                    ৳{item.rent.toLocaleString()}
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => onToggleStatus(item.id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                        item.status === "Available"
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : "bg-rose-500/15 text-rose-500"
                      }`}
                    >
                      {item.status} (Toggle)
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => onNavigate(`/listing/${item.id}`)}
                        title="Preview"
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:text-blue-600"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onNavigate(`/owner/edit-listing/${item.id}`)}
                        title="Edit Listing"
                        className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-cyan-400"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteListing(item.id)}
                        title="Delete Listing"
                        className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 14. CREATE & EDIT LISTING FORM (/owner/create-listing & /owner/edit-listing/[id])
// ============================================================================
function ListingFormPage({ mode, initialData, onSave, onCancel }) {
  const [formData, setFormData] = useState(() =>
    initialData
      ? { ...initialData }
      : {
          title: "",
          type: "Hostel",
          location: "Rupnagar",
          address: "Road 12, Rupnagar R/A, Mirpur, Dhaka (Demo)",
          distance: "~4 mins walk from BUBT (Illustrative)",
          rent: 6000,
          advance: 6000,
          serviceCharge: 400,
          utilityCost: 750,
          gender: "Male",
          roomType: "Double",
          bathroom: "Attached",
          availableSeats: 2,
          totalSeats: 8,
          status: "Available",
          verified: true,
          featured: false,
          availableFrom: "2026-12-01",
          description: "",
          mealDetails: "2-time daily home-cooked meals available with shared dining management.",
          houseRulesText: "Valid BUBT Student ID required, No smoking indoors, Maintain quiet study hours after 10:30 PM",
          ownerName: "Md. Tanvir Hossain",
          ownerPhone: "+880 1711-000999",
          imageUrl: PHOTOS.rooms[0],
          amenities: {
            wifi: true,
            meal: true,
            lift: false,
            electricity: true,
            water: true,
            furnished: true,
            security: true,
            generator: false
          }
        }
  );

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please fill in both the accommodation title and description.");
      return;
    }

    const payload = {
      ...formData,
      id: mode === "edit" ? initialData.id : `lst-${Date.now()}`,
      rent: Number(formData.rent),
      advance: Number(formData.advance),
      serviceCharge: Number(formData.serviceCharge),
      utilityCost: Number(formData.utilityCost),
      availableSeats: Number(formData.availableSeats),
      totalSeats: Number(formData.totalSeats || formData.availableSeats),
      createdAt: mode === "edit" ? initialData.createdAt : "2026-11-30",
      rating: mode === "edit" ? initialData.rating : 4.8,
      reviewsCount: mode === "edit" ? initialData.reviewsCount : 1,
      popularity: mode === "edit" ? initialData.popularity : 90,
      furnished: formData.amenities.furnished,
      houseRules:
        typeof formData.houseRulesText === "string"
          ? formData.houseRulesText.split(",").map((s) => s.trim()).filter(Boolean)
          : formData.houseRules || ["BUBT students preferred"],
      owner: {
        name: formData.ownerName || initialData?.owner?.name || "Demo Host",
        role: "Property Host (Demo)",
        phone: formData.ownerPhone || initialData?.owner?.phone || "+880 1700-000000",
        responseTime: "Usually replies in 15 mins",
        verified: true
      },
      images:
        mode === "edit" && initialData.images?.length
          ? [formData.imageUrl || initialData.images[0], ...initialData.images.slice(1)]
          : [formData.imageUrl || PHOTOS.rooms[0], PHOTOS.interiors[1], PHOTOS.interiors[0]],
      reviews: mode === "edit" ? initialData.reviews : []
    };

    onSave(payload);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111C3A] border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h1 className="text-2xl font-extrabold">
              {mode === "edit" ? "Edit Accommodation Listing" : "Post New Student Accommodation"}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Frontend demo form — saved directly to your browser&apos;s localStorage.
            </p>
          </div>
          <button onClick={onCancel} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="p-3.5 mb-5 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 text-xs font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">Listing Title *</label>
              <input
                type="text"
                required
                placeholder="e.g., Rupnagar Sunshine Boys Mess - 2 Seats"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Accommodation Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
              >
                <option value="Hostel">Hostel</option>
                <option value="Mess">Mess</option>
                <option value="Sublet">Sublet</option>
                <option value="Flat Sharing">Flat Sharing</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Location</label>
              <select
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
              >
                {LOCATIONS_DATA.map((l) => (
                  <option key={l.name} value={l.name}>{l.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Monthly Rent (BDT ৳)</label>
              <input
                type="number"
                required
                value={formData.rent}
                onChange={(e) => setFormData({ ...formData, rent: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Advance Deposit (BDT ৳)</label>
              <input
                type="number"
                value={formData.advance}
                onChange={(e) => setFormData({ ...formData, advance: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Gender Preference</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Any">Any</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Room Type & Seats</label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={formData.roomType}
                  onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                >
                  <option value="Single">Single</option>
                  <option value="Double">Double</option>
                  <option value="Shared">Shared</option>
                </select>
                <input
                  type="number"
                  min="1"
                  max="50"
                  placeholder="Seats"
                  value={formData.availableSeats}
                  onChange={(e) => setFormData({ ...formData, availableSeats: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">Cover Photo URL (with Instant Preview)</label>
              <div className="flex flex-col sm:flex-row gap-3 items-start">
                <input
                  type="url"
                  value={formData.imageUrl || (formData.images && formData.images[0]) || ""}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="flex-1 w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                />
                <SafeImage
                  src={formData.imageUrl || (formData.images && formData.images[0]) || PHOTOS.rooms[0]}
                  alt="Preview"
                  className="w-24 h-16 rounded-xl object-cover border border-slate-300 dark:border-slate-700 shrink-0"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">Full Description *</label>
              <textarea
                rows={4}
                required
                placeholder="Describe room ventilation, study environment, distance from BUBT, and nearby facilities..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-bold shadow-lg"
            >
              {mode === "edit" ? "Save Changes" : "Publish Accommodation"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}