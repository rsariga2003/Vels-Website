import React from "react";
import { Building, ShieldCheck, Compass, HeartPulse, Bus, Utensils } from "lucide-react";

export default function CampusLifePage() {
  const sections = [
    {
      title: "Hostel Facilities",
      desc: "Separate high-security hostels for boys and girls within the campus. Accommodations include AC & Non-AC single, double, and triple sharing rooms. Rooms are furnished with beds, writing desks, and closets. Laundry and cleaning services are managed on a structured schedule.",
      icon: <Building size={20} className="text-vels-gold" />
    },
    {
      title: "Cafeteria & Dining Mess",
      desc: "Hygienic multi-cuisine canteens and dining halls. Food is prepared in a highly clean steam-based kitchen. Mess offers healthy vegetarian and non-vegetarian menus, with weekly reviews led by the student hostel welfare committee.",
      icon: <Utensils size={20} className="text-vels-gold" />
    },
    {
      title: "Transportation Services",
      desc: "Vels University operates a fleet of 80+ buses traversing all key parts of Chennai city, including Tambaram, Pallavaram, Guindy, Velachery, and OMR. Students can request bus route slots during admission.",
      icon: <Bus size={20} className="text-vels-gold" />
    },
    {
      title: "Medical & Safety Facilities",
      desc: "24/7 on-campus health clinic with resident doctors and emergency ambulance transport. The campus is secured with CCTV systems and warden controls, ensuring absolute safety for hostellers.",
      icon: <HeartPulse size={20} className="text-vels-gold" />
    }
  ];

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Banner */}
      <section className="bg-vels-blue text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-vels-navy to-vels-blue opacity-85"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-wider">Campus Life & Recreation</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3 font-serif">Hostel Facilities & Student Services</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Main Services */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {sections.map((sect, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B] shadow-sm flex gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
              <div className="w-10 h-10 rounded-xl bg-vels-blue/5 flex items-center justify-center shrink-0">
                {sect.icon}
              </div>
              <div>
                <h3 className="font-bold text-base text-vels-blue">{sect.title}</h3>
                <p className="text-vels-slate text-xs mt-2 leading-relaxed">{sect.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Side Panel: Student Clubs */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Student Clubs Card */}
          <div className="bg-vels-blue text-white p-6 rounded-3xl border-2 border-b-4 border-r-4 border-vels-gold/70 hover:border-vels-blue hover:shadow-[6px_6px_0_0_#0F172A] transition-all duration-300 hover:-translate-y-1 hover:shadow-none">
            <h3 className="font-serif font-bold text-lg text-vels-gold mb-4 border-b border-white/10 pb-2">Student Clubs</h3>
            <ul className="space-y-3 text-xs text-white/80">
              <li>
                <p className="font-bold text-white">Vels Media Club</p>
                <p className="text-[10px] text-white/50 mt-0.5">Focuses on photography, campus reporting, and filmmaking.</p>
              </li>
              <li>
                <p className="font-bold text-white">Coding & AI Club</p>
                <p className="text-[10px] text-white/50 mt-0.5">Organizes weekend hackathons and software workshops.</p>
              </li>
              <li>
                <p className="font-bold text-white">Music & Cultural Guild</p>
                <p className="text-[10px] text-white/50 mt-0.5">Coordinates Aalapanai cultural events and musical band contests.</p>
              </li>
              <li>
                <p className="font-bold text-white">Rotaract & Social Welfare</p>
                <p className="text-[10px] text-white/50 mt-0.5">Volunteers for local cleanup and blood donation drives.</p>
              </li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}
