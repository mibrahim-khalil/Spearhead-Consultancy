import React from 'react';
import {
  X,
  Heart,
  Trash2,
  ArrowRight,
  Building2,
  MapPin,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlist = [],
  onRemoveFromWishlist,
  onApply,
}) {
  if (!isOpen) return null;

  const maxSlots = 3;
  const remainingSlots = Math.max(0, maxSlots - wishlist.length);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-sky-50/50 to-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center font-bold">
                <Heart className="w-5 h-5 fill-rose-500" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#14305a]">
                  My Shortlisted Programs
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {wishlist.length} of {maxSlots} choices selected
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Strategy Tip Banner */}
          <div className="mx-6 mt-4 p-3.5 rounded-2xl bg-[#14305a]/5 border border-[#14305a]/10 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#1170a8] flex-shrink-0 mt-0.5" />
            <div className="text-[11px] text-slate-600 leading-relaxed">
              <span className="font-bold text-[#14305a]">3-Choice Strategy:</span> We recommend picking 1 Dream, 1 Target, and 1 Safety university for 100% acceptance security.
            </div>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlist.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-400 flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-8 h-8" />
                </div>
                <h4 className="text-sm font-bold text-[#14305a]">Your shortlist is empty</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                  Click the heart icon on any degree card in the catalog to save your top 3 preferred programs.
                </p>
              </div>
            ) : (
              wishlist.map((prog, index) => {
                const uni = prog.universityId || prog.university;
                const fee = Number(prog.tuitionFee || prog.tuitionFeeUSD || 0);
                const tuitionText = fee > 0 ? `$${fee.toLocaleString()}/yr` : 'Scholarship Eligible';
                const intake = prog.intakes?.[0]?.name || prog.intakes?.[0]?.term || 'Fall 2025';

                const badgeTypes = ['Choice 1 (Primary)', 'Choice 2 (Secondary)', 'Choice 3 (Safety)'];

                return (
                  <div
                    key={prog._id}
                    className="p-4 rounded-2xl border border-slate-200/90 bg-white hover:border-sky-300 transition-all shadow-sm flex flex-col justify-between group"
                  >
                    <div>
                      {/* Priority Tag & Delete */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-50 text-[#1170a8]">
                          {badgeTypes[index] || `Choice ${index + 1}`}
                        </span>

                        <button
                          onClick={() => onRemoveFromWishlist(prog._id)}
                          className="text-slate-400 hover:text-rose-500 p-1 rounded-lg transition"
                          title="Remove from shortlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* University */}
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                        <Building2 className="w-3.5 h-3.5 text-[#1170a8]" />
                        <span>{uni?.name || 'Turkish Partner University'}</span>
                      </div>

                      {/* Program Name */}
                      <h4 className="text-sm font-bold text-[#14305a] mt-1 group-hover:text-[#1170a8] transition">
                        {prog.name || prog.title}
                      </h4>

                      {/* Degree & City Chips */}
                      <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-500">
                        <span className="px-2 py-0.5 rounded bg-slate-100 font-medium">
                          {prog.degree || prog.degreeLevel || "Bachelor's"}
                        </span>
                        <span className="flex items-center gap-0.5">
                          <MapPin className="w-3 h-3 text-[#1170a8]" />
                          {uni?.city || 'Turkey'}
                        </span>
                        <span>•</span>
                        <span className="text-amber-700 font-semibold">{intake}</span>
                      </div>
                    </div>

                    {/* Bottom CTA & Tuition */}
                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="block text-[9px] uppercase font-bold text-slate-400">
                          Tuition Fee
                        </span>
                        <span className="text-xs font-extrabold text-[#14305a]">
                          {tuitionText}
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          onClose();
                          onApply(prog);
                        }}
                        className="px-3 py-1.5 bg-[#14305a] hover:bg-[#0c1f3d] text-white font-bold text-xs rounded-xl shadow-sm hover:shadow transition flex items-center gap-1.5 active:scale-95"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}

            {/* Empty Slot Placeholders */}
            {remainingSlots > 0 && wishlist.length > 0 && (
              <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 text-center">
                <p className="text-xs font-bold text-slate-400">
                  + {remainingSlots} Shortlist Slot{remainingSlots > 1 ? 's' : ''} Available
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Browse the catalog to add another program to your shortlist.
                </p>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-100 bg-slate-50/50">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-slate-600">Shortlist Readiness:</span>
              <span className="font-extrabold text-[#1170a8]">
                {wishlist.length === 3 ? '100% Ready' : `${wishlist.length}/3 Programs Selected`}
              </span>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-[#14305a] font-bold text-xs rounded-xl transition"
            >
              Continue Exploring Catalog
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}