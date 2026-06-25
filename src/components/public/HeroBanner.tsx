"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { ArrowRight, Compass, Sparkles, AlertCircle, Play } from "lucide-react";

const HeroBanner: React.FC = () => {
  const { t } = useLanguage();
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <>
      <section className="relative bg-vels-blue text-white overflow-hidden py-24 md:py-32">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-tr from-vels-navy via-vels-blue to-vels-crimson/25 opacity-90"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-vels-gold/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-vels-crimson/5 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main content */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-1.5 bg-vels-gold/10 border border-vels-gold/30 text-vels-gold px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
              <Sparkles size={12} />
              {t("admissionOpen")}
            </span>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight font-serif text-white">
              Shaping Global Leaders <br />
              <span className="text-vels-gold">For the Future Tech Era</span>
            </h1>

            <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-xl">
              Vels University combines cutting-edge curriculum, mandatory industry training, and global university partnerships to deliver premium professional outcomes for students worldwide.
            </p>

            <div className="flex flex-wrap gap-3.5 mt-4">
              <Link 
                href="/admissions" 
                className="bg-vels-gold text-vels-blue hover:bg-yellow-500 font-extrabold px-6 py-3.5 rounded-xl text-xs transition-transform active:scale-95 shadow-md flex items-center gap-1.5"
              >
                <span>{t("applyNow")}</span>
                <ArrowRight size={14} />
              </Link>
              
              <Link 
                href="/admissions#program-finder" 
                className="bg-white/10 hover:bg-white/20 border border-white/20 font-bold px-6 py-3.5 rounded-xl text-xs transition-all flex items-center gap-1.5"
              >
                <span>{t("explorePrograms")}</span>
              </Link>

              <button 
                onClick={() => setTourOpen(true)}
                className="bg-vels-crimson hover:bg-red-800 text-white font-bold px-6 py-3.5 rounded-xl text-xs transition-all flex items-center gap-1.5"
              >
                <Compass size={14} />
                <span>{t("virtualTour")}</span>
              </button>
            </div>
          </div>

          {/* Quick Informational Card / Portal Entry */}
          <div className="lg:col-span-5 hidden lg:block bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md shadow-premium">
            <h3 className="text-lg font-bold text-vels-gold flex items-center gap-2 mb-4">
              <AlertCircle size={20} />
              Admission Highlights
            </h3>
            <ul className="space-y-4 text-xs text-white/90">
              <li className="flex gap-3">
                <span className="text-vels-gold font-bold shrink-0">✓</span>
                <p><strong>100% Scholarship:</strong> Available for State and National Sports level players.</p>
              </li>
              <li className="flex gap-3">
                <span className="text-vels-gold font-bold shrink-0">✓</span>
                <p><strong>Entrance Test:</strong> VELS Entrance Examination (VEE) registration is now online.</p>
              </li>
              <li className="flex gap-3">
                <span className="text-vels-gold font-bold shrink-0">✓</span>
                <p><strong>Hostel Bookings:</strong> Room allocations are granted on a first-come, first-served basis during application approval.</p>
              </li>
              <li className="flex gap-3">
                <span className="text-vels-gold font-bold shrink-0">✓</span>
                <p><strong>Multi-language Support:</strong> English & Tamil study materials and bilingual helpdesk active.</p>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Virtual Tour Overlay Dialog */}
      {tourOpen && (
        <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4">
          <div className="bg-white text-vels-blue rounded-3xl max-w-2xl w-full p-6 md:p-8 flex flex-col items-center gap-6 shadow-premium relative">
            <div className="w-16 h-16 rounded-full bg-vels-blue/5 text-vels-blue flex items-center justify-center">
              <Compass size={32} className="animate-spin [animation-duration:8s]" />
            </div>
            
            <div className="text-center">
              <h3 className="text-2xl font-bold font-serif">Vels Virtual Campus Tour</h3>
              <p className="text-vels-slate text-sm mt-2 leading-relaxed">
                Experience our state-of-the-art laboratory infrastructure, digitized classrooms, multi-story library, and premium sports grounds right from your browser.
              </p>
            </div>

            {/* Mock Video Container */}
            <div className="w-full aspect-video bg-vels-blue/95 rounded-2xl flex flex-col items-center justify-center text-white p-4 text-center border border-vels-blue/15 relative overflow-hidden group">
              <Play size={48} className="text-vels-gold group-hover:scale-110 transition-transform cursor-pointer" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/70 mt-3">Watch Campus Life Overview</span>
              <p className="text-[10px] text-white/40 mt-1">Video Stream powered by Vels Media Club</p>
            </div>

            <button 
              onClick={() => setTourOpen(false)}
              className="bg-vels-blue hover:bg-vels-navy text-white font-bold px-6 py-2.5 rounded-lg text-xs transition-colors"
            >
              Close Tour
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default HeroBanner;
