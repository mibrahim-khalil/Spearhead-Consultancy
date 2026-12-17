import React from 'react';
import {
  Search,
  DollarSign,
  Globe,
  Sparkles,
  X,
  RotateCcw,
} from 'lucide-react';

const degreeOptions = ['All', "Bachelor's", "Master's", 'PhD', 'Associate Degree'];

const disciplineOptions = [
  'All',
  'Medicine & Health',
  'Computer Science & IT',
  'Engineering',
  'Business & Management',
  'Law',
  'Social Sciences',
  'Natural Sciences',
  'Architecture & Design',
  'Dentistry & Pharmacy',
];

const cityOptions = ['All', 'Istanbul', 'Ankara', 'Izmir', 'Antalya', 'Bursa', 'Sakarya', 'Trabzon'];

const languageOptions = ['All', 'English', 'Turkish', 'Bilingual (30% English)'];

const tuitionPresets = [
  { label: 'Any Budget', max: 0 },
  { label: 'Under $4,000/yr', max: 4000 },
  { label: 'Under $8,000/yr', max: 8000 },
  { label: 'Under $15,000/yr', max: 15000 },
  { label: 'Under $25,000/yr', max: 25000 },
];

export default function CatalogFilterBar({
  filters = {},
  updateFilter,
  resetAllFilters,
  showAdvancedFilters,
  activeFiltersCount = 0,
}) {
  const searchFilter = filters.search || '';
  const degreeFilter = filters.degree || 'All';
  const disciplineFilter = filters.discipline || 'All';
  const cityFilter = filters.city || 'All';
  const languageFilter = filters.language || 'All';
  const maxTuitionFilter = Number(filters.maxTuition || 0);
  const sortBy = filters.sortBy || 'recommended';

  return (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-sm mb-6 space-y-4">
      {/* Row 1: Search & Primary Selects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Keyword Search */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search program, degree or university..."
            value={searchFilter}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50"
          />
          {searchFilter && (
            <button
              onClick={() => updateFilter('search', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Degree Filter */}
        <div>
          <select
            value={degreeFilter}
            onChange={(e) => updateFilter('degree', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50 cursor-pointer"
          >
            {degreeOptions.map((deg) => (
              <option key={deg} value={deg}>
                Degree Level: {deg}
              </option>
            ))}
          </select>
        </div>

        {/* Discipline Filter */}
        <div>
          <select
            value={disciplineFilter}
            onChange={(e) => updateFilter('discipline', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50 cursor-pointer"
          >
            {disciplineOptions.map((disc) => (
              <option key={disc} value={disc}>
                Discipline: {disc}
              </option>
            ))}
          </select>
        </div>

        {/* City Filter */}
        <div>
          <select
            value={cityFilter}
            onChange={(e) => updateFilter('city', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50 cursor-pointer"
          >
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                Location: {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 2: Advanced Expandable Filters */}
      {showAdvancedFilters && (
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-5 animate-fadeIn">
          {/* Max Tuition Budget */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-[#1170a8]" />
                <span>Max Annual Tuition</span>
              </label>
              <span className="text-xs font-extrabold text-[#1170a8]">
                {maxTuitionFilter > 0 ? `$${maxTuitionFilter.toLocaleString()}/yr` : 'Any Budget'}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30000"
              step="500"
              value={maxTuitionFilter}
              onChange={(e) => updateFilter('maxTuition', Number(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1170a8]"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {tuitionPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => updateFilter('maxTuition', preset.max)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
                    maxTuitionFilter === preset.max
                      ? 'bg-[#1170a8] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Language of Instruction */}
          <div>
            <label className="text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#1170a8]" />
              <span>Language of Instruction</span>
            </label>
            <select
              value={languageFilter}
              onChange={(e) => updateFilter('language', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50 cursor-pointer"
            >
              {languageOptions.map((lang) => (
                <option key={lang} value={lang}>
                  Language: {lang}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Order */}
          <div>
            <label className="text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#1170a8]" />
              <span>Sort Programs By</span>
            </label>
            <select
              value={sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50 cursor-pointer"
            >
              <option value="recommended">Recommended & Featured</option>
              <option value="tuition-asc">Tuition: Low to High</option>
              <option value="tuition-desc">Tuition: High to Low</option>
              <option value="duration-asc">Duration: Shortest First</option>
            </select>
          </div>
        </div>
      )}

      {/* Active Filter Chips Bar */}
      {activeFiltersCount > 0 && (
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Active Filters:
          </span>

          {searchFilter && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 text-[#1170a8] text-xs font-bold">
              <span>Keyword: "{searchFilter}"</span>
              <button onClick={() => updateFilter('search', '')}>
                <X className="w-3 h-3 hover:text-red-500" />
              </button>
            </span>
          )}

          {degreeFilter !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 text-[#1170a8] text-xs font-bold">
              <span>Degree: {degreeFilter}</span>
              <button onClick={() => updateFilter('degree', 'All')}>
                <X className="w-3 h-3 hover:text-red-500" />
              </button>
            </span>
          )}

          {disciplineFilter !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 text-[#1170a8] text-xs font-bold">
              <span>Discipline: {disciplineFilter}</span>
              <button onClick={() => updateFilter('discipline', 'All')}>
                <X className="w-3 h-3 hover:text-red-500" />
              </button>
            </span>
          )}

          {cityFilter !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 text-[#1170a8] text-xs font-bold">
              <span>City: {cityFilter}</span>
              <button onClick={() => updateFilter('city', 'All')}>
                <X className="w-3 h-3 hover:text-red-500" />
              </button>
            </span>
          )}

          {languageFilter !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 text-[#1170a8] text-xs font-bold">
              <span>Language: {languageFilter}</span>
              <button onClick={() => updateFilter('language', 'All')}>
                <X className="w-3 h-3 hover:text-red-500" />
              </button>
            </span>
          )}

          {maxTuitionFilter > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 text-[#1170a8] text-xs font-bold">
              <span>Max Tuition: ${maxTuitionFilter.toLocaleString()}</span>
              <button onClick={() => updateFilter('maxTuition', 0)}>
                <X className="w-3 h-3 hover:text-red-500" />
              </button>
            </span>
          )}

          <button
            onClick={resetAllFilters}
            className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 ml-auto"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        </div>
      )}
    </div>
  );
}