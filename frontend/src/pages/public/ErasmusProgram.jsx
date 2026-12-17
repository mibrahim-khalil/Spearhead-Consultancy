import React from 'react';
import { 
  Globe2, 
  GraduationCap, 
  Languages, 
  Compass, 
  Briefcase, 
  Sparkles, 
  ArrowRight,
  Plane,
  Building2,
  CheckCircle2
} from 'lucide-react';

export default function ErasmusProgram({ onApplyClick, onConsultClick }) {
  const benefits = [
    {
      title: 'International Exposure',
      description: 'Broaden your horizons and immerse yourself in a new culture.',
      icon: Globe2,
    },
    {
      title: 'Academic Opportunities',
      description: 'Access a wider range of courses and research opportunities.',
      icon: GraduationCap,
    },
    {
      title: 'Language Learning',
      description: 'Improve your language skills for future career prospects.',
      icon: Languages,
    },
    {
      title: 'Personal Development',
      description: 'Develop independence, adaptability, and problem-solving skills.',
      icon: Compass,
    },
    {
      title: 'Professional Benefits',
      description: 'Enhance your employability with international experience.',
      icon: Briefcase,
    },
    {
      title: 'Cultural Enrichment',
      description: "Explore Europe's rich cultural heritage.",
      icon: Sparkles,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* ─── Hero Banner ─── */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-gradient-to-b from-[#7CB9E8] via-[#B0D4F1] to-white flex items-center">
        {/* Subtle skyline watermark */}
        <div 
          className="absolute inset-0 opacity-25 mix-blend-overlay bg-bottom bg-repeat-x pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover'
          }}
        />
        
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#0F1E36] tracking-tight">
            Erasmus Exchange Program
          </h1>
        </div>
      </div>

      {/* ─── Main Content Section ─── */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left Column: Spotlight Image (Airplane with International Flags) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-white group">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80"
                    alt="Erasmus airplane flying over international flags"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/40 via-transparent to-transparent opacity-60" />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-lg border border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center shrink-0">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0066FF] uppercase tracking-wider">EU Exchange</p>
                    <p className="text-sm font-bold text-[#0F1E36]">Study Across 30+ European Countries</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Detailed Copy */}
            <div className="lg:col-span-7 space-y-6 text-slate-700 leading-relaxed">
              <div>
                <span className="text-sm font-bold uppercase tracking-wider text-[#0066FF] block mb-1">
                  Erasmus Exchange Program
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#0F1E36] leading-tight">
                  Expand Your Horizons with the Erasmus Exchange Program!
                </h2>
              </div>

              <div className="space-y-4 text-base sm:text-lg text-slate-600">
                <p>
                  Erasmus Exchange Program is a European Union program that supports inter-university
                  cooperation, offering students the opportunity to study or carry out internships at one of the
                  universities in Europe for one or two semesters. Almost all universities in Türkiye benefit from the
                  program.
                </p>
                <p>
                  It is possible to participate in the exchange program with or without a grant. Grant amounts vary
                  according to the destination country.
                </p>
              </div>

              {/* Why Choose Erasmus */}
              <div className="pt-2">
                <h3 className="text-xl sm:text-2xl font-bold text-[#0066FF] mb-4">
                  Why Choose Erasmus?
                </h3>

                <div className="space-y-3.5">
                  {benefits.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0066FF]" />
                      </div>
                      <p className="text-slate-700 text-sm sm:text-base">
                        <strong className="text-[#0F1E36] font-bold">{item.title}:</strong>{' '}
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Paragraph */}
              <p className="text-slate-600 pt-2 text-sm sm:text-base italic border-l-4 border-[#0066FF] pl-4 bg-blue-50/50 py-3 rounded-r-lg">
                In summary, the Erasmus Exchange Program provides students with unparalleled opportunities to
                grow both personally and professionally while exploring the diverse cultural and academic
                landscape of Europe.
              </p>

              {/* CTA Row */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={onApplyClick}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#FF6600] hover:bg-[#E65C00] text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-base"
                >
                  Apply to Turkish Universities
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onConsultClick}
                  className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-50 text-[#0066FF] font-bold rounded-lg border-2 border-[#0066FF] transition-all duration-200 flex items-center justify-center gap-2 text-base"
                >
                  Free Erasmus Consultation
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ─── Fast Facts Banner ─── */}
      <section className="bg-slate-50 border-t border-b border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="text-3xl font-extrabold text-[#0066FF] mb-1">100+</div>
              <p className="text-sm font-semibold text-[#0F1E36]">Turkish Universities Participating</p>
              <p className="text-xs text-slate-500 mt-1">Both state & private foundations are active partners</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="text-3xl font-extrabold text-[#FF6600] mb-1">€300 - €600</div>
              <p className="text-sm font-semibold text-[#0F1E36]">Monthly EU Grant Stipend</p>
              <p className="text-xs text-slate-500 mt-1">Tiered based on cost of living in host European nation</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="text-3xl font-extrabold text-[#0066FF] mb-1">1 - 2 Semesters</div>
              <p className="text-sm font-semibold text-[#0F1E36]">Full Credit Transfer (ECTS)</p>
              <p className="text-xs text-slate-500 mt-1">All completed courses transfer seamlessly to degree</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}