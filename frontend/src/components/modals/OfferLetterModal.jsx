// File: frontend/src/components/modals/OfferLetterModal.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { Award, X } from 'lucide-react';

export default function OfferLetterModal({ app, isOpen, onClose, onSuccess }) {
  const [offerFile, setOfferFile] = useState(null);
  const [scholarshipPercent, setScholarshipPercent] = useState(app?.scholarshipPercentage?.toString() || '0');
  const [offerRemarks, setOfferRemarks] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !app) return null;

  const applicant = app.studentId || app.student;
  const program = app.programId || app.program;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!offerFile && !app.offerLetterUrl) {
      setError('Please select an official offer letter file (PDF/DOC).');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const token =
        localStorage.getItem('spearhead_token') ||
        localStorage.getItem('token') ||
        localStorage.getItem('spearhead_auth_token') ||
        '';

      const formData = new FormData();
      if (offerFile) {
        formData.append('offerLetter', offerFile);
      }
      formData.append('scholarshipPercentage', scholarshipPercent);
      formData.append('remarks', offerRemarks);

      await axios.post(
        `/api/v1/applications/${app._id}/offer-letter`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        }
      );

      onSuccess(`Official Offer Letter attached, ${scholarshipPercent}% scholarship recorded, and Deal stage updated to Conditional Offer in Zoho CRM!`);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload offer letter.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2 text-purple-700">
            <Award className="w-5 h-5" />
            <h3 className="text-base font-bold text-[#14305a]">Issue Official Offer Letter</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-3 bg-purple-50 rounded-2xl border border-purple-200 text-xs text-purple-900">
            <p className="font-bold">
              Applicant: {applicant?.fullName || applicant?.name || 'Student'}
            </p>
            <p className="text-[11px] text-purple-700 mt-0.5">
              Program: {program?.name}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#14305a] mb-1">
              Upload Official University Offer Letter (PDF / DOC) *
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setOfferFile(e.target.files[0])}
              className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 cursor-pointer border border-slate-200 rounded-xl p-1 bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#14305a] mb-1">
                Tuition Scholarship (%)
              </label>
              <select
                value={scholarshipPercent}
                onChange={(e) => setScholarshipPercent(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-purple-600 outline-none cursor-pointer"
              >
                <option value="0">0% (Standard Tuition)</option>
                <option value="25">25% Merit Scholarship</option>
                <option value="50">50% Half Scholarship</option>
                <option value="75">75% High Merit</option>
                <option value="100">100% Full Tuition Waiver</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14305a] mb-1">
                Automatic Stage Sync
              </label>
              <div className="px-3.5 py-2.5 bg-slate-100 rounded-xl text-xs text-slate-600 font-semibold border border-slate-200">
                Conditional Offer (Zoho Deal)
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#14305a] mb-1">
              Admissions Remarks / Special Conditions
            </label>
            <textarea
              rows="2"
              placeholder="e.g. Minimum deposit payment deadline within 14 calendar days..."
              value={offerRemarks}
              onChange={(e) => setOfferRemarks(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-[#14305a] font-medium focus:border-purple-600 outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-xs transition cursor-pointer shadow-sm disabled:opacity-50"
            >
              {submitting ? 'Uploading & Syncing...' : 'Upload Offer & Sync to Zoho'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}