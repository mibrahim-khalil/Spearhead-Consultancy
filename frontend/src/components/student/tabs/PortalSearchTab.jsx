// Exact file location: frontend/src/components/student/tabs/PortalSearchTab.jsx

import React, { useState, useMemo } from 'react';
import {
  Search,
  Heart,
  Building2,
  MapPin,
  Languages,
  Clock,
  GraduationCap,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Info,
  X,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import usePartnerCatalog, { DEFAULT_PROGRAM_IMAGE } from '../../../hooks/usePartnerCatalog';
import PartnerUniversityCard from '../cards/PartnerUniversityCard';

/* ───────────── Shared style tokens ───────────── */
const INPUT_CLS =
  'w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition';
const LABEL_CLS = 'block text-[11px] font-semibold text-slate-500 mb-1.5';
const META_CHIP_CLS =
  'inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-[11px] font-bold';
const PRIMARY_BTN_CLS =
  'bg-[#0066FF] hover:bg-blue-600 text-white font-bold transition cursor-pointer shadow-md shadow-blue-500/20';

/* ───────────── Presentational helpers (defined outside the component) ───────────── */

function FilterSection({ title, children, first = false }) {
  return (
    <section className={`space-y-3 ${first ? '' : 'pt-5 mt-5 border-t border-slate-100'}`}>
      <p className="text-[11px] font-extrabold text-slate-800 uppercase tracking-wider">{title}</p>
      {children}
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className={LABEL_CLS}>{label}</label>
      {children}
    </div>
  );
}

function Segmented({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`flex-1 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
              active
                ? 'bg-[#0066FF] text-white border-[#0066FF] shadow-sm shadow-blue-500/20'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

/* ───────────── Main component ───────────── */

export default function PortalSearchTab({ onApplyProgram, onlyWishlistMode = false }) {
  const { programs, universities, loading, error } = usePartnerCatalog();

  const [viewMode, setViewMode] = useState('programs'); // 'programs' | 'universities'
  const isUniversityView = !onlyWishlistMode && viewMode === 'universities';

  const [selectedProgramForDetails, setSelectedProgramForDetails] = useState(null);
  const [toast, setToast] = useState({ type: '', text: '' });

  // Shortlist (max 3, stored in localStorage)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const stored = localStorage.getItem('spearhead_shortlist');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [city, setCity] = useState('All');
  const [uniType, setUniType] = useState('All');
  const [university, setUniversity] = useState('All');
  const [faculty, setFaculty] = useState('All');
  const [programNameFilter, setProgramNameFilter] = useState('');
  const [gradeType, setGradeType] = useState('All');
  const [studyType, setStudyType] = useState('All');
  const [language, setLanguage] = useState('All');
  const [campusType, setCampusType] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Sort & pagination
  const [sortBy, setSortBy] = useState('featured');
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Small helpers that also reset pagination
  const pick = (setter) => (e) => {
    setter(e.target.value);
    setCurrentPage(1);
  };
  const choose = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast({ type: '', text: '' }), 4000);
  };

  // Shortlist toggle with strict 3-choice limit
  const handleToggleWishlist = (programId, e) => {
    e.stopPropagation();
    if (wishlist.includes(programId)) {
      const updated = wishlist.filter((id) => id !== programId);
      setWishlist(updated);
      localStorage.setItem('spearhead_shortlist', JSON.stringify(updated));
      showToast('success', 'Removed program from your target shortlist.');
    } else {
      if (wishlist.length >= 3) {
        showToast(
          'error',
          'Shortlist limit reached! You can shortlist a maximum of 3 target choices for focused admissions.'
        );
        return;
      }
      const updated = [...wishlist, programId];
      setWishlist(updated);
      localStorage.setItem('spearhead_shortlist', JSON.stringify(updated));
      showToast('success', `Added to shortlist (${updated.length}/3 choices selected).`);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCity('All');
    setUniType('All');
    setUniversity('All');
    setFaculty('All');
    setProgramNameFilter('');
    setGradeType('All');
    setStudyType('All');
    setLanguage('All');
    setCampusType('All');
    setMinPrice('');
    setMaxPrice('');
    setCurrentPage(1);
  };

  // Filter options come from live data, so new universities appear automatically
  const cities = useMemo(
    () => Array.from(new Set(universities.map((u) => u.city).filter(Boolean))).sort(),
    [universities]
  );

  const universityNames = useMemo(() => universities.map((u) => u.name), [universities]);

  const facultiesList = useMemo(
    () => Array.from(new Set(programs.map((p) => p.faculty).filter(Boolean))).sort(),
    [programs]
  );

  // Program filter & sort pipeline
  const filteredPrograms = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const nameQ = programNameFilter.toLowerCase().trim();
    const min = minPrice === '' ? null : Number(minPrice);
    const max = maxPrice === '' ? null : Number(maxPrice);

    return programs
      .filter((p) => {
        if (onlyWishlistMode && !wishlist.includes(p._id)) return false;

        if (q) {
          const haystack = [p.name, p.universityName, p.faculty].map((v) => (v || '').toLowerCase());
          if (!haystack.some((v) => v.includes(q))) return false;
        }
        if (nameQ && !p.name.toLowerCase().includes(nameQ)) return false;
        if (city !== 'All' && p.universityCity !== city) return false;
        if (uniType !== 'All' && p.universityType !== uniType) return false;
        if (university !== 'All' && p.universityName !== university) return false;
        if (faculty !== 'All' && p.faculty !== faculty) return false;
        if (gradeType !== 'All' && !p.degree.toLowerCase().includes(gradeType.toLowerCase())) return false;
        if (studyType !== 'All' && !p.studyType.toLowerCase().includes(studyType.toLowerCase())) return false;
        if (language !== 'All' && !p.language.toLowerCase().includes(language.toLowerCase())) return false;
        if (campusType !== 'All' && !p.campusType.toLowerCase().includes(campusType.toLowerCase())) return false;
        if (min !== null && p.tuitionFee < min) return false;
        if (max !== null && p.tuitionFee > max) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.tuitionFee - b.tuitionFee;
        if (sortBy === 'price_desc') return b.tuitionFee - a.tuitionFee;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [
    programs,
    onlyWishlistMode,
    wishlist,
    searchQuery,
    programNameFilter,
    city,
    uniType,
    university,
    faculty,
    gradeType,
    studyType,
    language,
    campusType,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  // University filter (uses the same location/type/search filters)
  const filteredUniversities = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return universities.filter((u) => {
      if (q && !u.name.toLowerCase().includes(q) && !u.city.toLowerCase().includes(q)) return false;
      if (city !== 'All' && u.city !== city) return false;
      if (uniType !== 'All' && u.type !== uniType) return false;
      if (university !== 'All' && u.name !== university) return false;
      return true;
    });
  }, [universities, searchQuery, city, uniType, university]);

  // Pagination (programs only)
  const totalPages = Math.ceil(filteredPrograms.length / perPage) || 1;
  const paginatedPrograms = filteredPrograms.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  /* ───────────── Blocks ───────────── */

  const viewToggle = (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-1.5 shadow-xs inline-flex w-full sm:w-auto gap-1">
      {[
        { id: 'programs', label: 'Programs', count: programs.length, icon: GraduationCap },
        { id: 'universities', label: 'Partner Universities', count: universities.length, icon: Building2 },
      ].map((tab) => {
        const Icon = tab.icon;
        const active = viewMode === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setViewMode(tab.id);
              setCurrentPage(1);
            }}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              active ? 'bg-[#0B1E34] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {tab.label}
            <span
              className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                active ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );

  const universitiesBlock = (
    <>
      <p className="text-xs font-semibold text-slate-600 px-1">
        Showing <span className="text-[#0066FF] font-extrabold">{filteredUniversities.length}</span>{' '}
        partner {filteredUniversities.length === 1 ? 'university' : 'universities'}
      </p>

      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80">
          <div className="w-8 h-8 border-2 border-[#0066FF] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-bold text-slate-500">Loading partner universities...</p>
        </div>
      ) : filteredUniversities.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80 space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center">
            <Building2 className="w-6 h-6 text-slate-400" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">No matching universities</h3>
          <p className="text-xs text-slate-500">Try a different city or university type.</p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="px-4 py-2 bg-blue-50 text-[#0066FF] rounded-xl text-xs font-bold hover:bg-blue-100 transition cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredUniversities.map((uni) => (
            <PartnerUniversityCard
              key={uni.id}
              university={uni}
              isSelected={university === uni.name}
              onViewPrograms={() => {
                setUniversity(uni.name);
                setViewMode('programs');
                setCurrentPage(1);
              }}
            />
          ))}
        </div>
      )}
    </>
  );

  const programsBlock = (
    <>
      {/* Results meta bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <p className="text-xs font-semibold text-slate-600">
          We found <span className="text-[#0066FF] font-extrabold">{filteredPrograms.length}</span>{' '}
          programs for you
        </p>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl text-xs shadow-2xs">
            <span className="text-slate-400 text-[11px] font-semibold">Show:</span>
            <select
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="font-bold text-slate-700 bg-transparent focus:outline-none cursor-pointer text-xs"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl text-xs shadow-2xs">
            <span className="text-slate-400 text-[11px] font-semibold">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="font-bold text-slate-700 bg-transparent focus:outline-none cursor-pointer text-xs"
            >
              <option value="featured">Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results feed */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80">
          <div className="w-8 h-8 border-2 border-[#0066FF] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-bold text-slate-500">Loading Turkish university degree catalog...</p>
        </div>
      ) : paginatedPrograms.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80 space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center">
            <Building2 className="w-6 h-6 text-slate-400" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">No matching programs found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try clearing some filters or searching for broader terms like "Engineering" or "Medicine".
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="px-4 py-2 bg-blue-50 text-[#0066FF] rounded-xl text-xs font-bold hover:bg-blue-100 transition cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {paginatedPrograms.map((prog) => {
            const isShortlisted = wishlist.includes(prog._id);

            return (
              <div
                key={prog._id}
                className="group bg-white rounded-2xl border border-slate-200/80 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 p-4 sm:p-5 flex flex-col md:flex-row gap-5"
              >
                {/* Thumbnail */}
                <div className="relative w-full md:w-52 h-40 md:h-auto md:min-h-[9rem] rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={prog.image}
                    alt={prog.universityName}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_PROGRAM_IMAGE;
                    }}
                  />
                  <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-slate-900/70 backdrop-blur-sm text-white text-[10px] font-extrabold rounded-md uppercase tracking-wide">
                    {prog.universityType}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => handleToggleWishlist(prog._id, e)}
                    title={isShortlisted ? 'Remove from Shortlist' : 'Add to Shortlist (Max 3)'}
                    className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-md transition cursor-pointer ${
                      isShortlisted
                        ? 'bg-rose-500 text-white'
                        : 'bg-white/95 text-slate-700 hover:bg-white hover:text-rose-500'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isShortlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#0066FF]" />
                        {prog.universityName}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {prog.universityCity}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#0066FF] transition leading-snug">
                        {prog.name}
                      </h3>
                      {prog.faculty && <p className="text-xs text-slate-500 mt-0.5">{prog.faculty}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={META_CHIP_CLS}>
                        <Languages className="w-3 h-3 text-slate-500" />
                        {prog.language}
                      </span>
                      <span className={META_CHIP_CLS}>
                        <Clock className="w-3 h-3 text-slate-500" />
                        {prog.duration}
                      </span>
                      <span className={META_CHIP_CLS}>
                        <Calendar className="w-3 h-3 text-slate-500" />
                        {prog.studyType}
                      </span>
                      <span className={META_CHIP_CLS}>
                        <GraduationCap className="w-3 h-3 text-slate-500" />
                        {prog.degree}
                      </span>
                      <span className={META_CHIP_CLS}>{prog.campusType}</span>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProgramForDetails(prog)}
                      className="text-[11px] font-extrabold text-[#0066FF] hover:text-blue-800 transition uppercase tracking-wider cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </div>

                {/* Price & Apply */}
                <div className="w-full md:w-52 flex md:flex-col items-center md:items-end justify-between md:justify-center gap-3 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 shrink-0">
                  <div className="text-left md:text-right">
                    {prog.discountPercent > 0 && (
                      <div className="flex items-center md:justify-end gap-1.5">
                        <span className="text-[10px] text-slate-400 line-through">
                          ${prog.originalPrice.toLocaleString()}
                        </span>
                        <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-black rounded">
                          -{prog.discountPercent}%
                        </span>
                      </div>
                    )}
                    <p className="text-xl font-black text-[#0066FF] leading-tight">
                      ${prog.tuitionFee.toLocaleString()}
                      <span className="text-xs font-medium text-slate-500 ml-1">/ Full Tuition</span>
                    </p>
                    <p className="text-[10px] font-semibold text-slate-400 mt-1">
                      2025/2026 Fall Intake • Deadline: Aug 30
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (onApplyProgram) {
                        onApplyProgram(prog);
                      } else {
                        showToast(
                          'success',
                          `Initiating direct 48-hour conditional offer application for ${prog.name}...`
                        );
                      }
                    }}
                    className={`w-auto md:w-full px-5 py-2.5 text-xs font-extrabold rounded-xl text-center ${PRIMARY_BTN_CLS}`}
                  >
                    APPLY
                  </button>
                </div>
              </div>
            );
          })}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="px-3.5 py-2 bg-white border border-slate-200 text-xs font-bold text-slate-700 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              >
                Previous
              </button>
              <span className="text-xs font-bold text-slate-600 px-3">
                Page {currentPage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                className="px-3.5 py-2 bg-white border border-slate-200 text-xs font-bold text-slate-700 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );

  return (
    <div className="space-y-5">
      {/* Toast */}
      {toast.text && (
        <div
          className={`p-4 rounded-2xl border text-xs font-semibold flex items-center justify-between shadow-sm animate-fadeIn ${
            toast.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
          <button
            onClick={() => setToast({ type: '', text: '' })}
            className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Catalog status notice */}
      {error && (
        <div className="p-3.5 rounded-2xl border border-amber-200 bg-amber-50 text-amber-800 text-xs font-semibold flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* ────────────── LEFT: FILTER SIDEBAR ────────────── */}
        <aside className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0066FF]" />
              </div>
              <h2 className="text-sm font-extrabold text-slate-900">Filters</h2>
            </div>
            {wishlist.length > 0 && (
              <span className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-full">
                {wishlist.length}/3 Shortlisted
              </span>
            )}
          </div>

          <FilterSection first title="Location">
            <Field label="Country">
              <select className={INPUT_CLS} disabled defaultValue="All">
                <option value="All">Turkey (All)</option>
              </select>
            </Field>
            <Field label="City">
              <select value={city} onChange={pick(setCity)} className={INPUT_CLS}>
                <option value="All">All Cities</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
          </FilterSection>

          <FilterSection title="University">
            <Field label="University Type">
              <Segmented options={['All', 'State', 'Private']} value={uniType} onChange={choose(setUniType)} />
            </Field>
            <Field label="Select University">
              <select value={university} onChange={pick(setUniversity)} className={INPUT_CLS}>
                <option value="All">All Universities</option>
                {universityNames.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </Field>
          </FilterSection>

          {!isUniversityView && (
            <>
              <FilterSection title="Program">
                <Field label="Faculty">
                  <select value={faculty} onChange={pick(setFaculty)} className={INPUT_CLS}>
                    <option value="All">All Faculties</option>
                    {facultiesList.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Program Name">
                  <input
                    type="text"
                    placeholder="Search by degree name..."
                    value={programNameFilter}
                    onChange={pick(setProgramNameFilter)}
                    className={INPUT_CLS}
                  />
                </Field>
                <Field label="Grade / Degree Type">
                  <select value={gradeType} onChange={pick(setGradeType)} className={INPUT_CLS}>
                    <option value="All">All Degrees</option>
                    <option value="Bachelor">Bachelor Degree (4 Years)</option>
                    <option value="Master">Master's Degree (With/Without Thesis)</option>
                    <option value="PhD">PhD / Doctorate (4 Years)</option>
                    <option value="Associate">Associate Degree (2 Years)</option>
                  </select>
                </Field>
              </FilterSection>

              <FilterSection title="Study Format">
                <Field label="Education Type">
                  <Segmented
                    options={['All', 'Full time', 'Evening Period', 'Online']}
                    value={studyType}
                    onChange={choose(setStudyType)}
                  />
                </Field>
                <Field label="Education Language">
                  <select value={language} onChange={pick(setLanguage)} className={INPUT_CLS}>
                    <option value="All">All Languages</option>
                    <option value="English">English 100%</option>
                    <option value="Turkish">Turkish 100%</option>
                    <option value="Both">30% English / 70% Turkish</option>
                  </select>
                </Field>
                <Field label="Campus Type">
                  <Segmented
                    options={['All', 'On Campus', 'Off Campus']}
                    value={campusType}
                    onChange={choose(setCampusType)}
                  />
                </Field>
              </FilterSection>

              <FilterSection title="Price & Availability">
                <div className="grid grid-cols-2 gap-2.5">
                  <Field label="Min ($)">
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={pick(setMinPrice)}
                      className={INPUT_CLS}
                    />
                  </Field>
                  <Field label="Max ($)">
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={pick(setMaxPrice)}
                      className={INPUT_CLS}
                    />
                  </Field>
                </div>
              </FilterSection>
            </>
          )}

          <div className="pt-5 mt-5 border-t border-slate-100">
            <button
              type="button"
              onClick={handleClearFilters}
              className="w-full py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear Filters
            </button>
          </div>
        </aside>

        {/* ────────────── RIGHT: RESULTS ────────────── */}
        <div className="lg:col-span-3 min-w-0 space-y-4">
          {!onlyWishlistMode && viewToggle}

          {/* Search bar */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-2 shadow-xs flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={
                  isUniversityView
                    ? 'Search universities by name or city...'
                    : 'Search programs, e.g. Computer Engineering, Medicine, Architecture...'
                }
                value={searchQuery}
                onChange={pick(setSearchQuery)}
                className="w-full pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setCurrentPage(1)}
              className={`px-6 py-2.5 text-xs rounded-xl ${PRIMARY_BTN_CLS}`}
            >
              SEARCH
            </button>
          </div>

          {isUniversityView ? universitiesBlock : programsBlock}
        </div>
      </div>

      {/* ────────────── PROGRAM DETAILS MODAL ────────────── */}
      {selectedProgramForDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl relative">
            <button
              onClick={() => setSelectedProgramForDetails(null)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 pr-8">
              <span className="inline-block text-[11px] font-bold text-[#0066FF] bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wide">
                {selectedProgramForDetails.degree}
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 pt-1">{selectedProgramForDetails.name}</h2>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
                <Building2 className="w-3.5 h-3.5 text-[#0066FF]" />
                {selectedProgramForDetails.universityName}
                <span className="text-slate-300">•</span>
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {selectedProgramForDetails.universityCity}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Language</p>
                <p className="text-xs font-bold text-slate-800 mt-1">{selectedProgramForDetails.language}</p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Duration</p>
                <p className="text-xs font-bold text-slate-800 mt-1">{selectedProgramForDetails.duration}</p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Annual Tuition</p>
                <p className="text-xs font-bold text-[#0066FF] mt-1">
                  ${selectedProgramForDetails.tuitionFee.toLocaleString()}
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Pre-Evaluation</p>
                <p className="text-xs font-bold text-emerald-600 mt-1">48 Hours Fast-Track</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-[11px] font-extrabold text-slate-900 uppercase tracking-wide">
                Description & Curriculum
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {selectedProgramForDetails.description ||
                  'This degree is accredited by YÖK and recognized across the European Higher Education Area (EHEA) with full ECTS credit transfer. Students receive direct internship placement in Istanbul tech parks.'}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-[11px] font-extrabold text-slate-900 uppercase tracking-wide">
                Admission Requirements
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside marker:text-slate-400">
                <li>High School Diploma or HSSC / A-Level equivalent</li>
                <li>Valid International Passport (min 6 months validity)</li>
                <li>Official Academic Transcripts with English translation</li>
                <li>No SAT or IELTS mandatory for conditional pre-evaluation</li>
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProgramForDetails(null)}
                className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const p = selectedProgramForDetails;
                  setSelectedProgramForDetails(null);
                  if (onApplyProgram) {
                    onApplyProgram(p);
                  } else {
                    showToast('success', `Application started for ${p.name}!`);
                  }
                }}
                className={`px-6 py-2.5 text-xs rounded-xl ${PRIMARY_BTN_CLS}`}
              >
                Apply for this Program
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}