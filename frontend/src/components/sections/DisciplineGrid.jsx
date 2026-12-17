import React from 'react';
import {
  Stethoscope,
  Laptop,
  Compass,
  Briefcase,
  Scale,
  MessageSquare,
  FlaskConical
} from 'lucide-react';

const disciplines = [
  { id: 'Medicine & Health', label: 'Medicine & Health', icon: Stethoscope },
  { id: 'Computer Science & IT', label: 'Computer Science & IT', icon: Laptop },
  { id: 'Engineering', label: 'Engineering & Technology', icon: Compass },
  { id: 'Business & Management', label: 'Business & Management', icon: Briefcase },
  { id: 'Law', label: 'Law & International Relations', icon: Scale },
  { id: 'Social Sciences', label: 'Social Sciences & Humanities', icon: MessageSquare },
  { id: 'Natural Sciences', label: 'Natural Sciences & Math', icon: FlaskConical }
];

export default function DisciplineGrid({ onSelectDiscipline, selectedDiscipline }) {
  return (
    <section id="disciplines" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#14305a] tracking-tight">
          What would you like to study?
        </h2>
        <p className="text-xs sm:text-sm text-[#6b7d96] mt-2">
          Choose a discipline to explore accredited bachelor's, master's, and doctorate degrees across Turkey.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
        {disciplines.map((item) => {
          const IconComponent = item.icon;
          const isSelected = selectedDiscipline === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectDiscipline(item.id)}
              className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-center gap-3 transition-all ${
                isSelected
                  ? 'bg-[#1170a8] text-white border-[#1170a8] shadow-md scale-102'
                  : 'bg-white text-[#14305a] border-[#e1ebf5] hover:border-[#1170a8] hover:shadow-sm'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-[#1170a8]/10 text-[#1170a8]'
                }`}
              >
                <IconComponent className="w-6 h-6" />
              </div>
              <span className="font-heading font-bold text-xs leading-snug">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}