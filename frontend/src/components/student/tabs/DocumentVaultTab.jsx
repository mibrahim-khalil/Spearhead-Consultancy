// Exact file location: frontend/src/components/student/tabs/DocumentVaultTab.jsx

import React from 'react';
import {
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  FileText,
  ExternalLink,
  XCircle,
  Clock,
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
  FileCheck
} from 'lucide-react';

export default function DocumentVaultTab({
  documents = [],
  docType,
  setDocType,
  selectedFile,
  setSelectedFile,
  uploading,
  uploadSuccess,
  uploadError,
  onFileUpload,
  onQuickReupload,
}) {
  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* ============================================================== */}
      {/* 1. DOCUMENT UPLOADER CARD (LEFT - 4 COLS)                       */}
      {/* ============================================================== */}
      <div className="lg:col-span-4 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs">
        
        {/* Header Icon + Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <UploadCloud className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight">
              Upload Document
            </h3>
            <p className="text-xs text-slate-500">
              Submit records for admission & visa verification
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500 mb-5 leading-relaxed">
          Files are encrypted and securely linked to your admission file. Clear color scans speed up unconditional offer issuance.
        </p>

        {/* Success Alert */}
        {uploadSuccess && (
          <div className="mb-4 p-3.5 bg-emerald-50 border border-emerald-200/80 rounded-xl text-xs font-semibold text-emerald-800 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{uploadSuccess}</span>
          </div>
        )}

        {/* Error Alert */}
        {uploadError && (
          <div className="mb-4 p-3.5 bg-rose-50 border border-rose-200/80 rounded-xl text-xs font-semibold text-rose-700 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{uploadError}</span>
          </div>
        )}

        {/* Upload Form */}
        <form onSubmit={onFileUpload} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Document Type <span className="text-rose-500">*</span>
            </label>
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
            >
              <option value="passport">Passport Copy (First Page)</option>
              <option value="transcript">High School / University Transcript</option>
              <option value="diploma">High School / Degree Diploma</option>
              <option value="language_cert">English / Turkish Language Certificate</option>
              <option value="other">Other Official Document</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Select File (PDF, PNG, JPG) <span className="text-rose-500">*</span>
            </label>
            <input
              id="portal-file-input"
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#0B1E34] file:text-white hover:file:bg-[#163050] cursor-pointer border border-slate-200 rounded-xl p-1 bg-slate-50"
            />
          </div>

          <button
            type="submit"
            disabled={uploading || !selectedFile}
            className="w-full py-3 rounded-xl bg-[#0B1E34] hover:bg-[#163050] text-white font-bold text-xs shadow-xs transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {uploading ? (
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
            ) : (
              <UploadCloud className="w-4 h-4 text-white" />
            )}
            <span>{uploading ? 'Uploading to Vault...' : 'Upload to Secure Vault'}</span>
          </button>
        </form>
      </div>

      {/* ============================================================== */}
      {/* 2. UPLOADED DOCUMENTS LIST (RIGHT - 8 COLS)                     */}
      {/* ============================================================== */}
      <div className="lg:col-span-8 space-y-4">
        
        {/* Header Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-slate-700" />
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                Your Uploaded Vault Documents
              </h3>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
              {documents.length} File{documents.length !== 1 ? 's' : ''}
            </span>
          </div>

          {documents.length === 0 ? (
            <div className="mt-6 py-12 text-center border-2 border-dashed border-slate-200 rounded-xl">
              <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <h4 className="text-sm font-bold text-slate-800">Vault is currently empty</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Upload your passport copy and academic transcripts using the panel on the left to start verification.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 mt-4">
              {documents.map((doc) => {
                const docTypeKey = doc.documentType || doc.type || 'other';
                const docStatus = (doc.status || doc.verificationStatus || 'pending').toLowerCase();
                const isApproved = docStatus === 'approved' || docStatus === 'verified';
                const isRejected = docStatus === 'rejected' || docStatus === 'action_required';

                return (
                  <div key={doc._id || Math.random()} className="py-4 first:pt-2 last:pb-1 space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      
                      {/* Left: Icon & Document Details */}
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs uppercase shrink-0 ${
                            isApproved
                              ? 'bg-emerald-50 text-emerald-700'
                              : isRejected
                              ? 'bg-rose-50 text-rose-700'
                              : 'bg-blue-50 text-blue-700'
                          }`}
                        >
                          <FileCheck className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 capitalize truncate">
                            {docTypeKey.replace(/_/g, ' ')}
                          </h4>
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {doc.fileName || doc.originalName || 'Document file'} •{' '}
                            {doc.createdAt ? new Date(doc.createdAt).toLocaleDateString() : 'Recent'}
                          </p>
                        </div>
                      </div>

                      {/* Right: Status Pill & View Button */}
                      <div className="flex items-center gap-2.5 shrink-0">
                        {isApproved ? (
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Approved
                          </span>
                        ) : isRejected ? (
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200/70 flex items-center gap-1.5">
                            <XCircle className="w-3.5 h-3.5 text-rose-600" />
                            Needs Re-upload
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200/70 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-amber-600" />
                            Pending Review
                          </span>
                        )}

                        {doc.fileUrl && (
                          <a
                            href={doc.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/80 transition cursor-pointer"
                            title="View Document"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Rejection Alert Banner & Quick Re-upload Button */}
                    {isRejected && (
                      <div className="p-3 bg-rose-50/70 border border-rose-200/80 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                        <div className="flex items-start gap-2 text-rose-800">
                          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                          <span>
                            <strong>Rejection Reason:</strong>{' '}
                            {doc.rejectionReason || doc.remarks || 'Document copy was unclear or missing necessary institutional stamps. Please re-upload a clear copy.'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickReupload(docTypeKey)}
                          className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition shadow-2xs shrink-0 cursor-pointer"
                        >
                          Re-upload Now
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}