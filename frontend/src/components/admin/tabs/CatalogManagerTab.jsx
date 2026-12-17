// File: frontend/src/components/admin/tabs/CatalogManagerTab.jsx
import React from 'react';
import { Building2, GraduationCap } from 'lucide-react';

export default function CatalogManagerTab({ universities, programs, onOpenAddUni, onOpenAddProg }) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-[#14305a] font-heading">
              University & Program Catalog Management
            </h2>
            <p className="text-xs text-slate-500">
              Universities created here automatically synchronize to Zoho CRM's <strong>Partner Organizations (Accounts)</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAddUni}
              className="px-4 py-2 rounded-xl bg-[#f5b73b] hover:bg-amber-400 text-[#14305a] font-bold text-xs flex items-center gap-1.5 transition shadow-sm cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              <span>+ Add University (Zoho Sync)</span>
            </button>

            <button
              onClick={onOpenAddProg}
              disabled={universities.length === 0}
              className="px-4 py-2 rounded-xl bg-[#1170a8] hover:bg-sky-600 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-sm cursor-pointer disabled:opacity-50"
            >
              <GraduationCap className="w-4 h-4" />
              <span>+ Add Academic Program</span>
            </button>
          </div>
        </div>

        {/* Registered Universities List */}
        <div className="mb-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#1170a8]" />
            <span>Partner Universities ({universities.length})</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {universities.map((uni) => (
              <div
                key={uni._id}
                className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs"
              >
                <div className="truncate mr-2">
                  <p className="font-bold text-xs text-[#14305a] truncate">{uni.name}</p>
                  <p className="text-[11px] text-slate-400">
                    {uni.city}, {uni.country || 'Turkey'} • {uni.type || 'Foundation'}
                  </p>
                </div>
                {uni.zohoAccountId ? (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                    Zoho Synced
                  </span>
                ) : (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 whitespace-nowrap">
                    Local
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
          <GraduationCap className="w-3.5 h-3.5 text-[#1170a8]" />
          <span>Active Degree Programs ({programs.length})</span>
        </div>

        {programs.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            No programs found. Click "+ Add Academic Program" to create one.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {programs.map((prog) => {
              const uni = prog.universityId || prog.university;
              return (
                <div
                  key={prog._id}
                  className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-[#1170a8]/40 transition flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#1170a8] bg-sky-50 px-2 py-0.5 rounded-md">
                        {prog.degree || prog.degreeLevel || 'Bachelor'}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        {prog.discipline}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-[#14305a]">{prog.name || prog.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      🏛️ {uni?.name || 'Turkish University'} • {uni?.city || 'Istanbul'}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-[#14305a]">
                      ${(prog.tuitionFee || prog.tuitionFeeUSD)?.toLocaleString()}
                      <span className="text-[10px] text-slate-400 font-normal"> / yr</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-bold">
                      🗣️ {prog.language || 'English'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}