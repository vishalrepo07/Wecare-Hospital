import { HeartPulse, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-brand-500 p-2 rounded-lg">
                <HeartPulse className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Wecare <span className="text-brand-400">Hospitals</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Providing world-class healthcare since 1995. Our mission is to deliver compassionate, high-quality medical services to our community.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-400 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-400 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-400 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-brand-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link to="/departments" className="hover:text-brand-400 transition-colors">Departments</Link></li>
              <li><Link to="/doctors" className="hover:text-brand-400 transition-colors">Find a Doctor</Link></li>
            </ul>
          </div>

          {/* Departments */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Departments</h4>
            <ul className="space-y-4">
              <li><Link to="/departments" className="hover:text-brand-400 transition-colors">Cardiology</Link></li>
              <li><Link to="/departments" className="hover:text-brand-400 transition-colors">Pediatrics</Link></li>
              <li><Link to="/departments" className="hover:text-brand-400 transition-colors">Orthopedics</Link></li>
              <li><Link to="/departments" className="hover:text-brand-400 transition-colors">Neurology</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-400 mt-1 shrink-0" />
                <span>123 Medical Drive, Health City, ST 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-400 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-400 shrink-0" />
                <span>contact@wecarehospitals.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Wecare Hospitals. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
