import { motion } from "motion/react";
import { CheckCircle, ShieldCheck, Heart, Award } from "lucide-react";
import { cn } from "../lib/utils";

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="container-custom space-y-24">
        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest">Our Story</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">Driving the Future of Healthcare.</h3>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Founded in 1995, Wecare Hospitals began with a simple vision: to provide exceptional medical care that is accessible to everyone. Over the decades, we have evolved into a leading healthcare institution, recognized for our clinical excellence and patient-centric approach.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Advanced Diagnostics",
                "World-class Surgeons",
                "24/7 Emergency Care",
                "Personalized Treatments"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-500" />
                  <span className="font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://picsum.photos/seed/about-hospital/800/800" 
              alt="Hospital Interior" 
              className="rounded-[40px] shadow-2xl object-cover aspect-square"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-[240px] space-y-2">
              <p className="text-4xl font-bold text-brand-600">25+</p>
              <p className="text-slate-600 font-medium">Years of clinical excellence and community trust.</p>
            </div>
          </motion.div>
        </section>

        {/* Mission/Vision/Values */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Our Mission",
              desc: "To deliver compassionate, high-quality healthcare that improves the lives of our patients and the community we serve.",
              icon: Heart,
              color: "bg-rose-50 text-rose-500"
            },
            {
              title: "Our Vision",
              desc: "To be the global leader in patient-centered healthcare, setting the standard for clinical excellence and innovation.",
              icon: ShieldCheck,
              color: "bg-emerald-50 text-emerald-500"
            },
            {
              title: "Our Values",
              desc: "Integrity, compassion, excellence, and collaboration are at the heart of everything we do at Wecare Hospitals.",
              icon: Award,
              color: "bg-amber-50 text-amber-500"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[40px] border border-slate-100 space-y-6 hover:shadow-xl transition-all"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", item.color)}>
                <item.icon className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </section>
      </div>
    </div>
  );
}
