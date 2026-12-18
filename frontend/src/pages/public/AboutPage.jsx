// Exact file location: frontend/src/pages/public/AboutPage.jsx

import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Clock,
  Eye,
  Plane,
  Quote,
  ShieldCheck,
  Target,
} from 'lucide-react';

const HERO_IMAGE = '/images/turkey-hero.jpg';

// Photo layer fades out at the bottom, same as the home hero
const FADE_MASK =
  'linear-gradient(to bottom, #000 0%, #000 60%, rgba(0,0,0,0.6) 82%, transparent 100%)';

// ─── EDIT THESE ────────────────────────────────────────────────
// Founding year. Change to 2026 if that is the correct year.
const FOUNDED_YEAR = '2018';

// Leadership cards. Change name, role, photo, and message here.
// Photo files go in frontend/public/images/team/ (for example ceo.jpg).
// If a photo is missing, the card shows initials instead.
const TEAM = [
  {
    name: 'CEO Name',
    role: 'Founder & CEO',
    photo: '/images/team/ceo.jpg',
    message:
      'Write the CEO message here. Replace this text with your own words about the company, your vision, and your students.',
  },
  {
    name: 'Co-Founder Name',
    role: 'Co-Founder',
    photo: '/images/team/cofounder.jpg',
    message:
      'Write the co-founder message here. Replace this text with your own words about your role and what drives the team.',
  },
];
// ───────────────────────────────────────────────────────────────

const STATS = [
  { value: FOUNDED_YEAR, label: 'Year Founded' },
  { value: '100+', label: 'Partner Universities' },
  { value: '7', label: 'Step Admission Journey' },
  { value: '2', label: 'Offices: Lahore & Rawalpindi' },
];

const VALUES = [
  {
    icon: Target,
    title: 'Our Mission',
    text:
      'To make quality education in Turkey accessible, transparent, and stress-free for every student we serve, with no hidden costs and no false promises.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text:
      "To be the most trusted bridge between Pakistani students and Turkey's leading universities, known for integrity, results, and genuine care.",
  },
];

const WHY_US = [
  {
    icon: ShieldCheck,
    title: 'Official Partner',
    text: 'We work directly with partner universities, so your application goes through official channels.',
  },
  {
    icon: Clock,
    title: 'Free & Fast',
    text: 'Free application support with a 48-hour response target for your initial review.',
  },
  {
    icon: Plane,
    title: 'Ground Support',
    text: 'From airport pickup to settling in, our local team supports you after you arrive in Turkey.',
  },
  {
    icon: Award,
    title: 'Transparent Process',
    text: 'Clear tuition, clear steps, and a counsellor who answers your questions honestly.',
  },
];

function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#f5b73b]/40 bg-[#fff9e9] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#946500]">
      {children}
    </span>
  );
}

function TeamPhoto({ src, name }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  if (failed || !src) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-gradient-to-br from-[#14305a] to-[#1f7aae]">
        <span className="text-5xl font-extrabold text-[#fcc434]">{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className="aspect-square w-full rounded-2xl object-cover"
    />
  );
}

export default function AboutPage({ onNavigate }) {
  const go = (view) => {
    if (onNavigate) onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* ───────── HERO (same layout as home hero) ───────── */}
      <section className="relative flex min-h-[85vh] flex-col sm:min-h-[88vh] lg:min-h-[90vh]">
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a2456]/85 via-[#0f3272]/55 to-[#0f3272]/25" />
          <div className="absolute inset-0 bg-[#0b2a5c]/25" />
        </div>

        <div className="relative z-10 flex flex-1 flex-col px-6 pb-16 pt-28 sm:px-10 sm:pb-20 sm:pt-32 lg:px-[5%] lg:pt-36">
          <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center text-center">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0b1e34]/55 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#fcc434] shadow-lg backdrop-blur-sm sm:text-sm lg:text-base">
              About Spearhead Consultants
            </span>

            <h1 className="mt-7 text-5xl font-extrabold leading-[1.08] text-white drop-shadow-lg sm:text-6xl lg:text-8xl">
              Your Trusted Partner
              <span className="block text-[#fcc434]">for Study in Turkey</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow sm:text-lg lg:text-xl">
              We guide students from Pakistan through every step of admission to Turkish
              universities, with honest advice, official partnerships, and support on the ground.
            </p>
          </div>
        </div>
      </section>

      {/* ───────── OUR STORY ───────── */}
      <section className="relative px-6 py-20 sm:px-10 lg:px-[8%]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#14305a] sm:text-4xl">
              A Study Abroad Company Built on{' '}
              <span className="text-[#1f7aae]">Trust</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#536b82]">
              Spearhead Consultants is an official study abroad partner helping students from
              Pakistan secure places in Turkish universities. Since {FOUNDED_YEAR}, we have
              focused on one thing: honest guidance that turns the dream of studying abroad
              into a confirmed admission.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#536b82]">
              From choosing the right program and preparing documents to visa guidance and
              arrival support on the ground, our team walks with every student through each
              step of the journey.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[24px] border border-[#dce8f2] bg-white p-6 shadow-[0_8px_30px_rgba(20,48,90,0.05)]"
              >
                <p className="text-3xl font-extrabold text-[#14305a] sm:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm font-semibold text-[#7d90a8]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── MISSION & VISION ───────── */}
      <section className="px-6 pb-20 sm:px-10 lg:px-[8%]">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {VALUES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[24px] border border-[#dce8f2] bg-white p-8 shadow-[0_8px_30px_rgba(20,48,90,0.05)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf4f8] text-[#1f7aae]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#14305a]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#536b82]">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ───────── LEADERSHIP ───────── */}
      <section id="leadership" className="px-6 py-20 sm:px-10 lg:px-[8%]">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Our Leadership</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#14305a] sm:text-4xl">
            The People Behind <span className="text-[#1f7aae]">Spearhead</span>
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2">
          {TEAM.map((member) => (
            <article
              key={member.name + member.role}
              className="overflow-hidden rounded-[24px] border border-[#dce8f2] bg-white shadow-[0_8px_30px_rgba(20,48,90,0.05)]"
            >
              <div className="h-1 w-full bg-gradient-to-r from-[#f5b73b] via-[#ffd778] to-[#f5b73b]" />

              <div className="grid gap-6 p-6 sm:grid-cols-[170px_1fr] sm:p-8">
                <TeamPhoto src={member.photo} name={member.name} />

                <div className="flex flex-col">
                  <h3 className="text-xl font-extrabold text-[#14305a]">{member.name}</h3>
                  <span className="mt-2 inline-flex w-fit rounded-full bg-[#eef5fa] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1f7aae]">
                    {member.role}
                  </span>

                  <div className="relative mt-5 rounded-2xl bg-[#f7fafc] p-5">
                    <Quote className="mb-2 h-6 w-6 text-[#f5b73b]" />
                    <p className="text-sm leading-relaxed text-[#536b82]">{member.message}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── WHY CHOOSE US ───────── */}
      <section className="px-6 pb-20 sm:px-10 lg:px-[8%]">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Why Choose Us</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#14305a] sm:text-4xl">
            Why Students <span className="text-[#1f7aae]">Trust Spearhead</span>
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-[24px] border border-[#dce8f2] bg-white p-6 shadow-[0_8px_30px_rgba(20,48,90,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(20,48,90,0.12)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14305a] text-[#f5b73b]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-[#14305a]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#536b82]">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ───────── CALL TO ACTION ───────── */}
      <section className="px-6 pb-24 sm:px-10 lg:px-[8%]">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-gradient-to-br from-[#14305a] to-[#0c1f3d] p-10 text-center shadow-2xl sm:p-14">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to Start Your <span className="text-[#fcc434]">Journey?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Apply for free, or explore the partner universities and programs we represent in Turkey.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => go('apply-now')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#f5b73b] px-7 py-3.5 text-sm font-extrabold text-[#14305a] shadow-md transition hover:bg-[#eaaa25]"
            >
              Start Free Application
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go('universities')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Explore Universities
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}