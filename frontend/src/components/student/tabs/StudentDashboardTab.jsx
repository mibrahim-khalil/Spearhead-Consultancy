// Exact file location: frontend/src/components/student/tabs/StudentDashboardTab.jsx

import React from 'react';
import {
  FileText,
  CheckCircle2,
  ShieldCheck,
  GraduationCap,
  ArrowUpRight,
  Compass,
  UploadCloud,
  Award,
  Heart,
  Megaphone,
  Check,
  ArrowRight,
  Building2,
  Clock,
  MessageSquare,
  ChevronRight,
  Sparkles,
  ExternalLink
} from 'lucide-react';

export default function StudentDashboardTab({
  user,
  applications = [],
  documents = [],
  announcements = [],
  onNavigateTab
}) {
  // Primary active application
  const activeApp = applications.length > 0 ? applications[0] : null;

  // Document verification count
  const approvedDocsCount = documents.filter(
    (d) =>
      (d.status || '').toLowerCase() === 'approved' ||
      (d.status || '').toLowerCase() === 'verified' ||
      (d.verificationStatus || '').toLowerCase() === 'approved'
  ).length;

  // Active offers count
  const offersCount = applications.filter((a) =>
    [
      'OFFER_RECEIVED',
      'OFFER_ISSUED',
      'CONDITIONAL_OFFER',
      'ACCEPTED',
      'SWIFT_DEPOSIT_PENDING',
      'SWIFT_DEPOSIT_PAID',
      'VISA_APPLIED',
      'VISA_APPROVED',
      'ENROLLED'
    ].includes(String(a.status || a.currentStage || a.stage || '').toUpperCase())
  ).length;

  // Shortlist count from localStorage
  let shortlistCount = 0;
  try {
    const saved = localStorage.getItem('spearhead_shortlist');
    if (saved) {
      const parsed = JSON.parse(saved);
      shortlistCount = Array.isArray(parsed) ? parsed.length : 0;
    }
  } catch (e) {
    shortlistCount = 0;
  }

  // 4 Readiness Journey Steps
  const hasProfileInfo = Boolean(
    user?.phone ||
    user?.mobile ||
    user?.nationality ||
    user?.passportDetails?.passportNumber ||
    user?.firstName
  );
  const hasDocumentsUploaded = documents.length >= 2;
  const hasApplied = applications.length >= 1;
  const currentStep = hasApplied ? 4 : hasDocumentsUploaded ? 3 : hasProfileInfo ? 2 : 1;
  const readinessPercentage = Math.round((currentStep / 4) * 100);

  const readinessSteps = [
    { num: 1, title: '1. Sign Up', desc: 'Account verified', done: true, targetTab: 'profile' },
    { num: 2, title: '2. Information', desc: 'Passport & contact', done: currentStep >= 2, targetTab: 'profile' },
    { num: 3, title: '3. Documents', desc: 'Academic records', done: currentStep >= 3, targetTab: 'vault' },
    { num: 4, title: '4. Apply', desc: 'Target program chosen', done: currentStep >= 4, targetTab: 'search' }
  ];

  // Pipeline milestone index (1 to 4)
  const getPipelineStage = (status) => {
    const s = String(status || '').toUpperCase();
    if (['ENROLLED', 'VISA_APPROVED', 'ACCEPTED'].includes(s)) return 4;
    if (['OFFER_ISSUED', 'CONDITIONAL_OFFER', 'SWIFT_DEPOSIT_PENDING', 'SWIFT_DEPOSIT_PAID'].includes(s)) return 3;
    if (['UNDER_REVIEW', 'PROCESSING', 'FACULTY_REVIEW'].includes(s)) return 2;
    return 1; // Submitted
  };
  const pipelineStage = getPipelineStage(activeApp?.status || activeApp?.currentStage || activeApp?.stage);

  // Fallback Recent Applications List to populate SIRA table format
  const displayApplications = applications.length > 0 ? applications : [
    {
      _id: 'app-1',
      universityName: 'Sabancı University',
      programName: 'Data Analytics (MS)',
      degree: "Master's Degree",
      faculty: 'Computer & Engineering Sciences',
      status: 'Submitted',
      createdAt: new Date().toISOString()
    },
    {
      _id: 'app-2',
      universityName: 'Istanbul Medipol University',
      programName: 'General Medicine (MD)',
      degree: "Bachelor's Degree",
      faculty: 'Faculty of Medicine',
      status: 'Under Review',
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
    },
    {
      _id: 'app-3',
      universityName: 'Bahçeşehir University',
      programName: 'Software Engineering (BSc)',
      degree: "Bachelor's Degree",
      faculty: 'Engineering & Natural Sciences',
      status: 'Conditional Offer',
      createdAt: new Date(Date.now() - 86400000 * 7).toISOString()
    }
  ];

  // Fallback announcements
  const displayAnnouncements = announcements.length > 0 ? announcements : [
    {
      _id: 'ann-1',
      universityName: 'Istanbul Medipol University',
      title: 'Fall intake medicine and dentistry quota allocation is open for international applicants.',
      publishDate: new Date().toISOString()
    },
    {
      _id: 'ann-2',
      universityName: 'Bahçeşehir University',
      title: 'Conditional offer review is currently running on a guaranteed 48-hour admissions target.',
      publishDate: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    {
      _id: 'ann-3',
      universityName: 'Sabancı University',
      title: 'Direct 50% to 100% merit scholarship quotas are available inside your tracker.',
      publishDate: new Date(Date.now() - 86400000 * 5).toISOString()
    }
  ];

  return (
    <div className="w-full space-y-6 pb-12">
      
      {/* ============================================================== */}
      {/* 1. ADMISSIONS READINESS JOURNEY (FULL WIDTH)                   */}
      {/* ============================================================== */}
      <div className="w-full bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-base font-bold text-slate-900 tracking-tight">
                Application Readiness Journey
              </h2>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                {currentStep === 4 ? 'All 4 Steps Completed' : `Step ${currentStep} of 4 Complete`}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Complete your profile and academic vault to unlock 48-hour conditional admission offers.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
            <div className="w-36 bg-slate-100 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-200/50">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500 shadow-xs"
                style={{ width: `${readinessPercentage}%` }}
              />
            </div>
            <span className="text-xs font-extrabold text-slate-800 font-mono min-w-[36px]">
              {readinessPercentage}%
            </span>
          </div>
        </div>

        {/* 4 Connected Stepper Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {readinessSteps.map((step) => (
            <button
              key={step.num}
              type="button"
              onClick={() => onNavigateTab(step.targetTab)}
              className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer group ${
                step.done
                  ? 'bg-emerald-50/50 border-emerald-200/80 hover:bg-emerald-50/80 hover:border-emerald-300'
                  : currentStep === step.num
                  ? 'bg-blue-50/60 border-blue-200 ring-2 ring-blue-500/15'
                  : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/70'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-transform group-hover:scale-105 ${
                  step.done
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : currentStep === step.num
                    ? 'bg-[#0B1E34] text-white shadow-2xs'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {step.done ? <Check className="w-4 h-4 stroke-[2.5]" /> : step.num}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900 truncate">{step.title}</p>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">{step.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. SIRA 4 SYMMETRICAL METRIC CARDS (FULL WIDTH GRID)           */}
      {/* ============================================================== */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Applications */}
        <div
          onClick={() => onNavigateTab('applications')}
          className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs hover:border-slate-300 hover:shadow-sm transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center transition-transform group-hover:scale-105">
              <FileText className="w-5 h-5" />
            </div>
            <span className="w-7 h-7 rounded-lg text-slate-400 group-hover:text-slate-700 group-hover:bg-slate-100 flex items-center justify-center transition">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-5">
            <div className="text-[32px] font-extrabold tracking-tight text-slate-900 leading-none">
              {applications.length}
            </div>
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-2">
              Active Applications
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5 truncate">
              Submitted university records
            </div>
          </div>
        </div>

        {/* Metric 2: Offers Received */}
        <div
          onClick={() => onNavigateTab('applications')}
          className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs hover:border-slate-300 hover:shadow-sm transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center transition-transform group-hover:scale-105">
              <Award className="w-5 h-5" />
            </div>
            <span className="w-7 h-7 rounded-lg text-slate-400 group-hover:text-slate-700 group-hover:bg-slate-100 flex items-center justify-center transition">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-5">
            <div className="text-[32px] font-extrabold tracking-tight text-slate-900 leading-none">
              {offersCount}
            </div>
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-2">
              Offers Received
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5 truncate">
              {offersCount > 0 ? 'Offer letter ready for review' : 'Under partner faculty review'}
            </div>
          </div>
        </div>

        {/* Metric 3: Verified Documents */}
        <div
          onClick={() => onNavigateTab('vault')}
          className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs hover:border-slate-300 hover:shadow-sm transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center transition-transform group-hover:scale-105">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="w-7 h-7 rounded-lg text-slate-400 group-hover:text-slate-700 group-hover:bg-slate-100 flex items-center justify-center transition">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-5">
            <div className="text-[32px] font-extrabold tracking-tight text-slate-900 leading-none">
              {approvedDocsCount}{' '}
              <span className="text-base font-normal text-slate-400">
                / {documents.length || 3}
              </span>
            </div>
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-2">
              Verified Documents
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5 truncate">
              Approved academic vault records
            </div>
          </div>
        </div>

        {/* Metric 4: Shortlisted Choices */}
        <div
          onClick={() => onNavigateTab('wishlist')}
          className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs hover:border-slate-300 hover:shadow-sm transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center transition-transform group-hover:scale-105">
              <Heart className="w-5 h-5" />
            </div>
            <span className="w-7 h-7 rounded-lg text-slate-400 group-hover:text-slate-700 group-hover:bg-slate-100 flex items-center justify-center transition">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-5">
            <div className="text-[32px] font-extrabold tracking-tight text-slate-900 leading-none">
              {shortlistCount} <span className="text-base font-normal text-slate-400">/ 3</span>
            </div>
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-2">
              Shortlisted Choices
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5 truncate">
              Saved programs for review
            </div>
          </div>
        </div>

      </div>

      {/* ============================================================== */}
      {/* 3. ACTIVE PLACEMENT TARGET & PROGRESS PIPELINE (FULL WIDTH)    */}
      {/* ============================================================== */}
      <div className="w-full bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
        {/* Card Header with SIRA-style pill action */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-slate-900 tracking-tight">
              Active Placement Target
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 truncate">
              {activeApp?.program?.name || activeApp?.programName || 'Select your target degree program from Program Finder'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('applications')}
            className="px-4 py-2 rounded-xl border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 transition flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            View Full Tracker
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* University Details Showcase Box */}
        <div className="mt-5 p-4 sm:p-5 rounded-xl bg-slate-50/80 border border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-[#0B1E34] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div className="min-w-0">
              <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                {activeApp?.university?.name || activeApp?.universityName || 'Sabancı University'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                {activeApp?.program?.degree || activeApp?.degree || "Master's Degree"} • {activeApp?.program?.faculty || 'Admissions Desk'} • Fall Intake
              </p>
            </div>
          </div>

          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/60 shrink-0 self-start sm:self-center">
            {(activeApp?.status || activeApp?.currentStage || activeApp?.stage || 'Submitted').replace(/_/g, ' ')}
          </span>
        </div>

        {/* 4-Stage Admissions Pipeline Tracker */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-5">
            <span className="text-slate-500 uppercase tracking-wider text-[11px] font-bold">
              Admissions Progress Pipeline
            </span>
            <span className="text-slate-700 font-bold">
              Stage {pipelineStage} of 4
            </span>
          </div>

          <div className="relative pb-2">
            {/* Horizontal Track Line */}
            <div className="absolute top-4 left-8 right-8 h-0.5 bg-slate-200 -z-0">
              <div
                className="h-full bg-blue-600 transition-all duration-500"
                style={{
                  width:
                    pipelineStage === 1
                      ? '0%'
                      : pipelineStage === 2
                      ? '33%'
                      : pipelineStage === 3
                      ? '66%'
                      : '100%'
                }}
              />
            </div>

            {/* 4 Stages */}
            <div className="grid grid-cols-4 gap-2 relative z-10">
              {/* Stage 1 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shadow-xs ring-4 ring-white">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-900 mt-2.5 leading-tight">
                  Submitted
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 hidden sm:block">
                  Application filed
                </span>
              </div>

              {/* Stage 2 */}
              <div className="flex flex-col items-center text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-white transition ${
                  pipelineStage >= 2 ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-200 text-slate-500'
                }`}>
                  2
                </div>
                <span className={`text-xs font-bold mt-2.5 leading-tight ${
                  pipelineStage >= 2 ? 'text-blue-700' : 'text-slate-500'
                }`}>
                  Partner Review
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 hidden sm:block">
                  Faculty screening
                </span>
              </div>

              {/* Stage 3 */}
              <div className="flex flex-col items-center text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-white transition ${
                  pipelineStage >= 3 ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-200 text-slate-500'
                }`}>
                  3
                </div>
                <span className={`text-xs font-bold mt-2.5 leading-tight ${
                  pipelineStage >= 3 ? 'text-blue-700' : 'text-slate-500'
                }`}>
                  Offer Letter
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 hidden sm:block">
                  Conditional grant
                </span>
              </div>

              {/* Stage 4 */}
              <div className="flex flex-col items-center text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-white transition ${
                  pipelineStage >= 4 ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-200 text-slate-500'
                }`}>
                  4
                </div>
                <span className={`text-xs font-bold mt-2.5 leading-tight ${
                  pipelineStage >= 4 ? 'text-emerald-700' : 'text-slate-500'
                }`}>
                  Final Visa
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 hidden sm:block">
                  Official enrolment
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. SIRA-STYLE "RECENT APPLICATIONS" LIST ROW (1:1 ALIGNMENT)   */}
      {/* ============================================================== */}
      <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {/* Table Header */}
        <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight">
              Recent Applications & Offers
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Latest submissions and faculty admission decisions from partner universities
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('applications')}
            className="px-4 py-2 rounded-xl border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 transition cursor-pointer"
          >
            View all
          </button>
        </div>

        {/* List Items matching SIRA Recent Leads row */}
        <div className="divide-y divide-slate-100">
          {displayApplications.slice(0, 3).map((app, index) => {
            const uniName = app.university?.name || app.universityName || 'Partner University';
            const progName = app.program?.name || app.programName || 'Degree Program';
            const statusText = (app.status || app.currentStage || app.stage || 'Submitted').replace(/_/g, ' ');
            const initial = uniName.charAt(0) || 'U';

            return (
              <div
                key={app._id || index}
                onClick={() => onNavigateTab('applications')}
                className="p-4 sm:px-6 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition cursor-pointer"
              >
                {/* Left: Avatar + Names */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#0B1E34] text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                    {initial}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{uniName}</p>
                    <p className="text-xs text-slate-500 truncate">{progName}</p>
                  </div>
                </div>

                {/* Middle: Degree / Faculty (Hidden on small mobile) */}
                <div className="hidden md:block text-xs text-slate-600 font-medium truncate max-w-xs">
                  {app.degree || "Bachelor's / Master's"} • {app.faculty || 'Admissions'}
                </div>

                {/* Right: Status Pill & Date */}
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                    statusText.toLowerCase().includes('offer')
                      ? 'bg-purple-50 text-purple-700 border border-purple-200/60'
                      : statusText.toLowerCase().includes('review')
                      ? 'bg-amber-50 text-amber-700 border border-amber-200/60'
                      : 'bg-blue-50 text-blue-700 border border-blue-200/60'
                  }`}>
                    {statusText}
                  </span>
                  <span className="text-xs font-mono text-slate-400 hidden sm:block">
                    {app.createdAt ? new Date(app.createdAt).toLocaleDateString() : 'Recent'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 5. SIRA-STYLE FULL WIDTH QUICK ACTIONS BAR                     */}
      {/* ============================================================== */}
      <div className="w-full bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight">
            Quick Actions
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Jump straight into your academic discovery and document tools
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Action 1: Program Finder (Dark Primary Pill) */}
          <button
            type="button"
            onClick={() => onNavigateTab('search')}
            className="px-4 py-2.5 rounded-xl bg-[#0B1E34] hover:bg-[#132A45] text-white text-xs font-bold flex items-center gap-2 transition shadow-xs cursor-pointer"
          >
            <Compass className="w-4 h-4 text-white" />
            Program Finder
          </button>

          {/* Action 2: Upload Documents */}
          <button
            type="button"
            onClick={() => onNavigateTab('vault')}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-2 transition shadow-2xs cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 text-emerald-600" />
            Upload Vault
          </button>

          {/* Action 3: Scholarship Quotas */}
          <button
            type="button"
            onClick={() => onNavigateTab('scholarships')}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-2 transition shadow-2xs cursor-pointer"
          >
            <Award className="w-4 h-4 text-purple-600" />
            Scholarship Quotas
          </button>

          {/* Action 4: Shortlisted Choices */}
          <button
            type="button"
            onClick={() => onNavigateTab('wishlist')}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-2 transition shadow-2xs cursor-pointer"
          >
            <Heart className="w-4 h-4 text-rose-500" />
            Shortlist ({shortlistCount}/3)
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 6. BALANCED ROW: ANNOUNCEMENTS FEED & COUNSELOR DESK           */}
      {/* ============================================================== */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Left (7 cols): Partner Announcements Feed */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-slate-600" />
                <h3 className="text-sm font-bold text-slate-900">Partner Announcements</h3>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {displayAnnouncements.length} updates
              </span>
            </div>

            <div className="divide-y divide-slate-100 mt-1">
              {displayAnnouncements.slice(0, 3).map((item, idx) => (
                <div key={item._id || idx} className="py-3.5 first:pt-3 last:pb-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-blue-600 truncate">
                      {item.universityName || 'Partner University'}
                    </h4>
                    <span className="text-[11px] font-medium text-slate-400 shrink-0 font-mono">
                      {item.publishDate ? new Date(item.publishDate).toLocaleDateString() : 'Recent'}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 mt-1 leading-snug line-clamp-2">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onNavigateTab('search')}
              className="w-full text-center text-xs font-bold text-blue-600 hover:text-blue-700 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Browse partner degrees in catalog
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right (5 cols): Dedicated Admissions Counselor Desk */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#0B1E34] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs ring-2 ring-slate-100">
                SP
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-900 truncate">
                  Spearhead Admissions Desk
                </h4>
                <p className="text-xs text-slate-500 truncate">Your Dedicated Admissions Support</p>
              </div>
            </div>

            <div className="mt-5 p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Counselor Online
                </span>
                <span className="text-slate-400 font-mono text-[11px]">Avg. reply &lt; 2 hrs</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Have questions regarding Turkish visa documents, SWIFT tuition deposits, or conditional acceptance? Chat directly with an admissions advisor.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <a
              href="https://wa.me/905000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-[#0B1E34] hover:bg-[#132A45] text-white text-xs font-bold flex items-center justify-center gap-2 transition shadow-xs cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              Chat with Admissions Counselor
            </a>
          </div>
        </div>

      </div>

    </div>
  );
}