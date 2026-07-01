"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Building2, FileText, Briefcase, MapPin, Phone, Mail, CheckCircle, 
  ArrowRight, ChevronDown, Award, Star, Clock, Users, Compass, 
  Building, Dumbbell, Send, BookOpen, Calendar, HelpCircle, ShieldCheck
} from "lucide-react";

export default function NandanamCampus() {
  const [activeSection, setActiveSection] = useState("hero");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [activeServiceTab, setActiveServiceTab] = useState("all");
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    programOfInterest: "Admissions Guidance",
    message: ""
  });

  const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "announcements", label: "News" },
    { id: "admissions", label: "Admissions Support" },
    { id: "facilities", label: "Facilities" },
    { id: "reviews", label: "Reviews" },
    { id: "faqs", label: "FAQs" },
    { id: "contact", label: "Contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (isAtBottom) {
        setActiveSection("contact");
        return;
      }
      const scrollPos = window.scrollY + 150;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingEnquiry(true);
    try {
      const res = await fetch("/api/admissions/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiryForm)
      });
      if (res.ok) {
        setEnquirySuccess(true);
        setEnquiryForm({
          name: "",
          email: "",
          phone: "",
          programOfInterest: "Admissions Guidance",
          message: ""
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  const services = [
    { name: "Admissions Guidance", category: "Academic", desc: "One-stop application verification, eligibility screening, and offline seat allocations.", icon: <Users size={20} /> },
    { name: "Academic Administration", category: "Core", desc: "Coordination of syllabus verification, course updates, and university certificates.", icon: <Building2 size={20} /> },
    { name: "International Relations", category: "Global", desc: "Managing international student desk, student exchange programs, and foreign university tie-ups.", icon: <Compass size={20} /> },
    { name: "Scholarships Helpdesk", category: "Core", desc: "Processing state quotas, sport merit benefits, and academic fee concession waivers.", icon: <Award size={20} /> },
    { name: "Student Support Services", category: "Core", desc: "Grievance cells, ID cards registry, bus pass issuance, and hostel booking allocations.", icon: <ShieldCheck size={20} /> },
    { name: "Placement Coordination", category: "Corporate", desc: "Centralized corporate alliance cell coordinating placements and internships.", icon: <Briefcase size={20} /> },
    { name: "Research Support & Grants", category: "Global", desc: "Facilitating DST research projects, patents filing, and doctoral fellowships guidance.", icon: <FileText size={20} /> },
    { name: "Examination Control Cell", category: "Core", desc: "Central exams scheduling, hall ticket generation, and university results publication.", icon: <HelpCircle size={20} /> }
  ];

  const facilities = [
    { name: "Executive Conference Hall", desc: "Equipped with advanced visual setups for board meetings and international collaboration panels." },
    { name: "Corporate Meeting Rooms", desc: "Private meeting rooms for student counseling, corporate interviews, and academic reviews." },
    { name: "Training & Incubation Centre", desc: "Space for student training sessions, recruiter meetings, and resume build bootcamps." },
    { name: "Fully Digitized Offices", desc: "Automated student file management ensuring swift certificate generation and verify processes." },
    { name: "Executive Reception", desc: "Helpdesk for student parents and foreign visitors, routing queries to corresponding desks." },
    { name: "Central Student Help Desk", desc: "Bilingual helpdesk for quick resolution of marks sheets, transport, or fee payment issues." }
  ];

  const news = [
    { title: "Academic Calendar 2026-27 Released", date: "2026-06-28", desc: "Detailed schedule for odd semesters, cultural activities, and university exams is active online." },
    { title: "International Student Registrations Open", date: "2026-06-25", desc: "Admission desk is now accepting application submissions for overseas students for medical and engineering." },
    { title: "Vels Scholarship Scheme 2026 Launch", date: "2026-06-22", desc: "Applications are invited for merit scholarships. Eligible students can apply at the Nandanam front desk." }
  ];

  const faqs = [
    { q: "Where is the Nandanam Campus located?", a: "The campus is situated on the main road in Nandanam, Chennai, making it easily accessible via the Nandanam Metro Station and local city bus lines." },
    { q: "Can I submit my admission application form offline at Nandanam?", a: "Yes. The central admissions desk at Nandanam accepts offline application forms, verifies copies of certificates, and updates status in the database." },
    { q: "Who should I contact for student exchange queries?", a: "You can visit the International Relations desk at the Nandanam campus, or email globaldesk@velsuniv.ac.in." },
    { q: "How are scholarship approvals processed?", a: "Once you submit academic and income documents at the scholarship desk, the university board verifies eligibility and applies the fee discount." },
    { q: "Can I collect my degree certificate from Nandanam?", a: "Yes. Candidates can coordinate with the Examination Control Cell at Nandanam to pick up verified transcripts and certificates." },
    { q: "Is transport guidance provided here?", a: "Yes. Bus route allocation and bus pass issuance desk is fully operational at the Nandanam Student Services wing." }
  ];

  const reviews = [
    { name: "Arun Swaminathan", role: "MBA Scholar (Alumnus)", text: "Visiting the Nandanam admissions desk was a pleasant experience. The counsellors explained the program choices, fee structures, and scholarship options clearly.", rating: 5 },
    { name: "Meenakshi Sundaram", role: "Parent of B.Tech CSE Student", text: "The student services cell at Nandanam is extremely efficient. We got our daughter's hostel allocation and bus pass processed in less than an hour.", rating: 5 }
  ];

  return (
    <div className="bg-[#F8FAFC] pb-16 font-sans">
      {/* Sub-Navigation Bar */}
      <div className="sticky top-0 z-30 bg-blue-900 text-white shadow-md scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-12 gap-4 text-[10px] md:text-xs font-bold uppercase tracking-wider">
          <div className="flex items-center overflow-x-auto scrollbar-none py-1 min-w-0 flex-1 mr-4">
            <div className="flex gap-5 md:gap-7 lg:gap-8">
              {sections.map((sec) => (
                <button 
                  key={sec.id}
                  onClick={() => handleScrollTo(sec.id)}
                  className={`transition-all py-1 border-b-2 hover:text-vels-gold ${
                    activeSection === sec.id ? "border-vels-gold text-vels-gold font-black scale-102" : "border-transparent text-white/80"
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2 shrink-0 items-center">
            <Link 
              href="/" 
              className="inline-flex items-center gap-1 bg-vels-gold hover:bg-yellow-500 text-vels-blue px-2.5 py-1 rounded font-extrabold text-[9px] uppercase transition-all shadow-sm shrink-0"
            >
              ← Back
            </Link>
            <button 
              onClick={() => handleScrollTo("admissions")}
              className="bg-vels-gold text-vels-blue hover:bg-yellow-500 px-3 py-1 rounded text-[9px] uppercase font-extrabold tracking-wide transition-all shadow-sm"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section id="hero" className="relative h-[80vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/65 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200" 
          alt="Nandanam Campus" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-4xl mx-auto text-center px-4 flex flex-col items-center gap-6">
          <span className="inline-flex items-center gap-1 bg-amber-600/30 border border-amber-500/50 text-amber-200 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
            <Building2 size={14} />
            VELS NANDANAM CAMPUS
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif leading-tight">
            Administrative Excellence <br />
            <span className="text-amber-300">& Academic Leadership</span>
          </h1>
          <p className="text-white/85 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
            Supporting student scholars through admissions, academic administration, international collaborations, scholarships, and student support services.
          </p>
          <div className="flex gap-4 mt-2">
            <button 
              onClick={() => handleScrollTo("admissions")}
              className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold px-6 py-3 rounded-xl text-xs transition-transform active:scale-95 shadow-lg"
            >
              Apply Now
            </button>
            <button 
              onClick={() => handleScrollTo("services")}
              className="bg-white/10 hover:bg-white/20 border border-white/20 font-bold px-6 py-3 rounded-xl text-xs transition-all"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider">Introduction</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif">
              The Administrative Heart of Vels University
            </h2>
            <p className="text-vels-slate text-sm leading-relaxed">
              Situated in the key city center of Chennai, the VELS Nandanam Campus serves as the institutional gateway of VISTAS. Designed with dynamic offices, counseling suites, and international desk nodes, this campus manages the admissions coordination, scholarship schemes, exam cell registries, and global university partnerships.
            </p>
            <p className="text-vels-slate text-sm leading-relaxed">
              Our central team ensures students and parents receive seamless help regarding certificates verify, transport bus routes allocation, and fee clearances.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border-2 border-b-4 border-r-4 border-slate-400 hover:border-amber-500 hover:shadow-[6px_6px_0_0_#F59E0B] p-8 rounded-3xl shadow-lg flex flex-col gap-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                <Award size={24} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block">Institutional</span>
                <h4 className="font-bold text-base text-vels-blue leading-none mt-1">Leadership Wing</h4>
              </div>
            </div>
            <p className="text-vels-slate text-xs italic leading-relaxed">
              "We strive to make the administrative transition into Vels University as comfortable as possible for both national and international candidates. Nandanam acts as the bridge connecting academic blocks to student outcomes."
            </p>
            <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-xs text-vels-slate">
              <span>Registrar Office</span>
              <span className="font-bold text-blue-600">VELS University</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-blue-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-amber-300 text-xs font-bold uppercase tracking-wider block">Coordination</span>
              <h2 className="text-3xl font-extrabold font-serif mt-2">Administrative Services</h2>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {["all", "Core", "Global", "Corporate"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveServiceTab(tab)}
                  className={`px-4 py-2 rounded-full transition-all border ${
                    activeServiceTab === tab 
                      ? "bg-amber-500 border-amber-400 text-white shadow-md" 
                      : "bg-white/10 border-white/15 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {tab === "all" ? "All Services" : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {services
              .filter(srv => activeServiceTab === "all" || srv.category === activeServiceTab)
              .map((srv, i) => {
                let img = "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=300"; // default student desk
                if (srv.category === "Core") {
                  img = "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=300";
                } else if (srv.category === "Global") {
                  img = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=300";
                } else if (srv.category === "Corporate") {
                  img = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=300";
                }

                return (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-2xl hover:border-amber-300 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-none flex flex-col justify-between overflow-hidden group shadow-lg">
                    <div className="h-32 w-full overflow-hidden relative">
                      <img src={img} alt={srv.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/90 via-transparent to-transparent"></div>
                      <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center border border-amber-400/50 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 z-10">
                        {srv.icon}
                      </div>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="font-extrabold text-xs md:text-sm text-white group-hover:text-amber-300 transition-colors leading-snug">
                          {srv.name}
                        </h3>
                        <p className="text-white/70 text-[11px] mt-2.5 leading-relaxed">
                          {srv.desc}
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setEnquiryForm(prev => ({ ...prev, programOfInterest: srv.name }));
                          handleScrollTo("admissions");
                        }}
                        className="mt-6 text-[10px] text-amber-300 hover:text-white font-bold flex items-center gap-1 transition-colors self-start uppercase tracking-wider z-10"
                      >
                        <span>Enquire Service</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>

      {/* News & Announcements Section */}
      <section id="announcements" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block font-sans">Updates</span>
          <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
            News & Academic Calendar
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border-2 border-b-4 border-r-4 border-slate-400 hover:border-amber-500 hover:shadow-[6px_6px_0_0_#F59E0B] transition-all duration-300 hover:-translate-y-1 hover:shadow-none flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center text-[10px] font-bold text-amber-600 uppercase mb-4">
                  <span>Announcement</span>
                  <span className="text-vels-slate flex items-center gap-1 font-medium"><Clock size={10} /> {item.date}</span>
                </div>
                <h4 className="font-bold text-sm text-vels-blue leading-snug">{item.title}</h4>
                <p className="text-vels-slate text-xs mt-3 leading-relaxed">{item.desc}</p>
              </div>
              <a href="#" className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 transition-colors mt-6">
                <span>Read Full Circular</span>
                <ArrowRight size={12} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Admissions Support Section */}
      <section id="admissions" className="py-20 bg-amber-50/30 border-y border-amber-300/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Block */}
          <div className="lg:col-span-6 flex flex-col gap-6 justify-center">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider">Help Desk</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif leading-snug">
              Central Admission Counseling Support
            </h2>
            <p className="text-vels-slate text-xs leading-relaxed">
              Our experienced counselors guide student scholars through choices in engineering, law, pharmacy, and arts, ensuring you understand eligibility terms, class formats, scholarship waivers, and placement statistics before reserving your seat.
            </p>
            
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-bold text-sm">✓</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">Scholarship Allocations</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Submit scholarship credentials for direct verification and concession calculations.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-bold text-sm">✓</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">Hostel & Bus booking</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Get immediate maps routing, bus lines verification, and room availability matrix.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Block */}
          <div className="lg:col-span-6">
            <div className="bg-white border-2 border-b-4 border-r-4 border-slate-400 hover:border-amber-500 hover:shadow-[6px_6px_0_0_#F59E0B] p-8 rounded-3xl shadow-lg relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <div className="absolute right-0 top-0 w-32 h-32 bg-blue-600/5 rounded-full blur-2xl"></div>
              
              <h3 className="font-bold font-serif text-xl text-vels-blue mb-2">Central Admissions Enquiry</h3>
              <p className="text-vels-slate text-xs mb-6">Fill in the form below and our counselling team will reach out to you within 24 hours.</p>

              {enquirySuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center flex flex-col items-center gap-3">
                  <CheckCircle size={40} className="text-emerald-500" />
                  <h4 className="font-bold text-sm">Enquiry Submitted Successfully!</h4>
                  <p className="text-xs text-emerald-700/80 leading-relaxed">
                    Thank you. A VELS admissions counselor will contact you shortly.
                  </p>
                  <button 
                    onClick={() => setEnquirySuccess(false)}
                    className="mt-2 text-xs font-bold text-emerald-600 underline"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Full Name</label>
                    <input 
                      type="text"
                      required
                      value={enquiryForm.name}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-400 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                      placeholder="Enter student name"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Email Address</label>
                      <input 
                        type="email"
                        required
                        value={enquiryForm.email}
                        onChange={(e) => setEnquiryForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-400 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                        placeholder="e.g. name@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Phone Number</label>
                      <input 
                        type="tel"
                        required
                        value={enquiryForm.phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          if (val.length <= 10) {
                            setEnquiryForm(prev => ({ ...prev, phone: val }));
                          }
                        }}
                        className="w-full bg-slate-50 border border-slate-400 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Service Required</label>
                    <select 
                      value={enquiryForm.programOfInterest}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, programOfInterest: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-400 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500 text-vels-blue"
                    >
                      {services.map((s, i) => (
                        <option key={i} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Message / Question</label>
                    <textarea 
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, message: e.target.value }))}
                      rows={3}
                      className="w-full bg-slate-50 border border-slate-400 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                      placeholder="Write your query here..."
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={submittingEnquiry}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3.5 rounded-lg text-xs transition-transform active:scale-98 shadow-md flex items-center justify-center gap-2 mt-2"
                  >
                    {submittingEnquiry ? "Submitting..." : (
                      <>
                        <span>Submit Online Enquiry</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block">Spaces</span>
          <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
            Nandanam Facilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((fac, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border-2 border-b-4 border-r-4 border-amber-300 hover:border-amber-500 hover:shadow-[6px_6px_0_0_#F59E0B] hover:border-amber-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <span className="text-amber-500 font-extrabold text-xs block uppercase tracking-wide mb-2">{fac.name}</span>
              <p className="text-[10px] text-vels-slate leading-relaxed">{fac.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-slate-50 border-t border-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block font-sans">Reviews</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
              Student & Parent Experiences
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((rev, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border-2 border-b-4 border-r-4 border-slate-400 hover:border-amber-500 hover:shadow-[6px_6px_0_0_#F59E0B] transition-all duration-300 hover:-translate-y-1 hover:shadow-none flex flex-col justify-between">
                <div className="flex flex-col gap-3">
                  <div className="flex gap-0.5 text-vels-gold">
                    {[...Array(rev.rating)].map((_, idx) => <Star key={idx} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-vels-slate text-xs italic leading-relaxed">"{rev.text}"</p>
                </div>
                <div className="mt-6 border-t border-slate-50 pt-4">
                  <h4 className="font-bold text-xs text-vels-blue">{rev.name}</h4>
                  <span className="text-[10px] text-blue-600 mt-0.5 block">{rev.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="py-20 bg-white border-y border-slate-400">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block">Helpdesk</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border-2 border-b-4 border-r-4 border-slate-400 hover:border-amber-500 hover:shadow-[6px_6px_0_0_#F59E0B] overflow-hidden shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-none">
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 hover:bg-slate-50/50 transition-colors"
                >
                  <span className="font-bold text-xs sm:text-sm text-vels-blue">{faq.q}</span>
                  <ChevronDown 
                    size={16} 
                    className={`text-slate-400 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} 
                  />
                </button>
                {faqOpen === i && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-50">
                    <p className="text-vels-slate text-xs leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Block */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block">Location details</span>
              <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Nandanam Offices</h2>
            </div>
            
            <p className="text-vels-slate text-xs leading-relaxed">
              Stop by the admissions office directly or get in touch via email/phone parameters listed below.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Office Address</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-relaxed">
                    VELS University Central Office,<br />
                    Nandanam Main Road, Mount Road Corridor,<br />
                    Chennai - 600035, Tamil Nadu, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Phone Lines</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-none">
                    +91 44 2435 9000 / +91 44 2435 9500
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Email Address</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-none">
                    nandanamoffice@velsuniv.ac.in
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Representation Block */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-400 p-2 rounded-3xl shadow-sm aspect-video overflow-hidden relative min-h-[300px]">
              <iframe 
                title="Google Map"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                loading="lazy" 
                allowFullScreen 
                src="https://maps.google.com/maps?q=13.0315,80.2412&t=&z=15&ie=UTF8&iwloc=&output=embed"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
