import React from "react";
import Link from "next/link";
import { db } from "@/db/db";
import { 
  GraduationCap, BookOpen, Users, Building, ShieldCheck, 
  Award, Globe, Calendar, Megaphone, ArrowUpRight, 
  Compass, FileText, ChevronRight, Play, Eye,
  Palette, HeartPulse, Building2, Hospital, ArrowRight
} from "lucide-react";
import HeroBanner from "@/components/public/HeroBanner";
import StatsSection from "@/components/public/StatsSection";
import DynamicNewsTabs from "@/components/public/DynamicNewsTabs";
import ScrollReveal from "@/components/public/ScrollReveal";

export const revalidate = 0; // Ensure fresh data on load

export default function HomePage() {
  const news = db.getNews();
  const events = db.getEvents();
  const programs = db.getPrograms();

  const highlights = [
    { title: "NAAC Accreditation", desc: "Awarded Grade 'A' status with high CGPA, showcasing Vels' academic superiority.", icon: <ShieldCheck size={20} /> },
    { title: "NIRF Rankings", desc: "Consistently ranked among the top 100 universities in India for engineering & pharmacy.", icon: <Award size={20} /> },
    { title: "92% Placement Record", desc: "A robust career track with premium packages and global placement support.", icon: <ArrowUpRight size={20} /> },
    { title: "Global Partnerships", desc: "Strategic academic collaborations with 30+ international institutions.", icon: <Globe size={20} /> }
  ];

  const schools = [
    { name: "School of Engineering", count: "12 Programs", icon: <Building size={24} />, image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=300" },
    { name: "School of Computing", count: "8 Programs", icon: <BookOpen size={24} />, image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=300" },
    { name: "School of Management", count: "6 Programs", icon: <GraduationCap size={24} />, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=300" },
    { name: "School of Commerce", count: "5 Programs", icon: <FileText size={24} />, image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=300" },
    { name: "School of Arts & Science", count: "20 Programs", icon: <Compass size={24} />, image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=300" },
    { name: "School of Law", count: "4 Programs", icon: <ShieldCheck size={24} />, image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=300" },
    { name: "School of Pharmacy", count: "3 Programs", icon: <Users size={24} />, image: "https://images.unsplash.com/photo-1587854692152-cbe660dbbab9?q=80&w=300" },
    { name: "School of Media Studies", count: "4 Programs", icon: <Play size={24} />, image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=300" },
    { name: "School of Aviation", count: "2 Programs", icon: <Globe size={24} />, image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=300" },
    { name: "School of Hospitality", count: "3 Programs", icon: <Building size={24} />, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=300" },
    { name: "Medical Sciences", count: "5 Programs", icon: <Award size={24} />, image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=300" }
  ];

  const achievements = [
    { title: "Best Private University Award", body: "Awarded by the National Education Excellence Council for exemplary pedagogical innovations." },
    { title: "USD 1.5M Research Grant", body: "Granted by DST-SERB to the School of Pharmacy for clinical research in cancer therapeutics." },
    { title: "Patent Filed for Drone Tech", body: "School of Engineering students successfully filed a patent for autonomous agricultural spraying drones." }
  ];

  return (
    <div className="relative bg-[#F8FAFC] pb-24 font-sans overflow-x-hidden">
      
      {/* Hero Section Banner */}
      <HeroBanner />

      {/* Quick Statistics Section (Animated Counters) */}
      <StatsSection />

      {/* University Highlights (Why Choose Vels) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-widest bg-vels-blue/5 px-4 py-1.5 rounded-full border border-vels-blue/5 shadow-inner">
            Why Choose Vels
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-vels-blue mt-5 font-serif leading-tight">
            A Legacy of Academic Excellence & Innovation
          </h2>
          <p className="text-vels-slate text-sm md:text-base mt-4 leading-relaxed max-w-2xl mx-auto">
            Vels University provides a futuristic ecosystem focused on research, practical training, and robust global placement opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((hl, i) => (
            <ScrollReveal key={i} variant="zoom-in" delay={i * 0.1}>
              <div className="bg-white p-7 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] hover:-translate-y-1.5 transition-all duration-300 group flex flex-col items-start gap-4 h-full">
                <div className="w-12 h-12 rounded-2xl bg-vels-blue/5 text-vels-gold flex items-center justify-center group-hover:bg-vels-blue group-hover:text-white group-hover:rotate-12 transition-all duration-300 border border-vels-blue/5 shadow-inner">
                  {hl.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-base md:text-lg text-vels-blue leading-snug">{hl.title}</h3>
                  <p className="text-vels-slate text-xs mt-2.5 leading-relaxed font-medium">{hl.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Schools & Departments Grid */}
      <section className="py-24 bg-gradient-to-b from-[#0B1530] to-[#060C1D] text-white relative overflow-hidden">
        {/* Background glow layers */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-vels-blue/15 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="text-vels-gold text-xs font-bold uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full border border-white/5">
                Departments
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold mt-5 font-serif leading-tight">
                Schools of Vels University
              </h2>
            </div>
            <Link 
              href="/academics" 
              className="group flex items-center gap-1.5 text-vels-gold hover:text-white transition-colors text-xs md:text-sm font-extrabold uppercase tracking-wider"
            >
              <span>View All Curriculums</span>
              <ChevronRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {schools.map((school, i) => (
              <ScrollReveal key={i} variant="flip-down" delay={i * 0.05}>
                <div 
                  className="relative h-44 rounded-2xl overflow-hidden group shadow-lg cursor-pointer border border-white/10 hover:border-vels-gold/75 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all duration-300 flex flex-col justify-end p-5"
                >
                  {/* Card Background image visual */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[4000ms] group-hover:scale-110" 
                    style={{ backgroundImage: `url('${school.image}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/85 to-black/60 md:from-black md:via-black/80 md:to-black/40 z-0"></div>

                  <div className="z-10 flex flex-col gap-2">
                    <div className="text-vels-gold shrink-0 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 w-fit">
                      {school.icon}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm md:text-base text-white group-hover:text-vels-gold transition-colors duration-300 leading-snug">{school.name}</h3>
                      <p className="text-[10px] text-white/50 mt-1 font-semibold uppercase tracking-wider">{school.count}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic News & Upcoming Events */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          
          {/* News & Announcements */}
          <div className="lg:col-span-2">
            <ScrollReveal variant="fade-up">
              <div className="flex items-center gap-3.5 mb-8 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 rounded-xl bg-vels-gold/10 text-vels-gold flex items-center justify-center shadow-inner">
                  <Megaphone size={20} />
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-vels-blue font-serif">Latest News & Circulars</h2>
              </div>
              <DynamicNewsTabs newsData={news} />
            </ScrollReveal>
          </div>

          {/* Upcoming Events Calendar */}
          <div className="lg:col-span-1">
            <ScrollReveal variant="fade-up" delay={0.2}>
              <div className="flex items-center gap-3.5 mb-8 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 rounded-xl bg-vels-gold/10 text-vels-gold flex items-center justify-center shadow-inner">
                  <Calendar size={20} />
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-vels-blue font-serif">Events</h2>
              </div>
              <div className="flex flex-col gap-4">
                {events.slice(0, 3).map((event, i) => {
                  const dateParts = event.date.split('-');
                  const day = dateParts[2] || "01";
                  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
                  const monthIndex = parseInt(dateParts[1], 10) - 1 || 0;
                  const month = months[monthIndex];

                  return (
                    <div key={i} className="bg-white border-2 border-vels-blue p-4.5 rounded-2xl flex gap-4.5 hover:border-vels-gold hover:shadow-[0_0_14px_rgba(245,158,11,0.2)] transition-all duration-300">
                      <div className="w-14 h-14 bg-vels-blue/5 rounded-xl flex flex-col items-center justify-center text-vels-blue shrink-0 border border-vels-blue/5 shadow-inner">
                        <span className="text-xl font-black leading-none tracking-tight">{day}</span>
                        <span className="text-[9px] font-extrabold tracking-widest uppercase mt-1.5 text-vels-gold leading-none">{month}</span>
                      </div>
                      <div className="flex flex-col justify-center">
                        <h4 className="font-bold text-xs md:text-sm text-vels-blue leading-snug hover:text-vels-gold cursor-pointer transition-colors">{event.title}</h4>
                        <p className="text-[10px] text-vels-slate mt-1.5 font-bold tracking-wide opacity-80">{event.time} | {event.location}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* Research & Achievements */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal variant="slide-left">
              <div className="flex flex-col items-start gap-4">
                <span className="text-vels-gold text-xs font-bold uppercase tracking-widest bg-vels-blue/5 px-4 py-1.5 rounded-full border border-vels-blue/5 shadow-inner">
                  Research & Innovation
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-vels-blue font-serif leading-tight">
                  Shaping the Future through Cutting-Edge Research
                </h2>
                <p className="text-vels-slate text-sm md:text-base leading-relaxed mt-2 max-w-xl">
                  Vels University is at the forefront of engineering, medical science, and pharmaceutical innovation. Our labs are loaded with high-precision equipment enabling research on advanced healthcare solutions, clean energy technology, and generative AI.
                </p>
                <div className="flex gap-4 mt-4">
                  <Link href="/research" className="bg-vels-blue text-white hover:bg-vels-navy px-6 py-3 rounded-xl font-bold text-xs transition-colors shadow-md">
                    Explore Research Projects
                  </Link>
                  <a href="#" className="border border-vels-blue/20 hover:border-vels-gold hover:bg-white text-vels-blue px-6 py-3 rounded-xl font-bold text-xs transition-all shadow-sm">
                    Incubation Hub
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <div className="flex flex-col gap-4">
              {achievements.map((ach, i) => (
                <ScrollReveal key={i} variant="zoom-in" delay={i * 0.15}>
                  <div 
                    className="bg-white p-5 rounded-3xl shadow-sm border-2 border-vels-blue hover:border-vels-gold hover:shadow-[0_0_14px_rgba(245,158,11,0.2)] transition-all duration-300 flex gap-4"
                  >
                    <div className="w-9 h-9 rounded-xl bg-vels-gold/10 text-vels-gold flex items-center justify-center shrink-0 border border-vels-gold/5 shadow-inner">
                      <Award size={18} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm md:text-base text-vels-blue leading-snug">{ach.title}</h4>
                      <p className="text-xs text-vels-slate mt-2 leading-relaxed font-medium">{ach.body}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Recruitment Partners (Infinite Scrolling Marquee) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-widest bg-vels-blue/5 px-4 py-1.5 rounded-full border border-vels-blue/5 shadow-inner">
            Placements
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-vels-blue mt-5 font-serif leading-tight">
            Top Recruiting Partners
          </h2>
          <p className="text-vels-slate text-sm mt-3 leading-relaxed">Our students get hired by global industry giants with premium packages.</p>
        </div>

        {/* Infinite Logo Wall */}
        <div className="relative w-full overflow-hidden py-4 bg-white/40 border border-slate-200/50 rounded-3xl shadow-inner backdrop-blur-sm">
          {/* Gradients to fade out marquee borders */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 pointer-events-none"></div>
          
          <div className="animate-infinite-marquee gap-6 md:gap-8 flex items-center">
            {/* Loop set 1 */}
            {['TCS', 'Infosys', 'Accenture', 'Cognizant', 'HCL', 'Wipro', 'Amazon', 'IBM', 'Capgemini', 'Dell'].map((company, i) => (
              <div 
                key={`set1-${i}`} 
                className="bg-white border border-slate-200/60 px-8 py-5 rounded-2xl shadow-sm hover:border-vels-gold hover:shadow-md transition-all text-center min-w-[150px] shrink-0 group cursor-pointer"
              >
                <span className="text-base font-black text-vels-blue/50 group-hover:text-vels-blue tracking-wider transition-colors duration-300">
                  {company}
                </span>
              </div>
            ))}
            {/* Loop set 2 (Identical for seamless loops) */}
            {['TCS', 'Infosys', 'Accenture', 'Cognizant', 'HCL', 'Wipro', 'Amazon', 'IBM', 'Capgemini', 'Dell'].map((company, i) => (
              <div 
                key={`set2-${i}`} 
                className="bg-white border border-slate-200/60 px-8 py-5 rounded-2xl shadow-sm hover:border-vels-gold hover:shadow-md transition-all text-center min-w-[150px] shrink-0 group cursor-pointer"
              >
                <span className="text-base font-black text-vels-blue/50 group-hover:text-vels-blue tracking-wider transition-colors duration-300">
                  {company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <ScrollReveal variant="fade-up">
          <div className="bg-gradient-to-br from-[#0B1530] via-[#1E3A8A] to-[#050C1F] p-10 md:p-16 rounded-3xl text-center text-white relative overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute right-0 top-0 w-80 h-80 bg-vels-gold/5 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none"></div>
            <div className="absolute left-0 bottom-0 w-80 h-80 bg-vels-blue/10 rounded-full -ml-20 -mb-20 blur-3xl pointer-events-none"></div>
            
            <div className="relative max-w-2xl mx-auto flex flex-col items-center gap-5">
              <h2 className="text-3xl md:text-5xl font-extrabold font-serif text-white leading-tight">Your Premium Future Starts Here</h2>
              <p className="text-white/70 text-xs sm:text-sm leading-relaxed max-w-lg">
                Join a community of scholars, innovators, and leaders. Admissions for the 2026 academic year are filling fast.
              </p>
              <div className="flex flex-wrap gap-4 justify-center mt-6">
                <Link 
                  href="/admissions" 
                  className="bg-gradient-to-r from-vels-gold to-yellow-500 text-vels-blue hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] px-7 py-3.5 rounded-xl font-extrabold text-xs transition-transform active:scale-95 shadow-lg"
                >
                  Apply Now
                </Link>
                <a 
                  href="#" 
                  className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-vels-gold px-7 py-3.5 rounded-xl font-bold text-xs transition-all"
                >
                  Download Brochure
                </a>
                <Link 
                  href="/contact" 
                  className="bg-white/5 hover:bg-white/15 border border-white/15 px-7 py-3.5 rounded-xl font-bold text-xs transition-all"
                >
                  Contact Admissions
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
