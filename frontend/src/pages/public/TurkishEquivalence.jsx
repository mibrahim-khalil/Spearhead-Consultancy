import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ExternalLink, 
  FileCheck2, 
  Building2, 
  ShieldCheck, 
  PhoneCall, 
  ChevronDown
} from 'lucide-react';

export default function TurkishEquivalence({ onBackToHome, onOpenConsultation }) {
  // Active accordion step state (default to Step 1)
  const [activeStep, setActiveStep] = useState(1);

  // Exact 4 Steps from screenshots
  const steps = [
    {
      id: 1,
      title: '1-Select the place to apply which suits you best',
      content: (
        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
          It is better and easier for you to apply for the certificate of the equivalence while you are in your country. You need find the office of Educational Attaché in your country that is usually inside the Turkish Embassy in your country.
        </p>
      )
    },
    {
      id: 2,
      title: '2-Prepare the required documents',
      content: (
        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
          Original of your diploma and transcripts of all years should be ready when you apply for the certificate of the equivalence. Please do not forget to get stamp on your original documents. Because either Educational Attaché in your country or Provincial Directorate of National Education do not accept the documents, which are not, verified by the Ministry of Foreign Affairs.
        </p>
      )
    },
    {
      id: 3,
      title: '3-Applying equivalence certificate in Turkey',
      content: (
        <div className="space-y-2 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
          <p>
            Students may apply online for the equivalence certificate at{' '}
            <a 
              href="https://edenklik.meb.gov.tr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#0066FF] font-semibold hover:underline inline-flex items-center gap-1"
            >
              <span>https://edenklik.meb.gov.tr</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>.
          </p>
          <p>
            All of the detailed information is available at{' '}
            <a 
              href="https://edenklik.meb.gov.tr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#0066FF] font-semibold hover:underline inline-flex items-center gap-1"
            >
              <span>https://edenklik.meb.gov.tr</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>.
          </p>
        </div>
      )
    },
    {
      id: 4,
      title: '4-Take the original documents back from the Provincial Directorate of National Education',
      content: (
        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
          After they evaluate your application for the certificate of the equivalence, either they will issue the certificate of equivalence or they will not be able to issue it. If they issue the certificate, you should bring all the required documents to the Student Affairs to complete your registration. If there is not any Educational Attaché in your home country or if you have not taken your certificate of the equivalence, yet you should apply as soon as you arrive to Turkey. Bear in mind that the application process for the certificate of the equivalence may take a long time.
        </p>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F1E36]">
      
      {/* ─── 1. TOP HERO BANNER (RED GRADUATION CAPS AUDIENCE) ─── */}
      <section className="relative w-full h-[280px] sm:h-[340px] lg:h-[380px] overflow-hidden flex items-end pb-8 sm:pb-12 px-6 sm:px-12 lg:px-24">
        {/* Background Image: Red graduation caps audience */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2000&auto=format&fit=crop')`
          }}
        />

        {/* Soft Vignette Gradient Overlay */}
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
            Turkish Equivalence Process
          </h1>
        </div>
      </section>

      {/* ─── 2. MAIN DOCUMENTATION CONTENT ─── */}
      <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-24 max-w-5xl mx-auto space-y-12">
        
        {/* Top Overview & Checklist (Exact text from screenshot) */}
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#0066FF] text-center">
            Turkish Equivalence Process
          </h2>
          
          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed text-center max-w-4xl mx-auto">
            It certifies that the education you have taken is equivalent to the education in Turkey. You cannot enroll to a university in Turkey without the certificate of equivalence. Here is how you obtain the certificate of equivalence.
          </p>

          <div className="pt-4 max-w-3xl mx-auto">
            <h3 className="text-base sm:text-lg font-bold text-[#0066FF] mb-2 font-serif">
              Turkish Equivalence Process
            </h3>
            
            <ul className="space-y-2 text-sm sm:text-[15px] text-slate-800 pl-1">
              <li className="flex items-start gap-2">
                <span className="text-slate-400 font-bold shrink-0">-</span>
                <span>Highschool marksheets from 9th to 12th grades. O A level students will submit O level and A levels transcripts.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400 font-bold shrink-0">-</span>
                <span>Highschool certificates/diploma from 9th to 12th</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400 font-bold shrink-0">-</span>
                <span>Turkish translation of above documents from authorized Turkish translator mentioned by Turkish embassy in your home country.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400 font-bold shrink-0">-</span>
                <span>Passport copy</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ─── 3. STEPS FOR EQUIVALENCE PROCESS (INTERACTIVE ACCORDION) ─── */}
        <div className="pt-6 border-t border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Team around Laptop Image Card */}
            <div className="md:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-50 group sticky top-28">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" 
                  alt="Students and advisors reviewing equivalence documentation" 
                  className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition duration-300"
                />
              </div>
            </div>

            {/* Right Column: 4 Accordion Steps */}
            <div className="md:col-span-7 space-y-4">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#0066FF] mb-4">
                Steps for Equivalence Process
              </h3>

              <div className="space-y-3">
                {steps.map((step) => {
                  const isOpen = activeStep === step.id;

                  return (
                    <div 
                      key={step.id} 
                      className="rounded-xl overflow-hidden border border-slate-200/80 transition-all duration-200"
                    >
                      {/* Accordion Header */}
                      <button
                        type="button"
                        onClick={() => setActiveStep(isOpen ? null : step.id)}
                        className={`w-full text-left px-5 py-4 font-bold text-sm sm:text-base flex items-center justify-between transition-colors cursor-pointer ${
                          isOpen
                            ? 'bg-[#0066FF] text-white shadow-xs'
                            : 'bg-slate-100/90 hover:bg-slate-200/80 text-[#0F1E36]'
                        }`}
                      >
                        <span>{step.title}</span>
                        <ChevronDown 
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-white' : 'text-slate-500'
                          }`} 
                        />
                      </button>

                      {/* Accordion Body */}
                      {isOpen && (
                        <div className="p-5 bg-slate-50/70 border-t border-slate-200/60 animate-fadeIn">
                          {step.content}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* ─── 4. BOTTOM ADVISORY BANNER ─── */}
        <div className="pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-50/80 p-8 rounded-2xl border border-slate-200/60">
          <div>
            <h3 className="text-lg font-bold text-[#0F1E36]">
              Need Official Denklik Translation & Submission Assistance?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Spearhead’s Istanbul & Pakistan offices provide certified Turkish sworn translations, MOFA attestation assistance, and direct MEB appointment scheduling.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-sm tracking-wide transition cursor-pointer shadow-md shadow-blue-500/20 flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Denklik Support</span>
            </button>
          </div>
        </div>

      </section>
    </div>
  );
}