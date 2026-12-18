// Exact file location: frontend/src/components/student/cards/PartnerUniversityCard.jsx

import React, { useState } from 'react';
import { MapPin, GraduationCap, Award, Globe, ArrowRight, CalendarDays } from 'lucide-react';

const CHIP_CLS =
  'inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#eef5fa] text-[#14305a] rounded-lg text-[11px] font-bold';

export default function PartnerUniversityCard({
  university,
  onViewPrograms,
  isSelected = false,
}) {
  const [logoFailed, setLogoFailed] = useState(false);

  const {
    name,
    city,
    type,
    logo,
    description,
    website,
    ranking,
    founded,
    programCount,
  } = university;

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const showLogo = Boolean(logo) && !logoFailed;
  const hasPrograms = programCount > 0;

  return (
    <div
      className={`group bg-white rounded-[24px] border overflow-hidden flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
        isSelected
          ? 'border-[#f5b73b] ring-2 ring-[#f5b73b]/20'
          : 'border-slate-200 hover:border-[#fcc434]/60'
      }`}
    >
      {/* Gold accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#f5b73b] to-[#fcc434]" />

      <div className="p-6 flex flex-col flex-1">
        {/* Header: logo or initials tile, name, city */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#eaf3fa] border border-slate-100 flex items-center justify-center overflow-hidden">
            {showLogo ? (
              <img
                src={logo}
                alt={`${name} logo`}
                onError={() => setLogoFailed(true)}
                className="w-full h-full object-contain p-1.5"
              />
            ) : (
              <span className="text-sm font-black text-[#14305a]">{initials}</span>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-extrabold text-[#14305a] leading-snug group-hover:text-[#1F7AAE] transition">
              {name}
            </h3>
            <p className="flex items-center gap-1 text-xs text-[#6B7C93] mt-0.5">
              <MapPin className="w-3.5 h-3.5" />
              {city}
            </p>
          </div>
        </div>

        {/* Type pill */}
        {type && (
          <span className="mt-5 inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#fff9e9] border border-[#fcc434]/40 text-[#946500] text-[11px] font-extrabold uppercase tracking-wide">
            <Award className="w-3.5 h-3.5" />
            {type}
          </span>
        )}

        {/* Description */}
        {description && (
          <p className="mt-4 text-sm text-[#6B7C93] leading-relaxed line-clamp-2">
            {description}
          </p>
        )}

        {/* Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className={CHIP_CLS}>
            <GraduationCap className="w-3 h-3 text-[#1F7AAE]" />
            {programCount} {programCount === 1 ? 'program' : 'programs'}
          </span>
          {ranking && (
            <span className={CHIP_CLS}>
              <Award className="w-3 h-3 text-[#1F7AAE]" />
              Rank #{ranking}
            </span>
          )}
          {founded && (
            <span className={CHIP_CLS}>
              <CalendarDays className="w-3 h-3 text-[#1F7AAE]" />
              Est. {founded}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          {website ? (
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#6B7C93] hover:text-[#1F7AAE] transition"
            >
              <Globe className="w-3.5 h-3.5" />
              Website
            </a>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={onViewPrograms}
            disabled={!hasPrograms}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold bg-[#f5b73b] hover:bg-[#fcc434] text-[#14305a] shadow-md shadow-[#f5b73b]/20 transition cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none disabled:cursor-not-allowed"
          >
            {!hasPrograms ? 'Coming Soon' : isSelected ? 'Showing Programs' : 'View Programs'}
            {hasPrograms && <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}