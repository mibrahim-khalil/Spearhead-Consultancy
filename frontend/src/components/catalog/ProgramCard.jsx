// Exact file location: frontend/src/components/catalog/ProgramCard.jsx

import React from 'react';
import {
  MapPin,
  Building2,
  ArrowRight,
  Globe,
  Clock,
  CalendarDays,
  Heart,
  GraduationCap,
} from 'lucide-react';
import { formatMoney, getProgramFeeUSD } from '../../utils/currency';
import { degreeLabel } from '../../utils/degreeNormalizer';

export default function ProgramCard({
  program,
  onApply,
  isWishlisted = false,
  onToggleWishlist,
  onOpenUniversity,
  onOpenProgram,
  isStaff = false,
  currency = 'USD',
}) {
  // Works with a populated university object (catalog API) or with
  // hook-normalized fields (universityName, universityCity, universityId string)
  const rawUni = program.universityId || program.university;
  const uni = rawUni && typeof rawUni === 'object' ? rawUni : null;
  const uniId = String(
    uni?._id || uni?.id || (typeof rawUni === 'string' ? rawUni : '') || ''
  );
  const uniName = uni?.name || program.universityName || '';
  const uniCity = uni?.city || program.universityCity || '';

  const title = program.name || program.title || 'Program';

  const feeUSD = getProgramFeeUSD(program);

  const tuitionText =
    feeUSD > 0 ? `${formatMoney(feeUSD, currency)}/yr` : 'Tuition on request';

  const getIntakeText = (intake) => {
    if (!intake) return 'To be confirmed';
    if (typeof intake === 'string') return intake;
    return intake.name || intake.term || 'To be confirmed';
  };

  const firstIntake =
    program.intakes && program.intakes.length > 0
      ? getIntakeText(program.intakes[0])
      : 'To be confirmed';

  const duration = program.durationYears
    ? `${program.durationYears} ${
        Number(program.durationYears) === 1 ? 'Year' : 'Years'
      }`
    : 'Duration on request';

  const isClickableUni = Boolean(onOpenUniversity && uniName);

  const universityContent = (
    <>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4f8] text-[#1f7aae] transition-colors duration-300 group-hover:bg-[#14305a] group-hover:text-[#f5b73b]">
        <Building2 className="h-5 w-5" strokeWidth={1.8} />
      </div>

      <div className="min-w-0 pt-0.5">
        <p className="text-sm font-bold leading-snug text-[#14305a] transition-colors group-hover/uni:text-[#1f7aae] group-hover/uni:underline group-hover/uni:underline-offset-4">
          {uniName || 'Turkish Partner University'}
        </p>

        <div className="mt-1 flex items-center gap-1 text-xs font-medium text-[#7d90a8]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1f7aae]" />
          <span>{uniCity || 'Turkey'}</span>
        </div>

        {isClickableUni && (
          <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#1f7aae]">
            View university
            <ArrowRight className="h-3 w-3" />
          </span>
        )}
      </div>
    </>
  );

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#dce8f2] bg-white shadow-[0_8px_30px_rgba(20,48,90,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#a9cbdc] hover:shadow-[0_18px_45px_rgba(20,48,90,0.13)]">
      {/* Gold accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#f5b73b] via-[#ffd778] to-[#f5b73b]" />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* University and shortlist */}
        <div className="flex items-start justify-between gap-3">
          {isClickableUni ? (
            <button
              type="button"
              onClick={() => onOpenUniversity({ id: uniId, name: uniName })}
              aria-label={`Open ${uniName} university page`}
              className="group/uni flex min-w-0 cursor-pointer items-start gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b73b]"
            >
              {universityContent}
            </button>
          ) : (
            <div className="flex min-w-0 items-start gap-3">{universityContent}</div>
          )}

          {!isStaff && (
            <button
              type="button"
              onClick={() => onToggleWishlist && onToggleWishlist(program)}
              aria-label={isWishlisted ? 'Remove from shortlist' : 'Add to shortlist'}
              aria-pressed={isWishlisted}
              title={isWishlisted ? 'Remove from shortlist' : 'Add to shortlist (Max 3)'}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b73b] ${
                isWishlisted
                  ? 'border-rose-200 bg-rose-50 text-rose-500'
                  : 'border-[#e2eaf2] bg-white text-[#9badbf] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500'
              }`}
            >
              <Heart
                className={`h-[18px] w-[18px] ${
                  isWishlisted ? 'fill-rose-500 text-rose-500' : ''
                }`}
              />
            </button>
          )}
        </div>

        {/* Degree badge */}
        <div className="mt-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5b73b]/30 bg-[#fff9e9] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#946500]">
            <GraduationCap className="h-3.5 w-3.5" />
            {degreeLabel(program.degree || program.degreeLevel)}
          </span>
        </div>

        {/* Program title and discipline */}
        <div className="mt-3">
          <h3 className="text-lg font-extrabold leading-snug text-[#14305a] transition-colors duration-300 group-hover:text-[#1f7aae]">
            {onOpenProgram ? (
              <button
                type="button"
                onClick={() => onOpenProgram(program)}
                aria-label={`View requirements for ${title}`}
                className="cursor-pointer text-left font-extrabold leading-snug hover:underline hover:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b73b]"
              >
                {title}
              </button>
            ) : (
              title
            )}
          </h3>

          <span className="mt-3 inline-block rounded-lg bg-[#eef5fa] px-2.5 py-1 text-xs font-semibold text-[#466b87]">
            {program.discipline || 'General Discipline'}
          </span>
        </div>

        {/* Details */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#e8eff5] bg-[#f7fafc] px-3 py-2.5">
            <Globe className="h-4 w-4 shrink-0 text-[#1f7aae]" />
            <span className="truncate text-xs font-medium text-[#536b82]">
              {program.language || 'English'}
            </span>
          </div>

          <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#e8eff5] bg-[#f7fafc] px-3 py-2.5">
            <Clock className="h-4 w-4 shrink-0 text-[#1f7aae]" />
            <span className="text-xs font-medium text-[#536b82]">{duration}</span>
          </div>
        </div>

        {/* Intake */}
        <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#f5b73b]/25 bg-[#fffbf1] px-3 py-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8c6a22]">
            <CalendarDays className="h-4 w-4 shrink-0" />
            <span>Next intake</span>
          </div>

          <span className="text-right text-xs font-extrabold text-[#8c6a22]">
            {firstIntake}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[#eaf0f5] pt-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#91a2b6]">
                {currency === 'USD' ? 'Annual Tuition' : 'Estimated Annual Tuition'}
              </p>

              <p className="mt-1 break-words text-base font-extrabold leading-tight text-[#14305a]">
                {tuitionText}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onApply && onApply(program)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#f5b73b] px-4 py-3 text-xs font-extrabold text-[#14305a] shadow-[0_4px_12px_rgba(245,183,59,0.25)] transition-all duration-200 hover:bg-[#eaaa25] hover:shadow-[0_6px_16px_rgba(245,183,59,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14305a] focus-visible:ring-offset-2"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}