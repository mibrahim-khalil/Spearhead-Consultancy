// Exact file location: frontend/src/components/sections/TopUniversities.jsx


import React from 'react';
import { Building2, MapPin, ArrowRight, Globe2, Loader2 } from 'lucide-react';
import usePartnerCatalog from '../../hooks/usePartnerCatalog';
import { formatMoney } from '../../utils/currency';


const MAX_ITEMS = 3;


const withCountry = (city = '') => {
  if (!city) return 'Turkey';
  return city.toLowerCase().includes('turkey') ? city : `${city}, Turkey`;
};


// Builds the small summary shown on each card from the live program data
const summarize = (uni, programs) => {
  const own = programs.filter((p) => p.universityId === uni.id);
  const fees = own.map((p) => Number(p.tuitionFee) || 0).filter((fee) => fee > 0);
  const languages = [...new Set(own.map((p) => p.language).filter(Boolean))];
  const majors = [...new Set(own.map((p) => p.discipline || p.faculty).filter(Boolean))].slice(0, 4);


  return {
    count: own.length,
    minFee: fees.length ? Math.min(...fees) : 0,
    language: languages.length ? languages.join(' / ') : 'English',
    majors,
  };
};


export default function TopUniversities({ setCurrentView, onOpenUniversity }) {
  const { programs, universities, loading } = usePartnerCatalog();


  // The hook sorts newest first, so the first three are the latest
  const latest = universities.slice(0, MAX_ITEMS);


  const goToUniversities = () => {
    if (setCurrentView) setCurrentView('universities');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <section id="top-universities" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#946500]">
          Latest Partner Institutions
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#14305a] sm:text-4xl">
          Recently Added Partner Universities
        </h2>
        <div className="mt-3 h-1 w-16 rounded-full bg-[#f5b73b]" />
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#6B7C93]">
          Our newest and most recently updated partner universities in Turkey, with direct admission support.
        </p>
      </div>


      {/* Cards */}
      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-[#1170a8]" />
        </div>
      ) : latest.length === 0 ? (
        <p className="text-center text-sm text-[#6B7C93]">
          Partner universities will appear here once they are published.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((uni) => {
            const s = summarize(uni, programs);
            return (
              <article
                key={uni.id}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Gold accent bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-[#f5b73b] to-[#fcc434]" />


                <div className="flex flex-1 flex-col p-6">
                  {/* Header: icon tile, name, city */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf3fa] text-[#1F7AAE]">
                        <Building2 className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-extrabold leading-snug text-[#14305a] transition group-hover:text-[#1F7AAE]">
                          {uni.name}
                        </h3>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-[#6B7C93]">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span>{withCountry(uni.city)}</span>
                        </p>
                      </div>
                    </div>
                  </div>


                  {/* Program count pill */}
                  <span className="mt-5 inline-flex items-center self-start rounded-full border border-[#fcc434]/40 bg-[#fff9e9] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#946500]">
                    {s.count > 0 ? `${s.count} Program${s.count === 1 ? '' : 's'}` : 'Official Partner'}
                  </span>


                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-[#6B7C93]">
                    {uni.description || `Official Spearhead partner in ${uni.city}, Turkey.`}
                  </p>


                  {/* Discipline chips */}
                  {s.majors.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {s.majors.map((major) => (
                        <span
                          key={major}
                          className="rounded-lg bg-[#eef5fa] px-2.5 py-1 text-[11px] font-semibold text-[#14305a]"
                        >
                          {major}
                        </span>
                      ))}
                    </div>
                  )}


                  {/* Info boxes */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-[#fcc434]/30 bg-[#fffbf1] px-4 py-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#946500]">
                        <span>From</span>
                      </div>
                      <p className="mt-1 text-sm font-extrabold text-[#14305a]">
                        {s.minFee > 0 ? `${formatMoney(s.minFee)}/yr` : 'On request'}
                      </p>
                    </div>


                    <div className="rounded-2xl border border-slate-200 bg-[#f5f8fc] px-4 py-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#6B7C93]">
                        <Globe2 className="h-3.5 w-3.5" />
                        <span>Language</span>
                      </div>
                      <p className="mt-1 text-sm font-extrabold text-[#14305a]">{s.language}</p>
                    </div>
                  </div>


                  {/* Action */}
                  <button
                    type="button"
                    disabled={!onOpenUniversity}
                    onClick={() => onOpenUniversity && onOpenUniversity({ id: uni.id, name: uni.name })}
                    className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f5b73b] py-3 text-sm font-extrabold text-[#14305a] shadow-md shadow-[#f5b73b]/20 transition hover:bg-[#fcc434] disabled:cursor-default disabled:opacity-60"
                  >
                    <span>View University</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}


      {/* View all */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={goToUniversities}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#14305a]/15 bg-white px-7 py-3.5 text-sm font-extrabold text-[#14305a] shadow-sm transition hover:-translate-y-0.5 hover:border-[#1F7AAE] hover:text-[#1F7AAE] hover:shadow-md"
        >
          View All Universities
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}