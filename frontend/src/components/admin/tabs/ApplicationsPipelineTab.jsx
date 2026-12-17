import React from 'react';
import {
  UploadCloud,
  Download,
  CreditCard,
  Plane,
  Clock,
  Building,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

export default function ApplicationsPipelineTab({
  applications,
  updatingId,
  onStageChange,
  onOpenOfferModal,
  onOpenSwiftModal,
  onOpenVisaModal,
  onOpenRefundModal,
  onEnrollStudent,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#14305a] font-heading">
            Student Placement Cases & Process Workflow
          </h2>
          <p className="text-xs text-slate-500">
            Full lifecycle: Review $\rightarrow$ Offer $\rightarrow$ SWIFT Deposit $\rightarrow$ Visa Outcome (Approved: Register / Rejected: Refund SLA).
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1 bg-sky-50 text-[#1170a8] rounded-full">
          {(applications || []).length} Active Applications
        </span>
      </div>

      {(applications || []).length === 0 ? (
        <div className="p-12 text-center text-slate-400 text-xs">
          No applications submitted yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200">
                <th className="py-3 px-6">Student</th>
                <th className="py-3 px-6">Program & University</th>
                <th className="py-3 px-6">Current Stage</th>
                <th className="py-3 px-6">Stage Progression (Zoho Deal)</th>
                <th className="py-3 px-6 text-right">Workflow Action Hub</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {(applications || []).map((app) => {
                const student = app.studentId || app.student || app.applicant;
                const program = app.programId || app.program;
                const uni = program?.universityId || app.universityId;
                const currentStage = app.currentStage || app.stage || app.status || 'Documents Under Review';
                const hasOfferLetter = Boolean(app.offerLetterUrl);
                const hasSwiftSlip = Boolean(app.swiftReceiptUrl);
                const isSwiftVerified = Boolean(app.swiftVerified);

                return (
                  <tr key={app._id} className="hover:bg-slate-50/80 transition">
                    {/* Student Info */}
                    <td className="py-4 px-6">
                      <p className="font-bold text-[#14305a]">
                        {student?.fullName || student?.name || 'Applicant'}
                      </p>
                      <p className="text-[11px] text-slate-400">{student?.email}</p>
                      {app.zohoDealId && (
                        <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                          Zoho Deal: #{app.zohoDealId.slice(-6)}
                        </span>
                      )}
                    </td>

                    {/* Program & Uni */}
                    <td className="py-4 px-6">
                      <p className="font-semibold text-slate-800">
                        {program?.name || program?.title || 'Program'}
                      </p>
                      <p className="text-[11px] text-[#1170a8] font-medium">
                        {uni?.name || 'Turkish Partner University'}
                      </p>
                    </td>

                    {/* Current Stage Badge */}
                    <td className="py-4 px-6">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold inline-block ${
                          currentStage.includes('Enrolled') || currentStage.includes('Complete')
                            ? 'bg-emerald-100 text-emerald-800'
                            : currentStage.includes('Refund') || currentStage.includes('Rejected')
                            ? 'bg-amber-100 text-amber-800'
                            : currentStage.includes('Visa')
                            ? 'bg-sky-100 text-sky-800'
                            : currentStage.includes('Offer')
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {currentStage}
                      </span>
                      {app.scholarshipPercentage > 0 && (
                        <span className="block mt-1 text-[10px] font-bold text-emerald-600">
                          ✨ {app.scholarshipPercentage}% Scholarship
                        </span>
                      )}
                    </td>

                    {/* Stage Select Dropdown */}
                    <td className="py-4 px-6">
                      <select
                        value={currentStage}
                        disabled={updatingId === app._id}
                        onChange={(e) => onStageChange(app._id, e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-slate-300 font-bold text-xs text-[#14305a] bg-white focus:outline-none focus:ring-2 focus:ring-[#1170a8] cursor-pointer shadow-sm hover:border-[#1170a8] disabled:opacity-50"
                      >
                        <option value="Documents Under Review">1. Documents Under Review</option>
                        <option value="Under Review">2. Review (Staff)</option>
                        <option value="Offer Applied">3. Offer Applied (To Uni)</option>
                        <option value="Offer Received">4. Offer Received (Download)</option>
                        <option value="SWIFT Deposit Paid">5. SWIFT Deposit Paid</option>
                        <option value="Visa Applied">6. Visa Applied</option>
                        <option value="Visa Approved">7A. Visa Approved</option>
                        <option value="Enrolled">8A. Enrolled (Register at Uni)</option>
                        <option value="Visa Rejected">7B. Visa Rejected</option>
                        <option value="Refund Applied">8B. Refund Applied (SLA Active)</option>
                        <option value="Completed (Refunded)">9B. Completed (Refunded)</option>
                      </select>
                    </td>

                    {/* Workflow Action Hub Buttons */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        {/* 1. Offer Letter Button */}
                        <button
                          onClick={() => onOpenOfferModal(app)}
                          className="px-2.5 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-bold text-[11px] transition flex items-center gap-1 cursor-pointer"
                          title="Upload official Offer Letter PDF & set scholarship"
                        >
                          <UploadCloud className="w-3.5 h-3.5" />
                          <span>{hasOfferLetter ? 'Offer Issued' : 'Issue Offer'}</span>
                        </button>

                        {/* 2. SWIFT Slip Button */}
                        <button
                          onClick={() => onOpenSwiftModal && onOpenSwiftModal(app)}
                          className={`px-2.5 py-1.5 rounded-xl font-bold text-[11px] transition flex items-center gap-1 cursor-pointer border ${
                            hasSwiftSlip
                              ? isSwiftVerified
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                          }`}
                          title="View / Verify SWIFT deposit slip"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          <span>{hasSwiftSlip ? (isSwiftVerified ? 'SWIFT Verified' : 'Verify SWIFT') : 'SWIFT'}</span>
                        </button>

                        {/* 3. Visa Decision Modal Button */}
                        <button
                          onClick={() => onOpenVisaModal && onOpenVisaModal(app)}
                          className="px-2.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#1170a8] border border-sky-200 font-bold text-[11px] transition flex items-center gap-1 cursor-pointer"
                          title="Record Visa Outcome (Approved or Rejected)"
                        >
                          <Plane className="w-3.5 h-3.5" />
                          <span>Visa Decision</span>
                        </button>

                        {/* 4. Refund Modal Button (When rejected or in refund) */}
                        {(currentStage.includes('Refund') || currentStage.includes('Rejected')) && (
                          <button
                            onClick={() => onOpenRefundModal && onOpenRefundModal(app)}
                            className="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 font-bold text-[11px] transition flex items-center gap-1 cursor-pointer"
                            title="Manage 30-Day SLA Refund Timeline"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>Refund SLA</span>
                          </button>
                        )}

                        {/* 5. Enroll Student Button */}
                        {currentStage === 'Visa Approved' && (
                          <button
                            onClick={() => onEnrollStudent && onEnrollStudent(app._id)}
                            className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition flex items-center gap-1 cursor-pointer shadow-sm"
                            title="Register student at university campus"
                          >
                            <Building className="w-3.5 h-3.5" />
                            <span>Enroll</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}