import React from 'react';
import {
  MapPin,
  Building2,
  ArrowRight,
  Globe,
  Clock,
  CheckCircle2,
  Heart,
  Award
} from 'lucide-react';

export default function ProgramCard({
  program,
  onApply,
  isWishlisted = false,
  onToggleWishlist,
  isStaff = false,
}) {
  const uni = program.universityId || program.university;
  const fee = Number(program.tuitionFee || program.tuitionFeeUSD || 0);
  const tuitionText = fee > 0 ? `$${fee.toLocaleString()}/yr` : 'Scholarship Eligible';

  const getIntakeText = (intake) => {
    if (!intake) return 'Fall 2025';
    if (typeof intake === 'string') return intake;
    return intake.name || intake.term || 'Fall 2025';
  };

  const firstIntake =
    program.intakes && program.intakes.length > 0
      ? getIntakeText(program.intakes[0])
      : 'Fall 2025';

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative">
      <div>
        {/* Top Header: University Badge, Degree Tag & Wishlist Heart */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0066FF] flex items-center justify-center font-bold text-sm shrink-0 group-hover:bg-[#0066FF] group-hover:text-white transition duration-300">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 leading-tight">
                {uni?.name || 'Turkish Partner University'}
              </h4>
              <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5 font-medium">
                <MapPin className="w-3 h-3 text-[#0066FF]" />
                <span>{uni?.city || 'Turkey'}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-50 text-[#0066FF] border border-blue-100">
              {program.degree || program.degreeLevel || "Bachelor's"}
            </span>

            {/* Wishlist Heart Toggle (Students & Prospects Only) */}
            {!isStaff && (
              <button
                type="button"
                onClick={() => onToggleWishlist && onToggleWishlist(program)}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  isWishlisted
                    ? 'bg-rose-50 border-rose-200 text-rose-500 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-rose-50/50'
                }`}
                title={isWishlisted ? 'Remove from shortlist' : 'Add to shortlist (Max 3)'}
              >
                <Heart
                  className={`w-4 h-4 transition-transform active:scale-125 ${
                    isWishlisted ? 'fill-rose-500 text-rose-500' : ''
                  }`}
                />
              </button>
            )}
          </div>
        </div>

        {/* Program Title */}
        <h3 className="text-base font-bold text-[#0F1E36] group-hover:text-[#0066FF] transition mb-3 leading-snug">
          {program.name || program.title}
        </h3>

        {/* Discipline Badge */}
        <div className="mb-4">
          <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700">
            {program.discipline || 'General Discipline'}
          </span>
        </div>

        {/* Metadata Chips */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-[11px]">
          <div className="flex items-center gap-1.5 text-slate-600 bg-slate-50 p-2 rounded-xl border border-slate-100">
            <Globe className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
            <span className="truncate">{program.language || 'English'}</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-600 bg-slate-50 p-2 rounded-xl border border-slate-100">
            <Clock className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
            <span>{program.durationYears || 4} Years</span>
          </div>
        </div>

        {/* Next Intake Banner */}
        <div className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-orange-50/70 border border-orange-100 text-[#FF6600] mb-4">
          <div className="flex items-center gap-1.5 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Next Intake:</span>
          </div>
          <span className="font-extrabold">{firstIntake}</span>
        </div>
      </div>

      {/* Card Footer: Tuition & Apply CTA */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <span className="block text-[10px] uppercase font-bold text-slate-400">
            Official Tuition
          </span>
          <span className="text-base font-black text-[#0F1E36]">
            {tuitionText}
          </span>
        </div>

        <button
          onClick={() => onApply && onApply(program)}
          className="px-4 py-2.5 bg-[#FF6600] hover:bg-[#e65c00] text-white font-bold text-xs rounded-xl shadow-xs hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span>Apply Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}