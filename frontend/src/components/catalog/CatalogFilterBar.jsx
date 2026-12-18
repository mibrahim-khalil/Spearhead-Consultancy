import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  DollarSign,
  Globe,
  Sparkles,
  X,
  RotateCcw,
  ChevronDown,
} from 'lucide-react';
import { CURRENCY_OPTIONS, flagUrl, formatMoney } from '../../utils/currency';

const asOptions = (list) => list.map((v) => ({ value: v, label: v }));

const degreeOptions = asOptions(['All', "Bachelor's", "Master's", 'PhD', 'Associate Degree']);

const disciplineOptions = asOptions([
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
]);

const cityOptions = asOptions(['All', 'Istanbul', 'Ankara', 'Izmir', 'Antalya', 'Bursa', 'Sakarya', 'Trabzon']);

const languageOptions = asOptions(['All', 'English', 'Turkish', 'Bilingual (30% English)']);

const sortOptions = [
  { value: 'recommended', label: 'Recommended & Featured' },
  { value: 'tuition-asc', label: 'Tuition: Low to High' },
  { value: 'tuition-desc', label: 'Tuition: High to Low' },
  { value: 'duration-asc', label: 'Duration: Shortest First' },
];

const tuitionPresets = [
  { max: 0 },
  { max: 4000 },
  { max: 8000 },
  { max: 15000 },
  { max: 25000 },
];

/** Country flag image. Renders nothing when no country code is given. */
function Flag({ code, className = 'h-4 w-6' }) {
  if (!code) return null;
  return (
    <img
      src={flagUrl(code, 40)}
      srcSet={`${flagUrl(code, 80)} 2x`}
      alt=""
      loading="lazy"
      className={`${className} shrink-0 rounded-[3px] object-cover shadow-sm ring-1 ring-black/10`}
    />
  );
}

/** Custom dropdown in the same navy and gold style as the hero search bar */
function FilterSelect({ caption, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const selected = options.find((o) => o.value === value) || options[0];

  useEffect(() => {
    if (!open) return undefined;
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex h-14 w-full items-center justify-between gap-2 rounded-xl border bg-white px-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fcc434] ${
          open ? 'border-[#1170a8]' : 'border-[#dde7f2] hover:border-[#1170a8]/50'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Flag code={selected.flag} />
          <span className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {caption}
            </span>
            <span className="block truncate text-sm font-bold text-[#0b2a5c]">
              {selected.short || selected.label}
            </span>
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full z-40 mt-2 max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-white py-1.5 shadow-2xl"
        >
          {options.map((opt) => {
            const isActive = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                    isActive
                      ? 'bg-[#fcc434]/20 font-bold text-[#0b2a5c]'
                      : 'font-medium text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Flag code={opt.flag} />
                  <span>{opt.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function FilterChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#e8f1fa] px-2.5 py-1 text-xs font-bold text-[#0b2a5c]">
      <span>{label}</span>
      <button type="button" onClick={onRemove} aria-label="Remove filter">
        <X className="h-3 w-3 hover:text-red-500" />
      </button>
    </span>
  );
}

export default function CatalogFilterBar({
  filters = {},
  updateFilter,
  resetAllFilters,
  showAdvancedFilters,
  activeFiltersCount = 0,
  currency = 'USD',
  onCurrencyChange,
}) {
  const searchFilter = filters.search || '';
  const degreeFilter = filters.degree || 'All';
  const disciplineFilter = filters.discipline || 'All';
  const cityFilter = filters.city || 'All';
  const languageFilter = filters.language || 'All';
  const maxTuitionFilter = Number(filters.maxTuition || 0);
  const sortBy = filters.sortBy || 'recommended';

  const presetLabel = (preset) =>
    preset.max === 0 ? 'Any Budget' : `Under ${formatMoney(preset.max, currency)}`;

  return (
    <div className="mb-6 space-y-4 rounded-3xl border border-[#dde7f2] bg-white p-5 shadow-sm">
      {/* Row 1: search and main selects */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative sm:col-span-2 lg:col-span-2">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search program, university or BS, MS, PhD..."
            value={searchFilter}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="h-14 w-full rounded-xl border border-[#dde7f2] bg-slate-50/60 pl-11 pr-10 text-sm text-[#0b2a5c] placeholder-slate-400 outline-none transition focus:border-[#1170a8] focus:ring-2 focus:ring-[#fcc434]"
          />
          {searchFilter && (
            <button
              type="button"
              onClick={() => updateFilter('search', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <FilterSelect
          caption="Degree Level"
          value={degreeFilter}
          options={degreeOptions}
          onChange={(v) => updateFilter('degree', v)}
        />

        <FilterSelect
          caption="Discipline"
          value={disciplineFilter}
          options={disciplineOptions}
          onChange={(v) => updateFilter('discipline', v)}
        />

        <FilterSelect
          caption="Location"
          value={cityFilter}
          options={cityOptions}
          onChange={(v) => updateFilter('city', v)}
        />

        <FilterSelect
          caption="Currency"
          value={currency}
          options={CURRENCY_OPTIONS}
          onChange={(v) => onCurrencyChange && onCurrencyChange(v)}
        />
      </div>

      {/* Row 2: advanced filters */}
      {showAdvancedFilters && (
        <div className="grid grid-cols-1 gap-5 border-t border-slate-100 pt-4 md:grid-cols-3">
          {/* Budget */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <DollarSign className="h-3.5 w-3.5 text-[#1170a8]" />
                <span>Max Annual Tuition</span>
              </label>
              <span className="text-xs font-extrabold text-[#0b2a5c]">
                {maxTuitionFilter > 0
                  ? `${formatMoney(maxTuitionFilter, currency)}/yr`
                  : 'Any Budget'}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30000"
              step="500"
              value={maxTuitionFilter}
              onChange={(e) => updateFilter('maxTuition', Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#0b2a5c]"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tuitionPresets.map((preset) => {
                const active = maxTuitionFilter === preset.max;
                return (
                  <button
                    key={preset.max}
                    type="button"
                    onClick={() => updateFilter('maxTuition', preset.max)}
                    className={`rounded-md px-2 py-1 text-[10px] font-bold transition ${
                      active
                        ? 'bg-[#0b2a5c] text-[#fcc434]'
                        : 'bg-[#f0f5fb] text-slate-600 hover:bg-[#e1ebf5]'
                    }`}
                  >
                    {presetLabel(preset)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language */}
          <div>
            <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Globe className="h-3.5 w-3.5 text-[#1170a8]" />
              <span>Language of Instruction</span>
            </label>
            <FilterSelect
              caption="Language"
              value={languageFilter}
              options={languageOptions}
              onChange={(v) => updateFilter('language', v)}
            />
          </div>

          {/* Sort */}
          <div>
            <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Sparkles className="h-3.5 w-3.5 text-[#1170a8]" />
              <span>Sort Programs By</span>
            </label>
            <FilterSelect
              caption="Sort By"
              value={sortBy}
              options={sortOptions}
              onChange={(v) => updateFilter('sortBy', v)}
            />
          </div>
        </div>
      )}

      {/* Active filter chips */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Active Filters:
          </span>

          {searchFilter && (
            <FilterChip label={`Keyword: "${searchFilter}"`} onRemove={() => updateFilter('search', '')} />
          )}
          {degreeFilter !== 'All' && (
            <FilterChip label={`Degree: ${degreeFilter}`} onRemove={() => updateFilter('degree', 'All')} />
          )}
          {disciplineFilter !== 'All' && (
            <FilterChip label={`Discipline: ${disciplineFilter}`} onRemove={() => updateFilter('discipline', 'All')} />
          )}
          {cityFilter !== 'All' && (
            <FilterChip label={`Location: ${cityFilter}`} onRemove={() => updateFilter('city', 'All')} />
          )}
          {languageFilter !== 'All' && (
            <FilterChip label={`Language: ${languageFilter}`} onRemove={() => updateFilter('language', 'All')} />
          )}
          {maxTuitionFilter > 0 && (
            <FilterChip
              label={`Max Tuition: ${formatMoney(maxTuitionFilter, currency)}/yr`}
              onRemove={() => updateFilter('maxTuition', 0)}
            />
          )}

          <button
            type="button"
            onClick={resetAllFilters}
            className="ml-auto flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset All</span>
          </button>
        </div>
      )}
    </div>
  );
}