// Exact file location: frontend/src/components/sections/TopUniversities.jsx

import React from 'react';
import {
  Building2,
  MapPin,
  DollarSign,
  Award,
  ArrowRight,
  Globe2,
} from 'lucide-react';

const featuredUnis = [
  {
    name: 'Bahçeşehir University (BAU)',
    city: 'Istanbul',
    desc: 'Premier private university situated on the Bosphorus, internationally accredited for Medicine, Dentistry, and Software Engineering.',
    minTuition: '$4,200',
    scholarship: 'Up to 75% Off',
    accommodation: 'Dorms & Suites',
    language: '100% English',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80',
    popularMajors: ['Medicine', 'Dentistry', 'Software Eng', 'Architecture'],
  },
  {
    name: 'Istanbul Medipol University',
    city: 'Istanbul',
    desc: 'Leading health-sciences and research institution featuring Turkey’s largest private university hospital training network.',
    minTuition: '$3,800',
    scholarship: 'Up to 60% Off',
    accommodation: 'On-Campus Dorms',
    language: 'English & Turkish',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop&q=80',
    popularMajors: ['Medicine (MD)', 'Pharmacy', 'Physiotherapy', 'Biomedical'],
  },
  {
    name: 'Sabancı University',
    city: 'Istanbul',
    desc: 'Top-tier global research powerhouse with world-class faculty, interdisciplinary degree freedom, and high international employability.',
    minTuition: '$9,500',
    scholarship: 'Merit Awards',
    accommodation: 'Luxury Campus Dorms',
    language: '100% English',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80',
    popularMajors: ['Computer Science', 'Data Analytics', 'MBA', 'Industrial Eng'],
  },
];

export default function TopUniversities({ setCurrentView, onOpenConsultation }) {
  const handleApplyClick = () => {
    if (setCurrentView) {
      setCurrentView('apply-now');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (onOpenConsultation) {
      onOpenConsultation();
    }
  };

  return (
    <section id="universities" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#946500]">
            Direct Partner Institutions
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#14305a] tracking-tight">
            Top Ranked Partner Universities
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-[#f5b73b]" />
          <p className="mt-4 text-sm text-[#6B7C93] max-w-xl leading-relaxed">
            Official agreements with leading foundation and state universities in Istanbul & Ankara with guaranteed scholarship placements.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (setCurrentView) setCurrentView('top-10-universities');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-sm font-bold text-[#1F7AAE] hover:text-[#14305a] flex items-center gap-1.5 cursor-pointer self-start md:self-auto transition"
        >
          <span>View All Top 10 Turkish Universities</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Universities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-12">
        {featuredUnis.map((uni, idx) => (
          <div
            key={idx}
            className="group bg-white rounded-[24px] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* Gold accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#f5b73b] to-[#fcc434]" />

            <div className="p-6 flex flex-col flex-1">
              {/* Header: icon tile, name, city */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#eaf3fa] text-[#1F7AAE] flex items-center justify-center">
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-extrabold text-[#14305a] leading-snug group-hover:text-[#1F7AAE] transition">
                    {uni.name}
                  </h3>
                  <p className="flex items-center gap-1 text-xs text-[#6B7C93] mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{uni.city}, Turkey</span>
                  </p>
                </div>
              </div>

              {/* Scholarship pill */}
              <span className="mt-5 inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#fff9e9] border border-[#fcc434]/40 text-[#946500] text-[11px] font-extrabold uppercase tracking-wide">
                <Award className="w-3.5 h-3.5" />
                <span>{uni.scholarship}</span>
              </span>

              {/* Description */}
              <p className="mt-4 text-sm text-[#6B7C93] leading-relaxed">
                {uni.desc}
              </p>

              {/* Popular majors */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {uni.popularMajors.map((major, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-semibold bg-[#eef5fa] text-[#14305a] px-2.5 py-1 rounded-lg"
                  >
                    {major}
                  </span>
                ))}
              </div>

              {/* Info boxes */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#fcc434]/30 bg-[#fffbf1] px-4 py-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#946500]">
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>From</span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-[#14305a]">{uni.minTuition}/yr</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-[#f5f8fc] px-4 py-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#6B7C93]">
                    <Globe2 className="w-3.5 h-3.5" />
                    <span>Medium</span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-[#14305a]">{uni.language}</p>
                </div>
              </div>

              {/* Action */}
              <button
                type="button"
                onClick={handleApplyClick}
                className="mt-auto pt-0 w-full"
              >
                <span className="mt-6 w-full py-3 rounded-xl font-extrabold text-sm bg-[#f5b73b] hover:bg-[#fcc434] text-[#14305a] transition flex items-center justify-center gap-2 shadow-md shadow-[#f5b73b]/20 cursor-pointer">
                  <span>Check Eligibility & Apply</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}