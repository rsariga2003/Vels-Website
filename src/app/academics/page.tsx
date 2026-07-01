"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, GraduationCap, ChevronRight, HardDrive, Download, Calendar } from "lucide-react";

export default function AcademicsPage() {
  const departments = [
    {
      name: "School of Computing",
      desc: "Department of Computer Science & Engineering, Information Technology, and Computer Applications. Highly focused on active learning in generative artificial intelligence, systems infrastructure, and cryptography.",
      programs: ["B.Tech Computer Science & Engineering", "B.Tech Information Technology", "M.Tech CSE", "PhD Computer Science"],
      labs: ["AI & Machine Learning Lab", "Cloud Computing Sandbox", "Advanced Networking & IoT Lab"],
      syllabusName: "Computing_Syllabus_2026.pdf"
    },
    {
      name: "School of Engineering",
      desc: "Houses the Departments of Electronics & Communication, Mechanical, Civil, and Electrical Engineering. Prepares students for advanced hardware-software codesign and CAD manufacturing.",
      programs: ["B.Tech Electronics & Communication", "B.Tech Mechanical Engineering"],
      labs: ["VLSI Design Center", "Robotics & Automation Arena", "Fluid Mechanics Lab"],
      syllabusName: "Engineering_Syllabus_2026.pdf"
    },
    {
      name: "School of Management",
      desc: "Delivering world-class business leadership, finance, and marketing knowledge. Integrated with case-study based pedagogy and real industry internships.",
      programs: ["Master of Business Administration (MBA)", "Bachelor of Business Administration (BBA)"],
      labs: ["Financial Analysis Terminal", "Business Case Study Room"],
      syllabusName: "Management_Syllabus_2026.pdf"
    },
    {
      name: "School of Law",
      desc: "Approved by the Bar Council of India, providing high-quality judicial, litigation, and constitutional law foundations.",
      programs: ["B.A. LL.B. (Hons.) 5 Years Integrated"],
      labs: ["Moot Court Hall", "Legal Aid Clinic"],
      syllabusName: "Law_Syllabus_2026.pdf"
    },
    {
      name: "School of Pharmacy",
      desc: "Leading center for pharmaceutical chemistry, drug design, pharmacology, and formulation technology.",
      programs: ["Bachelor of Pharmacy (B.Pharm)"],
      labs: ["Pharmaceutics Lab", "Pharmaceutical Chemistry Lab"],
      syllabusName: "Pharmacy_Syllabus_2026.pdf"
    },
    {
      name: "School of Aviation",
      desc: "Focusing on aerospace engineering, aerodynamics, flight logistics, and pilot license academic syllabus.",
      programs: ["B.Sc. Aviation"],
      labs: ["Flight Simulation Studio", "Aviation Cockpit Trainer"],
      syllabusName: "Aviation_Syllabus_2026.pdf"
    }
  ];

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Banner */}
      <section className="bg-vels-blue text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-vels-navy to-vels-blue opacity-85"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-wider">Schools & Departments</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3 font-serif">Academic Programs & Departments</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Main content - Schools */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          <div className="flex flex-col gap-6">
            {departments.map((dept, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                <div className="flex justify-between items-start flex-wrap gap-4 border-b border-vels-blue/5 pb-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-vels-blue font-serif">{dept.name}</h3>
                    <p className="text-vels-slate text-xs mt-1">Academics, Laboratories, & Syllabi</p>
                  </div>
                  <a 
                    href={`/public/syllabi/${dept.syllabusName}`}
                    download
                    className="flex items-center gap-1.5 bg-vels-blue/5 hover:bg-vels-gold/20 text-vels-blue border border-vels-blue/10 rounded-lg px-3 py-1.5 text-xs font-bold transition-all shrink-0"
                    onClick={(e) => { e.preventDefault(); alert(`Downloading syllabus: ${dept.syllabusName} (Mock File)`); }}
                  >
                    <Download size={14} />
                    <span>Syllabus</span>
                  </a>
                </div>

                <p className="text-vels-slate text-xs leading-relaxed mb-6">
                  {dept.desc}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Offered courses */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-vels-gold tracking-wider mb-3 flex items-center gap-1.5">
                      <GraduationCap size={16} />
                      Programs Offered
                    </h4>
                    <ul className="space-y-1.5 text-xs text-vels-blue font-medium">
                      {dept.programs.map((prog, index) => (
                        <li key={index} className="flex gap-2 items-center">
                          <ChevronRight size={12} className="text-vels-gold shrink-0" />
                          <span>{prog}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Labs */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-vels-gold tracking-wider mb-3 flex items-center gap-1.5">
                      <HardDrive size={16} />
                      Laboratory Infrastructure
                    </h4>
                    <ul className="space-y-1.5 text-xs text-vels-slate font-medium">
                      {dept.labs.map((lab, index) => (
                        <li key={index} className="flex gap-2 items-center">
                          <span className="w-1.5 h-1.5 bg-vels-blue rounded-full shrink-0"></span>
                          <span>{lab}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Side Panel: Calendar & Quick Resources */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Academic Calendar */}
          <div className="bg-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <h3 className="font-serif font-bold text-lg text-vels-blue mb-4 flex items-center gap-1.5 border-b pb-2">
              <Calendar className="text-vels-gold" size={18} />
              Academic Calendar 2026
            </h3>
            <ul className="space-y-4 text-xs text-vels-slate">
              <li className="flex gap-3">
                <span className="text-vels-gold font-bold">●</span>
                <div>
                  <p className="font-bold text-vels-blue">June 15, 2026</p>
                  <p className="mt-0.5">Commencement of Odd Semester classes (UG & PG).</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-vels-gold font-bold">●</span>
                <div>
                  <p className="font-bold text-vels-blue">July 20-25, 2026</p>
                  <p className="mt-0.5">First Internal Assessment tests scheduled.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-vels-gold font-bold">●</span>
                <div>
                  <p className="font-bold text-vels-blue">August 28, 2026</p>
                  <p className="mt-0.5">Second Internal Assessment tests scheduled.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-vels-gold font-bold">●</span>
                <div>
                  <p className="font-bold text-vels-blue">October 12, 2026</p>
                  <p className="mt-0.5">End Semester theory examinations begin.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links Card */}
          <div className="bg-vels-blue text-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-gold/70 hover:border-vels-blue hover:shadow-[6px_6px_0_0_#0F172A] transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <h3 className="font-serif font-bold text-lg text-vels-gold mb-3">Academic Guidelines</h3>
            <p className="text-[11px] text-white/70 leading-relaxed mb-4">
              All academic regulations, syllabus frameworks, and credit system details are structured in alignment with UGC and AICTE model curriculums.
            </p>
            <Link 
              href="/admissions#program-finder"
              className="block text-center bg-vels-gold text-vels-blue hover:bg-yellow-500 py-2.5 rounded-lg text-xs font-bold transition-all"
            >
              Search Programs Finder
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
