// Exact file location: frontend/src/components/sections/VideoShowcase.jsx

import React from 'react';
import { Play } from 'lucide-react';

export default function VideoShowcase({ openConsultationModal }) {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Eyebrow */}
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#946500]">
          Student Life & Experience
        </p>

        {/* Heading */}
        <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#14305a]">
          Turkey Awaits You
        </h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#f5b73b]" />

        {/* Subheading */}
        <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#6B7C93]">
          Affordable European-standard education, vibrant student culture, and rich historical heritage right at the crossroads of East and West.
        </p>

        {/* Video frame */}
        <div className="group relative mx-auto mt-10 max-w-3xl overflow-hidden rounded-[24px] border border-slate-200 bg-[#14305A] shadow-2xl shadow-[#14305a]/20">
          <img
            src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&auto=format&fit=crop&q=80"
            alt="Study in Turkey"
            className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96"
          />

          {/* Navy fade at the bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A5C]/80 via-[#0B2A5C]/15 to-transparent" />

          {/* Play button */}
          <button
            type="button"
            onClick={openConsultationModal}
            aria-label="Watch the Study in Turkey video"
            className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f5b73b] text-[#14305a] shadow-xl shadow-[#f5b73b]/30 ring-8 ring-white/30 transition-transform duration-300 hover:scale-110 hover:bg-[#fcc434] cursor-pointer"
          >
            <Play className="ml-1 h-7 w-7 fill-current" />
          </button>
        </div>
      </div>
    </section>
  );
}