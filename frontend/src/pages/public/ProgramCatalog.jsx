import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
  GraduationCap,
  BookOpen,
  SlidersHorizontal,
  X,
  AlertCircle,
  Search,
  Sparkles
} from 'lucide-react';
import { normalizeDegree } from '../../utils/degreeNormalizer';
import ProgramCard from '../../components/catalog/ProgramCard';
import CatalogFilterBar from '../../components/catalog/CatalogFilterBar';

export { normalizeDegree };

export default function ProgramCatalog({
  filters = {},
  setFilters,
  onApply,
  wishlist = [],
  onToggleWishlist,
  isStaff = false,
}) {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [limitWarning, setLimitWarning] = useState(false);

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
              universityId: {
                name: 'Bahçeşehir University (BAU)',
                city: 'Istanbul',
              },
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
              universityId: {
                name: 'Istanbul Medipol University',
                city: 'Istanbul',
              },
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
              universityId: {
                name: 'Istanbul Bilgi University',
                city: 'Istanbul',
              },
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
              universityId: {
                name: 'Sabancı University',
                city: 'Istanbul',
              },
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
              universityId: {
                name: 'İstinye University',
                city: 'Istanbul',
              },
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
              universityId: {
                name: 'Altınbaş University',
                city: 'Istanbul',
              },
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

        if (searchFilter) {
          const progName = (prog.name || prog.title || '').toLowerCase();
          const uniName = (uni?.name || '').toLowerCase();
          const disc = (prog.discipline || '').toLowerCase();
          if (
            !progName.includes(searchFilter) &&
            !uniName.includes(searchFilter) &&
            !disc.includes(searchFilter)
          ) {
            return false;
          }
        }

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
          const fee = Number(prog.tuitionFee || prog.tuitionFeeUSD || 0);
          if (fee > 0 && fee > maxTuitionFilter) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const feeA = Number(a.tuitionFee || a.tuitionFeeUSD || 0);
        const feeB = Number(b.tuitionFee || b.tuitionFeeUSD || 0);
        const durA = Number(a.durationYears || 4);
        const durB = Number(b.durationYears || 4);

        if (sortBy === 'tuition-asc') return feeA - feeB;
        if (sortBy === 'tuition-desc') return feeB - feeA;
        if (sortBy === 'duration-asc') return durA - durB;
        return 0;
      });
  }, [safePrograms, searchFilter, degreeFilter, disciplineFilter, cityFilter, languageFilter, maxTuitionFilter, sortBy]);

  return (
    <section id="programs-catalog" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Shortlist Limit Toast */}
      {!isStaff && limitWarning && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F1E36] text-white p-4 rounded-2xl shadow-2xl border border-blue-400 flex items-center gap-3 animate-bounce">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
          <div className="text-xs">
            <span className="font-bold block">Shortlist Limit Reached (3/3)</span>
            <span>Remove one program to add another choice.</span>
          </div>
          <button
            onClick={() => setLimitWarning(false)}
            className="text-slate-300 hover:text-white p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#0066FF] text-xs font-bold mb-2.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Direct Admissions Catalog (2025 / 2026)</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#0F1E36] tracking-tight">
            Explore Universities & Degree Programs
          </h2>
          <p className="text-sm text-slate-500 mt-1.5 max-w-2xl font-normal">
            Compare 100% English-taught and bilingual accredited degree programs with direct scholarship placement in Turkey.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs font-bold text-slate-600 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200 shadow-2xs">
            Showing <span className="text-[#0066FF] font-black">{filteredPrograms.length}</span> programs
          </div>
          <button
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              showAdvancedFilters || activeFiltersCount > 0
                ? 'bg-[#0F1E36] text-white border-[#0F1E36]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{showAdvancedFilters ? 'Hide Filters' : 'More Filters'}</span>
            {activeFiltersCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#FF6600] text-white text-[10px] font-black flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filter Bar Component */}
      <CatalogFilterBar
        filters={filters}
        updateFilter={updateFilter}
        resetAllFilters={resetAllFilters}
        showAdvancedFilters={showAdvancedFilters}
        activeFiltersCount={activeFiltersCount}
      />

      {/* Results Grid */}
      {loading ? (
        <div className="py-24 text-center">
          <div className="w-10 h-10 border-4 border-[#0066FF] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm font-bold text-[#0F1E36]">Fetching accredited degree programs...</p>
        </div>
      ) : filteredPrograms.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#0066FF] flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-[#0F1E36]">No programs match your filters</h3>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
            We couldn't find programs matching your exact criteria. Try resetting filters or searching with broader keywords.
          </p>
          <button
            onClick={resetAllFilters}
            className="mt-5 px-5 py-2.5 bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-xs rounded-xl transition shadow-xs cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((prog) => {
            const isWishlisted = !isStaff && wishlist.some((item) => item._id === prog._id);

            return (
              <ProgramCard
                key={prog._id}
                program={prog}
                onApply={onApply}
                isWishlisted={isWishlisted}
                onToggleWishlist={handleWishlistClick}
                isStaff={isStaff}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}