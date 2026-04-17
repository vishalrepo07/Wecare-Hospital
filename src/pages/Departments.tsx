import { motion } from "motion/react";
import { departments, getIcon } from "../data";
import { Activity, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Departments() {
  return (
    <div className="pt-32 pb-24">
      <div className="container-custom space-y-20">
        <header className="max-w-2xl space-y-6">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest">Departments</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">Specialized Care for Every Need.</h3>
          </div>
          <p className="text-lg text-slate-600">
            We offer a wide range of medical services across multiple specialties, ensuring comprehensive care under one roof.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {departments.map((dept, i) => {
            const Icon = getIcon(dept.icon);
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group sleek-panel flex flex-col md:flex-row gap-8 hover:shadow-xl transition-all"
              >
                <div className="w-20 h-20 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 shrink-0 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500">
                  <Icon className="w-10 h-10" />
                </div>
                <div className="space-y-6 flex-1">
                  <div className="space-y-3">
                    <h4 className="text-2xl font-extrabold text-slate-900 leading-tight">{dept.name}</h4>
                    <p className="text-slate-600 leading-relaxed italic pr-6 text-sm font-medium">{dept.description}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Our Specialists</p>
                    <div className="flex flex-wrap gap-2">
                       {dept.doctors.map(doc => (
                         <span key={doc.id} className="text-xs font-bold bg-slate-50 text-slate-500 px-3 py-1.5 rounded-lg border border-slate-100">
                           {doc.name}
                         </span>
                       ))}
                    </div>
                  </div>

                  <Link 
                    to="/doctors" 
                    className="inline-flex items-center gap-2 text-brand-600 font-bold group/btn text-sm"
                  >
                    View Specialists <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </section>


        {/* Call to action */}
        <section className="bg-slate-900 rounded-[48px] p-12 lg:p-20 relative overflow-hidden text-center lg:text-left">
          <div className="absolute top-0 right-0 p-12 text-white/5 pointer-events-none">
            <Activity className="w-64 h-64" />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl space-y-6">
              <h4 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Need Urgent Help?</h4>
              <p className="text-xl text-slate-400">Our emergency department is open 24/7. Call us or visit our trauma center immediately.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <Link 
                to="/doctors"
                className="bg-brand-500 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-brand-600 transition-all"
              >
                Book Appointment
              </Link>
              <a 
                href="tel:+15551234567"
                className="bg-white/10 text-white px-10 py-5 rounded-2xl font-bold text-lg backdrop-blur-sm hover:bg-white/20 transition-all border border-white/10"
              >
                Call Hotline
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
