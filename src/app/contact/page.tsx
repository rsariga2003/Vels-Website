"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, HelpCircle, Building } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(false);

    try {
      // Send message to our enquiry endpoint
      const res = await fetch("/api/admissions/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          programOfInterest: form.subject,
          message: form.message
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const departments = [
    { name: "General Admissions Office", phone: "+91 44 2266 2500 / 2501", email: "admissions@velsuniv.ac.in" },
    { name: "Controller of Examinations", phone: "+91 44 2266 2503", email: "coe@velsuniv.ac.in" },
    { name: "Hostel Welfare Warden Office", phone: "+91 44 2266 2515", email: "hostel@velsuniv.ac.in" },
    { name: "Career Placement Cell (CDC)", phone: "+91 44 2266 2520", email: "placements@velsuniv.ac.in" }
  ];

  return (
    <div className="bg-[#F7FAFC] pb-16 font-sans">
      
      {/* Banner */}
      <section className="bg-vels-blue text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-vels-navy to-vels-blue opacity-85"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-vels-gold text-xs font-bold uppercase tracking-wider">Get in Touch</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-3 font-serif">Contact Vels University</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-3xl border-2 border-vels-blue hover:border-vels-gold hover:shadow-[0_0_16px_rgba(245,158,11,0.2)] shadow-sm transition-all duration-300">
          <h2 className="text-2xl font-bold text-vels-blue font-serif mb-4 flex items-center gap-2">
            <Send className="text-vels-gold" size={24} />
            Send a Message
          </h2>
          <p className="text-vels-slate text-xs mb-6">
            If you have questions about programs, fees, eligibility, or documentation, send us a query and our representative will call you.
          </p>

          {success ? (
            <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-2xl text-sm mb-4">
              <p className="font-bold text-base">Message Sent Successfully!</p>
              <p className="mt-2 text-xs">Our academic support representative will contact you on your registered email/phone shortly.</p>
              <button 
                onClick={() => setSuccess(false)}
                className="mt-4 bg-vels-blue text-white font-bold px-4 py-2 rounded-lg text-xs hover:bg-vels-navy"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    maxLength={10}
                    pattern="[0-9]{10}"
                    placeholder="10-digit number"
                    value={form.phone}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      if (val.length <= 10) {
                        setForm({...form, phone: val});
                      }
                    }}
                    className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                  className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Subject / Program of Interest</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. B.Tech CSE Enquiry"
                  value={form.subject}
                  onChange={(e) => setForm({...form, subject: e.target.value})}
                  className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Message Detail</label>
                <textarea 
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({...form, message: e.target.value})}
                  className="w-full text-xs border border-vels-blue/15 rounded-lg px-3 py-2.5 focus:outline-none focus:border-vels-gold resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={submitting}
                className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold py-3 rounded-lg mt-2 transition-colors disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Submit Message"}
              </button>
            </form>
          )}
        </div>

        {/* Office Details & Helpline */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Main Info */}
          <div className="bg-vels-blue text-white p-6 rounded-3xl border border-vels-gold/20">
            <h3 className="font-serif font-bold text-lg text-vels-gold mb-4 border-b border-white/10 pb-2">Admissions Office</h3>
            <div className="flex flex-col gap-4 text-xs">
              <div className="flex gap-2.5 items-start">
                <MapPin className="text-vels-gold shrink-0 mt-0.5" size={16} />
                <p>Velan Nagar, P.V. Vaithiyalingam Road, Pallavaram, Chennai - 600117, Tamil Nadu, India</p>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone className="text-vels-gold shrink-0" size={16} />
                <p>+91 44 2266 2500 / 2501</p>
              </div>
              <div className="flex gap-2.5 items-center">
                <Mail className="text-vels-gold shrink-0" size={16} />
                <p>admissions@velsuniv.ac.in</p>
              </div>
            </div>
          </div>

          {/* Department Directory */}
          <div className="bg-white p-6 rounded-3xl border-2 border-vels-blue hover:border-vels-gold hover:shadow-[0_0_14px_rgba(245,158,11,0.2)] shadow-sm transition-all duration-300">
            <h3 className="font-bold text-sm text-vels-blue uppercase tracking-wider mb-4 border-b pb-2 flex items-center gap-1.5">
              <Building size={16} className="text-vels-gold" />
              Department Helplines
            </h3>
            <div className="space-y-4">
              {departments.map((dept, index) => (
                <div key={index} className="text-xs">
                  <p className="font-bold text-vels-blue">{dept.name}</p>
                  <p className="text-vels-slate mt-0.5">📞 {dept.phone}</p>
                  <p className="text-vels-slate mt-0.5">✉️ {dept.email}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Styled Campus Map Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white border-2 border-vels-blue hover:border-vels-gold hover:shadow-[0_0_16px_rgba(245,158,11,0.2)] p-6 rounded-3xl shadow-sm transition-all duration-300">
          <h3 className="font-serif font-bold text-xl text-vels-blue mb-4">Vels Campus Location</h3>
          
          {/* Mock Map Frame */}
          <div className="w-full h-80 bg-vels-blue/5 border border-vels-blue/10 rounded-2xl flex flex-col items-center justify-center text-center p-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-full bg-vels-blue text-vels-gold flex items-center justify-center font-bold text-lg mb-2">
              V
            </div>
            <h4 className="font-bold text-vels-blue text-sm">Pallavaram Main Campus, Chennai</h4>
            <p className="text-xs text-vels-slate max-w-sm mt-1">
              Located 4.5 km from Chennai International Airport and 2 km from Pallavaram Railway Station.
            </p>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noreferrer"
              className="mt-4 bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold px-4 py-2 rounded-lg transition-transform active:scale-95 flex items-center gap-1"
            >
              <span>Open in Google Maps</span>
              <HelpCircle size={12} />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
