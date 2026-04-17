import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { departments, doctors } from "../data";
import { Search, MapPin, Calendar, ArrowUpRight } from "lucide-react";
import { cn } from "../lib/utils";
import AppointmentModal from "../components/AppointmentModal";

export default function Doctors() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState<string | undefined>();

  const filteredDoctors = doctors.filter(doc => {
    const matchesFilter = filter === "All" || doc.department === filter;
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase()) || 
                         doc.specialization.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleBook = (id: string) => {
    setSelectedDocId(id);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="container-custom space-y-16">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-6">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest">Our Team</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">Meet Our World-Class Specialists.</h3>
            </div>
            <p className="text-lg text-slate-600">
              Our doctors are leaders in their fields, dedicated to providing ethical and advanced medical care.
            </p>
          </div>
          
          <div className="relative group w-full md:max-w-xs">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search by name or specialty..."
              className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        {/* Filter Tabs */}
        <div className="flex flex-nowrap overflow-x-auto gap-2 pb-4 no-scrollbar">
          {["All", ...departments.map(d => d.name)].map((dept) => (
            <button
              key={dept}
              onClick={() => setFilter(dept)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
                filter === dept 
                  ? "bg-brand-500 text-white border-brand-500 shadow-lg shadow-brand-500/20" 
                  : "bg-white text-slate-500 border-slate-200 hover:border-brand-300"
              )}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredDoctors.map((doc, i) => (
              <motion.div
                key={doc.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group sleek-panel overflow-hidden flex flex-col hover:shadow-xl transition-all p-0"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                   <img 
                    src={doc.image} 
                    alt={doc.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                   />
                   <div className="absolute top-6 left-6">
                     <span className="bg-white/95 backdrop-blur-md text-brand-600 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest shadow-sm">
                       {doc.department}
                     </span>
                   </div>
                </div>
                <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h4 className="text-xl font-extrabold text-slate-900 leading-tight">{doc.name}</h4>
                      <p className="text-brand-600 font-bold text-[13px] tracking-wide uppercase">{doc.specialization}</p>
                    </div>
                    <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed font-medium">{doc.bio}</p>
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
                       <Calendar className="w-4 h-4" />
                       <span className="truncate">{doc.availability.join(", ")}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleBook(doc.id)}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-600 transition-all group/btn"
                  >
                    Book Appointment <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>


        {filteredDoctors.length === 0 && (
          <div className="text-center py-24 space-y-4">
            <div className="bg-slate-100 p-6 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
              <Search className="w-10 h-10 text-slate-300" />
            </div>
            <h5 className="text-xl font-bold text-slate-900">No Doctors Found</h5>
            <p className="text-slate-500">We couldn't find any specialists matching your search criteria.</p>
            <button 
              onClick={() => {setSearch(""); setFilter("All");}} 
              className="text-brand-600 font-bold underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      <AppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedDoctorId={selectedDocId} 
      />
    </div>
  );
}
