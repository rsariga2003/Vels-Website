import React from "react";
import Link from "next/link";
import { db } from "@/db/db";
import { 
  GraduationCap, BookOpen, Users, Building, ShieldCheck, 
  Award, Globe, Calendar, Megaphone, ArrowUpRight, 
  Compass, FileText, ChevronRight, Play, Eye
} from "lucide-react";
import HeroBanner from "@/components/public/HeroBanner";
import DynamicNewsTabs from "@/components/public/DynamicNewsTabs";

export const revalidate = 0; // Ensure fresh data on load

export default function HomePage() {
  const news = db.getNews();
  const events = db.getEvents();
  const programs = db.getPrograms();

  const stats = [
    { label: "Students Enrolled", value: "25,000+", icon: <Users size={24} /> },
    { label: "Academic Programs", value: "100+", icon: <BookOpen size={24} /> },
    { label: "Faculty Members", value: "500+", icon: <GraduationCap size={24} /> },
    { label: "Recruitment Partners", value: "1,000+", icon: <Building size={24} /> }
  ];

  const highlights = [
    { title: "NAAC Accreditation", desc: "Awarded Grade 'A' status with high CGPA, showcasing Vels' academic superiority.", icon: <ShieldCheck size={20} className="text-vels-gold" /> },
    { title: "NIRF Rankings", desc: "Consistently ranked among the top 100 universities in India for engineering & pharmacy.", icon: <Award size={20} className="text-vels-gold" /> },
    { title: "92% Placement Record", desc: "A robust career track with premium packages and global placement support.", icon: <ArrowUpRight size={20} className="text-vels-gold" /> },
    { title: "Global Partnerships", desc: "Strategic academic collaborations with 30+ international institutions.", icon: <Globe size={20} className="text-vels-gold" /> }
  ];

  const schools = [
    { name: "School of Engineering", count: "12 Programs", icon: <Building size={24} /> },
    { name: "School of Computing", count: "8 Programs", icon: <BookOpen size={24} /> },
    { name: "School of Management", count: "6 Programs", icon: <GraduationCap size={24} /> },
    { name: "School of Commerce", count: "5 Programs", icon: <FileText size={24} /> },
    { name: "School of Arts & Science", count: "20 Programs", icon: <Compass size={24} /> },
    { name: "School of Law", count: "4 Programs", icon: <ShieldCheck size={24} /> },
    { name: "School of Pharmacy", count: "3 Programs", icon: <Users size={24} /> },
    { name: "School of Media Studies", count: "4 Programs", icon: <Play size={24} /> },
    { name: "School of Aviation", count: "2 Programs", icon: <Globe size={24} /> },
    { name: "School of Hospitality", count: "3 Programs", icon: <Building size={24} /> },
    { name: "Medical Sciences", count: "5 Programs", icon: <Award size={24} /> }
  ];

  const achievements = [
    { title: "Best Private University Award", body: "Awarded by the National Education Excellence Council for exemplary pedagogical innovations." },
    { title: "USD 1.5M Research Grant", body: "Granted by DST-SERB to the School of Pharmacy for clinical research in cancer therapeutics." },
    { title: "Patent Filed for Drone Tech", body: "School of Engineering students successfully filed a patent for autonomous agricultural spraying drones." }
  ];

  return (
    <div className="relative bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Hero Section Banner */}
      <HeroBanner />

      {/* Quick Statistics Section */}
      <section className="relative z-10 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-6 rounded-2xl shadow-premium border border-vels-blue/5">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-r last:border-0 border-vels-blue/10 last:border-r-0 col-span-1">
              <div className="w-12 h-12 rounded-xl bg-vels-blue/5 text-vels-blue flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
              <div>
                <p className="text-3xl font-extrabold text-vels-blue leading-none">{stat.value}</p>
                <p className="text-xs text-vels-slate mt-1 font-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* University Highlights */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-widest bg-vels-blue/5 px-3.5 py-1.5 rounded-full">
            Why Choose Vels
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-vels-blue mt-4 font-serif">
            A Legacy of Academic Excellence & Innovation
          </h2>
          <p className="text-vels-slate text-sm mt-3 leading-relaxed">
            Vels University provides a futuristic ecosystem focused on research, practical training, and robust global placement opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((hl, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-vels-blue/10 hover:border-vels-gold hover:shadow-premium hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-lg bg-vels-blue text-white flex items-center justify-center mb-4 group-hover:bg-vels-gold group-hover:text-vels-blue transition-colors">
                {hl.icon}
              </div>
              <h3 className="font-bold text-lg text-vels-blue">{hl.title}</h3>
              <p className="text-vels-slate text-xs mt-2 leading-relaxed">{hl.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Schools & Departments Grid */}
      <section className="py-20 bg-vels-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-vels-navy to-vels-blue opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <span className="text-vels-gold text-xs font-bold uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full">
                Departments
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-4 font-serif">
                Schools of Vels University
              </h2>
            </div>
            <Link 
              href="/academics" 
              className="group flex items-center gap-1.5 text-vels-gold hover:text-white transition-colors text-sm font-bold"
            >
              <span>View All Department Curriculums</span>
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {schools.map((school, i) => (
              <div key={i} className="dark-glass-panel p-5 rounded-2xl hover:border-vels-gold/70 hover:bg-white/10 transition-all cursor-pointer group">
                <div className="text-vels-gold mb-3 group-hover:scale-110 transition-transform">{school.icon}</div>
                <h3 className="font-bold text-sm md:text-base text-white/95 group-hover:text-vels-gold transition-colors">{school.name}</h3>
                <p className="text-xs text-white/50 mt-1">{school.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic News & Upcoming Events */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* News & Announcements */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6 border-b border-vels-blue/10 pb-4">
              <Megaphone className="text-vels-gold" size={24} />
              <h2 className="text-2xl font-bold text-vels-blue font-serif">Latest News & Circulars</h2>
            </div>
            <DynamicNewsTabs newsData={news} />
          </div>

          {/* Upcoming Events Calendar */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6 border-b border-vels-blue/10 pb-4">
              <Calendar className="text-vels-gold" size={24} />
              <h2 className="text-2xl font-bold text-vels-blue font-serif">Events Calendar</h2>
            </div>
            <div className="flex flex-col gap-4">
              {events.slice(0, 3).map((event, i) => {
                const dateParts = event.date.split('-');
                const day = dateParts[2] || "01";
                const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
                const monthIndex = parseInt(dateParts[1], 10) - 1 || 0;
                const month = months[monthIndex];

                return (
                  <div key={i} className="bg-white border border-vels-blue/10 p-4 rounded-xl flex gap-4 hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-vels-blue/5 rounded-lg flex flex-col items-center justify-center text-vels-blue shrink-0 border border-vels-blue/10">
                      <span className="text-lg font-extrabold leading-none">{day}</span>
                      <span className="text-[10px] font-bold tracking-wider uppercase mt-1 text-vels-gold">{month}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xs md:text-sm text-vels-blue leading-snug hover:text-vels-gold cursor-pointer">{event.title}</h4>
                      <p className="text-[10px] text-vels-slate mt-1">{event.time} | {event.location}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* Research & Achievements */}
      <section className="py-20 bg-vels-light border-y border-vels-blue/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-vels-gold text-xs font-bold uppercase tracking-widest bg-vels-blue/5 px-3 py-1 rounded-full">
                Research & Innovation
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-vels-blue mt-4 font-serif">
                Shaping the Future through Cutting-Edge Research
              </h2>
              <p className="text-vels-slate text-sm mt-4 leading-relaxed">
                Vels University is at the forefront of engineering, medical science, and pharmaceutical innovation. Our labs are loaded with high-precision equipment enabling research on advanced healthcare solutions, clean energy technology, and generative AI.
              </p>
              <div className="flex gap-4 mt-6">
                <Link href="/research" className="bg-vels-blue text-white hover:bg-vels-navy px-5 py-2.5 rounded-lg font-bold text-xs transition-colors">
                  Explore Research Projects
                </Link>
                <a href="#" className="border border-vels-blue/20 hover:border-vels-gold text-vels-blue px-5 py-2.5 rounded-lg font-bold text-xs transition-colors">
                  Incubation Hub
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {achievements.map((ach, i) => (
                <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-vels-blue/5 flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-vels-gold/10 text-vels-gold flex items-center justify-center shrink-0">
                    <Award size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-vels-blue">{ach.title}</h4>
                    <p className="text-xs text-vels-slate mt-1 leading-relaxed">{ach.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Recruitment Partners */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-widest bg-vels-blue/5 px-3.5 py-1.5 rounded-full">
            Placements
          </span>
          <h2 className="text-3xl font-extrabold text-vels-blue mt-4 font-serif">
            Top Recruiting Partners
          </h2>
          <p className="text-vels-slate text-xs mt-2">Our students get hired by global industry giants with premium packages.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center">
          {['TCS', 'Infosys', 'Accenture', 'Cognizant', 'HCL'].map((company, i) => (
            <div key={i} className="bg-white border border-vels-blue/10 p-6 rounded-xl hover:border-vels-gold hover:shadow-md transition-all text-center group">
              <span className="text-lg font-extrabold text-vels-blue/60 group-hover:text-vels-blue transition-colors tracking-wide">
                {company}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-gradient-to-r from-vels-blue to-vels-navy p-8 md:p-12 rounded-3xl text-center text-white relative overflow-hidden border border-vels-gold/20 shadow-premium">
          <div className="absolute right-0 top-0 w-64 h-64 bg-vels-gold/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="relative max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold font-serif text-white">Your Premium Future Starts Here</h2>
            <p className="text-white/80 text-xs md:text-sm mt-3 leading-relaxed">
              Join a community of scholars, innovators, and leaders. Admissions for the 2026 academic year are filling fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
              <Link href="/admissions" className="bg-vels-gold text-vels-blue hover:bg-yellow-500 px-6 py-3 rounded-lg font-bold text-xs transition-transform active:scale-95 shadow-md">
                Apply Now
              </Link>
              <a href="#" className="bg-white/10 border border-white/20 hover:border-vels-gold px-6 py-3 rounded-lg font-bold text-xs transition-colors">
                Download Brochure
              </a>
              <Link href="/contact" className="border border-white/20 hover:border-white px-6 py-3 rounded-lg font-bold text-xs transition-colors">
                Contact Admissions
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
