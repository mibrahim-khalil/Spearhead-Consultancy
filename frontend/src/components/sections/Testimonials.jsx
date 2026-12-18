// Exact file location: frontend/src/components/sections/Testimonials.jsx

import React from 'react';
import { ShieldCheck, Star, Quote, CheckCircle2 } from 'lucide-react';

const stories = [
  {
    name: 'Hamza Tariq',
    country: 'Pakistan',
    program: 'Computer Engineering (B.S.)',
    university: 'Bahçeşehir University, Istanbul',
    quote: 'Spearhead secured my conditional offer in just 3 days with a 50% merit scholarship. Their team guided my father and me through the Anatolia visa submission in Lahore without any hassle.',
    avatar: 'HT',
    intake: 'Fall 2024 Enrolled',
  },
  {
    name: 'Fatima Al-Zahra',
    country: 'UAE / Jordan',
    program: 'General Medicine (M.D.)',
    university: 'Istanbul Medipol University',
    quote: 'Studying Medicine in English in Istanbul was my dream. Spearhead verified my high school equivalence (Denklik) and arranged my airport pickup and dorm check-in on the same day I landed.',
    avatar: 'FA',
    intake: 'Fall 2024 Enrolled',
  },
  {
    name: 'Toluwani Adeleke',
    country: 'Nigeria',
    program: 'Software Engineering (B.Sc)',
    university: 'İstinye University, Istanbul',
    quote: 'The student portal gave me full visibility. I could see when my SWIFT payment was approved by the university bursar and when my official acceptance letter was ready to download.',
    avatar: 'TA',
    intake: 'Spring 2025 Placed',
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-1.5 text-amber-500 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <h2 className="text-3xl font-extrabold text-[#0F1E36] tracking-tight">
          Verified Student Placements
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          Real stories from international students now studying across Turkey’s top universities.
        </p>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stories.map((st, i) => (
          <div
            key={i}
            className="p-7 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <Quote className="w-8 h-8 text-blue-100" />
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1 border border-emerald-100">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{st.intake}</span>
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed mb-6 font-normal">
                "{st.quote}"
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
              <div className="w-10 h-10 rounded-2xl bg-[#0066FF] text-white flex items-center justify-center font-bold text-xs shrink-0">
                {st.avatar}
              </div>
              <div>
                <strong className="font-bold text-sm text-[#0F1E36] block">
                  {st.name}
                </strong>
                <span className="text-[11px] text-slate-400 block font-medium">
                  {st.program}
                </span>
                <span className="text-[10px] text-[#0066FF] font-semibold block">
                  {st.university}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trust Accreditation Pill */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <ShieldCheck className="w-6 h-6 text-[#0066FF]" />
          <div className="text-left">
            <span className="font-bold text-xs text-[#0F1E36] block">
              Official University Representation Contract
            </span>
            <span className="text-[10px] text-slate-500 font-medium">
              Direct institutional liaison ensuring fee transparency and zero hidden surcharges
            </span>
          </div>
        </div>
      </div>

    </section>
  );
}