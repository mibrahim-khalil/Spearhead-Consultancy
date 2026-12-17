import React from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  Heart,
  ArrowUpRight,
  UploadCloud,
  FileCheck,
  Compass,
  Building2,
  Calendar
} from 'lucide-react';

const StudentOverviewTab = ({
  applications = [],
  shortlistCount = 0,
  onNavigateTab,
  onOpenSwiftModal,
  onOpenVisaModal
}) => {
  const activeApp = applications[0]; // Primary active application

  // Calculate student metrics
  const totalApps = applications.length;
  const hasOffer = applications.some((a) =>
    ['OFFER_RECEIVED', 'SWIFT_DEPOSIT_PENDING', 'SWIFT_DEPOSIT_PAID', 'VISA_APPLIED', 'VISA_APPROVED', 'ENROLLED'].includes(a.status)
  );
  const isEnrolled = applications.some((a) => a.status === 'ENROLLED');

  return (
    <div className="space-y-6">
      {/* ────────────────── TOP 4 METRIC STAT CARDS ────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Card 1: My Applications */}
        <div
          onClick={() => onNavigateTab('applications')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-blue-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition" />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {totalApps}
            </h3>
            <p className="text-xs font-bold text-slate-700 mt-1">Applications</p>
            <p className="text-[11px] text-slate-400">Active university submissions</p>
          </div>
        </div>

        {/* Card 2: Offer Status */}
        <div
          onClick={() => onNavigateTab('applications')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-purple-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition" />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {hasOffer ? '1' : '0'}
            </h3>
            <p className="text-xs font-bold text-slate-700 mt-1">Offers Received</p>
            <p className="text-[11px] text-slate-400">
              {hasOffer ? 'Official Offer Ready' : 'In Partner Uni Review'}
            </p>
          </div>
        </div>

        {/* Card 3: Wishlist Choices */}
        <div
          onClick={() => onNavigateTab('wishlist')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-amber-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition" />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {shortlistCount} <span className="text-sm text-slate-400">/ 3</span>
            </h3>
            <p className="text-xs font-bold text-slate-700 mt-1">Shortlisted Programs</p>
            <p className="text-[11px] text-slate-400">Your top university choices</p>
          </div>
        </div>

        {/* Card 4: Placement Status */}
        <div
          onClick={() => onNavigateTab('applications')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-emerald-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition" />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {isEnrolled ? 'Enrolled' : activeApp ? activeApp.status.replace(/_/g, ' ') : 'Draft'}
            </h3>
            <p className="text-xs font-bold text-slate-700 mt-1">Admissions Stage</p>
            <p className="text-[11px] text-slate-400">Current progress</p>
          </div>
        </div>
      </div>

      {/* ────────────────── ACTIVE APPLICATION SPOTLIGHT CARD ────────────────── */}
      {activeApp && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Active Placement Journey</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Target Program: {activeApp.program?.name || 'Turkish University Program'}
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('applications')}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              View Full Tracker
            </button>
          </div>

          <div className="p-6 bg-slate-50/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-blue-500/20">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {activeApp.university?.name || 'Partner University, Turkey'}
                </h3>
                <p className="text-xs text-slate-500">
                  {activeApp.program?.degree || 'Bachelor'} • {activeApp.program?.faculty || 'Admissions'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-xs font-bold">
                Stage: {activeApp.status.replace(/_/g, ' ')}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────── QUICK ACTIONS ────────────────── */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Quick Actions</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Take immediate steps on your university placement
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onNavigateTab('vault')}
            className="px-4 py-2 bg-[#0F1E36] hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition"
          >
            <UploadCloud className="w-3.5 h-3.5 text-blue-400" />
            Upload Documents
          </button>
          {activeApp && activeApp.status === 'SWIFT_DEPOSIT_PENDING' && (
            <button
              onClick={() => onOpenSwiftModal(activeApp)}
              className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition flex items-center gap-2 shadow-xs"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              Upload SWIFT Slip
            </button>
          )}
          <button
            onClick={() => onNavigateTab('wishlist')}
            className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition flex items-center gap-2"
          >
            <Compass className="w-3.5 h-3.5 text-slate-500" />
            Manage Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentOverviewTab;