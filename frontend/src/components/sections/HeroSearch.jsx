// Exact file location: frontend/src/components/sections/HeroSearch.jsx

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Search } from 'lucide-react';

const HERO_IMAGE = '/images/turkey-hero.jpg';

// Photo layer fades out at the bottom so the page backdrop shows through
const FADE_MASK =
  'linear-gradient(to bottom, #000 0%, #000 60%, rgba(0,0,0,0.6) 82%, transparent 100%)';

const DEGREE_OPTIONS = [
  { label: 'All Degrees', value: '' },
  { label: "Bachelor's Degree", value: "Bachelor's" },
  { label: "Master's Degree", value: "Master's" },
  { label: 'PhD / Doctorate', value: 'PhD' },
];

function DegreeDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const selected = DEGREE_OPTIONS.find((opt) => opt.value === value) || DEGREE_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`relative w-full sm:w-52 sm:shrink-0 sm:border-r sm:border-slate-200 ${open ? 'z-30' : 'z-10'}`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-12 w-full items-center justify-between gap-2 rounded-lg px-4 text-left text-sm font-semibold text-[#0b1e34] outline-none transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#fcc434]"
      >
        <span className="truncate">{selected.label}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute bottom-full left-0 right-0 z-30 mb-2 overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-2xl"
        >
          {DEGREE_OPTIONS.map((opt) => {
            const isActive = opt.value === value;
            return (
              <li key={opt.label} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`block w-full px-4 py-2.5 text-left text-sm transition-colors ${
                    isActive
                      ? 'bg-[#fcc434]/20 font-bold text-[#0b1e34]'
                      : 'font-medium text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function HeroSearch({ filters = {}, setFilters }) {
  const [query, setQuery] = useState(filters.search || '');
  const [degree, setDegree] = useState(filters.degree || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFilters?.((prev) => ({
      ...prev,
      search: query.trim(),
      degree,
    }));
    document
      .getElementById('programs-catalog')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative flex min-h-[85vh] flex-col sm:min-h-[88vh] lg:min-h-[90vh]">
      {/* Background layer: photo and shade, masked to fade into the page backdrop */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />

        {/* Blue shade over the photo, strongest on the left behind the text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a2456]/85 via-[#0f3272]/55 to-[#0f3272]/25" />
        <div className="absolute inset-0 bg-[#0b2a5c]/25" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col px-6 pb-12 pt-28 sm:px-10 sm:pb-16 sm:pt-32 lg:px-[5%] lg:pt-36">
        {/* Text block, centered */}
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0b1e34]/55 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#fcc434] shadow-lg backdrop-blur-sm sm:text-sm lg:text-base">
            <Globe size={18} className="text-[#fcc434]" />
            Official Turkish Universities Placement Hub
          </span>

          <h1 className="mt-7 text-5xl font-extrabold leading-[1.08] text-white drop-shadow-lg sm:text-6xl lg:text-8xl">
            Find Your Dream Program
            <span className="block text-[#fcc434]">in Seconds</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow sm:text-lg lg:text-xl">
            Discover hundreds of leading programs at top Turkish universities with
            our free &amp; direct online application.
          </p>
        </div>

        {/* Search bar, inset from both sides, at the bottom */}
        <div className="mt-auto pt-12 sm:mx-6 lg:mx-[6%]">
          <div className="rounded-2xl bg-white/20 p-1.5 shadow-2xl backdrop-blur-md">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2 rounded-xl bg-white p-2 shadow-lg sm:flex-row sm:items-center sm:gap-0 sm:p-1.5"
            >
              <DegreeDropdown value={degree} onChange={setDegree} />

              <div className="relative flex-1">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What do you want to study? (e.g. Computer Science)"
                  className="h-12 w-full bg-transparent pl-12 pr-4 text-base text-[#0b1e34] placeholder:text-slate-400 outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#fcc434] px-8 text-base font-bold text-[#0b1e34] shadow-md transition-colors hover:bg-[#f5b400]"
              >
                <Search size={18} />
                Search
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}