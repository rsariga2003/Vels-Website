"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { Mail, Phone, MapPin, ExternalLink, ShieldCheck } from "lucide-react";

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-vels-blue text-white pt-16 pb-8 border-t-4 border-vels-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* About column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-vels-blue">
              V
            </div>
            <span className="text-lg font-bold tracking-widest text-vels-gold">VELS UNIVERSITY</span>
          </div>
          <p className="text-white/70 text-sm leading-relaxed">
            Vels Institute of Science, Technology & Advanced Studies (VISTAS) is a premier institute of higher education committed to academic excellence, innovation, and global collaboration.
          </p>
          <div className="flex items-center gap-2 text-xs bg-white/5 border border-white/10 p-2.5 rounded-lg w-fit mt-2">
            <ShieldCheck className="text-vels-gold" size={18} />
            <div>
              <p className="font-bold text-white/95">NAAC "A" Grade Accreditated</p>
              <p className="text-white/50 text-[10px]">UGC Recognised Section 3</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-vels-gold border-b border-white/10 pb-2 mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link href="/about" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all">
                About the University
              </Link>
            </li>
            <li>
              <Link href="/admissions" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all">
                Find your Program
              </Link>
            </li>
            <li>
              <Link href="/placements" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all">
                Placements Training & Recruiter Partners
              </Link>
            </li>
            <li>
              <Link href="/research" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all">
                Research Centers & Funded Projects
              </Link>
            </li>
            <li>
              <Link href="/campus-life" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all">
                Campus Hostels & Transportation
              </Link>
            </li>
          </ul>
        </div>

        {/* Academic Portals */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-vels-gold border-b border-white/10 pb-2 mb-4">
            Academic Portals
          </h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link href="/portal" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all flex items-center gap-1">
                <span>Student Academic Portal</span> <ExternalLink size={12} className="opacity-50" />
              </Link>
            </li>
            <li>
              <Link href="/portal" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all flex items-center gap-1">
                <span>Faculty Research Dashboard</span> <ExternalLink size={12} className="opacity-50" />
              </Link>
            </li>
            <li>
              <Link href="/portal" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all flex items-center gap-1">
                <span>Super Admin CMS Panel</span> <ExternalLink size={12} className="opacity-50" />
              </Link>
            </li>
            <li>
              <Link href="/exams" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all">
                Hall Ticket & Examinations
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-vels-gold hover:translate-x-1 inline-block transition-all">
                Digital Library & LMS
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4 text-sm text-white/70">
          <h3 className="text-sm font-bold uppercase tracking-wider text-vels-gold border-b border-white/10 pb-2 mb-2">
            Contact Admissions
          </h3>
          <div className="flex gap-2.5 items-start">
            <MapPin className="text-vels-gold shrink-0 mt-0.5" size={16} />
            <p>Velan Nagar, P.V. Vaithiyalingam Road, Pallavaram, Chennai - 600117, Tamil Nadu</p>
          </div>
          <div className="flex gap-2.5 items-center">
            <Phone className="text-vels-gold shrink-0" size={16} />
            <p>+91 44 2266 2500 / 2501</p>
          </div>
          <div className="flex gap-2.5 items-center">
            <Mail className="text-vels-gold shrink-0" size={16} />
            <p>admissions@velsuniv.ac.in</p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/15 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
        <p>© 2026 Vels University. All Rights Reserved. Designed & Developed for Indian Higher Education excellence.</p>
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
