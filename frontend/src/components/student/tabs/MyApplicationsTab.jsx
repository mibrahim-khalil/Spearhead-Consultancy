import React from 'react';
import {
  FolderOpen,
  ArrowRight,
  Calendar,
  Award,
  Download,
  CreditCard,
  Plane,
  Building,
  Clock,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  FileCheck,
} from 'lucide-react';

export default function MyApplicationsTab({
  applications = [],
  onBrowsePrograms,
  onApplyMore,
  onGoToVault,
  onOpenSwiftModal,
  onOpenVisaModal,
  onOpenRefundModal,
  onEnrollStudent,
}) {
  const getStageBadge = (stage) => {
    const s = stage?.toLowerCase() || '';
    if (s.includes('enrolled') || s.includes('complete')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Enrolled / Won
        </span>
      );
    }
    if (s.includes('refund')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/80 shadow-2xs">
          <Clock className="w-3 h-3 text-amber-500" />
          Refund SLA Active
        </span>
      );
    }
    if (s.includes('visa')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200/80 shadow-2xs">
          <Plane className="w-3 h-3 text-sky-500" />
          Visa Processing
        </span>
      );
    }
    if (s.includes('swift') || s.includes('deposit')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-2xs">
          <CreditCard className="w-3 h-3 text-indigo-500" />
          SWIFT Deposit Stage
        </span>
      );
    }
    if (s.includes('offer')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200/80 shadow-2xs">
          <Award className="w-3 h-3 text-purple-500" />
          Offer Received
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/80 shadow-2xs">
        <FileCheck className="w-3 h-3 text-slate-500" />
        Documents Under Review
      </span>
    );
  };

  // 7-Stage Universal Workflow from Admissions Architecture
  const workflowSteps = [
    { key: 'review', label: '1. Review' },
    { key: 'offer-applied', label: '2. Offer Applied' },
    { key: 'offer-received', label: '3. Offer Received' },
    { key: 'swift-deposit', label: '4. SWIFT Deposit' },
    { key: 'visa-applied', label: '5. Visa Applied' },
    { key: 'visa-outcome', label: '6. Visa Outcome' },
    { key: 'final', label: '7. Campus / Refund' },
  ];

  const getActiveStepIndex = (currentStage) => {
    const s = (currentStage || '').toLowerCase();
    if (s.includes('enrolled') || s.includes('complete') || s.includes('refund received')) return 6;
    if (s.includes('refund') || s.includes('approved') || s.includes('rejected')) return 5;
    if (s.includes('visa')) return 4;
    if (s.includes('swift') || s.includes('deposit')) return 3;
    if (s.includes('offer received') || s.includes('offer made') || s.includes('accepted')) return 2;
    if (s.includes('offer applied') || s.includes('forwarded')) return 1;
    return 0;
  };

  if (applications.length === 0) {
    return (
      <div className="w-full min-w-0 bg-white rounded-2xl p-12 text-center border border-slate-200/80 shadow-xs">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-sky-50 border border-sky-100 text-[#1170a8] flex items-center justify-center shadow-xs">
          <FolderOpen className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-[#0B1E34]">No Active Applications Yet</h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto mt-1.5 leading-relaxed">
          You haven&apos;t submitted any university placement applications yet. Browse through our accredited Turkish partner universities and apply!
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onBrowsePrograms}
            className="px-5 py-2.5 bg-[#0B1E34] hover:bg-[#163050] text-white font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            Browse University Programs
          </button>
          <button
            onClick={onGoToVault}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-[#0B1E34] font-semibold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Upload Documents to Vault
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full min-w-0">
      {/* Top Header & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-bold text-[#0B1E34] tracking-tight">
              Active Placement Cases &amp; Process Workflow
            </h2>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#0B1E34]/10 text-[#0B1E34]">
              {applications.length} {applications.length === 1 ? 'Case' : 'Cases'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Track official admission stages, offer letters, SWIFT deposits, visa milestones, and campus registration.
          </p>
        </div>

        <button
          onClick={onApplyMore}
          className="px-4 py-2.5 bg-[#0B1E34] hover:bg-[#163050] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
        >
          <span>Explore More Programs</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Applications List */}
      <div className="grid grid-cols-1 gap-6">
        {applications.map((app) => {
          const uni = app.programId?.universityId || app.university;
          const prog = app.programId || app.program;
          const hasOffer = Boolean(app.offerLetterUrl);
          const hasSwiftSlip = Boolean(app.swiftReceiptUrl);
          const isSwiftVerified = Boolean(app.swiftVerified);
          const currentStage = app.currentStage || app.stage || app.status || 'Documents Under Review';
          const activeStepIdx = getActiveStepIndex(currentStage);

          return (
            <div
              key={app._id}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:border-slate-300 hover:shadow-sm transition-all"
            >
              {/* Header: University, Program & Status Badge */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0B1E34] font-bold text-sm flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-[#1170a8]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#1170a8] uppercase tracking-wider">
                      {uni?.name || 'Partner University'}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0B1E34] mt-0.5 leading-snug">
                      {prog?.name || 'Selected Academic Program'}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mt-1">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        Intake: <strong className="text-slate-800 font-semibold">{app.intake || 'Fall 2025'}</strong>
                      </span>
                      {app.zohoDealId && (
                        <span className="text-[11px] text-slate-400 font-mono bg-slate-50 px-2 py-0.5 rounded border border-slate-200/60">
                          Deal ID: #{app.zohoDealId.slice(-6)}
                        </span>
                      )}
                      {app.degree && (
                        <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          {app.degree}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="self-start sm:self-auto flex-shrink-0">
                  {getStageBadge(currentStage)}
                </div>
              </div>

              {/* Offer Letter Banner (Step 3: Offer Received -> Download Button) */}
              {hasOffer && (
                <div className="mt-5 p-4 sm:p-4.5 rounded-xl bg-gradient-to-r from-purple-50/80 via-indigo-50/80 to-sky-50/80 border border-purple-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-purple-950 flex items-center gap-2">
                        <span>Official University Offer Letter Issued!</span>
                        {app.scholarshipPercentage > 0 && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold border border-emerald-200">
                            <Sparkles className="w-2.5 h-2.5" />
                            {app.scholarshipPercentage}% Scholarship
                          </span>
                        )}
                      </h4>
                      <p className="text-[11px] text-purple-700/90 mt-0.5 leading-relaxed">
                        Download your official acceptance letter and proceed with your SWIFT tuition deposit.
                      </p>
                    </div>
                  </div>

                  <a
                    href={app.offerLetterUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 flex-shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Offer Letter (PDF)</span>
                  </a>
                </div>
              )}

              {/* Workflow Actions Hub (Interactive Buttons for current stage) */}
              <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#1170a8]" />
                  <span className="text-xs font-bold text-[#0B1E34]">Workflow Actions Required:</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                  {/* Action 1: Upload SWIFT Receipt */}
                  <button
                    onClick={() => onOpenSwiftModal && onOpenSwiftModal(app)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs ${
                      hasSwiftSlip
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 hover:bg-emerald-100'
                        : 'bg-[#1170a8] hover:bg-[#0c537d] text-white shadow-xs'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>
                      {hasSwiftSlip
                        ? isSwiftVerified
                          ? 'SWIFT Verified'
                          : 'SWIFT Slip Submitted'
                        : 'Upload SWIFT Deposit Slip'}
                    </span>
                  </button>

                  {/* Action 2: Visa Application / Outcome */}
                  <button
                    onClick={() => onOpenVisaModal && onOpenVisaModal(app)}
                    className="px-3.5 py-2 bg-[#0B1E34] hover:bg-[#163050] text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <Plane className="w-3.5 h-3.5" />
                    <span>Visa Tracking &amp; Outcome</span>
                  </button>

                  {/* Action 3: Register at University (When Visa Approved) */}
                  {currentStage === 'Visa Approved' && (
                    <button
                      onClick={() => onEnrollStudent && onEnrollStudent(app._id)}
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Building className="w-3.5 h-3.5" />
                      <span>Confirm University Registration</span>
                    </button>
                  )}

                  {/* Action 4: Refund Claim & SLA Timer (When Visa Rejected) */}
                  {(currentStage === 'Visa Rejected' || currentStage.includes('Refund')) && (
                    <button
                      onClick={() => onOpenRefundModal && onOpenRefundModal(app)}
                      className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Track Refund SLA Timeline</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 7-Step Visual Progression Stepper */}
              <div className="pt-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    7-Stage Admissions Progression
                  </p>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Stage {activeStepIdx + 1} of {workflowSteps.length}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-xs">
                  {workflowSteps.map((step, idx) => {
                    const isCompleted = activeStepIdx > idx;
                    const isCurrent = activeStepIdx === idx;

                    return (
                      <div
                        key={step.key}
                        className={`p-2.5 rounded-xl border text-[11px] font-semibold transition-all flex flex-col items-center justify-center gap-1 ${
                          isCurrent
                            ? 'bg-[#0B1E34] text-white border-[#0B1E34] shadow-xs ring-2 ring-[#0B1E34]/20'
                            : isCompleted
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200/80'
                            : 'bg-slate-50/80 text-slate-400 border-slate-200/70'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : isCurrent ? (
                          <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
                        )}
                        <span className="truncate w-full">{step.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}