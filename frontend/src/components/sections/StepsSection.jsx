import React from 'react';
import {
  FileCheck,
  Send,
  FileBadge,
  CreditCard,
  CheckCircle2,
  Stamp,
  PlaneTakeoff,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Free Eligibility Assessment',
    desc: 'Submit your transcripts for a direct review. We evaluate scholarship eligibility across Turkish universities within 24 hours.',
    icon: FileCheck,
    tag: 'Free & Fast',
  },
  {
    step: '02',
    title: 'Direct University Submission',
    desc: 'Your application is dispatched directly to international admissions boards with zero intermediary agent markups.',
    icon: Send,
    tag: 'Official Partner',
  },
  {
    step: '03',
    title: 'Conditional Offer (48 Hours)',
    desc: 'Receive your official university Acceptance Letter outlining tuition, program details, and guaranteed scholarship discounts.',
    icon: FileBadge,
    tag: '48h SLA',
  },
  {
    step: '04',
    title: 'Direct SWIFT Deposit',
    desc: 'Pay your tuition deposit directly to the university official bank account in Turkey and upload your SWIFT receipt to your portal.',
    icon: CreditCard,
    tag: '100% Safe',
  },
  {
    step: '05',
    title: 'Official Final Acceptance',
    desc: 'University verifies the deposit and issues your unconditional Final Acceptance Letter required for your Turkish student visa.',
    icon: CheckCircle2,
    tag: 'Visa Document',
  },
  {
    step: '06',
    title: 'Visa Filing with Anatolia',
    desc: 'Complete embassy file preparation, financial sponsor verification, appointment booking, and visa interview training.',
    icon: Stamp,
    tag: 'Visa Guidance',
  },
  {
    step: '07',
    title: 'Arrival, Dorm & Denklik',
    desc: 'Airport reception in Istanbul/Ankara, student dormitory check-in, MEB Denklik equivalence, and Turkish residence permit (İkamet).',
    icon: PlaneTakeoff,
    tag: 'Ground Support',
  },
];

export default function StepsSection({ setCurrentView, onOpenConsultation }) {
  const handleApplyClick = () => {
    if (setCurrentView) {
      setCurrentView('apply-now');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (onOpenConsultation) {
      onOpenConsultation();
    }
  };

  return (
    <section
      id="process-section"
      className="py-20 bg-gradient-to-b from-white via-slate-50/60 to-white border-y border-slate-100 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#0066FF] text-xs font-bold mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>100% Transparent Lifecycle</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#0F1E36] tracking-tight">
            The 7-Step Direct Admission Journey
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-500 font-normal">
            No agency black boxes or hidden fees. Track every milestone from your first document upload to arriving on campus in Turkey.
          </p>
        </div>

        {/* 7-Step Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {steps.map((st, i) => {
            const Icon = st.icon;
            const isLast = i === steps.length - 1;

            return (
              <div
                key={i}
                className={`p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group relative ${
                  isLast ? 'sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-blue-50/40 via-white to-orange-50/30 border-blue-200' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 group-hover:bg-[#0066FF] group-hover:text-white transition">
                      Step {st.step}
                    </span>
                    <span className="text-[11px] font-bold text-[#FF6600] bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">
                      {st.tag}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0066FF] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  <h3 className="font-bold text-base text-[#0F1E36] mb-2 leading-snug">
                    {st.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    {st.desc}
                  </p>
                </div>

                {isLast && (
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-emerald-600">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Spearhead Ground Escort Included</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Call to Action */}
        <div className="text-center bg-[#0F1E36] text-white rounded-3xl p-8 sm:p-10 shadow-xl max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h3 className="text-xl sm:text-2xl font-black">Ready to Begin Your Admission?</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md">
              Submit your academic transcripts today for a free 24-hour evaluation and scholarship eligibility check.
            </p>
          </div>

          <button
            onClick={handleApplyClick}
            className="px-7 py-3.5 rounded-xl bg-[#FF6600] hover:bg-[#e65c00] text-white font-bold text-sm shadow-md transition flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Start Free Application</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}