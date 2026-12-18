// Exact file location: frontend/src/pages/public/ProgramRequirementsPage.jsx

import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  GraduationCap,
  Info,
  Languages,
  MapPin,
  Wallet,
} from 'lucide-react';
import { formatMoney, getProgramFeeUSD } from '../../utils/currency';
import { degreeLabel } from '../../utils/degreeNormalizer';

const HERO_IMAGE = '/images/turkey-hero.jpg';
const FADE_MASK =
  'linear-gradient(to bottom, #000 0%, #000 60%, rgba(0,0,0,0.6) 82%, transparent 100%)';
const FALLBACK_TEXT = 'To be confirmed by your counsellor.';

const toText = (value) => (typeof value === 'string' ? value.trim() : '');

// Accepts an array of strings or a text block (one item per line)
const toList = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item || '').trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  }
  return [];
};

const getIntakeText = (intake) => {
  if (!intake) return '';
  if (typeof intake === 'string') return intake;
  return intake.name || intake.term || '';
};

function InfoCard({ icon: Icon, title, children }) {
  return (
    <section className="rounded-[24px] border border-[#dce8f2] bg-white p-6 shadow-[0_8px_30px_rgba(20,48,90,0.05)] sm:p-7">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4f8] text-[#1f7aae]">
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </div>
        <h2 className="text-lg font-extrabold text-[#14305a]">{title}</h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function ListBlock({ items }) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl bg-[#f7fafc] px-4 py-3 text-sm font-medium text-[#7d90a8]">
        {FALLBACK_TEXT}
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={`${item}-${index}`}
          className="flex items-start gap-3 text-sm leading-relaxed text-[#334763]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1f7aae]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ValueBox({ label, value }) {
  return (
    <div className="rounded-xl border border-[#e8eff5] bg-[#f7fafc] px-4 py-3.5">
      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#91a2b6]">{label}</p>
      <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#14305a]">
        {value || FALLBACK_TEXT}
      </p>
    </div>
  );
}

function SummaryRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#eef3f8] py-3 last:border-b-0">
      <div className="flex items-center gap-2 text-xs font-semibold text-[#536b82]">
        <Icon className="h-4 w-4 shrink-0 text-[#1f7aae]" />
        <span>{label}</span>
      </div>
      <span className="text-right text-xs font-extrabold text-[#14305a]">{value}</span>
    </div>
  );
}

export default function ProgramRequirementsPage({ program, onBack, onApply }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (!program) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6 text-center">
        <div>
          <h2 className="text-xl font-extrabold text-[#14305a]">Program not found</h2>
          <button
            type="button"
            onClick={onBack}
            className="mt-6 cursor-pointer rounded-xl bg-[#f5b73b] px-5 py-2.5 text-xs font-extrabold text-[#14305a] shadow-sm transition hover:bg-[#eaaa25]"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Works with a populated university object or hook-normalized fields
  const rawUni = program.universityId || program.university;
  const uni = rawUni && typeof rawUni === 'object' ? rawUni : null;
  const uniName = uni?.name || program.universityName || 'Partner University';
  const uniCity = uni?.city || program.universityCity || '';

  const title = program.name || program.title || 'Program';
  const degree = degreeLabel(program.degree || program.degreeLevel);
  const discipline = program.discipline || 'General Discipline';
  const language = program.language || 'English';

  const feeUSD = getProgramFeeUSD(program);
  const tuitionText = feeUSD > 0 ? `${formatMoney(feeUSD)}/yr` : 'On request';

  const firstIntake =
    program.intakes && program.intakes.length > 0
      ? getIntakeText(program.intakes[0]) || 'To be confirmed'
      : 'To be confirmed';

  const duration = program.durationYears
    ? `${program.durationYears} ${Number(program.durationYears) === 1 ? 'Year' : 'Years'}`
    : 'To be confirmed';

  const deadline = toText(program.applicationDeadline) || 'To be confirmed';

  const admissionItems = toList(program.admissionRequirements);
  const documentItems = toList(program.requiredDocuments);
  const languageRequirement = toText(program.languageRequirement);
  const minimumGpa = toText(program.minimumGpa);

  return (
    <div className="relative">
      {/* ────────── HERO ────────── */}
      <section className="relative flex min-h-[55vh] flex-col">
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a2456]/90 via-[#0f3272]/65 to-[#0f3272]/35" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-16 pt-28 sm:px-10 lg:pt-32">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {uniName}
          </button>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5b73b]/40 bg-[#fff9e9]/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#946500]">
              <GraduationCap className="h-3.5 w-3.5" />
              {degree}
            </span>
            <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              {discipline}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-white/90 sm:text-base">
            <span className="inline-flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#fcc434]" />
              {uniName}
            </span>
            {uniCity && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#fcc434]" />
                {uniCity}, Turkey
              </span>
            )}
          </div>
        </div>
      </section>

      {/* ────────── CONTENT ────────── */}
      <div className="relative z-10 mx-auto grid max-w-6xl gap-6 px-6 pb-24 pt-6 lg:grid-cols-[1fr_340px] lg:px-8">
        {/* Left: requirements */}
        <div className="space-y-6">
          <InfoCard icon={GraduationCap} title="Admission Requirements">
            <ListBlock items={admissionItems} />
          </InfoCard>

          <InfoCard icon={FileText} title="Required Documents">
            <ListBlock items={documentItems} />
          </InfoCard>

          <InfoCard icon={Languages} title="Language & Academic Criteria">
            <div className="grid gap-3 sm:grid-cols-2">
              <ValueBox label="Language Requirement" value={languageRequirement} />
              <ValueBox label="Minimum GPA" value={minimumGpa} />
            </div>
          </InfoCard>

          <div className="flex items-start gap-3 rounded-2xl border border-[#f5b73b]/25 bg-[#fffbf1] p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#8c6a22]" />
            <p className="text-xs leading-relaxed text-[#8c6a22]">
              Requirements shown here come from the program record. Your counsellor confirms them
              before you submit your application.
            </p>
          </div>
        </div>

        {/* Right: summary */}
        <aside className="h-fit lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-[24px] border border-[#dce8f2] bg-white shadow-[0_8px_30px_rgba(20,48,90,0.08)]">
            <div className="h-1 w-full bg-gradient-to-r from-[#f5b73b] via-[#ffd778] to-[#f5b73b]" />

            <div className="p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#91a2b6]">
                Annual Tuition
              </p>
              <p className="mt-1 flex items-center gap-2 text-2xl font-extrabold text-[#14305a]">
                <Wallet className="h-5 w-5 text-[#1f7aae]" />
                {tuitionText}
              </p>

              <div className="mt-5">
                <SummaryRow icon={CalendarDays} label="Next intake" value={firstIntake} />
                <SummaryRow icon={Clock} label="Duration" value={duration} />
                <SummaryRow icon={Globe} label="Language" value={language} />
                <SummaryRow icon={Award} label="Deadline" value={deadline} />
              </div>

              <button
                type="button"
                onClick={() => onApply && onApply(program)}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f5b73b] px-4 py-3.5 text-sm font-extrabold text-[#14305a] shadow-[0_4px_12px_rgba(245,183,59,0.25)] transition-all duration-200 hover:bg-[#eaaa25] hover:shadow-[0_6px_16px_rgba(245,183,59,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14305a] focus-visible:ring-offset-2"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onBack}
                className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#dce8f2] bg-white px-4 py-3 text-xs font-bold text-[#14305a] transition hover:bg-[#f2f7fb]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to {uniName}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}