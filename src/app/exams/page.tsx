"use client";

import React, { useState } from "react";
import { FileText, Printer, Award, ShieldAlert, CheckCircle } from "lucide-react";

export default function ExamsPage() {
  // Hall Ticket States
  const [htRegNo, setHtRegNo] = useState("");
  const [hallTicket, setHallTicket] = useState<any | null>(null);
  const [htError, setHtError] = useState<string | null>(null);

  // Results States
  const [resRegNo, setResRegNo] = useState("");
  const [results, setResults] = useState<any | null>(null);
  const [resError, setResError] = useState<string | null>(null);

  const handleGenerateHallTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setHtError(null);
    setHallTicket(null);

    // Mock search matching the seeded student ID
    if (htRegNo.trim().toUpperCase() === "S2023001") {
      setHallTicket({
        regNo: "S2023001",
        name: "Amit Sharma",
        program: "B.Tech Computer Science & Engineering",
        center: "Main Campus Block C, Hall A",
        exams: [
          { code: "CSE-301", subject: "Software Engineering", date: "2026-06-25", session: "FN (09:30 AM - 12:30 PM)" },
          { code: "CSE-302", subject: "Machine Learning", date: "2026-06-26", session: "FN (09:30 AM - 12:30 PM)" },
          { code: "CSE-303", subject: "Compiler Design", date: "2026-06-29", session: "FN (09:30 AM - 12:30 PM)" },
          { code: "CSE-304", subject: "Computer Networks", date: "2026-06-30", session: "FN (09:30 AM - 12:30 PM)" }
        ]
      });
    } else {
      setHtError("Register number not found. Try 'S2023001' for demonstration.");
    }
  };

  const handleCheckResults = (e: React.FormEvent) => {
    e.preventDefault();
    setResError(null);
    setResults(null);

    if (resRegNo.trim().toUpperCase() === "S2023001") {
      setResults({
        regNo: "S2023001",
        name: "Amit Sharma",
        program: "B.Tech CSE - 6th Semester",
        gpa: "8.65 / 10.00",
        grades: [
          { code: "CSE-301", subject: "Software Engineering", internal: 55, external: 32, total: 87, grade: "A+" },
          { code: "CSE-302", subject: "Machine Learning", internal: 49, external: 35, total: 84, grade: "A" },
          { code: "CSE-303", subject: "Compiler Design", internal: 47, external: 38, total: 85, grade: "A" },
          { code: "CSE-304", subject: "Computer Networks", internal: 54, external: 34, total: 88, grade: "A+" }
        ]
      });
    } else {
      setResError("Register number not found. Try 'S2023001' for demonstration.");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Banner */}
      <section className="bg-vels-blue text-white py-16 relative overflow-hidden print:hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-vels-navy to-vels-blue opacity-85"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-wider">Office of Controller of Examinations</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3 font-serif">Examinations Center</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Side: Hall Ticket Generator */}
        <div className="bg-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none print:border-none print:shadow-none print:p-0">
          <h2 className="text-2xl font-bold text-vels-blue font-serif mb-4 flex items-center gap-2 print:hidden">
            <FileText className="text-vels-gold" size={24} />
            Hall Ticket Download
          </h2>
          <p className="text-vels-slate text-xs mb-6 print:hidden">
            Enter your student register number below to load and print your examination hall ticket.
          </p>

          <form onSubmit={handleGenerateHallTicket} className="flex gap-2 mb-6 print:hidden">
            <input 
              type="text" 
              placeholder="Enter Register No. (e.g. S2023001)"
              required
              value={htRegNo}
              onChange={(e) => setHtRegNo(e.target.value)}
              className="w-full text-xs border border-vels-blue/40 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
            />
            <button 
              type="submit"
              className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold px-5 rounded-lg shrink-0"
            >
              Generate
            </button>
          </form>

          {htError && (
            <div className="flex gap-2 items-start text-xs text-vels-crimson bg-red-50 border border-red-100 p-3 rounded-lg print:hidden">
              <ShieldAlert size={16} className="shrink-0 mt-0.5" />
              <p>{htError}</p>
            </div>
          )}

          {hallTicket && (
            <div className="bg-vels-light/40 border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] p-6 rounded-2xl relative mt-4">
              <div className="flex justify-between items-start border-b border-vels-blue/10 pb-4 mb-4">
                <div>
                  <h3 className="text-md font-extrabold text-vels-blue uppercase">VELS UNIVERSITY</h3>
                  <p className="text-[10px] text-vels-slate font-bold uppercase tracking-wider mt-0.5">End-Semester Examinations Hall Ticket</p>
                </div>
                <button 
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 bg-vels-blue text-white hover:bg-vels-navy px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all shrink-0 print:hidden"
                >
                  <Printer size={12} />
                  <span>Print Ticket</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs text-vels-blue mb-6">
                <div>
                  <p className="text-white/0 text-[9px] uppercase font-bold text-vels-slate">Student Name</p>
                  <p className="font-bold">{hallTicket.name}</p>
                </div>
                <div>
                  <p className="text-white/0 text-[9px] uppercase font-bold text-vels-slate">Register Number</p>
                  <p className="font-bold">{hallTicket.regNo}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-white/0 text-[9px] uppercase font-bold text-vels-slate">Degree & Course</p>
                  <p className="font-bold">{hallTicket.program}</p>
                </div>
                <div className="col-span-2 border-t border-vels-blue/5 pt-2.5">
                  <p className="text-white/0 text-[9px] uppercase font-bold text-vels-slate">Examination Center</p>
                  <p className="font-bold text-vels-crimson">{hallTicket.center}</p>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-vels-gold mb-3 border-b border-vels-blue/5 pb-1">Exam Schedules</h4>
                <div className="flex flex-col gap-2.5">
                  {hallTicket.exams.map((ex: any, idx: number) => (
                    <div key={idx} className="flex justify-between items-center bg-white p-3 rounded-lg border-2 border-b-4 border-r-4 border-vels-blue/40 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] text-[11px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-none">
                      <div>
                        <span className="font-bold text-vels-blue">{ex.code} - {ex.subject}</span>
                        <p className="text-[9px] text-vels-slate mt-0.5">Session: {ex.session}</p>
                      </div>
                      <span className="bg-vels-blue/5 text-vels-blue font-bold px-2 py-0.5 rounded text-[10px] shrink-0">{ex.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Results Checker */}
        <div className="bg-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none print:hidden">
          <h2 className="text-2xl font-bold text-vels-blue font-serif mb-4 flex items-center gap-2">
            <Award className="text-vels-gold" size={24} />
            Academic Results Portal
          </h2>
          <p className="text-vels-slate text-xs mb-6">
            Check your current semester internal and external exam grades.
          </p>

          <form onSubmit={handleCheckResults} className="flex gap-2 mb-6">
            <input 
              type="text" 
              placeholder="Enter Register No. (e.g. S2023001)"
              required
              value={resRegNo}
              onChange={(e) => setResRegNo(e.target.value)}
              className="w-full text-xs border border-vels-blue/40 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
            />
            <button 
              type="submit"
              className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold px-5 rounded-lg shrink-0"
            >
              Check
            </button>
          </form>

          {resError && (
            <div className="flex gap-2 items-start text-xs text-vels-crimson bg-red-50 border border-red-100 p-3 rounded-lg">
              <ShieldAlert size={16} className="shrink-0 mt-0.5" />
              <p>{resError}</p>
            </div>
          )}

          {results && (
            <div className="bg-vels-light/40 border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] p-6 rounded-2xl mt-4">
              <div className="flex justify-between items-center border-b border-vels-blue/10 pb-4 mb-4">
                <div>
                  <h3 className="text-sm font-extrabold text-vels-blue">{results.name}</h3>
                  <p className="text-[10px] text-vels-slate mt-0.5">{results.program}</p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase font-bold text-vels-slate">Cumulative GPA</span>
                  <span className="text-sm font-extrabold text-vels-gold block">{results.gpa}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-vels-blue mb-1">Subject Grades</h4>
                {results.grades.map((g: any, idx: number) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border-2 border-b-4 border-r-4 border-vels-blue/40 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] flex justify-between items-center text-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-none">
                    <div>
                      <p className="font-bold text-vels-blue">{g.code} - {g.subject}</p>
                      <p className="text-[9px] text-vels-slate mt-0.5">Int: {g.internal}/60 | Ext: {g.external}/40 | Total: {g.total}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-vels-blue/5 text-vels-blue flex items-center justify-center font-bold text-xs shrink-0">{g.grade}</span>
                      <CheckCircle className="text-green-600 shrink-0" size={14} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
