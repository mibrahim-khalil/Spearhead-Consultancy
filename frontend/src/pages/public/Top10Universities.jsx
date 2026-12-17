import React from 'react';
import { 
  ArrowLeft, 
  GraduationCap, 
  Building2, 
  Award, 
  MapPin, 
  ArrowRight,
  PhoneCall,
  Search
} from 'lucide-react';

export default function Top10Universities({ onBackToHome, onExplorePrograms, onOpenConsultation }) {
  // Top 10 Universities List matching screenshot
  const universitiesList = [
    {
      rank: 1,
      name: 'Koç University',
      city: 'Istanbul',
      type: 'Foundation / Private',
      description: 'Top-ranked comprehensive research university with 100% English-medium instruction.'
    },
    {
      rank: 2,
      name: 'Sabanci University',
      city: 'Istanbul',
      type: 'Foundation / Private',
      description: 'World-class interdisciplinary engineering, computer science, and business management programs.'
    },
    {
      rank: 3,
      name: 'Middle East Technical University (METU / ODTÜ)',
      city: 'Ankara',
      type: 'Public / State',
      description: 'Prestigious engineering and natural sciences institution with extensive global research ties.'
    },
    {
      rank: 4,
      name: 'Bilkent University',
      city: 'Ankara',
      type: 'Foundation / Private',
      description: "Turkey's first private university, renowned for computer engineering, economics, and humanities."
    },
    {
      rank: 5,
      name: 'Bogaziçi Üniversitesi',
      city: 'Istanbul',
      type: 'Public / State',
      description: 'Historic Bosphorus-side campus with elite admissions standards and leading social sciences.'
    },
    {
      rank: 6,
      name: 'Istanbul Technical University (İTÜ)',
      city: 'Istanbul',
      type: 'Public / State',
      description: 'One of the oldest technical universities in the world, dedicated to engineering and architecture.'
    },
    {
      rank: 7,
      name: 'Bahcesehir University (BAU)',
      city: 'Istanbul',
      type: 'Foundation / Private',
      description: 'Global university network with prime Bosphorus campuses and direct international student pathways.'
    },
    {
      rank: 8,
      name: 'Hacettepe University',
      city: 'Ankara',
      type: 'Public / State',
      description: "Turkey's undisputed leader in Medicine, Pharmacy, Dentistry, and Health Sciences."
    },
    {
      rank: 9,
      name: 'Istanbul University',
      city: 'Istanbul',
      type: 'Public / State',
      description: 'Historical landmark institution founded in 1453, offering expansive degree disciplines.'
    },
    {
      rank: 10,
      name: 'Dokuz Eylul University',
      city: 'Izmir',
      type: 'Public / State',
      description: 'Premier Aegean coastal university recognized for maritime studies, engineering, and fine arts.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F1E36]">
      
      {/* ─── 1. TOP HERO BANNER (TURKISH FLAG OVER HISTORICAL CAMPUS) ─── */}
      <section className="relative w-full h-[280px] sm:h-[340px] lg:h-[380px] overflow-hidden flex items-end pb-8 sm:pb-12 px-6 sm:px-12 lg:px-24">
        {/* Background Image: Turkish Flag & Historic Castle / University Gate */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=2000&auto=format&fit=crop')`
          }}
        />

        {/* Soft Cyan-Blue Vignette Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0066FF]/70 via-[#0066FF]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />

        {/* Hero Title */}
        <div className="relative z-10 max-w-2xl">
          <button
            onClick={onBackToHome}
            className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/90 hover:bg-white text-xs font-bold text-[#0F1E36] backdrop-blur-sm transition cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0F1E36] tracking-tight">
            Top 10 Universities
          </h1>
        </div>
      </section>

      {/* ─── 2. MAIN CONTENT SECTION ─── */}
      <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-24 max-w-5xl mx-auto space-y-12">
        
        {/* Title & Introduction Text (Exact text from screenshot) */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0066FF]">
            Top 10 Universities in Turkey
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed font-sans text-justify sm:text-center">
            Turkey is home to a diverse and thriving higher education system that offers a wide range of academic programs to students from all over the world. With nearly 200 universities, both public and private, the country boasts a rich tradition of academic excellence and has produced many distinguished scholars and researchers over the years. In this article, we will introduce you to the top 10 Turkish universities that have consistently ranked high in international university rankings and have a strong reputation for academic quality and research excellence.
          </p>
        </div>

        {/* ─── 3. TWO-COLUMN LAYOUT (CAMPUS PHOTO + NUMBERED LIST) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center pt-4">
          
          {/* Left Column: Campus Building Facade Image */}
          <div className="md:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-50 group">
              <img 
                src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop" 
                alt="Istanbul Technical University Campus Facade" 
                className="w-full h-[400px] sm:h-[460px] object-cover object-center group-hover:scale-105 transition duration-500"
              />
            </div>
          </div>

          {/* Right Column: Exact Numbered List (1 to 10) */}
          <div className="md:col-span-7">
            <div className="bg-slate-50/60 rounded-2xl p-6 sm:p-8 border border-slate-200/60 shadow-xs">
              <ol className="space-y-3.5 text-slate-800 text-base sm:text-lg font-medium font-sans">
                {universitiesList.map((uni) => (
                  <li key={uni.rank} className="flex items-start gap-2.5">
                    <span className="font-bold text-[#0066FF] shrink-0 min-w-[24px]">
                      {uni.rank}.
                    </span>
                    <span className="text-slate-900 font-semibold hover:text-[#0066FF] transition cursor-default">
                      {uni.name}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

        </div>

        {/* ─── 4. CALLOUT ACTION BANNER ─── */}
        <div className="pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-6 bg-blue-50/40 p-8 rounded-2xl border border-blue-100/80">
          <div>
            <h3 className="text-lg font-bold text-[#0F1E36]">
              Apply Directly to Top Turkish Partner Universities
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Spearhead holds official admissions representation agreements with Turkey's leading higher education institutions with fast-track offer letters.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onExplorePrograms}
              className="px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-sm tracking-wide transition cursor-pointer shadow-md shadow-blue-500/20 flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Explore Degree Programs</span>
            </button>
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3 rounded-xl bg-[#FF6600] hover:bg-[#e65c00] text-white font-bold text-sm tracking-wide transition cursor-pointer shadow-md shadow-orange-500/20 flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Free Consultation</span>
            </button>
          </div>
        </div>

      </section>
    </div>
  );
}