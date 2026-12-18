// Exact file location: frontend/src/pages/public/UniversityPage.jsx

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  GraduationCap,
  Globe,
  Loader2,
  MapPin,
  Sparkles,
  Wallet,
} from 'lucide-react';
import usePartnerCatalog from '../../hooks/usePartnerCatalog';
import ProgramCard from '../../components/catalog/ProgramCard';
import { flagUrl, formatMoney, getProgramFeeUSD } from '../../utils/currency';

const HERO_IMAGE = '/images/turkey-hero.jpg';

// Same fade mask as the home hero
const FADE_MASK =
  'linear-gradient(to bottom, #000 0%, #000 60%, rgba(0,0,0,0.6) 82%, transparent 100%)';

const CURRENCY_BUTTONS = [
  { code: 'USD', flag: 'us', label: 'USD' },
  { code: 'PKR', flag: 'pk', label: 'PKR' },
  { code: 'TRY', flag: 'tr', label: 'TRY' },
];

const withCountry = (city = '') => {
  if (!city) return 'Turkey';
  return city.toLowerCase().includes('turkey') ? city : `${city}, Turkey`;
};

// Returns the id as a string whether the value is an object or a plain id
const idOf = (value) => {
  if (!value) return '';
  if (typeof value === 'object') return String(value._id || value.id || '');
  return String(value);
};

// A program belongs to a university when the id matches, or the name matches as a fallback
const programBelongsTo = (program, uni) => {
  if (!uni) return false;
  const programUniId = idOf(program.universityId || program.university);
  if (uni.id && programUniId && programUniId === String(uni.id)) return true;
  return Boolean(program.universityName && uni.name && program.universityName === uni.name);
};

const isSameUniversity = (a, b) => {
  if (!a || !b) return false;
  if (a.id && b.id) return String(a.id) === String(b.id);
  return Boolean(a.name && b.name && a.name === b.name);
};

const getProgramId = (program) => String(program._id || program.id || '');

export default function UniversityPage({
  selectedUniversity,
  onBackToCatalog,
  onOpenUniversity,
  onOpenProgram,
  onApply,
  wishlist = [],
  onToggleWishlist,
  isStaff = false,
}) {
  const { universities, programs, loading, error } = usePartnerCatalog();
  const [currency, setCurrency] = useState('USD');

  const pageKey = selectedUniversity?.id || selectedUniversity?.name || '';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pageKey]);

  // Matching university record from the shared hook (has city, type, id)
  const university = useMemo(() => {
    if (!selectedUniversity) return null;
    return universities.find((u) => isSameUniversity(u, selectedUniversity)) || null;
  }, [universities, selectedUniversity]);

  const reference = university || selectedUniversity;

  // Programs for this university only
  const uniPrograms = useMemo(() => {
    if (!reference) return [];
    return (programs || []).filter((p) => programBelongsTo(p, reference));
  }, [programs, reference]);

  const displayName = university?.name || selectedUniversity?.name || 'Partner University';
  const city = university?.city || uniPrograms[0]?.universityCity || '';
  const uniType = university?.type || '';
  const language = uniPrograms[0]?.language || 'English';

  const minFee = useMemo(() => {
    const fees = uniPrograms.map((p) => getProgramFeeUSD(p)).filter((f) => f > 0);
    return fees.length ? Math.min(...fees) : 0;
  }, [uniPrograms]);

  const stats = [
    { icon: GraduationCap, label: 'Programs', value: String(uniPrograms.length) },
    { icon: Globe, label: 'Teaching Language', value: language },
    { icon: MapPin, label: 'City', value: city ? `${city}, Turkey` : 'Turkey' },
    { icon: Building2, label: 'University Type', value: uniType || 'Partner' },
    {
      icon: Wallet,
      label: 'Starting Tuition',
      value: minFee > 0 ? `${formatMoney(minFee, currency)}/yr` : 'On request',
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#1170a8]" />
          <p className="mt-4 text-sm font-bold text-[#14305a]">Loading university...</p>
        </div>
      </div>
    );
  }

  if (!selectedUniversity) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6 text-center">
        <div>
          <h2 className="text-xl font-extrabold text-[#14305a]">University not found</h2>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="mt-6 cursor-pointer rounded-xl bg-[#f5b73b] px-5 py-2.5 text-xs font-extrabold text-[#14305a] shadow-sm transition hover:bg-[#eaaa25]"
          >
            Back to Universities
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* ────────── HERO (same size and layout as home hero) ────────── */}
      <section className="relative flex min-h-[85vh] flex-col sm:min-h-[88vh] lg:min-h-[90vh]">
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a2456]/85 via-[#0f3272]/55 to-[#0f3272]/25" />
          <div className="absolute inset-0 bg-[#0b2a5c]/25" />
        </div>

        <div className="relative z-10 flex flex-1 flex-col px-6 pb-12 pt-28 sm:px-10 sm:pb-16 sm:pt-32 lg:px-[5%] lg:pt-36">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <button
              type="button"
              onClick={onBackToCatalog}
              className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Universities
            </button>

            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0b1e34]/55 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#fcc434] shadow-lg backdrop-blur-sm sm:text-sm lg:text-base">
              <Sparkles size={18} className="text-[#fcc434]" />
              Official Spearhead Partner
            </span>

            <h1 className="mt-7 text-5xl font-extrabold leading-[1.08] text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
              {displayName}
            </h1>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-white/90">
              {uniType && (
                <span className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
                  {uniType}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#fcc434]" />
                {city ? `${city}, Turkey` : 'Turkey'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ────────── STATS STRIP ────────── */}
      <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white bg-[#e3ecf5] shadow-[0_18px_50px_-18px_rgba(20,48,90,0.35)] md:grid-cols-5">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="flex flex-col gap-2 bg-white p-5">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#91a2b6]">
                  <Icon className="h-3.5 w-3.5 text-[#1f7aae]" />
                  {s.label}
                </div>
                <p className="text-sm font-extrabold leading-snug text-[#14305a]">{s.value}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ────────── PROGRAMS ────────── */}
      <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="mb-2.5 inline-block rounded-full border border-[#fcc434]/50 bg-[#fcc434]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#b8860b]">
              Programs Available
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0b2a5c] sm:text-4xl">
              Programs at {displayName}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm font-normal text-[#5b6b82]">
              Open any program to see its admission requirements, required documents, and deadlines.
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-[#dce8f2] bg-white p-1 shadow-sm">
            {CURRENCY_BUTTONS.map((c) => {
              const active = currency === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                    active ? 'bg-[#14305a] text-white' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <img src={flagUrl(c.flag, 40)} alt="" className="h-3.5 w-5 rounded-sm object-cover" />
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {uniPrograms.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-[#dce8f2] bg-white p-12 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f1fa] text-[#0b2a5c]">
              <GraduationCap className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-[#0b2a5c]">No programs published yet</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Programs for this university will appear here once they are added.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {uniPrograms.map((prog) => {
              const pid = getProgramId(prog);
              const isWishlisted =
                !isStaff && wishlist.some((item) => getProgramId(item) === pid);

              return (
                <ProgramCard
                  key={pid || prog.name}
                  program={prog}
                  onApply={onApply}
                  isWishlisted={isWishlisted}
                  onToggleWishlist={onToggleWishlist}
                  onOpenUniversity={onOpenUniversity}
                  onOpenProgram={onOpenProgram}
                  isStaff={isStaff}
                  currency={currency}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* ────────── ALL PARTNER UNIVERSITIES ────────── */}
      <section className="relative mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="mb-2.5 inline-block rounded-full border border-[#fcc434]/50 bg-[#fcc434]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#b8860b]">
            Partner Network
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0b2a5c] sm:text-3xl">
            All Partner Universities
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {universities.map((u) => {
            const current = isSameUniversity(u, reference);
            const isState = u.type === 'State';

            return (
              <article
                key={u.id}
                className={`flex flex-col rounded-[22px] border bg-white p-5 shadow-sm transition ${
                  current
                    ? 'border-[#f5b73b] ring-2 ring-[#f5b73b]/30'
                    : 'border-[#dce8f2] hover:-translate-y-1 hover:shadow-lg'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4f8] text-[#1f7aae]">
                    <Building2 className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                      isState ? 'bg-[#eaf4f8] text-[#1f7aae]' : 'bg-[#fff9e9] text-[#946500]'
                    }`}
                  >
                    {u.type || 'Partner'}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-extrabold leading-snug text-[#14305a]">{u.name}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#7d90a8]">
                  <MapPin className="h-3.5 w-3.5 text-[#1f7aae]" />
                  {withCountry(u.city)}
                </p>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-[#e8eff5] bg-[#f7fafc] px-3 py-2.5 text-xs">
                  <span className="font-medium text-[#536b82]">Programs</span>
                  <span className="font-extrabold text-[#14305a]">{u.programCount}</span>
                </div>

                <div className="mt-auto pt-5">
                  {current ? (
                    <div className="flex w-full items-center justify-center rounded-xl bg-[#fff9e9] px-4 py-3 text-xs font-extrabold text-[#946500]">
                      Currently Viewing
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenUniversity && onOpenUniversity({ id: u.id, name: u.name })
                      }
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f5b73b] px-4 py-3 text-xs font-extrabold text-[#14305a] shadow-[0_4px_12px_rgba(245,183,59,0.25)] transition hover:bg-[#eaaa25]"
                    >
                      View Programs
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}