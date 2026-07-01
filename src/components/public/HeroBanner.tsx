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
      href: "/",
      bgImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600",
      iconColor: "text-blue-300",
      icon: <Sparkles size={16} className="animate-spin [animation-duration:3s]" />,
      title: "Vels - Pallavaram",
      rotatedTitle: "VELS - PALLAVARAM",
      subtitle: "Engineering & Pharmaceuticals"
    },
    {
      href: "/arts-campus",
      bgImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600",
      iconColor: "text-purple-300",
      icon: <Palette size={16} className="animate-spin [animation-duration:3s]" />,
      title: "Vels - Thiruvanmiyur",
      rotatedTitle: "VELS - THIRUVANMIYUR",
      subtitle: "Arts, Commerce, Media & Design"
    },
    {
      href: "/dental-campus",
      bgImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600",
      iconColor: "text-teal-300",
      icon: <HeartPulse size={16} className="animate-spin [animation-duration:3s]" />,
      title: "Vels - Thalambur",
      rotatedTitle: "VELS - THALAMBUR",
      subtitle: "Dental, Nursing & Clinical"
    },
    {
      href: "/nandanam-campus",
      bgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600",
      iconColor: "text-amber-300",
      icon: <Building2 size={16} className="animate-spin [animation-duration:3s]" />,
      title: "Vels - Nandanam",
      rotatedTitle: "VELS - NANDANAM",
      subtitle: "Admissions & Services (Mount Road)"
    },
    {
      href: "/medical-campus",
      bgImage: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=600",
      iconColor: "text-emerald-300",
      icon: <Hospital size={16} className="animate-spin [animation-duration:3s]" />,
      title: "Vels - Manjankaranai",
      rotatedTitle: "VELS - MANJANKARANAI",
      subtitle: "Medical & Teaching Hospital"
    }
  ];

  return (
    <>
      <section className="relative min-h-[85vh] text-white overflow-hidden py-16 md:py-20 flex items-center justify-center">
        {/* Background Image (VELS Graduation Academics) */}
        <div 
          className="absolute inset-0 bg-cover bg-[center_75%] transition-transform duration-[20000ms] scale-102 hover:scale-108"
          style={{ backgroundImage: `url('/images/homepage_bg.jpg')` }}
        ></div>
        
        {/* Dark Blue Overlay Layers */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#060C1F]/98 via-[#0A183C]/95 to-[#1E3A8A]/80 z-0"></div>
        <div className="absolute inset-0 bg-black/80 md:bg-black/70 z-0"></div>
        
        {/* Decorative Floating Blur Circles */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-vels-gold/10 rounded-full blur-3xl -mr-32 -mt-32 animate-float-slow pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-vels-blue/20 rounded-full blur-3xl -ml-20 -mb-20 animate-float pointer-events-none"></div>

        <div className="relative w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 z-10 pt-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center h-full">
            
            {/* Main content (Left Side) */}
            <motion.div 
              className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 mb-8 lg:mb-0"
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
                className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold leading-tight tracking-tight font-serif text-white max-w-2xl"
              >
                Shaping Global Leaders <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vels-gold via-yellow-400 to-amber-500">
                  For the Future Tech Era
                </span>
              </motion.h1>

              <motion.p 
                variants={itemVariants}
                className="text-white/75 text-sm lg:text-sm xl:text-base leading-relaxed max-w-xl"
              >
                Vels University combines cutting-edge curriculum, mandatory industry training, and global university partnerships to deliver premium professional outcomes for students worldwide.
              </motion.p>

              <motion.div 
                variants={itemVariants}
                className="flex flex-wrap justify-center lg:justify-start gap-4 mt-2"
              >
                <Link 
                  href="/admissions" 
                  className="bg-gradient-to-r from-vels-gold to-yellow-500 text-vels-blue hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] font-extrabold px-6 py-3.5 rounded-2xl text-xs transition-all active:scale-95 flex items-center gap-2 shadow-lg"
                >
                  <span>{t("applyNow")}</span>
                  <ArrowRight size={14} />
                </Link>
                
                <Link 
                  href="/admissions#program-finder" 
                  className="bg-white/5 hover:bg-white/10 border border-white/10 font-bold px-6 py-3.5 rounded-2xl text-xs transition-all flex items-center gap-2 backdrop-blur-sm"
                >
                  <span>{t("explorePrograms")}</span>
                </Link>

                <button 
                  onClick={() => setTourOpen(true)}
                  className="bg-red-700/20 hover:bg-red-700/30 border border-red-500/30 text-white font-bold px-6 py-3.5 rounded-2xl text-xs transition-all flex items-center gap-2 backdrop-blur-sm"
                >
                  <Compass size={14} className="text-red-400" />
                  <span>{t("virtualTour")}</span>
                </button>
              </motion.div>
            </motion.div>

            {/* 5 Campuses Stack on the Right (One by One) */}
            <motion.div 
              className="lg:col-span-6 flex flex-col gap-3 w-full lg:max-w-[480px] lg:mx-auto lg:pr-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={cardVariants} className="border-b border-white/10 pb-2 mb-2">
                <span className="text-vels-gold text-xs font-extrabold uppercase tracking-widest block">
                  Explore Our Campuses
                </span>
                <p className="text-white/50 text-[10px] mt-1 font-medium">
                  Discover our specialized institutions across Chennai.
                </p>
              </motion.div>

              <div className="flex flex-col gap-3 w-full">
                {campusCards.map((card, i) => (
                  <motion.div 
                    key={i}
                    className="w-full"
                    variants={cardVariants}
                    whileHover={{ scale: 1.02, x: 5, z: 10 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Glowing border container */}
                    <div className="relative p-[2px] overflow-hidden rounded-2xl group/glow w-full shadow-lg">
                      {/* Soft gold/white rotating conic gradient light */}
                      <div 
                        className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_75%,#F59E0B_90%,#ffffff_100%)] animate-[spin_4s_linear_infinite] opacity-60 group-hover/glow:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{ transformOrigin: 'center center' }}
                      ></div>

                      <Link 
                        href={card.href}
                        className={`relative rounded-2xl flex flex-row items-center justify-between p-4 z-10 transition-all duration-500 w-full group/card bg-[#0b1530] hover:bg-[#11204a] text-white cursor-pointer`}
                      >
                        <div className="flex flex-row items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border group-hover/card:scale-110 transition-all duration-300 ${card.iconColor} bg-white/5 border-white/10`}>
                            {card.icon}
                          </div>
                          <div className="flex flex-col text-left">
                            <h4 className="font-black text-sm md:text-base text-white group-hover/card:text-vels-gold uppercase tracking-wider leading-tight transition-colors duration-300 mb-1">
                              {card.title}
                            </h4>
                            <p className="text-[10px] md:text-xs text-white/60 group-hover/card:text-white/90 leading-snug font-semibold transition-colors duration-300 line-clamp-1">
                              {card.subtitle}
                            </p>
                          </div>
                        </div>
                        
                        {/* Blinking 3D Button */}
                        <div className={`z-20 ml-4 relative px-4 py-2 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-wider active:shadow-none hover:translate-y-[1px] active:translate-y-[2px] transition-all shrink-0 animate-[pulse_1.2s_infinite] bg-gradient-to-r from-vels-gold to-yellow-500 text-vels-blue shadow-[0_3px_0_#b45309] group-hover/card:from-vels-blue group-hover/card:to-vels-navy group-hover/card:text-white group-hover/card:shadow-[0_3px_0_#060c1f] hidden sm:block pointer-events-none`}>
                          Explore
                        </div>
                        <div className="sm:hidden text-vels-gold z-20 p-2 pointer-events-none">
                          <ArrowRight size={16} />
                        </div>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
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
