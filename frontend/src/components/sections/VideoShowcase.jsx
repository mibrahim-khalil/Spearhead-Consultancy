import React from 'react';
import { Play, Sparkles } from 'lucide-react';

export default function VideoShowcase({ openConsultationModal }) {
  return (
    <section className="py-16 bg-[#0c1f3d] text-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-[#f5b73b] bg-white/10 px-3 py-1 rounded-full border border-white/10 mb-4 inline-block">
          Student Life & Experience
        </span>

        <h2 className="font-heading font-extrabold text-2xl sm:text-4xl tracking-tight mb-4">
          Turkey Awaits You
        </h2>

        <p className="text-xs sm:text-sm text-[#c4d3e6] max-w-xl mx-auto mb-8">
          Affordable European-standard education, vibrant student culture, and rich historical heritage right at the crossroads of East and West.
        </p>

        {/* Video Banner Mockup */}
        <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl max-w-3xl mx-auto bg-slate-900 group">
          <img
            src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&auto=format&fit=crop&q=80"
            alt="Study in Turkey"
            className="w-full h-64 sm:h-96 object-cover opacity-80 group-hover:scale-102 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1f3d] via-transparent to-transparent" />

          <button
            onClick={openConsultationModal}
            className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#f5b73b] hover:bg-[#e4a428] text-[#14305a] flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
          >
            <Play className="w-6 h-6 fill-current ml-1" />
          </button>
        </div>
      </div>
    </section>
  );
}