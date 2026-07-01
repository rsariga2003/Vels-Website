"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import { Mail, Phone, MapPin, ExternalLink, ShieldCheck } from "lucide-react";

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const pathname = usePathname();

  if (["/arts-campus", "/dental-campus", "/nandanam-campus", "/medical-campus"].includes(pathname)) {
    return null;
  }

  return (
    <footer className="bg-gradient-to-b from-[#0B1530] to-[#050B1A] text-white pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-vels-gold/5 rounded-full blur-3xl -mt-48 pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-vels-blue/10 rounded-full blur-3xl -mb-48 pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
        
        {/* About column */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-vels-gold to-yellow-500 text-vels-blue flex items-center justify-center font-extrabold text-lg shadow-lg">
              V
            </div>
            <span className="text-lg font-extrabold tracking-widest text-white font-serif">
              VELS <span className="text-vels-gold font-sans font-bold">UNIVERSITY</span>
            </span>
          </div>
          <p className="text-white/70 text-xs sm:text-sm leading-relaxed max-w-sm">
            Vels Institute of Science, Technology & Advanced Studies (VISTAS) is a premier institute of higher education committed to academic excellence, innovation, and global collaboration.
          </p>
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3 rounded-2xl w-fit">
            <ShieldCheck className="text-vels-gold shrink-0" size={20} />
            <div>
              <p className="font-bold text-xs text-white/95 leading-none">NAAC "A" Grade Accreditated</p>
              <p className="text-white/50 text-[10px] mt-1">UGC Recognised Category Deemed University</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 lg:pl-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-vels-gold border-b border-white/15 pb-2.5 mb-5 font-sans">
            Quick Links
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-white/60">
            <li>
              <Link href="/about" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                About the University
              </Link>
            </li>
            <li>
              <Link href="/admissions" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                Find your Program
              </Link>
            </li>
            <li>
              <Link href="/placements" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                Placements Training
              </Link>
            </li>
            <li>
              <Link href="/research" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                Research & Innovation
              </Link>
            </li>
            <li>
              <Link href="/campus-life" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                Campus Hostels
              </Link>
            </li>
          </ul>
        </div>

        {/* Academic Portals */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-vels-gold border-b border-white/15 pb-2.5 mb-5 font-sans">
            Academic Portals
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-white/60">
            <li>
              <Link href="/portal" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                <span>Student Academic Portal</span> <ExternalLink size={12} className="opacity-50" />
              </Link>
            </li>
            <li>
              <Link href="/portal" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                <span>Faculty Research Dashboard</span> <ExternalLink size={12} className="opacity-50" />
              </Link>
            </li>
            <li>
              <Link href="/portal" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                <span>Super Admin CMS Panel</span> <ExternalLink size={12} className="opacity-50" />
              </Link>
            </li>
            <li>
              <Link href="/exams" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                Hall Ticket & Exams
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-vels-gold hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-300">
                Digital Library & LMS
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-3 flex flex-col gap-4 text-xs sm:text-sm text-white/60">
          <h3 className="text-xs font-bold uppercase tracking-widest text-vels-gold border-b border-white/15 pb-2.5 mb-3 font-sans">
            Contact Admissions
          </h3>
          <div className="flex gap-3 items-start">
            <MapPin className="text-vels-gold shrink-0 mt-0.5" size={16} />
            <p className="leading-relaxed">Velan Nagar, P.V. Vaithiyalingam Road, Pallavaram, Chennai - 600117</p>
          </div>
          <div className="flex gap-3 items-center">
            <Phone className="text-vels-gold shrink-0" size={16} />
            <p>+91 44 2266 2500 / 2501</p>
          </div>
          <div className="flex gap-3 items-center">
            <Mail className="text-vels-gold shrink-0" size={16} />
            <p className="hover:text-vels-gold transition-colors">admissions@velsuniv.ac.in</p>
          </div>
        </div>

      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-white/40">
        <p>© 2026 Vels University. All Rights Reserved. Committed to higher education and global outcomes.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          <span>•</span>
          <a href="#" className="hover:text-white transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
