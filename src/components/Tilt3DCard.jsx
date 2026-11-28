"use client";
import React, { useState, useRef } from "react";

const GLOW_BORDERS = {
  cyan: "border-cyan-500/30 hover:border-cyan-400/80 hover:shadow-cyan-500/25",
  amber: "border-amber-500/30 hover:border-amber-400/80 hover:shadow-amber-500/25",
  fuchsia: "border-fuchsia-500/30 hover:border-fuchsia-400/80 hover:shadow-fuchsia-500/25",
  violet: "border-violet-500/30 hover:border-violet-400/80 hover:shadow-violet-500/25",
  emerald: "border-emerald-500/35 hover:border-emerald-400/80 hover:shadow-emerald-500/25",
};

export default function Tilt3DCard({ children, onClick, className = "", glowColor = "cyan" }) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState(
    "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.innerWidth < 768) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTransformStyle(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.02, 1.02, 1.02)`
    );
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.22,
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle("perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transformStyle: "preserve-3d",
        transition:
          "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.3s ease",
      }}
      className={`group cursor-pointer relative rounded-3xl bg-[#101629]/75 backdrop-blur-xl border shadow-2xl overflow-hidden ${
        GLOW_BORDERS[glowColor] || GLOW_BORDERS.cyan
      } ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glarePos.opacity,
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.45), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}