"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Stethoscope, Palette, Activity, Building2, GraduationCap, Sparkle } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
}

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const pathname = usePathname();

  // Determine icon and color based on the current path
  let Icon = GraduationCap;
  let colorClass = "text-vels-gold drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]";
  let rawColor = "#F59E0B";

  if (pathname.includes("/medical-campus")) {
    Icon = Stethoscope;
    colorClass = "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]";
    rawColor = "#10B981";
  } else if (pathname.includes("/dental-campus")) {
    Icon = Activity;
    colorClass = "text-teal-400 drop-shadow-[0_0_8px_rgba(45,212,191,0.5)]";
    rawColor = "#2DD4BF";
  } else if (pathname.includes("/arts-campus")) {
    Icon = Palette;
    colorClass = "text-purple-500 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]";
    rawColor = "#A855F7";
  } else if (pathname.includes("/nandanam-campus")) {
    Icon = Building2;
    colorClass = "text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]";
    rawColor = "#F59E0B";
  }

  useEffect(() => {
    let lastParticleTime = 0;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Add a new sparkle particle every 50ms while moving
      const now = Date.now();
      if (now - lastParticleTime > 50) {
        setParticles(prev => [
          ...prev.slice(-15), // Keep max 15 particles
          {
            id: now,
            x: e.clientX + 15 + (Math.random() * 20 - 10), // Random jitter around cursor
            y: e.clientY + 15 + (Math.random() * 20 - 10),
            color: rawColor
          }
        ]);
        lastParticleTime = now;
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", updateMousePosition);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Cleanup old particles on an interval
    const interval = setInterval(() => {
      setParticles(prev => prev.filter(p => Date.now() - p.id < 800)); // Remove particles older than 800ms
    }, 100);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      clearInterval(interval);
    };
  }, [isVisible, rawColor]);


  if (!isVisible) return null;

  return (
    <>
      {/* Sparkle Particles Trail */}
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, scale: 0.8, x: p.x, y: p.y, rotate: 0 }}
            animate={{ opacity: 0, scale: 0, y: p.y + 30, rotate: 180 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 pointer-events-none z-[9998]"
          >
            <Sparkle size={10} color={p.color} className="opacity-80" />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main Cursor Icon */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x + 15,
          y: mousePosition.y + 15,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 28,
          mass: 0.5
        }}
      >
        <Icon 
          size={24} 
          className={`${colorClass} animate-[bounce_2s_infinite] opacity-90`} 
        />
      </motion.div>
    </>
  );
}
