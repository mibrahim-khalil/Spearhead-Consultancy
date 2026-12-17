import React, { useState, useEffect } from 'react';
import { Search, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSearch({
  filters,
  setFilters,
  setCurrentView,
  onOpenConsultation,
}) {
  // Local state initialized with current active filters
  const [searchTerm, setSearchTerm] = useState(filters?.search || '');
  const [selectedDegree, setSelectedDegree] = useState(filters?.degree || 'All');

  // Keep local inputs synced if filters are reset elsewhere
  useEffect(() => {
    if (filters) {
      setSearchTerm(filters.search || '');
      setSelectedDegree(filters.degree || 'All');
    }
  }, [filters?.search, filters?.degree]);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();

    const cleanSearch = searchTerm.trim();
    const cleanDegree = selectedDegree;

    // 1. Update master filter state in App.jsx
    if (setFilters) {
      setFilters((prev) => ({
        ...prev,
        search: cleanSearch,
        degree: cleanDegree,
      }));
    }

    // 2. Smoothly scroll down to the Program Catalog section
    setTimeout(() => {
      const catalogEl = document.getElementById('programs-catalog');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearchSubmit(e);
    }
  };

  const handleCounselorClick = () => {
    if (setCurrentView) {
      setCurrentView('apply-now');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (onOpenConsultation) {
      onOpenConsultation();
    }
  };

  return (
    <section className="relative bg-gradient-to-r from-[#0c1f3d] via-[#14305a] to-[#1170a8] text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Subtle Dot Grid */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Decorative Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Placement Tag Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#f5b73b] text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#f5b73b]" />
          <span>Official Turkish Universities Placement Hub</span>
        </div>

        {/* Headline */}
        <h1 className="font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] mb-4">
          Find Your Dream Program in{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-white to-blue-200">
            Seconds
          </span>
        </h1>

        {/* Subhead */}
        <p className="text-sm sm:text-base lg:text-lg text-[#c4d3e6] max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
          Discover hundreds of leading programs at top Turkish universities with our free & direct online application.
        </p>

        {/* ────────────────── SEARCH INPUT CARD ────────────────── */}
        <div className="bg-white/15 backdrop-blur-lg p-2.5 sm:p-3.5 rounded-3xl border border-white/20 shadow-2xl max-w-3xl mx-auto">
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col sm:flex-row gap-2.5 items-center"
          >
            {/* Degree Select */}
            <div className="w-full sm:w-1/3">
              <select
                value={selectedDegree}
                onChange={(e) => setSelectedDegree(e.target.value)}
                className="w-full px-4 py-3.5 rounded-2xl bg-white text-[#14305a] text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#f5b73b] transition cursor-pointer shadow-xs"
              >
                <option value="All">All Degrees</option>
                <option value="Bachelor's">Bachelor's Degree</option>
                <option value="Master's">Master's Degree</option>
                <option value="PhD">PhD / Doctorate</option>
                <option value="Associate">Associate Degree</option>
              </select>
            </div>

            {/* Keyword Input */}
            <div className="relative w-full sm:flex-1">
              <input
                type="text"
                placeholder="What do you want to study? (e.g. Computer Engineering, Medicine...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full px-4 py-3.5 rounded-2xl bg-white text-[#14305a] placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#f5b73b] transition shadow-xs"
              />
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-bold text-sm bg-[#f5b73b] hover:bg-[#e4a428] text-[#14305a] shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer active:scale-95"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
              <span>Search</span>
            </button>
          </form>
        </div>

        {/* Guidance Counselor Link */}
        <div className="mt-5 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#c4d3e6]">
          <HelpCircle className="w-4 h-4 text-[#f5b73b] shrink-0" />
          <span>Need guidance?</span>
          <button
            type="button"
            onClick={handleCounselorClick}
            className="text-white font-bold hover:underline hover:text-[#f5b73b] transition flex items-center gap-1 cursor-pointer"
          >
            <span>Talk to an authorized counselor</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}