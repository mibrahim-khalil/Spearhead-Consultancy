// Exact file location: frontend/src/pages/public/UniversitiesPage.jsx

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
  Search,
  Sparkles,
} from 'lucide-react';
import usePartnerCatalog from '../../hooks/usePartnerCatalog';
import { formatMoney, getProgramFeeUSD } from '../../utils/currency';

const HERO_IMAGE = '/images/turkey-hero.jpg';

// Same fade mask as the home hero
const FADE_MASK =
  'linear-gradient(to bottom, #000 0%, #000 60%, rgba(0,0,0,0.6) 82%, transparent 100%)';

const TYPE_FILTERS = ['All', 'State', 'Private'];

const withCountry = (city = '') => {
  if (!city) return 'Turkey';
  return city.toLowerCase().includes('turkey') ? city : `${city}, Turkey`;
};

export default function UniversitiesPage({ onOpenUniversity, onBackToHome }) {
  const { universities, programs, loading, error } = usePartnerCatalog();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Lowest annual tuition per university, calculated from its programs
  const minFeeLookup = useMemo(() => {
    const byId = {};
    const byName = {};
    (programs || []).forEach((p) => {
      const fee = getProgramFeeUSD(p);
      if (!(fee > 0)) return;

      const rawUni = p.universityId || p.university;
      const uid =
        rawUni && typeof rawUni === 'object' ? rawUni._id || rawUni.id : rawUni;

      if (uid) {
        const key = String(uid);
        byId[key] = Math.min(byId[key] ?? Infinity, fee);
      }
      if (p.universityName) {
        byName[p.universityName] = Math.min(byName[p.universityName] ?? Infinity, fee);
      }
    });
    return { byId, byName };
  }, [programs]);

  const getMinFee = (u) => {
    const values = [
      minFeeLookup.byId[String(u.id)],
      minFeeLookup.byName[u.name],
      Number(u.minFee),
    ].filter((v) => Number.isFinite(v) && v > 0);
    return values.length ? Math.min(...values) : 0;
  };

  // Universities arrive newest first from the shared hook
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return universities.filter((u) => {
      if (typeFilter !== 'All' && u.type !== typeFilter) return false;
      if (!q) return true;
      return (
        (u.name || '').toLowerCase().includes(q) ||
        (u.city || '').toLowerCase().includes(q)
      );
    });
  }, [universities, query, typeFilter]);

  const resetFilters = () => {
    setQuery('');
    setTypeFilter('All');
  };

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
          {/* Text block, centered */}
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <button
              type="button"
              onClick={onBackToHome}
              className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </button>

            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0b1e34]/55 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#fcc434] shadow-lg backdrop-blur-sm sm:text-sm lg:text-base">
              <Sparkles size={18} className="text-[#fcc434]" />
              Official Turkish University Partners
            </span>

            <h1 className="mt-7 text-5xl font-extrabold leading-[1.08] text-white drop-shadow-lg sm:text-6xl lg:text-8xl">
              Partner Universities
              <span className="block text-[#fcc434]">across Turkey</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow sm:text-lg lg:text-xl">
              Explore every Spearhead partner university. Open any university to see its
              programs, tuition, and intakes.
            </p>
          </div>

          {/* Search and filters, inset from both sides, at the bottom (same as home) */}
          <div className="mt-auto pt-12 sm:mx-6 lg:mx-[6%]">
            <div className="rounded-2xl bg-white/20 p-1.5 shadow-2xl backdrop-blur-md">
              <div className="flex flex-col gap-2 rounded-xl bg-white p-2 shadow-lg sm:flex-row sm:items-center sm:gap-2 sm:p-1.5">
                <div className="relative flex-1">
                  <Search
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by university or city (e.g. Istanbul)"
                    className="h-12 w-full bg-transparent pl-12 pr-4 text-base text-[#0b1e34] placeholder:text-slate-400 outline-none"
                  />
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  {TYPE_FILTERS.map((t) => {
                    const active = typeFilter === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTypeFilter(t)}
                        className={`h-10 cursor-pointer rounded-lg px-4 text-xs font-bold transition ${
                          active
                            ? 'bg-[#14305a] text-white shadow-sm'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {t === 'All' ? 'All Types' : t}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-sm font-semibold text-white/90 drop-shadow">
              Showing <span className="font-extrabold text-[#fcc434]">{filtered.length}</span> of{' '}
              {universities.length} universities
            </p>
          </div>
        </div>
      </section>

      {/* ────────── CONTENT ────────── */}
      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex min-h-[30vh] items-center justify-center">
            <div className="text-center">
              <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#1170a8]" />
              <p className="mt-4 text-sm font-bold text-[#14305a]">
                Loading partner universities...
              </p>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-[#dce8f2] bg-white p-12 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f1fa] text-[#0b2a5c]">
              <Building2 className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-[#0b2a5c]">No universities match your search</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Try a different name, city, or type.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 cursor-pointer rounded-xl bg-[#f5b73b] px-5 py-2.5 text-xs font-extrabold text-[#14305a] shadow-sm transition hover:bg-[#eaaa25]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((u) => {
              const programCount = Number(u.programCount) || 0;
              const minFee = getMinFee(u);
              const isState = u.type === 'State';

              return (
                <article
                  key={u.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#dce8f2] bg-white shadow-[0_8px_30px_rgba(20,48,90,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#a9cbdc] hover:shadow-[0_18px_45px_rgba(20,48,90,0.13)]"
                >
                  {/* Gold accent */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#f5b73b] via-[#ffd778] to-[#f5b73b]" />

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    {/* Icon and type */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4f8] text-[#1f7aae] transition-colors duration-300 group-hover:bg-[#14305a] group-hover:text-[#f5b73b]">
                        <Building2 className="h-5 w-5" strokeWidth={1.8} />
                      </div>

                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em] ${
                          isState
                            ? 'bg-[#eaf4f8] text-[#1f7aae]'
                            : 'border border-[#f5b73b]/30 bg-[#fff9e9] text-[#946500]'
                        }`}
                      >
                        {u.type || 'Partner'}
                      </span>
                    </div>

                    {/* Name and city */}
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onOpenUniversity && onOpenUniversity({ id: u.id, name: u.name })}
                        aria-label={`Open ${u.name} university page`}
                        className="cursor-pointer text-left text-lg font-extrabold leading-snug text-[#14305a] transition-colors duration-300 hover:text-[#1f7aae] hover:underline hover:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b73b]"
                      >
                        {u.name}
                      </button>

                      <span className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#eef5fa] px-2.5 py-1 text-xs font-semibold text-[#466b87]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1f7aae]" />
                        {withCountry(u.city)}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#e8eff5] bg-[#f7fafc] px-3 py-2.5">
                        <GraduationCap className="h-4 w-4 shrink-0 text-[#1f7aae]" />
                        <span className="truncate text-xs font-medium text-[#536b82]">
                          {programCount} {programCount === 1 ? 'Program' : 'Programs'}
                        </span>
                      </div>

                      <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#e8eff5] bg-[#f7fafc] px-3 py-2.5">
                        <Globe className="h-4 w-4 shrink-0 text-[#1f7aae]" />
                        <span className="truncate text-xs font-medium text-[#536b82]">Turkey</span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[#eaf0f5] pt-4">
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#91a2b6]">
                            Starting Tuition
                          </p>
                          <p className="mt-1 break-words text-base font-extrabold leading-tight text-[#14305a]">
                            {minFee > 0 ? `${formatMoney(minFee)}/yr` : 'On request'}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenUniversity && onOpenUniversity({ id: u.id, name: u.name })}
                          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f5b73b] px-4 py-3 text-xs font-extrabold text-[#14305a] shadow-[0_4px_12px_rgba(245,183,59,0.25)] transition-all duration-200 hover:bg-[#eaaa25] hover:shadow-[0_6px_16px_rgba(245,183,59,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14305a] focus-visible:ring-offset-2"
                        >
                          <span>View Programs</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}