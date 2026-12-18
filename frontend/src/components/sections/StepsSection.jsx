// Exact file location: frontend/src/components/sections/StepsSection.jsx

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
  Zap,
} from 'lucide-react';

const PHASES = {
  apply: { label: 'Phase 01', name: 'Apply & Get Accepted', range: 'Steps 01–03' },
  secure: { label: 'Phase 02', name: 'Secure Your Seat', range: 'Steps 04–05' },
  arrive: { label: 'Phase 03', name: 'Visa & Arrival', range: 'Steps 06–07' },
};

const steps = [
  {
    step: '01',
    phase: 'apply',
    title: 'Free Eligibility Assessment',
    desc: 'Submit your transcripts for a direct review. We evaluate scholarship eligibility across Turkish universities within 24 hours.',
    icon: FileCheck,
    tag: 'Free & Fast',
    milestone: false,
  },
  {
    step: '02',
    phase: 'apply',
    title: 'Direct University Submission',
    desc: 'Your application is dispatched directly to international admissions boards with zero intermediary agent markups.',
    icon: Send,
    tag: 'Official Partner',
    milestone: false,
  },
  {
    step: '03',
    phase: 'apply',
    title: 'Conditional Offer (48 Hours)',
    desc: 'Receive your official university Acceptance Letter outlining tuition, program details, and guaranteed scholarship discounts.',
    icon: FileBadge,
    tag: '48h SLA',
    milestone: true,
  },
  {
    step: '04',
    phase: 'secure',
    title: 'Direct SWIFT Deposit',
    desc: 'Pay your tuition deposit directly to the university official bank account in Turkey and upload your SWIFT receipt to your portal.',
    icon: CreditCard,
    tag: '100% Safe',
    milestone: false,
  },
  {
    step: '05',
    phase: 'secure',
    title: 'Official Final Acceptance',
    desc: 'University verifies the deposit and issues your unconditional Final Acceptance Letter required for your Turkish student visa.',
    icon: CheckCircle2,
    tag: 'Visa Document',
    milestone: true,
  },
  {
    step: '06',
    phase: 'arrive',
    title: 'Visa Filing with Anatolia',
    desc: 'Complete embassy file preparation, financial sponsor verification, appointment booking, and visa interview training.',
    icon: Stamp,
    tag: 'Visa Guidance',
    milestone: false,
  },
  {
    step: '07',
    phase: 'arrive',
    title: 'Arrival, Dorm & Denklik',
    desc: 'Airport reception in Istanbul/Ankara, student dormitory check-in, MEB Denklik equivalence, and Turkish residence permit (İkamet).',
    icon: PlaneTakeoff,
    tag: 'Ground Support',
    milestone: true,
    escort: true,
  },
];

/** Phase divider that sits on the timeline spine */
function PhaseMarker({ phase }) {
  return (
    <div className="relative z-10 col-span-2 mb-8 mt-2 flex items-center md:col-span-3 md:justify-center">
      <div className="inline-flex items-center gap-3 rounded-full border border-[#dce8f2] bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
        <span className="rounded-full bg-[#14305a] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#f5b73b]">
          {phase.label}
        </span>
        <span className="text-xs font-bold text-[#14305a]">{phase.name}</span>
        <span className="hidden text-[11px] font-medium text-[#8a9bb0] sm:inline">
          {phase.range}
        </span>
      </div>
    </div>
  );
}

/** One step: node on the spine, card on the left or right (desktop) */
function StepRow({ item, index }) {
  const Icon = item.icon;
  const isRight = index % 2 === 1;
  const m = item.milestone;

  return (
    <div className="group relative mb-6 grid grid-cols-[3rem_1fr] gap-x-4 md:mb-8 md:grid-cols-[1fr_6rem_1fr] md:gap-x-0">
      {/* Node on the spine */}
      <div className="relative z-10 col-start-1 row-start-1 flex justify-center self-start pt-5 md:col-start-2">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-transform duration-300 group-hover:scale-110 md:h-14 md:w-14 ${
            m
              ? 'border-[#f5b73b] bg-[#f5b73b] text-[#14305a] shadow-[0_0_0_6px_rgba(245,183,59,0.18)]'
              : 'border-[#1f7aae] bg-white text-[#1f7aae] shadow-sm'
          }`}
        >
          <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={2} />
        </div>
      </div>

      {/* Card wrapper, holds the connector line */}
      <div
        className={`relative col-start-2 row-start-1 ${
          isRight ? 'md:col-start-3' : 'md:col-start-1'
        }`}
      >
        {/* Connector from card to node (desktop only) */}
        <span
          className={`pointer-events-none absolute top-12 hidden h-px w-5 bg-[#1f7aae]/35 md:block ${
            isRight ? '-left-5' : '-right-5'
          }`}
        />

        <div
          className={`relative overflow-hidden rounded-3xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
            m
              ? 'border-[#14305a] bg-gradient-to-br from-[#14305a] via-[#1b3f6e] to-[#1f7aae] text-white shadow-[0_18px_40px_rgba(20,48,90,0.22)]'
              : 'border-[#dce8f2] bg-white text-[#14305a] shadow-[0_8px_30px_rgba(20,48,90,0.05)] hover:border-[#a9cbdc] hover:shadow-[0_18px_40px_rgba(20,48,90,0.12)]'
          }`}
        >
          {/* Oversized faded step number, decorative */}
          <span
            className={`pointer-events-none absolute -bottom-6 -right-2 select-none text-[96px] font-black leading-none ${
              m ? 'text-white/[0.06]' : 'text-[#14305a]/[0.04]'
            }`}
          >
            {item.step}
          </span>

          <div className="relative flex items-center justify-between gap-3">
            <span
              className={`text-[11px] font-extrabold uppercase tracking-[0.14em] ${
                m ? 'text-[#f5b73b]' : 'text-[#1f7aae]'
              }`}
            >
              Step {item.step}
            </span>

            <span
              className={`rounded-full border px-2.5 py-1 text-[10px] font-bold ${
                m
                  ? 'border-white/15 bg-white/10 text-[#ffd778]'
                  : 'border-[#f5b73b]/30 bg-[#fff9e9] text-[#946500]'
              }`}
            >
              {item.tag}
            </span>
          </div>

          <h3
            className={`relative mt-4 text-lg font-extrabold leading-snug ${
              m ? 'text-white' : 'text-[#14305a]'
            }`}
          >
            {item.title}
          </h3>

          <p
            className={`relative mt-2 text-sm leading-relaxed ${
              m ? 'text-white/75' : 'text-[#5f7389]'
            }`}
          >
            {item.desc}
          </p>

          {item.escort && (
            <div className="relative mt-5 flex items-center gap-2 border-t border-white/15 pt-4 text-xs font-bold text-[#7ee2a8]">
              <ShieldCheck className="h-4 w-4" />
              <span>Spearhead Ground Escort Included</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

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
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-[#1f7aae]/5 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b73b]/40 bg-[#fff9e9] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#946500]">
            <Zap className="h-3.5 w-3.5" />
            <span>100% Transparent Lifecycle</span>
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#14305a] sm:text-4xl lg:text-5xl">
            The 7-Step Direct Admission Journey
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#f5b73b]" />

          <p className="mt-5 text-sm leading-relaxed text-[#5b6b82] sm:text-base">
            No agency black boxes or hidden fees. Track every milestone from your first document upload to arriving on campus in Turkey.
          </p>
        </div>

        {/* Legend */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#5b6b82]">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-full border-2 border-[#1f7aae] bg-white" />
            Process step
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#f5b73b] ring-4 ring-[#f5b73b]/20" />
            Key milestone
          </span>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Spine */}
          <div className="pointer-events-none absolute bottom-0 left-6 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#1f7aae]/20 via-[#1f7aae]/40 to-[#f5b73b]/70 md:left-1/2" />

          {steps.map((item, index) => {
            const startsPhase = index === 0 || steps[index - 1].phase !== item.phase;
            return (
              <React.Fragment key={item.step}>
                {startsPhase && <PhaseMarker phase={PHASES[item.phase]} />}
                <StepRow item={item} index={index} />
              </React.Fragment>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-[#14305a] p-8 text-white shadow-[0_20px_50px_rgba(20,48,90,0.25)] sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#f5b73b]/15 blur-2xl" />

          <div className="relative flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-xl font-extrabold sm:text-2xl">Ready to Begin Your Admission?</h3>
              <p className="mt-2 max-w-md text-sm text-white/70">
                Submit your academic transcripts today for a free 24-hour evaluation and scholarship eligibility check.
              </p>
            </div>

            <button
              type="button"
              onClick={handleApplyClick}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#f5b73b] px-7 py-3.5 text-sm font-extrabold text-[#14305a] shadow-[0_6px_18px_rgba(245,183,59,0.3)] transition hover:bg-[#eaaa25]"
            >
              <span>Start Free Application</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}