// Exact file location: frontend/src/components/student/cards/PartnerUniversityCard.jsx

import React, { useState } from 'react';
import { MapPin, GraduationCap, Award, Globe, ArrowRight, CalendarDays } from 'lucide-react';

const CHIP_CLS =
  'inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-[11px] font-bold';

export default function PartnerUniversityCard({
  university,
  onViewPrograms,
  isSelected = false,
}) {
  const [coverFailed, setCoverFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const {
    name,
    city,
    type,
    image,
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

  const showCover = Boolean(image) && !coverFailed;
  const showLogo = Boolean(logo) && !logoFailed;
  const hasPrograms = programCount > 0;

  return (
    <div
      className={`group bg-white rounded-2xl border overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5 ${
        isSelected
          ? 'border-[#0066FF] ring-2 ring-blue-500/10'
          : 'border-slate-200/80 hover:border-blue-300'
      }`}
    >
      {/* Cover */}
      <div className="relative h-36 bg-gradient-to-br from-[#0B1E34] to-[#163050] overflow-hidden">
        {showCover && (
          <img
            src={image}
            alt={name}
            onError={() => setCoverFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-500"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        <span className="absolute top-3 left-3 px-2 py-0.5 bg-white/90 text-slate-800 text-[10px] font-extrabold rounded-md uppercase tracking-wide">
          {type}
        </span>

        {/* Logo / initials badge */}
        <div className="absolute -bottom-6 left-5 w-14 h-14 rounded-2xl bg-white shadow-md border border-slate-100 flex items-center justify-center overflow-hidden">
          {showLogo ? (
            <img
              src={logo}
              alt={`${name} logo`}
              onError={() => setLogoFailed(true)}
              className="w-full h-full object-contain p-1.5"
            />
          ) : (
            <span className="text-sm font-black text-[#0B1E34]">{initials}</span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="pt-9 px-5 pb-5 flex flex-col flex-1 gap-3">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 leading-snug group-hover:text-[#0066FF] transition">
            {name}
          </h3>
          <p className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            {city}
          </p>
        </div>

        {description && (
          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{description}</p>
        )}

        <div className="flex flex-wrap gap-1.5">
          <span className={CHIP_CLS}>
            <GraduationCap className="w-3 h-3 text-slate-500" />
            {programCount} {programCount === 1 ? 'program' : 'programs'}
          </span>
          {ranking && (
            <span className={CHIP_CLS}>
              <Award className="w-3 h-3 text-slate-500" />
              Rank #{ranking}
            </span>
          )}
          {founded && (
            <span className={CHIP_CLS}>
              <CalendarDays className="w-3 h-3 text-slate-500" />
              Est. {founded}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {website ? (
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-[#0066FF] transition"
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
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0066FF] hover:bg-blue-600 text-white shadow-md shadow-blue-500/20 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          >
            {!hasPrograms ? 'Coming Soon' : isSelected ? 'Showing Programs' : 'View Programs'}
            {hasPrograms && <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}