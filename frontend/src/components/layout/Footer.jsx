// Exact file location: frontend/src/components/layout/Footer.jsx

import React, { useState } from 'react';
import {
  GraduationCap,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react';

const STUDENT_LINKS = [
  { label: 'Apply Now', action: 'apply' },
  { label: 'Programs', action: 'programs' },
  { label: 'Universities', action: 'programs' },
];

const COMPANY_LINKS = [
  { label: 'About Us', action: 'about' },
  { label: 'Be our Partner', action: 'partner' },
  { label: 'Top Universities', action: 'top-10-universities' },
];

const LEGAL_LINKS = [
  {
    label: 'Privacy Policy',
    message:
      'Spearhead adheres to international student data protection and privacy policies.',
  },
  {
    label: 'Terms & Conditions',
    message:
      'All placements are conducted in official partnership with accredited Turkish higher education institutions.',
  },
];

const OFFICES = [
  { city: 'Lahore', country: 'Pakistan' },
  { city: 'Rawalpindi', country: 'Pakistan' },
];

const SOCIALS = [
  { label: 'Facebook', href: 'https://facebook.com', Icon: Facebook },
  { label: 'Twitter', href: 'https://twitter.com', Icon: Twitter },
  { label: 'Instagram', href: 'https://instagram.com', Icon: Instagram },
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: Linkedin },
];

const LINK_CLS =
  'group inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition hover:text-[#fcc434]';

function FooterHeading({ children }) {
  return (
    <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#fcc434]">
      {children}
    </h4>
  );
}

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

  const runAction = (action) => {
    if (action === 'apply') return onOpenConsultation && onOpenConsultation();
    if (action === 'programs') return handleNav('home', 'programs-catalog');
    if (action === 'about') return handleNav('home', 'about-section');
    if (action === 'partner') return handleNav('partner');
    if (action === 'top-10-universities') return handleNav('top-10-universities');
  };

  return (
    <footer className="relative z-20 mt-auto w-full overflow-hidden bg-[#0B2A5C] font-sans text-white">
      {/* Decorative glows */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#1f7aae]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#f5b73b]/10 blur-3xl" />

      {/* Gold top rule */}
      <div className="h-1 w-full bg-gradient-to-r from-[#f5b73b] via-[#fcc434] to-[#f5b73b]" />

      {/* Main content */}
      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="group inline-flex cursor-pointer select-none items-center rounded-2xl bg-white px-4 py-3 shadow-lg shadow-black/20 transition hover:-translate-y-0.5"
              aria-label="Spearhead home"
            >
              {!logoError ? (
                <img
                  src="/spearhead-logo.png"
                  alt="Spearhead Study Abroad"
                  className="h-12 w-auto object-contain"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="flex items-center gap-2 text-xl font-extrabold text-[#14305a]">
                  <GraduationCap className="h-7 w-7 text-[#1f7aae]" />
                  Spearhead
                </span>
              )}
            </button>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              Official Representatives of 100+ Universities & Colleges in Turkey. As your trusted
              study abroad advisor, Spearhead was established in 2018.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#fcc434]/30 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#fcc434]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#fcc434]" />
              Established 2026
            </div>
          </div>

          {/* Students */}
          <div className="lg:col-span-2">
            <FooterHeading>For Students</FooterHeading>
            <ul className="mt-5 space-y-3">
              {STUDENT_LINKS.map((link) => (
                <li key={link.label}>
                  <button type="button" onClick={() => runAction(link.action)} className={LINK_CLS}>
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <FooterHeading>Company</FooterHeading>
            <ul className="mt-5 space-y-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <button type="button" onClick={() => runAction(link.action)} className={LINK_CLS}>
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <FooterHeading>Legal</FooterHeading>
            <ul className="mt-5 space-y-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => alert(link.message)}
                    className={LINK_CLS}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices + CTA */}
          <div className="lg:col-span-2">
            <FooterHeading>Our Offices</FooterHeading>
            <ul className="mt-5 space-y-3">
              {OFFICES.map((office) => (
                <li
                  key={office.city}
                  className="flex items-start gap-2.5 text-sm font-medium text-white/70"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#fcc434]">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block font-bold text-white">{office.city}</span>
                    <span className="text-xs text-white/50">{office.country}</span>
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f5b73b] px-5 py-3 text-sm font-extrabold text-[#14305a] shadow-[0_6px_18px_rgba(245,183,59,0.3)] transition hover:bg-[#fcc434]"
            >
              Apply Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 bg-[#082150]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-5 text-xs font-medium text-white/65 sm:px-10 md:flex-row lg:px-14">
          {/* Contact */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-start">
            <a
              href="tel:+923455934564"
              className="flex items-center gap-2 transition hover:text-[#fcc434]"
            >
              <Phone className="h-3.5 w-3.5 text-[#fcc434]" />
              <span>+92 345 5934564</span>
            </a>
            <a
              href="mailto:info@spearheadconsultants.com"
              className="flex items-center gap-2 transition hover:text-[#fcc434]"
            >
              <Mail className="h-3.5 w-3.5 text-[#fcc434]" />
              <span>info@spearheadconsultants.com</span>
            </a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                title={label}
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-[#fcc434]/60 hover:bg-[#fcc434] hover:text-[#14305a]"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center text-white/50 md:text-right">
            © Spearhead {new Date().getFullYear()} | All Rights Reserved
          </div>
        </div>
      </div>
    </footer>
  );
}