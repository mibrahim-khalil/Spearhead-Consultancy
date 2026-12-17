import React, { useState } from 'react';
import axios from 'axios';
import {
  CreditCard,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  FileText,
  X,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

export default function SwiftUploadModal({
  app,
  isOpen,
  onClose,
  onSuccess,
  isStaff = false,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen || !app) return null;

  const uni = app.programId?.universityId || app.university;
  const prog = app.programId || app.program;
  const tuition = prog?.tuitionFee || 4500;
  const hasUploadedSlip = Boolean(app.swiftReceiptUrl);
  const isVerified = Boolean(app.swiftVerified);

  const getAuthHeaders = () => {
    const token =
      localStorage.getItem('spearhead_token') ||
      localStorage.getItem('token') ||
      '';
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  };

  // Student uploads SWIFT slip
  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setErrorMsg('Please select your SWIFT wire transfer slip (PDF/Image)');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const token =
        localStorage.getItem('spearhead_token') ||
        localStorage.getItem('token') ||
        '';
      const formData = new FormData();
      formData.append('document', selectedFile);

      await axios.post(
        `/api/v1/applications/${app._id}/swift-deposit`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        }
      );

      if (onSuccess) {
        onSuccess('SWIFT wire transfer slip uploaded successfully! Staff will verify your deposit.');
      }
      onClose();
    } catch (err) {
      console.error('SWIFT upload error:', err);
      setErrorMsg(err.response?.data?.message || 'Failed to upload SWIFT receipt. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Staff verifies SWIFT slip
  const handleVerifyDeposit = async () => {
    setLoading(true);
    setErrorMsg('');

    try {
      const config = getAuthHeaders();
      await axios.put(`/api/v1/applications/${app._id}/swift-verify`, {}, config);

      if (onSuccess) {
        onSuccess('SWIFT Deposit verified! Application moved to Visa stage.');
      }
      onClose();
    } catch (err) {
      console.error('Verify SWIFT error:', err);
      setErrorMsg(err.response?.data?.message || 'Failed to verify SWIFT deposit.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#1170a8] flex items-center justify-center shadow-sm">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1170a8]">
              Step 5 of Workflow
            </span>
            <h3 className="text-xl font-extrabold text-[#14305a] font-heading">
              SWIFT Tuition Deposit
            </h3>
          </div>
        </div>

        {/* Application Summary Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 mb-6 space-y-1.5 text-xs">
          <p className="font-bold text-[#14305a]">{prog?.name || 'Academic Degree Program'}</p>
          <p className="text-slate-500">{uni?.name || 'Partner University, Turkey'}</p>
          <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 font-semibold text-slate-700">
            <span>Tuition / Required Deposit:</span>
            <span className="text-sm font-extrabold text-[#1170a8]">${tuition.toLocaleString()} USD</span>
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-3.5 mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* If slip already uploaded */}
        {hasUploadedSlip && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 mb-6 text-xs text-emerald-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                SWIFT Slip Uploaded:
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${isVerified ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-100 text-amber-800'}`}>
                {isVerified ? 'Verified by Finance' : 'Pending Staff Verification'}
              </span>
            </div>
            <p className="text-[11px] text-emerald-700 truncate">
              File: {app.swiftReceiptFileName || 'wire-transfer-receipt.pdf'}
            </p>
            <a
              href={app.swiftReceiptUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#1170a8] hover:underline pt-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Submitted SWIFT Slip</span>
            </a>
          </div>
        )}

        {/* Staff Verification Action */}
        {isStaff && hasUploadedSlip && !isVerified && (
          <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 mb-6 text-xs space-y-3">
            <p className="font-bold text-[#14305a] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1170a8]" />
              Staff Verification Action:
            </p>
            <p className="text-slate-600 text-[11px]">
              Confirm receipt of this wire transfer with the Turkish university's finance department.
            </p>
            <button
              onClick={handleVerifyDeposit}
              disabled={loading}
              className="w-full py-2.5 bg-[#1170a8] hover:bg-[#0c537d] text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{loading ? 'Verifying...' : 'Confirm Deposit & Advance to Visa Stage'}</span>
            </button>
          </div>
        )}

        {/* Upload Form (For Student or Staff updating) */}
        {(!hasUploadedSlip || !isVerified) && (
          <form onSubmit={handleUploadSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {hasUploadedSlip ? 'Upload Revised SWIFT Receipt' : 'Upload Bank Wire Transfer (MT103/SWIFT) Slip'}
              </label>
              <div className="border-2 border-dashed border-slate-300 hover:border-[#1170a8] rounded-2xl p-5 text-center transition bg-slate-50/50">
                <input
                  type="file"
                  id="swift-file-input"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  className="hidden"
                />
                <label
                  htmlFor="swift-file-input"
                  className="cursor-pointer flex flex-col items-center justify-center gap-2"
                >
                  <UploadCloud className="w-8 h-8 text-[#1170a8]" />
                  <span className="text-xs font-semibold text-slate-700">
                    {selectedFile ? selectedFile.name : 'Click to select SWIFT receipt file'}
                  </span>
                  <span className="text-[10px] text-slate-400">PDF, JPG, or PNG (Max 10MB)</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !selectedFile}
              className="w-full py-3 bg-[#14305a] hover:bg-[#0c1f3d] text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <UploadCloud className="w-4 h-4" />
              <span>{loading ? 'Uploading Receipt...' : 'Submit SWIFT Deposit Slip'}</span>
            </button>
          </form>
        )}

        {/* Close Button when done */}
        {hasUploadedSlip && isVerified && (
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}