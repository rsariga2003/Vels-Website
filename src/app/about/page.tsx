import React from "react";
import { ShieldCheck, Award, Target, Landmark, Compass, History } from "lucide-react";

export default function AboutPage() {
  const leadership = [
    { role: "Chancellor", name: "Dr. Ishari K. Ganesh", msg: "Our goal is to create a dynamic ecosystem that equips young minds with advanced competencies. Vels stands as a bridge between conventional learning and futuristic professional practices." },
    { role: "Vice Chancellor", name: "Dr. S. Sriman Narayanan", msg: "Academic rigour combined with deep industrial exposure is the core of our pedagogy. We prepare students for global research and innovation challenges." },
    { role: "Chairman Message", name: "Shri. J. Ramachandran", msg: "By investing in world-class research centers and modern smart learning infrastructures, Vels ensures that every graduate stands out in the global workspace." }
  ];

  const milestones = [
    { year: "1992", event: "Establishment of the Vels Group of Institutions in Chennai." },
    { year: "2008", event: "Declared a Deemed to be University under Section 3 of the UGC Act 1956." },
    { year: "2018", event: "Achieved prestigious NAAC 'A' grade accreditation." },
    { year: "2025", event: "Consistently ranked among the top 100 higher education institutes in NIRF." }
  ];

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Banner */}
      <section className="bg-vels-blue text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-vels-navy to-vels-blue opacity-85"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-wider">A Legacy of Knowledge</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3 font-serif">About Vels University</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Core Info & Milestones */}
        <div className="lg:col-span-2 flex flex-col gap-10">
          
          {/* Vision & Mission */}
          <div className="bg-white p-8 rounded-2xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <div>
              <div className="flex items-center gap-2 text-vels-gold mb-3">
                <Compass size={20} />
                <h3 className="font-bold text-sm uppercase tracking-wider">Our Vision</h3>
              </div>
              <p className="text-vels-slate text-xs leading-relaxed">
                To excel in higher education and research, empowering student scholars with value-based education, modern industrial skills, and entrepreneurial instincts to serve society and humanity.
              </p>
            </div>
            <div className="border-t md:border-t-0 md:border-l border-vels-blue/10 pt-6 md:pt-0 md:pl-8">
              <div className="flex items-center gap-2 text-vels-gold mb-3">
                <Target size={20} />
                <h3 className="font-bold text-sm uppercase tracking-wider">Our Mission</h3>
              </div>
              <p className="text-vels-slate text-xs leading-relaxed">
                Provide student-centric premium training. Establish advanced laboratories and research centers. Foster international academic exchange and collaborate with top industry giants to ensure student success.
              </p>
            </div>
          </div>

          {/* Messages from Leadership */}
          <div>
            <h2 className="text-2xl font-bold text-vels-blue font-serif mb-6 border-b border-vels-blue/10 pb-3 flex items-center gap-2">
              <Landmark size={22} className="text-vels-gold" />
              University Leadership
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {leadership.map((l, i) => (
                <div key={i} className="bg-white border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
                  <span className="text-[10px] font-bold text-vels-gold uppercase tracking-wider">{l.role}</span>
                  <h4 className="font-bold text-sm text-vels-blue mt-1">{l.name}</h4>
                  <p className="text-vels-slate text-xs mt-3 leading-relaxed italic">
                    "{l.msg}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* History / Timeline */}
          <div>
            <h2 className="text-2xl font-bold text-vels-blue font-serif mb-6 border-b border-vels-blue/10 pb-3 flex items-center gap-2">
              <History size={22} className="text-vels-gold" />
              University History
            </h2>
            <div className="relative border-l-2 border-vels-blue/50 pl-6 ml-4 space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 bg-vels-blue rounded-full border-4 border-white flex items-center justify-center"></div>
                  <span className="text-vels-gold font-bold text-sm leading-none block">{m.year}</span>
                  <p className="text-vels-slate text-xs mt-1.5 leading-relaxed">{m.event}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Accreditations & Side Profile */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Rankings Card */}
          <div className="bg-vels-blue text-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-gold/70 hover:border-vels-blue hover:shadow-[6px_6px_0_0_#0F172A] relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/5 rounded-full"></div>
            <h3 className="font-serif font-bold text-xl text-vels-gold mb-4">Accreditations & Honors</h3>
            <ul className="space-y-4">
              <li className="flex gap-3.5 items-start">
                <ShieldCheck className="text-vels-gold shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="font-bold text-xs">NAAC Grade 'A' status</h4>
                  <p className="text-[10px] text-white/60 mt-0.5">High rating indicating top-tier teaching, infrastructure, and learning resources.</p>
                </div>
              </li>
              <li className="flex gap-3.5 items-start">
                <Award className="text-vels-gold shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="font-bold text-xs">NIRF Top 100</h4>
                  <p className="text-[10px] text-white/60 mt-0.5">Ranked highly in Pharmacy and Management categories across India.</p>
                </div>
              </li>
              <li className="flex gap-3.5 items-start">
                <Landmark className="text-vels-gold shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="font-bold text-xs">UGC Recognised Category</h4>
                  <p className="text-[10px] text-white/60 mt-0.5">Deemed university empowered to grant degrees in engineering, law, pharmacy, and sciences.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Strategic Plans */}
          <div className="bg-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <h3 className="font-bold text-sm text-vels-blue uppercase tracking-wider mb-4 border-b pb-2">Strategic Vision 2030</h3>
            <p className="text-vels-slate text-xs leading-relaxed">
              Vels University aims to expand its research hubs into artificial intelligence, aerospace engineering, and nanomedicine, while setting up a fully digital ecosystem incorporating virtual reality learning platforms and remote laboratory simulations.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
