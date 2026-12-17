import React, { useState } from 'react';
import { 
  GraduationCap, 
  ChevronRight, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin 
} from 'lucide-react';

export default function Footer({ onOpenConsultation, onNavigate }) {
  const [logoError, setLogoError] = useState(false);

  const handleNav = (view, targetId = null) => {
    if (onNavigate) onNavigate(view);
    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative z-20 w-full bg-[#EBF4FE] border-t border-blue-100/80 text-slate-700 font-sans mt-auto">
      {/* ─── MAIN FOOTER CONTENT ─── */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* ────────────────── COL 1: BRAND LOGO (IMAGE ONLY, LARGER) (4 cols) ────────────────── */}
          <div className="lg:col-span-4 space-y-4">
            <div 
              onClick={() => handleNav('home')} 
              className="inline-flex items-center cursor-pointer group select-none"
            >
              {!logoError ? (
                <img
                  src="/spearhead-logo.png"
                  alt="Spearhead Study Abroad"
                  className="h-11 sm:h-13 md:h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-9 h-9 text-[#0066FF] stroke-[2.2]" />
                  <span className="text-2xl font-bold text-[#0066FF] tracking-tight">Spearhead</span>
                </div>
              )}
            </div>

            <p className="text-sm text-slate-600 leading-relaxed pr-2 sm:pr-6">
              Official Representatives of 100+ Universities & Colleges in Turkey. As your trusted study abroad advisor! Spearhead was established in 2018.
            </p>
          </div>

          {/* ────────────────── COL 2: FOR STUDENTS (2 cols) ────────────────── */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-[#0066FF]">For Students</h4>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <button
                  onClick={onOpenConsultation}
                  className="text-[#FF6600] hover:text-[#E65C00] font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  Apply Now
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('home', 'programs-catalog')}
                  className="text-slate-600 hover:text-[#0066FF] transition cursor-pointer"
                >
                  Programs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('home', 'programs-catalog')}
                  className="text-slate-600 hover:text-[#0066FF] transition cursor-pointer"
                >
                  Universities
                </button>
              </li>
            </ul>
          </div>

          {/* ────────────────── COL 3: COMPANY (2 cols) ────────────────── */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-[#0066FF]">Company</h4>
            <ul className="space-y-2 text-sm font-medium text-slate-600">
              <li>
                <button
                  onClick={() => handleNav('home', 'about-section')}
                  className="hover:text-[#0066FF] transition cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('partner')}
                  className="hover:text-[#0066FF] transition cursor-pointer"
                >
                  Be our Partner
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('top-10-universities')}
                  className="hover:text-[#0066FF] transition cursor-pointer"
                >
                  Top Universities
                </button>
              </li>
            </ul>
          </div>

          {/* ────────────────── COL 4: LEGAL (2 cols) ────────────────── */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-[#0066FF]">Legal</h4>
            <ul className="space-y-2 text-sm font-medium text-slate-600">
              <li>
                <button 
                  onClick={() => alert('Spearhead adheres to international student data protection and privacy policies.')}
                  className="hover:text-[#0066FF] transition cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('All placements are conducted in official partnership with accredited Turkish higher education institutions.')}
                  className="hover:text-[#0066FF] transition cursor-pointer"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* ────────────────── COL 5: OUR LOCATIONS & APPLY BUTTON (2 cols) ────────────────── */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-[#0066FF]">Our Locations</h4>
            <ul className="space-y-1.5 text-sm font-medium text-slate-600">
              <li className="flex items-center gap-1 hover:text-[#0066FF] transition cursor-pointer">
                <span>Istanbul</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="flex items-center gap-1 hover:text-[#0066FF] transition cursor-pointer">
                <span>Pakistan</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="flex items-center gap-1 hover:text-[#0066FF] transition cursor-pointer">
                <span>Nigeria</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="flex items-center gap-1 hover:text-[#0066FF] transition cursor-pointer">
                <span>India</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="flex items-center gap-1 hover:text-[#0066FF] transition cursor-pointer">
                <span>Iran</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
            </ul>

            {/* Prominent Orange Action Button */}
            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="w-full px-5 py-2.5 bg-[#FF6600] hover:bg-[#E65C00] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ─── BOTTOM CONTACT & SOCIAL BAR ─── */}
      <div className="w-full border-t border-blue-200/60 bg-[#E1EEFD]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-600">
          
          {/* Left: Contact Info */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
            <a 
              href="tel:+923455934564" 
              className="flex items-center gap-1.5 hover:text-[#0066FF] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>+92 345 5934564</span>
            </a>
            <a 
              href="mailto:info@spearheadconsultants.com" 
              className="flex items-center gap-1.5 hover:text-[#0066FF] transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>info@spearheadconsultants.com</span>
            </a>
          </div>

          {/* Center: Social Links */}
          <div className="flex items-center gap-4 text-[#0066FF]">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-7 h-7 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-[#0066FF] shadow-xs transition hover:scale-110"
              title="Facebook"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-7 h-7 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-[#0066FF] shadow-xs transition hover:scale-110"
              title="Twitter"
            >
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-7 h-7 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-[#0066FF] shadow-xs transition hover:scale-110"
              title="Instagram"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-7 h-7 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-[#0066FF] shadow-xs transition hover:scale-110"
              title="LinkedIn"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Right: Copyright */}
          <div className="text-center md:text-right text-slate-500">
            © Spearhead {new Date().getFullYear()} | All Rights Reserved
          </div>

        </div>
      </div>
    </footer>
  );
}