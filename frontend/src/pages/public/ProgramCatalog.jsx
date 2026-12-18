// Exact file location: frontend/src/pages/public/ProgramCatalog.jsx

import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
  GraduationCap,
  BookOpen,
  SlidersHorizontal,
  X,
  AlertCircle,
} from 'lucide-react';
import { normalizeDegree, matchesDegreeAlias } from '../../utils/degreeNormalizer';
import { getProgramFeeUSD } from '../../utils/currency';
import ProgramCard from '../../components/catalog/ProgramCard';
import CatalogFilterBar from '../../components/catalog/CatalogFilterBar';

export { normalizeDegree };

/**
 * Keyword search. Each word must match the program name, university,
 * or discipline, OR be a degree abbreviation (BS, MS, PhD, MBA...).
 */
const matchesSearch = (prog, uni, query) => {
  const haystack = [prog.name, prog.title, uni?.name, prog.discipline]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const words = haystack.split(/[^a-z0-9]+/).filter(Boolean);
  const degreeValue = prog.degree || prog.degreeLevel;

  return query
    .split(/\s+/)
    .map((token) => ({ token, cleaned: token.replace(/[^a-z0-9]/g, '') }))
    .filter((t) => t.cleaned)
    .every(({ token, cleaned }) => {
      const textMatch = cleaned.length < 3 ? words.includes(cleaned) : haystack.includes(token);
      return textMatch || matchesDegreeAlias(degreeValue, token);
    });
};

export default function ProgramCatalog({
  filters = {},
  setFilters,
  onApply,
  wishlist = [],
  onToggleWishlist,
  onOpenUniversity,
  onOpenProgram,
  isStaff = false,
}) {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [limitWarning, setLimitWarning] = useState(false);
  const [currency, setCurrency] = useState('USD');

  useEffect(() => {
    let isMounted = true;

    const fetchPrograms = async () => {
      setLoading(true);
      try {
        const res = await axios.get('/api/v1/programs');
        let data = [];
        if (Array.isArray(res.data)) {
          data = res.data;
        } else if (Array.isArray(res.data?.programs)) {
          data = res.data.programs;
        } else if (Array.isArray(res.data?.data)) {
          data = res.data.data;
        }

        if (isMounted) {
          setPrograms(data);
        }
      } catch (err) {
        console.warn('Programs catalog fallback activated:', err.message);
        if (isMounted) {
          setPrograms([
            {
              _id: 'prog-1',
              name: 'Computer Engineering (B.S.)',
              degree: "Bachelor's",
              discipline: 'Engineering',
              tuitionFee: 4200,
              currency: 'USD',
              durationYears: 4,
              language: 'English',
              universityId: { name: 'Bahçeşehir University (BAU)', city: 'Istanbul' },
              intakes: [{ name: 'Fall 2025' }],
            },
            {
              _id: 'prog-2',
              name: 'General Medicine (M.D.)',
              degree: "Bachelor's",
              discipline: 'Medicine & Health',
              tuitionFee: 16500,
              currency: 'USD',
              durationYears: 6,
              language: 'English',
              universityId: { name: 'Istanbul Medipol University', city: 'Istanbul' },
              intakes: [{ name: 'Fall 2025' }],
            },
            {
              _id: 'prog-3',
              name: 'International Business Management (MBA)',
              degree: "Master's",
              discipline: 'Business & Management',
              tuitionFee: 6000,
              currency: 'USD',
              durationYears: 2,
              language: 'English',
              universityId: { name: 'Istanbul Bilgi University', city: 'Istanbul' },
              intakes: [{ name: 'Fall 2025' }],
            },
            {
              _id: 'prog-4',
              name: 'Data Science & Artificial Intelligence (M.S.)',
              degree: "Master's",
              discipline: 'Computer Science & IT',
              tuitionFee: 8500,
              currency: 'USD',
              durationYears: 2,
              language: 'English',
              universityId: { name: 'Sabancı University', city: 'Istanbul' },
              intakes: [{ name: 'Fall 2025' }],
            },
            {
              _id: 'prog-5',
              name: 'Software Engineering (B.Sc)',
              degree: "Bachelor's",
              discipline: 'Computer Science & IT',
              tuitionFee: 3800,
              currency: 'USD',
              durationYears: 4,
              language: 'English',
              universityId: { name: 'İstinye University', city: 'Istanbul' },
              intakes: [{ name: 'Fall 2025' }],
            },
            {
              _id: 'prog-6',
              name: 'Dentistry (D.D.S.)',
              degree: "Bachelor's",
              discipline: 'Medicine & Health',
              tuitionFee: 14000,
              currency: 'USD',
              durationYears: 5,
              language: 'English',
              universityId: { name: 'Altınbaş University', city: 'Istanbul' },
              intakes: [{ name: 'Fall 2025' }],
            },
          ]);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchPrograms();

    return () => {
      isMounted = false;
    };
  }, []);

  const updateFilter = (key, value) => {
    if (setFilters) {
      setFilters((prev) => ({ ...prev, [key]: value }));
    }
  };

  const resetAllFilters = () => {
    if (setFilters) {
      setFilters({
        search: '',
        degree: 'All',
        discipline: 'All',
        city: 'All',
        language: 'All',
        maxTuition: 0,
        sortBy: 'recommended',
      });
    }
  };

  const handleWishlistClick = (prog) => {
    const isAlreadyWishlisted = wishlist.some((item) => item._id === prog._id);
    if (!isAlreadyWishlisted && wishlist.length >= 3) {
      setLimitWarning(true);
      setTimeout(() => setLimitWarning(false), 4000);
      return;
    }
    if (onToggleWishlist) {
      onToggleWishlist(prog);
    }
  };

  const safePrograms = Array.isArray(programs) ? programs : [];
  const searchFilter = (filters.search || '').toLowerCase().trim();
  const degreeFilter = filters.degree || 'All';
  const disciplineFilter = filters.discipline || 'All';
  const cityFilter = filters.city || 'All';
  const languageFilter = filters.language || 'All';
  const maxTuitionFilter = Number(filters.maxTuition || 0);
  const sortBy = filters.sortBy || 'recommended';

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (searchFilter) count++;
    if (degreeFilter !== 'All') count++;
    if (disciplineFilter !== 'All') count++;
    if (cityFilter !== 'All') count++;
    if (languageFilter !== 'All') count++;
    if (maxTuitionFilter > 0) count++;
    return count;
  }, [searchFilter, degreeFilter, disciplineFilter, cityFilter, languageFilter, maxTuitionFilter]);

  const filteredPrograms = useMemo(() => {
    return safePrograms
      .filter((prog) => {
        if (!prog) return false;
        const uni = prog.universityId || prog.university;

        if (searchFilter && !matchesSearch(prog, uni, searchFilter)) return false;

        if (degreeFilter !== 'All') {
          const progNorm = normalizeDegree(prog.degree || prog.degreeLevel);
          const filterNorm = normalizeDegree(degreeFilter);
          if (progNorm !== filterNorm) return false;
        }

        if (disciplineFilter !== 'All') {
          const pDisc = (prog.discipline || '').toLowerCase();
          const fDisc = disciplineFilter.toLowerCase();
          if (!pDisc.includes(fDisc) && !fDisc.includes(pDisc)) return false;
        }

        if (cityFilter !== 'All') {
          const pCity = (uni?.city || '').toLowerCase();
          if (!pCity.includes(cityFilter.toLowerCase())) return false;
        }

        if (languageFilter !== 'All') {
          const pLang = (prog.language || 'English').toLowerCase();
          const fLang = languageFilter.toLowerCase();
          if (!pLang.includes(fLang) && !fLang.includes(pLang)) return false;
        }

        if (maxTuitionFilter > 0) {
          const feeUSD = getProgramFeeUSD(prog);
          if (feeUSD > 0 && feeUSD > maxTuitionFilter) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const feeA = getProgramFeeUSD(a);
        const feeB = getProgramFeeUSD(b);
        const durA = Number(a.durationYears || 4);
        const durB = Number(b.durationYears || 4);

        if (sortBy === 'tuition-asc') return feeA - feeB;
        if (sortBy === 'tuition-desc') return feeB - feeA;
        if (sortBy === 'duration-asc') return durA - durB;
        return 0;
      });
  }, [
    safePrograms,
    searchFilter,
    degreeFilter,
    disciplineFilter,
    cityFilter,
    languageFilter,
    maxTuitionFilter,
    sortBy,
  ]);

  return (
    <section id="programs-catalog" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Shortlist limit toast */}
      {!isStaff && limitWarning && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#fcc434]/40 bg-[#0b2a5c] p-4 text-white shadow-2xl animate-bounce">
          <AlertCircle className="h-5 w-5 shrink-0 text-[#fcc434]" />
          <div className="text-xs">
            <span className="block font-bold">Shortlist Limit Reached (3/3)</span>
            <span>Remove one program to add another choice.</span>
          </div>
          <button
            type="button"
            onClick={() => setLimitWarning(false)}
            className="cursor-pointer p-1 text-slate-300 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Section header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="mb-2.5 inline-block rounded-full border border-[#fcc434]/50 bg-[#fcc434]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#b8860b]">
            <span className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5" />
              Direct Admissions Catalog (2025 / 2026)
            </span>
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0b2a5c] sm:text-4xl">
            Explore Universities & Degree Programs
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm font-normal text-[#5b6b82]">
            Compare 100% English-taught and bilingual accredited degree programs with direct scholarship placement in Turkey.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-[#dde7f2] bg-white px-3.5 py-2.5 text-xs font-bold text-slate-600 shadow-sm">
            Showing <span className="font-black text-[#1170a8]">{filteredPrograms.length}</span> programs
          </div>
          <button
            type="button"
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className={`flex cursor-pointer items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
              showAdvancedFilters || activeFiltersCount > 0
                ? 'border-[#0b2a5c] bg-[#0b2a5c] text-white'
                : 'border-[#dde7f2] bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{showAdvancedFilters ? 'Hide Filters' : 'More Filters'}</span>
            {activeFiltersCount > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#fcc434] text-[10px] font-black text-[#0b1e34]">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <CatalogFilterBar
        filters={filters}
        updateFilter={updateFilter}
        resetAllFilters={resetAllFilters}
        showAdvancedFilters={showAdvancedFilters}
        activeFiltersCount={activeFiltersCount}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      {/* Results */}
      {loading ? (
        <div className="py-24 text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#1170a8] border-t-transparent" />
          <p className="text-sm font-bold text-[#0b2a5c]">Fetching accredited degree programs...</p>
        </div>
      ) : filteredPrograms.length === 0 ? (
        <div className="mx-auto max-w-xl rounded-3xl border border-[#dde7f2] bg-white p-12 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f1fa] text-[#0b2a5c]">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-[#0b2a5c]">No programs match your filters</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            Try resetting filters, or search with a broader keyword such as a discipline, a university, or BS, MS, PhD.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-5 cursor-pointer rounded-xl bg-[#fcc434] px-5 py-2.5 text-xs font-bold text-[#0b1e34] shadow-sm transition hover:bg-[#f5b400]"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((prog) => {
            const isWishlisted = !isStaff && wishlist.some((item) => item._id === prog._id);

            return (
              <ProgramCard
                key={prog._id}
                program={prog}
                onApply={onApply}
                isWishlisted={isWishlisted}
                onToggleWishlist={handleWishlistClick}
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
  );
}