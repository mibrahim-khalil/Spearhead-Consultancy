import React from 'react';
import {
  Building2,
  MapPin,
  DollarSign,
  Home,
  Users,
  Award,
  ArrowRight,
  Globe2,
  CheckCircle2
} from 'lucide-react';

const featuredUnis = [
  {
    name: 'Bahçeşehir University (BAU)',
    city: 'Istanbul',
    desc: 'Premier private university situated on the Bosphorus, internationally accredited for Medicine, Dentistry, and Software Engineering.',
    minTuition: '$4,200',
    scholarship: 'Up to 75% Off',
    accommodation: 'Dorms & Suites',
    language: '100% English',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80',
    popularMajors: ['Medicine', 'Dentistry', 'Software Eng', 'Architecture'],
  },
  {
    name: 'Istanbul Medipol University',
    city: 'Istanbul',
    desc: 'Leading health-sciences and research institution featuring Turkey’s largest private university hospital training network.',
    minTuition: '$3,800',
    scholarship: 'Up to 60% Off',
    accommodation: 'On-Campus Dorms',
    language: 'English & Turkish',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop&q=80',
    popularMajors: ['Medicine (MD)', 'Pharmacy', 'Physiotherapy', 'Biomedical'],
  },
  {
    name: 'Sabancı University',
    city: 'Istanbul',
    desc: 'Top-tier global research powerhouse with world-class faculty, interdisciplinary degree freedom, and high international employability.',
    minTuition: '$9,500',
    scholarship: 'Merit Awards',
    accommodation: 'Luxury Campus Dorms',
    language: '100% English',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80',
    popularMajors: ['Computer Science', 'Data Analytics', 'MBA', 'Industrial Eng'],
  },
];

export default function TopUniversities({ setCurrentView, onOpenConsultation }) {
  const handleApplyClick = () => {
    if (setCurrentView) {
      setCurrentView('apply-now');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (onOpenConsultation) {
      onOpenConsultation();
    }
  };

  return (
    <section id="universities" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#0066FF] text-xs font-bold mb-2.5">
            <Building2 className="w-3.5 h-3.5" />
            <span>Direct Partner Institutions</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#0F1E36] tracking-tight">
            Top Ranked Partner Universities
          </h2>
          <p className="text-sm text-slate-500 mt-1.5 max-w-xl">
            Official agreements with leading foundation and state universities in Istanbul & Ankara with guaranteed scholarship placements.
          </p>
        </div>

        <button
          onClick={() => {
            if (setCurrentView) setCurrentView('top-10-universities');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-sm font-bold text-[#0066FF] hover:text-[#0052cc] flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
        >
          <span>View All Top 10 Turkish Universities</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Universities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-12">
        {featuredUnis.map((uni, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Campus Image Header */}
              <div className="h-52 w-full relative overflow-hidden bg-slate-100">
                <img
                  src={uni.image}
                  alt={uni.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <span className="absolute top-3 left-3 bg-[#0F1E36]/90 backdrop-blur-md text-white font-bold text-[11px] px-3 py-1 rounded-full flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#FF6600]" />
                  <span>{uni.city}, Turkey</span>
                </span>

                <span className="absolute bottom-3 right-3 bg-[#FF6600] text-white font-extrabold text-[11px] px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  <span>{uni.scholarship}</span>
                </span>
              </div>

              {/* University Details */}
              <div className="p-6">
                <h3 className="font-bold text-lg text-[#0F1E36] group-hover:text-[#0066FF] transition mb-2">
                  {uni.name}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-5 font-normal">
                  {uni.desc}
                </p>

                {/* Popular Majors Tags */}
                <div className="mb-5 flex flex-wrap gap-1.5">
                  {uni.popularMajors.map((major, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                    >
                      {major}
                    </span>
                  ))}
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-[#0066FF]" />
                    <div>
                      <span className="block text-[10px] text-slate-400 font-bold uppercase">From</span>
                      <strong className="text-[#0F1E36] font-bold">{uni.minTuition}/yr</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Globe2 className="w-4 h-4 text-[#0066FF]" />
                    <div>
                      <span className="block text-[10px] text-slate-400 font-bold uppercase">Medium</span>
                      <strong className="text-[#0F1E36] font-bold">{uni.language}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="p-6 pt-0">
              <button
                onClick={handleApplyClick}
                className="w-full py-3 rounded-xl font-bold text-xs bg-[#0066FF] hover:bg-[#0052cc] text-white transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <span>Check Eligibility & Apply</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}