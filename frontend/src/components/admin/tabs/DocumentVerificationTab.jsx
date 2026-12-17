// File: frontend/src/components/admin/tabs/DocumentVerificationTab.jsx
import React from 'react';
import { CheckCircle2, XCircle, Clock, ExternalLink } from 'lucide-react';

export default function DocumentVerificationTab({
  documents,
  updatingId,
  onApprove,
  onOpenRejectModal,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#14305a] font-heading">
            Document Verification Vault (UR-MG-08)
          </h2>
          <p className="text-xs text-slate-500">
            Review student identity and academic records. Rejections with reasons sync directly to Zoho CRM Notes.
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1 bg-sky-50 text-[#1170a8] rounded-full">
          {(documents || []).length} Uploaded Files
        </span>
      </div>

      {(documents || []).length === 0 ? (
        <div className="p-12 text-center text-slate-400 text-xs">
          No documents uploaded yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200">
                <th className="py-3 px-6">Student</th>
                <th className="py-3 px-6">Document Type</th>
                <th className="py-3 px-6">File Link</th>
                <th className="py-3 px-6">Verification Status</th>
                <th className="py-3 px-6">Staff Decision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {(documents || []).map((doc) => {
                const student = doc.studentId || doc.student || doc.userId;
                const docStatus = (doc.status || doc.verificationStatus || 'pending').toLowerCase();
                const isApproved = docStatus === 'approved';
                const isRejected = docStatus === 'rejected';

                return (
                  <tr key={doc._id} className="hover:bg-slate-50/80 transition">
                    <td className="py-4 px-6 font-bold text-[#14305a]">
                      {student?.fullName || student?.name || 'Student'}
                      <p className="text-[11px] font-normal text-slate-400">{student?.email}</p>
                    </td>

                    <td className="py-4 px-6 font-semibold capitalize text-slate-700">
                      {(doc.documentType || doc.type || 'Document').replace('_', ' ')}
                    </td>

                    <td className="py-4 px-6">
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#1170a8] hover:underline font-medium flex items-center gap-1.5"
                      >
                        <span className="truncate max-w-[140px]">
                          {doc.fileName || doc.originalName || 'View Document'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                      </a>
                    </td>

                    <td className="py-4 px-6">
                      {isApproved ? (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                        </span>
                      ) : isRejected ? (
                        <div>
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 inline-flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5" /> Rejected
                          </span>
                          {doc.rejectionReason && (
                            <p className="text-[10px] text-rose-600 mt-1 max-w-xs italic">
                              "{doc.rejectionReason}"
                            </p>
                          )}
                        </div>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> Pending Review
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onApprove(doc._id)}
                          disabled={updatingId === doc._id || isApproved}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition disabled:opacity-40 cursor-pointer flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => onOpenRejectModal(doc)}
                          disabled={updatingId === doc._id || isRejected}
                          className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[11px] transition disabled:opacity-40 cursor-pointer flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Reject...</span>
                        </button>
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