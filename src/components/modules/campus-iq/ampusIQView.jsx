"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html, Line, RoundedBox, Text, Environment, ContactShadows } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import {
  Navigation,
  Search,
  Building2,
  Layers,
  Compass,
  MapPin,
  Play,
  Pause,
  Square,
  RotateCcw,
  Sun,
  Moon,
  Settings,
  ShieldAlert,
  ZoomIn,
  ZoomOut,
  Eye,
  ArrowRight,
  Clock,
  Footprints,
  Info,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  X,
  Sliders,
  Maximize2,
  LocateFixed,
  Sparkles,
  BookOpen,
  Coffee,
  Car,
  Users,
  DoorOpen,
  Route
} from "lucide-react";

// ============================================================================
// SECTION 1: CAMPUS DATA, GRAPH NODES, EDGES & INITIAL STATE
// ============================================================================

const INITIAL_BUILDINGS = [
  {
    id: "b1",
    code: "BLD-1",
    name: "Academic Building 1 (Admin & CSE)",
    shortName: "Building 1",
    category: "Academic & Admin",
    position: [-24, 0, -16],
    size: [14, 16, 10],
    color: "#1e3a8a",
    accent: "#38bdf8",
    floors: 4,
    description: "Main administrative hub, Registrar Office, VC Office, and Department of Computer Science & Engineering.",
    facilities: ["Registrar Office", "CSE Dept", "Computer Labs 101-104", "Male & Female Washrooms"],
    rooms: [
      { id: "r101", floor: 1, name: "Registrar & Admission Office", type: "Office", offset: [-3, 0, 2] },
      { id: "r102", floor: 1, name: "B1 Ground Washrooms (M/F)", type: "Washroom", offset: [4, 0, -2] },
      { id: "r201", floor: 2, name: "CSE Department & Faculty Room", type: "Department", offset: [-2, 0, 0] },
      { id: "r202", floor: 2, name: "Programming Lab 202", type: "Lab", offset: [3, 0, 2] },
      { id: "r301", floor: 3, name: "Classroom 301 (Smart Hall)", type: "Classroom", offset: [-3, 0, -1] },
      { id: "r302", floor: 3, name: "Classroom 302", type: "Classroom", offset: [3, 0, 1] },
      { id: "r401", floor: 4, name: "AI & Robotics Research Lab", type: "Lab", offset: [0, 0, 0] },
    ]
  },
  {
    id: "b2",
    code: "BLD-2",
    name: "Academic Building 2 (EEE & Textile)",
    shortName: "Building 2",
    category: "Academic",
    position: [24, 0, -16],
    size: [14, 16, 10],
    color: "#312e81",
    accent: "#818cf8",
    floors: 4,
    description: "Houses Electrical & Electronic Engineering, Textile Engineering labs, and Digital Electronics workshops.",
    facilities: ["EEE Dept", "Textile Lab", "Circuit Workshop", "Male & Female Washrooms"],
    rooms: [
      { id: "r2_101", floor: 1, name: "EEE Hardware & Circuit Lab", type: "Lab", offset: [-3, 0, 1] },
      { id: "r2_102", floor: 1, name: "B2 Ground Washrooms (M/F)", type: "Washroom", offset: [4, 0, -2] },
      { id: "r2_201", floor: 2, name: "EEE Faculty Offices", type: "Office", offset: [0, 0, 1] },
      { id: "r2_301", floor: 3, name: "Classroom 305", type: "Classroom", offset: [-2, 0, -1] },
      { id: "r2_401", floor: 4, name: "Textile Testing Studio", type: "Lab", offset: [2, 0, 0] },
    ]
  },
  {
    id: "b3",
    code: "BLD-3",
    name: "Central Library & Research Tower",
    shortName: "Library Building",
    category: "Library",
    position: [-24, 0, 14],
    size: [13, 12, 10],
    color: "#0f766e",
    accent: "#2dd4bf",
    floors: 3,
    description: "Three-story digital & physical central library with quiet study zones, e-journal terminals, and archive rooms.",
    facilities: ["Central Library", "E-Library Zone", "Silent Reading Hall", "Washrooms"],
    rooms: [
      { id: "lib_1", floor: 1, name: "Main Book Issue & Circulation Desk", type: "Library", offset: [0, 0, 2] },
      { id: "lib_2", floor: 2, name: "Digital E-Library & Thesis Archive", type: "Library", offset: [-2, 0, 0] },
      { id: "lib_3", floor: 3, name: "Quiet Study & Reading Hall", type: "Library", offset: [2, 0, -1] },
    ]
  },
  {
    id: "b4",
    code: "BLD-4",
    name: "Academic Building 4 (BBA & Law)",
    shortName: "Building 4",
    category: "Academic",
    position: [24, 0, 14],
    size: [14, 16, 10],
    color: "#4c1d95",
    accent: "#c084fc",
    floors: 4,
    description: "Faculty of Business Administration, Department of Law, Moot Courtroom, and Executive Seminar Hall.",
    facilities: ["BBA Dept", "Law & Moot Court", "Seminar Auditorium", "Male & Female Washrooms"],
    rooms: [
      { id: "b4_101", floor: 1, name: "Moot Courtroom", type: "Classroom", offset: [-3, 0, 0] },
      { id: "b4_102", floor: 1, name: "B4 Washrooms (M/F)", type: "Washroom", offset: [4, 0, 2] },
      { id: "b4_201", floor: 2, name: "BBA Faculty & Dean Office", type: "Office", offset: [0, 0, -1] },
      { id: "b4_301", floor: 3, name: "Classroom 4301", type: "Classroom", offset: [2, 0, 1] },
      { id: "b4_401", floor: 4, name: "BUBT International Seminar Hall", type: "Auditorium", offset: [0, 0, 0] },
    ]
  },
  {
    id: "b5",
    code: "BLD-5",
    name: "Student Center & Cafeteria Complex",
    shortName: "Cafeteria & Hub",
    category: "Cafeteria",
    position: [0, 0, -26],
    size: [16, 8, 9],
    color: "#9a3412",
    accent: "#fb923c",
    floors: 2,
    description: "Main student cafeteria, indoor games lounge, student club offices, and medical first-aid center.",
    facilities: ["Main Cafeteria", "Faculty Dining", "Indoor Games", "Medical Center", "Washrooms"],
    rooms: [
      { id: "caf_1", floor: 1, name: "Main Student Cafeteria & Food Court", type: "Cafeteria", offset: [-3, 0, 1] },
      { id: "caf_2", floor: 1, name: "Medical & First Aid Room", type: "Medical", offset: [4, 0, -1] },
      { id: "caf_3", floor: 2, name: "Faculty Lounge & Club Offices", type: "Office", offset: [0, 0, 0] },
    ]
  }
];

const INITIAL_LANDMARKS = [
  {
    id: "gate",
    name: "BUBT Main Gate",
    category: "Entrance",
    position: [0, 0, 34],
    description: "Main security entrance gate of BUBT Rupnagar Permanent Campus with digital ID verification."
  },
  {
    id: "mosque",
    name: "BUBT Central Mosque (With Underground Prayer Hall)",
    category: "Mosque",
    position: [-12, 0, 2],
    description: "Architectural campus mosque featuring a main prayer hall and an illuminated underground basement prayer level."
  },
  {
    id: "parking",
    name: "Campus Parking Zone",
    category: "Parking",
    position: [15, 0, 28],
    description: "Designated parking area for faculty vehicles, university buses, and student bicycles/motorcycles."
  },
  {
    id: "garden",
    name: "Central Shaheed Minar & Botanical Plaza",
    category: "Garden",
    position: [0, 0, 2],
    description: "Green central courtyard with benches, fountains, and landscaped gardens connecting all buildings."
  },
  {
    id: "washroom_ext",
    name: "Outdoor Male & Female Washroom Block",
    category: "Washroom",
    position: [12, 0, -2],
    description: "Accessible ground-level separate Male and Female washroom facility near the central plaza."
  }
];

// Graph Nodes for Dijkstra & A* Pathfinding
const INITIAL_NODES = [
  { id: "n_gate", label: "Main Gate", category: "Entrance", pos: [0, 0.2, 33], buildingId: null, floor: 0 },
  { id: "n_south_plaza", label: "South Promenade", category: "Junction", pos: [0, 0.2, 24], buildingId: null, floor: 0 },
  { id: "n_parking", label: "Parking Area", category: "Parking", pos: [14, 0.2, 26], buildingId: null, floor: 0 },
  { id: "n_lib_front", label: "Central Library Entrance", category: "Library", pos: [-16, 0.2, 14], buildingId: "b3", floor: 1 },
  { id: "n_b4_front", label: "Building 4 (BBA/Law) Entrance", category: "Building", pos: [16, 0.2, 14], buildingId: "b4", floor: 1 },
  { id: "n_center", label: "Central Garden Plaza", category: "Garden", pos: [0, 0.2, 10], buildingId: null, floor: 0 },
  { id: "n_mosque", label: "Central Mosque Entrance", category: "Mosque", pos: [-10, 0.2, 5], buildingId: null, floor: 0 },
  { id: "n_mosque_ug", label: "Mosque Underground Hall", category: "Mosque", pos: [-12, -2.2, 2], buildingId: null, floor: -1 },
  { id: "n_washroom", label: "Central Washrooms (M/F)", category: "Washroom", pos: [10, 0.2, 2], buildingId: null, floor: 0 },
  { id: "n_north_plaza", label: "North Academic Square", category: "Junction", pos: [0, 0.2, -10], buildingId: null, floor: 0 },
  { id: "n_b1_front", label: "Building 1 (Admin & CSE)", category: "Building", pos: [-16, 0.2, -16], buildingId: "b1", floor: 1 },
  { id: "n_b1_f2", label: "B1 Floor 2 - CSE Dept", category: "Department", pos: [-22, 4.2, -16], buildingId: "b1", floor: 2 },
  { id: "n_b1_f3", label: "B1 Floor 3 - Classrooms 301-302", category: "Classroom", pos: [-22, 8.2, -16], buildingId: "b1", floor: 3 },
  { id: "n_b2_front", label: "Building 2 (EEE & Textile)", category: "Building", pos: [16, 0.2, -16], buildingId: "b2", floor: 1 },
  { id: "n_b2_f2", label: "B2 Floor 2 - EEE Faculty", category: "Faculty Office", pos: [22, 4.2, -16], buildingId: "b2", floor: 2 },
  { id: "n_cafeteria", label: "Student Cafeteria Entrance", category: "Cafeteria", pos: [0, 0.2, -20], buildingId: "b5", floor: 1 },
  { id: "n_caf_inside", label: "Cafeteria Food Court", category: "Cafeteria", pos: [-2, 0.4, -25], buildingId: "b5", floor: 1 },
];

const INITIAL_EDGES = [
  ["n_gate", "n_south_plaza"],
  ["n_south_plaza", "n_parking"],
  ["n_south_plaza", "n_center"],
  ["n_south_plaza", "n_lib_front"],
  ["n_south_plaza", "n_b4_front"],
  ["n_lib_front", "n_center"],
  ["n_b4_front", "n_center"],
  ["n_center", "n_mosque"],
  ["n_mosque", "n_mosque_ug"],
  ["n_center", "n_washroom"],
  ["n_center", "n_north_plaza"],
  ["n_mosque", "n_north_plaza"],
  ["n_washroom", "n_north_plaza"],
  ["n_north_plaza", "n_b1_front"],
  ["n_north_plaza", "n_b2_front"],
  ["n_north_plaza", "n_cafeteria"],
  ["n_b1_front", "n_cafeteria"],
  ["n_b2_front", "n_cafeteria"],
  ["n_cafeteria", "n_caf_inside"],
  ["n_b1_front", "n_b1_f2"],
  ["n_b1_f2", "n_b1_f3"],
  ["n_b2_front", "n_b2_f2"],
  ["n_lib_front", "n_mosque"],
  ["n_b4_front", "n_washroom"],
];

// ============================================================================
// SECTION 2: PATHFINDING ALGORITHMS (DIJKSTRA & A*) + ROUTE UTILITIES
// ============================================================================

function euclideanDistance(posA, posB) {
  const dx = posA[0] - posB[0];
  const dy = posA[1] - posB[1];
  const dz = posA[2] - posB[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function buildAdjacencyList(nodes, edges, blockedEdgeKey = null) {
  const adj = {};
  nodes.forEach((n) => {
    adj[n.id] = [];
  });
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  edges.forEach(([u, v]) => {
    if (!nodeMap[u] || !nodeMap[v]) return;
    const key1 = `${u}-${v}`;
    const key2 = `${v}-${u}`;
    if (blockedEdgeKey && (key1 === blockedEdgeKey || key2 === blockedEdgeKey)) return;
    const dist = euclideanDistance(nodeMap[u].pos, nodeMap[v].pos);
    adj[u].push({ node: v, weight: dist });
    adj[v].push({ node: u, weight: dist });
  });
  return { adj, nodeMap };
}

function runShortestPath(nodes, edges, startId, endId, algorithm = "dijkstra", blockedEdgeKey = null) {
  if (!startId || !endId || startId === endId) return null;
  const { adj, nodeMap } = buildAdjacencyList(nodes, edges, blockedEdgeKey);
  if (!nodeMap[startId] || !nodeMap[endId]) return null;

  const distances = {};
  const fScore = {};
  const previous = {};
  const unvisited = new Set(nodes.map((n) => n.id));

  nodes.forEach((n) => {
    distances[n.id] = Infinity;
    fScore[n.id] = Infinity;
    previous[n.id] = null;
  });

  distances[startId] = 0;
  fScore[startId] = algorithm === "astar" ? euclideanDistance(nodeMap[startId].pos, nodeMap[endId].pos) : 0;

  while (unvisited.size > 0) {
    let current = null;
    let lowest = Infinity;

    for (const id of unvisited) {
      const score = algorithm === "astar" ? fScore[id] : distances[id];
      if (score < lowest) {
        lowest = score;
        current = id;
      }
    }

    if (current === null || current === endId) break;
    unvisited.delete(current);

    for (const neighbor of adj[current] || []) {
      if (!unvisited.has(neighbor.node)) continue;
      const alt = distances[current] + neighbor.weight;
      if (alt < distances[neighbor.node]) {
        distances[neighbor.node] = alt;
        previous[neighbor.node] = current;
        const heuristic =
          algorithm === "astar" ? euclideanDistance(nodeMap[neighbor.node].pos, nodeMap[endId].pos) : 0;
        fScore[neighbor.node] = alt + heuristic;
      }
    }
  }

  if (distances[endId] === Infinity) return null;

  const pathIds = [];
  let curr = endId;
  while (curr) {
    pathIds.unshift(curr);
    curr = previous[curr];
  }

  const pathNodes = pathIds.map((id) => nodeMap[id]);
  const totalMeters = Math.round(distances[endId] * 2.4); // Scaled to realistic campus meters
  const walkingSpeedMps = 1.35; // Average human walking speed 1.35 m/s
  const estimatedSeconds = Math.max(10, Math.round(totalMeters / walkingSpeedMps));

  // Generate turn-by-turn navigation instructions
  const instructions = [];
  for (let i = 0; i < pathNodes.length; i++) {
    const node = pathNodes[i];
    if (i === 0) {
      instructions.push({
        step: 1,
        text: `Start at ${node.label}`,
        detail: node.floor > 0 ? `Level ${node.floor}` : node.floor < 0 ? "Underground Level" : "Ground Campus",
        distance: "0m"
      });
    } else {
      const prev = pathNodes[i - 1];
      const segMeters = Math.round(euclideanDistance(prev.pos, node.pos) * 2.4);
      let action = `Walk straight toward ${node.label}`;
      if (node.floor > prev.floor) {
        action = `Take stairs/elevator up to ${node.label} (Floor ${node.floor})`;
      } else if (node.floor < prev.floor) {
        action = `Descend stairs to ${node.label}`;
      } else if (i === pathNodes.length - 1) {
        action = `Arrive at destination: ${node.label}`;
      }
      instructions.push({
        step: i + 1,
        text: action,
        detail: `${segMeters} meters`,
        distance: `${segMeters}m`
      });
    }
  }

  return {
    pathIds,
    pathNodes,
    totalMeters,
    estimatedSeconds,
    instructions,
    algorithm
  };
}

function findAlternativeRoute(nodes, edges, startId, endId, primaryRoute, algorithm) {
  if (!primaryRoute || primaryRoute.pathIds.length < 3) return null;
  // Block the middle edge of primary route to find a true alternative path
  const midIdx = Math.floor(primaryRoute.pathIds.length / 2);
  const blockedKey = `${primaryRoute.pathIds[midIdx - 1]}-${primaryRoute.pathIds[midIdx]}`;
  return runShortestPath(nodes, edges, startId, endId, algorithm, blockedKey);
}

// ============================================================================
// SECTION 3: 3D CAMPUS SCENE & INTERACTIVE COMPONENTS (THREE.JS / R3F)
// ============================================================================

function CampusGroundAndRoads({ isNight }) {
  const trees = useMemo(() => {
    const coords = [
      [-34, -26], [-34, -8], [-34, 8], [-34, 26],
      [34, -26], [34, -8], [34, 8], [34, 26],
      [-10, 26], [10, 26], [-18, 28], [26, 26],
      [-8, -28], [8, -28], [-32, 0], [32, 0],
      [-6, 16], [6, 16], [-6, -4], [6, -4]
    ];
    return coords;
  }, []);

  const streetLights = useMemo(
    () => [
      [-4, 28], [4, 28], [-4, 18], [4, 18],
      [-4, 4], [4, 4], [-4, -14], [4, -14],
      [-15, 9], [15, 9], [-15, -11], [15, -11]
    ],
    []
  );

  return (
    <group>
      {/* Main Campus Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[92, 92]} />
        <meshStandardMaterial color={isNight ? "#071318" : "#163828"} roughness={0.9} />
      </mesh>

      {/* Outer Asphalt Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 40]} receiveShadow>
        <planeGeometry args={[110, 10]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>

      {/* Campus Perimeter Wall */}
      {[
        { pos: [0, 1.2, -38], args: [78, 2.4, 0.6] },
        { pos: [-39, 1.2, 0], args: [0.6, 2.4, 76] },
        { pos: [39, 1.2, 0], args: [0.6, 2.4, 76] },
        { pos: [-22, 1.2, 36], args: [34, 2.4, 0.6] },
        { pos: [22, 1.2, 36], args: [34, 2.4, 0.6] },
      ].map((wall, idx) => (
        <mesh key={idx} position={wall.pos} castShadow receiveShadow>
          <boxGeometry args={wall.args} />
          <meshStandardMaterial color={isNight ? "#1e293b" : "#475569"} metalness={0.3} roughness={0.7} />
        </mesh>
      ))}

      {/* Main Gate Archway */}
      <group position={[0, 0, 35.5]}>
        <mesh position={[-4.5, 3, 0]} castShadow>
          <boxGeometry args={[1.4, 6, 1.6]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[4.5, 3, 0]} castShadow>
          <boxGeometry args={[1.4, 6, 1.6]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0, 5.6, 0]} castShadow>
          <boxGeometry args={[11.2, 1.4, 2]} />
          <meshStandardMaterial color="#0284c7" emissive="#0284c7" emissiveIntensity={0.4} />
        </mesh>
        <Text
          position={[0, 5.6, 1.05]}
          fontSize={0.55}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          BUBT PERMANENT CAMPUS
        </Text>
      </group>

      {/* Main Paved Walkways */}
      {/* Central North-South Spine */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 4]} receiveShadow>
        <planeGeometry args={[5.5, 60]} />
        <meshStandardMaterial color={isNight ? "#1e293b" : "#64748b"} roughness={0.7} />
      </mesh>
      {/* South East-West Walkway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 14]} receiveShadow>
        <planeGeometry args={[42, 4]} />
        <meshStandardMaterial color={isNight ? "#1e293b" : "#64748b"} roughness={0.7} />
      </mesh>
      {/* North East-West Walkway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -14]} receiveShadow>
        <planeGeometry args={[42, 4]} />
        <meshStandardMaterial color={isNight ? "#1e293b" : "#64748b"} roughness={0.7} />
      </mesh>

      {/* Central Garden & Fountain */}
      <group position={[0, 0.05, 8]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[4.8, 32]} />
          <meshStandardMaterial color="#065f46" />
        </mesh>
        <mesh position={[0, 0.35, 0]} castShadow>
          <cylinderGeometry args={[2.2, 2.5, 0.7, 24]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} transparent opacity={0.85} />
        </mesh>
      </group>

      {/* Parking Area */}
      <group position={[15, 0.02, 27]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[14, 11]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        {[-4, -1.5, 1, 3.5].map((xOff, idx) => (
          <group key={idx} position={[xOff, 0.6, 0]}>
            <mesh castShadow>
              <boxGeometry args={[1.6, 1.1, 3.4]} />
              <meshStandardMaterial color={idx % 2 === 0 ? "#38bdf8" : "#818cf8"} metalness={0.6} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Outdoor Male & Female Washroom Block */}
      <group position={[12, 0, -2]}>
        <RoundedBox args={[5, 3.2, 4]} radius={0.2} position={[0, 1.6, 0]} castShadow>
          <meshStandardMaterial color="#0e7490" />
        </RoundedBox>
        <Text position={[0, 3.6, 0]} fontSize={0.42} color="#67e8f9">
          WASHROOMS (M / F)
        </Text>
      </group>

      {/* Trees */}
      {trees.map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, 1.1, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.32, 2.2, 8]} />
            <meshStandardMaterial color="#451a03" />
          </mesh>
          <mesh position={[0, 2.8, 0]} castShadow>
            <coneGeometry args={[1.5, 3.2, 8]} />
            <meshStandardMaterial color={isNight ? "#064e3b" : "#15803d"} />
          </mesh>
        </group>
      ))}

      {/* Street Lights */}
      {streetLights.map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, 2.2, 0]}>
            <cylinderGeometry args={[0.08, 0.12, 4.4, 8]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0, 4.4, 0]}>
            <sphereGeometry args={[0.25, 12, 12]} />
            <meshStandardMaterial
              color="#fef08a"
              emissive="#facc15"
              emissiveIntensity={isNight ? 2.5 : 0.4}
            />
          </mesh>
          {isNight && idx % 3 === 0 && (
            <pointLight position={[0, 4.2, 0]} intensity={12} distance={14} color="#fde047" />
          )}
        </group>
      ))}
    </group>
  );
}

function MosqueWithUnderground({ isSelected, onSelect, showUnderground, isNight }) {
  return (
    <group
      position={[-12, 0, 2]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect("mosque");
      }}
    >
      {/* Main Surface Mosque Structure */}
      <RoundedBox args={[7.5, 4.2, 7.5]} radius={0.25} position={[0, 2.1, 0]} castShadow>
        <meshStandardMaterial
          color={isSelected ? "#0284c7" : "#f8fafc"}
          emissive={isSelected ? "#38bdf8" : "#000000"}
          emissiveIntensity={isSelected ? 0.35 : 0}
        />
      </RoundedBox>
      {/* Golden/Cyan Dome */}
      <mesh position={[0, 4.8, 0]} castShadow>
        <sphereGeometry args={[2.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#06b6d4" emissive="#0891b2" emissiveIntensity={0.4} metalness={0.5} />
      </mesh>
      {/* Minaret */}
      <mesh position={[3.3, 4.2, 3.3]} castShadow>
        <cylinderGeometry args={[0.35, 0.45, 8.4, 12]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      {/* Underground Prayer Hall Visualization (Cutaway / Subterranean Glow) */}
      <group position={[0, -1.6, 0]}>
        <mesh>
          <boxGeometry args={[7.2, 2.6, 7.2]} />
          <meshStandardMaterial
            color="#0ea5e9"
            emissive="#0284c7"
            emissiveIntensity={showUnderground || isNight ? 0.8 : 0.25}
            transparent
            opacity={showUnderground ? 0.85 : 0.35}
            wireframe={!showUnderground}
          />
        </mesh>
        {showUnderground && (
          <Html position={[0, -1.5, 4]} center>
            <div className="px-2 py-1 rounded bg-cyan-950/90 border border-cyan-400 text-[10px] text-cyan-200 whitespace-nowrap shadow-lg">
              Underground Prayer Hall (B1 Level)
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

function InteractiveBuilding({
  building,
  isSelected,
  selectedFloor,
  floorSeparated,
  onSelectBuilding,
  onSelectFloor,
  showLabels
}) {
  const groupRef = useRef();
  const [w, totalH, d] = building.size;
  const floorHeight = totalH / building.floors;

  const floorList = useMemo(
    () => Array.from({ length: building.floors }, (_, i) => i + 1),
    [building.floors]
  );

  return (
    <group
      ref={groupRef}
      position={building.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelectBuilding(building.id);
      }}
    >
      {/* Building Base Pad */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[w + 1.4, 0.16, d + 1.4]} />
        <meshStandardMaterial
          color={isSelected ? building.accent : "#1e293b"}
          emissive={isSelected ? building.accent : "#000000"}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Stacked Floors with Cutaway & Separation Animation */}
      {floorList.map((floorNum) => {
        const isFloorActive = isSelected && selectedFloor === floorNum;
        const separationOffset = isSelected && floorSeparated ? (floorNum - 1) * 2.2 : 0;
        const yPos = (floorNum - 0.5) * floorHeight + separationOffset;

        const floorRooms = building.rooms.filter((r) => r.floor === floorNum);

        return (
          <group
            key={floorNum}
            position={[0, yPos, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectBuilding(building.id);
              onSelectFloor(floorNum);
            }}
          >
            {/* Floor Shell */}
            <RoundedBox args={[w, floorHeight - 0.25, d]} radius={0.18} castShadow receiveShadow>
              <meshStandardMaterial
                color={isFloorActive ? building.accent : building.color}
                emissive={isFloorActive ? building.accent : isSelected ? building.color : "#000000"}
                emissiveIntensity={isFloorActive ? 0.55 : isSelected ? 0.25 : 0.05}
                transparent={isSelected && (floorSeparated || selectedFloor !== null)}
                opacity={isSelected && selectedFloor !== null && !isFloorActive ? 0.25 : 0.92}
                roughness={0.3}
                metalness={0.4}
              />
            </RoundedBox>

            {/* Glass Window Band */}
            <mesh>
              <boxGeometry args={[w + 0.12, floorHeight * 0.42, d + 0.12]} />
              <meshStandardMaterial
                color="#38bdf8"
                emissive="#0284c7"
                emissiveIntensity={0.3}
                transparent
                opacity={isSelected && selectedFloor !== null && !isFloorActive ? 0.15 : 0.55}
              />
            </mesh>

            {/* Interior Rooms Visualization when floor is separated or selected */}
            {(isFloorActive || (isSelected && floorSeparated)) &&
              floorRooms.map((room) => (
                <group key={room.id} position={room.offset}>
                  <mesh position={[0, 0, 0]}>
                    <boxGeometry args={[2.6, floorHeight * 0.5, 2.2]} />
                    <meshStandardMaterial
                      color="#22d3ee"
                      emissive="#06b6d4"
                      emissiveIntensity={0.7}
                      transparent
                      opacity={0.85}
                    />
                  </mesh>
                  <Html position={[0, floorHeight * 0.45, 0]} center distanceFactor={28}>
                    <div className="px-2 py-0.5 rounded-md bg-slate-950/90 border border-cyan-400/70 text-[10px] text-cyan-200 font-medium whitespace-nowrap shadow-md">
                      {room.name}
                    </div>
                  </Html>
                </group>
              ))}
          </group>
        );
      })}

      {/* Floating Building Label */}
      {showLabels && (
        <Html position={[0, totalH + (isSelected && floorSeparated ? building.floors * 2.2 : 1.8), 0]} center>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectBuilding(building.id);
            }}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide transition-all whitespace-nowrap backdrop-blur-md border ${
              isSelected
                ? "bg-cyan-500/90 text-slate-950 border-white shadow-[0_0_20px_rgba(34,211,238,0.8)] scale-110"
                : "bg-slate-900/85 text-cyan-300 border-cyan-500/40 hover:border-cyan-300"
            }`}
          >
            {building.shortName}
          </button>
        </Html>
      )}
    </group>
  );
}

function AnimatedRouteAndWalker({
  route,
  alternativeRoute,
  navState,
  progress,
  setProgress,
  onArrive,
  cameraFollow,
  controlsRef
}) {
  const walkerRef = useRef();
  const arrowRefs = useRef([]);
  const { camera } = useThree();

  const curve = useMemo(() => {
    if (!route || route.pathNodes.length < 2) return null;
    const points = route.pathNodes.map((n) => new THREE.Vector3(n.pos[0], n.pos[1] + 0.35, n.pos[2]));
    return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.15);
  }, [route]);

  const altCurvePoints = useMemo(() => {
    if (!alternativeRoute || alternativeRoute.pathNodes.length < 2) return null;
    return alternativeRoute.pathNodes.map((n) => [n.pos[0], n.pos[1] + 0.25, n.pos[2]]);
  }, [alternativeRoute]);

  const routePoints = useMemo(() => {
    if (!curve) return [];
    return curve.getPoints(80);
  }, [curve]);

  useFrame((_, delta) => {
    if (!curve || !walkerRef.current) return;

    // Animate direction arrows along the route continuously
    const tNow = performance.now() * 0.00035;
    arrowRefs.current.forEach((arrowMesh, idx) => {
      if (!arrowMesh) return;
      const offset = (tNow + idx * 0.2) % 1;
      const pt = curve.getPointAt(offset);
      const tangent = curve.getTangentAt(offset);
      arrowMesh.position.copy(pt);
      arrowMesh.position.y += 0.3;
      const target = pt.clone().add(tangent);
      arrowMesh.lookAt(target.x, arrowMesh.position.y, target.z);
    });

    // Advance walking character if playing
    let currentProgress = progress;
    if (navState === "playing") {
      const speed = 0.14; // Normalized route speed
      currentProgress = Math.min(1, progress + delta * speed);
      setProgress(currentProgress);
      if (currentProgress >= 1) {
        onArrive();
      }
    }

    const pos = curve.getPointAt(currentProgress);
    const tangent = curve.getTangentAt(currentProgress);
    walkerRef.current.position.copy(pos);

    // Bobbing walking leg/body animation
    if (navState === "playing") {
      walkerRef.current.position.y += Math.abs(Math.sin(performance.now() * 0.012)) * 0.18;
    }

    const lookTarget = pos.clone().add(tangent);
    walkerRef.current.lookAt(lookTarget.x, walkerRef.current.position.y, lookTarget.z);

    // Camera Follow Mode
    if (cameraFollow && navState === "playing" && controlsRef.current) {
      const desiredCamPos = pos.clone().add(new THREE.Vector3(0, 11, 14));
      camera.position.lerp(desiredCamPos, 0.06);
      controlsRef.current.target.lerp(pos, 0.1);
      controlsRef.current.update();
    }
  });

  if (!route || routePoints.length < 2) return null;

  const startPos = route.pathNodes[0].pos;
  const endPos = route.pathNodes[route.pathNodes.length - 1].pos;

  return (
    <group>
      {/* Primary Neon Blue/Cyan Route Line */}
      <Line
        points={routePoints}
        color="#38bdf8"
        lineWidth={5}
        transparent
        opacity={0.95}
      />

      {/* Alternative Route Dashed Purple Line */}
      {altCurvePoints && (
        <Line
          points={altCurvePoints}
          color="#a855f7"
          lineWidth={3}
          dashed
          dashScale={2}
          dashSize={0.8}
          gapSize={0.5}
        />
      )}

      {/* Moving Direction Arrows */}
      {[0, 1, 2, 3, 4].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => (arrowRefs.current[idx] = el)}
        >
          <coneGeometry args={[0.35, 0.85, 6]} />
          <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.5} />
        </mesh>
      ))}

      {/* Start Marker */}
      <group position={[startPos[0], startPos[1] + 0.5, startPos[2]]}>
        <mesh>
          <cylinderGeometry args={[0.6, 0.6, 0.2, 16]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Destination Beacon */}
      <group position={[endPos[0], endPos[1] + 1.2, endPos[2]]}>
        <mesh>
          <octahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={1.4} />
        </mesh>
      </group>

      {/* 3D Walking Character */}
      <group ref={walkerRef}>
        {/* Torso */}
        <mesh position={[0, 1.0, 0]} castShadow>
          <capsuleGeometry args={[0.32, 0.65, 8, 12]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.75, 0]} castShadow>
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
        {/* Ground Pulse Ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
          <ringGeometry args={[0.5, 0.8, 24]} />
          <meshBasicMaterial color="#22d3ee" side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

function CameraRig({ cameraPreset, focusTarget, controlsRef, zoomTrigger }) {
  const { camera } = useThree();
  const targetPosRef = useRef(null);
  const lookAtRef = useRef(null);

  useEffect(() => {
    if (!cameraPreset) return;
    if (cameraPreset === "top") {
      targetPosRef.current = new THREE.Vector3(0, 68, 2);
      lookAtRef.current = new THREE.Vector3(0, 0, 0);
    } else if (cameraPreset === "front") {
      targetPosRef.current = new THREE.Vector3(0, 18, 56);
      lookAtRef.current = new THREE.Vector3(0, 4, 0);
    } else if (cameraPreset === "side") {
      targetPosRef.current = new THREE.Vector3(58, 20, 0);
      lookAtRef.current = new THREE.Vector3(0, 4, 0);
    } else if (cameraPreset === "reset") {
      targetPosRef.current = new THREE.Vector3(0, 36, 48);
      lookAtRef.current = new THREE.Vector3(0, 2, 0);
    }
  }, [cameraPreset]);

  useEffect(() => {
    if (!focusTarget) return;
    targetPosRef.current = new THREE.Vector3(
      focusTarget[0] + 14,
      focusTarget[1] + 16,
      focusTarget[2] + 18
    );
    lookAtRef.current = new THREE.Vector3(focusTarget[0], focusTarget[1] + 2, focusTarget[2]);
  }, [focusTarget]);

  useEffect(() => {
    if (!zoomTrigger || !controlsRef.current) return;
    const dir = camera.position.clone().sub(controlsRef.current.target);
    const factor = zoomTrigger.type === "in" ? 0.8 : 1.25;
    dir.multiplyScalar(factor);
    dir.clampLength(10, 95);
    targetPosRef.current = controlsRef.current.target.clone().add(dir);
  }, [zoomTrigger, camera, controlsRef]);

  useFrame(() => {
    if (targetPosRef.current && controlsRef.current) {
      camera.position.lerp(targetPosRef.current, 0.08);
      if (lookAtRef.current) {
        controlsRef.current.target.lerp(lookAtRef.current, 0.08);
      }
      controlsRef.current.update();
      if (camera.position.distanceTo(targetPosRef.current) < 0.25) {
        targetPosRef.current = null;
        lookAtRef.current = null;
      }
    }
  });

  return null;
}

// ============================================================================
// SECTION 4: MAIN NEXT.JS PAGE COMPONENT (SINGLE FILE APPLICATION)
// ============================================================================

export default function CampusIQView() {
  // Core Campus Data State (Editable via Admin Panel)
  const [buildings, setBuildings] = useState(INITIAL_BUILDINGS);
  const [landmarks] = useState(INITIAL_LANDMARKS);
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [edges, setEdges] = useState(INITIAL_EDGES);

  // UI & Theme State
  const [isNight, setIsNight] = useState(true);
  const [activeTab, setActiveTab] = useState("navigate"); // navigate | buildings | search | admin | settings
  const [showLabels, setShowLabels] = useState(true);
  const [showUndergroundMosque, setShowUndergroundMosque] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Building & Floor Selection State
  const [selectedBuildingId, setSelectedBuildingId] = useState("b1");
  const [selectedFloor, setSelectedFloor] = useState(null);
  const [floorSeparated, setFloorSeparated] = useState(false);

  // Navigation & Pathfinding State
  const [startNodeId, setStartNodeId] = useState("n_gate");
  const [endNodeId, setEndNodeId] = useState("n_b1_front");
  const [algorithm, setAlgorithm] = useState("dijkstra"); // dijkstra | astar
  const [showAlternative, setShowAlternative] = useState(true);
  const [navState, setNavState] = useState("idle"); // idle | playing | paused | arrived
  const [walkProgress, setWalkProgress] = useState(0);
  const [cameraFollow, setCameraFollow] = useState(false);

  // Camera Control State
  const controlsRef = useRef();
  const [cameraPreset, setCameraPreset] = useState(null);
  const [focusTarget, setFocusTarget] = useState(null);
  const [zoomTrigger, setZoomTrigger] = useState(null);

  // Search & Facility Finder State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Admin Panel Form State
  const [adminSubTab, setAdminSubTab] = useState("buildings");
  const [newBuildingName, setNewBuildingName] = useState("");
  const [newBuildingShort, setNewBuildingShort] = useState("");
  const [newRoomName, setNewRoomName] = useState("");
  const [newRoomFloor, setNewRoomFloor] = useState(1);
  const [newRoomType, setNewRoomType] = useState("Classroom");
  const [newNodeLabel, setNewNodeLabel] = useState("");
  const [newNodeCategory, setNewNodeCategory] = useState("Facility");
  const [adminToast, setAdminToast] = useState(null);

  // Computed Shortest Path & Alternative Path
  const activeRoute = useMemo(
    () => runShortestPath(nodes, edges, startNodeId, endNodeId, algorithm),
    [nodes, edges, startNodeId, endNodeId, algorithm]
  );

  const alternativeRoute = useMemo(() => {
    if (!showAlternative || !activeRoute) return null;
    return findAlternativeRoute(nodes, edges, startNodeId, endNodeId, activeRoute, algorithm);
  }, [showAlternative, activeRoute, nodes, edges, startNodeId, endNodeId, algorithm]);

  const selectedBuilding = useMemo(
    () => buildings.find((b) => b.id === selectedBuildingId) || buildings[0],
    [buildings, selectedBuildingId]
  );

  // Unified Searchable Directory
  const searchableDirectory = useMemo(() => {
    const items = [];
    buildings.forEach((b) => {
      items.push({
        id: b.id,
        title: b.name,
        subtitle: `${b.floors} Floors • ${b.category}`,
        category: "Buildings",
        position: b.position,
        buildingId: b.id,
        floor: null,
        nodeId: nodes.find((n) => n.buildingId === b.id)?.id || "n_center"
      });
      b.rooms.forEach((r) => {
        items.push({
          id: r.id,
          title: r.name,
          subtitle: `${b.shortName} • Floor ${r.floor}`,
          category: r.type,
          position: [b.position[0] + r.offset[0], (r.floor - 1) * 4, b.position[2] + r.offset[2]],
          buildingId: b.id,
          floor: r.floor,
          nodeId: nodes.find((n) => n.buildingId === b.id && n.floor === r.floor)?.id ||
                  nodes.find((n) => n.buildingId === b.id)?.id ||
                  "n_center"
        });
      });
    });

    landmarks.forEach((lm) => {
      items.push({
        id: lm.id,
        title: lm.name,
        subtitle: lm.description,
        category: lm.category,
        position: lm.position,
        buildingId: null,
        floor: null,
        nodeId:
          lm.id === "gate"
            ? "n_gate"
            : lm.id === "mosque"
            ? "n_mosque"
            : lm.id === "parking"
            ? "n_parking"
            : lm.id === "washroom_ext"
            ? "n_washroom"
            : "n_center"
      });
    });

    return items;
  }, [buildings, landmarks, nodes]);

  const filteredSearchResults = useMemo(() => {
    return searchableDirectory.filter((item) => {
      const matchesQuery =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat =
        selectedCategory === "All" ||
        item.category.toLowerCase().includes(selectedCategory.toLowerCase());
      return matchesQuery && matchesCat;
    });
  }, [searchableDirectory, searchQuery, selectedCategory]);

  // Handlers
  const triggerToast = useCallback((msg) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(null), 3200);
  }, []);

  const handleSelectBuilding = useCallback(
    (bId) => {
      setSelectedBuildingId(bId);
      setSelectedFloor(null);
      const b = buildings.find((item) => item.id === bId);
      if (b) {
        setFocusTarget([...b.position]);
      }
      setActiveTab("buildings");
    },
    [buildings]
  );

  const handleSelectLandmark = useCallback(
    (lmId) => {
      const lm = landmarks.find((item) => item.id === lmId);
      if (lm) {
        setFocusTarget([...lm.position]);
        if (lmId === "mosque") setShowUndergroundMosque(true);
      }
    },
    [landmarks]
  );

  const handleStartNavigation = () => {
    if (!activeRoute) return;
    if (navState === "arrived" || walkProgress >= 1) {
      setWalkProgress(0);
    }
    setNavState("playing");
  };

  const handlePauseNavigation = () => setNavState("paused");

  const handleStopNavigation = () => {
    setNavState("idle");
    setWalkProgress(0);
    setCameraFollow(false);
  };

  const handleRestartNavigation = () => {
    setWalkProgress(0);
    setNavState("playing");
  };

  const handleDirectoryAction = (item, actionType) => {
    if (item.buildingId) {
      setSelectedBuildingId(item.buildingId);
      if (item.floor) {
        setSelectedFloor(item.floor);
        setFloorSeparated(true);
      }
    }
    setFocusTarget([...item.position]);

    if (actionType === "navigate") {
      setEndNodeId(item.nodeId);
      setActiveTab("navigate");
      setWalkProgress(0);
      setNavState("playing");
    }
  };

  // Admin Handlers
  const handleAddBuilding = (e) => {
    e.preventDefault();
    if (!newBuildingName.trim()) return;
    const newId = `b_${Date.now()}`;
    const newB = {
      id: newId,
      code: `BLD-${buildings.length + 1}`,
      name: newBuildingName.trim(),
      shortName: newBuildingShort.trim() || `Building ${buildings.length + 1}`,
      category: "Academic",
      position: [0, 0, 20],
      size: [10, 12, 8],
      color: "#0369a1",
      accent: "#38bdf8",
      floors: 3,
      description: "Newly added academic block via Admin Panel.",
      facilities: ["Smart Classrooms", "Washrooms"],
      rooms: []
    };
    setBuildings((prev) => [...prev, newB]);
    setNewBuildingName("");
    setNewBuildingShort("");
    triggerToast(`Added ${newB.name} to 3D Campus`);
  };

  const handleAddRoom = (e) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    setBuildings((prev) =>
      prev.map((b) => {
        if (b.id !== selectedBuildingId) return b;
        return {
          ...b,
          rooms: [
            ...b.rooms,
            {
              id: `rm_${Date.now()}`,
              floor: Number(newRoomFloor),
              name: newRoomName.trim(),
              type: newRoomType,
              offset: [(Math.random() - 0.5) * 5, 0, (Math.random() - 0.5) * 4]
            }
          ]
        };
      })
    );
    setNewRoomName("");
    triggerToast(`Added room "${newRoomName}" to ${selectedBuilding.shortName}`);
  };

  const handleAddNode = (e) => {
    e.preventDefault();
    if (!newNodeLabel.trim()) return;
    const id = `n_${Date.now()}`;
    const newNode = {
      id,
      label: newNodeLabel.trim(),
      category: newNodeCategory,
      pos: [4, 0.2, 16],
      buildingId: null,
      floor: 0
    };
    setNodes((prev) => [...prev, newNode]);
    setEdges((prev) => [...prev, ["n_center", id], ["n_south_plaza", id]]);
    setNewNodeLabel("");
    triggerToast(`Added navigation waypoint: ${newNode.label}`);
  };

  const formatTime = (secs) => {
    if (secs < 60) return `${secs} sec`;
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins} min ${rem}s`;
  };

  return (
    <div
      className={`min-h-screen w-full flex flex-col overflow-hidden select-none transition-colors duration-500 ${
        isNight
          ? "bg-[#050816] text-slate-100"
          : "bg-slate-900 text-slate-100"
      }`}
    >
      <style jsx global>{`
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.6);
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(56, 189, 248, 0.4);
          border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(56, 189, 248, 0.75);
        }
      `}</style>

      {/* ====================================================================
          TOP NAVBAR
      ==================================================================== */}
      <header className="h-16 px-4 lg:px-6 border-b border-cyan-500/20 bg-[#070d24]/90 backdrop-blur-xl flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-600 to-purple-600 p-[1px] shadow-[0_0_20px_rgba(56,189,248,0.45)]">
            <div className="w-full h-full rounded-xl bg-[#070d24] flex items-center justify-center">
              <Compass className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold tracking-wider bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                BUBT 3D SMART CAMPUS NAVIGATOR
              </h1>
              <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                <Sparkles className="w-3 h-3" /> RUPNAGAR CAMPUS
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Interactive 3D Digital Twin • Dijkstra & A* Pathfinding • Indoor Floor Explorer
            </p>
          </div>
        </div>

        {/* Quick Search Bar in Navbar */}
        <div className="hidden md:flex items-center w-80 lg:w-96 relative">
          <Search className="w-4 h-4 text-cyan-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setActiveTab("search")}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeTab !== "search") setActiveTab("search");
            }}
            placeholder="Search buildings, rooms, mosque, library, washrooms..."
            className="w-full pl-9 pr-8 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(34,211,238,0.25)]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsNight(!isNight)}
            title="Toggle Day/Night Mode"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 hover:border-cyan-400 text-xs font-medium text-cyan-300 transition"
          >
            {isNight ? <Moon className="w-3.5 h-3.5 text-purple-400" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
            <span className="hidden sm:inline">{isNight ? "Night Neon" : "Daylight"}</span>
          </button>

          <button
            onClick={() => setActiveTab("admin")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition ${
              activeTab === "admin"
                ? "bg-purple-600/30 border-purple-400 text-purple-200"
                : "bg-slate-900/90 border-slate-700 hover:border-purple-400 text-slate-300"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden sm:inline">Admin</span>
          </button>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-cyan-400 text-slate-300 lg:hidden"
          >
            <Sliders className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Admin Notification Toast */}
      <AnimatePresence>
        {adminToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/95 border border-emerald-400 text-emerald-200 text-xs font-medium shadow-2xl"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {adminToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          MAIN WORKSPACE: SIDEBAR + 3D CANVAS + HUD OVERLAYS
      ==================================================================== */}
      <div className="flex-1 flex relative overflow-hidden">
        {/* LEFT NAVIGATION RAIL */}
        <nav className="w-14 sm:w-16 bg-[#060b1e] border-r border-cyan-500/20 flex flex-col items-center py-4 gap-3 z-20 shrink-0">
          {[
            { id: "navigate", icon: Navigation, label: "Navigate" },
            { id: "buildings", icon: Building2, label: "Buildings" },
            { id: "search", icon: Search, label: "Finder" },
            { id: "admin", icon: ShieldAlert, label: "Admin" },
            { id: "settings", icon: Settings, label: "Settings" }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(true);
                }}
                className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all ${
                  active
                    ? "bg-gradient-to-br from-cyan-500/25 to-purple-600/25 border border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                    : "text-slate-400 hover:text-cyan-300 hover:bg-slate-900/80"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[9px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* EXPANDABLE FEATURE SIDEBAR */}
        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 370, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="bg-[#081029]/95 backdrop-blur-xl border-r border-cyan-500/20 flex flex-col z-20 overflow-hidden shrink-0 max-w-[85vw]"
            >
              <div className="p-4 flex-1 overflow-y-auto space-y-4">
                {/* ------------------------------------------------------------
                    TAB 1: SMART PATHFINDING & WALKING NAVIGATION
                ------------------------------------------------------------ */}
                {activeTab === "navigate" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                        <Route className="w-4 h-4" /> Campus Route Planner
                      </h2>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-400/30">
                        {algorithm === "dijkstra" ? "Dijkstra Shortest Path" : "A* Heuristic Search"}
                      </span>
                    </div>

                    {/* Start & Destination Selectors */}
                    <div className="space-y-3 p-3.5 rounded-2xl bg-slate-900/80 border border-cyan-500/20">
                      <div>
                        <label className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1.5 mb-1">
                          <MapPin className="w-3.5 h-3.5" /> Start Location
                        </label>
                        <select
                          value={startNodeId}
                          onChange={(e) => {
                            setStartNodeId(e.target.value);
                            handleStopNavigation();
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#050816] border border-slate-700 text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
                        >
                          {nodes.map((n) => (
                            <option key={n.id} value={n.id}>
                              {n.label} ({n.category})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[11px] text-rose-400 font-semibold flex items-center gap-1.5 mb-1">
                          <LocateFixed className="w-3.5 h-3.5" /> Destination
                        </label>
                        <select
                          value={endNodeId}
                          onChange={(e) => {
                            setEndNodeId(e.target.value);
                            handleStopNavigation();
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#050816] border border-slate-700 text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
                        >
                          {nodes.map((n) => (
                            <option key={n.id} value={n.id}>
                              {n.label} ({n.category})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Algorithm & Alternative Route Options */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          onClick={() => setAlgorithm("dijkstra")}
                          className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition ${
                            algorithm === "dijkstra"
                              ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                              : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          Dijkstra Algorithm
                        </button>
                        <button
                          onClick={() => setAlgorithm("astar")}
                          className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition ${
                            algorithm === "astar"
                              ? "bg-purple-500/20 border-purple-400 text-purple-200"
                              : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          A* Pathfinding
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={showAlternative}
                            onChange={(e) => setShowAlternative(e.target.checked)}
                            className="accent-purple-500 rounded"
                          />
                          Show Alternative Route
                        </label>
                        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={cameraFollow}
                            onChange={(e) => setCameraFollow(e.target.checked)}
                            className="accent-cyan-400 rounded"
                          />
                          Camera Follow
                        </label>
                      </div>
                    </div>

                    {/* Route Telemetry Card */}
                    {activeRoute ? (
                      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-blue-950/70 to-purple-950/50 border border-cyan-400/30 space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
                            <div className="text-[10px] text-slate-400 flex items-center gap-1">
                              <Footprints className="w-3 h-3 text-cyan-400" /> Walking Distance
                            </div>
                            <div className="text-base font-bold text-cyan-300 mt-0.5">
                              {activeRoute.totalMeters} m
                            </div>
                          </div>
                          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
                            <div className="text-[10px] text-slate-400 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-purple-400" /> Est. Walk Time
                            </div>
                            <div className="text-base font-bold text-purple-300 mt-0.5">
                              {formatTime(activeRoute.estimatedSeconds)}
                            </div>
                          </div>
                        </div>

                        {alternativeRoute && (
                          <div className="px-2.5 py-1.5 rounded-lg bg-purple-950/60 border border-purple-500/30 text-[11px] text-purple-200 flex items-center justify-between">
                            <span>Alternative Route (Purple):</span>
                            <span className="font-semibold">
                              {alternativeRoute.totalMeters}m ({formatTime(alternativeRoute.estimatedSeconds)})
                            </span>
                          </div>
                        )}

                        {/* Playback Controls: Start, Pause, Resume, Stop, Restart */}
                        <div className="space-y-2">
                          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-150"
                              style={{ width: `${Math.round(walkProgress * 100)}%` }}
                            />
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {navState !== "playing" ? (
                              <button
                                onClick={handleStartNavigation}
                                className="flex-1 py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                              >
                                <Play className="w-3.5 h-3.5 fill-current" />
                                {navState === "paused" ? "Resume" : "Start Walk"}
                              </button>
                            ) : (
                              <button
                                onClick={handlePauseNavigation}
                                className="flex-1 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                              >
                                <Pause className="w-3.5 h-3.5 fill-current" /> Pause
                              </button>
                            )}

                            <button
                              onClick={handleStopNavigation}
                              title="Stop Navigation"
                              className="p-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30"
                            >
                              <Square className="w-3.5 h-3.5 fill-current" />
                            </button>

                            <button
                              onClick={handleRestartNavigation}
                              title="Restart Navigation"
                              className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-cyan-300 hover:border-cyan-400"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200">
                        Select two different campus locations to calculate the shortest path.
                      </div>
                    )}

                    {/* Step-by-Step Navigation Instructions */}
                    {activeRoute && (
                      <div className="space-y-2">
                        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                          Turn-by-Turn Directions
                        </h3>
                        <div className="space-y-1.5">
                          {activeRoute.instructions.map((inst, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-2.5"
                            >
                              <span className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {inst.step}
                              </span>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs text-slate-100 font-medium">{inst.text}</p>
                                <p className="text-[10px] text-slate-400">{inst.detail}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ------------------------------------------------------------
                    TAB 2: BUILDING & FLOOR CUTAWAY SYSTEM
                ------------------------------------------------------------ */}
                {activeTab === "buildings" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                        <Building2 className="w-4 h-4" /> Campus Buildings & Floors
                      </h2>
                      <button
                        onClick={() => {
                          setSelectedFloor(null);
                          setFloorSeparated(false);
                          setCameraPreset("reset");
                        }}
                        className="text-[11px] text-cyan-400 hover:underline"
                      >
                        Reset View
                      </button>
                    </div>

                    {/* Five Building Selector Pills */}
                    <div className="grid grid-cols-1 gap-1.5">
                      {buildings.map((b) => (
                        <button
                          key={b.id}
                          onClick={() => handleSelectBuilding(b.id)}
                          className={`p-2.5 rounded-xl border text-left transition flex items-center justify-between ${
                            selectedBuildingId === b.id
                              ? "bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                              : "bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600"
                          }`}
                        >
                          <div>
                            <div className="text-xs font-bold">{b.name}</div>
                            <div className="text-[10px] text-slate-400">
                              {b.floors} Floors • {b.category}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0" />
                        </button>
                      ))}
                    </div>

                    {/* Selected Building Details & Floor Cutaway Controls */}
                    {selectedBuilding && (
                      <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-cyan-500/30 space-y-3">
                        <div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                            {selectedBuilding.code}
                          </span>
                          <h3 className="text-sm font-bold text-white mt-1">
                            {selectedBuilding.name}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                            {selectedBuilding.description}
                          </p>
                        </div>

                        {/* Vertical Floor Separation Toggle */}
                        <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                          <span className="text-xs font-medium text-cyan-200 flex items-center gap-1.5">
                            <Layers className="w-4 h-4 text-cyan-400" /> Floor Separation Animation
                          </span>
                          <button
                            onClick={() => setFloorSeparated(!floorSeparated)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                              floorSeparated
                                ? "bg-cyan-400 text-slate-950"
                                : "bg-slate-800 text-slate-300"
                            }`}
                          >
                            {floorSeparated ? "Expanded" : "Expand Floors"}
                          </button>
                        </div>

                        {/* Individual Floor Selector */}
                        <div>
                          <div className="text-[11px] font-semibold text-slate-300 mb-1.5">
                            Select Floor for Interior View:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              onClick={() => setSelectedFloor(null)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                selectedFloor === null
                                  ? "bg-cyan-500 text-slate-950 border-cyan-300"
                                  : "bg-slate-950 text-slate-400 border-slate-800"
                              }`}
                            >
                              All Floors
                            </button>
                            {Array.from({ length: selectedBuilding.floors }, (_, i) => i + 1).map(
                              (fl) => (
                                <button
                                  key={fl}
                                  onClick={() => {
                                    setSelectedFloor(fl);
                                    setFloorSeparated(true);
                                  }}
                                  className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                                    selectedFloor === fl
                                      ? "bg-cyan-500 text-slate-950 border-cyan-300"
                                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-500/50"
                                  }`}
                                >
                                  Floor {fl}
                                </button>
                              )
                            )}
                          </div>
                        </div>

                        {/* Rooms on Selected Building/Floor */}
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-semibold text-slate-300">
                            Rooms & Facilities Inside:
                          </div>
                          {selectedBuilding.rooms
                            .filter((r) => selectedFloor === null || r.floor === selectedFloor)
                            .map((rm) => (
                              <div
                                key={rm.id}
                                className="p-2 rounded-lg bg-slate-950/90 border border-slate-800 flex items-center justify-between text-xs"
                              >
                                <div>
                                  <div className="font-medium text-slate-200">{rm.name}</div>
                                  <div className="text-[10px] text-cyan-400">
                                    Floor {rm.floor} • {rm.type}
                                  </div>
                                </div>
                                <button
                                  onClick={() => {
                                    const targetNode =
                                      nodes.find(
                                        (n) =>
                                          n.buildingId === selectedBuilding.id &&
                                          n.floor === rm.floor
                                      ) ||
                                      nodes.find((n) => n.buildingId === selectedBuilding.id);
                                    if (targetNode) {
                                      setEndNodeId(targetNode.id);
                                      setActiveTab("navigate");
                                      handleStartNavigation();
                                    }
                                  }}
                                  className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 text-[10px] font-semibold"
                                >
                                  Go Here
                                </button>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ------------------------------------------------------------
                    TAB 3: SEARCH & FACILITY FINDER
                ------------------------------------------------------------ */}
                {activeTab === "search" && (
                  <div className="space-y-3">
                    <h2 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                      <Search className="w-4 h-4" /> Campus Facility Finder
                    </h2>

                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Type room, department, washroom, mosque..."
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-cyan-500/40 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />

                    {/* Category Filter Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "All",
                        "Buildings",
                        "Classroom",
                        "Department",
                        "Office",
                        "Library",
                        "Cafeteria",
                        "Mosque",
                        "Washroom",
                        "Parking"
                      ].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border transition ${
                            selectedCategory === cat
                              ? "bg-cyan-500 text-slate-950 border-cyan-300"
                              : "bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-400"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Search Results */}
                    <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
                      {filteredSearchResults.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-xs font-bold text-white">{item.title}</div>
                              <div className="text-[11px] text-slate-400">{item.subtitle}</div>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] shrink-0">
                              {item.category}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleDirectoryAction(item, "focus")}
                              className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-semibold flex items-center justify-center gap-1"
                            >
                              <Eye className="w-3 h-3" /> Locate in 3D
                            </button>
                            <button
                              onClick={() => handleDirectoryAction(item, "navigate")}
                              className="flex-1 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/50 hover:bg-cyan-500/30 text-cyan-200 text-[11px] font-semibold flex items-center justify-center gap-1"
                            >
                              <Navigation className="w-3 h-3" /> Navigate
                            </button>
                          </div>
                        </div>
                      ))}
                      {filteredSearchResults.length === 0 && (
                        <div className="text-center py-8 text-xs text-slate-400">
                          No matching campus facilities found.
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* ------------------------------------------------------------
                    TAB 4: ADMIN MANAGEMENT PANEL
                ------------------------------------------------------------ */}
                {activeTab === "admin" && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-sm font-bold text-purple-300 flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4" /> Campus Admin Control Panel
                      </h2>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Manage 3D buildings, rooms, and navigation graph nodes live in session state.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: "buildings", label: "Buildings" },
                        { id: "rooms", label: "Floors/Rooms" },
                        { id: "paths", label: "Nav Nodes" }
                      ].map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => setAdminSubTab(sub.id)}
                          className={`py-1.5 rounded-lg text-xs font-semibold border ${
                            adminSubTab === sub.id
                              ? "bg-purple-500/25 border-purple-400 text-purple-200"
                              : "bg-slate-900 border-slate-800 text-slate-400"
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>

                    {/* Building Management */}
                    {adminSubTab === "buildings" && (
                      <div className="space-y-3">
                        <form
                          onSubmit={handleAddBuilding}
                          className="p-3 rounded-xl bg-slate-900/80 border border-purple-500/30 space-y-2.5"
                        >
                          <div className="text-xs font-bold text-purple-200">
                            + Add New 3D Campus Building
                          </div>
                          <input
                            type="text"
                            value={newBuildingName}
                            onChange={(e) => setNewBuildingName(e.target.value)}
                            placeholder="Full Building Name (e.g., Innovation Tower)"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                          />
                          <input
                            type="text"
                            value={newBuildingShort}
                            onChange={(e) => setNewBuildingShort(e.target.value)}
                            placeholder="3D Label (e.g., Building 6)"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                          />
                          <button
                            type="submit"
                            className="w-full py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center justify-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Building to Scene
                          </button>
                        </form>

                        <div className="space-y-1.5">
                          {buildings.map((b) => (
                            <div
                              key={b.id}
                              className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between text-xs"
                            >
                              <span className="font-medium text-slate-200 truncate pr-2">
                                {b.name}
                              </span>
                              {buildings.length > 1 && (
                                <button
                                  onClick={() => {
                                    setBuildings((prev) => prev.filter((item) => item.id !== b.id));
                                    triggerToast(`Removed ${b.shortName}`);
                                  }}
                                  className="text-rose-400 hover:text-rose-300 p-1"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Room & Facility Management */}
                    {adminSubTab === "rooms" && (
                      <form
                        onSubmit={handleAddRoom}
                        className="p-3 rounded-xl bg-slate-900/80 border border-purple-500/30 space-y-2.5"
                      >
                        <div className="text-xs font-bold text-purple-200">
                          + Add Room / Facility to {selectedBuilding?.shortName}
                        </div>
                        <select
                          value={selectedBuildingId}
                          onChange={(e) => setSelectedBuildingId(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                        >
                          {buildings.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.name}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={newRoomName}
                          onChange={(e) => setNewRoomName(e.target.value)}
                          placeholder="Room / Lab Name (e.g., IoT Lab 304)"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            min={1}
                            max={selectedBuilding?.floors || 4}
                            value={newRoomFloor}
                            onChange={(e) => setNewRoomFloor(e.target.value)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                          />
                          <select
                            value={newRoomType}
                            onChange={(e) => setNewRoomType(e.target.value)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                          >
                            <option value="Classroom">Classroom</option>
                            <option value="Lab">Lab</option>
                            <option value="Office">Faculty Office</option>
                            <option value="Washroom">Washroom</option>
                          </select>
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
                        >
                          Save Room & Highlight
                        </button>
                      </form>
                    )}

                    {/* Navigation Path Waypoint Management */}
                    {adminSubTab === "paths" && (
                      <form
                        onSubmit={handleAddNode}
                        className="p-3 rounded-xl bg-slate-900/80 border border-purple-500/30 space-y-2.5"
                      >
                        <div className="text-xs font-bold text-purple-200">
                          + Add Graph Waypoint Node
                        </div>
                        <input
                          type="text"
                          value={newNodeLabel}
                          onChange={(e) => setNewNodeLabel(e.target.value)}
                          placeholder="Waypoint Name (e.g., Student Help Desk)"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                        />
                        <select
                          value={newNodeCategory}
                          onChange={(e) => setNewNodeCategory(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                        >
                          <option value="Facility">Facility</option>
                          <option value="Entrance">Entrance</option>
                          <option value="Washroom">Washroom</option>
                        </select>
                        <button
                          type="submit"
                          className="w-full py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
                        >
                          Connect Waypoint to Graph
                        </button>
                      </form>
                    )}

                    {/* Storage Limitation Disclosure */}
                    <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-[11px] text-amber-200/90 leading-relaxed">
                      <strong>Persistence Note:</strong> Changes made in this single-file frontend are stored in active React memory state and reset on full browser reload unless connected to an external database API (such as Firebase Firestore or PostgreSQL).
                    </div>
                  </div>
                )}

                {/* ------------------------------------------------------------
                    TAB 5: SETTINGS & VISUAL LAYERS
                ------------------------------------------------------------ */}
                {activeTab === "settings" && (
                  <div className="space-y-4">
                    <h2 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                      <Settings className="w-4 h-4" /> 3D Environment Settings
                    </h2>

                    <div className="space-y-2.5 p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-200">Night Neon Lighting Mode</span>
                        <input
                          type="checkbox"
                          checked={isNight}
                          onChange={(e) => setIsNight(e.target.checked)}
                          className="accent-cyan-400 w-4 h-4"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-200">3D Floating Building Labels</span>
                        <input
                          type="checkbox"
                          checked={showLabels}
                          onChange={(e) => setShowLabels(e.target.checked)}
                          className="accent-cyan-400 w-4 h-4"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-200">Mosque Underground Cutaway</span>
                        <input
                          type="checkbox"
                          checked={showUndergroundMosque}
                          onChange={(e) => setShowUndergroundMosque(e.target.checked)}
                          className="accent-cyan-400 w-4 h-4"
                        />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs text-slate-300">
                      <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                        <Info className="w-4 h-4" /> Mouse & Touch Controls
                      </div>
                      <ul className="space-y-1 text-[11px] text-slate-400 list-disc pl-4">
                        <li>Left-Click + Drag: Orbit & Rotate 360°</li>
                        <li>Right-Click + Drag: Pan across campus</li>
                        <li>Scroll Wheel: Smooth Zoom In / Out</li>
                        <li>Click any 3D Building or Floor: Inspect interior</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* ====================================================================
            3D INTERACTIVE CANVAS VIEWPORT
        ==================================================================== */}
        <main className="flex-1 relative bg-[#030712]">
          <Canvas shadows camera={{ position: [0, 36, 48], fov: 45 }}>
            <color attach="background" args={[isNight ? "#040817" : "#0f172a"]} />
            <fog attach="fog" args={[isNight ? "#040817" : "#0f172a", 65, 145]} />

            <ambientLight intensity={isNight ? 0.45 : 0.85} />
            <directionalLight
              position={[35, 55, 30]}
              intensity={isNight ? 1.1 : 1.8}
              castShadow
              shadow-mapSize={[2048, 2048]}
            />
            {isNight && <pointLight position={[0, 22, 0]} intensity={25} color="#38bdf8" distance={75} />}

            <OrbitControls
              ref={controlsRef}
              enableDamping
              dampingFactor={0.07}
              maxPolarAngle={Math.PI / 2 - 0.04}
              minDistance={8}
              maxDistance={95}
            />

            <CameraRig
              cameraPreset={cameraPreset}
              focusTarget={focusTarget}
              controlsRef={controlsRef}
              zoomTrigger={zoomTrigger}
            />

            {/* Campus Terrain, Roads, Gate, Trees, Parking, Washrooms */}
            <CampusGroundAndRoads isNight={isNight} />

            {/* Central Mosque with Underground Prayer Hall */}
            <MosqueWithUnderground
              isSelected={false}
              onSelect={handleSelectLandmark}
              showUnderground={showUndergroundMosque}
              isNight={isNight}
            />

            {/* Five Interactive 3D Campus Buildings */}
            {buildings.map((building) => (
              <InteractiveBuilding
                key={building.id}
                building={building}
                isSelected={selectedBuildingId === building.id}
                selectedFloor={selectedBuildingId === building.id ? selectedFloor : null}
                floorSeparated={selectedBuildingId === building.id && floorSeparated}
                onSelectBuilding={handleSelectBuilding}
                onSelectFloor={setSelectedFloor}
                showLabels={showLabels}
              />
            ))}

            {/* Dijkstra / A* Animated Route & 3D Walking Character */}
            <AnimatedRouteAndWalker
              route={activeRoute}
              alternativeRoute={alternativeRoute}
              navState={navState}
              progress={walkProgress}
              setProgress={setWalkProgress}
              onArrive={() => setNavState("arrived")}
              cameraFollow={cameraFollow}
              controlsRef={controlsRef}
            />
          </Canvas>

          {/* ==================================================================
              FLOATING CAMERA CONTROLS HUD (TOP-RIGHT OF 3D VIEWPORT)
          ================================================================== */}
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
            <div className="p-1.5 rounded-2xl bg-[#070d24]/85 backdrop-blur-xl border border-cyan-500/30 flex flex-col gap-1 shadow-xl">
              <button
                onClick={() => setZoomTrigger({ type: "in", ts: Date.now() })}
                title="Zoom In"
                className="p-2 rounded-xl hover:bg-cyan-500/20 text-cyan-300 transition"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomTrigger({ type: "out", ts: Date.now() })}
                title="Zoom Out"
                className="p-2 rounded-xl hover:bg-cyan-500/20 text-cyan-300 transition"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <div className="h-[1px] bg-slate-800 my-0.5" />
              <button
                onClick={() => setCameraPreset(`top_${Date.now()}`)}
                onMouseDown={() => setCameraPreset("top")}
                title="Top View"
                className="px-2 py-1.5 rounded-xl hover:bg-cyan-500/20 text-[10px] font-bold text-slate-200"
              >
                TOP
              </button>
              <button
                onMouseDown={() => setCameraPreset("front")}
                title="Front View"
                className="px-2 py-1.5 rounded-xl hover:bg-cyan-500/20 text-[10px] font-bold text-slate-200"
              >
                FRONT
              </button>
              <button
                onMouseDown={() => setCameraPreset("side")}
                title="Side View"
                className="px-2 py-1.5 rounded-xl hover:bg-cyan-500/20 text-[10px] font-bold text-slate-200"
              >
                SIDE
              </button>
              <button
                onMouseDown={() => setCameraPreset("reset")}
                title="Reset Camera"
                className="p-2 rounded-xl hover:bg-purple-500/20 text-purple-300 transition"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ==================================================================
              BOTTOM QUICK-ACCESS CAMPUS LANDMARK DOCK
          ================================================================== */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 max-w-[92vw]">
            <div className="px-3 py-2 rounded-2xl bg-[#070d24]/85 backdrop-blur-xl border border-cyan-500/30 shadow-2xl flex items-center gap-2 overflow-x-auto">
              {[
                { label: "Main Gate", icon: DoorOpen, node: "n_gate", pos: [0, 0, 34] },
                { label: "Building 1 (CSE)", icon: Building2, node: "n_b1_front", pos: [-24, 0, -16] },
                { label: "Building 2 (EEE)", icon: Building2, node: "n_b2_front", pos: [24, 0, -16] },
                { label: "Library", icon: BookOpen, node: "n_lib_front", pos: [-24, 0, 14] },
                { label: "Mosque (Underground)", icon: Sparkles, node: "n_mosque_ug", pos: [-12, 0, 2] },
                { label: "Cafeteria", icon: Coffee, node: "n_cafeteria", pos: [0, 0, -26] },
                { label: "Washrooms", icon: Users, node: "n_washroom", pos: [12, 0, -2] },
                { label: "Parking", icon: Car, node: "n_parking", pos: [15, 0, 28] }
              ].map((quick, idx) => {
                const Icon = quick.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setFocusTarget(quick.pos);
                      setEndNodeId(quick.node);
                      if (quick.node === "n_mosque_ug") setShowUndergroundMosque(true);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-400 text-[11px] font-semibold text-slate-200 whitespace-nowrap transition"
                  >
                    <Icon className="w-3.5 h-3.5 text-cyan-400" />
                    {quick.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ==================================================================
              ARRIVAL CELEBRATION BANNER
          ================================================================== */}
          <AnimatePresence>
            {navState === "arrived" && activeRoute && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute top-4 left-1/2 -translate-x-1/2 z-20 px-5 py-3 rounded-2xl bg-emerald-950/90 backdrop-blur-xl border border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.4)] flex items-center gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">
                    Destination Reached: {activeRoute.pathNodes[activeRoute.pathNodes.length - 1].label}
                  </div>
                  <div className="text-[11px] text-emerald-300">
                    Total Distance: {activeRoute.totalMeters}m • Completed via {algorithm.toUpperCase()}
                  </div>
                </div>
                <button
                  onClick={handleRestartNavigation}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold"
                >
                  Replay
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}