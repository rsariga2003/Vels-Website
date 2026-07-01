"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  HeartPulse, Activity, ShieldCheck, MapPin, Phone, Mail, CheckCircle, 
  ArrowRight, ChevronDown, Award, Star, Clock, Heart, Users, Compass, 
  Building, Dumbbell, Send, BookOpen, Camera, ShieldAlert, Thermometer
} from "lucide-react";

export default function DentalCampus() {
  const [activeSection, setActiveSection] = useState("hero");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [activeDeptTab, setActiveDeptTab] = useState("all");
  const [activeGalleryTab, setActiveGalleryTab] = useState("all");
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    programOfInterest: "BDS (Bachelor of Dental Surgery)",
    message: ""
  });

  const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "departments", label: "Departments" },
    { id: "clinical", label: "Clinical Training" },
    { id: "admissions", label: "Admissions" },
    { id: "facilities", label: "Facilities" },
    { id: "gallery", label: "Gallery" },
    { id: "placements", label: "Placements" },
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
          programOfInterest: "BDS (Bachelor of Dental Surgery)",
          message: ""
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  const programs = [
    { name: "BDS (Bachelor of Dental Surgery)", level: "UG", dept: "Dental", duration: "5 Years (inc. 1 year internship)", desc: "Comprehensive education in oral medicine, orthodontics, oral surgery, and prosthodontics." },
    { name: "MDS Prosthodontics & Crown & Bridge", level: "PG", dept: "Dental", duration: "3 Years", desc: "Advanced specialization in dental restoration, implants, and maxillofacial prosthetics." },
    { name: "MDS Orthodontics & Dentofacial Orthopaedics", level: "PG", dept: "Dental", duration: "3 Years", desc: "Specialized study of correcting bite misalignments and structural facial alignment." },
    { name: "MDS Conservative Dentistry & Endodontics", level: "PG", dept: "Dental", duration: "3 Years", desc: "Advanced practice in root canal therapeutics and premium aesthetic tooth restorations." },
    { name: "B.Sc Nursing", level: "UG", dept: "Nursing", duration: "4 Years", desc: "Professional nursing curriculum covering critical care, community health, and clinical practices." },
    { name: "M.Sc Medical Surgical Nursing", level: "PG", dept: "Nursing", duration: "2 Years", desc: "Advanced training in critical care nursing, surgical support, and academic nursing." },
    { name: "GNM (General Nursing & Midwifery)", level: "Diploma", dept: "Nursing", duration: "3 Years", desc: "Foundational education in general nursing care, maternity, and midwifery support." },
    { name: "ANM (Auxiliary Nurse Midwifery)", level: "Diploma", dept: "Nursing", duration: "2 Years", desc: "Essential community nursing care, healthcare promotion, and maternal-child health." }
  ];

  const clinicalAreas = [
    { name: "VELS Teaching Hospital", desc: "150-bed fully functional multi-specialty teaching hospital operating 24/7.", icon: <Building size={20} /> },
    { name: "State-of-the-Art Dental Clinic", desc: "Over 80 premium dental chair units offering dental treatments to local patients.", icon: <HeartPulse size={20} /> },
    { name: "Advanced Simulation Labs", desc: "Phantom head simulators for dental practice and realistic nursing mannequin labs.", icon: <Activity size={20} /> },
    { name: "Modern Operation Theatres", desc: "Fully-equipped theatres for oral maxillofacial surgeries and critical procedures.", icon: <ShieldAlert size={20} /> },
    { name: "Intensive Care Units (ICU)", desc: "Monitored beds enabling nursing students to train under real-time emergency settings.", icon: <Thermometer size={20} /> },
    { name: "Community Health Outreach", desc: "Regular dental and health camps providing services to local rural sectors.", icon: <Users size={20} /> }
  ];

  const facilities = [
    { name: "Comprehensive Medical Library", desc: "Access to high-impact international medical journals, textbooks, and online resources.", icon: <BookOpen size={24} /> },
    { name: "Research Laboratories", desc: "Equipped for oral pathology research, microbial tests, and cellular study.", icon: <Activity size={24} /> },
    { name: "Clinical & Diagnostics Labs", desc: "In-house blood testing, radiology scanners, and digital dental radiography systems.", icon: <Building size={24} /> },
    { name: "Separate Hostels for Boys & Girls", desc: "On-campus secure housing with dedicated study rooms, high-speed Wi-Fi, and mess rooms.", icon: <Compass size={24} /> },
    { name: "Safe Transport Services", desc: "Buses running daily routes connecting key suburbs of Chennai to Thalambur campus.", icon: <MapPin size={24} /> },
    { name: "Clean Hygiene Cafeteria", desc: "Offering healthy, balanced meals and refreshments prepared under sterile guidelines.", icon: <Star size={24} /> },
    { name: "Sports Arena & Gym", desc: "Indoor sports complex, outdoor fields for football, track athletics, and gym setup.", icon: <Dumbbell size={24} /> },
    { name: "In-House Medical Store", desc: "Pharmacy providing prescription medicines and dental-care utilities to students.", icon: <ShieldCheck size={24} /> }
  ];

  const galleryItems = [
    { title: "Dental Chair Clinical Ward", category: "clinical", url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=400" },
    { title: "Nursing Simulation Lab Training", category: "labs", url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400" },
    { title: "Oral Surgery Live Workshop", category: "workshops", url: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=400" },
    { title: "Community Healthcare Camp", category: "outreach", url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=400" },
    { title: "Medical Books Library Section", category: "library", url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=400" },
    { title: "Student Graduation Pledge Ceremony", category: "graduation", url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=400" }
  ];

  const faqs = [
    { q: "Is NEET qualification mandatory for BDS admission?", a: "Yes. Candidates must have qualified in the National Eligibility cum Entrance Test (NEET-UG) for the respective academic year to gain BDS admissions." },
    { q: "Is the Nursing program approved by the Indian Nursing Council (INC)?", a: "Yes, all our nursing programs (B.Sc, M.Sc, GNM) are fully approved and recognized by the Indian Nursing Council and the Tamil Nadu Nurses and Midwives Council." },
    { q: "What clinical exposure do dental students get?", a: "Students start clinical practice on phantom heads in the 2nd year. From 3rd year onwards, they manage patients directly in the VELS Dental Clinic under expert supervisor eyes." },
    { q: "Does the campus have its own teaching hospital?", a: "Yes, the campus features a fully active 150-bed multi-specialty teaching hospital that operates 24/7, providing real clinical exposure to both nursing and dental students." },
    { q: "What are the eligibility criteria for B.Sc Nursing?", a: "Candidates must have passed 12th standard (PCB) with a minimum of 45% aggregate marks, and passed in English individually." },
    { q: "Are there post-graduate programs in Dental Sciences?", a: "Yes. We offer Master of Dental Surgery (MDS) in Prosthodontics, Orthodontics, and Conservative Dentistry." },
    { q: "Is internship built into the BDS program?", a: "Yes, the BDS program is 4 years of classroom and clinical study followed by 1 year of compulsory rotatory paid internship on campus." },
    { q: "What recruiters visit the campus for nursing placements?", a: "Top hospitals like Apollo Hospitals, Fortis, Global Hospitals, MIOT, and international healthcare recruitment agencies regularly hire from VELS." },
    { q: "Do you offer scholarships for merit students?", a: "Yes. Merit-based tuition fee waivers are available for high NEET scorers and university toppers in subsequent years." },
    { q: "How can I apply for MDS programs?", a: "MDS admissions are conducted based on NEET-MDS scores via unified state counselling." }
  ];

  const reviews = [
    { name: "Dr. Abhinav Raj", role: "Alumni, BDS (Batch 2023)", text: "The volume of patients visiting the Vels Dental Clinic is massive. This clinical exposure helped me build the speed and diagnosis confidence that is critical for a dentist.", rating: 5 },
    { name: "Sister Mercy Joseph", role: "Nursing Supervisor, Apollo Hospitals (Alumna, B.Sc Nursing)", text: "The clinical training I received in the simulation lab and intensive care wards set me apart. I was able to manage critical patients immediately after graduation.", rating: 5 },
    { name: "Dr. K. Swaminathan", role: "Parent of MDS Scholar", text: "The faculty in the Prosthodontics department are highly supportive. The research facilities and advanced implant setups are outstanding.", rating: 5 }
  ];

  return (
    <div className="bg-[#F8FAFC] pb-16 font-sans">
      {/* Sub-Navigation Bar */}
      <div className="sticky top-0 z-30 bg-teal-900 text-white shadow-md scrollbar-none">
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
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200" 
          alt="Thalambur Dental & Nursing Campus" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-4xl mx-auto text-center px-4 flex flex-col items-center gap-6">
          <span className="inline-flex items-center gap-1 bg-teal-600/30 border border-teal-500/50 text-teal-200 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
            <HeartPulse size={14} />
            VELS THALAMBUR DENTAL & NURSING CAMPUS
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif leading-tight">
            Excellence in <br />
            <span className="text-teal-300">Healthcare Education</span>
          </h1>
          <p className="text-white/85 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
            Building compassionate healthcare professionals through advanced clinical exposure, teaching hospital simulation, and healthcare research.
          </p>
          <div className="flex gap-4 mt-2">
            <button 
              onClick={() => handleScrollTo("admissions")}
              className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs transition-transform active:scale-95 shadow-lg"
            >
              Apply Now
            </button>
            <button 
              onClick={() => handleScrollTo("departments")}
              className="bg-white/10 hover:bg-white/20 border border-white/20 font-bold px-6 py-3 rounded-xl text-xs transition-all"
            >
              Explore Courses
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-teal-600 text-xs font-bold uppercase tracking-wider">About Thalambur Campus</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif">
              Grooming Compassionate Clinical Leaders
            </h2>
            <p className="text-vels-slate text-sm leading-relaxed">
              The VELS Thalambur Dental & Nursing Campus is an elite center of dental science and clinical nursing studies. Designed with modern diagnostics labs, sterile operation theatres, and research units, the campus provides students with direct exposure to patient care at the in-house Vels Teaching Hospital.
            </p>
            <p className="text-vels-slate text-sm leading-relaxed">
              Under supervision of clinical specialists, our dental and nursing scholars practice diagnosis protocols, surgical support, and patient communication.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="border-l-4 border-teal-600 pl-4">
                <h4 className="font-bold text-sm text-vels-blue uppercase tracking-wider">Clinical Rigour</h4>
                <p className="text-vels-slate text-xs mt-1 leading-relaxed">Practicing diagnostics on simulated phantom heads and nursing patient mannequins before clinical entry.</p>
              </div>
              <div className="border-l-4 border-teal-600 pl-4">
                <h4 className="font-bold text-sm text-vels-blue uppercase tracking-wider">Community Outreach</h4>
                <p className="text-vels-slate text-xs mt-1 leading-relaxed">Participating in mandatory rural medical camp postings to foster community care values.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border-2 border-b-4 border-r-4 border-teal-400 hover:border-teal-600 hover:shadow-[6px_6px_0_0_#0D9488] p-8 rounded-3xl shadow-lg flex flex-col gap-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
                <Award size={24} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest block">Accredited by</span>
                <h4 className="font-bold text-base text-vels-blue leading-none mt-1">Dental Council of India</h4>
              </div>
            </div>
            <p className="text-vels-slate text-xs italic leading-relaxed">
              "Clinical learning is the heartbeat of healthcare education. We maintain strict hygiene protocols and advanced equipment standards on our campus to ensure students qualify into exceptional professionals."
            </p>
            <div className="border-t border-teal-50 pt-4 flex justify-between items-center text-xs text-vels-slate">
              <span>Dean of Dental Sciences</span>
              <span className="font-bold text-teal-600">VELS Thalambur</span>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section id="departments" className="py-20 bg-teal-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-teal-300 text-xs font-bold uppercase tracking-wider block">Specializations</span>
              <h2 className="text-3xl font-extrabold font-serif mt-2">Dental & Nursing Courses</h2>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {["all", "Dental", "Nursing"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveDeptTab(tab)}
                  className={`px-4.5 py-2 rounded-full transition-all border ${
                    activeDeptTab === tab 
                      ? "bg-teal-600 border-teal-500 text-white shadow-md" 
                      : "bg-white/10 border-white/15 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {tab === "all" ? "All Specialties" : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {programs
              .filter(prog => activeDeptTab === "all" || prog.dept === activeDeptTab)
              .map((prog, i) => {
                let img = "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=300"; // nursing fallback
                if (prog.dept === "Dental") {
                  img = "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=300";
                }

                return (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-2xl hover:border-teal-300 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-none flex flex-col justify-between overflow-hidden group shadow-lg">
                    <div className="h-32 w-full overflow-hidden relative">
                      <img src={img} alt={prog.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f766e]/90 via-transparent to-transparent"></div>
                      <span className="absolute top-3 left-3 bg-teal-600 border border-teal-500/50 text-white px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider">
                        {prog.level}
                      </span>
                      <span className="absolute top-3 right-3 text-white/90 bg-black/40 px-2 py-0.5 rounded text-[8px] font-bold tracking-wide flex items-center gap-1">
                        <Clock size={10} /> {prog.duration}
                      </span>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="font-extrabold text-xs md:text-sm text-white group-hover:text-teal-300 transition-colors leading-snug">
                          {prog.name}
                        </h3>
                        <p className="text-white/70 text-[11px] mt-2.5 leading-relaxed">
                          {prog.desc}
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setEnquiryForm(prev => ({ ...prev, programOfInterest: prog.name }));
                          handleScrollTo("admissions");
                        }}
                        className="mt-6 text-[10px] text-teal-300 hover:text-white font-bold flex items-center gap-1 transition-colors self-start uppercase tracking-wider z-10"
                      >
                        <span>Request Details</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>

      {/* Clinical Training Section */}
      <section id="clinical" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-teal-600 text-xs font-bold uppercase tracking-wider block font-sans">Practice & Care</span>
          <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
            Advanced Clinical Infrastructure
          </h2>
          <p className="text-vels-slate text-xs mt-3">Practical training inside hospital wards, clinical labs, and emergency theatres to prepare clinical professionals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clinicalAreas.map((area, i) => (
            <div key={i} className="bg-white border-2 border-b-4 border-r-4 border-teal-300 hover:border-teal-600 hover:shadow-[6px_6px_0_0_#0D9488] p-6 rounded-2xl hover:border-teal-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-none flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 border border-teal-300">
                {area.icon}
              </div>
              <div>
                <h4 className="font-bold text-sm text-vels-blue leading-snug">{area.name}</h4>
                <p className="text-vels-slate text-xs mt-1.5 leading-relaxed">{area.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Admissions Section */}
      <section id="admissions" className="py-20 bg-teal-50/30 border-y border-teal-300/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Block */}
          <div className="lg:col-span-6 flex flex-col gap-6 justify-center">
            <span className="text-teal-600 text-xs font-bold uppercase tracking-wider">Admission Guide</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif leading-snug">
              Admission Process & Counselling Details
            </h2>
            
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center shrink-0 font-bold text-sm">1</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">Counselling Inquiry</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Submit details to reserve a slot for counsel validation. NEET marks sheets must be attached for BDS.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center shrink-0 font-bold text-sm">2</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">Merit Quota & Verification</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Seats are allocated based on state counsel norms, academic marks, and scholarship eligibility.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center shrink-0 font-bold text-sm">3</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">Onboarding & Lab Allocations</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Reservation fee payment secure student seats. Diagnostic gears and clinic kit are issued on day 1.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Block */}
          <div className="lg:col-span-6">
            <div className="bg-white border-2 border-b-4 border-r-4 border-teal-400 hover:border-teal-600 hover:shadow-[6px_6px_0_0_#0D9488] p-8 rounded-3xl shadow-lg relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <div className="absolute right-0 top-0 w-32 h-32 bg-teal-600/5 rounded-full blur-2xl"></div>
              
              <h3 className="font-bold font-serif text-xl text-vels-blue mb-2">Admission Enquiry</h3>
              <p className="text-vels-slate text-xs mb-6">Fill in the form below and our counselling team will reach out to you within 24 hours.</p>

              {enquirySuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center flex flex-col items-center gap-3">
                  <CheckCircle size={40} className="text-emerald-500" />
                  <h4 className="font-bold text-sm">Enquiry Submitted Successfully!</h4>
                  <p className="text-xs text-emerald-700/80 leading-relaxed">
                    Thank you for your interest. A VELS Thalambur admission officer will contact you shortly.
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
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-teal-500"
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
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-teal-500"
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
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-teal-500"
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Program of Interest</label>
                    <select 
                      value={enquiryForm.programOfInterest}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, programOfInterest: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-teal-500 text-vels-blue"
                    >
                      {programs.map((p, i) => (
                        <option key={i} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Message / Question</label>
                    <textarea 
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, message: e.target.value }))}
                      rows={3}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-teal-500"
                      placeholder="Write your query here..."
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={submittingEnquiry}
                    className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-3.5 rounded-lg text-xs transition-transform active:scale-98 shadow-md flex items-center justify-center gap-2 mt-2"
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
      <section id="facilities" className="py-20 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal-600 text-xs font-bold uppercase tracking-wider block">Infrastructure</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
              Campus Facilities & Resources
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((fac, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border-2 border-b-4 border-r-4 border-teal-300 hover:border-teal-600 hover:shadow-[6px_6px_0_0_#0D9488] hover:border-teal-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-none flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
                    {fac.icon}
                  </div>
                  <h4 className="font-bold text-xs text-vels-blue uppercase tracking-wider mb-2">{fac.name}</h4>
                  <p className="text-[10px] text-vels-slate leading-relaxed">{fac.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <span className="text-teal-600 text-xs font-bold uppercase tracking-wider block">Visuals</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Thalambur Gallery</h2>
          </div>
          
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            {["all", "clinical", "labs", "workshops", "outreach", "library", "graduation"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveGalleryTab(cat)}
                className={`px-3.5 py-1.5 rounded-full border transition-all ${
                  activeGalleryTab === cat 
                    ? "bg-teal-600 border-teal-500 text-white shadow" 
                    : "bg-white border-slate-200 text-vels-slate hover:bg-slate-50"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems
            .filter(item => activeGalleryTab === "all" || item.category === activeGalleryTab)
            .map((item, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden shadow-sm border-2 border-slate-300 hover:shadow-none hover:-translate-y-1 transition-all duration-300 cursor-pointer aspect-[4/3]">
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <span className="text-[9px] font-bold text-teal-300 uppercase tracking-widest block">{item.category}</span>
                    <h4 className="text-white font-bold text-xs mt-0.5">{item.title}</h4>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Placements Section */}
      <section id="placements" className="py-20 bg-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-teal-300 text-xs font-bold uppercase tracking-wider block">Placements</span>
              <h2 className="text-3xl font-extrabold font-serif mt-2">
                Hospital Placements & Internships
              </h2>
              <p className="text-white/80 text-xs leading-relaxed mt-4">
                Clinical placements are handled via direct tie-ups with multi-specialty hospitals, public clinic zones, and international health networks. We guarantee rotatory internships for BDS scholars and clinical postings for nursing students, helping them transition into professional medical positions globally.
              </p>
              
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="bg-white/5 border-2 border-b-4 border-r-4 border-white/20 hover:border-white hover:shadow-[6px_6px_0_0_#ffffff] p-4 rounded-xl text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                  <span className="text-2xl font-extrabold text-teal-300 block">100%</span>
                  <span className="text-[10px] text-white/60">Clinical Postings</span>
                </div>
                <div className="bg-white/5 border-2 border-b-4 border-r-4 border-white/20 hover:border-white hover:shadow-[6px_6px_0_0_#ffffff] p-4 rounded-xl text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                  <span className="text-2xl font-extrabold text-teal-300 block">40+</span>
                  <span className="text-[10px] text-white/60">Healthcare Partners</span>
                </div>
                <div className="bg-white/5 border-2 border-b-4 border-r-4 border-white/20 hover:border-white hover:shadow-[6px_6px_0_0_#ffffff] p-4 rounded-xl text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                  <span className="text-2xl font-extrabold text-teal-300 block">9.0 LPA</span>
                  <span className="text-[10px] text-white/60">Highest Package</span>
                </div>
              </div>
            </div>

            <div className="bg-white text-vels-blue p-8 rounded-3xl border-2 border-b-4 border-r-4 border-teal-400 hover:border-teal-600 hover:shadow-[6px_6px_0_0_#0D9488] shadow-xl flex flex-col gap-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <h3 className="font-bold text-sm uppercase tracking-wider text-teal-800 border-b pb-2">Recruiting Partners</h3>
              <div className="grid grid-cols-2 gap-4">
                {["Apollo Hospitals", "Fortis Healthcare", "MIOT International", "Sri Ramachandra Clinic", "Global Hospitals", "MGM Healthcare"].map((company, i) => (
                  <div key={i} className="bg-teal-50 p-4 rounded-xl flex items-center justify-center font-bold text-xs text-teal-950 border-2 border-b-4 border-r-4 border-teal-400 hover:border-teal-600 hover:shadow-[6px_6px_0_0_#0D9488] hover:border-teal-400 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-none text-center">
                    {company}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-teal-600 text-xs font-bold uppercase tracking-wider block font-sans">Reviews</span>
          <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
            Healthcare Scholars Feedback
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border-2 border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-none flex flex-col justify-between">
              <div className="flex flex-col gap-3">
                <div className="flex gap-0.5 text-vels-gold">
                  {[...Array(rev.rating)].map((_, idx) => <Star key={idx} size={14} fill="currentColor" />)}
                </div>
                <p className="text-vels-slate text-xs italic leading-relaxed">"{rev.text}"</p>
              </div>
              <div className="mt-6 border-t border-slate-50 pt-4">
                <h4 className="font-bold text-xs text-vels-blue">{rev.name}</h4>
                <span className="text-[10px] text-teal-600 mt-0.5 block">{rev.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-teal-600 text-xs font-bold uppercase tracking-wider block">Admission FAQs</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border-2 border-slate-200 overflow-hidden shadow-sm transition-all duration-300 hover:border-teal-300 hover:shadow-none">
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
              <span className="text-teal-600 text-xs font-bold uppercase tracking-wider block">Contact Us</span>
              <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Campus Office</h2>
            </div>
            
            <p className="text-vels-slate text-xs leading-relaxed">
              Have questions regarding seat matrix, counsel rounds, or fees structure? Reach the Thalambur campus admissions desks directly.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 border border-teal-300">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Address</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-relaxed">
                    VELS Dental & Nursing Campus,<br />
                    Off Rajiv Gandhi Salai (OMR), Thalambur,<br />
                    Chennai - 600130, Tamil Nadu, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 border border-teal-300">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Phone Contact</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-none">
                    +91 44 2747 5000 / +91 44 2747 6000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 border border-teal-300">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Email Address</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-none">
                    dentaladmissions@velsuniv.ac.in
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Representation Block */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 p-2 rounded-3xl shadow-sm aspect-video overflow-hidden relative min-h-[300px]">
              <iframe 
                title="Google Map"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                loading="lazy" 
                allowFullScreen 
                src="https://maps.google.com/maps?q=12.8335,80.2228&t=&z=15&ie=UTF8&iwloc=&output=embed"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
