"use client";

import React, { useEffect, useState, useRef } from "react";
import { Users, BookOpen, GraduationCap, Building } from "lucide-react";

interface StatItemProps {
  label: string;
  value: number;
  suffix: string;
  icon: React.ReactNode;
}

const StatCounter: React.FC<StatItemProps> = ({ label, value, suffix, icon }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    
    let start = 0;
    const duration = 1500; // 1.5 seconds
    const increment = Math.ceil(value / (duration / 16)); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [hasStarted, value]);

  const formattedCount = count.toLocaleString("en-US");

  return (
    <div 
      ref={elementRef} 
      className="flex items-center gap-4 p-5 border-b md:border-b-0 md:border-r last:border-0 border-slate-100 last:border-r-0 col-span-1 group hover:bg-slate-50/50 rounded-2xl transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-2xl bg-vels-blue/5 text-vels-blue flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 border border-vels-blue/5 shadow-inner">
        {icon}
      </div>
      <div>
        <p className="text-3xl font-black text-vels-blue leading-none tracking-tight">
          {formattedCount}{suffix}
        </p>
        <p className="text-xs text-vels-slate mt-1.5 font-bold uppercase tracking-wider opacity-75">{label}</p>
      </div>
    </div>
  );
};

export const StatsSection: React.FC = () => {
  const stats = [
    { label: "Students Enrolled", value: 25000, suffix: "+", icon: <Users size={22} /> },
    { label: "Academic Programs", value: 100, suffix: "+", icon: <BookOpen size={22} /> },
    { label: "Faculty Members", value: 500, suffix: "+", icon: <GraduationCap size={22} /> },
    { label: "Recruitment Partners", value: 1000, suffix: "+", icon: <Building size={22} /> }
  ];

  return (
    <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 bg-white/95 p-4 rounded-3xl shadow-xl border-2 border-vels-blue hover:border-vels-gold hover:shadow-[0_0_20px_rgba(245,158,11,0.15)] backdrop-blur-md transition-all duration-300">
        {stats.map((stat, i) => (
          <StatCounter 
            key={i} 
            label={stat.label} 
            value={stat.value} 
            suffix={stat.suffix} 
            icon={stat.icon} 
          />
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
