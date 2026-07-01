"use client";

import React, { useState, useEffect } from "react";
import { Search, Filter, BookOpen, Clock, BadgeDollarSign, Sparkles, Send, ShieldAlert } from "lucide-react";

interface Program {
  id: string;
  name: string;
  code: string;
  level: string;
  school: string;
  duration: string;
  description: string;
  eligibility: string;
  fees: string;
}

export default function AdmissionsPage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filter state
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All");
  const [school, setSchool] = useState("All");

  // Enquiry Form state
  const [enqForm, setEnqForm] = useState({ name: "", email: "", phone: "", programOfInterest: "", message: "" });
  const [enqSubmitting, setEnqSubmitting] = useState(false);
  const [enqSuccess, setEnqSuccess] = useState<string | null>(null);

  // Status Tracking state
  const [trackEmail, setTrackEmail] = useState("");
  const [trackResults, setTrackResults] = useState<any[] | null>(null);
  const [trackingLoading, setTrackingLoading] = useState(false);

  // Fetch programs from API
  useEffect(() => {
    fetch("/api/cms/programs")
      .then(res => res.json())
      .then(data => {
        setPrograms(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching programs:", err);
        setLoading(false);
      });
  }, []);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnqSubmitting(true);
    setEnqSuccess(null);

    try {
      const res = await fetch("/api/admissions/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enqForm)
      });
      const data = await res.json();
      if (data.success) {
        setEnqSuccess(data.enquiry.id);
        setEnqForm({ name: "", email: "", phone: "", programOfInterest: "", message: "" });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setEnqSubmitting(false);
    }
  };

  const handleTrackStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackEmail.trim()) return;

    setTrackingLoading(true);
    setTrackResults(null);

    try {
      const res = await fetch(`/api/admissions/apply?email=${trackEmail}`);
      const data = await res.json();
      setTrackResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setTrackingLoading(false);
    }
  };

  // Filter programs based on inputs
  const filteredPrograms = programs.filter(p => {
    const searchLower = search.trim().toLowerCase();
    const matchesSearch = !searchLower || 
                          p.name.toLowerCase().includes(searchLower) || 
                          p.code.toLowerCase().includes(searchLower) ||
                          p.school.toLowerCase().includes(searchLower) ||
                          p.level.toLowerCase().includes(searchLower);
                          
    const matchesLevel = !level || level === "All" || p.level.trim().toLowerCase() === level.trim().toLowerCase();
    const matchesSchool = !school || school === "All" || p.school.trim().toLowerCase() === school.trim().toLowerCase();

    return matchesSearch && matchesLevel && matchesSchool;
  });

  const uniqueSchools = Array.from(new Set(programs.map(p => p.school).filter(Boolean))).sort();

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Banner */}
      <section className="bg-vels-blue text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-vels-navy to-vels-blue opacity-85"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-wider">Academic Year 2026</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3 font-serif">Vels Admissions Center</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left Side: Program Finder */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          <div id="program-finder" className="bg-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <h2 className="text-2xl font-bold text-vels-blue font-serif mb-4 flex items-center gap-2">
              <BookOpen className="text-vels-gold" size={24} />
              Interactive Program Finder
            </h2>
            <p className="text-vels-slate text-xs mb-6">
              Search and filter across our 100+ UG, PG, PhD, and Diploma programs to find your best-fitting career track.
            </p>

            {/* Controls */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Search */}
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Search by program name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full text-xs border border-vels-blue/40 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-vels-gold"
                />
                <Search className="absolute left-3 top-3 text-vels-slate" size={14} />
              </div>

              {/* Study Level Filter */}
              <div>
                <select 
                  value={level} 
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full text-xs border border-vels-blue/40 rounded-xl px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                >
                  <option value="All">All Study Levels</option>
                  <option value="UG">Undergraduate (UG)</option>
                  <option value="PG">Postgraduate (PG)</option>
                  <option value="PhD">Doctoral (PhD)</option>
                  <option value="Diploma">Diploma Courses</option>
                </select>
              </div>

              {/* School Filter */}
              <div>
                <select 
                  value={school} 
                  onChange={(e) => setSchool(e.target.value)}
                  className="w-full text-xs border border-vels-blue/40 rounded-xl px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                >
                  <option value="All">All Schools</option>
                  {uniqueSchools.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* List */}
            {loading ? (
              <div className="text-center py-12">Loading programs...</div>
            ) : filteredPrograms.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {filteredPrograms.map((p) => (
                  <div key={p.id} className="border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] p-5 rounded-2xl bg-vels-light/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <span className="text-[9px] bg-vels-blue text-vels-gold font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                          {p.level} • {p.code}
                        </span>
                        <h4 className="font-bold text-sm md:text-base text-vels-blue mt-1.5">{p.name}</h4>
                        <p className="text-[10px] text-vels-slate font-medium">{p.school}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-extrabold text-vels-gold">{p.fees}</span>
                      </div>
                    </div>

                    <p className="text-vels-slate text-xs mt-3 leading-relaxed border-t border-vels-blue/5 pt-3">
                      {p.description}
                    </p>

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white p-3 rounded-xl border-2 border-b-4 border-r-4 border-vels-blue/40 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B]">
                      <div className="flex gap-2 items-center text-vels-blue">
                        <Clock size={14} className="text-vels-gold shrink-0" />
                        <span><strong>Duration:</strong> {p.duration}</span>
                      </div>
                      <div className="flex gap-2 items-start text-vels-blue">
                        <BookOpen size={14} className="text-vels-gold shrink-0 mt-0.5" />
                        <span className="leading-tight"><strong>Eligibility:</strong> {p.eligibility}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-vels-slate text-xs border border-dashed rounded-2xl">
                No programs found matching the filters.
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Enquiry Form & Tracking */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Enquiry Form */}
          <div className="bg-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <h3 className="font-serif font-bold text-lg text-vels-blue mb-4 flex items-center gap-1.5 border-b pb-2">
              <Send size={18} className="text-vels-gold" />
              Admission Enquiry Form
            </h3>
            
            {enqSuccess ? (
              <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-xs mb-4">
                <p className="font-bold">Thank you for your enquiry!</p>
                <p className="mt-1">Our counsellor will reach out shortly. Reference ID: <strong className="font-mono text-vels-blue">{enqSuccess}</strong></p>
                <button 
                  onClick={() => setEnqSuccess(null)}
                  className="mt-3 text-[10px] font-bold text-vels-blue underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="flex flex-col gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={enqForm.name}
                    onChange={(e) => setEnqForm({...enqForm, name: e.target.value})}
                    className="w-full text-xs border border-vels-blue/40 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Email</label>
                    <input 
                      type="email" 
                      required
                      value={enqForm.email}
                      onChange={(e) => setEnqForm({...enqForm, email: e.target.value})}
                      className="w-full text-xs border border-vels-blue/40 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Phone</label>
                    <input 
                      type="tel" 
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      placeholder="10-digit number"
                      value={enqForm.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        if (val.length <= 10) {
                          setEnqForm({...enqForm, phone: val});
                        }
                      }}
                      className="w-full text-xs border border-vels-blue/40 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Program of Interest</label>
                  <select 
                    required
                    value={enqForm.programOfInterest}
                    onChange={(e) => setEnqForm({...enqForm, programOfInterest: e.target.value})}
                    className="w-full text-xs border border-vels-blue/40 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                  >
                    <option value="">Select a Program</option>
                    {programs.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Message</label>
                  <textarea 
                    rows={3}
                    value={enqForm.message}
                    onChange={(e) => setEnqForm({...enqForm, message: e.target.value})}
                    className="w-full text-xs border border-vels-blue/40 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={enqSubmitting}
                  className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold py-2.5 rounded-lg mt-2 transition-colors disabled:opacity-50"
                >
                  {enqSubmitting ? "Submitting..." : "Submit Enquiry"}
                </button>
              </form>
            )}
          </div>

          {/* Application Tracking */}
          <div className="bg-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <h3 className="font-serif font-bold text-lg text-vels-blue mb-4 flex items-center gap-1.5 border-b pb-2">
              <BadgeDollarSign size={18} className="text-vels-gold" />
              Application Tracker
            </h3>
            <p className="text-[11px] text-vels-slate mb-4">
              Enter your email address to check the registration status of your Vels application.
            </p>
            <form onSubmit={handleTrackStatus} className="flex gap-2">
              <input 
                type="email" 
                placeholder="registered.email@example.com"
                required
                value={trackEmail}
                onChange={(e) => setTrackEmail(e.target.value)}
                className="w-full text-xs border border-vels-blue/40 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold"
              />
              <button 
                type="submit"
                className="bg-vels-gold text-vels-blue hover:bg-yellow-500 text-xs font-bold px-4 rounded-lg shrink-0"
              >
                Track
              </button>
            </form>

            {/* Results display */}
            {trackingLoading && (
              <p className="text-xs text-vels-slate mt-4">Checking status...</p>
            )}

            {trackResults !== null && (
              <div className="mt-4 pt-4 border-t border-vels-blue/5">
                {trackResults.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {trackResults.map((app) => (
                      <div key={app.id} className="p-3 bg-vels-blue/5 rounded-xl border-2 border-b-4 border-r-4 border-vels-blue/40 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] flex justify-between items-center">
                        <div>
                          <p className="text-xs font-bold text-vels-blue">{app.studentName}</p>
                          <p className="text-[10px] text-vels-slate mt-0.5">Reference ID: {app.id}</p>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          app.status === 'Approved' ? 'bg-green-100 text-green-800' :
                          app.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex gap-2 items-start text-xs text-vels-crimson bg-red-50 border border-red-100 p-3 rounded-lg">
                    <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                    <p>No application found with this email. To submit a fresh application, contact admissions or fill out the enquiry form above.</p>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
