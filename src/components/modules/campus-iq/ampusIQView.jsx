// 'use client';

// import React, { useState, useEffect, useRef, useMemo, useCallback, Suspense } from 'react';
// import * as THREE from 'three';
// import { Canvas, useFrame, useThree } from '@react-three/fiber';
// import {
//   OrbitControls,
//   Html,
//   Environment,
//   Float,
//   ContactShadows,
//   Line,
//   Sparkles,
//   Sky,
// } from '@react-three/drei';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   Search,
//   Building2,
//   Compass,
//   Map as MapIcon,
//   Navigation,
//   Layers,
//   DoorOpen,
//   Monitor,
//   BookOpen,
//   CreditCard,
//   Car,
//   Users,
//   Sparkles as SparklesIcon,
//   Sun,
//   Moon,
//   Maximize2,
//   Minimize2,
//   RotateCcw,
//   ZoomIn,
//   ZoomOut,
//   Eye,
//   EyeOff,
//   Star,
//   Clock,
//   AlertTriangle,
//   Accessibility,
//   Filter,
//   BarChart3,
//   ArrowLeft,
//   ChevronRight,
//   ChevronDown,
//   ChevronUp,
//   Menu,
//   X,
//   CheckCircle2,
//   MapPin,
//   Footprints,
//   GitCompare,
//   ShieldAlert,
//   Utensils,
//   HelpCircle,
//   Play,
//   Square,
//   SlidersHorizontal,
//   Info,
// } from 'lucide-react';

// // ============================================================================
// // EDITABLE CAMPUS DEMO DATA (Illustrative Model - Update with verified BUBT data)
// // ============================================================================
// // Note: Architectural dimensions, room numbers, floor assignments, and distances
// // below are illustrative demo representations for virtual campus exploration.

// const CAMPUS_META = {
//   universityName: 'Bangladesh University of Business and Technology (BUBT)',
//   shortName: 'BUBT CampusVerse 3D',
//   locationLabel: 'Rupnagar, Mirpur-2, Dhaka (Illustrative 3D Demo Model)',
//   disclaimer:
//     'Illustrative 3D Campus Simulation. Building layouts, room numbers, schedules, and distances are demo data for exploration and can be updated in CAMPUS_DATA.',
// };

// const CAMPUS_BUILDINGS = [
//   {
//     id: 'bldg-1',
//     number: 'Building 01',
//     name: 'Academic Building 1 — Administration & Computing',
//     shortName: 'Bldg 1 (Admin & CSE)',
//     code: 'B1',
//     position: [-14, 0, -10],
//     size: [11, 15, 8],
//     floorsCount: 5,
//     color: '#1e3a8a',
//     accent: '#06b6d4',
//     style: 'modern-tower',
//     departments: ['CSE', 'Administration', 'Accounts', 'Admission & Registration'],
//     description:
//       'Primary administrative hub housing Admissions, Accounts, Registrar offices, and core Computer Science & Engineering laboratories (Demo Layout).',
//     entrancePos: [-14, 0.2, -5.5],
//     emergencyExitPos: [-19.5, 0.2, -10],
//     hasElevator: true,
//     isAccessible: true,
//   },
//   {
//     id: 'bldg-2',
//     number: 'Building 02',
//     name: 'Academic Building 2 — Engineering & Sciences',
//     shortName: 'Bldg 2 (EEE & Science)',
//     code: 'B2',
//     position: [14, 0, -10],
//     size: [12, 18, 8.5],
//     floorsCount: 6,
//     color: '#312e81',
//     accent: '#8b5cf6',
//     style: 'stepped-glass',
//     departments: ['EEE', 'Textile Engineering', 'Mathematics & Statistics', 'Examination Control'],
//     description:
//       'Multi-storey engineering complex featuring hardware labs, simulation studios, lecture halls, and Examination Controller offices (Demo Layout).',
//     entrancePos: [14, 0.2, -5.2],
//     emergencyExitPos: [20, 0.2, -10],
//     hasElevator: true,
//     isAccessible: true,
//   },
//   {
//     id: 'bldg-3',
//     number: 'Building 03',
//     name: 'Academic Building 3 — Central Library & Business',
//     shortName: 'Bldg 3 (Library & BBA)',
//     code: 'B3',
//     position: [-14, 0, 11],
//     size: [11.5, 15, 8],
//     floorsCount: 5,
//     color: '#0f766e',
//     accent: '#22d3ee',
//     style: 'atrium-library',
//     departments: ['Central Library', 'BBA', 'Economics', 'Finance & Banking'],
//     description:
//       'Home to the BUBT Digital & Central Library, silent reading halls, seminar auditorium, and Business Administration faculty suites (Demo Layout).',
//     entrancePos: [-14, 0.2, 6.5],
//     emergencyExitPos: [-19.8, 0.2, 11],
//     hasElevator: true,
//     isAccessible: true,
//   },
//   {
//     id: 'bldg-4',
//     number: 'Building 04',
//     name: 'Academic Building 4 — Law, English & Media',
//     shortName: 'Bldg 4 (Law & Humanities)',
//     code: 'B4',
//     position: [14, 0, 11],
//     size: [10.5, 12, 8],
//     floorsCount: 4,
//     color: '#4c1d95',
//     accent: '#c084fc',
//     style: 'courtyard-wing',
//     departments: ['Law & Justice', 'English', 'Moot Court', 'IQAC & Research'],
//     description:
//       'Dedicated academic wing with Moot Courtroom, language labs, conference suites, and humanities classrooms (Demo Layout).',
//     entrancePos: [14, 0.2, 6.5],
//     emergencyExitPos: [19.3, 0.2, 11],
//     hasElevator: true,
//     isAccessible: true,
//   },
//   {
//     id: 'bldg-5',
//     number: 'Building 05',
//     name: 'Building 5 — Student Center, Cafeteria & Innovation Hub',
//     shortName: 'Bldg 5 (Cafeteria & Hub)',
//     code: 'B5',
//     position: [0, 0, -21],
//     size: [13, 9, 7],
//     floorsCount: 3,
//     color: '#1d4ed8',
//     accent: '#38bdf8',
//     style: 'pavilion-hub',
//     departments: ['Cafeteria', 'Student Affairs', 'Innovation & Robotics Club', 'Prayer Hall'],
//     description:
//       'Vibrant campus commons featuring the main student cafeteria, indoor common rooms, prayer facilities, and startup incubation labs (Demo Layout).',
//     entrancePos: [0, 0.2, -17],
//     emergencyExitPos: [6.5, 0.2, -21],
//     hasElevator: false,
//     isAccessible: true,
//   },
// ];

// const OUTDOOR_FACILITIES = [
//   {
//     id: 'fac-gate',
//     name: 'Main Entrance Gate & Security Plaza',
//     type: 'Gate',
//     category: 'Gate & Security',
//     buildingId: null,
//     position: [0, 0.3, 25],
//     description: 'Primary campus entry/exit checkpoint with ID card verification and visitor desk (Demo Location).',
//     capacity: '120 persons/min',
//     hours: '07:30 AM – 09:30 PM',
//     isAccessible: true,
//   },
//   {
//     id: 'fac-security',
//     name: 'Campus Security Control Post',
//     type: 'Security',
//     category: 'Gate & Security',
//     buildingId: null,
//     position: [-4.5, 0.3, 23.5],
//     description: '24/7 CCTV monitoring, lost & found, and emergency response station (Demo Location).',
//     capacity: '8 officers',
//     hours: '24/7 Active',
//     isAccessible: true,
//   },
//   {
//     id: 'fac-parking-car',
//     name: 'Faculty & Visitor Car Parking Zone',
//     type: 'Parking',
//     category: 'Parking',
//     buildingId: null,
//     position: [-21, 0.2, 20.5],
//     description: 'Marked asphalt parking bays for faculty vehicles and official visitors (Demo Location).',
//     capacity: '28 Cars',
//     hours: '07:30 AM – 09:30 PM',
//     isAccessible: true,
//   },
//   {
//     id: 'fac-parking-bike',
//     name: 'Student Motorcycle & Bicycle Bay',
//     type: 'Parking',
//     category: 'Parking',
//     buildingId: null,
//     position: [21, 0.2, 20.5],
//     description: 'Dedicated two-wheeler parking zone near East Avenue with security surveillance (Demo Location).',
//     capacity: '85 Motorcycles',
//     hours: '07:30 AM – 09:30 PM',
//     isAccessible: true,
//   },
//   {
//     id: 'fac-plaza',
//     name: 'Central Shaheed Minar & Green Quad',
//     type: 'Open Space',
//     category: 'Campus Grounds',
//     buildingId: null,
//     position: [0, 0.2, 1],
//     description: 'Landscaped central gathering lawn with outdoor benches, Wi-Fi hotspot, and shade trees (Demo Location).',
//     capacity: '450 Students',
//     hours: 'Open All Day',
//     isAccessible: true,
//   },
//   {
//     id: 'fac-outdoor-cafe',
//     name: 'Lakeside & Garden Coffee Kiosk',
//     type: 'Cafeteria',
//     category: 'Cafeteria',
//     buildingId: null,
//     position: [7.5, 0.2, -15.5],
//     description: 'Open-air refreshment seating adjacent to Building 5 Cafeteria (Demo Location).',
//     capacity: '60 Seats',
//     hours: '08:00 AM – 08:00 PM',
//     isAccessible: true,
//   },
// ];

// // Comprehensive Room Dataset across all 5 buildings (Illustrative Demo Data)
// const CAMPUS_ROOMS = [
//   // BUILDING 1
//   {
//     id: 'B1-101',
//     roomNumber: '101',
//     name: 'Admission & Information Desk',
//     buildingId: 'bldg-1',
//     floor: 1,
//     type: 'Registration',
//     category: 'Admin & Offices',
//     department: 'Admission & Registration',
//     capacity: 35,
//     facilities: ['Counseling Counters', 'Digital Queue Display', 'Brochure Kiosk', 'AC'],
//     classes: ['New Student Intake', 'Semester Registration'],
//     schedule: 'Sun–Thu: 09:00 AM – 05:00 PM (Demo)',
//     gridPos: [-2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-102',
//     roomNumber: '102',
//     name: 'Student Accounts & Billing Office',
//     buildingId: 'bldg-1',
//     floor: 1,
//     type: 'Accounts',
//     category: 'Admin & Offices',
//     department: 'Finance & Accounts',
//     capacity: 30,
//     facilities: ['Fee Payment Booths', 'POS Terminal', 'Receipt Verification', 'AC'],
//     classes: ['Tuition & Waiver Clearance'],
//     schedule: 'Sun–Thu: 09:00 AM – 04:30 PM (Demo)',
//     gridPos: [2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-103',
//     roomNumber: '103',
//     name: 'Office of the Registrar',
//     buildingId: 'bldg-1',
//     floor: 1,
//     type: 'Registrar',
//     category: 'Admin & Offices',
//     department: 'Registrar Secretariat',
//     capacity: 20,
//     facilities: ['Academic Records', 'Transcript Verification', 'Waiting Lounge'],
//     classes: ['Administrative Operations'],
//     schedule: 'Sun–Thu: 09:00 AM – 05:00 PM (Demo)',
//     gridPos: [-2.8, -1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-104',
//     roomNumber: '104',
//     name: 'Ground Washroom & Utility Block',
//     buildingId: 'bldg-1',
//     floor: 1,
//     type: 'Toilet',
//     category: 'Facilities',
//     department: 'Campus Maintenance',
//     capacity: 12,
//     facilities: ['Accessible Stall', 'Hand Dryers', 'Water Dispenser'],
//     classes: ['General Access'],
//     schedule: '07:30 AM – 09:30 PM (Demo)',
//     gridPos: [2.8, -1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-201',
//     roomNumber: '201',
//     name: 'CSE Software Engineering Lab 01',
//     buildingId: 'bldg-1',
//     floor: 2,
//     type: 'Computer Lab',
//     category: 'Labs',
//     department: 'CSE',
//     capacity: 45,
//     facilities: ['45 Core i7 Workstations', 'Dual Monitors', '4K Smart Projector', 'Gigabit LAN'],
//     classes: ['CSE-312 Software Engineering', 'CSE-214 OOP Lab'],
//     schedule: '08:30 AM – 06:30 PM (Demo)',
//     gridPos: [-2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-202',
//     roomNumber: '202',
//     name: 'AI, Data Science & Cloud Lab',
//     buildingId: 'bldg-1',
//     floor: 2,
//     type: 'Computer Lab',
//     category: 'Labs',
//     department: 'CSE',
//     capacity: 40,
//     facilities: ['RTX GPU Workstations', 'Linux/Windows Dual Boot', 'Interactive Whiteboard'],
//     classes: ['CSE-422 Machine Learning', 'CSE-410 Artificial Intelligence'],
//     schedule: '09:00 AM – 07:00 PM (Demo)',
//     gridPos: [2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-203',
//     roomNumber: '203',
//     name: 'Department of CSE Office',
//     buildingId: 'bldg-1',
//     floor: 2,
//     type: 'Department Office',
//     category: 'Admin & Offices',
//     department: 'CSE',
//     capacity: 18,
//     facilities: ['Chairman Chamber', 'Coordination Desk', 'Notice Board'],
//     classes: ['Departmental Advising'],
//     schedule: '09:00 AM – 05:00 PM (Demo)',
//     gridPos: [-2.8, -1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-301',
//     roomNumber: '301',
//     name: 'Smart Lecture Hall 301',
//     buildingId: 'bldg-1',
//     floor: 3,
//     type: 'Classroom',
//     category: 'Classrooms',
//     department: 'CSE',
//     capacity: 65,
//     facilities: ['Tiered Seating', 'Laser Projector', 'Podium Mic', 'AC'],
//     classes: ['CSE-101 Structured Programming', 'MAT-101 Differential Calculus'],
//     schedule: '08:30 AM – 05:30 PM (Demo)',
//     gridPos: [-2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-302',
//     roomNumber: '302',
//     name: 'CSE Faculty Lounge & Cubicles',
//     buildingId: 'bldg-1',
//     floor: 3,
//     type: 'Faculty Room',
//     category: 'Admin & Offices',
//     department: 'CSE',
//     capacity: 28,
//     facilities: ['24 Faculty Desks', 'Consultation Corner', 'High-Speed Wi-Fi'],
//     classes: ['Student Counseling Hours'],
//     schedule: '08:30 AM – 06:00 PM (Demo)',
//     gridPos: [2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-401',
//     roomNumber: '401',
//     name: 'Computer Networks & Cyber Security Lab',
//     buildingId: 'bldg-1',
//     floor: 4,
//     type: 'Computer Lab',
//     category: 'Labs',
//     department: 'CSE',
//     capacity: 42,
//     facilities: ['Cisco Router Racks', 'Packet Tracer Stations', 'Server Cabinet'],
//     classes: ['CSE-320 Computer Networks Lab', 'CSE-440 Cyber Security'],
//     schedule: '09:00 AM – 06:00 PM (Demo)',
//     gridPos: [-2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B1-501',
//     roomNumber: '501',
//     name: 'Academic Council & Syndicate Conference Hall',
//     buildingId: 'bldg-1',
//     floor: 5,
//     type: 'Conference Room',
//     category: 'Admin & Offices',
//     department: 'Administration',
//     capacity: 50,
//     facilities: ['Executive Oval Table', 'Video Conferencing Array', 'Acoustic Paneling'],
//     classes: ['Faculty Board Meetings', 'Thesis Defense'],
//     schedule: 'By Reservation (Demo)',
//     gridPos: [0, 1.4],
//     isAccessible: true,
//   },

//   // BUILDING 2
//   {
//     id: 'B2-101',
//     roomNumber: '101',
//     name: 'Controller of Examinations Office',
//     buildingId: 'bldg-2',
//     floor: 1,
//     type: 'Examination Office',
//     category: 'Admin & Offices',
//     department: 'Examination Control',
//     capacity: 25,
//     facilities: ['Admit Card Desk', 'Grade Sheet Counter', 'Secure Vault'],
//     classes: ['Midterm & Final Exam Coordination'],
//     schedule: '09:00 AM – 05:00 PM (Demo)',
//     gridPos: [-3.0, 1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B2-102',
//     roomNumber: '102',
//     name: 'Central Equipment & Lab Store',
//     buildingId: 'bldg-2',
//     floor: 1,
//     type: 'Store Room',
//     category: 'Facilities',
//     department: 'Logistics & Store',
//     capacity: 10,
//     facilities: ['Inventory Shelving', 'Oscilloscope Kits', 'Safety Lockers'],
//     classes: ['Lab Component Issue'],
//     schedule: '09:00 AM – 05:00 PM (Demo)',
//     gridPos: [3.0, -1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B2-201',
//     roomNumber: '201',
//     name: 'Digital Electronics & VLSI Lab',
//     buildingId: 'bldg-2',
//     floor: 2,
//     type: 'Computer Lab',
//     category: 'Labs',
//     department: 'EEE',
//     capacity: 40,
//     facilities: ['Digital Oscilloscopes', 'FPGA Trainer Boards', 'CAD Workstations'],
//     classes: ['EEE-204 Digital Logic Design', 'EEE-412 VLSI Design'],
//     schedule: '08:30 AM – 06:00 PM (Demo)',
//     gridPos: [-3.0, 1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B2-202',
//     roomNumber: '202',
//     name: 'Department of EEE Office',
//     buildingId: 'bldg-2',
//     floor: 2,
//     type: 'Department Office',
//     category: 'Admin & Offices',
//     department: 'EEE',
//     capacity: 16,
//     facilities: ['Chairman Office', 'Student Advising Desk'],
//     classes: ['EEE Course Registration'],
//     schedule: '09:00 AM – 05:00 PM (Demo)',
//     gridPos: [3.0, 1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B2-301',
//     roomNumber: '301',
//     name: 'Lecture Gallery 301',
//     buildingId: 'bldg-2',
//     floor: 3,
//     type: 'Classroom',
//     category: 'Classrooms',
//     department: 'EEE',
//     capacity: 70,
//     facilities: ['Dual Whiteboards', 'Ceiling Projector', 'Ergonomic Benches'],
//     classes: ['EEE-101 Electrical Circuits I', 'PHY-101 Engineering Physics'],
//     schedule: '08:30 AM – 05:30 PM (Demo)',
//     gridPos: [-3.0, 1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B2-401',
//     roomNumber: '401',
//     name: 'Textile Testing & CAD Simulation Lab',
//     buildingId: 'bldg-2',
//     floor: 4,
//     type: 'Computer Lab',
//     category: 'Labs',
//     department: 'Textile Engineering',
//     capacity: 36,
//     facilities: ['Garment CAD Suites', 'Fabric Spectrophotometer', 'Sample Racks'],
//     classes: ['TEX-308 Apparel Manufacturing CAD'],
//     schedule: '09:00 AM – 05:00 PM (Demo)',
//     gridPos: [3.0, 1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B2-501',
//     roomNumber: '501',
//     name: 'Engineering Faculty Suite',
//     buildingId: 'bldg-2',
//     floor: 5,
//     type: 'Faculty Room',
//     category: 'Admin & Offices',
//     department: 'EEE & Textile',
//     capacity: 30,
//     facilities: ['Individual Workstations', 'Research Discussion Table'],
//     classes: ['Faculty Office Hours'],
//     schedule: '09:00 AM – 06:00 PM (Demo)',
//     gridPos: [-3.0, -1.6],
//     isAccessible: true,
//   },
//   {
//     id: 'B2-601',
//     roomNumber: '601',
//     name: 'Dr. M. A. Wazed Miah Seminar Hall',
//     buildingId: 'bldg-2',
//     floor: 6,
//     type: 'Seminar Room',
//     category: 'Classrooms',
//     department: 'Engineering & Sciences',
//     capacity: 120,
//     facilities: ['Auditorium Seating', 'LED Wall', 'Surround Sound', 'Stage Podium'],
//     classes: ['IEEE Student Branch Seminars', 'Tech Workshops'],
//     schedule: 'Event Schedule (Demo)',
//     gridPos: [0, 1.4],
//     isAccessible: true,
//   },

//   // BUILDING 3
//   {
//     id: 'B3-101',
//     roomNumber: '101',
//     name: 'BBA Classroom 101',
//     buildingId: 'bldg-3',
//     floor: 1,
//     type: 'Classroom',
//     category: 'Classrooms',
//     department: 'BBA',
//     capacity: 65,
//     facilities: ['Smart Screen', 'Whiteboard', 'AC', 'Acoustic Ceiling'],
//     classes: ['BUS-101 Introduction to Business', 'MGT-201 Organizational Behavior'],
//     schedule: '08:30 AM – 05:30 PM (Demo)',
//     gridPos: [-2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B3-201',
//     roomNumber: '201',
//     name: 'BUBT Central Library — Main Reading & Stacks',
//     buildingId: 'bldg-3',
//     floor: 2,
//     type: 'Library',
//     category: 'Library',
//     department: 'Central Library',
//     capacity: 160,
//     facilities: ['45,000+ Books & Journals', 'Silent Study Carrels', 'RFID Checkout', 'AC'],
//     classes: ['Open Study & Research'],
//     schedule: '08:00 AM – 08:30 PM (Demo)',
//     gridPos: [0, 1.2],
//     isAccessible: true,
//   },
//   {
//     id: 'B3-301',
//     roomNumber: '301',
//     name: 'Digital E-Library & Research Repository',
//     buildingId: 'bldg-3',
//     floor: 3,
//     type: 'Library',
//     category: 'Library',
//     department: 'Central Library',
//     capacity: 55,
//     facilities: ['IEEE & Emerald Access Terminals', 'Thesis Archive', 'Group Pods'],
//     classes: ['Graduate Research Access'],
//     schedule: '08:30 AM – 08:00 PM (Demo)',
//     gridPos: [-2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B3-302',
//     roomNumber: '302',
//     name: 'FinTech & Financial Modeling Lab',
//     buildingId: 'bldg-3',
//     floor: 3,
//     type: 'Computer Lab',
//     category: 'Labs',
//     department: 'Finance & Banking',
//     capacity: 38,
//     facilities: ['Financial Terminal Simulators', 'SPSS & Stata Workstations'],
//     classes: ['FIN-405 Portfolio Management'],
//     schedule: '09:30 AM – 05:30 PM (Demo)',
//     gridPos: [2.8, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B3-401',
//     roomNumber: '401',
//     name: 'Department of Business Administration Office',
//     buildingId: 'bldg-3',
//     floor: 4,
//     type: 'Department Office',
//     category: 'Admin & Offices',
//     department: 'BBA',
//     capacity: 22,
//     facilities: ['Dean & Chairman Chambers', 'MBA Coordination Desk'],
//     classes: ['BBA/MBA Advising'],
//     schedule: '09:00 AM – 06:00 PM (Demo)',
//     gridPos: [-2.8, -1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B3-501',
//     roomNumber: '501',
//     name: 'Executive MBA Meeting & Case Room',
//     buildingId: 'bldg-3',
//     floor: 5,
//     type: 'Meeting Room',
//     category: 'Admin & Offices',
//     department: 'BBA',
//     capacity: 32,
//     facilities: ['U-Shape Executive Seating', 'Telepresence Screen'],
//     classes: ['EMBA Case Studies'],
//     schedule: 'Fri–Sat & Evenings (Demo)',
//     gridPos: [0, 1.4],
//     isAccessible: true,
//   },

//   // BUILDING 4
//   {
//     id: 'B4-101',
//     roomNumber: '101',
//     name: 'BUBT Moot Courtroom',
//     buildingId: 'bldg-4',
//     floor: 1,
//     type: 'Seminar Room',
//     category: 'Classrooms',
//     department: 'Law & Justice',
//     capacity: 60,
//     facilities: ['Judge Bench', 'Advocate Podiums', 'Witness Box', 'Recording System'],
//     classes: ['LAW-410 Moot Court & Mock Trial'],
//     schedule: '09:00 AM – 05:00 PM (Demo)',
//     gridPos: [0, 1.4],
//     isAccessible: true,
//   },
//   {
//     id: 'B4-201',
//     roomNumber: '201',
//     name: 'Interactive English Language & Phonetics Lab',
//     buildingId: 'bldg-4',
//     floor: 2,
//     type: 'Computer Lab',
//     category: 'Labs',
//     department: 'English',
//     capacity: 36,
//     facilities: ['Audio Booths', 'Headset Consoles', 'Pronunciation Software'],
//     classes: ['ENG-102 Listening & Speaking Lab'],
//     schedule: '08:30 AM – 05:00 PM (Demo)',
//     gridPos: [-2.5, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B4-202',
//     roomNumber: '202',
//     name: 'Humanities Lecture Room 202',
//     buildingId: 'bldg-4',
//     floor: 2,
//     type: 'Classroom',
//     category: 'Classrooms',
//     department: 'English',
//     capacity: 55,
//     facilities: ['Projector', 'Whiteboard', 'AC'],
//     classes: ['ENG-205 Romantic Poetry', 'LAW-105 Jurisprudence'],
//     schedule: '08:30 AM – 05:00 PM (Demo)',
//     gridPos: [2.5, 1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B4-301',
//     roomNumber: '301',
//     name: 'Departments of Law & English Offices',
//     buildingId: 'bldg-4',
//     floor: 3,
//     type: 'Department Office',
//     category: 'Admin & Offices',
//     department: 'Law & English',
//     capacity: 20,
//     facilities: ['Department Chairs', 'Faculty Consultation Room'],
//     classes: ['Academic Advising'],
//     schedule: '09:00 AM – 05:00 PM (Demo)',
//     gridPos: [-2.5, -1.5],
//     isAccessible: true,
//   },
//   {
//     id: 'B4-401',
//     roomNumber: '401',
//     name: 'IQAC & Research Cell Conference Room',
//     buildingId: 'bldg-4',
//     floor: 4,
//     type: 'Conference Room',
//     category: 'Admin & Offices',
//     department: 'IQAC & Research',
//     capacity: 30,
//     facilities: ['Smart Board', 'Journal Archive', 'Conference Table'],
//     classes: ['Quality Assurance Workshops'],
//     schedule: '09:00 AM – 05:00 PM (Demo)',
//     gridPos: [0, 1.4],
//     isAccessible: true,
//   },

//   // BUILDING 5
//   {
//     id: 'B5-101',
//     roomNumber: '101',
//     name: 'Central Student & Faculty Cafeteria',
//     buildingId: 'bldg-5',
//     floor: 1,
//     type: 'Cafeteria',
//     category: 'Cafeteria',
//     department: 'Campus Dining',
//     capacity: 180,
//     facilities: ['Hygienic Food Counters', '45 Dining Tables', 'Digital Menu Board', 'Handwash Zone'],
//     classes: ['Breakfast, Lunch & Snacks'],
//     schedule: '07:45 AM – 08:30 PM (Demo)',
//     gridPos: [0, 1.2],
//     isAccessible: true,
//   },
//   {
//     id: 'B5-201',
//     roomNumber: '201',
//     name: 'Student Common Room & Indoor Games Lounge',
//     buildingId: 'bldg-5',
//     floor: 2,
//     type: 'Common Room',
//     category: 'Facilities',
//     department: 'Student Affairs',
//     capacity: 75,
//     facilities: ['Table Tennis', 'Chess & Carrom', 'Lounge Seating', 'Charging Stations'],
//     classes: ['Student Recreation'],
//     schedule: '08:30 AM – 07:30 PM (Demo)',
//     gridPos: [-3.0, 1.2],
//     isAccessible: true,
//   },
//   {
//     id: 'B5-202',
//     roomNumber: '202',
//     name: 'BUBT Robotics & Innovation Club Lab',
//     buildingId: 'bldg-5',
//     floor: 2,
//     type: 'Computer Lab',
//     category: 'Labs',
//     department: 'Student Innovation',
//     capacity: 30,
//     facilities: ['3D Printers', 'Soldering Stations', 'IoT Kits', 'Testing Arena'],
//     classes: ['BUBT IT Club & Robotics Workshops'],
//     schedule: '10:00 AM – 07:00 PM (Demo)',
//     gridPos: [3.0, 1.2],
//     isAccessible: true,
//   },
//   {
//     id: 'B5-301',
//     roomNumber: '301',
//     name: 'Central Prayer Hall (Male & Female Sections)',
//     buildingId: 'bldg-5',
//     floor: 3,
//     type: 'Prayer Room',
//     category: 'Facilities',
//     department: 'Campus Welfare',
//     capacity: 140,
//     facilities: ['Wudu / Ablution Area', 'Carpeted Hall', 'Separate Partitioned Wings'],
//     classes: ['Daily Prayers & Jummah'],
//     schedule: '07:30 AM – 09:00 PM (Demo)',
//     gridPos: [0, 1.2],
//     isAccessible: false,
//   },
// ];

// // Campus Navigation Waypoint Graph (Illustrative coordinates in 3D space)
// const NAV_NODES = {
//   gate: { id: 'gate', label: 'Main Entrance Gate', pos: [0, 0.3, 24] },
//   security: { id: 'security', label: 'Security Control Post', pos: [-4.5, 0.3, 22.5] },
//   car_park: { id: 'car_park', label: 'Car Parking Zone', pos: [-18, 0.3, 19] },
//   bike_park: { id: 'bike_park', label: 'Motorcycle Parking Bay', pos: [18, 0.3, 19] },
//   south_plaza: { id: 'south_plaza', label: 'South Avenue Junction', pos: [0, 0.3, 16] },
//   sw_junction: { id: 'sw_junction', label: 'Southwest Pathway', pos: [-14, 0.3, 16] },
//   se_junction: { id: 'se_junction', label: 'Southeast Pathway', pos: [14, 0.3, 16] },
//   central_quad: { id: 'central_quad', label: 'Central Green Quad', pos: [0, 0.3, 1] },
//   w_avenue: { id: 'w_avenue', label: 'West Academic Walk', pos: [-14, 0.3, 1] },
//   e_avenue: { id: 'e_avenue', label: 'East Academic Walk', pos: [14, 0.3, 1] },
//   north_plaza: { id: 'north_plaza', label: 'North Commons Junction', pos: [0, 0.3, -12] },
//   'bldg-1': { id: 'bldg-1', label: 'Building 01 Entrance', pos: [-14, 0.3, -5.5] },
//   'bldg-2': { id: 'bldg-2', label: 'Building 02 Entrance', pos: [14, 0.3, -5.2] },
//   'bldg-3': { id: 'bldg-3', label: 'Building 03 Entrance', pos: [-14, 0.3, 6.5] },
//   'bldg-4': { id: 'bldg-4', label: 'Building 04 Entrance', pos: [14, 0.3, 6.5] },
//   'bldg-5': { id: 'bldg-5', label: 'Building 05 (Cafeteria) Entrance', pos: [0, 0.3, -17] },
// };

// const NAV_EDGES = [
//   ['gate', 'security'],
//   ['gate', 'south_plaza'],
//   ['south_plaza', 'sw_junction'],
//   ['south_plaza', 'se_junction'],
//   ['south_plaza', 'central_quad'],
//   ['sw_junction', 'car_park'],
//   ['sw_junction', 'bldg-3'],
//   ['se_junction', 'bike_park'],
//   ['se_junction', 'bldg-4'],
//   ['bldg-3', 'w_avenue'],
//   ['w_avenue', 'central_quad'],
//   ['w_avenue', 'bldg-1'],
//   ['bldg-4', 'e_avenue'],
//   ['e_avenue', 'central_quad'],
//   ['e_avenue', 'bldg-2'],
//   ['central_quad', 'north_plaza'],
//   ['north_plaza', 'bldg-1'],
//   ['north_plaza', 'bldg-2'],
//   ['north_plaza', 'bldg-5'],
// ];

// // ============================================================================
// // PATHFINDING & HELPER UTILITIES
// // ============================================================================

// function computeShortestPath(startNodeId, endNodeId) {
//   if (!NAV_NODES[startNodeId] || !NAV_NODES[endNodeId]) return [];
//   if (startNodeId === endNodeId) return [startNodeId];

//   const adj = {};
//   Object.keys(NAV_NODES).forEach((k) => (adj[k] = []));
//   NAV_EDGES.forEach(([a, b]) => {
//     const pa = NAV_NODES[a].pos;
//     const pb = NAV_NODES[b].pos;
//     const dist = Math.hypot(pa[0] - pb[0], pa[2] - pb[2]);
//     adj[a].push({ node: b, dist });
//     adj[b].push({ node: a, dist });
//   });

//   const dists = {};
//   const prev = {};
//   const visited = new Set();
//   Object.keys(NAV_NODES).forEach((k) => (dists[k] = Infinity));
//   dists[startNodeId] = 0;

//   while (visited.size < Object.keys(NAV_NODES).length) {
//     let u = null;
//     let best = Infinity;
//     for (const k of Object.keys(NAV_NODES)) {
//       if (!visited.has(k) && dists[k] < best) {
//         best = dists[k];
//         u = k;
//       }
//     }
//     if (!u || u === endNodeId) break;
//     visited.add(u);
//     for (const edge of adj[u]) {
//       const alt = dists[u] + edge.dist;
//       if (alt < dists[edge.node]) {
//         dists[edge.node] = alt;
//         prev[edge.node] = u;
//       }
//     }
//   }

//   const path = [];
//   let curr = endNodeId;
//   while (curr) {
//     path.unshift(curr);
//     curr = prev[curr];
//   }
//   return path[0] === startNodeId ? path : [];
// }

// function getRoomBadgeColor(type) {
//   switch (type) {
//     case 'Computer Lab':
//       return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
//     case 'Classroom':
//     case 'Seminar Room':
//       return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
//     case 'Library':
//       return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
//     case 'Accounts':
//     case 'Registration':
//     case 'Registrar':
//     case 'Department Office':
//     case 'Examination Office':
//     case 'Conference Room':
//     case 'Meeting Room':
//     case 'Faculty Room':
//       return 'bg-violet-500/20 text-violet-300 border-violet-500/40';
//     case 'Cafeteria':
//       return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
//     default:
//       return 'bg-slate-500/20 text-slate-300 border-slate-500/40';
//   }
// }

// // ============================================================================
// // 3D PROCEDURAL SCENE COMPONENTS
// // ============================================================================

// function InstancedCampusTrees({ isDark }) {
//   const trunkRef = useRef();
//   const crownRef = useRef();

//   const treePositions = useMemo(
//     () => [
//       [-6.5, 0, 5],
//       [6.5, 0, 5],
//       [-6.5, 0, -3.5],
//       [6.5, 0, -3.5],
//       [-23, 0, -16],
//       [-23, 0, -2],
//       [-23, 0, 10],
//       [23, 0, -16],
//       [23, 0, -2],
//       [23, 0, 10],
//       [-10, 0, -22],
//       [10, 0, -22],
//       [-8, 0, 21],
//       [8, 0, 21],
//       [-14, 0, 24.5],
//       [14, 0, 24.5],
//       [-4.2, 0, 10.5],
//       [4.2, 0, 10.5],
//     ],
//     []
//   );

//   useEffect(() => {
//     const dummy = new THREE.Object3D();
//     treePositions.forEach((pos, i) => {
//       const scale = 0.85 + ((i * 7) % 5) * 0.1;
//       dummy.position.set(pos[0], 0.9 * scale, pos[2]);
//       dummy.scale.set(scale, scale, scale);
//       dummy.updateMatrix();
//       if (trunkRef.current) trunkRef.current.setMatrixAt(i, dummy.matrix);

//       dummy.position.set(pos[0], 2.4 * scale, pos[2]);
//       dummy.scale.set(scale, scale * 1.15, scale);
//       dummy.updateMatrix();
//       if (crownRef.current) crownRef.current.setMatrixAt(i, dummy.matrix);
//     });
//     if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;
//     if (crownRef.current) crownRef.current.instanceMatrix.needsUpdate = true;
//   }, [treePositions]);

//   return (
//     <group>
//       <instancedMesh ref={trunkRef} args={[null, null, treePositions.length]} castShadow>
//         <cylinderGeometry args={[0.16, 0.24, 1.8, 8]} />
//         <meshStandardMaterial color="#5c3a21" roughness={0.9} />
//       </instancedMesh>
//       <instancedMesh ref={crownRef} args={[null, null, treePositions.length]} castShadow receiveShadow>
//         <dodecahedronGeometry args={[1.15, 1]} />
//         <meshStandardMaterial color={isDark ? '#0f5132' : '#16a34a'} roughness={0.75} />
//       </instancedMesh>
//     </group>
//   );
// }

// function StreetLights({ isDark }) {
//   const lightCoords = useMemo(
//     () => [
//       [-3.2, 0, 19],
//       [3.2, 0, 19],
//       [-3.2, 0, 8],
//       [3.2, 0, 8],
//       [-3.2, 0, -6],
//       [3.2, 0, -6],
//       [-10.5, 0, 14.5],
//       [10.5, 0, 14.5],
//       [-10.5, 0, -13.5],
//       [10.5, 0, -13.5],
//     ],
//     []
//   );

//   return (
//     <group>
//       {lightCoords.map(([x, , z], idx) => (
//         <group key={idx} position={[x, 0, z]}>
//           <mesh position={[0, 1.8, 0]} castShadow>
//             <cylinderGeometry args={[0.06, 0.1, 3.6, 8]} />
//             <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
//           </mesh>
//           <mesh position={[0, 3.65, 0]}>
//             <sphereGeometry args={[0.2, 10, 10]} />
//             <meshStandardMaterial
//               color="#e0f2fe"
//               emissive={isDark ? '#38bdf8' : '#fef08a'}
//               emissiveIntensity={isDark ? 2.4 : 0.4}
//             />
//           </mesh>
//         </group>
//       ))}
//     </group>
//   );
// }

// function CampusGroundAndInfrastructure({ isDark, onSelectOutdoor, selectedOutdoorId, showEmergency }) {
//   return (
//     <group>
//       {/* Main Base Terrain */}
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
//         <planeGeometry args={[90, 90]} />
//         <meshStandardMaterial color={isDark ? '#070d1f' : '#cbd5e1'} roughness={0.95} />
//       </mesh>

//       {/* Campus Boundary Lawn */}
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
//         <planeGeometry args={[56, 56]} />
//         <meshStandardMaterial color={isDark ? '#0c2426' : '#4ade80'} roughness={0.9} />
//       </mesh>

//       {/* Perimeter Compound Wall */}
//       {[
//         { pos: [0, 0.7, -28], size: [56.4, 1.4, 0.4] },
//         { pos: [-28, 0.7, 0], size: [0.4, 1.4, 56.4] },
//         { pos: [28, 0.7, 0], size: [0.4, 1.4, 56.4] },
//         { pos: [-16.5, 0.7, 28], size: [23.4, 1.4, 0.4] },
//         { pos: [16.5, 0.7, 28], size: [23.4, 1.4, 0.4] },
//       ].map((wall, i) => (
//         <mesh key={i} position={wall.pos} castShadow receiveShadow>
//           <boxGeometry args={wall.size} />
//           <meshStandardMaterial color={isDark ? '#1e293b' : '#94a3b8'} roughness={0.8} />
//         </mesh>
//       ))}

//       {/* Internal Campus Roads (Asphalt) */}
//       {/* Central North-South Boulevard */}
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 5.5]} receiveShadow>
//         <planeGeometry args={[4.4, 45]} />
//         <meshStandardMaterial color={isDark ? '#1e293b' : '#475569'} roughness={0.85} />
//       </mesh>
//       {/* South Cross Avenue */}
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 16]} receiveShadow>
//         <planeGeometry args={[46, 3.6]} />
//         <meshStandardMaterial color={isDark ? '#1e293b' : '#475569'} roughness={0.85} />
//       </mesh>
//       {/* North Cross Avenue */}
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -13]} receiveShadow>
//         <planeGeometry args={[34, 3.4]} />
//         <meshStandardMaterial color={isDark ? '#1e293b' : '#475569'} roughness={0.85} />
//       </mesh>
//       {/* West & East Pedestrian Walkways */}
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-14, 0.025, 1]} receiveShadow>
//         <planeGeometry args={[2.6, 30]} />
//         <meshStandardMaterial color={isDark ? '#334155' : '#cbd5e1'} roughness={0.75} />
//       </mesh>
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[14, 0.025, 1]} receiveShadow>
//         <planeGeometry args={[2.6, 30]} />
//         <meshStandardMaterial color={isDark ? '#334155' : '#cbd5e1'} roughness={0.75} />
//       </mesh>

//       {/* Central Green Quad & Monument Plaza */}
//       <group
//         position={[0, 0.04, 1]}
//         onClick={(e) => {
//           e.stopPropagation();
//           onSelectOutdoor(OUTDOOR_FACILITIES.find((f) => f.id === 'fac-plaza'));
//         }}
//       >
//         <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
//           <circleGeometry args={[5.2, 32]} />
//           <meshStandardMaterial
//             color={selectedOutdoorId === 'fac-plaza' ? '#0891b2' : isDark ? '#134e4a' : '#22c55e'}
//             roughness={0.8}
//           />
//         </mesh>
//         {/* Decorative Architectural Monument / Clock Spire */}
//         <mesh position={[0, 0.25, 0]} castShadow>
//           <cylinderGeometry args={[2.2, 2.5, 0.4, 24]} />
//           <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
//         </mesh>
//         <mesh position={[0, 1.8, 0]} castShadow>
//           <boxGeometry args={[0.35, 3.1, 0.35]} />
//           <meshStandardMaterial color="#f8fafc" metalness={0.3} roughness={0.3} />
//         </mesh>
//         <mesh position={[-0.7, 1.4, 0]} castShadow>
//           <boxGeometry args={[0.28, 2.3, 0.28]} />
//           <meshStandardMaterial color="#cbd5e1" />
//         </mesh>
//         <mesh position={[0.7, 1.4, 0]} castShadow>
//           <boxGeometry args={[0.28, 2.3, 0.28]} />
//           <meshStandardMaterial color="#cbd5e1" />
//         </mesh>
//         <mesh position={[0, 1.5, -0.25]}>
//           <circleGeometry args={[0.85, 24]} />
//           <meshStandardMaterial color="#dc2626" emissive="#ef4444" emissiveIntensity={0.4} />
//         </mesh>
//       </group>

//       {/* Main Entrance Gate Archway */}
//       <group
//         position={[0, 0, 27.6]}
//         onClick={(e) => {
//           e.stopPropagation();
//           onSelectOutdoor(OUTDOOR_FACILITIES.find((f) => f.id === 'fac-gate'));
//         }}
//       >
//         <mesh position={[-4.5, 2.4, 0]} castShadow>
//           <boxGeometry args={[1.1, 4.8, 1.2]} />
//           <meshStandardMaterial color="#1e3a8a" metalness={0.4} roughness={0.4} />
//         </mesh>
//         <mesh position={[4.5, 2.4, 0]} castShadow>
//           <boxGeometry args={[1.1, 4.8, 1.2]} />
//           <meshStandardMaterial color="#1e3a8a" metalness={0.4} roughness={0.4} />
//         </mesh>
//         <mesh position={[0, 4.6, 0]} castShadow>
//           <boxGeometry args={[10.6, 1.1, 1.4]} />
//           <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.3} />
//         </mesh>
//         <mesh position={[0, 4.6, 0.72]}>
//           <boxGeometry args={[8.5, 0.55, 0.08]} />
//           <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.9} />
//         </mesh>
//       </group>

//       {/* Security Control Booth */}
//       <group
//         position={[-4.5, 0, 23.5]}
//         onClick={(e) => {
//           e.stopPropagation();
//           onSelectOutdoor(OUTDOOR_FACILITIES.find((f) => f.id === 'fac-security'));
//         }}
//       >
//         <mesh position={[0, 1.1, 0]} castShadow>
//           <boxGeometry args={[2.2, 2.2, 2.0]} />
//           <meshStandardMaterial color="#1e40af" roughness={0.4} />
//         </mesh>
//         <mesh position={[0, 2.35, 0]} castShadow>
//           <boxGeometry args={[2.6, 0.3, 2.4]} />
//           <meshStandardMaterial color="#06b6d4" />
//         </mesh>
//       </group>

//       {/* Car Parking Lot (Southwest) */}
//       <group
//         position={[-21, 0.03, 20.5]}
//         onClick={(e) => {
//           e.stopPropagation();
//           onSelectOutdoor(OUTDOOR_FACILITIES.find((f) => f.id === 'fac-parking-car'));
//         }}
//       >
//         <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
//           <planeGeometry args={[9.5, 7.5]} />
//           <meshStandardMaterial color="#0f172a" roughness={0.9} />
//         </mesh>
//         {/* Stylized Parked Cars */}
//         {[
//           [-2.8, -1.8, '#38bdf8'],
//           [-0.8, -1.8, '#e2e8f0'],
//           [1.2, -1.8, '#818cf8'],
//           [-2.8, 1.8, '#f43f5e'],
//           [1.2, 1.8, '#34d399'],
//         ].map(([cx, cz, col], i) => (
//           <group key={i} position={[cx, 0.35, cz]}>
//             <mesh castShadow>
//               <boxGeometry args={[1.3, 0.5, 2.4]} />
//               <meshStandardMaterial color={col} metalness={0.6} roughness={0.25} />
//             </mesh>
//             <mesh position={[0, 0.38, -0.1]}>
//               <boxGeometry args={[1.05, 0.35, 1.3]} />
//               <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.1} />
//             </mesh>
//           </group>
//         ))}
//       </group>

//       {/* Motorcycle Parking Bay (Southeast) */}
//       <group
//         position={[21, 0.03, 20.5]}
//         onClick={(e) => {
//           e.stopPropagation();
//           onSelectOutdoor(OUTDOOR_FACILITIES.find((f) => f.id === 'fac-parking-bike'));
//         }}
//       >
//         <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
//           <planeGeometry args={[9.5, 7.5]} />
//           <meshStandardMaterial color="#1e293b" roughness={0.9} />
//         </mesh>
//         {/* Canopy Shade */}
//         <mesh position={[0, 2.2, 0]} castShadow>
//           <boxGeometry args={[8.5, 0.15, 6.2]} />
//           <meshStandardMaterial color="#0284c7" transparent opacity={0.75} />
//         </mesh>
//         {[-3.8, 3.8].map((px) =>
//           [-2.6, 2.6].map((pz) => (
//             <mesh key={`${px}-${pz}`} position={[px, 1.1, pz]}>
//               <cylinderGeometry args={[0.08, 0.08, 2.2, 8]} />
//               <meshStandardMaterial color="#94a3b8" />
//             </mesh>
//           ))
//         )}
//       </group>

//       {/* Outdoor Benches */}
//       {[
//         [-5.2, 0.3, 1],
//         [5.2, 0.3, 1],
//         [-8, 0.3, -12],
//         [8, 0.3, -12],
//       ].map(([bx, by, bz], idx) => (
//         <mesh key={idx} position={[bx, by, bz]} castShadow>
//           <boxGeometry args={[1.6, 0.45, 0.6]} />
//           <meshStandardMaterial color="#b45309" roughness={0.7} />
//         </mesh>
//       ))}

//       {/* Emergency Exit Markers when toggled */}
//       {showEmergency &&
//         CAMPUS_BUILDINGS.map((b) => (
//           <group key={`em-${b.id}`} position={b.emergencyExitPos}>
//             <mesh position={[0, 1.2, 0]}>
//               <cylinderGeometry args={[0.25, 0.25, 2.4, 12]} />
//               <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1.5} />
//             </mesh>
//             <Html position={[0, 2.8, 0]} center distanceFactor={25}>
//               <div className="px-2 py-0.5 rounded bg-red-600/95 text-white text-[10px] font-bold tracking-wider uppercase shadow-lg border border-red-300 whitespace-nowrap animate-pulse">
//                 EXIT • {b.code}
//               </div>
//             </Html>
//           </group>
//         ))}

//       <InstancedCampusTrees isDark={isDark} />
//       <StreetLights isDark={isDark} />
//     </group>
//   );
// }

// // Detailed Procedural Multi-Storey Academic Building
// function ProceduralAcademicBuilding({
//   building,
//   isSelected,
//   isHovered,
//   isVisible,
//   exploreMode,
//   selectedFloor,
//   selectedRoomId,
//   highlightFilter,
//   onSelectBuilding,
//   onDoubleClickBuilding,
//   onHoverBuilding,
//   onSelectFloor,
//   onSelectRoom,
// }) {
//   const groupRef = useRef();
//   const [w, totalH, d] = building.size;
//   const floorHeight = totalH / building.floorsCount;
//   const isThisBuildingInCutaway = exploreMode && isSelected;

//   const buildingRooms = useMemo(
//     () => CAMPUS_ROOMS.filter((r) => r.buildingId === building.id),
//     [building.id]
//   );

//   // Check if building matches active category highlight filter
//   const hasHighlightedCategory = useMemo(() => {
//     if (!highlightFilter || highlightFilter === 'all') return false;
//     return buildingRooms.some((r) => {
//       if (highlightFilter === 'labs') return r.type === 'Computer Lab';
//       if (highlightFilter === 'classrooms')
//         return r.type === 'Classroom' || r.type === 'Seminar Room';
//       if (highlightFilter === 'offices')
//         return [
//           'Accounts',
//           'Registration',
//           'Registrar',
//           'Department Office',
//           'Examination Office',
//           'Faculty Room',
//           'Conference Room',
//           'Meeting Room',
//         ].includes(r.type);
//       if (highlightFilter === 'library') return r.type === 'Library';
//       if (highlightFilter === 'cafeteria') return r.type === 'Cafeteria';
//       return false;
//     });
//   }, [highlightFilter, buildingRooms]);

//   useFrame((_, delta) => {
//     if (!groupRef.current) return;
//     const targetY = !isThisBuildingInCutaway && isHovered ? 0.35 : 0;
//     groupRef.current.position.y = THREE.MathUtils.lerp(
//       groupRef.current.position.y,
//       targetY,
//       delta * 8
//     );
//   });

//   if (!isVisible) return null;

//   return (
//     <group
//       ref={groupRef}
//       position={[building.position[0], 0, building.position[2]]}
//       onClick={(e) => {
//         e.stopPropagation();
//         if (!isThisBuildingInCutaway) {
//           onSelectBuilding(building);
//         }
//       }}
//       onDoubleClick={(e) => {
//         e.stopPropagation();
//         onDoubleClickBuilding(building);
//       }}
//       onPointerOver={(e) => {
//         e.stopPropagation();
//         onHoverBuilding(building.id);
//         document.body.style.cursor = 'pointer';
//       }}
//       onPointerOut={(e) => {
//         e.stopPropagation();
//         onHoverBuilding(null);
//         document.body.style.cursor = 'auto';
//       }}
//     >
//       {/* Ground Plinth / Foundation */}
//       <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
//         <boxGeometry args={[w + 1.0, 0.3, d + 1.0]} />
//         <meshStandardMaterial color="#1e293b" roughness={0.7} />
//       </mesh>

//       {/* Entrance Portico & Columns */}
//       <group position={[0, 0.3, d / 2 + 0.65]}>
//         <mesh position={[0, 2.3, 0]} castShadow>
//           <boxGeometry args={[3.8, 0.35, 1.4]} />
//           <meshStandardMaterial
//             color={building.accent}
//             emissive={building.accent}
//             emissiveIntensity={0.35}
//           />
//         </mesh>
//         {[-1.5, 1.5].map((cx) => (
//           <mesh key={cx} position={[cx, 1.15, 0.45]} castShadow>
//             <cylinderGeometry args={[0.16, 0.18, 2.3, 12]} />
//             <meshStandardMaterial color="#e2e8f0" metalness={0.4} roughness={0.3} />
//           </mesh>
//         ))}
//         {/* Glass Double Doors */}
//         <mesh position={[0, 1.1, -0.55]}>
//           <boxGeometry args={[2.2, 2.1, 0.12]} />
//           <meshStandardMaterial
//             color="#38bdf8"
//             emissive="#0284c7"
//             emissiveIntensity={0.5}
//             transparent
//             opacity={0.8}
//           />
//         </mesh>
//       </group>

//       {/* Stacked Procedural Floors */}
//       {Array.from({ length: building.floorsCount }).map((_, idx) => {
//         const floorNum = idx + 1;
//         const isFloorSelected = isThisBuildingInCutaway && selectedFloor === floorNum;
//         const isOtherFloorInCutaway = isThisBuildingInCutaway && selectedFloor !== floorNum;

//         // Vertical separation in Floor Explorer Cutaway mode
//         let yOffset = 0.3 + idx * floorHeight + floorHeight / 2;
//         if (isThisBuildingInCutaway) {
//           if (floorNum > selectedFloor) {
//             yOffset += 3.2; // Lift upper floors cleanly out of the way
//           } else if (floorNum === selectedFloor) {
//             yOffset += 0.6;
//           }
//         }

//         const floorRooms = buildingRooms.filter((r) => r.floor === floorNum);
//         const wallOpacity = isOtherFloorInCutaway ? 0.16 : isFloorSelected ? 0.35 : 1;
//         const isTransparent = wallOpacity < 1;

//         return (
//           <group key={floorNum} position={[0, yOffset, 0]}>
//             {/* Floor Slab */}
//             <mesh
//               position={[0, -floorHeight / 2 + 0.12, 0]}
//               receiveShadow
//               castShadow={!isTransparent}
//               onClick={(e) => {
//                 if (isThisBuildingInCutaway) {
//                   e.stopPropagation();
//                   onSelectFloor(floorNum);
//                 }
//               }}
//             >
//               <boxGeometry args={[w + 0.35, 0.24, d + 0.35]} />
//               <meshStandardMaterial
//                 color={isFloorSelected ? '#06b6d4' : '#334155'}
//                 emissive={isFloorSelected ? '#06b6d4' : '#000000'}
//                 emissiveIntensity={isFloorSelected ? 0.45 : 0}
//                 transparent={isOtherFloorInCutaway}
//                 opacity={isOtherFloorInCutaway ? 0.25 : 1}
//               />
//             </mesh>

//             {/* Exterior Walls (Hidden/Cutaway when floor is actively inspected) */}
//             {!isFloorSelected && (
//               <mesh castShadow={!isTransparent} receiveShadow>
//                 <boxGeometry args={[w, floorHeight - 0.25, d]} />
//                 <meshStandardMaterial
//                   color={
//                     isSelected
//                       ? '#1d4ed8'
//                       : hasHighlightedCategory
//                       ? '#0e7490'
//                       : building.color
//                   }
//                   emissive={
//                     isSelected
//                       ? building.accent
//                       : hasHighlightedCategory
//                       ? '#22d3ee'
//                       : '#000000'
//                   }
//                   emissiveIntensity={isSelected ? 0.28 : hasHighlightedCategory ? 0.35 : 0}
//                   roughness={0.45}
//                   metalness={0.2}
//                   transparent={isTransparent}
//                   opacity={wallOpacity}
//                 />
//               </mesh>
//             )}

//             {/* Architectural Corner Pilasters */}
//             {[
//               [-w / 2, -d / 2],
//               [w / 2, -d / 2],
//               [-w / 2, d / 2],
//               [w / 2, d / 2],
//             ].map(([px, pz], pi) => (
//               <mesh key={pi} position={[px, 0, pz]}>
//                 <boxGeometry args={[0.42, floorHeight, 0.42]} />
//                 <meshStandardMaterial
//                   color="#cbd5e1"
//                   transparent={isTransparent}
//                   opacity={wallOpacity}
//                 />
//               </mesh>
//             ))}

//             {/* Continuous Glass Window Strips (Front & Back) */}
//             {!isFloorSelected && (
//               <>
//                 <mesh position={[0, 0.05, d / 2 + 0.03]}>
//                   <boxGeometry args={[w - 1.2, floorHeight * 0.52, 0.06]} />
//                   <meshStandardMaterial
//                     color="#7dd3fc"
//                     emissive="#0284c7"
//                     emissiveIntensity={isSelected ? 0.65 : 0.3}
//                     metalness={0.85}
//                     roughness={0.15}
//                     transparent={isTransparent}
//                     opacity={isTransparent ? 0.15 : 0.88}
//                   />
//                 </mesh>
//                 <mesh position={[0, 0.05, -d / 2 - 0.03]}>
//                   <boxGeometry args={[w - 1.2, floorHeight * 0.52, 0.06]} />
//                   <meshStandardMaterial
//                     color="#7dd3fc"
//                     emissive="#0284c7"
//                     emissiveIntensity={0.25}
//                     metalness={0.85}
//                     roughness={0.15}
//                     transparent={isTransparent}
//                     opacity={isTransparent ? 0.15 : 0.88}
//                   />
//                 </mesh>
//               </>
//             )}

//             {/* Side Balconies for architectural variety */}
//             {floorNum > 1 && !isOtherFloorInCutaway && (
//               <mesh position={[w / 2 + 0.35, -floorHeight / 2 + 0.45, 0]}>
//                 <boxGeometry args={[0.65, 0.7, d * 0.55]} />
//                 <meshStandardMaterial color="#475569" transparent opacity={0.75} />
//               </mesh>
//             )}

//             {/* INTERIOR CUTAWAY VISUALIZATION WHEN FLOOR IS SELECTED */}
//             {isFloorSelected && (
//               <group position={[0, -floorHeight / 2 + 0.26, 0]}>
//                 {/* Central Corridor Strip */}
//                 <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
//                   <planeGeometry args={[w - 0.6, 1.5]} />
//                   <meshStandardMaterial color="#1e293b" />
//                 </mesh>

//                 {/* Elevator & Staircase Core */}
//                 <group position={[0, 0.55, -d / 2 + 1.1]}>
//                   <mesh>
//                     <boxGeometry args={[1.6, 1.1, 1.3]} />
//                     <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.4} />
//                   </mesh>
//                   <Html position={[0, 1.0, 0]} center>
//                     <div className="px-1.5 py-0.5 rounded bg-amber-500/90 text-slate-950 text-[9px] font-bold whitespace-nowrap">
//                       Lift & Stairs
//                     </div>
//                   </Html>
//                 </group>

//                 {/* Interactive Room Modules with Miniature Furniture */}
//                 {floorRooms.map((room) => {
//                   const isRoomSel = selectedRoomId === room.id;
//                   const [rx, rz] = room.gridPos || [-2.5, 1.5];
//                   return (
//                     <group
//                       key={room.id}
//                       position={[rx, 0, rz]}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         onSelectRoom(room);
//                       }}
//                     >
//                       {/* Room Floor Zone */}
//                       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
//                         <planeGeometry args={[4.2, 2.5]} />
//                         <meshStandardMaterial
//                           color={isRoomSel ? '#06b6d4' : '#312e81'}
//                           emissive={isRoomSel ? '#22d3ee' : '#4f46e5'}
//                           emissiveIntensity={isRoomSel ? 0.7 : 0.25}
//                         />
//                       </mesh>

//                       {/* Low Partition Walls */}
//                       <mesh position={[0, 0.45, 1.25]}>
//                         <boxGeometry args={[4.2, 0.9, 0.1]} />
//                         <meshStandardMaterial color="#64748b" transparent opacity={0.6} />
//                       </mesh>
//                       <mesh position={[-2.1, 0.45, 0]}>
//                         <boxGeometry args={[0.1, 0.9, 2.5]} />
//                         <meshStandardMaterial color="#64748b" transparent opacity={0.6} />
//                       </mesh>
//                       <mesh position={[2.1, 0.45, 0]}>
//                         <boxGeometry args={[0.1, 0.9, 2.5]} />
//                         <meshStandardMaterial color="#64748b" transparent opacity={0.6} />
//                       </mesh>

//                       {/* Procedural Interior Furniture by Room Type */}
//                       {room.type === 'Computer Lab' && (
//                         <group position={[0, 0.2, 0]}>
//                           {[-1.1, 0, 1.1].map((dx) =>
//                             [-0.5, 0.5].map((dz) => (
//                               <group key={`${dx}-${dz}`} position={[dx, 0, dz]}>
//                                 <mesh>
//                                   <boxGeometry args={[0.75, 0.28, 0.42]} />
//                                   <meshStandardMaterial color="#cbd5e1" />
//                                 </mesh>
//                                 <mesh position={[0, 0.25, 0]}>
//                                   <boxGeometry args={[0.35, 0.24, 0.06]} />
//                                   <meshStandardMaterial
//                                     color="#38bdf8"
//                                     emissive="#38bdf8"
//                                     emissiveIntensity={0.8}
//                                   />
//                                 </mesh>
//                               </group>
//                             ))
//                           )}
//                         </group>
//                       )}

//                       {(room.type === 'Classroom' || room.type === 'Seminar Room') && (
//                         <group position={[0, 0.18, 0]}>
//                           {/* Board */}
//                           <mesh position={[-1.95, 0.45, 0]}>
//                             <boxGeometry args={[0.08, 0.55, 1.6]} />
//                             <meshStandardMaterial color="#f8fafc" />
//                           </mesh>
//                           {/* Student Desks */}
//                           {[-0.8, 0.1, 1.0].map((dx) =>
//                             [-0.55, 0.55].map((dz) => (
//                               <mesh key={`${dx}-${dz}`} position={[dx, 0, dz]}>
//                                 <boxGeometry args={[0.55, 0.26, 0.8]} />
//                                 <meshStandardMaterial color="#b45309" />
//                               </mesh>
//                             ))
//                           )}
//                         </group>
//                       )}

//                       {room.type === 'Library' && (
//                         <group position={[0, 0.38, 0]}>
//                           {[-1.2, -0.4, 0.4, 1.2].map((bx) => (
//                             <mesh key={bx} position={[bx, 0, -0.45]}>
//                               <boxGeometry args={[0.25, 0.75, 1.1]} />
//                               <meshStandardMaterial color="#0d9488" />
//                             </mesh>
//                           ))}
//                           <mesh position={[0, -0.18, 0.65]}>
//                             <boxGeometry args={[2.6, 0.28, 0.65]} />
//                             <meshStandardMaterial color="#e2e8f0" />
//                           </mesh>
//                         </group>
//                       )}

//                       {![
//                         'Computer Lab',
//                         'Classroom',
//                         'Seminar Room',
//                         'Library',
//                       ].includes(room.type) && (
//                         <group position={[0, 0.2, 0]}>
//                           <mesh>
//                             <boxGeometry args={[1.6, 0.3, 0.8]} />
//                             <meshStandardMaterial color="#94a3b8" />
//                           </mesh>
//                           <mesh position={[0, 0.18, -0.6]}>
//                             <boxGeometry args={[0.45, 0.4, 0.45]} />
//                             <meshStandardMaterial color="#6366f1" />
//                           </mesh>
//                         </group>
//                       )}

//                       {/* Floating Room Tag */}
//                       <Html position={[0, 1.25, 0]} center distanceFactor={20}>
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             onSelectRoom(room);
//                           }}
//                           className={`px-2 py-1 rounded-md text-[10px] font-semibold border shadow-lg transition-all whitespace-nowrap ${
//                             isRoomSel
//                               ? 'bg-cyan-400 text-slate-950 border-white scale-110'
//                               : 'bg-slate-900/90 text-cyan-200 border-cyan-500/50 hover:bg-cyan-950'
//                           }`}
//                         >
//                           {room.roomNumber} • {room.name.slice(0, 22)}
//                           {room.name.length > 22 ? '…' : ''}
//                         </button>
//                       </Html>
//                     </group>
//                   );
//                 })}
//               </group>
//             )}
//           </group>
//         );
//       })}

//       {/* Roof Structure & Architectural Crown */}
//       <group
//         position={[
//           0,
//           0.3 + totalH + (isThisBuildingInCutaway ? 3.4 : 0),
//           0,
//         ]}
//       >
//         <mesh castShadow receiveShadow>
//           <boxGeometry args={[w + 0.6, 0.4, d + 0.6]} />
//           <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.4} />
//         </mesh>
//         {/* Rooftop Penthouse / Elevator Machine Room */}
//         <mesh position={[0, 0.85, -d * 0.2]} castShadow>
//           <boxGeometry args={[w * 0.35, 1.3, d * 0.32]} />
//           <meshStandardMaterial color="#1e293b" />
//         </mesh>
//         {/* Glowing Roof Beacon Trim */}
//         <mesh position={[0, 0.24, 0]}>
//           <boxGeometry args={[w + 0.68, 0.08, d + 0.68]} />
//           <meshStandardMaterial
//             color={building.accent}
//             emissive={building.accent}
//             emissiveIntensity={isSelected || hasHighlightedCategory ? 1.6 : 0.6}
//           />
//         </mesh>
//       </group>

//       {/* Selection Ground Ring */}
//       {(isSelected || hasHighlightedCategory) && (
//         <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
//           <ringGeometry args={[Math.max(w, d) * 0.66, Math.max(w, d) * 0.72, 48]} />
//           <meshStandardMaterial
//             color={isSelected ? '#22d3ee' : '#a855f7'}
//             emissive={isSelected ? '#22d3ee' : '#a855f7'}
//             emissiveIntensity={1.5}
//           />
//         </mesh>
//       )}

//       {/* Floating Building Marker Pill */}
//       <Html
//         position={[
//           0,
//           totalH + (isThisBuildingInCutaway ? 5.6 : 2.3),
//           0,
//         ]}
//         center
//         distanceFactor={38}
//       >
//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             onSelectBuilding(building);
//           }}
//           className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md border transition-all shadow-xl whitespace-nowrap ${
//             isSelected
//               ? 'bg-cyan-500/95 text-slate-950 border-white font-bold scale-105'
//               : 'bg-slate-950/85 text-slate-100 border-cyan-500/40 hover:border-cyan-400 hover:bg-slate-900'
//           }`}
//         >
//           <span
//             className={`w-2 h-2 rounded-full ${
//               isSelected ? 'bg-slate-950 animate-ping' : 'bg-cyan-400'
//             }`}
//           />
//           <span className="text-xs font-semibold tracking-wide">{building.shortName}</span>
//         </button>
//       </Html>
//     </group>
//   );
// }

// // 3D Animated Route Path Overlay
// function NavigationRoute3D({ routePoints, destinationRoom }) {
//   const pulseRef = useRef();

//   useFrame(({ clock }) => {
//     if (pulseRef.current) {
//       const s = 1 + Math.sin(clock.getElapsedTime() * 4) * 0.25;
//       pulseRef.current.scale.set(s, s, s);
//     }
//   });

//   if (!routePoints || routePoints.length < 2) return null;

//   const endPt = routePoints[routePoints.length - 1];

//   return (
//     <group>
//       <Line
//         points={routePoints}
//         color="#22d3ee"
//         lineWidth={5}
//         dashed={false}
//       />
//       {/* Waypoint Nodes */}
//       {routePoints.map((pt, idx) => (
//         <mesh key={idx} position={[pt[0], pt[1] + 0.08, pt[2]]}>
//           <sphereGeometry args={[idx === 0 || idx === routePoints.length - 1 ? 0.35 : 0.18, 12, 12]} />
//           <meshStandardMaterial
//             color={idx === 0 ? '#10b981' : idx === routePoints.length - 1 ? '#f43f5e' : '#38bdf8'}
//             emissive={idx === 0 ? '#10b981' : idx === routePoints.length - 1 ? '#f43f5e' : '#38bdf8'}
//             emissiveIntensity={1.4}
//           />
//         </mesh>
//       ))}
//       {/* Destination Beacon Ring */}
//       <mesh
//         ref={pulseRef}
//         rotation={[-Math.PI / 2, 0, 0]}
//         position={[endPt[0], endPt[1] + 0.06, endPt[2]]}
//       >
//         <ringGeometry args={[0.6, 1.0, 32]} />
//         <meshStandardMaterial
//           color="#f43f5e"
//           emissive="#f43f5e"
//           emissiveIntensity={1.6}
//           side={THREE.DoubleSide}
//         />
//       </mesh>
//       {destinationRoom && (
//         <Html position={[endPt[0], endPt[1] + 2.2, endPt[2]]} center>
//           <div className="px-2.5 py-1 rounded-lg bg-rose-600/95 text-white text-[11px] font-bold shadow-xl border border-rose-300 whitespace-nowrap">
//             Destination: Room {destinationRoom.roomNumber}
//           </div>
//         </Html>
//       )}
//     </group>
//   );
// }

// // Camera Controller with Smooth Transitions, Presets & Walkthrough Orbit
// function CameraRig({
//   controlsRef,
//   cameraTarget,
//   cameraPos,
//   walkthroughActive,
//   onCameraMove,
// }) {
//   const { camera } = useThree();
//   const targetVec = useMemo(() => new THREE.Vector3(), []);
//   const posVec = useMemo(() => new THREE.Vector3(), []);

//   useFrame((state, delta) => {
//     if (walkthroughActive) {
//       const t = state.clock.getElapsedTime() * 0.22;
//       const radius = 34;
//       camera.position.x = Math.sin(t) * radius;
//       camera.position.z = Math.cos(t) * radius;
//       camera.position.y = 16 + Math.sin(t * 2) * 3;
//       if (controlsRef.current) {
//         controlsRef.current.target.lerp(new THREE.Vector3(0, 3, -2), delta * 3);
//         controlsRef.current.update();
//       }
//       onCameraMove(camera.position, controlsRef.current?.target);
//       return;
//     }

//     if (cameraPos && cameraTarget && controlsRef.current) {
//       posVec.set(cameraPos[0], cameraPos[1], cameraPos[2]);
//       targetVec.set(cameraTarget[0], cameraTarget[1], cameraTarget[2]);

//       if (camera.position.distanceTo(posVec) > 0.15) {
//         camera.position.lerp(posVec, Math.min(1, delta * 3.8));
//       }
//       if (controlsRef.current.target.distanceTo(targetVec) > 0.1) {
//         controlsRef.current.target.lerp(targetVec, Math.min(1, delta * 4.5));
//       }
//       controlsRef.current.update();
//     }

//     onCameraMove(camera.position, controlsRef.current?.target);
//   });

//   return null;
// }

// // ============================================================================
// // MAIN PAGE COMPONENT: BUBT CampusVerse 3D
// // ============================================================================

// export default function BUBTCampusVerse3D() {
//   // Loading & Theme State
//   const [isLoading, setIsLoading] = useState(true);
//   const [isDark, setIsDark] = useState(true);
//   const [isFullscreen, setIsFullscreen] = useState(false);

//   // Responsive Sidebars
//   const [leftOpen, setLeftOpen] = useState(true);
//   const [rightOpen, setRightOpen] = useState(true);
//   const [activeLeftTab, setActiveLeftTab] = useState('directory'); // 'directory' | 'navigation' | 'tools'

//   // Selection & Exploration State
//   const [selectedBuilding, setSelectedBuilding] = useState(CAMPUS_BUILDINGS[0]);
//   const [hoveredBuildingId, setHoveredBuildingId] = useState(null);
//   const [exploreMode, setExploreMode] = useState(false); // Floor cutaway mode
//   const [selectedFloor, setSelectedFloor] = useState(1);
//   const [selectedRoom, setSelectedRoom] = useState(null);
//   const [selectedOutdoor, setSelectedOutdoor] = useState(null);

//   // Search & Category Filtering
//   const [searchQuery, setSearchQuery] = useState('');
//   const [searchFocused, setSearchFocused] = useState(false);
//   const [categoryFilter, setCategoryFilter] = useState('All');
//   const [highlightMode, setHighlightMode] = useState('all'); // 'all' | 'labs' | 'classrooms' | 'offices' | 'library' | 'cafeteria'
//   const [buildingVisibility, setBuildingVisibility] = useState({
//     'bldg-1': true,
//     'bldg-2': true,
//     'bldg-3': true,
//     'bldg-4': true,
//     'bldg-5': true,
//   });

//   // Navigation State
//   const [navStart, setNavStart] = useState('gate');
//   const [navDest, setNavDest] = useState('B1-201');
//   const [accessibleOnly, setAccessibleOnly] = useState(false);
//   const [activeRoute, setActiveRoute] = useState(null);

//   // Special Features & Modals
//   const [showEmergency, setShowEmergency] = useState(false);
//   const [walkthroughActive, setWalkthroughActive] = useState(false);
//   const [activeModal, setActiveModal] = useState(null); // 'stats' | 'compare' | 'help' | null
//   const [compareIds, setCompareIds] = useState(['bldg-1', 'bldg-2']);

//   // Favorites & Recents (Persisted via localStorage)
//   const [favorites, setFavorites] = useState(['B1-201', 'B3-201', 'B5-101']);
//   const [recents, setRecents] = useState([]);

//   // Camera State
//   const controlsRef = useRef();
//   const [cameraGoal, setCameraGoal] = useState({
//     pos: [32, 26, 36],
//     target: [0, 3, 0],
//     viewLabel: 'Isometric View',
//   });
//   const [cameraTelemetry, setCameraTelemetry] = useState({
//     azimuth: 42,
//     pos: [32, 26, 36],
//   });

//   // Simulated Campus Boot Sequence
//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoading(false), 1400);
//     return () => clearTimeout(timer);
//   }, []);

//   // Load saved favorites & recents from localStorage
//   useEffect(() => {
//     try {
//       const savedFavs = localStorage.getItem('bubt_cv_favorites');
//       const savedRecs = localStorage.getItem('bubt_cv_recents');
//       if (savedFavs) setFavorites(JSON.parse(savedFavs));
//       if (savedRecs) setRecents(JSON.parse(savedRecs));
//     } catch {
//       // Ignore storage restrictions
//     }
//   }, []);

//   // Collapse sidebars automatically on small viewports
//   useEffect(() => {
//     if (typeof window !== 'undefined' && window.innerWidth < 1024) {
//       setLeftOpen(false);
//       setRightOpen(false);
//     }
//   }, []);

//   const toggleFavorite = useCallback((itemId) => {
//     setFavorites((prev) => {
//       const next = prev.includes(itemId)
//         ? prev.filter((id) => id !== itemId)
//         : [itemId, ...prev];
//       try {
//         localStorage.setItem('bubt_cv_favorites', JSON.stringify(next));
//       } catch {}
//       return next;
//     });
//   }, []);

//   const recordRecent = useCallback((item) => {
//     setRecents((prev) => {
//       const filtered = prev.filter((r) => r.id !== item.id);
//       const next = [item, ...filtered].slice(0, 6);
//       try {
//         localStorage.setItem('bubt_cv_recents', JSON.stringify(next));
//       } catch {}
//       return next;
//     });
//   }, []);

//   // Camera Presets
//   const setCameraPreset = useCallback((preset) => {
//     setWalkthroughActive(false);
//     if (preset === 'isometric') {
//       setCameraGoal({ pos: [32, 26, 36], target: [0, 3, 0], viewLabel: 'Isometric View' });
//     } else if (preset === 'top') {
//       setCameraGoal({ pos: [0, 56, 0.1], target: [0, 0, 0], viewLabel: 'Top Map View' });
//     } else if (preset === 'front') {
//       setCameraGoal({ pos: [0, 14, 42], target: [0, 5, -2], viewLabel: 'South Gate Elevation' });
//     } else if (preset === 'street') {
//       setCameraGoal({ pos: [0, 2.6, 17], target: [0, 4, -8], viewLabel: 'Eye-Level Plaza' });
//     }
//   }, []);

//   const adjustZoom = useCallback((factor) => {
//     setWalkthroughActive(false);
//     setCameraGoal((prev) => {
//       const dx = prev.pos[0] - prev.target[0];
//       const dy = prev.pos[1] - prev.target[1];
//       const dz = prev.pos[2] - prev.target[2];
//       const nextPos = [
//         prev.target[0] + THREE.MathUtils.clamp(dx * factor, -65, 65),
//         prev.target[1] + THREE.MathUtils.clamp(dy * factor, 3, 70),
//         prev.target[2] + THREE.MathUtils.clamp(dz * factor, -65, 65),
//       ];
//       return { ...prev, pos: nextPos };
//     });
//   }, []);

//   const toggleFullscreen = useCallback(() => {
//     if (!document.fullscreenElement) {
//       document.documentElement.requestFullscreen?.().catch(() => {});
//       setIsFullscreen(true);
//     } else {
//       document.exitFullscreen?.().catch(() => {});
//       setIsFullscreen(false);
//     }
//   }, []);

//   // Focus & Selection Handlers
//   const handleSelectBuilding = useCallback(
//     (building, enterCutaway = false) => {
//       setWalkthroughActive(false);
//       setSelectedBuilding(building);
//       setSelectedOutdoor(null);
//       setSelectedRoom(null);
//       setExploreMode(enterCutaway);
//       setSelectedFloor(1);
//       setRightOpen(true);

//       const [bx, , bz] = building.position;
//       setCameraGoal({
//         pos: [bx + (enterCutaway ? 12 : 16), enterCutaway ? 15 : 17, bz + (enterCutaway ? 14 : 18)],
//         target: [bx, enterCutaway ? 4 : 5, bz],
//         viewLabel: enterCutaway ? `${building.code} Floor Explorer` : building.shortName,
//       });

//       recordRecent({
//         id: building.id,
//         label: building.shortName,
//         sub: building.number,
//         kind: 'building',
//       });
//     },
//     [recordRecent]
//   );

//   const handleSelectRoom = useCallback(
//     (room) => {
//       const bldg = CAMPUS_BUILDINGS.find((b) => b.id === room.buildingId);
//       if (!bldg) return;

//       setWalkthroughActive(false);
//       setSelectedBuilding(bldg);
//       setSelectedOutdoor(null);
//       setExploreMode(true);
//       setSelectedFloor(room.floor);
//       setSelectedRoom(room);
//       setRightOpen(true);

//       const [bx, , bz] = bldg.position;
//       const floorH = bldg.size[1] / bldg.floorsCount;
//       const fy = (room.floor - 1) * floorH + 2.5;
//       setCameraGoal({
//         pos: [bx + 9.5, fy + 8.5, bz + 11],
//         target: [bx, fy, bz],
//         viewLabel: `Room ${room.roomNumber} (${bldg.code})`,
//       });

//       recordRecent({
//         id: room.id,
//         label: `Room ${room.roomNumber} • ${room.name}`,
//         sub: `${bldg.shortName} • Floor ${room.floor}`,
//         kind: 'room',
//       });
//     },
//     [recordRecent]
//   );

//   const handleSelectOutdoor = useCallback(
//     (fac) => {
//       if (!fac) return;
//       setWalkthroughActive(false);
//       setSelectedOutdoor(fac);
//       setSelectedBuilding(null);
//       setSelectedRoom(null);
//       setExploreMode(false);
//       setRightOpen(true);

//       const [fx, , fz] = fac.position;
//       setCameraGoal({
//         pos: [fx + 10, 12, fz + 12],
//         target: [fx, 1, fz],
//         viewLabel: fac.name,
//       });

//       recordRecent({
//         id: fac.id,
//         label: fac.name,
//         sub: fac.category,
//         kind: 'outdoor',
//       });
//     },
//     [recordRecent]
//   );

//   // Search Engine across Buildings, Floors, Rooms, Labs, Departments & Facilities
//   const searchResults = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();
//     if (!q) return [];

//     const results = [];

//     CAMPUS_BUILDINGS.forEach((b) => {
//       if (
//         b.name.toLowerCase().includes(q) ||
//         b.shortName.toLowerCase().includes(q) ||
//         b.number.toLowerCase().includes(q) ||
//         b.departments.some((d) => d.toLowerCase().includes(q))
//       ) {
//         results.push({
//           id: b.id,
//           title: `${b.number}: ${b.name}`,
//           subtitle: `${b.floorsCount} Floors • ${b.departments.join(', ')}`,
//           badge: 'Building',
//           kind: 'building',
//           data: b,
//         });
//       }
//     });

//     CAMPUS_ROOMS.forEach((r) => {
//       const b = CAMPUS_BUILDINGS.find((x) => x.id === r.buildingId);
//       if (
//         r.roomNumber.toLowerCase().includes(q) ||
//         r.name.toLowerCase().includes(q) ||
//         r.type.toLowerCase().includes(q) ||
//         r.department.toLowerCase().includes(q) ||
//         r.facilities.some((f) => f.toLowerCase().includes(q)) ||
//         `floor ${r.floor}`.includes(q)
//       ) {
//         results.push({
//           id: r.id,
//           title: `Room ${r.roomNumber} — ${r.name}`,
//           subtitle: `${b?.shortName || ''} • Floor ${r.floor} • ${r.department}`,
//           badge: r.type,
//           kind: 'room',
//           data: r,
//         });
//       }
//     });

//     OUTDOOR_FACILITIES.forEach((f) => {
//       if (
//         f.name.toLowerCase().includes(q) ||
//         f.type.toLowerCase().includes(q) ||
//         f.category.toLowerCase().includes(q)
//       ) {
//         results.push({
//           id: f.id,
//           title: f.name,
//           subtitle: `${f.category} • ${f.hours}`,
//           badge: f.type,
//           kind: 'outdoor',
//           data: f,
//         });
//       }
//     });

//     return results.slice(0, 12);
//   }, [searchQuery]);

//   // Compute 3D Demo Route
//   const handleCalculateRoute = useCallback(() => {
//     let destNodeId = navDest;
//     let targetRoomObj = null;
//     let targetBldgObj = null;

//     if (CAMPUS_ROOMS.some((r) => r.id === navDest)) {
//       targetRoomObj = CAMPUS_ROOMS.find((r) => r.id === navDest);
//       destNodeId = targetRoomObj.buildingId;
//       targetBldgObj = CAMPUS_BUILDINGS.find((b) => b.id === destNodeId);
//     } else if (CAMPUS_BUILDINGS.some((b) => b.id === navDest)) {
//       targetBldgObj = CAMPUS_BUILDINGS.find((b) => b.id === navDest);
//     }

//     const nodeSequence = computeShortestPath(navStart, destNodeId);
//     if (!nodeSequence.length) return;

//     const points = nodeSequence.map((nid) => [...NAV_NODES[nid].pos]);
//     const steps = [];
//     let totalUnits = 0;

//     for (let i = 0; i < nodeSequence.length; i++) {
//       const curr = NAV_NODES[nodeSequence[i]];
//       if (i === 0) {
//         steps.push(`Start at ${curr.label}.`);
//       } else {
//         const prev = NAV_NODES[nodeSequence[i - 1]];
//         const segDist = Math.hypot(curr.pos[0] - prev.pos[0], curr.pos[2] - prev.pos[2]);
//         totalUnits += segDist;
//         steps.push(`Walk along campus pathway toward ${curr.label} (~${Math.round(segDist * 3.2)}m demo).`);
//       }
//     }

//     // Add Indoor Corridor & Vertical Access Segment if destination is a Room
//     if (targetRoomObj && targetBldgObj) {
//       const [bx, , bz] = targetBldgObj.position;
//       const floorH = targetBldgObj.size[1] / targetBldgObj.floorsCount;
//       const targetY = (targetRoomObj.floor - 1) * floorH + 0.6;
//       const [rx, rz] = targetRoomObj.gridPos || [0, 0];

//       points.push([bx, 0.3, bz]);
//       if (targetRoomObj.floor > 1) {
//         points.push([bx, targetY, bz]);
//         steps.push(
//           accessibleOnly || targetBldgObj.hasElevator
//             ? `Take Elevator / Accessible Lift in ${targetBldgObj.shortName} to Floor ${targetRoomObj.floor}.`
//             : `Take Main Staircase in ${targetBldgObj.shortName} to Floor ${targetRoomObj.floor}.`
//         );
//       }
//       points.push([bx + rx, targetY, bz + rz]);
//       steps.push(
//         `Follow Floor ${targetRoomObj.floor} corridor to Room ${targetRoomObj.roomNumber} (${targetRoomObj.name}).`
//       );
//       totalUnits += targetRoomObj.floor * 3;
//     }

//     const demoMeters = Math.max(25, Math.round(totalUnits * 3.2));
//     const demoMinutes = Math.max(1, Math.ceil(demoMeters / 65));

//     setActiveRoute({
//       points,
//       steps,
//       demoMeters,
//       demoMinutes,
//       destinationRoom: targetRoomObj,
//       accessibleUsed: accessibleOnly,
//     });

//     if (targetRoomObj) {
//       handleSelectRoom(targetRoomObj);
//     } else if (targetBldgObj) {
//       handleSelectBuilding(targetBldgObj, false);
//     } else if (NAV_NODES[destNodeId]) {
//       const p = NAV_NODES[destNodeId].pos;
//       setCameraGoal({
//         pos: [p[0] + 12, 14, p[2] + 14],
//         target: p,
//         viewLabel: 'Route Destination',
//       });
//     }
//   }, [navStart, navDest, accessibleOnly, handleSelectRoom, handleSelectBuilding]);

//   // Directory Filtered List
//   const directoryItems = useMemo(() => {
//     const all = [
//       ...CAMPUS_BUILDINGS.map((b) => ({
//         id: b.id,
//         title: `${b.number} • ${b.shortName}`,
//         sub: `${b.floorsCount} Floors • ${b.departments[0]}`,
//         category: 'Buildings',
//         type: 'Building',
//         kind: 'building',
//         data: b,
//       })),
//       ...CAMPUS_ROOMS.map((r) => {
//         const b = CAMPUS_BUILDINGS.find((x) => x.id === r.buildingId);
//         return {
//           id: r.id,
//           title: `${r.roomNumber} • ${r.name}`,
//           sub: `${b?.code} • Floor ${r.floor} • ${r.type}`,
//           category: r.category,
//           type: r.type,
//           kind: 'room',
//           data: r,
//         };
//       }),
//       ...OUTDOOR_FACILITIES.map((f) => ({
//         id: f.id,
//         title: f.name,
//         sub: `${f.category} • ${f.capacity}`,
//         category: f.category,
//         type: f.type,
//         kind: 'outdoor',
//         data: f,
//       })),
//     ];

//     if (categoryFilter === 'All') return all;
//     if (categoryFilter === 'Favorites') return all.filter((i) => favorites.includes(i.id));
//     return all.filter((i) => i.category === categoryFilter || i.type === categoryFilter);
//   }, [categoryFilter, favorites]);

//   // Campus Statistics
//   const campusStats = useMemo(() => {
//     const labs = CAMPUS_ROOMS.filter((r) => r.type === 'Computer Lab').length;
//     const classrooms = CAMPUS_ROOMS.filter((r) =>
//       ['Classroom', 'Seminar Room'].includes(r.type)
//     ).length;
//     const offices = CAMPUS_ROOMS.filter((r) =>
//       [
//         'Accounts',
//         'Registration',
//         'Registrar',
//         'Department Office',
//         'Examination Office',
//         'Faculty Room',
//         'Conference Room',
//         'Meeting Room',
//       ].includes(r.type)
//     ).length;
//     const totalCapacity = CAMPUS_ROOMS.reduce((acc, r) => acc + r.capacity, 0);
//     return {
//       buildings: CAMPUS_BUILDINGS.length,
//       totalFloors: CAMPUS_BUILDINGS.reduce((a, b) => a + b.floorsCount, 0),
//       mappedRooms: CAMPUS_ROOMS.length,
//       labs,
//       classrooms,
//       offices,
//       totalCapacity,
//     };
//   }, []);

//   const handleCameraMove = useCallback((pos, target) => {
//     if (!pos || !target) return;
//     const angle = Math.round((Math.atan2(pos.x - target.x, pos.z - target.z) * 180) / Math.PI);
//     setCameraTelemetry((prev) =>
//       Math.abs(prev.azimuth - angle) >= 2 ? { azimuth: angle, pos: [pos.x, pos.y, pos.z] } : prev
//     );
//   }, []);

//   return (
//     <div
//       className={`relative w-screen h-screen overflow-hidden select-none font-sans transition-colors duration-500 ${
//         isDark ? 'bg-[#040816] text-slate-100' : 'bg-slate-100 text-slate-900'
//       }`}
//     >
//       {/* GLOBAL CUSTOM SCROLLBAR & GLASS STYLES */}
//       <style>{`
//         .cv-scroll::-webkit-scrollbar { width: 5px; height: 5px; }
//         .cv-scroll::-webkit-scrollbar-track { background: transparent; }
//         .cv-scroll::-webkit-scrollbar-thumb { background: rgba(56, 189, 248, 0.35); border-radius: 9999px; }
//         .cv-scroll::-webkit-scrollbar-thumb:hover { background: rgba(56, 189, 248, 0.65); }
//       `}</style>

//       {/* ANIMATED LOADING SPLASH SCREEN */}
//       <AnimatePresence>
//         {isLoading && (
//           <motion.div
//             initial={{ opacity: 1 }}
//             exit={{ opacity: 0, scale: 1.03 }}
//             transition={{ duration: 0.65 }}
//             className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] text-white"
//           >
//             <div className="relative flex items-center justify-center w-24 h-24 mb-6">
//               <div className="absolute inset-0 rounded-2xl border-2 border-cyan-400/40 animate-ping" />
//               <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-600 flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.5)]">
//                 <Building2 className="w-10 h-10 text-white" />
//               </div>
//             </div>
//             <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-300 via-sky-200 to-violet-300 bg-clip-text text-transparent">
//               BUBT CampusVerse 3D
//             </h1>
//             <p className="mt-2 text-xs md:text-sm text-slate-400 tracking-wide">
//               Initializing Interactive 3D Campus Simulation & Spatial Directory…
//             </p>
//             <div className="w-64 h-1.5 mt-6 rounded-full bg-slate-800 overflow-hidden">
//               <motion.div
//                 initial={{ width: '0%' }}
//                 animate={{ width: '100%' }}
//                 transition={{ duration: 1.25, ease: 'easeInOut' }}
//                 className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
//               />
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* FULL-SCREEN 3D VIEWPORT */}
//       <div className="absolute inset-0 z-0">
//         <Canvas
//           shadows
//           dpr={[1, 2]}
//           camera={{ position: [32, 26, 36], fov: 44, near: 0.5, far: 250 }}
//           onPointerMissed={() => {
//             if (!exploreMode) {
//               setSelectedRoom(null);
//             }
//           }}
//         >
//           <color attach="background" args={[isDark ? '#040816' : '#dbeafe']} />
//           <fog attach="fog" args={[isDark ? '#040816' : '#dbeafe', 55, 135]} />

//           <ambientLight intensity={isDark ? 0.55 : 0.85} />
//           <directionalLight
//             position={[28, 42, 24]}
//             intensity={isDark ? 1.45 : 1.8}
//             castShadow
//             shadow-mapSize-width={2048}
//             shadow-mapSize-height={2048}
//             shadow-camera-left={-35}
//             shadow-camera-right={35}
//             shadow-camera-top={35}
//             shadow-camera-bottom={-35}
//           />
//           <pointLight position={[-15, 18, -15]} intensity={0.6} color="#38bdf8" />
//           <pointLight position={[15, 18, 15]} intensity={0.5} color="#a855f7" />

//           <Suspense fallback={null}>
//             <Environment preset={isDark ? 'night' : 'city'} />
//             {!isDark && <Sky sunPosition={[40, 30, 20]} />}
//             {isDark && <Sparkles count={70} scale={55} size={2} speed={0.25} color="#38bdf8" />}

//             <CampusGroundAndInfrastructure
//               isDark={isDark}
//               onSelectOutdoor={handleSelectOutdoor}
//               selectedOutdoorId={selectedOutdoor?.id}
//               showEmergency={showEmergency}
//             />

//             {CAMPUS_BUILDINGS.map((building) => (
//               <ProceduralAcademicBuilding
//                 key={building.id}
//                 building={building}
//                 isSelected={selectedBuilding?.id === building.id}
//                 isHovered={hoveredBuildingId === building.id}
//                 isVisible={buildingVisibility[building.id]}
//                 exploreMode={exploreMode}
//                 selectedFloor={selectedFloor}
//                 selectedRoomId={selectedRoom?.id}
//                 highlightFilter={highlightMode}
//                 onSelectBuilding={(b) => handleSelectBuilding(b, false)}
//                 onDoubleClickBuilding={(b) => handleSelectBuilding(b, true)}
//                 onHoverBuilding={setHoveredBuildingId}
//                 onSelectFloor={(f) => {
//                   setSelectedFloor(f);
//                   setSelectedRoom(null);
//                 }}
//                 onSelectRoom={handleSelectRoom}
//               />
//             ))}

//             {activeRoute && (
//               <NavigationRoute3D
//                 routePoints={activeRoute.points}
//                 destinationRoom={activeRoute.destinationRoom}
//               />
//             )}

//             <ContactShadows
//               position={[0, 0.01, 0]}
//               opacity={isDark ? 0.45 : 0.3}
//               scale={65}
//               blur={2.2}
//               far={20}
//             />
//           </Suspense>

//           <OrbitControls
//             ref={controlsRef}
//             enableDamping
//             dampingFactor={0.07}
//             minDistance={6}
//             maxDistance={78}
//             maxPolarAngle={Math.PI / 2.08}
//             onStart={() => setWalkthroughActive(false)}
//           />

//           <CameraRig
//             controlsRef={controlsRef}
//             cameraTarget={cameraGoal.target}
//             cameraPos={cameraGoal.pos}
//             walkthroughActive={walkthroughActive}
//             onCameraMove={handleCameraMove}
//           />
//         </Canvas>
//       </div>

//       {/* FLOATING TOP NAVIGATION BAR */}
//       <header className="fixed top-3 left-3 right-3 z-30 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
//         {/* Brand & Sidebar Toggle */}
//         <div
//           className={`pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-2xl backdrop-blur-xl border shadow-2xl ${
//             isDark
//               ? 'bg-slate-950/80 border-cyan-500/25 shadow-cyan-950/40'
//               : 'bg-white/85 border-slate-300 shadow-slate-300/50'
//           }`}
//         >
//           <button
//             onClick={() => setLeftOpen((v) => !v)}
//             title="Toggle Campus Directory"
//             className="p-1.5 rounded-xl bg-cyan-500/15 text-cyan-400 hover:bg-cyan-500/25 transition"
//           >
//             {leftOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
//           </button>

//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-white shadow-md">
//               <Building2 className="w-4 h-4" />
//             </div>
//             <div>
//               <div className="flex items-center gap-1.5">
//                 <span className="font-bold text-sm tracking-tight">BUBT CampusVerse 3D</span>
//                 <span className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
//                   Demo Model
//                 </span>
//               </div>
//               <p className="hidden md:block text-[10px] text-slate-400">
//                 Rupnagar, Mirpur-2, Dhaka • Interactive Virtual Explorer
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Floating Universal Search Bar */}
//         <div className="pointer-events-auto relative flex-1 max-w-md mx-auto">
//           <div
//             className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl backdrop-blur-xl border shadow-xl transition-all ${
//               isDark
//                 ? 'bg-slate-950/85 border-slate-700/80 focus-within:border-cyan-400'
//                 : 'bg-white/90 border-slate-300 focus-within:border-blue-500'
//             }`}
//           >
//             <Search className="w-4 h-4 text-cyan-400 shrink-0" />
//             <input
//               type="text"
//               value={searchQuery}
//               onFocus={() => setSearchFocused(true)}
//               onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search buildings, rooms (e.g. 201), CSE labs, library, accounts…"
//               className="w-full bg-transparent text-xs md:text-sm outline-none placeholder:text-slate-400"
//             />
//             {searchQuery && (
//               <button
//                 onClick={() => setSearchQuery('')}
//                 className="text-slate-400 hover:text-cyan-400"
//               >
//                 <X className="w-3.5 h-3.5" />
//               </button>
//             )}
//           </div>

//           {/* Search Autocomplete Dropdown */}
//           <AnimatePresence>
//             {searchFocused && searchQuery.trim() && (
//               <motion.div
//                 initial={{ opacity: 0, y: 6 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: 6 }}
//                 className={`absolute left-0 right-0 mt-2 max-h-80 overflow-y-auto cv-scroll rounded-2xl backdrop-blur-2xl border shadow-2xl p-2 z-50 ${
//                   isDark
//                     ? 'bg-slate-950/95 border-cyan-500/30'
//                     : 'bg-white/95 border-slate-300'
//                 }`}
//               >
//                 {searchResults.length === 0 ? (
//                   <div className="p-4 text-center text-xs text-slate-400">
//                     No matching rooms, labs, or facilities found in demo data.
//                   </div>
//                 ) : (
//                   searchResults.map((res) => (
//                     <button
//                       key={res.id}
//                       onMouseDown={() => {
//                         if (res.kind === 'building') handleSelectBuilding(res.data, false);
//                         else if (res.kind === 'room') handleSelectRoom(res.data);
//                         else handleSelectOutdoor(res.data);
//                         setSearchQuery('');
//                         setSearchFocused(false);
//                       }}
//                       className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl text-left transition ${
//                         isDark ? 'hover:bg-cyan-500/15' : 'hover:bg-slate-100'
//                       }`}
//                     >
//                       <div className="min-w-0">
//                         <div className="text-xs font-semibold truncate">{res.title}</div>
//                         <div className="text-[10px] text-slate-400 truncate">{res.subtitle}</div>
//                       </div>
//                       <span
//                         className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-medium border ${getRoomBadgeColor(
//                           res.badge
//                         )}`}
//                       >
//                         {res.badge}
//                       </span>
//                     </button>
//                   ))
//                 )}
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Right Top Action Cluster */}
//         <div
//           className={`pointer-events-auto flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl backdrop-blur-xl border shadow-2xl ${
//             isDark
//               ? 'bg-slate-950/80 border-cyan-500/25'
//               : 'bg-white/85 border-slate-300'
//           }`}
//         >
//           <button
//             onClick={() => setActiveModal('stats')}
//             title="Campus Facility Statistics"
//             className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-indigo-500/15 text-indigo-300 hover:bg-indigo-500/25 transition"
//           >
//             <BarChart3 className="w-3.5 h-3.5" />
//             <span className="hidden lg:inline">Stats</span>
//           </button>

//           <button
//             onClick={() => setActiveModal('compare')}
//             title="Compare Buildings"
//             className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-violet-500/15 text-violet-300 hover:bg-violet-500/25 transition"
//           >
//             <GitCompare className="w-3.5 h-3.5" />
//             <span className="hidden lg:inline">Compare</span>
//           </button>

//           <button
//             onClick={() => setShowEmergency((v) => !v)}
//             title="Toggle Emergency Exit Markers"
//             className={`p-1.5 rounded-xl transition ${
//               showEmergency
//                 ? 'bg-red-500 text-white shadow-md shadow-red-500/40'
//                 : 'bg-red-500/15 text-red-400 hover:bg-red-500/25'
//             }`}
//           >
//             <ShieldAlert className="w-4 h-4" />
//           </button>

//           <button
//             onClick={() => setIsDark((v) => !v)}
//             title="Toggle Dark / Light Theme"
//             className="p-1.5 rounded-xl bg-cyan-500/15 text-cyan-400 hover:bg-cyan-500/25 transition"
//           >
//             {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
//           </button>

//           <button
//             onClick={() => setRightOpen((v) => !v)}
//             title="Toggle Inspector Panel"
//             className="p-1.5 rounded-xl bg-slate-500/20 text-slate-300 hover:bg-slate-500/30 transition"
//           >
//             <SlidersHorizontal className="w-4 h-4" />
//           </button>
//         </div>
//       </header>

//       {/* QUICK HIGHLIGHT PILLS (Below Top Bar) */}
//       <div className="fixed top-[68px] left-1/2 -translate-x-1/2 z-20 hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-xl bg-slate-950/75 border border-slate-800 shadow-lg">
//         {[
//           { id: 'all', label: 'All Campus', icon: Building2 },
//           { id: 'labs', label: 'Highlight Labs', icon: Monitor },
//           { id: 'classrooms', label: 'Classrooms', icon: DoorOpen },
//           { id: 'offices', label: 'Admin & Accounts', icon: CreditCard },
//           { id: 'library', label: 'Library', icon: BookOpen },
//           { id: 'cafeteria', label: 'Cafeteria', icon: Utensils },
//         ].map((pill) => {
//           const Icon = pill.icon;
//           const active = highlightMode === pill.id;
//           return (
//             <button
//               key={pill.id}
//               onClick={() => setHighlightMode(pill.id)}
//               className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
//                 active
//                   ? 'bg-cyan-500 text-slate-950 font-semibold shadow'
//                   : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
//               }`}
//             >
//               <Icon className="w-3 h-3" />
//               {pill.label}
//             </button>
//           );
//         })}
//       </div>

//       {/* LEFT SIDEBAR: DIRECTORY, NAVIGATION & LAYERS */}
//       <AnimatePresence>
//         {leftOpen && (
//           <motion.aside
//             initial={{ x: -340, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             exit={{ x: -340, opacity: 0 }}
//             transition={{ type: 'spring', stiffness: 300, damping: 30 }}
//             className={`fixed top-20 bottom-20 left-3 z-20 w-80 max-w-[88vw] flex flex-col rounded-3xl backdrop-blur-2xl border shadow-2xl overflow-hidden ${
//               isDark
//                 ? 'bg-slate-950/85 border-cyan-500/25 shadow-black/60'
//                 : 'bg-white/90 border-slate-300 shadow-slate-400/40'
//             }`}
//           >
//             {/* Sidebar Navigation Tabs */}
//             <div className="grid grid-cols-3 gap-1 p-2 border-b border-slate-800/60">
//               {[
//                 { id: 'directory', label: 'Directory', icon: MapPin },
//                 { id: 'navigation', label: 'Route 3D', icon: Navigation },
//                 { id: 'tools', label: 'Layers', icon: Layers },
//               ].map((tab) => {
//                 const Icon = tab.icon;
//                 const active = activeLeftTab === tab.id;
//                 return (
//                   <button
//                     key={tab.id}
//                     onClick={() => setActiveLeftTab(tab.id)}
//                     className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition ${
//                       active
//                         ? 'bg-gradient-to-r from-cyan-500/25 to-violet-500/25 text-cyan-300 border border-cyan-500/40'
//                         : 'text-slate-400 hover:text-slate-200'
//                     }`}
//                   >
//                     <Icon className="w-3.5 h-3.5" />
//                     {tab.label}
//                   </button>
//                 );
//               })}
//             </div>

//             {/* TAB 1: CAMPUS DIRECTORY */}
//             {activeLeftTab === 'directory' && (
//               <div className="flex-1 flex flex-col overflow-hidden">
//                 {/* Category Filter Chips */}
//                 <div className="flex items-center gap-1.5 px-3 py-2.5 overflow-x-auto cv-scroll border-b border-slate-800/50">
//                   {[
//                     'All',
//                     'Buildings',
//                     'Labs',
//                     'Classrooms',
//                     'Admin & Offices',
//                     'Library',
//                     'Cafeteria',
//                     'Parking',
//                     'Gate & Security',
//                     'Favorites',
//                   ].map((cat) => (
//                     <button
//                       key={cat}
//                       onClick={() => setCategoryFilter(cat)}
//                       className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
//                         categoryFilter === cat
//                           ? 'bg-cyan-500 text-slate-950 font-semibold'
//                           : isDark
//                           ? 'bg-slate-900 text-slate-300 hover:bg-slate-800'
//                           : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
//                       }`}
//                     >
//                       {cat}
//                     </button>
//                   ))}
//                 </div>

//                 {/* Quick Building Selector Strip */}
//                 <div className="px-3 py-2 border-b border-slate-800/50">
//                   <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
//                     Academic Buildings (5)
//                   </div>
//                   <div className="grid grid-cols-5 gap-1.5">
//                     {CAMPUS_BUILDINGS.map((b) => {
//                       const active = selectedBuilding?.id === b.id;
//                       return (
//                         <button
//                           key={b.id}
//                           onClick={() => handleSelectBuilding(b, false)}
//                           className={`py-1.5 rounded-xl text-xs font-bold border transition ${
//                             active
//                               ? 'bg-cyan-500 text-slate-950 border-white shadow-md'
//                               : isDark
//                               ? 'bg-slate-900/90 text-cyan-300 border-slate-800 hover:border-cyan-500/50'
//                               : 'bg-slate-100 text-slate-800 border-slate-300'
//                           }`}
//                         >
//                           {b.code}
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Scrollable Directory List */}
//                 <div className="flex-1 overflow-y-auto cv-scroll p-2.5 space-y-1.5">
//                   {directoryItems.map((item) => {
//                     const isFav = favorites.includes(item.id);
//                     return (
//                       <div
//                         key={item.id}
//                         className={`group flex items-center justify-between gap-2 p-2.5 rounded-xl border transition cursor-pointer ${
//                           isDark
//                             ? 'bg-slate-900/60 border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-900'
//                             : 'bg-slate-50 border-slate-200 hover:border-blue-400'
//                         }`}
//                         onClick={() => {
//                           if (item.kind === 'building') handleSelectBuilding(item.data, false);
//                           else if (item.kind === 'room') handleSelectRoom(item.data);
//                           else handleSelectOutdoor(item.data);
//                         }}
//                       >
//                         <div className="min-w-0 flex-1">
//                           <div className="text-xs font-semibold truncate">{item.title}</div>
//                           <div className="text-[10px] text-slate-400 truncate mt-0.5">
//                             {item.sub}
//                           </div>
//                         </div>
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             toggleFavorite(item.id);
//                           }}
//                           title="Bookmark Location"
//                           className={`p-1 rounded-lg transition ${
//                             isFav
//                               ? 'text-amber-400'
//                               : 'text-slate-600 hover:text-amber-300'
//                           }`}
//                         >
//                           <Star className="w-3.5 h-3.5 fill-current" />
//                         </button>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             )}

//             {/* TAB 2: 3D CAMPUS NAVIGATION */}
//             {activeLeftTab === 'navigation' && (
//               <div className="flex-1 overflow-y-auto cv-scroll p-3.5 space-y-3.5">
//                 <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-[11px] text-cyan-200">
//                   Interactive Demo Wayfinder across campus paths and indoor corridors.
//                 </div>

//                 <div>
//                   <label className="block text-[11px] font-semibold text-slate-400 mb-1">
//                     Starting Point
//                   </label>
//                   <select
//                     value={navStart}
//                     onChange={(e) => setNavStart(e.target.value)}
//                     className={`w-full px-3 py-2 rounded-xl text-xs border outline-none ${
//                       isDark
//                         ? 'bg-slate-900 border-slate-700 text-white'
//                         : 'bg-white border-slate-300 text-slate-900'
//                     }`}
//                   >
//                     {Object.values(NAV_NODES).map((node) => (
//                       <option key={node.id} value={node.id}>
//                         {node.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-[11px] font-semibold text-slate-400 mb-1">
//                     Destination (Building or Room)
//                   </label>
//                   <select
//                     value={navDest}
//                     onChange={(e) => setNavDest(e.target.value)}
//                     className={`w-full px-3 py-2 rounded-xl text-xs border outline-none ${
//                       isDark
//                         ? 'bg-slate-900 border-slate-700 text-white'
//                         : 'bg-white border-slate-300 text-slate-900'
//                     }`}
//                   >
//                     <optgroup label="Academic Buildings">
//                       {CAMPUS_BUILDINGS.map((b) => (
//                         <option key={b.id} value={b.id}>
//                           {b.number} — {b.shortName}
//                         </option>
//                       ))}
//                     </optgroup>
//                     <optgroup label="Rooms, Labs & Offices">
//                       {CAMPUS_ROOMS.map((r) => {
//                         const b = CAMPUS_BUILDINGS.find((x) => x.id === r.buildingId);
//                         return (
//                           <option key={r.id} value={r.id}>
//                             {b?.code} Room {r.roomNumber} — {r.name}
//                           </option>
//                         );
//                       })}
//                     </optgroup>
//                     <optgroup label="Campus Gates & Parking">
//                       <option value="gate">Main Entrance Gate</option>
//                       <option value="car_park">Car Parking Zone</option>
//                       <option value="bike_park">Motorcycle Parking Bay</option>
//                       <option value="central_quad">Central Green Quad</option>
//                     </optgroup>
//                   </select>
//                 </div>

//                 <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={accessibleOnly}
//                     onChange={(e) => setAccessibleOnly(e.target.checked)}
//                     className="rounded accent-cyan-500"
//                   />
//                   <Accessibility className="w-3.5 h-3.5 text-cyan-400" />
//                   Accessible Elevator Route Priority
//                 </label>

//                 <div className="flex gap-2">
//                   <button
//                     onClick={handleCalculateRoute}
//                     className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:brightness-110 transition"
//                   >
//                     <Navigation className="w-3.5 h-3.5" />
//                     Show 3D Route
//                   </button>
//                   {activeRoute && (
//                     <button
//                       onClick={() => setActiveRoute(null)}
//                       className="px-3 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
//                     >
//                       Clear
//                     </button>
//                   )}
//                 </div>

//                 {activeRoute && (
//                   <div
//                     className={`p-3 rounded-2xl border space-y-2.5 ${
//                       isDark
//                         ? 'bg-slate-900/90 border-cyan-500/30'
//                         : 'bg-slate-100 border-slate-300'
//                     }`}
//                   >
//                     <div className="flex items-center justify-between text-xs font-bold text-cyan-400">
//                       <span className="flex items-center gap-1">
//                         <Footprints className="w-3.5 h-3.5" />~{activeRoute.demoMeters}m (Demo)
//                       </span>
//                       <span className="flex items-center gap-1">
//                         <Clock className="w-3.5 h-3.5" />~{activeRoute.demoMinutes} min walk
//                       </span>
//                     </div>
//                     <ol className="space-y-1.5 text-[11px] text-slate-300 list-decimal list-inside">
//                       {activeRoute.steps.map((st, idx) => (
//                         <li key={idx} className="leading-relaxed">
//                           {st}
//                         </li>
//                       ))}
//                     </ol>
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* TAB 3: VISIBILITY LAYERS & RECENTS */}
//             {activeLeftTab === 'tools' && (
//               <div className="flex-1 overflow-y-auto cv-scroll p-3.5 space-y-4">
//                 <div>
//                   <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
//                     Building Visibility Controls
//                   </div>
//                   <div className="space-y-1.5">
//                     {CAMPUS_BUILDINGS.map((b) => {
//                       const vis = buildingVisibility[b.id];
//                       return (
//                         <button
//                           key={b.id}
//                           onClick={() =>
//                             setBuildingVisibility((prev) => ({ ...prev, [b.id]: !prev[b.id] }))
//                           }
//                           className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs border transition ${
//                             vis
//                               ? 'bg-slate-900/80 border-slate-700 text-slate-200'
//                               : 'bg-slate-950/50 border-slate-900 text-slate-500'
//                           }`}
//                         >
//                           <span>{b.shortName}</span>
//                           {vis ? (
//                             <Eye className="w-3.5 h-3.5 text-cyan-400" />
//                           ) : (
//                             <EyeOff className="w-3.5 h-3.5 text-slate-600" />
//                           )}
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 <div>
//                   <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
//                     Recently Visited
//                   </div>
//                   {recents.length === 0 ? (
//                     <p className="text-[11px] text-slate-500">
//                       Click any building or room to track recent locations.
//                     </p>
//                   ) : (
//                     <div className="space-y-1.5">
//                       {recents.map((rec) => (
//                         <div
//                           key={rec.id}
//                           className="p-2 rounded-xl bg-slate-900/70 border border-slate-800 text-xs"
//                         >
//                           <div className="font-semibold truncate">{rec.label}</div>
//                           <div className="text-[10px] text-slate-400">{rec.sub}</div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[10px] text-amber-200/90 leading-relaxed">
//                   <strong className="block mb-0.5 text-amber-300">Illustrative Data Note:</strong>
//                   {CAMPUS_META.disclaimer}
//                 </div>
//               </div>
//             )}
//           </motion.aside>
//         )}
//       </AnimatePresence>

//       {/* RIGHT FLOATING INSPECTOR PANEL (BUILDING / FLOOR / ROOM / OUTDOOR) */}
//       <AnimatePresence>
//         {rightOpen && (selectedBuilding || selectedOutdoor) && (
//           <motion.aside
//             initial={{ x: 360, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             exit={{ x: 360, opacity: 0 }}
//             transition={{ type: 'spring', stiffness: 300, damping: 30 }}
//             className={`fixed top-20 bottom-20 right-3 z-20 w-80 md:w-[350px] max-w-[90vw] flex flex-col rounded-3xl backdrop-blur-2xl border shadow-2xl overflow-hidden ${
//               isDark
//                 ? 'bg-slate-950/85 border-cyan-500/25 shadow-black/60'
//                 : 'bg-white/90 border-slate-300 shadow-slate-400/40'
//             }`}
//           >
//             {/* CASE A: OUTDOOR FACILITY INSPECTOR */}
//             {selectedOutdoor && (
//               <div className="flex-1 overflow-y-auto cv-scroll p-4 space-y-4">
//                 <div className="flex items-start justify-between gap-2">
//                   <div>
//                     <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
//                       {selectedOutdoor.category}
//                     </span>
//                     <h2 className="text-base font-bold mt-1.5 leading-snug">
//                       {selectedOutdoor.name}
//                     </h2>
//                   </div>
//                   <button
//                     onClick={() => toggleFavorite(selectedOutdoor.id)}
//                     className={`p-2 rounded-xl border ${
//                       favorites.includes(selectedOutdoor.id)
//                         ? 'bg-amber-500/20 border-amber-400 text-amber-300'
//                         : 'border-slate-700 text-slate-400'
//                     }`}
//                   >
//                     <Star className="w-4 h-4 fill-current" />
//                   </button>
//                 </div>

//                 <p className="text-xs text-slate-300 leading-relaxed">
//                   {selectedOutdoor.description}
//                 </p>

//                 <div className="grid grid-cols-2 gap-2">
//                   <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
//                     <div className="text-[10px] text-slate-400">Capacity (Demo)</div>
//                     <div className="text-xs font-bold text-cyan-300 mt-0.5">
//                       {selectedOutdoor.capacity}
//                     </div>
//                   </div>
//                   <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
//                     <div className="text-[10px] text-slate-400">Operating Hours</div>
//                     <div className="text-xs font-bold text-emerald-300 mt-0.5">
//                       {selectedOutdoor.hours}
//                     </div>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => {
//                     setSelectedOutdoor(null);
//                     setSelectedBuilding(CAMPUS_BUILDINGS[0]);
//                     setCameraPreset('isometric');
//                   }}
//                   className="w-full py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
//                 >
//                   Return to Overview
//                 </button>
//               </div>
//             )}

//             {/* CASE B: BUILDING & FLOOR / ROOM INSPECTOR */}
//             {selectedBuilding && (
//               <div className="flex-1 flex flex-col overflow-hidden">
//                 {/* Header */}
//                 <div className="p-4 border-b border-slate-800/70">
//                   <div className="flex items-center justify-between gap-2">
//                     <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
//                       {selectedBuilding.number} • Demo Model
//                     </span>
//                     <div className="flex items-center gap-1">
//                       <button
//                         onClick={() => toggleFavorite(selectedBuilding.id)}
//                         className={`p-1.5 rounded-lg ${
//                           favorites.includes(selectedBuilding.id)
//                             ? 'text-amber-400'
//                             : 'text-slate-400 hover:text-amber-300'
//                         }`}
//                       >
//                         <Star className="w-4 h-4 fill-current" />
//                       </button>
//                       <button
//                         onClick={() => setRightOpen(false)}
//                         className="p-1.5 rounded-lg text-slate-400 hover:text-white"
//                       >
//                         <X className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </div>

//                   <h2 className="text-sm md:text-base font-bold mt-1.5 leading-snug">
//                     {selectedBuilding.name}
//                   </h2>

//                   {/* Toggle Exterior vs Cutaway Floor Explorer */}
//                   <div className="mt-3 flex gap-2">
//                     {!exploreMode ? (
//                       <button
//                         onClick={() => handleSelectBuilding(selectedBuilding, true)}
//                         className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-500/25 hover:brightness-110 transition"
//                       >
//                         <Layers className="w-3.5 h-3.5" />
//                         Enter Building / Floor Cutaway
//                       </button>
//                     ) : (
//                       <button
//                         onClick={() => {
//                           setExploreMode(false);
//                           setSelectedRoom(null);
//                           handleSelectBuilding(selectedBuilding, false);
//                         }}
//                         className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold bg-slate-800 text-cyan-300 border border-cyan-500/40 hover:bg-slate-700 transition"
//                       >
//                         <ArrowLeft className="w-3.5 h-3.5" />
//                         Back to Exterior Campus View
//                       </button>
//                     )}
//                   </div>
//                 </div>

//                 {/* Interactive Floor Selector Pills */}
//                 <div className="px-4 py-2.5 border-b border-slate-800/70 bg-slate-900/40">
//                   <div className="flex items-center justify-between mb-1.5">
//                     <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                       Interactive Floor Selector
//                     </span>
//                     <span className="text-[10px] text-cyan-400 font-semibold">
//                       Floor {selectedFloor} of {selectedBuilding.floorsCount}
//                     </span>
//                   </div>
//                   <div className="flex gap-1.5 overflow-x-auto cv-scroll pb-0.5">
//                     {Array.from({ length: selectedBuilding.floorsCount }).map((_, i) => {
//                       const fNum = i + 1;
//                       const active = selectedFloor === fNum;
//                       return (
//                         <button
//                           key={fNum}
//                           onClick={() => {
//                             setExploreMode(true);
//                             setSelectedFloor(fNum);
//                             setSelectedRoom(null);
//                             const [bx, , bz] = selectedBuilding.position;
//                             setCameraGoal({
//                               pos: [bx + 11, fNum * 2.5 + 8, bz + 13],
//                               target: [bx, fNum * 2.2, bz],
//                               viewLabel: `${selectedBuilding.code} Floor ${fNum}`,
//                             });
//                           }}
//                           className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
//                             active
//                               ? 'bg-cyan-500 text-slate-950 shadow'
//                               : 'bg-slate-800/90 text-slate-300 hover:bg-slate-700'
//                           }`}
//                         >
//                           F{fNum}
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Scrollable Body: Either Selected Room Details OR Floor Room Directory */}
//                 <div className="flex-1 overflow-y-auto cv-scroll p-4 space-y-4">
//                   {selectedRoom ? (
//                     <div className="space-y-3">
//                       <button
//                         onClick={() => setSelectedRoom(null)}
//                         className="flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:underline"
//                       >
//                         <ArrowLeft className="w-3 h-3" /> Back to Floor {selectedFloor} Rooms
//                       </button>

//                       <div className="p-3.5 rounded-2xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 border border-cyan-500/40">
//                         <div className="flex items-center justify-between">
//                           <span
//                             className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getRoomBadgeColor(
//                               selectedRoom.type
//                             )}`}
//                           >
//                             {selectedRoom.type}
//                           </span>
//                           <button
//                             onClick={() => toggleFavorite(selectedRoom.id)}
//                             className={
//                               favorites.includes(selectedRoom.id)
//                                 ? 'text-amber-400'
//                                 : 'text-slate-400'
//                             }
//                           >
//                             <Star className="w-4 h-4 fill-current" />
//                           </button>
//                         </div>

//                         <h3 className="text-base font-bold mt-2">
//                           Room {selectedRoom.roomNumber} — {selectedRoom.name}
//                         </h3>
//                         <p className="text-[11px] text-slate-300 mt-0.5">
//                           {selectedBuilding.shortName} • Floor {selectedRoom.floor} •{' '}
//                           {selectedRoom.department}
//                         </p>
//                       </div>

//                       <div className="grid grid-cols-2 gap-2 text-xs">
//                         <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
//                           <div className="text-[10px] text-slate-400">Seating Capacity</div>
//                           <div className="font-bold text-cyan-300 mt-0.5">
//                             {selectedRoom.capacity} Seats (Demo)
//                           </div>
//                         </div>
//                         <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
//                           <div className="text-[10px] text-slate-400">Accessibility</div>
//                           <div className="font-bold text-emerald-300 mt-0.5">
//                             {selectedRoom.isAccessible ? 'Lift & Ramp Access' : 'Stair Access'}
//                           </div>
//                         </div>
//                       </div>

//                       <div>
//                         <div className="text-[11px] font-bold text-slate-400 mb-1.5">
//                           Equipment & Facilities
//                         </div>
//                         <div className="flex flex-wrap gap-1.5">
//                           {selectedRoom.facilities.map((fac, i) => (
//                             <span
//                               key={i}
//                               className="px-2 py-1 rounded-lg text-[10px] bg-slate-900 border border-slate-700 text-slate-200"
//                             >
//                               {fac}
//                             </span>
//                           ))}
//                         </div>
//                       </div>

//                       <div>
//                         <div className="text-[11px] font-bold text-slate-400 mb-1">
//                           Associated Courses / Usage (Illustrative)
//                         </div>
//                         <ul className="space-y-1 text-xs text-slate-300">
//                           {selectedRoom.classes.map((cls, i) => (
//                             <li key={i} className="flex items-center gap-1.5">
//                               <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
//                               {cls}
//                             </li>
//                           ))}
//                         </ul>
//                       </div>

//                       <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300">
//                         <span className="font-semibold text-slate-400">Schedule: </span>
//                         {selectedRoom.schedule}
//                       </div>

//                       <button
//                         onClick={() => {
//                           setNavDest(selectedRoom.id);
//                           setActiveLeftTab('navigation');
//                           setLeftOpen(true);
//                         }}
//                         className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition"
//                       >
//                         <Navigation className="w-3.5 h-3.5" />
//                         Navigate Here from Gate
//                       </button>
//                     </div>
//                   ) : (
//                     <>
//                       <p className="text-xs text-slate-300 leading-relaxed">
//                         {selectedBuilding.description}
//                       </p>

//                       <div>
//                         <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
//                           Departments & Units
//                         </div>
//                         <div className="flex flex-wrap gap-1.5">
//                           {selectedBuilding.departments.map((d) => (
//                             <span
//                               key={d}
//                               className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
//                             >
//                               {d}
//                             </span>
//                           ))}
//                         </div>
//                       </div>

//                       <div>
//                         <div className="flex items-center justify-between mb-2">
//                           <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
//                             Floor {selectedFloor} Rooms & Labs
//                           </span>
//                           <span className="text-[10px] text-slate-500">Click to inspect</span>
//                         </div>
//                         <div className="space-y-2">
//                           {CAMPUS_ROOMS.filter(
//                             (r) =>
//                               r.buildingId === selectedBuilding.id && r.floor === selectedFloor
//                           ).map((room) => (
//                             <button
//                               key={room.id}
//                               onClick={() => handleSelectRoom(room)}
//                               className="w-full p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 text-left transition flex items-center justify-between gap-2"
//                             >
//                               <div className="min-w-0">
//                                 <div className="text-xs font-bold truncate">
//                                   Room {room.roomNumber} • {room.name}
//                                 </div>
//                                 <div className="text-[10px] text-slate-400 mt-0.5">
//                                   {room.type} • {room.capacity} seats
//                                 </div>
//                               </div>
//                               <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0" />
//                             </button>
//                           ))}
//                         </div>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div>
//             )}
//           </motion.aside>
//         )}
//       </AnimatePresence>

//       {/* INTERACTIVE 2D CAMPUS MINIMAP & COMPASS (Bottom-Right Corner) */}
//       <div
//         className={`fixed bottom-20 right-3 z-20 hidden sm:flex flex-col items-center p-2.5 rounded-2xl backdrop-blur-xl border shadow-xl ${
//           isDark
//             ? 'bg-slate-950/85 border-cyan-500/25'
//             : 'bg-white/90 border-slate-300'
//         }`}
//       >
//         <div className="w-full flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">
//           <span>Mini-Map</span>
//           <span className="flex items-center gap-1 text-cyan-400">
//             <Compass
//               className="w-3 h-3 transition-transform"
//               style={{ transform: `rotate(${-cameraTelemetry.azimuth}deg)` }}
//             />
//             N
//           </span>
//         </div>

//         {/* SVG Tactical Campus Radar */}
//         <svg viewBox="-30 -30 60 60" className="w-28 h-28 rounded-xl bg-slate-900 border border-slate-800">
//           {/* Roads */}
//           <line x1="0" y1="-22" x2="0" y2="27" stroke="#334155" strokeWidth="3.5" />
//           <line x1="-22" y1="16" x2="22" y2="16" stroke="#334155" strokeWidth="2.8" />
//           <line x1="-16" y1="-13" x2="16" y2="-13" stroke="#334155" strokeWidth="2.5" />
//           {/* Quad */}
//           <circle cx="0" cy="1" r="4.5" fill="#0f766e" opacity="0.7" />
//           {/* Buildings */}
//           {CAMPUS_BUILDINGS.map((b) => {
//             const sel = selectedBuilding?.id === b.id;
//             return (
//               <g
//                 key={b.id}
//                 className="cursor-pointer"
//                 onClick={() => handleSelectBuilding(b, false)}
//               >
//                 <rect
//                   x={b.position[0] - b.size[0] / 2}
//                   y={b.position[2] - b.size[2] / 2}
//                   width={b.size[0]}
//                   height={b.size[2]}
//                   rx="1.5"
//                   fill={sel ? '#22d3ee' : '#3b82f6'}
//                   stroke={sel ? '#ffffff' : '#1e3a8a'}
//                   strokeWidth="0.8"
//                 />
//                 <text
//                   x={b.position[0]}
//                   y={b.position[2] + 1.5}
//                   textAnchor="middle"
//                   fontSize="4.2"
//                   fontWeight="bold"
//                   fill={sel ? '#020617' : '#ffffff'}
//                 >
//                   {b.code}
//                 </text>
//               </g>
//             );
//           })}
//           {/* Main Gate */}
//           <rect x="-4" y="25.5" width="8" height="2.5" fill="#f59e0b" />
//         </svg>
//       </div>

//       {/* BOTTOM FLOATING CAMERA & VIEWPORT TOOLBAR */}
//       <footer className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 max-w-[96vw]">
//         <div
//           className={`flex items-center gap-1 md:gap-1.5 px-3 py-2 rounded-2xl backdrop-blur-2xl border shadow-2xl overflow-x-auto cv-scroll ${
//             isDark
//               ? 'bg-slate-950/85 border-cyan-500/30 shadow-cyan-950/50'
//               : 'bg-white/90 border-slate-300 shadow-slate-400/50'
//           }`}
//         >
//           <button
//             onClick={() => setCameraPreset('isometric')}
//             className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 transition whitespace-nowrap"
//           >
//             <Building2 className="w-3.5 h-3.5" />
//             Isometric
//           </button>

//           <button
//             onClick={() => setCameraPreset('top')}
//             className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold hover:bg-slate-800/70 transition whitespace-nowrap"
//           >
//             <MapIcon className="w-3.5 h-3.5 text-indigo-400" />
//             Top Map
//           </button>

//           <button
//             onClick={() => setCameraPreset('street')}
//             className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold hover:bg-slate-800/70 transition whitespace-nowrap"
//           >
//             <Eye className="w-3.5 h-3.5 text-emerald-400" />
//             Plaza View
//           </button>

//           <button
//             onClick={() => setWalkthroughActive((v) => !v)}
//             className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap ${
//               walkthroughActive
//                 ? 'bg-violet-600 text-white shadow-md shadow-violet-500/40'
//                 : 'bg-violet-500/15 text-violet-300 hover:bg-violet-500/25'
//             }`}
//           >
//             {walkthroughActive ? (
//               <>
//                 <Square className="w-3 h-3 fill-current" /> Stop Tour
//               </>
//             ) : (
//               <>
//                 <Play className="w-3 h-3 fill-current" /> 3D Tour
//               </>
//             )}
//           </button>

//           <div className="h-5 w-px bg-slate-700/70 mx-1" />

//           <button
//             onClick={() => adjustZoom(0.8)}
//             title="Zoom In"
//             className="p-1.5 rounded-xl hover:bg-slate-800/70 text-slate-300 transition"
//           >
//             <ZoomIn className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => adjustZoom(1.25)}
//             title="Zoom Out"
//             className="p-1.5 rounded-xl hover:bg-slate-800/70 text-slate-300 transition"
//           >
//             <ZoomOut className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => {
//               setExploreMode(false);
//               setSelectedRoom(null);
//               setCameraPreset('isometric');
//             }}
//             title="Reset Camera"
//             className="p-1.5 rounded-xl hover:bg-slate-800/70 text-slate-300 transition"
//           >
//             <RotateCcw className="w-4 h-4" />
//           </button>
//           <button
//             onClick={toggleFullscreen}
//             title="Toggle Fullscreen"
//             className="p-1.5 rounded-xl hover:bg-slate-800/70 text-slate-300 transition"
//           >
//             {isFullscreen ? (
//               <Minimize2 className="w-4 h-4" />
//             ) : (
//               <Maximize2 className="w-4 h-4" />
//             )}
//           </button>
//         </div>
//       </footer>

//       {/* MODALS: CAMPUS STATISTICS & BUILDING COMPARISON */}
//       <AnimatePresence>
//         {activeModal && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setActiveModal(null)}
//             className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
//           >
//             <motion.div
//               initial={{ scale: 0.94, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.94, opacity: 0 }}
//               onClick={(e) => e.stopPropagation()}
//               className="w-full max-w-2xl rounded-3xl bg-slate-950 border border-cyan-500/30 p-6 text-slate-100 shadow-2xl space-y-5"
//             >
//               <div className="flex items-center justify-between">
//                 <h2 className="text-lg font-bold flex items-center gap-2">
//                   {activeModal === 'stats' ? (
//                     <>
//                       <BarChart3 className="w-5 h-5 text-cyan-400" />
//                       BUBT CampusVerse Facility Statistics (Demo Data)
//                     </>
//                   ) : (
//                     <>
//                       <GitCompare className="w-5 h-5 text-violet-400" />
//                       Academic Building Comparison
//                     </>
//                   )}
//                 </h2>
//                 <button
//                   onClick={() => setActiveModal(null)}
//                   className="p-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>

//               {activeModal === 'stats' && (
//                 <>
//                   <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//                     {[
//                       { label: 'Academic Buildings', val: campusStats.buildings, color: 'text-cyan-400' },
//                       { label: 'Total Floors', val: campusStats.totalFloors, color: 'text-indigo-400' },
//                       { label: 'Computer & Eng Labs', val: campusStats.labs, color: 'text-emerald-400' },
//                       { label: 'Mapped Rooms', val: campusStats.mappedRooms, color: 'text-violet-400' },
//                     ].map((s) => (
//                       <div
//                         key={s.label}
//                         className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800"
//                       >
//                         <div className={`text-2xl font-extrabold ${s.color}`}>{s.val}</div>
//                         <div className="text-[11px] text-slate-400 mt-1">{s.label}</div>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 text-xs text-slate-300 space-y-1">
//                     <div>
//                       <strong>Total Modeled Room Seating:</strong> ~{campusStats.totalCapacity} seats across classrooms, labs, library & cafeteria (Illustrative).
//                     </div>
//                     <div className="text-slate-400 text-[11px]">{CAMPUS_META.disclaimer}</div>
//                   </div>
//                 </>
//               )}

//               {activeModal === 'compare' && (
//                 <div className="space-y-4">
//                   <div className="grid grid-cols-2 gap-3">
//                     {[0, 1].map((slot) => (
//                       <select
//                         key={slot}
//                         value={compareIds[slot]}
//                         onChange={(e) => {
//                           const next = [...compareIds];
//                           next[slot] = e.target.value;
//                           setCompareIds(next);
//                         }}
//                         className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs"
//                       >
//                         {CAMPUS_BUILDINGS.map((b) => (
//                           <option key={b.id} value={b.id}>
//                             {b.number} — {b.shortName}
//                           </option>
//                         ))}
//                       </select>
//                     ))}
//                   </div>

//                   <div className="grid grid-cols-2 gap-3">
//                     {compareIds.map((bid) => {
//                       const b = CAMPUS_BUILDINGS.find((x) => x.id === bid);
//                       const rooms = CAMPUS_ROOMS.filter((r) => r.buildingId === bid);
//                       if (!b) return null;
//                       return (
//                         <div
//                           key={bid}
//                           className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs"
//                         >
//                           <div className="font-bold text-cyan-300">{b.number}</div>
//                           <div className="font-semibold text-sm">{b.name}</div>
//                           <div className="text-slate-400">Floors: {b.floorsCount}</div>
//                           <div className="text-slate-400">
//                             Elevator: {b.hasElevator ? 'Available' : 'Stairs Only'}
//                           </div>
//                           <div className="text-slate-400">
//                             Modeled Rooms: {rooms.length}
//                           </div>
//                           <div className="pt-1 flex flex-wrap gap-1">
//                             {b.departments.map((d) => (
//                               <span
//                                 key={d}
//                                 className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px]"
//                               >
//                                 {d}
//                               </span>
//                             ))}
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>
//               )}
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }