import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, HeartPulse, UserCircle2, LogOut } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import AuthModal from "./AuthModal";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Departments", href: "/departments" },
  { name: "Doctors", href: "/doctors" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { user, profile, isAdmin, signOut } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-20 flex items-center border-b border-transparent",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-slate-200"
            : "bg-white"
        )}
      >
        <div className="container-custom flex items-center justify-between w-full">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-brand-600 p-2 rounded-lg">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Wecare <span className="text-brand-600 font-extrabold">Hospitals</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "text-[14px] font-semibold transition-colors hover:text-brand-600",
                    location.pathname === link.href
                      ? "text-brand-600"
                      : "text-slate-500"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  className={cn(
                    "text-[14px] font-semibold transition-colors hover:text-brand-600",
                    location.pathname === "/admin"
                      ? "text-brand-600"
                      : "text-brand-500"
                  )}
                >
                  Admin Portal
                </Link>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-red-50 text-red-600 px-4 py-2 rounded-full text-[12px] font-bold border border-red-100 hidden lg:block tracking-wide">
                24/7 EMERGENCY: (555) 0123-4567
              </div>

              {user ? (
                <div className="relative group">
                  <button className="flex items-center gap-2 pl-2 pr-4 py-2 bg-slate-50 rounded-full border border-slate-100 hover:bg-slate-100 transition-all">
                    <UserCircle2 className="w-6 h-6 text-brand-600" />
                    <span className="text-sm font-bold text-slate-700 max-w-[100px] truncate">
                      {profile?.name || user.displayName || 'User'}
                    </span>
                  </button>
                  <div className="absolute right-0 top-full pt-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all">
                    <div className="bg-white border border-slate-100 rounded-xl shadow-xl p-2 w-48">
                      {isAdmin && (
                        <Link 
                          to="/admin"
                          className="w-full flex items-center gap-2 px-4 py-2.5 text-slate-700 hover:bg-slate-50 rounded-lg transition-all text-sm font-bold"
                        >
                          Dashboard
                        </Link>
                      )}
                      <button 
                        onClick={() => signOut()}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-all text-sm font-bold"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="bg-brand-600 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-brand-700 transition-all"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>


        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="container-custom py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "text-lg font-medium py-2",
                    location.pathname === link.href
                      ? "text-brand-600"
                      : "text-slate-600"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                {user ? (
                  <>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="flex items-center justify-center gap-2 w-full py-3 text-brand-600 bg-brand-50 rounded-xl font-bold"
                        onClick={() => setIsOpen(false)}
                      >
                         Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => { signOut(); setIsOpen(false); }}
                      className="flex items-center justify-center gap-2 w-full py-3 text-red-600 bg-red-50 rounded-xl font-bold"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => { setIsAuthModalOpen(true); setIsOpen(false); }}
                    className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </nav>
    </>
  );
}
