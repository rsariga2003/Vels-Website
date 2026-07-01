"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Hospital, Heart, ShieldCheck, MapPin, Phone, Mail, CheckCircle, 
  ArrowRight, ChevronDown, Award, Star, Clock, Users, Compass, 
  Building, Dumbbell, Send, BookOpen, Activity, AlertCircle, Eye, Calendar
} from "lucide-react";

export default function MedicalCampus() {
  const [activeSection, setActiveSection] = useState("hero");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [activeCourseTab, setActiveCourseTab] = useState("all");
  const [activeDeptTab, setActiveDeptTab] = useState("clinical");
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    programOfInterest: "MBBS (Bachelor of Medicine, Bachelor of Surgery)",
    message: ""
  });

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    patientName: "",
    phone: "",
    department: "General Medicine",
    date: "",
    slot: "Morning (09:00 AM - 12:00 PM)"
  });

  const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "courses", label: "Academic Courses" },
    { id: "hservices", label: "Hospital Services" },
    { id: "departments", label: "Medical Departments" },
    { id: "patient", label: "Patient Portal" },
    { id: "admissions", label: "Admissions" },
    { id: "infrastructure", label: "Infrastructure" },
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
          programOfInterest: "MBBS (Bachelor of Medicine, Bachelor of Surgery)",
          message: ""
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
  };

  const courses = [
    { name: "MBBS (Bachelor of Medicine, Bachelor of Surgery)", level: "UG", category: "Core", duration: "5.5 Years (inc. 1 year internship)", desc: "Elite undergraduate medical training program approved by the National Medical Commission (NMC)." },
    { name: "MD General Medicine", level: "PG", category: "Core", duration: "3 Years", desc: "Postgraduate specialty focusing on complex adult diagnoses, systemic treatments, and clinical care." },
    { name: "MD Pediatrics", level: "PG", category: "Core", duration: "3 Years", desc: "Advanced training in newborn intensive care, child developmental disorders, and clinical pediatrics." },
    { name: "MS General Surgery", level: "PG", category: "Core", duration: "3 Years", desc: "Comprehensive training in open and laparoscopic surgeries, critical trauma care, and pathology." },
    { name: "MS Orthopaedics", level: "PG", category: "Core", duration: "3 Years", desc: "Focuses on bone surgeries, spinal care, joint reconstructions, and sports trauma interventions." },
    { name: "B.Sc Allied Health Sciences", level: "UG", category: "Allied", duration: "3 Years", desc: "Specialization in dialysis tech, cardiac care tech, radiology imaging, and diagnostics." },
    { name: "Bachelor of Pharmacy (B.Pharm)", level: "UG", category: "Pharmacy", duration: "4 Years", desc: "Professional pharmaceutical sciences, clinical pharmacology, and drug development practice." },
    { name: "Diploma in Medical Laboratory Technology (DMLT)", level: "Diploma", category: "Allied", duration: "2 Years", desc: "Focus on blood analysis, microbial cultures, bio-chemistry checks, and diagnostics." }
  ];

  const hospitalServices = [
    { name: "24/7 Emergency & Trauma Care", desc: "Immediate critical response, specialized ambulances, and full-time emergency surgeons.", icon: <AlertCircle size={20} /> },
    { name: "Intensive Care Units (ICU / NICU)", desc: "Ventilator-supported beds, neonate incubators, and round-the-clock nursing supervision.", icon: <Activity size={20} /> },
    { name: "Modern Modular Operation Theatres", desc: "Highly sterile surgical suites with laminar flow and state-of-the-art life-support grids.", icon: <Building size={20} /> },
    { name: "Fully Stocked Blood Bank", desc: "Equipped for separation of plasma, platelets, and packed cells with active voluntary donor list.", icon: <Heart size={20} /> },
    { name: "Advanced Radiology & Diagnostics", desc: "In-house 1.5 Tesla MRI, 128-slice CT scan, digital X-rays, and 3D ultrasonography.", icon: <Eye size={20} /> },
    { name: "Central Pharmacy", desc: "24/7 in-house dispensary providing verified drugs and medical utilities at subsidized rates.", icon: <ShieldCheck size={20} /> }
  ];

  const departments = [
    // Clinical
    { name: "General Medicine", type: "clinical", desc: "Primary adult health screenings, viral checks, and chronic disorder treatment." },
    { name: "General Surgery", type: "clinical", desc: "Surgical corrections, hernia repairs, appendix, and trauma sutures." },
    { name: "Orthopaedics & Joint Care", type: "clinical", desc: "Bone fracture plastering, knee replacements, and sports spine therapy." },
    { name: "Cardiology", type: "clinical", desc: "ECG checks, echo diagnostics, hypertension management, and heart care." },
    { name: "Pediatrics & Neonatal Care", type: "clinical", desc: "Immunizations, childhood nutrition guide, and newborn incubator support." },
    { name: "Obstetrics & Gynaecology (OBG)", type: "clinical", desc: "Prenatal ultrasound checks, safe delivery suites, and women health care." },
    // Specialties
    { name: "Neurology", type: "specialty", desc: "Brain stroke diagnosis, epilepsy management, and neurological checks." },
    { name: "Otolaryngology (ENT)", type: "specialty", desc: "Diagnostics for hearing loss, sinus scope, tonsillectomy, and throat care." },
    { name: "Dermatology", type: "specialty", desc: "Skin allergy treatments, laser skincare, and cosmetic clinical guidance." },
    { name: "Psychiatry & Counselling", type: "specialty", desc: "Therapy for mental health disorders, anxiety checks, and student counseling." },
    { name: "Radiology", type: "specialty", desc: "Ultrasonic scans, CT scans, magnetic resonance scans, and X-ray analysis." },
    { name: "Dentistry & Maxillofacial", type: "specialty", desc: "Root canal treatments, tooth scaling, and dental jaw restorations." }
  ];

  const infrastructures = [
    { name: "Medical E-Library", desc: "Catalog of 10k+ medical publications, e-journals access, and private reading cubicles." },
    { name: "Advanced Bio-Research Center", desc: "Active research in pharmacokinetics, pathology slides, and microbiology cultures." },
    { name: "Clinical Simulation Labs", desc: "Simulated clinical models for student training on CPR, injections, and suture checks." },
    { name: "Separate Safe Hostels", desc: "Secure housing for medical scholars and interns, with Wi-Fi and healthy dining." },
    { name: "600-Seat Academic Auditorium", desc: "Air-conditioned theater hosting medical conferences, guest lectures, and panels." },
    { name: "750-Bed Teaching Hospital", desc: "Massive active teaching hospital providing extensive case study options for MBBS." }
  ];

  const faqs = [
    { q: "Is the MBBS program recognized by the NMC?", a: "Yes. The MBBS, MD, and MS programs are fully recognized and approved by the National Medical Commission (NMC), India." },
    { q: "What is the annual seat matrix for MBBS at Manjankaranai?", a: "The campus has an annual intake of 150 seats for the MBBS program, filled via NEET-UG counseling quotas." },
    { q: "What clinical exposure do students receive?", a: "Students start clinical postings from the 2nd year onwards in the 750-bed VELS Teaching Hospital, rotating across medicine, surgery, pediatrics, and emergency departments." },
    { q: "Are scholarships offered for NEET toppers?", a: "Yes. Merit scholarships are available for candidates securing top ranks in national NEET-UG counsel rounds." },
    { q: "What is the duration of the compulsory internship (CRRI)?", a: "The MBBS course is 4.5 years of academic study followed by 1 year of Compulsory Rotatory Residential Internship (CRRI) at our teaching hospital." },
    { q: "Is NEET mandatory for Allied Health Sciences?", a: "No. Admission to B.Sc Allied Health Sciences and DMLT courses is based on 12th standard (PCB) board marks." }
  ];

  const reviews = [
    { name: "Dr. Sandeep Vardhan", role: "MD Pediatric Resident (Batch 2024)", text: "The clinical exposure at Manjankaranai is exceptional. The NICU cases I managed during my MD prepared me for complex pediatric emergencies anywhere in the country.", rating: 5 },
    { name: "K. Viswanathan", role: "Patient (General Medicine Ward)", text: "I was admitted for dengue fever treatment. The care given by doctors, interns, and nursing students was excellent. The hospital is clean and the pharmacy is very supportive.", rating: 5 },
    { name: "Dr. Priya Selvan", role: "Alumna, MBBS (Batch 2022)", text: "The simulation lab helped us practice suture checks and patient care early on. The professors are veterans who guide you through every clinical case.", rating: 5 }
  ];

  return (
    <div className="bg-[#F8FAFC] pb-16 font-sans">
      {/* Sub-Navigation Bar */}
      <div className="sticky top-0 z-30 bg-emerald-900 text-white shadow-none border-b-0 scrollbar-none">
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
              onClick={() => handleScrollTo("patient")}
              className="bg-vels-gold text-vels-blue hover:bg-yellow-500 px-3 py-1 rounded text-[9px] uppercase font-extrabold tracking-wide transition-all shadow-sm"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section id="hero" className="relative h-[80vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200" 
          alt="Medical College & Hospital" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-4xl mx-auto text-center px-4 flex flex-col items-center gap-6">
          <span className="inline-flex items-center gap-1 bg-emerald-600/30 border border-emerald-500/50 text-emerald-200 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
            <Hospital size={14} />
            VELS MANJANKARANAI MEDICAL COLLEGE & HOSPITAL
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif leading-tight">
            Building Tomorrow's <br />
            <span className="text-emerald-300">Healthcare Leaders</span>
          </h1>
          <p className="text-white/85 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
            World-class medical education integrated with active teaching hospital diagnostics, advanced clinical services, and cutting-edge health research.
          </p>
          <div className="flex gap-4 mt-2">
            <button 
              onClick={() => handleScrollTo("admissions")}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs transition-transform active:scale-95 shadow-lg"
            >
              Apply Now
            </button>
            <button 
              onClick={() => handleScrollTo("patient")}
              className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold px-6 py-3 rounded-xl text-xs transition-transform active:scale-95 shadow-lg"
            >
              Book OPD Appointment
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider">About Vels Medical</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif">
              Integrating Clinical Education with Patient Care
            </h2>
            <p className="text-vels-slate text-sm leading-relaxed">
              VELS Manjankaranai Medical College & Hospital is a premiere digital medical campus. Featuring a fully-equipped 750-bed multi-specialty teaching hospital, our campus provides medical scholars with hands-on diagnostics exposure, case reviews, and operating theatre protocols under direct mentorship of clinical legends.
            </p>
            <p className="text-vels-slate text-sm leading-relaxed">
              With a high-end research center, simulation laboratory nodes, and sterile operation suites, we are committed to building medical leaders who serve humanity with value-based healthcare.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border-2 border-b-4 border-r-4 border-emerald-400 hover:border-emerald-600 hover:shadow-[6px_6px_0_0_#059669] p-8 rounded-3xl shadow-lg flex flex-col gap-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Award size={24} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block">Approved by</span>
                <h4 className="font-bold text-base text-vels-blue leading-none mt-1">National Medical Commission</h4>
              </div>
            </div>
            <p className="text-vels-slate text-xs italic leading-relaxed">
              "We strive to create a clinical ecosystem where medical theory integrates seamlessly with active patient diagnostics. Our graduates stand out in national screening tests and surgical skills."
            </p>
            <div className="border-t border-emerald-50 pt-4 flex justify-between items-center text-xs text-vels-slate">
              <span>Dean of Medicine</span>
              <span className="font-bold text-emerald-600">VELS Manjankaranai</span>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Courses Section */}
      <section id="courses" className="py-20 bg-emerald-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-emerald-300 text-xs font-bold uppercase tracking-wider block">Education</span>
              <h2 className="text-3xl font-extrabold font-serif mt-2">Academic Programs</h2>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {["all", "Core", "Allied", "Pharmacy"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveCourseTab(tab)}
                  className={`px-4.5 py-2 rounded-full transition-all border ${
                    activeCourseTab === tab 
                      ? "bg-emerald-600 border-emerald-500 text-white shadow-md" 
                      : "bg-white/10 border-white/15 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {tab === "all" ? "All Programs" : tab + " Programs"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {courses
              .filter(course => activeCourseTab === "all" || course.category === activeCourseTab)
              .map((course, i) => {
                let img = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=300"; // core fallback
                if (course.category === "Allied") {
                  img = "https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=300";
                } else if (course.category === "Pharmacy") {
                  img = "https://images.unsplash.com/photo-1587854692152-cbe660dbbab9?q=80&w=300";
                }

                return (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-2xl hover:border-emerald-300 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-none flex flex-col justify-between overflow-hidden group shadow-lg">
                    <div className="h-32 w-full overflow-hidden relative">
                      <img src={img} alt={course.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#064e3b]/90 via-transparent to-transparent"></div>
                      <span className="absolute top-3 left-3 bg-emerald-600 border border-emerald-500/50 text-white px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider">
                        {course.level}
                      </span>
                      <span className="absolute top-3 right-3 text-white/90 bg-black/40 px-2 py-0.5 rounded text-[8px] font-bold tracking-wide flex items-center gap-1">
                        <Clock size={10} /> {course.duration}
                      </span>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="font-extrabold text-xs md:text-sm text-white group-hover:text-emerald-300 transition-colors leading-snug">
                          {course.name}
                        </h3>
                        <p className="text-white/70 text-[11px] mt-2.5 leading-relaxed">
                          {course.desc}
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setEnquiryForm(prev => ({ ...prev, programOfInterest: course.name }));
                          handleScrollTo("admissions");
                        }}
                        className="mt-6 text-[10px] text-emerald-300 hover:text-white font-bold flex items-center gap-1 transition-colors self-start uppercase tracking-wider z-10"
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

      {/* Hospital Services Section */}
      <section id="hservices" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider block">Healthcare Services</span>
          <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
            VELS Teaching Hospital Services
          </h2>
          <p className="text-vels-slate text-xs mt-3">Providing 24/7 emergency response, modular operation theatres, diagnostics radiology scanners, and central pharmacy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hospitalServices.map((srv, i) => (
            <div key={i} className="bg-white border-2 border-b-4 border-r-4 border-emerald-300 hover:border-emerald-600 hover:shadow-[6px_6px_0_0_#059669] p-6 rounded-2xl hover:border-emerald-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-none flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-300">
                {srv.icon}
              </div>
              <div>
                <h4 className="font-bold text-sm text-vels-blue leading-snug">{srv.name}</h4>
                <p className="text-vels-slate text-xs mt-1.5 leading-relaxed">{srv.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Medical Departments Section */}
      <section id="departments" className="py-20 bg-emerald-50/30 border-y border-emerald-300/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider block">Wards</span>
              <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Medical Departments</h2>
            </div>
            
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {["clinical", "specialty"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveDeptTab(tab)}
                  className={`px-4.5 py-1.5 rounded-full border transition-all ${
                    activeDeptTab === tab 
                      ? "bg-emerald-600 border-emerald-500 text-white shadow" 
                      : "bg-white border-slate-200 text-vels-slate hover:bg-slate-50"
                  }`}
                >
                  {tab === "clinical" ? "Clinical Specialties" : "Super Specialties"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {departments
              .filter(d => d.type === activeDeptTab)
              .map((d, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border-2 border-b-4 border-r-4 border-emerald-300 hover:border-emerald-600 hover:shadow-[6px_6px_0_0_#059669] hover:border-emerald-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                  <h4 className="font-bold text-sm text-vels-blue leading-snug">{d.name}</h4>
                  <p className="text-vels-slate text-xs mt-2 leading-relaxed">{d.desc}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Patient Portal Section */}
      <section id="patient" className="py-20 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Info Block */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-emerald-300 text-xs font-bold uppercase tracking-wider">Patient Support</span>
            <h2 className="text-3xl font-extrabold font-serif">
              OPD Appointment Booking
            </h2>
            <p className="text-white/80 text-xs leading-relaxed">
              Book a mock doctor consultation slot online to visit the Vels Teaching Hospital. In case of cardiac or trauma emergencies, please call our 24/7 hotline directly: <strong>+91 44 2750 9999</strong>.
            </p>
            
            <div className="flex flex-col gap-3 text-xs mt-4 text-white/95">
              <div className="flex gap-2">
                <span className="text-emerald-300 font-bold">✓</span>
                <p><strong>OPD Timings:</strong> Mon - Sat: 09:00 AM - 04:00 PM</p>
              </div>
              <div className="flex gap-2">
                <span className="text-emerald-300 font-bold">✓</span>
                <p><strong>Emergency Contact:</strong> +91 44 2750 9999 (Trauma Ward)</p>
              </div>
              <div className="flex gap-2">
                <span className="text-emerald-300 font-bold">✓</span>
                <p><strong>Health Packages:</strong> Comprehensive screening packages are active on campus.</p>
              </div>
            </div>
          </div>

          {/* Form Block */}
          <div className="lg:col-span-7">
            <div className="bg-white text-vels-blue p-8 rounded-3xl border-2 border-b-4 border-r-4 border-emerald-400 hover:border-emerald-600 hover:shadow-[6px_6px_0_0_#059669] shadow-xl relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-600/5 rounded-full blur-2xl"></div>
              
              <h3 className="font-bold font-serif text-lg text-vels-blue mb-1">Book Consultation Slot</h3>
              <p className="text-vels-slate text-xs mb-6">Select doctor department and preferred date to book an appointment.</p>

              {bookingSuccess ? (
                <div className="bg-emerald-50 border border-emerald-400 text-emerald-800 p-6 rounded-2xl text-center flex flex-col items-center gap-3">
                  <CheckCircle size={40} className="text-emerald-500" />
                  <h4 className="font-bold text-sm">OPD Slot Reserved Successfully!</h4>
                  <p className="text-xs text-emerald-700/80 leading-relaxed">
                    Appointment is registered for <strong>{bookingForm.patientName}</strong> under department <strong>{bookingForm.department}</strong> on date <strong>{bookingForm.date}</strong> ({bookingForm.slot}). Please arrive 15 minutes early at the Nandanam main hospital desk.
                  </p>
                  <button 
                    onClick={() => {
                      setBookingSuccess(false);
                      setBookingForm({
                        patientName: "",
                        phone: "",
                        department: "General Medicine",
                        date: "",
                        slot: "Morning (09:00 AM - 12:00 PM)"
                      });
                    }}
                    className="mt-2 text-xs font-bold text-emerald-600 underline"
                  >
                    Book another slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Patient Name</label>
                      <input 
                        type="text"
                        required
                        value={bookingForm.patientName}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, patientName: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                        placeholder="Enter full name"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Phone Number</label>
                      <input 
                        type="tel"
                        required
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Department</label>
                      <select 
                        value={bookingForm.department}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, department: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 text-vels-blue"
                      >
                        {departments.slice(0, 8).map((d, i) => (
                          <option key={i} value={d.name}>{d.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Preferred Date</label>
                      <input 
                        type="date"
                        required
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 text-vels-blue"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Preferred Slot</label>
                      <select 
                        value={bookingForm.slot}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, slot: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 text-vels-blue"
                      >
                        <option value="Morning (09:00 AM - 12:00 PM)">Morning (09:00 AM - 12:00 PM)</option>
                        <option value="Afternoon (12:00 PM - 03:00 PM)">Afternoon (12:00 PM - 03:00 PM)</option>
                        <option value="Evening (03:00 PM - 05:00 PM)">Evening (03:00 PM - 05:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-lg text-xs transition-transform active:scale-98 shadow-md flex items-center justify-center gap-2 mt-2"
                  >
                    <Calendar size={14} />
                    <span>Confirm Slot Booking</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Admissions Section */}
      <section id="admissions" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Block */}
          <div className="lg:col-span-6 flex flex-col gap-6 justify-center">
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider">Admission Guide</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif leading-snug">
              Secure Your Seat at VELS Medical
            </h2>
            <p className="text-vels-slate text-xs leading-relaxed">
              Medical admissions to MBBS, MD, and MS programs are strictly governed by state/national counselling results (NEET). Submit details below for counselling assistance and scholarship calculations.
            </p>
            
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-sm">1</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">NEET score verify</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Submit your score sheet copy for seat matrix review.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-sm">2</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">State quota counselling</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Participate in counselling rounds as directed by the board.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Block */}
          <div className="lg:col-span-6">
            <div className="bg-white border-2 border-b-4 border-r-4 border-emerald-400 hover:border-emerald-600 hover:shadow-[6px_6px_0_0_#059669] p-8 rounded-3xl shadow-lg relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-600/5 rounded-full blur-2xl"></div>
              
              <h3 className="font-bold font-serif text-xl text-vels-blue mb-2">Medical Admissions Enquiry</h3>
              <p className="text-vels-slate text-xs mb-6">Fill in the form below and our counselling team will reach out to you within 24 hours.</p>

              {enquirySuccess ? (
                <div className="bg-emerald-50 border border-emerald-400 text-emerald-800 p-6 rounded-2xl text-center flex flex-col items-center gap-3">
                  <CheckCircle size={40} className="text-emerald-500" />
                  <h4 className="font-bold text-sm">Enquiry Submitted Successfully!</h4>
                  <p className="text-xs text-emerald-700/80 leading-relaxed">
                    Thank you. A VELS admissions coordinator will contact you shortly.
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
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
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
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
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
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Program of Interest</label>
                    <select 
                      value={enquiryForm.programOfInterest}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, programOfInterest: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 text-vels-blue"
                    >
                      {courses.map((c, i) => (
                        <option key={i} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Message / Question</label>
                    <textarea 
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, message: e.target.value }))}
                      rows={3}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                      placeholder="Write your query here..."
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={submittingEnquiry}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-lg text-xs transition-transform active:scale-98 shadow-md flex items-center justify-center gap-2 mt-2"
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

      {/* Infrastructure Section */}
      <section id="infrastructure" className="py-20 bg-[#F1F5F9] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider block">Infrastructure</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
              World-Class Facilities & Medical Labs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {infrastructures.map((item, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border-2 border-b-4 border-r-4 border-emerald-300 hover:border-emerald-600 hover:shadow-[6px_6px_0_0_#059669] hover:border-emerald-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                <span className="text-emerald-600 font-extrabold text-xs block uppercase tracking-wide mb-2">{item.name}</span>
                <p className="text-[10px] text-vels-slate leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider block font-sans">Reviews</span>
          <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
            Patient & Student Testimonials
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
                <span className="text-[10px] text-emerald-600 mt-0.5 block">{rev.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider block">Helpdesk</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border-2 border-slate-200 overflow-hidden shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-none">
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
              <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider block">Contact Us</span>
              <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Hospital Contact</h2>
            </div>
            
            <p className="text-vels-slate text-xs leading-relaxed">
              Reach out to our emergency wing, admissions counselors, or general hospital inquiry numbers.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-300">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Address</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-relaxed">
                    VELS Medical College & Hospital,<br />
                    Manjankaranai, Near Redhills Corridor,<br />
                    Chennai - 600102, Tamil Nadu, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-300">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Emergency Phone Lines</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-none">
                    +91 44 2750 9999 / +91 44 2750 8888
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-300">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Email Address</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-none">
                    medicaladmissions@velsuniv.ac.in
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
                src="https://maps.google.com/maps?q=13.2922,80.1287&t=&z=15&ie=UTF8&iwloc=&output=embed"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
