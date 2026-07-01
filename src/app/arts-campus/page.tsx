"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Palette, GraduationCap, Compass, BookOpen, Users, Building, 
  MapPin, Phone, Mail, CheckCircle, ArrowRight, ChevronDown, 
  Award, Heart, Calendar, Clock, Star, HelpCircle, FileText,
  Camera, Briefcase, Dumbbell, ShieldCheck, Flame, Send
} from "lucide-react";

export default function ArtsCampus() {
  const [activeSection, setActiveSection] = useState("hero");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [activeCourseTab, setActiveCourseTab] = useState("all");
  const [activeGalleryTab, setActiveGalleryTab] = useState("all");
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    programOfInterest: "B.Sc Computer Science",
    message: ""
  });

  const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "courses", label: "Departments" },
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
          programOfInterest: "B.Sc Computer Science",
          message: ""
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  const courses = [
    { name: "B.Sc Computer Science", level: "UG", dept: "Computing", duration: "3 Years", desc: "Foundational software development, database design, and cloud architecture principles." },
    { name: "BCA (Computer Applications)", level: "UG", dept: "Computing", duration: "3 Years", desc: "Focuses on modern application frameworks, web technologies, and systems engineering." },
    { name: "B.Sc Visual Communication", level: "UG", dept: "Media", duration: "3 Years", desc: "Design, filmmaking, graphic layouts, and digital media production." },
    { name: "Journalism & Media", level: "UG", dept: "Media", duration: "3 Years", desc: "Mass communication, editorial production, reporting, and news anchoring." },
    { name: "B.Com (General)", level: "UG", dept: "Commerce", duration: "3 Years", desc: "Core business management, financial accounting, taxation, and auditing." },
    { name: "BBA (Business Administration)", level: "UG", dept: "Commerce", duration: "3 Years", desc: "Corporate strategy, HR management, marketing operations, and finance." },
    { name: "BA English Language & Literature", level: "UG", dept: "Humanities", duration: "3 Years", desc: "Critical analysis of world literature, advanced linguistics, and communication." },
    { name: "BA Economics", level: "UG", dept: "Humanities", duration: "3 Years", desc: "Macro/micro economics, econometrics, public finance, and development models." },
    { name: "Fashion Design", level: "UG", dept: "Design", duration: "3 Years", desc: "Garment manufacturing, pattern making, textile studies, and fashion styling." },
    { name: "Animation & VFX", level: "UG", dept: "Design", duration: "3 Years", desc: "3D modelling, character animation, video editing, and compositing." },
    { name: "B.Sc Psychology", level: "UG", dept: "Humanities", duration: "3 Years", desc: "Study of human behavior, cognitive neuroscience, counseling, and therapeutics." },
    { name: "MBA (Human Resource / Finance / Marketing)", level: "PG", dept: "Commerce", duration: "2 Years", desc: "Elite postgraduate leadership training preparing managers for global industries." }
  ];

  const highlights = [
    { title: "Smart Classrooms", desc: "Interactive digital podiums and audio-visual setups in all lecture halls." },
    { title: "Digital Library", desc: "Access to 50k+ e-journals, standard research papers, and quiet studying pods." },
    { title: "Media & Sound Labs", desc: "Equipped with professional sound engineering booths and editing consoles." },
    { title: "Computer Laboratories", desc: "High-speed workstation labs loaded with standard developer and editing software." },
    { title: "Seminar Hall", desc: "Fully air-conditioned auditorium hosting guest lectures and industry panels." },
    { title: "Innovation Centre", desc: "Vibrant workspace for startups, pattern design, and collaborative work." },
    { title: "Placement Cell", desc: "Active CDC offering corporate workshops, resume reviews, and interview prep." },
    { title: "Student Clubs", desc: "Clubs for Photography, Public Speaking, Creative Arts, Dance, and Coding." },
    { title: "Sports Complex", desc: "Indoor badminton courts, table tennis, basketball courts, and gym access." },
    { title: "Cultural Activities", desc: "Grand annual festivals celebrating music, drama, and fine arts." }
  ];

  const facilities = [
    { name: "Library & E-Resource Center", desc: "Enormous catalog of academic publications, digital portals, and research databases.", icon: <BookOpen size={24} /> },
    { name: "State-of-the-Art Media Studio", desc: "Professional green screen setups, sound recording suites, and visual editing software.", icon: <Camera size={24} /> },
    { name: "Modern Computer Labs", desc: "workstations equipped with advanced processing power for developers and designers.", icon: <Building size={24} /> },
    { name: "Air-Conditioned Auditorium", desc: "400-seat theater with high-end audio setups for college cultural and academic events.", icon: <Users size={24} /> },
    { name: "Comfortable On-Campus Hostels", desc: "Secure housing for boys and girls with study rooms, high-speed Wi-Fi, and quality mess.", icon: <Compass size={24} /> },
    { name: "Vast Sports Grounds", desc: "Cricket nets, football fields, volleyball courts, and full-time professional training coaches.", icon: <Dumbbell size={24} /> },
    { name: "Reliable Transport Network", desc: "University bus lines connecting students from all key hubs across Chennai and suburbs.", icon: <MapPin size={24} /> },
    { name: "High-Speed Wi-Fi Campus", desc: "Seamless wireless broadband access across classrooms, labs, hostels, and cafeterias.", icon: <Send size={24} /> },
    { name: "24/7 Medical Care", desc: "In-house nursing staff, first-aid center, and immediate tie-ups with top local hospitals.", icon: <Heart size={24} /> },
    { name: "Multicuisine Cafeteria", desc: "Clean food court offering diverse meals, snacks, and fresh beverages at subsidized rates.", icon: <Palette size={24} /> }
  ];

  const galleryItems = [
    { title: "Art Exhibition 2026", category: "cultural", url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=400" },
    { title: "Digital Media Production Lab", category: "classrooms", url: "https://images.unsplash.com/photo-1598257006458-087169a1f08d?q=80&w=400" },
    { title: "Annual Sports Meet Winner", category: "sports", url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=400" },
    { title: "Graduation Ceremony 2025", category: "graduation", url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=400" },
    { title: "State-of-the-Art Digital Library", category: "library", url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=400" },
    { title: "Student Fashion Show Design", category: "cultural", url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400" }
  ];

  const faqs = [
    { q: "What is the eligibility criteria for Visual Communication programs?", a: "Candidates must have completed their 12th standard (HSC) or equivalent from a recognized board in any stream with a minimum of 50% marks." },
    { q: "Are internships mandatory for computer applications and design courses?", a: "Yes. All design, computing, and media programs require a compulsory 4-to-6-week industry internship during the final year." },
    { q: "Does the campus have an active placement cell?", a: "Absolutely. The Career Development Centre (CDC) conducts weekly workshops, training mock interviews, and coordinates the annual campus recruitment drives." },
    { q: "Are scholarships available for students?", a: "Vels University offers up to 100% tuition fee waivers for national/state-level sports players, academic toppers, and merit-cum-means candidates." },
    { q: "What editing tools do animation and visual communication students train on?", a: "Students get hands-on training in industry-standard software including Adobe Creative Cloud suite, Autodesk Maya, DaVinci Resolve, and Unity/Unreal Engines." },
    { q: "Is transport facility available for distant suburbs?", a: "Yes. The university operates over 50 buses across Chennai, covering major zones like Tambaram, Porur, Thiruvanmiyur, Adyar, and Koyambedu." },
    { q: "What facilities are present in the Media Studio?", a: "The studio hosts a sound-proof audio recording booth, professional green-screen production studio, professional DSLR cameras, lighting grids, and editing suites." },
    { q: "Are hostels situated within the campus grounds?", a: "Yes, we have secure, independent hostels for boys and girls inside the campus with 24/7 security, wardens, dining halls, and sports zones." },
    { q: "What is the admission application fee?", a: "The online admission application fee is INR 500, which can be paid securely via credit/debit card, UPI, or net banking." },
    { q: "Who should I contact for admission inquiries?", a: "You can reach the Admissions Office at Thiruvanmiyur Campus directly via +91 44 2440 1000 or email artsadmissions@velsuniv.ac.in." }
  ];

  const reviews = [
    { name: "Priya Dharshini", role: "Alumni, Visual Communication (Batch 2024)", text: "The media studio at Thiruvanmiyur is unmatched. It gave me the practical knowledge and software skills that helped me secure a job at a leading media house right after college.", rating: 5 },
    { name: "Ramesh Krishnan", role: "Parent of B.Sc Computer Science Student", text: "We are extremely satisfied with the academic standards and the caring environment. The professors are highly qualified and keep parents updated on student progress regularly.", rating: 5 },
    { name: "Nitin Sharma", role: "Student, BBA (3rd Year)", text: "Being located in Thiruvanmiyur makes commuting extremely easy. The campus life is lively with cultural clubs, sports tournaments, and useful workshops every month.", rating: 4 }
  ];

  return (
    <div className="bg-[#F8FAFC] pb-16 font-sans">
      {/* Sub-Navigation Bar */}
      <div className="sticky top-0 z-30 bg-purple-900 text-white shadow-md scrollbar-none">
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
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200" 
          alt="Thiruvanmiyur Arts Campus" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-4xl mx-auto text-center px-4 flex flex-col items-center gap-6">
          <span className="inline-flex items-center gap-1 bg-purple-600/30 border border-purple-500/50 text-purple-200 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
            <Palette size={14} />
            VELS THIRUVANMIYUR ARTS CAMPUS
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif leading-tight">
            Where Creativity <br />
            <span className="text-purple-300">Meets Innovation</span>
          </h1>
          <p className="text-white/85 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
            Empowering future leaders through Arts, Commerce, Media, Computer Applications and Humanities with premium, industry-oriented education.
          </p>
          <div className="flex gap-4 mt-2">
            <button 
              onClick={() => handleScrollTo("admissions")}
              className="bg-purple-600 hover:bg-purple-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs transition-transform active:scale-95 shadow-lg"
            >
              Apply Now
            </button>
            <button 
              onClick={() => handleScrollTo("courses")}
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
            <span className="text-purple-600 text-xs font-bold uppercase tracking-wider">Introduction</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif">
              Unlocking Human Potential through Creative Pedagogy
            </h2>
            <p className="text-vels-slate text-sm leading-relaxed">
              Located in the cultural and tech hub of South Chennai, the VELS Thiruvanmiyur Arts Campus offers a vibrant and inspiring academic atmosphere. Our curriculum bridges traditional knowledge with state-of-the-art industry trends in media design, humanities, commerce, and computer applications.
            </p>
            <p className="text-vels-slate text-sm leading-relaxed">
              Equipped with elite studios, smart class pods, and incubated research centers, the campus grooms students into career-ready, innovative professionals.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="border-l-4 border-purple-600 pl-4">
                <h4 className="font-bold text-sm text-vels-blue uppercase tracking-wider">Our Vision</h4>
                <p className="text-vels-slate text-xs mt-1 leading-relaxed">To nurture imaginative thinking and creative excellence, producing global leaders who serve society with ethical principles and industrial skills.</p>
              </div>
              <div className="border-l-4 border-purple-600 pl-4">
                <h4 className="font-bold text-sm text-vels-blue uppercase tracking-wider">Our Mission</h4>
                <p className="text-vels-slate text-xs mt-1 leading-relaxed">To provide hands-on training with professional tools, foster collaborations with media houses and tech companies, and maintain global student excellence.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border-2 border-b-4 border-r-4 border-purple-400 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA] p-8 rounded-3xl shadow-lg flex flex-col gap-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                <Award size={24} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-purple-600 uppercase tracking-widest block">Message From</span>
                <h4 className="font-bold text-base text-vels-blue leading-none mt-1">The Chairman</h4>
              </div>
            </div>
            <p className="text-vels-slate text-xs italic leading-relaxed">
              "We believe that education must go beyond books. Our Thiruvanmiyur campus is designed to be an experimental playground where media, technology, and humanities converge to form the career pathways of tomorrow."
            </p>
            <div className="border-t border-purple-50 pt-4 flex justify-between items-center text-xs text-vels-slate">
              <span>Shri. J. Ramachandran</span>
              <span className="font-bold text-purple-600">VELS Group</span>
            </div>
          </div>
        </div>

        {/* Highlights List */}
        <div className="mt-16 bg-purple-50/50 border-2 border-b-4 border-r-4 border-purple-400 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA]/60 p-8 rounded-3xl">
          <h3 className="font-serif font-bold text-lg text-vels-blue text-center mb-8">Arts Campus Highlights</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {highlights.map((hl, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl border-2 border-b-4 border-r-4 border-purple-300 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA] hover:border-purple-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-none text-center">
                <span className="text-purple-600 text-xs font-bold block">{hl.title}</span>
                <p className="text-[10px] text-vels-slate mt-1.5 leading-snug">{hl.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses / Departments Section */}
      <section id="courses" className="py-20 bg-purple-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-purple-300 text-xs font-bold uppercase tracking-wider block">Departments</span>
              <h2 className="text-3xl font-extrabold font-serif mt-2">Academic Programs</h2>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {["all", "Computing", "Media", "Commerce", "Humanities", "Design"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveCourseTab(tab)}
                  className={`px-3 py-1.5 rounded-full transition-all border ${
                    activeCourseTab === tab 
                      ? "bg-purple-600 border-purple-500 text-white shadow-md" 
                      : "bg-white/10 border-white/15 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {tab === "all" ? "All Programs" : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses
              .filter(course => activeCourseTab === "all" || course.dept === activeCourseTab)
              .map((course, i) => {
                let img = "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=300";
                if (course.dept === "Computing") img = "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=300";
                else if (course.dept === "Media") img = "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=300";
                else if (course.dept === "Commerce") img = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=300";
                else if (course.dept === "Design") img = "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=300";

                return (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-2xl hover:border-purple-300 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-none flex flex-col justify-between overflow-hidden group shadow-lg">
                    <div className="h-40 w-full overflow-hidden relative">
                      <img src={img} alt={course.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3b0764]/90 via-transparent to-transparent"></div>
                      <span className="absolute top-3 left-3 bg-purple-600 border border-purple-500/50 text-white px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-wider">
                        {course.level}
                      </span>
                      <span className="absolute top-3 right-3 text-white/90 bg-black/40 px-2 py-1 rounded text-[9px] font-bold tracking-wide flex items-center gap-1">
                        <Clock size={10} /> {course.duration}
                      </span>
                    </div>
                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="font-extrabold text-sm md:text-base text-white group-hover:text-purple-300 transition-colors leading-snug">
                          {course.name}
                        </h3>
                        <p className="text-white/70 text-xs mt-3 leading-relaxed">
                          {course.desc}
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setEnquiryForm(prev => ({ ...prev, programOfInterest: course.name }));
                          handleScrollTo("admissions");
                        }}
                        className="mt-6 text-xs text-purple-300 hover:text-white font-bold flex items-center gap-1 transition-colors self-start z-10"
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

      {/* Admissions Section */}
      <section id="admissions" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Block */}
          <div className="lg:col-span-6 flex flex-col gap-6 justify-center">
            <span className="text-purple-600 text-xs font-bold uppercase tracking-wider">Admission 2026</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif leading-snug">
              Secure Your Admission in a Few Simple Steps
            </h2>
            
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 font-bold text-sm">1</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">Online Inquiry & Application</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Submit the inquiry form on this page or apply directly via the portal.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 font-bold text-sm">2</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">Eligibility & Counselling Verify</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Our counsellors verify academic certificates and guide you on eligibility.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 font-bold text-sm">3</div>
                <div>
                  <h4 className="font-bold text-sm text-vels-blue">Seat Booking & Fee Payment</h4>
                  <p className="text-vels-slate text-xs mt-0.5">Pay the reservation fee to secure seat, print allocation card, and prepare for onboarding.</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-2xl border-2 border-b-4 border-r-4 border-purple-400 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA]/60 text-xs text-purple-950 flex flex-col gap-2 mt-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <span className="font-bold uppercase tracking-wider">Required Documents for Onboarding:</span>
              <ul className="list-disc pl-4 space-y-1 text-[11px] text-vels-slate">
                <li>10th and 12th Marks Sheets (Original + Copy)</li>
                <li>Transfer Certificate (TC) & Migration Certificate</li>
                <li>Community Certificate (if claiming quota benefits)</li>
                <li>Aadhar Card copy and 4 passport-size photographs</li>
              </ul>
            </div>
          </div>

          {/* Form Block */}
          <div className="lg:col-span-6">
            <div className="bg-white border-2 border-b-4 border-r-4 border-purple-400 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA] p-8 rounded-3xl shadow-lg relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <div className="absolute right-0 top-0 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl"></div>
              
              <h3 className="font-bold font-serif text-xl text-vels-blue mb-2">Admission Inquiry</h3>
              <p className="text-vels-slate text-xs mb-6">Fill in the form below and our counselling team will reach out to you within 24 hours.</p>

              {enquirySuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center flex flex-col items-center gap-3">
                  <CheckCircle size={40} className="text-emerald-500" />
                  <h4 className="font-bold text-sm">Enquiry Submitted Successfully!</h4>
                  <p className="text-xs text-emerald-700/80 leading-relaxed">
                    Thank you for your interest. A VELS Thiruvanmiyur admission officer will contact you shortly.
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
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500"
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
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500"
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
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500"
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-vels-slate uppercase tracking-wider mb-1">Program of Interest</label>
                    <select 
                      value={enquiryForm.programOfInterest}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, programOfInterest: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500 text-vels-blue"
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
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500"
                      placeholder="Write your query here..."
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={submittingEnquiry}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-3.5 rounded-lg text-xs transition-transform active:scale-98 shadow-md flex items-center justify-center gap-2 mt-2"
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
      <section id="facilities" className="py-20 bg-[#F1F5F9] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-purple-600 text-xs font-bold uppercase tracking-wider block">Infrastructure</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
              World-Class Facilities & Study Spaces
            </h2>
            <p className="text-vels-slate text-xs mt-3">Providing student scholars with advanced tools and high-precision environments to excel in active study.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {facilities.map((fac, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border-2 border-b-4 border-r-4 border-purple-300 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA] hover:border-purple-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-none flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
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
            <span className="text-purple-600 text-xs font-bold uppercase tracking-wider block">Moments</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Campus Gallery</h2>
          </div>
          
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            {["all", "cultural", "classrooms", "sports", "library", "graduation"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveGalleryTab(cat)}
                className={`px-3.5 py-1.5 rounded-full border transition-all ${
                  activeGalleryTab === cat 
                    ? "bg-purple-600 border-purple-500 text-white shadow" 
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
                    <span className="text-[9px] font-bold text-purple-300 uppercase tracking-widest block">{item.category}</span>
                    <h4 className="text-white font-bold text-xs mt-0.5">{item.title}</h4>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Placements Section */}
      <section id="placements" className="py-20 bg-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-purple-300 text-xs font-bold uppercase tracking-wider block">Career Support</span>
              <h2 className="text-3xl font-extrabold font-serif mt-2">
                Guaranteed Career Pathways & Placements
              </h2>
              <p className="text-white/80 text-xs leading-relaxed mt-4">
                Our active Placement Cell works hand-in-hand with corporate giants, media networks, and specialized agencies to match students with careers. We facilitate 100% internship placement for Visual Communication, BCA, B.Sc CS, and BBA students, helping them transition from learning settings straight into active career pipelines.
              </p>
              
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="bg-white/5 border-2 border-b-4 border-r-4 border-white/20 hover:border-white hover:shadow-[6px_6px_0_0_#ffffff] p-4 rounded-xl text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                  <span className="text-2xl font-extrabold text-purple-300 block">92%</span>
                  <span className="text-[10px] text-white/60">Placement Ratio</span>
                </div>
                <div className="bg-white/5 border-2 border-b-4 border-r-4 border-white/20 hover:border-white hover:shadow-[6px_6px_0_0_#ffffff] p-4 rounded-xl text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                  <span className="text-2xl font-extrabold text-purple-300 block">150+</span>
                  <span className="text-[10px] text-white/60">Recruiting Partners</span>
                </div>
                <div className="bg-white/5 border-2 border-b-4 border-r-4 border-white/20 hover:border-white hover:shadow-[6px_6px_0_0_#ffffff] p-4 rounded-xl text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                  <span className="text-2xl font-extrabold text-purple-300 block">8.5 LPA</span>
                  <span className="text-[10px] text-white/60">Highest Package</span>
                </div>
              </div>
            </div>

            <div className="bg-white text-vels-blue p-8 rounded-3xl border-2 border-b-4 border-r-4 border-purple-400 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA] shadow-xl flex flex-col gap-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <h3 className="font-bold text-sm uppercase tracking-wider text-purple-800 border-b pb-2">Top Recruiters</h3>
              <div className="grid grid-cols-2 gap-4">
                {["Cognizant Media", "Wipro Digital", "TCS Commerce", "HCL Tech", "Sun TV Network", "Reliance Jio"].map((company, i) => (
                  <div key={i} className="bg-purple-50 p-4 rounded-xl flex items-center justify-center font-bold text-xs text-purple-950 border-2 border-b-4 border-r-4 border-purple-400 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA] hover:border-purple-400 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-none">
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
          <span className="text-purple-600 text-xs font-bold uppercase tracking-wider block font-sans">Testimonials</span>
          <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">
            What Our Students & Parents Say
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
                <span className="text-[10px] text-purple-600 mt-0.5 block">{rev.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-purple-600 text-xs font-bold uppercase tracking-wider block">Helpdesk</span>
            <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border-2 border-slate-200 overflow-hidden shadow-sm transition-all duration-300 hover:border-purple-300 hover:shadow-none">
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
              <span className="text-purple-600 text-xs font-bold uppercase tracking-wider block">Get In Touch</span>
              <h2 className="text-3xl font-extrabold text-vels-blue font-serif mt-2">Campus Office</h2>
            </div>
            
            <p className="text-vels-slate text-xs leading-relaxed">
              Have any direct queries or want to arrange a personal campus walkthrough? Visit our admission desk or ring us using direct details below.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-300">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Address</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-relaxed">
                    VELS Thiruvanmiyur Arts Campus,<br />
                    Kamraj Salai, West Thiruvanmiyur,<br />
                    Chennai - 600041, Tamil Nadu, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-300">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Phone Contact</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-none">
                    +91 44 2440 1000 / +91 44 2440 2000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-300">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[10px] text-vels-slate uppercase tracking-wider leading-none">Email Address</h4>
                  <p className="text-vels-blue text-xs font-semibold mt-1.5 leading-none">
                    artsadmissions@velsuniv.ac.in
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
                src="https://maps.google.com/maps?q=12.9787,80.2521&t=&z=15&ie=UTF8&iwloc=&output=embed"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
