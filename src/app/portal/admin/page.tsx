"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  User, LogOut, CheckCircle, Award, BookOpen, 
  Trash2, ShieldCheck, Megaphone, Calendar, Send, 
  Layers, PlusCircle, CircleAlert, Users
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any | null>(null);
  
  // Active module tab
  const [activeTab, setActiveTab] = useState<"overview" | "programs" | "news" | "events" | "enquiries" | "applications">("overview");

  // Database lists
  const [programs, setPrograms] = useState<any[]>([]);
  const [news, setNews] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);

  // Form states
  const [progForm, setProgForm] = useState({ name: "", code: "", level: "UG", school: "School of Computing", duration: "4 Years", description: "", eligibility: "", fees: "INR 1,20,000 / Semester" });
  const [newsForm, setNewsForm] = useState({ title: "", category: "Notification", content: "", date: "", isImportant: false });
  const [eventForm, setEventForm] = useState({ title: "", date: "", time: "09:00 AM - 04:00 PM", location: "Main Campus", description: "", category: "Academic" });

  const fetchData = async () => {
    try {
      const [pRes, nRes, eRes, eqRes, apRes] = await Promise.all([
        fetch("/api/cms/programs"),
        fetch("/api/cms/news"),
        fetch("/api/cms/events"),
        fetch("/api/admissions/enquiry"),
        fetch("/api/admissions/apply")
      ]);

      const [pData, nData, eData, eqData, apData] = await Promise.all([
        pRes.json(),
        nRes.json(),
        eRes.json(),
        eqRes.json(),
        apRes.json()
      ]);

      setPrograms(pData);
      setNews(nData);
      setEvents(eData);
      setEnquiries(eqData);
      setApplications(apData);
    } catch (err) {
      console.error("Error loading admin data:", err);
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("vels_user");
    if (!savedUser) {
      router.push("/portal");
      return;
    }
    const parsedUser = JSON.parse(savedUser);
    if (parsedUser.role !== "admin") {
      router.push("/portal");
      return;
    }
    setUser(parsedUser);
    fetchData();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("vels_user");
    router.push("/portal");
  };

  // Programs crud
  const handleAddProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/cms/programs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(progForm)
      });
      if (res.ok) {
        setProgForm({ name: "", code: "", level: "UG", school: "School of Computing", duration: "4 Years", description: "", eligibility: "", fees: "INR 1,20,000 / Semester" });
        fetchData();
        alert("Program added successfully!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProgram = async (id: string) => {
    if (!confirm("Are you sure you want to delete this program?")) return;
    try {
      const res = await fetch(`/api/cms/programs?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // News crud
  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/cms/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newsForm)
      });
      if (res.ok) {
        setNewsForm({ title: "", category: "Notification", content: "", date: "", isImportant: false });
        fetchData();
        alert("News item added successfully!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm("Delete this announcement?")) return;
    try {
      const res = await fetch(`/api/cms/news?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Events crud
  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/cms/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventForm)
      });
      if (res.ok) {
        setEventForm({ title: "", date: "", time: "09:00 AM - 04:00 PM", location: "Main Campus", description: "", category: "Academic" });
        fetchData();
        alert("Event added successfully!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!confirm("Delete this event?")) return;
    try {
      const res = await fetch(`/api/cms/events?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Update enquiry status
  const handleUpdateEnquiryStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admissions/enquiry", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus })
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Update application status
  const handleUpdateApplicationStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admissions/apply", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus })
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return <div className="text-center py-20">Loading Super Admin console...</div>;
  }

  const sidebarLinks = [
    { id: "overview", label: "CMS Overview", icon: <Layers size={16} /> },
    { id: "programs", label: "Manage Programs", icon: <BookOpen size={16} /> },
    { id: "news", label: "Manage News", icon: <Megaphone size={16} /> },
    { id: "events", label: "Manage Events", icon: <Calendar size={16} /> },
    { id: "enquiries", label: "Admissions Enquiries", icon: <Send size={16} /> },
    { id: "applications", label: "Student Applications", icon: <Users size={16} /> }
  ];

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Top Header */}
      <section className="bg-vels-blue text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-vels-gold flex items-center justify-center text-vels-blue font-bold text-xl">
              A
            </div>
            <div>
              <span className="text-[10px] bg-vels-gold text-vels-blue font-bold px-2 py-0.5 rounded uppercase tracking-wider">Super Admin Console</span>
              <h1 className="text-xl md:text-2xl font-bold mt-1">Super Admin Account</h1>
              <p className="text-xs text-white/70">Role-Based ERP & CMS Management System</p>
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
          {sidebarLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveTab(link.id as any)}
              className={`flex items-center gap-3 p-3.5 rounded-xl text-xs font-bold transition-all border ${
                activeTab === link.id 
                  ? "bg-vels-blue text-white border-vels-blue" 
                  : "bg-white text-vels-blue border-vels-blue/10 hover:bg-vels-blue/5"
              }`}
            >
              {link.icon}
              {link.label}
            </button>
          ))}
        </div>

        {/* Content Box */}
        <div className="lg:col-span-3 bg-white p-6 md:p-8 rounded-3xl border border-vels-blue/10 shadow-sm">
          
          {/* Overview Dashboard */}
          {activeTab === "overview" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">CMS System Overview</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-vels-light/50 border border-vels-blue/5 rounded-xl text-center">
                  <BookOpen className="text-vels-gold mx-auto" size={24} />
                  <span className="text-[10px] font-bold text-vels-slate mt-2 block">Total Programs</span>
                  <span className="text-2xl font-extrabold text-vels-blue mt-1 block">{programs.length}</span>
                </div>
                <div className="p-4 bg-vels-light/50 border border-vels-blue/5 rounded-xl text-center">
                  <Megaphone className="text-vels-gold mx-auto" size={24} />
                  <span className="text-[10px] font-bold text-vels-slate mt-2 block">News & Circulars</span>
                  <span className="text-2xl font-extrabold text-vels-blue mt-1 block">{news.length}</span>
                </div>
                <div className="p-4 bg-vels-light/50 border border-vels-blue/5 rounded-xl text-center">
                  <Calendar className="text-vels-gold mx-auto" size={24} />
                  <span className="text-[10px] font-bold text-vels-slate mt-2 block">Events Scheduled</span>
                  <span className="text-2xl font-extrabold text-vels-blue mt-1 block">{events.length}</span>
                </div>
                <div className="p-4 bg-vels-light/50 border border-vels-blue/5 rounded-xl text-center">
                  <Send className="text-vels-gold mx-auto" size={24} />
                  <span className="text-[10px] font-bold text-vels-slate mt-2 block">Enquiries Submitted</span>
                  <span className="text-2xl font-extrabold text-vels-blue mt-1 block">{enquiries.length}</span>
                </div>
                <div className="p-4 bg-vels-light/50 border border-vels-blue/5 rounded-xl text-center col-span-2 md:col-span-1">
                  <Users className="text-vels-gold mx-auto" size={24} />
                  <span className="text-[10px] font-bold text-vels-slate mt-2 block">Admissions Applications</span>
                  <span className="text-2xl font-extrabold text-vels-blue mt-1 block">{applications.length}</span>
                </div>
              </div>

              <div className="bg-vels-light border border-vels-blue/10 p-5 rounded-2xl flex gap-3 items-start text-xs text-vels-blue">
                <CheckCircle className="text-vels-gold shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="font-bold">ERP Integration Status: Connected</p>
                  <p className="mt-1 leading-normal text-vels-slate">
                    All CMS configurations updated here are active globally across the public web portal. Local SQLite databases synced with Drizzle Schema models successfully.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Manage Programs */}
          {activeTab === "programs" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Course Curriculum Database</h3>
              
              {/* Form to Add Program */}
              <form onSubmit={handleAddProgram} className="bg-vels-light/35 border border-vels-blue/5 p-5 rounded-2xl mb-8 flex flex-col gap-4">
                <h4 className="font-bold text-xs text-vels-blue flex items-center gap-1.5 uppercase tracking-wider">
                  <PlusCircle size={14} className="text-vels-gold" />
                  Add New Academic Degree
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Program Name</label>
                    <input 
                      type="text" required placeholder="e.g. B.Tech Artificial Intelligence"
                      value={progForm.name}
                      onChange={(e) => setProgForm({...progForm, name: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Course Code</label>
                    <input 
                      type="text" required placeholder="e.g. AI-UG"
                      value={progForm.code}
                      onChange={(e) => setProgForm({...progForm, code: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Study Level</label>
                    <select 
                      value={progForm.level}
                      onChange={(e) => setProgForm({...progForm, level: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    >
                      <option value="UG">Undergraduate (UG)</option>
                      <option value="PG">Postgraduate (PG)</option>
                      <option value="PhD">Doctoral (PhD)</option>
                      <option value="Diploma">Diploma</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">School Affiliation</label>
                    <select 
                      value={progForm.school}
                      onChange={(e) => setProgForm({...progForm, school: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    >
                      <option value="School of Computing">School of Computing</option>
                      <option value="School of Engineering">School of Engineering</option>
                      <option value="School of Management">School of Management</option>
                      <option value="School of Law">School of Law</option>
                      <option value="School of Pharmacy">School of Pharmacy</option>
                      <option value="School of Aviation">School of Aviation</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Duration</label>
                    <input 
                      type="text" required placeholder="e.g. 4 Years"
                      value={progForm.duration}
                      onChange={(e) => setProgForm({...progForm, duration: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Tuition Fees</label>
                  <input 
                    type="text" required placeholder="e.g. INR 1,20,000 / Semester"
                    value={progForm.fees}
                    onChange={(e) => setProgForm({...progForm, fees: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Eligibility Criteria</label>
                  <input 
                    type="text" required placeholder="e.g. 12th standard with math (60%)"
                    value={progForm.eligibility}
                    onChange={(e) => setProgForm({...progForm, eligibility: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Description</label>
                  <textarea 
                    rows={2} required placeholder="Enter brief overview..."
                    value={progForm.description}
                    onChange={(e) => setProgForm({...progForm, description: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold py-2.5 rounded-lg w-fit px-6 align-self-start transition-colors"
                >
                  Create Program
                </button>
              </form>

              {/* Programs List */}
              <div className="flex flex-col gap-3">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-vels-gold mb-1">Current Degrees ({programs.length})</h4>
                {programs.map((p) => (
                  <div key={p.id} className="p-4 border border-vels-blue/10 bg-white rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <span className="text-[8px] bg-vels-blue/5 text-vels-blue font-bold px-2 py-0.5 rounded uppercase tracking-wider">{p.code}</span>
                      <p className="font-bold text-vels-blue mt-1">{p.name}</p>
                      <p className="text-[10px] text-vels-slate">{p.school}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteProgram(p.id)}
                      className="text-vels-crimson hover:bg-red-50 p-2 rounded-lg transition-colors border border-transparent hover:border-red-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Manage News */}
          {activeTab === "news" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Notice Board & Announcements</h3>
              
              {/* Form to Add News */}
              <form onSubmit={handleAddNews} className="bg-vels-light/35 border border-vels-blue/5 p-5 rounded-2xl mb-8 flex flex-col gap-4">
                <h4 className="font-bold text-xs text-vels-blue flex items-center gap-1.5 uppercase tracking-wider">
                  <PlusCircle size={14} className="text-vels-gold" />
                  Post Notice / Circular
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Announcement Title</label>
                    <input 
                      type="text" required placeholder="e.g. End Semester Exam Registration June 2026"
                      value={newsForm.title}
                      onChange={(e) => setNewsForm({...newsForm, title: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Category</label>
                    <select 
                      value={newsForm.category}
                      onChange={(e) => setNewsForm({...newsForm, category: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    >
                      <option value="Notification">Notification</option>
                      <option value="Circular">Circular</option>
                      <option value="Workshop">Workshop</option>
                      <option value="Conference">Conference</option>
                      <option value="Event">Event</option>
                      <option value="Sports">Sports</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    id="isImportant"
                    checked={newsForm.isImportant}
                    onChange={(e) => setNewsForm({...newsForm, isImportant: e.target.checked})}
                    className="rounded border-vels-blue/15 text-vels-blue focus:ring-vels-gold"
                  />
                  <label htmlFor="isImportant" className="text-xs text-vels-blue font-bold">Mark as Important (Adds priority tag on Homepage)</label>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Announcement Body Content</label>
                  <textarea 
                    rows={4} required placeholder="Enter full details..."
                    value={newsForm.content}
                    onChange={(e) => setNewsForm({...newsForm, content: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white resize-none"
                  ></textarea>
                </div>

                <button type="submit" className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold py-2.5 rounded-lg w-fit px-6 transition-colors">
                  Post Announcement
                </button>
              </form>

              {/* News List */}
              <div className="flex flex-col gap-3">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-vels-gold mb-1">Posted Notices</h4>
                {news.map((item) => (
                  <div key={item.id} className="p-4 border border-vels-blue/10 bg-white rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-vels-blue">{item.title}</p>
                      <p className="text-[10px] text-vels-slate mt-0.5">{item.category} | {item.date}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteNews(item.id)}
                      className="text-vels-crimson hover:bg-red-50 p-2 rounded-lg transition-colors border border-transparent hover:border-red-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Manage Events */}
          {activeTab === "events" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Academic & Cultural Events</h3>
              
              {/* Form to Add Event */}
              <form onSubmit={handleAddEvent} className="bg-vels-light/35 border border-vels-blue/5 p-5 rounded-2xl mb-8 flex flex-col gap-4">
                <h4 className="font-bold text-xs text-vels-blue flex items-center gap-1.5 uppercase tracking-wider">
                  <PlusCircle size={14} className="text-vels-gold" />
                  Schedule Calendar Event
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Event Title</label>
                    <input 
                      type="text" required placeholder="e.g. Annual Sports Meet 2026"
                      value={eventForm.title}
                      onChange={(e) => setEventForm({...eventForm, title: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Category</label>
                    <select 
                      value={eventForm.category}
                      onChange={(e) => setEventForm({...eventForm, category: e.target.value as any})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    >
                      <option value="Academic">Academic</option>
                      <option value="Cultural">Cultural</option>
                      <option value="Sports">Sports</option>
                      <option value="Seminar">Seminar</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Date</label>
                    <input 
                      type="date" required
                      value={eventForm.date}
                      onChange={(e) => setEventForm({...eventForm, date: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Time Session</label>
                    <input 
                      type="text" required placeholder="e.g. 09:00 AM - 04:00 PM"
                      value={eventForm.time}
                      onChange={(e) => setEventForm({...eventForm, time: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Venue Location</label>
                    <input 
                      type="text" required placeholder="e.g. University Ground A"
                      value={eventForm.location}
                      onChange={(e) => setEventForm({...eventForm, location: e.target.value})}
                      className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Brief Description</label>
                  <textarea 
                    rows={2} required placeholder="Enter description details..."
                    value={eventForm.description}
                    onChange={(e) => setEventForm({...eventForm, description: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2 focus:outline-none focus:border-vels-gold bg-white resize-none"
                  ></textarea>
                </div>

                <button type="submit" className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold py-2.5 rounded-lg w-fit px-6 transition-colors">
                  Schedule Event
                </button>
              </form>

              {/* Events List */}
              <div className="flex flex-col gap-3">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-vels-gold mb-1">Scheduled Events</h4>
                {events.map((event) => (
                  <div key={event.id} className="p-4 border border-vels-blue/10 bg-white rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-vels-blue">{event.title}</p>
                      <p className="text-[10px] text-vels-slate mt-0.5">Venue: {event.location} | Date: {event.date}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteEvent(event.id)}
                      className="text-vels-crimson hover:bg-red-50 p-2 rounded-lg transition-colors border border-transparent hover:border-red-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Admissions Enquiries */}
          {activeTab === "enquiries" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Admissions Office Enquiries</h3>
              <div className="overflow-x-auto">
                {enquiries.length > 0 ? (
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-vels-blue/10 text-vels-slate">
                        <th className="pb-3 font-semibold">Candidate Info</th>
                        <th className="pb-3 font-semibold">Subject Interest</th>
                        <th className="pb-3 font-semibold">Query Detail</th>
                        <th className="pb-3 font-semibold text-center">Status</th>
                        <th className="pb-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enquiries.map((enq) => (
                        <tr key={enq.id} className="border-b border-vels-blue/5 text-vels-blue align-top">
                          <td className="py-3 pr-2">
                            <p className="font-bold">{enq.name}</p>
                            <p className="text-[9px] text-vels-slate mt-0.5">📧 {enq.email}</p>
                            <p className="text-[9px] text-vels-slate">📞 {enq.phone}</p>
                          </td>
                          <td className="py-3 font-bold pr-2">{enq.programOfInterest}</td>
                          <td className="py-3 text-[11px] text-vels-slate pr-2">{enq.message}</td>
                          <td className="py-3 text-center">
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              enq.status === 'Closed' ? 'bg-green-100 text-green-800' :
                              enq.status === 'Contacted' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {enq.status}
                            </span>
                          </td>
                          <td className="py-3 text-right flex flex-col gap-1 items-end shrink-0">
                            {enq.status === 'New' && (
                              <button 
                                onClick={() => handleUpdateEnquiryStatus(enq.id, 'Contacted')}
                                className="bg-vels-blue text-white text-[9px] font-bold px-2.5 py-1 rounded hover:bg-vels-navy transition-colors shrink-0"
                              >
                                Mark Contacted
                              </button>
                            )}
                            {enq.status !== 'Closed' && (
                              <button 
                                onClick={() => handleUpdateEnquiryStatus(enq.id, 'Closed')}
                                className="border border-green-500 text-green-700 text-[9px] font-bold px-2.5 py-1 rounded hover:bg-green-50 transition-colors shrink-0"
                              >
                                Close Enquiry
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-center py-8 text-vels-slate">No enquiries submitted yet.</p>
                )}
              </div>
            </div>
          )}

          {/* Student Applications Manager */}
          {activeTab === "applications" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Student Admissions Registry</h3>
              <div className="overflow-x-auto">
                {applications.length > 0 ? (
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-vels-blue/10 text-vels-slate">
                        <th className="pb-3 font-semibold">Reference ID</th>
                        <th className="pb-3 font-semibold">Student Candidate</th>
                        <th className="pb-3 font-semibold">Program ID</th>
                        <th className="pb-3 font-semibold text-center">Status</th>
                        <th className="pb-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.map((app) => (
                        <tr key={app.id} className="border-b border-vels-blue/5 text-vels-blue">
                          <td className="py-3 font-mono font-bold">{app.id}</td>
                          <td className="py-3">
                            <p className="font-bold">{app.studentName}</p>
                            <p className="text-[9px] text-vels-slate">📧 {app.email} | 📞 {app.phone}</p>
                          </td>
                          <td className="py-3 font-bold text-vels-gold">{app.programId}</td>
                          <td className="py-3 text-center">
                            <span className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full ${
                              app.status === 'Approved' ? 'bg-green-100 text-green-800' :
                              app.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="py-3 text-right flex gap-1 justify-end">
                            {app.status === 'Submitted' && (
                              <>
                                <button 
                                  onClick={() => handleUpdateApplicationStatus(app.id, 'Approved')}
                                  className="bg-green-600 text-white text-[9px] font-bold px-2 py-1 rounded hover:bg-green-700 transition-colors"
                                >
                                  Approve
                                </button>
                                <button 
                                  onClick={() => handleUpdateApplicationStatus(app.id, 'Rejected')}
                                  className="bg-vels-crimson text-white text-[9px] font-bold px-2 py-1 rounded hover:bg-red-800 transition-colors"
                                >
                                  Reject
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-center py-8 text-vels-slate">No online applications submitted yet.</p>
                )}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
