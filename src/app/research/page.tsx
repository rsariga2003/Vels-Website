import React from "react";
import { BookOpen, Award, Compass, ShieldCheck, HeartPulse } from "lucide-react";

export default function ResearchPage() {
  const centers = [
    { name: "Center for Drug Discovery", focus: "Cancer therapeutics, nanomedicine formulations, and plant-based extract analysis.", leader: "Dr. A. Srinivasan (School of Pharmacy)" },
    { name: "Center for Artificial Intelligence & Robotics", focus: "Autonomous agricultural drones, large language model fine-tuning, and edge compute computer vision.", leader: "Dr. Rajesh Kumar (School of Computing)" },
    { name: "Incubation & Startup Support Hub", focus: "Supporting student startups with office space, mentoring, seed capital, and legal registration assistance.", leader: "Shri. J. Ramachandran (Incubation Director)" }
  ];

  const projects = [
    { title: "DST-SERB Cancer Therapeutics Research", sponsor: "Department of Science and Technology, Govt of India", grant: "INR 85,00,000", status: "Active (2024-2027)" },
    { title: "AI-Powered Agritech Crop Disease Classifier", sponsor: "TNSCST, Tamil Nadu State Council for Science & Tech", grant: "INR 12,00,000", status: "Completed (2025)" }
  ];

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Banner */}
      <section className="bg-vels-blue text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-vels-navy to-vels-blue opacity-85"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-wider">Research & Innovation</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3 font-serif">Research Centers & Incubation Hub</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Research Centers & Funding */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Research Centers Grid */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-vels-blue/10 shadow-sm">
            <h2 className="text-2xl font-bold text-vels-blue font-serif mb-4 flex items-center gap-2">
              <Compass className="text-vels-gold" size={24} />
              Advanced Research Centers
            </h2>
            <p className="text-vels-slate text-xs leading-relaxed mb-6">
              Vels University hosts state-of-the-art research centers funded by corporate partners and government departments. We foster an interdisciplinary research ecosystem encouraging students to work on real-world industrial and clinical challenges.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {centers.map((center, index) => (
                <div key={index} className="border border-vels-blue/10 p-5 rounded-2xl bg-vels-light/30">
                  <h4 className="font-bold text-sm text-vels-blue">{center.name}</h4>
                  <p className="text-xs text-vels-slate mt-2 leading-relaxed"><strong>Focus:</strong> {center.focus}</p>
                  <p className="text-[10px] text-vels-gold font-bold mt-3">Director: {center.leader}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Funded Projects */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-vels-blue/10 shadow-sm">
            <h2 className="text-2xl font-bold text-vels-blue font-serif mb-4 flex items-center gap-2">
              <Award className="text-vels-gold" size={24} />
              Government Funded Projects
            </h2>
            <div className="flex flex-col gap-4">
              {projects.map((project, index) => (
                <div key={index} className="p-4 border-l-4 border-vels-blue bg-vels-light/40 rounded-r-xl">
                  <h4 className="font-bold text-xs md:text-sm text-vels-blue">{project.title}</h4>
                  <p className="text-[10px] text-vels-slate mt-1">Sponsor: {project.sponsor}</p>
                  <div className="flex justify-between items-center mt-3 text-[10px]">
                    <span className="font-bold text-vels-gold">Grant Amount: {project.grant}</span>
                    <span className="bg-vels-blue/10 text-vels-blue font-bold px-2 py-0.5 rounded">{project.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Incubation Hub, Patents, & Publications */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Publications & Patents Summary */}
          <div className="bg-vels-blue text-white p-6 rounded-3xl border border-vels-gold/20">
            <h3 className="font-serif font-bold text-lg text-vels-gold mb-3">Academic Output 2025</h3>
            <ul className="space-y-4 text-xs">
              <li className="flex gap-2">
                <span className="text-vels-gold font-bold">✓</span>
                <p><strong>1,200+ Publications:</strong> Indexed in Scopus and Web of Science journals.</p>
              </li>
              <li className="flex gap-2">
                <span className="text-vels-gold font-bold">✓</span>
                <p><strong>45+ Patents Filed:</strong> Covering medical diagnostics, agritech automation, and electronics systems.</p>
              </li>
              <li className="flex gap-2">
                <span className="text-vels-gold font-bold">✓</span>
                <p><strong>15+ Student Startups:</strong> Formed and incubated in the Vels Incubation Center.</p>
              </li>
            </ul>
          </div>

          {/* Startup Support Hub */}
          <div className="bg-white p-6 rounded-3xl border border-vels-blue/10">
            <h3 className="font-bold text-sm text-vels-blue uppercase tracking-wider mb-2 border-b pb-2">Startup Support Cell</h3>
            <p className="text-vels-slate text-xs leading-relaxed">
              We provide seed grants up to INR 5,00,000 for innovative student ideas. The cell assists with patent filings, company registration, trademark assistance, and venture capital networking.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
