"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, LogOut, CheckCircle, Award, BookOpen, Scroll, BookMarked, UserCheck } from "lucide-react";

interface Course {
  code: string;
  name: string;
  studentsCount: number;
}

interface Publication {
  title: string;
  journal: string;
  year: number;
}

interface FacultyRecord {
  facultyId: string;
  name: string;
  designation: string;
  school: string;
  coursesTaught: Course[];
  publications: Publication[];
}

export default function FacultyPortal() {
  const router = useRouter();
  const [user, setUser] = useState<any | null>(null);
  const [record, setRecord] = useState<FacultyRecord | null>(null);
  const [activeTab, setActiveTab] = useState<"attendance" | "marks" | "research">("attendance");

  // Attendance Form State
  const [attForm, setAttForm] = useState({ studentId: "S2023001", subject: "Machine Learning (CSE-302)", conducted: "1", attended: "1" });
  const [attSubmitting, setAttSubmitting] = useState(false);
  const [attSuccess, setAttSuccess] = useState(false);

  // Marks Form State
  const [marksForm, setMarksForm] = useState({ studentId: "S2023001", subject: "Machine Learning (CSE-302)", test1: "20", test2: "20", assignment: "9" });
  const [marksSubmitting, setMarksSubmitting] = useState(false);
  const [marksSuccess, setMarksSuccess] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("vels_user");
    if (!savedUser) {
      router.push("/portal");
      return;
    }
    const parsedUser = JSON.parse(savedUser);
    if (parsedUser.role !== "faculty") {
      router.push("/portal");
      return;
    }
    setUser(parsedUser);

    // Fetch faculty profile details
    fetch(`/api/portal/faculty?facultyId=${parsedUser.linkedId}`)
      .then(res => res.json())
      .then(data => setRecord(data))
      .catch(err => console.error(err));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("vels_user");
    router.push("/portal");
  };

  const handleAttendanceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttSubmitting(true);
    setAttSuccess(false);

    try {
      const res = await fetch("/api/portal/faculty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "attendance",
          ...attForm
        })
      });
      const data = await res.json();
      if (data.success) {
        setAttSuccess(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAttSubmitting(false);
    }
  };

  const handleMarksSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMarksSubmitting(true);
    setMarksSuccess(false);

    try {
      const res = await fetch("/api/portal/faculty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "marks",
          ...marksForm
        })
      });
      const data = await res.json();
      if (data.success) {
        setMarksSuccess(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setMarksSubmitting(false);
    }
  };

  if (!user || !record) {
    return <div className="text-center py-20">Loading dashboard...</div>;
  }

  const tabs = [
    { id: "attendance", label: "Attendance Registry", icon: <UserCheck size={16} /> },
    { id: "marks", label: "Submit Marks", icon: <Award size={16} /> },
    { id: "research", label: "Courses & Publications", icon: <Scroll size={16} /> }
  ];

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Top Header */}
      <section className="bg-vels-blue text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-vels-gold">
              <User size={32} />
            </div>
            <div>
              <span className="text-[10px] bg-vels-gold text-vels-blue font-bold px-2 py-0.5 rounded uppercase tracking-wider">Faculty Console</span>
              <h1 className="text-xl md:text-2xl font-bold mt-1">{record.name}</h1>
              <p className="text-xs text-white/70">{record.designation} | {record.school}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-1 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-lg text-xs font-bold transition-all"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 flex flex-col gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setAttSuccess(false); setMarksSuccess(false); }}
              className={`flex items-center gap-3 p-3.5 rounded-xl text-xs font-bold transition-all border ${
                activeTab === tab.id 
                  ? "bg-vels-blue text-white border-vels-blue" 
                  : "bg-white text-vels-blue border-vels-blue/10 hover:bg-vels-blue/5"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Box */}
        <div className="lg:col-span-3 bg-white p-6 md:p-8 rounded-3xl border border-vels-blue/10 shadow-sm">
          
          {/* Attendance Marker */}
          {activeTab === "attendance" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Log Daily Class Attendance</h3>
              
              {attSuccess && (
                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-xs mb-4 flex gap-2 items-center">
                  <CheckCircle size={16} />
                  <span>Attendance logged successfully in database.</span>
                </div>
              )}

              <form onSubmit={handleAttendanceSubmit} className="flex flex-col gap-4 max-w-lg">
                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Select Subject</label>
                  <select 
                    value={attForm.subject}
                    onChange={(e) => setAttForm({...attForm, subject: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                  >
                    {record.coursesTaught.map(c => (
                      <option key={c.code} value={`${c.name} (${c.code})`}>{c.name} ({c.code})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Student Register Number</label>
                  <input 
                    type="text" 
                    required
                    value={attForm.studentId}
                    onChange={(e) => setAttForm({...attForm, studentId: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                  />
                  <span className="text-[10px] text-vels-slate mt-1 block">Valid register number in system is 'S2023001'.</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Conducted Hours</label>
                    <input 
                      type="number" 
                      required
                      min={1}
                      max={10}
                      value={attForm.conducted}
                      onChange={(e) => setAttForm({...attForm, conducted: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Attended Hours</label>
                    <input 
                      type="number" 
                      required
                      min={0}
                      max={10}
                      value={attForm.attended}
                      onChange={(e) => setAttForm({...attForm, attended: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={attSubmitting}
                  className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold py-2.5 rounded-lg mt-2 transition-colors disabled:opacity-50"
                >
                  {attSubmitting ? "Logging..." : "Log Attendance"}
                </button>
              </form>
            </div>
          )}

          {/* Submit CIA Marks */}
          {activeTab === "marks" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Submit Continuous Internal Assessments</h3>
              
              {marksSuccess && (
                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-xs mb-4 flex gap-2 items-center">
                  <CheckCircle size={16} />
                  <span>Internal marks updated successfully in database.</span>
                </div>
              )}

              <form onSubmit={handleMarksSubmit} className="flex flex-col gap-4 max-w-lg">
                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Select Subject</label>
                  <select 
                    value={marksForm.subject}
                    onChange={(e) => setMarksForm({...marksForm, subject: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                  >
                    {record.coursesTaught.map(c => (
                      <option key={c.code} value={`${c.name} (${c.code})`}>{c.name} ({c.code})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Student Register Number</label>
                  <input 
                    type="text" 
                    required
                    value={marksForm.studentId}
                    onChange={(e) => setMarksForm({...marksForm, studentId: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Test 1 (25)</label>
                    <input 
                      type="number" 
                      required
                      min={0}
                      max={25}
                      value={marksForm.test1}
                      onChange={(e) => setMarksForm({...marksForm, test1: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Test 2 (25)</label>
                    <input 
                      type="number" 
                      required
                      min={0}
                      max={25}
                      value={marksForm.test2}
                      onChange={(e) => setMarksForm({...marksForm, test2: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Assignment (10)</label>
                    <input 
                      type="number" 
                      required
                      min={0}
                      max={10}
                      value={marksForm.assignment}
                      onChange={(e) => setMarksForm({...marksForm, assignment: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={marksSubmitting}
                  className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold py-2.5 rounded-lg mt-2 transition-colors disabled:opacity-50"
                >
                  {marksSubmitting ? "Submitting..." : "Submit Internal Grades"}
                </button>
              </form>
            </div>
          )}

          {/* Courses & Research */}
          {activeTab === "research" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Courses taught */}
              <div>
                <h3 className="text-sm font-bold uppercase text-vels-blue tracking-wider border-b pb-2 mb-4 flex items-center gap-1.5">
                  <BookMarked className="text-vels-gold" size={18} />
                  Active Course Enrollments
                </h3>
                <div className="flex flex-col gap-3">
                  {record.coursesTaught.map((c, i) => (
                    <div key={i} className="p-4 border border-vels-blue/5 bg-vels-light/40 rounded-xl text-xs flex justify-between items-center">
                      <div>
                        <p className="font-bold text-vels-blue">{c.name}</p>
                        <p className="text-[10px] text-vels-slate mt-0.5">Code: {c.code}</p>
                      </div>
                      <span className="bg-vels-blue text-vels-gold font-bold px-2.5 py-1 rounded-lg shrink-0">
                        {c.studentsCount} Students
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Research Publications */}
              <div>
                <h3 className="text-sm font-bold uppercase text-vels-blue tracking-wider border-b pb-2 mb-4 flex items-center gap-1.5">
                  <BookOpen className="text-vels-gold" size={18} />
                  Research Publications
                </h3>
                <div className="flex flex-col gap-3">
                  {record.publications.map((pub, i) => (
                    <div key={i} className="p-3.5 border border-vels-blue/5 bg-vels-light/40 rounded-xl text-[11px] leading-relaxed">
                      <p className="font-bold text-vels-blue">"{pub.title}"</p>
                      <p className="text-[10px] text-vels-slate mt-1 italic">{pub.journal} ({pub.year})</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
