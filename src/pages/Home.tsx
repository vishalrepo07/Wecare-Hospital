import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Activity, ShieldCheck, Users, Clock, Star, PlayCircle } from "lucide-react";
import { departments, doctors, getIcon } from "../data";
import AppointmentModal from "../components/AppointmentModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="pt-24 pb-12 bg-slate-50 min-h-screen">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">
          
          {/* Main Content Column */}
          <div className="space-y-8">
            {/* Sleek Hero Card */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="sleek-hero h-[260px] relative p-10 flex flex-col justify-center gap-4"
            >
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
                 <Activity className="w-full h-full stroke-[0.5]" />
              </div>
              <div className="relative z-10 space-y-3">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-none">
                  Excellence in <br /> Healthcare.
                </h1>
                <p className="text-brand-100 max-w-md text-lg font-medium opacity-90">
                  Providing world-class medical expertise with a compassionate touch for over 25 years.
                </p>
              </div>
            </motion.section>

            {/* Dashboard Row */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-8">
              {/* Departments Panel */}
              <section className="sleek-panel space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">Departments</h3>
                  <Link to="/departments" className="text-xs font-bold text-brand-600 hover:underline">View All</Link>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {departments.slice(0, 4).map((dept) => {
                    const Icon = getIcon(dept.icon);
                    return (
                      <Link 
                        key={dept.id} 
                        to="/departments" 
                        className="group p-4 border border-slate-100 rounded-xl text-center hover:border-brand-200 hover:bg-brand-50 transition-all"
                      >
                        <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center mx-auto mb-2 text-brand-600 group-hover:bg-brand-500 group-hover:text-white transition-all">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[13px] font-bold text-slate-700">{dept.name}</span>
                      </Link>
                    )
                  })}
                </div>
              </section>

              {/* Specialists Panel */}
              <section className="sleek-panel space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">Top Specialists</h3>
                  <Link to="/doctors" className="text-xs font-bold text-brand-600 hover:underline">Meet the Team</Link>
                </div>
                <div className="space-y-3">
                  {doctors.slice(0, 3).map((doc) => (
                    <div key={doc.id} className="flex items-center gap-4 p-3 border border-slate-100 rounded-xl hover:border-brand-100/50 transition-all bg-slate-50/50">
                      <img 
                        src={doc.image} 
                        alt={doc.name} 
                        className="w-14 h-14 rounded-xl object-cover grayscale hover:grayscale-0 transition-all"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-slate-900">{doc.name}</h4>
                        <p className="text-[12px] text-slate-500 font-medium">
                          {doc.specialization} • 15yrs Exp.
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300" />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Stats Summary row */}
            <div className="grid grid-cols-4 gap-6">
               {[
                 { label: "Doctors", val: "85+", icon: Users },
                 { label: "Rooms", val: "250+", icon: Activity },
                 { label: "Patients", val: "15k+", icon: ShieldCheck },
                 { label: "Experience", val: "25y", icon: Clock },
               ].map((s, i) => (
                 <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-200">
                    <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400">
                      <s.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-lg font-extrabold text-slate-900 leading-none">{s.val}</p>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-sans">{s.label}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          {/* Right Aside Column */}
          <aside className="space-y-8 sticky top-28">
            <section className="sleek-panel space-y-6">
              <h3 className="text-lg font-bold text-slate-900">Book Appointment</h3>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Patient Name</label>
                  <input type="text" placeholder="Enter full name" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Department</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all">
                    <option>Select department</option>
                    {departments.map(d => <option key={d.id}>{d.name}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Date</label>
                  <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all cursor-pointer" />
                </div>

                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full bg-brand-600 text-white font-bold h-14 rounded-xl shadow-lg shadow-brand-600/20 hover:bg-brand-700 transition-all active:scale-[0.98] mt-4"
                >
                  Schedule Consultation
                </button>
              </div>

              <div className="pt-6 border-t border-slate-100 space-y-3">
                <h4 className="text-[13px] font-bold text-slate-900">Why Wecare?</h4>
                <p className="text-[12px] text-slate-500 leading-relaxed font-medium">
                  Wecare Hospitals is a leading healthcare provider dedicated to clinical excellence and patient safety across 40+ specialties.
                </p>
              </div>
            </section>
          </aside>

        </div>
      </div>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}


