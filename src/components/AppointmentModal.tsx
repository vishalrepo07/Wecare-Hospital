import { useState, FormEvent, useEffect } from "react";
import { X, Calendar, Clock, User, Mail, ChevronRight, CheckCircle2, Lock, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { departments, doctors } from "../data";
import { useAuth } from "../contexts/AuthContext";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";
import AuthModal from "./AuthModal";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDoctorId?: string;
}

export default function AppointmentModal({ isOpen, onClose, selectedDoctorId }: AppointmentModalProps) {
  const { user, profile } = useAuth();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: profile?.name || user?.displayName || "",
    email: user?.email || "",
    department: doctors.find(d => d.id === selectedDoctorId)?.department || "",
    doctorId: selectedDoctorId || "",
    date: "",
    time: ""
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: profile?.name || user.displayName || prev.name,
        email: user.email || prev.email
      }));
    }
  }, [user, profile]);

  const selectedDepartmentDoctors = doctors.filter(d => d.department === formData.department);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "appointments"), {
        userId: user.uid,
        userName: formData.name,
        userEmail: formData.email,
        department: formData.department,
        doctorId: formData.doctorId,
        doctorName: doctors.find(d => d.id === formData.doctorId)?.name || "Unknown",
        date: formData.date,
        time: formData.time,
        status: "pending",
        createdAt: serverTimestamp()
      });
      setIsSuccess(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "appointments");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8">
          {isSuccess ? (
            <div className="py-12 text-center space-y-6">
              <div className="flex justify-center">
                <div className="bg-emerald-100 p-4 rounded-full">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Appointment Confirmed!</h2>
              <p className="text-slate-600 max-w-sm mx-auto">
                Thank you, {formData.name}. We've sent a confirmation email to {formData.email} with your appointment details.
              </p>
              <button
                onClick={onClose}
                className="bg-brand-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-600 transition-all"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Book Appointment</h2>
                {!user && (
                   <div className="mt-4 p-4 bg-brand-50 rounded-2xl border border-brand-100 flex items-center gap-3">
                     <Lock className="w-5 h-5 text-brand-600" />
                     <div>
                       <p className="text-[13px] font-bold text-slate-900">Sign in required</p>
                       <p className="text-[12px] text-slate-500 font-medium">Please sign in to proceed with your booking.</p>
                     </div>
                     <button 
                       type="button"
                       onClick={() => setIsAuthModalOpen(true)}
                       className="ml-auto text-xs font-bold text-brand-600 hover:underline"
                     >
                       Sign In
                     </button>
                   </div>
                )}
                <p className="text-slate-500 mt-2">Fast and secure booking with our experts.</p>
                
                {/* Progress bar */}
                <div className="mt-6 flex gap-2">
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      className={cn(
                        "h-1.5 flex-1 rounded-full transition-all duration-500",
                        step >= s ? "bg-brand-500" : "bg-slate-100"
                      )}
                    />
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            required
                            type="text"
                            placeholder="John Doe"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            required
                            type="email"
                            placeholder="john@example.com"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!formData.name || !formData.email}
                        className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next Step <ChevronRight className="w-5 h-5" />
                      </button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Department</label>
                        <select
                          required
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                          value={formData.department}
                          onChange={(e) => setFormData({ ...formData, department: e.target.value, doctorId: "" })}
                        >
                          <option value="">Select Department</option>
                          {departments.map(dept => (
                            <option key={dept.id} value={dept.name}>{dept.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Doctor</label>
                        <select
                          required
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                          value={formData.doctorId}
                          onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                          disabled={!formData.department}
                        >
                          <option value="">Select Doctor</option>
                          {selectedDepartmentDoctors.map(doc => (
                            <option key={doc.id} value={doc.id}>{doc.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="flex-1 bg-slate-100 text-slate-700 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          disabled={!formData.department || !formData.doctorId}
                          className="flex-[2] bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next Step <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                            <Calendar className="w-4 h-4" /> Date
                          </label>
                          <input
                            required
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                            <Clock className="w-4 h-4" /> Time
                          </label>
                          <input
                            required
                            type="time"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="bg-brand-50 p-4 rounded-2xl space-y-2 border border-brand-100">
                        <p className="text-xs font-bold text-brand-600 uppercase tracking-widest">Summary</p>
                        <p className="text-slate-700 text-sm">
                          Requesting appointment with <span className="font-bold">{doctors.find(d => d.id === formData.doctorId)?.name}</span> in {formData.department} department.
                        </p>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="flex-1 bg-slate-100 text-slate-700 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting || !formData.date || !formData.time}
                          className="flex-[2] bg-brand-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-600 transition-all disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            "Confirm Booking"
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </>
          )}
        </div>
      </motion.div>
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode="signin"
      />
    </div>
  );
}
