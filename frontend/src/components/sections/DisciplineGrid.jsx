import React from 'react';
import {
  Stethoscope,
  Laptop,
  Compass,
  Briefcase,
  Scale,
  MessageSquare,
  FlaskConical,
} from 'lucide-react';

const disciplines = [
  { id: 'Medicine & Health', label: 'Medicine & Health', icon: Stethoscope },
  { id: 'Computer Science & IT', label: 'Computer Science & IT', icon: Laptop },
  { id: 'Engineering', label: 'Engineering & Technology', icon: Compass },
  { id: 'Business & Management', label: 'Business & Management', icon: Briefcase },
  { id: 'Law', label: 'Law & International Relations', icon: Scale },
  { id: 'Social Sciences', label: 'Social Sciences & Humanities', icon: MessageSquare },
  { id: 'Natural Sciences', label: 'Natural Sciences & Math', icon: FlaskConical },
];

export default function DisciplineGrid({ onSelectDiscipline, selectedDiscipline }) {
  return (
    <section id="disciplines" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Heading block */}
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="inline-block rounded-full border border-[#fcc434]/50 bg-[#fcc434]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#b8860b]">
          Explore Disciplines
        </span>

        <h2 className="font-heading mt-4 text-3xl font-extrabold tracking-tight text-[#0b2a5c] sm:text-4xl lg:text-5xl">
          What would you like to study?
        </h2>

        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#fcc434]" />

        <p className="mt-5 text-sm leading-relaxed text-[#5b6b82] sm:text-base">
          Choose a discipline to explore accredited bachelor's, master's, and doctorate degrees across Turkey.
        </p>
      </div>

      {/* Discipline cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-7">
        {disciplines.map((item) => {
          const IconComponent = item.icon;
          const isSelected = selectedDiscipline === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectDiscipline(item.id)}
              aria-pressed={isSelected}
              className={`group relative flex h-full flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border p-5 text-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fcc434] ${
                isSelected
                  ? 'border-[#0b2a5c] bg-[#0b2a5c] text-white shadow-xl -translate-y-1'
                  : 'border-[#dde7f2] bg-white text-[#14305a] shadow-sm hover:-translate-y-1 hover:border-[#1170a8]/50 hover:shadow-lg'
              }`}
            >
              {/* Gold top accent: always on when selected, on hover otherwise */}
              <span
                className={`absolute inset-x-0 top-0 h-1 bg-[#fcc434] transition-opacity duration-300 ${
                  isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
              />

              {/* Icon tile */}
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl transition-colors duration-300 ${
                  isSelected
                    ? 'bg-[#fcc434] text-[#0b2a5c]'
                    : 'bg-[#1170a8]/10 text-[#1170a8] group-hover:bg-[#1170a8] group-hover:text-white'
                }`}
              >
                <IconComponent className="h-6 w-6" strokeWidth={2.2} />
              </div>

              {/* Label */}
              <span className="font-heading text-xs font-bold leading-snug sm:text-sm">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}