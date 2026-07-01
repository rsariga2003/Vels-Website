"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";
import { 
  ArrowRight, Compass, Sparkles, Play, Palette, 
  HeartPulse, Building2, Hospital, X 
} from "lucide-react";

const HeroBanner: React.FC = () => {
  const { t } = useLanguage();
  const [tourOpen, setTourOpen] = useState(false);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, rotateX: -90, transformPerspective: 1000 },
    visible: {
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 12
      }
    }
  };

  const campusCards = [
    {
      href: "/arts-campus",
      bgColor: "bg-[#0b1530]",
      iconColor: "bg-purple-600/30 text-purple-300 border-purple-500/20 group-hover/card:bg-purple-950/45 group-hover/card:text-purple-400 group-hover/card:border-purple-500/40",
      btnColor: "bg-gradient-to-r from-vels-gold to-yellow-500 text-vels-blue shadow-[0_4px_0_#b45309] group-hover/card:from-vels-blue group-hover/card:to-vels-navy group-hover/card:text-white group-hover/card:shadow-[0_4px_0_#060c1f]",
      icon: <Palette size={20} className="animate-[spin_6s_linear_infinite]" />,
      title: "Arts & Science Campus",
      subtitle: "Arts, Commerce, Media & Design (Thiruvanmiyur)"
    },
    {
      href: "/dental-campus",
      bgColor: "bg-[#0b1530]",
      iconColor: "bg-teal-600/30 text-teal-300 border-teal-500/20 group-hover/card:bg-teal-950/45 group-hover/card:text-teal-400 group-hover/card:border-teal-500/40",
      btnColor: "bg-gradient-to-r from-vels-gold to-yellow-500 text-vels-blue shadow-[0_4px_0_#b45309] group-hover/card:from-vels-blue group-hover/card:to-vels-navy group-hover/card:text-white group-hover/card:shadow-[0_4px_0_#060c1f]",
      icon: <HeartPulse size={20} className="animate-[spin_6s_linear_infinite]" />,
      title: "Dental & Nursing Campus",
      subtitle: "Dental, Nursing & Clinical (Thalambur)"
    },
    {
      href: "/nandanam-campus",
      bgColor: "bg-[#0b1530]",
      iconColor: "bg-vels-gold/20 text-vels-gold border-vels-gold/30 group-hover/card:bg-amber-950/45 group-hover/card:text-amber-400 group-hover/card:border-amber-500/40",
      btnColor: "bg-gradient-to-r from-vels-gold to-yellow-500 text-vels-blue shadow-[0_4px_0_#b45309] group-hover/card:from-vels-blue group-hover/card:to-vels-navy group-hover/card:text-white group-hover/card:shadow-[0_4px_0_#060c1f]",
      icon: <Building2 size={20} className="animate-[spin_6s_linear_infinite]" />,
      title: "Nandanam Central Campus",
      subtitle: "Admissions & Services Cell (Mount Road)"
    },
    {
      href: "/medical-campus",
      bgColor: "bg-[#0b1530]",
      iconColor: "bg-emerald-600/30 text-emerald-300 border-emerald-500/20 group-hover/card:bg-emerald-950/45 group-hover/card:text-emerald-400 group-hover/card:border-emerald-500/40",
      btnColor: "bg-gradient-to-r from-vels-gold to-yellow-500 text-vels-blue shadow-[0_4px_0_#b45309] group-hover/card:from-vels-blue group-hover/card:to-vels-navy group-hover/card:text-white group-hover/card:shadow-[0_4px_0_#060c1f]",
      icon: <Hospital size={20} className="animate-[spin_6s_linear_infinite]" />,
      title: "Medical College & Hospital",
      subtitle: "Medical & Teaching Hospital (Manjankaranai)"
    }
  ];

  return (
    <>
      <section className="relative min-h-[85vh] text-white overflow-hidden py-24 md:py-32 flex items-center justify-center">
        {/* Background Image (VELS Graduation Academics) */}
        <div 
          className="absolute inset-0 bg-cover bg-[center_75%] transition-transform duration-[20000ms] scale-102 hover:scale-108"
          style={{ backgroundImage: `url('/images/homepage_bg.jpg')` }}
        ></div>
        
        {/* Dark Blue Overlay Layers */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#060C1F]/98 via-[#0A183C]/95 to-[#1E3A8A]/80 z-0"></div>
        <div className="absolute inset-0 bg-black/45 z-0"></div>
        
        {/* Decorative Floating Blur Circles */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-vels-gold/10 rounded-full blur-3xl -mr-32 -mt-32 animate-float-slow pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-vels-blue/20 rounded-full blur-3xl -ml-20 -mb-20 animate-float pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Main content */}
            <motion.div 
              className="lg:col-span-7 flex flex-col items-start gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.span 
                variants={itemVariants}
                className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:border-vels-gold/40 text-vels-gold px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer backdrop-blur-sm"
              >
                <Sparkles size={12} className="animate-spin [animation-duration:6s]" />
                {t("admissionOpen")}
              </motion.span>
              
              <motion.h1 
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight font-serif text-white max-w-2xl"
              >
                Shaping Global Leaders <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vels-gold via-yellow-400 to-amber-500">
                  For the Future Tech Era
                </span>
              </motion.h1>

              <motion.p 
                variants={itemVariants}
                className="text-white/75 text-sm md:text-base leading-relaxed max-w-xl"
              >
                Vels University combines cutting-edge curriculum, mandatory industry training, and global university partnerships to deliver premium professional outcomes for students worldwide.
              </motion.p>

              <motion.div 
                variants={itemVariants}
                className="flex flex-wrap gap-4 mt-2"
              >
                <Link 
                  href="/admissions" 
                  className="bg-gradient-to-r from-vels-gold to-yellow-500 text-vels-blue hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] font-extrabold px-7 py-4 rounded-2xl text-xs transition-all active:scale-95 flex items-center gap-2 shadow-lg"
                >
                  <span>{t("applyNow")}</span>
                  <ArrowRight size={14} />
                </Link>
                
                <Link 
                  href="/admissions#program-finder" 
                  className="bg-white/5 hover:bg-white/10 border border-white/10 font-bold px-7 py-4 rounded-2xl text-xs transition-all flex items-center gap-2 backdrop-blur-sm"
                >
                  <span>{t("explorePrograms")}</span>
                </Link>

                <button 
                  onClick={() => setTourOpen(true)}
                  className="bg-red-700/20 hover:bg-red-700/30 border border-red-500/30 text-white font-bold px-7 py-4 rounded-2xl text-xs transition-all flex items-center gap-2 backdrop-blur-sm"
                >
                  <Compass size={14} className="text-red-400" />
                  <span>{t("virtualTour")}</span>
                </button>
              </motion.div>
            </motion.div>

            {/* Fixed Vertical Campuses Stack on the Right (with Thicker Premium Neon Edge-Glow borders) */}
            <motion.div 
              className="lg:col-span-5 flex flex-col gap-4 w-full"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={cardVariants} className="border-b border-white/10 pb-3 mb-1">
                <span className="text-vels-gold text-xs font-extrabold uppercase tracking-widest block">
                  Explore Our Campuses
                </span>
                <p className="text-white/50 text-[10px] mt-1 font-medium">
                  Discover our specialized institutions across Chennai.
                </p>
              </motion.div>

              {campusCards.map((card, i) => (
                <motion.div 
                  key={i}
                  variants={cardVariants}
                  whileHover={{ scale: 1.03, rotateY: 8, rotateX: -3, z: 20 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Glowing border container with 3px thick padding */}
                  <div className="relative p-[3px] overflow-hidden rounded-2xl group/glow w-full shadow-lg">
                    {/* Soft gold/white rotating conic gradient light */}
                    <div 
                      className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_75%,#F59E0B_90%,#ffffff_100%)] animate-[spin_4s_linear_infinite] opacity-60 group-hover/glow:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{ transformOrigin: 'center center' }}
                    ></div>

                    <Link 
                      href={card.href} 
                      className={`relative h-20 rounded-2xl flex items-center justify-between p-4 z-10 transition-all duration-500 w-full group/card bg-[#0b1530] hover:bg-[#11204a] text-white`}
                    >
                      <div className="flex items-center gap-4 z-10 relative">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border group-hover/card:scale-110 transition-all duration-300 ${card.iconColor}`}>
                          {card.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-white group-hover/card:text-vels-gold uppercase tracking-wider leading-none transition-colors duration-300">
                            {card.title}
                          </h4>
                          <p className="text-[9px] text-white/50 group-hover/card:text-white/80 mt-1.5 leading-none font-medium transition-colors duration-300">
                            {card.subtitle}
                          </p>
                        </div>
                      </div>
                      
                      {/* Blinking 3D Button */}
                      <div className={`z-10 relative px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-wider active:shadow-none hover:translate-y-[2px] active:translate-y-[4px] transition-all shrink-0 animate-[pulse_1.2s_infinite] ${card.btnColor}`}>
                        Explore
                      </div>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Virtual Tour Overlay Dialog */}
      <AnimatePresence>
        {tourOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
              className="bg-white text-vels-blue rounded-3xl max-w-2xl w-full p-6 md:p-8 flex flex-col items-center gap-6 shadow-2xl relative"
            >
              <button 
                onClick={() => setTourOpen(false)}
                className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-vels-blue transition-colors"
              >
                <X size={20} />
              </button>

              <div className="w-16 h-16 rounded-2xl bg-vels-blue/5 text-vels-blue flex items-center justify-center">
                <Compass size={32} className="animate-spin [animation-duration:15s]" />
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-bold font-serif">Vels Virtual Campus Tour</h3>
                <p className="text-vels-slate text-sm mt-2 leading-relaxed max-w-md">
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeroBanner;
