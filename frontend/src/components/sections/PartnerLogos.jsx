import React from 'react';
import { GraduationCap } from 'lucide-react';

const partners = [
  'Bahçeşehir University (BAU)',
  'Istanbul Medipol University',
  'Sabancı University',
  'İstinye University',
  'Istanbul Bilgi University',
  'Altınbaş University',
  'Üsküdar University',
  'Haliç University',
  'Istanbul Technical University',
  'Ankara University',
  'Koç University'
];

export default function PartnerLogos() {
  return (
    <section className="py-12 bg-[#F8FAFC] border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-6">
        <span className="text-[12px] font-bold uppercase tracking-widest text-slate-400">
          Official Direct Turkish University Representatives
        </span>
      </div>

      {/* Infinite Scrolling Ticker */}
      <div className="flex whitespace-nowrap gap-6 items-center text-xs font-bold text-[#0F1E36] overflow-x-hidden">
        <div className="flex shrink-0 items-center gap-6 animate-marquee">
          {partners.concat(partners).map((partner, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-[#0066FF] transition"
            >
              <div className="w-6 h-6 rounded-lg bg-blue-50 text-[#0066FF] flex items-center justify-center">
                <GraduationCap className="w-3.5 h-3.5" />
              </div>
              <span className="tracking-tight">{partner}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6600]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}