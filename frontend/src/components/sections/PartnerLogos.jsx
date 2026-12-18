// Exact file location: frontend/src/components/sections/PartnerLogos.jsx

import React from 'react';
import { GraduationCap } from 'lucide-react';
import usePartnerCatalog from '../../hooks/usePartnerCatalog';

// Used to fill the row when fewer than MIN_NAMES universities are live
const FALLBACK_NAMES = [
  'Bahçeşehir University (BAU)',
  'Istanbul Medipol University',
  'Sabancı University',
  'İstinye University',
  'Istanbul Bilgi University',
  'Altınbaş University',
  'Üsküdar University',
  'Haliç University',
  'Istanbul Technical University',
  'Ankara University',
  'Koç University',
];

const MIN_NAMES = 6;

// Fades both ends of the row into the page backdrop
const EDGE_FADE =
  'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)';

// Live universities first. Sample names fill the gap only when there are few,
// and duplicates are removed so no name repeats in the row.
function buildNames(liveNames) {
  const seen = new Set();
  const result = [];

  const add = (name) => {
    const clean = String(name || '').trim();
    const key = clean.toLowerCase();
    if (!clean || seen.has(key)) return;
    seen.add(key);
    result.push(clean);
  };

  liveNames.forEach(add);
  if (result.length < MIN_NAMES) FALLBACK_NAMES.forEach(add);

  return result;
}

function PartnerChip({ name }) {
  return (
    <div className="mr-5 flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#fcc434]/60 hover:shadow-md">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eaf3fa] text-[#1f7aae]">
        <GraduationCap className="h-4 w-4" />
      </div>
      <span className="whitespace-nowrap text-sm font-bold tracking-tight text-[#14305a]">
        {name}
      </span>
      <span className="h-1.5 w-1.5 rounded-full bg-[#f5b73b]" />
    </div>
  );
}

export default function PartnerLogos() {
  const { universities } = usePartnerCatalog();

  const names = buildNames(universities.map((u) => u.name));

  // Repeat the list until one copy is wider than a large screen,
  // then duplicate it so the -50% loop is seamless
  let base = [...names];
  while (base.length < 12 && names.length) base = [...base, ...names];
  const track = [...base, ...base];

  return (
    <section className="group relative overflow-hidden py-16">
      {/* Eyebrow */}
      <div className="mx-auto mb-10 flex max-w-3xl items-center justify-center gap-3 px-4 text-center">
        <span className="h-px w-10 bg-[#f5b73b]" />
        <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#6B7C93]">
          Official Direct Turkish University Representatives
        </span>
        <span className="h-px w-10 bg-[#f5b73b]" />
      </div>

      {/* Single scrolling row; hovering pauses it */}
      <div
        className="flex overflow-hidden"
        style={{ WebkitMaskImage: EDGE_FADE, maskImage: EDGE_FADE }}
      >
        <div className="flex shrink-0 animate-marquee whitespace-nowrap motion-reduce:animate-none group-hover:[animation-play-state:paused]">
          {track.map((name, i) => (
            <PartnerChip key={`${name}-${i}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}