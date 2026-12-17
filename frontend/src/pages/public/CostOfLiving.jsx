import React from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Calculator, 
  Wallet, 
  Bus, 
  Utensils, 
  Sparkles,
  PhoneCall,
  GraduationCap
} from 'lucide-react';

export default function CostOfLiving({ onBackToHome, onOpenConsultation, onApply }) {
  // Cities Data matching screenshot
  const cityData = [
    {
      city: 'Istanbul',
      totalCostUsd: '455$',
      ringColor: '#0066FF',
      ringPercent: 90,
      accommodation: '$265/ month',
      transportation: '$10/ month',
      food: '$100/ month',
      entertainment: '$80/ month',
      notes: 'Metropolitan hub with the largest student community and global lifestyle.'
    },
    {
      city: 'Ankara',
      totalCostUsd: '300$',
      ringColor: '#2B85FF',
      ringPercent: 68,
      accommodation: '2000 to 3000 TL/month',
      transportation: '200 TL for monthly pass',
      food: '75-100 TL/meal; 300-500 TL weekly groceries',
      entertainment: 'Varies greatly',
      notes: 'The capital city with premier research universities and government institutions.'
    },
    {
      city: 'Kayseri',
      totalCostUsd: '250$',
      ringColor: '#4CA4D8',
      ringPercent: 55,
      accommodation: '1500 to 2500 TL/month',
      transportation: '150 TL for monthly pass',
      food: '50-80 TL/meal; 250-400 TL weekly groceries',
      entertainment: 'Varies greatly',
      notes: 'Affordable central Anatolian university city with mountain views.'
    },
    {
      city: 'Sivas',
      totalCostUsd: '200$',
      ringColor: '#7DB5D8',
      ringPercent: 42,
      accommodation: '1200 to 2000 TL/month',
      transportation: '120 TL for monthly pass',
      food: '50-70 TL/meal; 200-350 TL weekly groceries',
      entertainment: 'Varies greatly',
      notes: 'Very economical student town with low living and dormitory costs.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F1E36]">
      
      {/* ─── 1. TOP HERO BANNER (CURRENCY / FINANCIAL SKY) ─── */}
      <section className="relative w-full h-[280px] sm:h-[340px] lg:h-[380px] overflow-hidden flex items-end pb-8 sm:pb-12 px-6 sm:px-12 lg:px-24">
        {/* Background Image: Finance / Calculator / Euro & Lira currency texture */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000&auto=format&fit=crop')`
          }}
        />

        {/* Soft Cyan-Blue Gradient Overlay */}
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
            Cost of Living in Turkey
          </h1>
        </div>
      </section>

      {/* ─── 2. MAIN CONTENT SECTION ─── */}
      <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-24 max-w-6xl mx-auto space-y-16">
        
        {/* Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0066FF]">
            Cost of Living in Turkey
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
            A breakdown of living costs in different cities of Turkey to help international students plan their budget.
          </p>
        </div>

        {/* ─── 3. TWO-COLUMN SPOTLIGHT (MAIDEN'S TOWER + CITY BREAKDOWN) ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Maiden's Tower Istanbul Sunset Photo */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 bg-slate-50 group">
              <img 
                src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1000&auto=format&fit=crop" 
                alt="Maiden's Tower Istanbul Sunset (Kiz Kulesi)" 
                className="w-full h-[480px] sm:h-[520px] object-cover object-center group-hover:scale-105 transition duration-500"
              />
            </div>
          </div>

          {/* Right Column: Detailed Text Breakdown per City */}
          <div className="lg:col-span-6 space-y-7 text-[#0F1E36]">
            
            {/* 1. Istanbul */}
            <div className="space-y-1.5 pb-4 border-b border-slate-100">
              <h3 className="text-xl font-bold font-serif text-[#0F1E36] flex items-center gap-2">
                <span>Istanbul</span>
              </h3>
              <div className="text-sm text-slate-700 space-y-1 pl-1">
                <p><strong>Accommodation:</strong> $265/ month</p>
                <p><strong>Transportation:</strong> $10/ month</p>
                <p><strong>Food:</strong> $100/ month</p>
                <p><strong>Entertainment:</strong> $80/ month</p>
              </div>
            </div>

            {/* 2. Ankara */}
            <div className="space-y-1.5 pb-4 border-b border-slate-100">
              <h3 className="text-xl font-bold font-serif text-[#0F1E36] flex items-center gap-2">
                <span>Ankara</span>
              </h3>
              <div className="text-sm text-slate-700 space-y-1 pl-1">
                <p><strong>Accommodation:</strong> 2000 to 3000 TL/month</p>
                <p><strong>Transportation:</strong> 200 TL for monthly pass</p>
                <p><strong>Food:</strong> 75-100 TL/meal; 300-500 TL weekly groceries</p>
                <p><strong>Entertainment:</strong> Varies greatly</p>
              </div>
            </div>

            {/* 3. Kayseri */}
            <div className="space-y-1.5 pb-4 border-b border-slate-100">
              <h3 className="text-xl font-bold font-serif text-[#0F1E36] flex items-center gap-2">
                <span>Kayseri</span>
              </h3>
              <div className="text-sm text-slate-700 space-y-1 pl-1">
                <p><strong>Accommodation:</strong> 1500 to 2500 TL/month</p>
                <p><strong>Transportation:</strong> 150 TL for monthly pass</p>
                <p><strong>Food:</strong> 50-80 TL/meal; 250-400 TL weekly groceries</p>
                <p><strong>Entertainment:</strong> Varies greatly</p>
              </div>
            </div>

            {/* 4. Sivas */}
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold font-serif text-[#0F1E36] flex items-center gap-2">
                <span>Sivas</span>
              </h3>
              <div className="text-sm text-slate-700 space-y-1 pl-1">
                <p><strong>Accommodation:</strong> 1200 to 2000 TL/month</p>
                <p><strong>Transportation:</strong> 120 TL for monthly pass</p>
                <p><strong>Food:</strong> 50-70 TL/meal; 200-350 TL weekly groceries</p>
                <p><strong>Entertainment:</strong> Varies greatly</p>
              </div>
            </div>

          </div>
        </div>

        {/* ─── 4. DETAILED COMPARISON TABLE ─── */}
        <div className="pt-8 border-t border-slate-100">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0066FF] text-center mb-8">
            Detailed Comparison Table
          </h2>

          <div className="overflow-x-auto rounded-xl border border-slate-200/80 shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[#0F1E36] font-bold text-[13px] uppercase tracking-wider">
                  <th className="py-4 px-5">City</th>
                  <th className="py-4 px-5">Accommodation (Housing + Utility)</th>
                  <th className="py-4 px-5">Transportation</th>
                  <th className="py-4 px-5">Food</th>
                  <th className="py-4 px-5">Entertainment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
                {cityData.map((row) => (
                  <tr key={row.city} className="hover:bg-blue-50/30 transition">
                    <td className="py-4 px-5 font-bold text-[#0F1E36]">{row.city}</td>
                    <td className="py-4 px-5">{row.accommodation}</td>
                    <td className="py-4 px-5">{row.transportation}</td>
                    <td className="py-4 px-5">{row.food}</td>
                    <td className="py-4 px-5">{row.entertainment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ─── 5. CIRCULAR BUDGET GAUGE RINGS (MATCHES SCREENSHOT) ─── */}
        <div className="pt-8 border-t border-slate-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
            {cityData.map((item) => (
              <div key={item.city} className="flex flex-col items-center text-center group">
                
                {/* Gauge Ring Wrapper */}
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
                  
                  {/* SVG Circular Progress Track */}
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {/* Background Track */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#E2E8F0"
                      strokeWidth="8"
                    />
                    {/* Colored Active Arc */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke={item.ringColor}
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * item.ringPercent) / 100}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>

                  {/* Centered Cost Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span 
                      className="text-2xl sm:text-3xl font-bold tracking-tight font-serif"
                      style={{ color: item.ringColor }}
                    >
                      {item.totalCostUsd}
                    </span>
                  </div>
                </div>

                {/* City Label Below Ring */}
                <h4 className="mt-4 text-base sm:text-lg font-serif font-bold text-[#0F1E36]">
                  {item.city}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">Estimated / month</p>
              </div>
            ))}
          </div>
        </div>

        {/* ─── 6. CALLOUT ACTION BUTTONS ─── */}
        <div className="pt-10 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-50/70 p-8 rounded-2xl">
          <div>
            <h3 className="text-lg font-bold text-[#0F1E36]">
              Need Help Calculating Your Full Semester Tuition & Living Budget?
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Spearhead’s placement counselors will prepare a 100% transparent fee plan tailored to your university & accommodation choices.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-sm tracking-wide transition cursor-pointer shadow-md shadow-blue-500/20 flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Free Budget Plan</span>
            </button>
          </div>
        </div>

      </section>
    </div>
  );
}