"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import { Menu, X, Globe, Search, User, ArrowRight } from "lucide-react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Simple client-side search indexing
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // Static searchable directory
    const database = [
      { title: "Admissions Process", url: "/admissions", keyword: "apply online entrance exam eligibility" },
      { title: "Fee Structure 2026", url: "/admissions", keyword: "fees B.Tech MBA B.Pharm cost" },
      { title: "School of Computing", url: "/academics", keyword: "CSE IT B.Tech Computer Science labs faculty" },
      { title: "School of Management", url: "/academics", keyword: "BBA MBA business administration studies" },
      { title: "Placement Training & Statistics", url: "/placements", keyword: "highest package average salary recruitment CDC" },
      { title: "Hostel & Hostel Mess", url: "/campus-life", keyword: "boys girls hostel accommodation food" },
      { title: "Chancellor & leadership message", url: "/about", keyword: "governance history vision mission chancellor vice" },
      { title: "Exam Registration & Hall Ticket", url: "/exams", keyword: "results exam timetable schedule hall ticket" },
      { title: "Student Portal Login", url: "/portal", keyword: "login attendance marks internal fee timetable" },
      { title: "Faculty Directory & Course Material", url: "/portal", keyword: "faculty research papers syllabus upload" }
    ];

    const results = database.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.keyword.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(results);
  };

  const navLinks = [
    { href: "/", label: t("navHome") },
    { href: "/about", label: t("navAbout") },
    { href: "/admissions", label: t("navAdmissions") },
    { href: "/academics", label: t("navAcademics") },
    { href: "/placements", label: t("navPlacements") },
    { href: "/campus-life", label: t("navCampusLife") },
    { href: "/exams", label: t("navExams") },
    { href: "/portal", label: t("navPortalStudent") }
  ];

  if (["/arts-campus", "/dental-campus", "/nandanam-campus", "/medical-campus"].includes(pathname)) {
    return null;
  }

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-vels-navy text-white text-xs py-2 px-4 flex justify-between items-center z-50 relative border-b border-white/10">
        <div className="flex items-center gap-4 overflow-hidden w-full md:w-auto">
          <span className="bg-vels-gold text-vels-blue font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider shrink-0 animate-pulse">
            NEW
          </span>
          <p className="text-white/90 truncate animate-marquee">
            {language === "en" 
              ? "Admissions Open 2026: Apply online today! | NAAC A Grade Accreditation achieved" 
              : "சேர்க்கை 2026: ஆன்லைனில் விண்ணப்பிக்கவும்! | NAAC A தர அங்கீகாரம் பெறப்பட்டது"}
          </p>
        </div>
        <div className="hidden md:flex items-center gap-4 text-white/80 shrink-0">
          <span>📞 +91 44 2266 2500</span>
          <span>✉️ admissions@velsuniv.ac.in</span>
        </div>
      </div>

      {/* Main Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-2.5" 
            : "bg-white/60 backdrop-blur-sm border-b border-slate-100/30 py-4"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group mr-2 xl:mr-6 shrink-0 active:scale-98 transition-transform">
            <img 
              src="/images/logo.png" 
              alt="Vels University" 
              className="h-8 lg:h-9 xl:h-10 w-auto object-contain transition-all duration-300"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1.5 xl:gap-2">
            {navLinks.map((link) => (
              <Link 
                key={link.href}
                href={link.href}
                className={`text-[10px] xl:text-xs font-bold transition-all duration-300 px-2 py-1 xl:px-2.5 xl:py-1.5 rounded-lg whitespace-nowrap relative group ${
                  pathname === link.href 
                    ? "text-vels-blue bg-vels-blue/5" 
                    : "text-vels-blue/80 hover:text-vels-blue hover:bg-slate-100/50"
                }`}
              >
                <span>{link.label}</span>
                {pathname === link.href && (
                  <span className="absolute bottom-0.5 left-2 right-2 h-[2px] bg-vels-gold rounded-full"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Utilities Buttons */}
          <div className="hidden xl:flex items-center gap-1.5 xl:gap-2 shrink-0">
            {/* Language Switcher */}
            <button 
              onClick={() => setLanguage(language === "en" ? "ta" : "en")}
              className="flex items-center gap-1 px-2 py-1 xl:px-2.5 xl:py-1.5 rounded-lg border border-vels-blue/15 hover:border-vels-gold text-vels-blue hover:text-vels-gold transition-colors text-[9px] xl:text-[11px] font-bold whitespace-nowrap"
              aria-label="Switch Language"
            >
              <Globe size={11} className="xl:w-3 xl:h-3" />
              {t("langSwitch")}
            </button>

            {/* Search Trigger */}
            <button 
              onClick={() => setSearchOpen(true)}
              className="p-1 xl:p-1.5 rounded-lg text-vels-blue hover:text-vels-gold transition-colors border border-vels-blue/15 hover:border-vels-gold"
              aria-label="Open Search"
            >
              <Search size={12} className="xl:w-3.5 xl:h-3.5" />
            </button>

            {/* Portals CTA */}
            <Link 
              href="/portal"
              className="flex items-center gap-1 bg-vels-blue text-white hover:bg-vels-navy px-2 py-1.5 xl:px-3 xl:py-2 rounded-lg font-bold text-[9px] xl:text-[11px] transition-transform active:scale-95 shadow-md whitespace-nowrap"
            >
              <User size={11} className="xl:w-3 xl:h-3" />
              <span>{t("navPortalAdmin")}</span>
            </Link>
          </div>

          {/* Mobile menu trigger buttons */}
          <div className="flex xl:hidden items-center gap-2">
            <button 
              onClick={() => setLanguage(language === "en" ? "ta" : "en")}
              className="p-1.5 border border-vels-blue/10 rounded-md text-[10px] font-bold text-vels-blue"
            >
              {language === "en" ? "தமிழ்" : "EN"}
            </button>
            <button 
              onClick={() => setSearchOpen(true)}
              className="p-1.5 border border-vels-blue/10 rounded-md text-vels-blue"
            >
              <Search size={14} />
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-md text-vels-blue hover:text-vels-gold"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="xl:hidden absolute top-full left-0 w-full bg-white border-t border-vels-blue/10 shadow-premium p-4 z-50">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link 
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-semibold py-2 px-3 rounded-lg ${
                    pathname === link.href ? "bg-vels-blue/5 text-vels-gold" : "text-vels-blue"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-vels-blue/10 pt-3 flex flex-col gap-2">
                <Link 
                  href="/portal"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 bg-vels-blue text-white py-3 rounded-lg font-bold text-sm"
                >
                  <User size={16} />
                  <span>{t("navPortalAdmin")}</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 bg-vels-blue/95 z-50 flex flex-col justify-start p-4 md:p-10 text-white backdrop-blur-md">
          <div className="max-w-3xl mx-auto w-full flex justify-between items-center border-b border-white/20 pb-4 mb-8 mt-10">
            <h2 className="text-xl font-bold tracking-wider uppercase text-vels-gold">VELS GLOBAL SEARCH</h2>
            <button 
              onClick={() => { setSearchOpen(false); setSearchQuery(""); setSearchResults([]); }}
              className="p-2 hover:text-vels-gold rounded-full hover:bg-white/10"
            >
              <X size={24} />
            </button>
          </div>
          <div className="max-w-3xl mx-auto w-full">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input 
                type="text"
                placeholder={t("searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 border border-white/25 rounded-lg px-4 py-3 text-white text-base md:text-lg focus:outline-none focus:border-vels-gold placeholder-white/50"
                autoFocus
              />
              <button 
                type="submit" 
                className="bg-vels-gold text-vels-blue px-6 rounded-lg font-bold hover:bg-yellow-500 transition-colors"
              >
                Search
              </button>
            </form>

            <div className="mt-8">
              {searchResults.length > 0 ? (
                <div className="flex flex-col gap-4">
                  <p className="text-sm text-white/60">Found {searchResults.length} matches:</p>
                  {searchResults.map((result, i) => (
                    <Link 
                      key={i}
                      href={result.url}
                      onClick={() => { setSearchOpen(false); setSearchQuery(""); setSearchResults([]); }}
                      className="bg-white/5 border border-white/10 hover:border-vels-gold/50 p-4 rounded-lg flex justify-between items-center group transition-all"
                    >
                      <div>
                        <h4 className="font-bold text-white group-hover:text-vels-gold transition-colors">{result.title}</h4>
                        <p className="text-xs text-white/50 mt-1">Matched keywords: {result.keyword.split(' ').slice(0, 5).join(', ')}...</p>
                      </div>
                      <ArrowRight size={18} className="text-white/40 group-hover:text-vels-gold group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </div>
              ) : searchQuery.trim() ? (
                <p className="text-white/60">No direct matches. Try searching: 'Admissions', 'Fees', 'CSE', 'Hostel', 'Exam'.</p>
              ) : (
                <div className="text-white/40 text-sm">
                  <p className="font-semibold text-white/60 mb-2">Recommended terms:</p>
                  <div className="flex flex-wrap gap-2">
                    {['Admissions', 'Fee Structure', 'Engineering', 'MBA', 'Law', 'Hostel Mess', 'Exam schedule', 'Placements'].map(term => (
                      <button 
                        key={term}
                        onClick={() => { setSearchQuery(term); }}
                        className="bg-white/5 border border-white/10 hover:border-vels-gold px-3 py-1 rounded-full text-xs hover:text-vels-blue"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
