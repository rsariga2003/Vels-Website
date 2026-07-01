import React from "react";
import { Award, Briefcase, TrendingUp, Users, CheckCircle2 } from "lucide-react";

export default function PlacementsPage() {
  const stats = [
    { label: "Highest Package", value: "28 LPA", desc: "Offered by Amazon Web Services", icon: <TrendingUp className="text-vels-gold" size={24} /> },
    { label: "Average Package", value: "5.5 LPA", desc: "Across IT, Core Engineering, & MBA", icon: <Award className="text-vels-gold" size={24} /> },
    { label: "Placement Rate", value: "92%", desc: "Of registered students placed in 2025", icon: <CheckCircle2 className="text-vels-gold" size={24} /> },
    { label: "Annual Recruiters", value: "250+", desc: "Visiting MNCs and core companies", icon: <Briefcase className="text-vels-gold" size={24} /> }
  ];

  const trainingModules = [
    { sem: "Semester 3 & 4", title: "Quantitative Aptitude & Logical Reasoning", details: "Foundational aptitude shortcuts, mathematical reasoning, puzzle solving, and data interpretation." },
    { sem: "Semester 5", title: "Technical Coding & DSA Bootcamp", details: "Structured coding mocks, core data structures, algorithms, and SQL databases. Specific tracks for Amazon, TCS Digital, and Zoho." },
    { sem: "Semester 6", title: "Soft Skills, Resume Building & Mock Interviews", details: "Group discussions, business writing, public speaking, elevator pitches, and direct mocks with industry leaders." }
  ];

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Banner */}
      <section className="bg-vels-blue text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-vels-navy to-vels-blue opacity-85"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-wider">Career Cell & Outcomes</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3 font-serif">Placement Records & CDC</h1>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] p-6 rounded-2xl flex items-start gap-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <div className="w-12 h-12 rounded-xl bg-vels-blue/5 flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
              <div>
                <span className="text-xs text-vels-slate font-medium block leading-none">{stat.label}</span>
                <span className="text-2xl font-extrabold text-vels-blue mt-1.5 block leading-none">{stat.value}</span>
                <p className="text-[10px] text-vels-slate mt-2">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Placement Training Programs (CDC) */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <h2 className="text-2xl font-bold text-vels-blue font-serif mb-4 flex items-center gap-2">
              <Briefcase className="text-vels-gold" size={24} />
              Career Development Cell (CDC)
            </h2>
            <p className="text-vels-slate text-xs leading-relaxed mb-6">
              Our Career Development Cell provides mandatory placement training to students starting from their 2nd year. CDC is led by experienced corporate leaders and recruiters, ensuring every student has industry-relevant technical, soft, and aptitude skills.
            </p>

            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-bold uppercase text-vels-blue tracking-wider border-b pb-2 mb-2">
                Structured Placement Training Curriculum
              </h3>
              {trainingModules.map((module, index) => (
                <div key={index} className="border-l-4 border-vels-gold pl-4 py-2 bg-vels-light/35 rounded-r-xl pr-3">
                  <span className="text-[9px] bg-vels-blue text-vels-gold font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    {module.sem}
                  </span>
                  <h4 className="font-bold text-xs md:text-sm text-vels-blue mt-1.5">{module.title}</h4>
                  <p className="text-[11px] text-vels-slate mt-1 leading-normal">{module.details}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Top Recruiters & Placement Partners */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          <div className="bg-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <h3 className="font-serif font-bold text-lg text-vels-blue mb-4 flex items-center gap-1.5 border-b pb-2">
              <Users size={18} className="text-vels-gold" />
              Recruiter Partnerships
            </h3>
            <p className="text-xs text-vels-slate leading-relaxed mb-4">
              Vels University has signed memorandums of understanding (MOUs) with top corporations, offering our final-year students exclusive direct recruitment opportunities.
            </p>

            <div className="space-y-3">
              {[
                { name: "Tata Consultancy Services", role: "Developer, System Engineer", package: "INR 3.6 - 7.2 LPA" },
                { name: "Accenture India", role: "Software Engineer Associate", package: "INR 4.5 - 6.5 LPA" },
                { name: "Cognizant Technology", role: "GenC Developer, Analyst", package: "INR 4.0 - 8.0 LPA" },
                { name: "Infosys Limited", role: "System Engineer, Power Programmer", package: "INR 3.6 - 9.5 LPA" }
              ].map((partner, index) => (
                <div key={index} className="p-3 bg-vels-light/30 border-2 border-b-4 border-r-4 border-vels-blue/40 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] rounded-xl text-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-none">
                  <p className="font-bold text-vels-blue">{partner.name}</p>
                  <p className="text-[10px] text-vels-slate mt-0.5">Role: {partner.role}</p>
                  <p className="text-[9px] font-bold text-vels-gold mt-1">Salary: {partner.package}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
