"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, LogOut, Calendar, Award, BookOpen, Clock, BadgeDollarSign, ShieldAlert, CheckCircle } from "lucide-react";

interface AttendanceItem {
  subject: string;
  conducted: number;
  attended: number;
}

interface MarksItem {
  subject: string;
  test1: number;
  test2: number;
  assignment: number;
  total: number;
}

interface TimetableSlot {
  time: string;
  subject: string;
  room: string;
}

interface TimetableDay {
  day: string;
  slots: TimetableSlot[];
}

interface StudentRecord {
  studentId: string;
  name: string;
  program: string;
  school: string;
  semester: number;
  attendance: AttendanceItem[];
  internalMarks: MarksItem[];
  timetable: TimetableDay[];
  fees: {
    total: number;
    paid: number;
    due: number;
    history: { date: string; amount: number; reference: string }[];
  };
}

export default function StudentPortal() {
  const router = useRouter();
  const [user, setUser] = useState<any | null>(null);
  const [record, setRecord] = useState<StudentRecord | null>(null);
  const [activeTab, setActiveTab] = useState<"attendance" | "marks" | "timetable" | "fees">("attendance");
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("vels_user");
    if (!savedUser) {
      router.push("/portal");
      return;
    }
    const parsedUser = JSON.parse(savedUser);
    if (parsedUser.role !== "student") {
      router.push("/portal");
      return;
    }
    setUser(parsedUser);

    // Fetch student academic records
    fetch(`/api/portal/student?studentId=${parsedUser.linkedId}`)
      .then(res => res.json())
      .then(data => setRecord(data))
      .catch(err => console.error(err));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("vels_user");
    router.push("/portal");
  };

  const handlePayFees = () => {
    if (!record) return;
    setPaying(true);
    setTimeout(() => {
      const updated = {
        ...record,
        fees: {
          total: record.fees.total,
          paid: record.fees.total,
          due: 0,
          history: [
            ...record.fees.history,
            { date: new Date().toISOString().split("T")[0], amount: record.fees.due, reference: "TXN" + Date.now().toString().substring(5) }
          ]
        }
      };
      setRecord(updated);
      setPaying(false);
      alert("Fee payment successful! Mock Transaction Completed.");
    }, 1500);
  };

  if (!user || !record) {
    return <div className="text-center py-20">Loading dashboard...</div>;
  }

  const tabs = [
    { id: "attendance", label: "Attendance Details", icon: <Clock size={16} /> },
    { id: "marks", label: "Internal Marks", icon: <Award size={16} /> },
    { id: "timetable", label: "Class Timetable", icon: <Calendar size={16} /> },
    { id: "fees", label: "Fee Payment", icon: <BadgeDollarSign size={16} /> }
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
              <span className="text-[10px] bg-vels-gold text-vels-blue font-bold px-2 py-0.5 rounded uppercase tracking-wider">Student Dashboard</span>
              <h1 className="text-xl md:text-2xl font-bold mt-1">{record.name}</h1>
              <p className="text-xs text-white/70">{record.program} | Semester {record.semester}</p>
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
              onClick={() => setActiveTab(tab.id as any)}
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
          
          {/* Attendance tab */}
          {activeTab === "attendance" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Academic Attendance Registry</h3>
              <div className="grid grid-cols-1 gap-4">
                {record.attendance.map((item, i) => {
                  const pct = Math.round((item.attended / item.conducted) * 100) || 0;
                  const isEligible = pct >= 75;

                  return (
                    <div key={i} className="flex justify-between items-center border border-vels-blue/10 p-4 rounded-xl flex-wrap gap-4">
                      <div>
                        <p className="font-bold text-xs md:text-sm text-vels-blue">{item.subject}</p>
                        <p className="text-[10px] text-vels-slate mt-1">Conducted: {item.conducted} | Attended: {item.attended}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                          isEligible ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}>
                          {pct}%
                        </span>
                        {isEligible ? (
                          <CheckCircle className="text-green-600" size={16} />
                        ) : (
                          <ShieldAlert className="text-vels-crimson" size={16} />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Internal Marks Tab */}
          {activeTab === "marks" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Continuous Internal Assessment (CIA)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-vels-blue/10 text-vels-slate">
                      <th className="pb-3 font-semibold">Subject</th>
                      <th className="pb-3 font-semibold text-center">Test 1 (25)</th>
                      <th className="pb-3 font-semibold text-center">Test 2 (25)</th>
                      <th className="pb-3 font-semibold text-center">Assignment (10)</th>
                      <th className="pb-3 font-semibold text-center">Total CIA (60)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.internalMarks.map((item, i) => (
                      <tr key={i} className="border-b last:border-0 border-vels-blue/5 text-vels-blue">
                        <td className="py-3 font-bold">{item.subject}</td>
                        <td className="py-3 text-center">{item.test1}</td>
                        <td className="py-3 text-center">{item.test2}</td>
                        <td className="py-3 text-center">{item.assignment}</td>
                        <td className="py-3 text-center font-extrabold text-vels-gold">{item.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Timetable Tab */}
          {activeTab === "timetable" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Academic Timetable</h3>
              <div className="flex flex-col gap-6">
                {record.timetable.map((day, i) => (
                  <div key={i}>
                    <h4 className="font-extrabold text-xs text-vels-gold uppercase tracking-wider mb-2.5">{day.day}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {day.slots.map((slot, idx) => (
                        <div key={idx} className="bg-vels-light/40 border border-vels-blue/5 p-3 rounded-lg text-xs flex flex-col gap-1">
                          <span className="font-bold text-vels-blue">{slot.subject}</span>
                          <span className="text-[10px] text-vels-slate flex items-center gap-1">
                            <Clock size={10} />
                            {slot.time}
                          </span>
                          <span className="text-[9px] bg-vels-blue/5 px-2 py-0.5 rounded w-fit mt-1">Room: {slot.room}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fees tab */}
          {activeTab === "fees" && (
            <div>
              <h3 className="text-lg font-bold text-vels-blue mb-6 border-b pb-2">Fee Registry & Payment</h3>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-vels-light/50 border border-vels-blue/5 rounded-xl">
                  <span className="text-[10px] font-bold text-vels-slate block">Total Fees</span>
                  <span className="text-lg font-extrabold text-vels-blue mt-1 block">INR {record.fees.total.toLocaleString()}</span>
                </div>
                <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
                  <span className="text-[10px] font-bold text-green-700 block">Paid Amount</span>
                  <span className="text-lg font-extrabold text-green-800 mt-1 block">INR {record.fees.paid.toLocaleString()}</span>
                </div>
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                  <span className="text-[10px] font-bold text-vels-crimson block">Due Balance</span>
                  <span className="text-lg font-extrabold text-vels-crimson mt-1 block">INR {record.fees.due.toLocaleString()}</span>
                </div>
              </div>

              {record.fees.due > 0 ? (
                <div className="bg-vels-light border border-vels-blue/10 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                  <div>
                    <h4 className="font-bold text-xs text-vels-blue">Outstanding Tuition Balance Due</h4>
                    <p className="text-[10px] text-vels-slate mt-0.5">Please pay before exam registration closes.</p>
                  </div>
                  <button 
                    onClick={handlePayFees}
                    disabled={paying}
                    className="bg-vels-gold text-vels-blue hover:bg-yellow-500 px-6 py-2.5 rounded-lg text-xs font-bold transition-all disabled:opacity-50"
                  >
                    {paying ? "Processing..." : "Pay Balance Online"}
                  </button>
                </div>
              ) : (
                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-xs flex gap-2 items-center mb-8">
                  <CheckCircle size={16} />
                  <span><strong>All fees paid:</strong> No outstanding dues for this semester.</span>
                </div>
              )}

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-vels-gold mb-3 border-b pb-1">Payment History</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-vels-blue/10 text-vels-slate">
                        <th className="pb-2 font-semibold">Payment Date</th>
                        <th className="pb-2 font-semibold">Reference Transaction</th>
                        <th className="pb-2 font-semibold text-right">Amount Paid</th>
                      </tr>
                    </thead>
                    <tbody>
                      {record.fees.history.map((h, index) => (
                        <tr key={index} className="border-b last:border-0 border-vels-blue/5 text-vels-blue">
                          <td className="py-2.5">{h.date}</td>
                          <td className="py-2.5 font-mono text-[11px]">{h.reference}</td>
                          <td className="py-2.5 text-right font-bold">INR {h.amount.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
