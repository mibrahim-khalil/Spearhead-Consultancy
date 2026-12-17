import React, { useState } from 'react';
import axios from 'axios';
import {
  Plane,
  UploadCloud,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Calendar,
  Building,
  FileCheck,
  X,
} from 'lucide-react';

export default function VisaActionModal({
  app,
  isOpen,
  onClose,
  onSuccess,
}) {
  const [activeTab, setActiveTab] = useState('outcome'); // 'applied' | 'outcome'
  const [visaAppliedDate, setVisaAppliedDate] = useState('');
  const [visaReferenceNumber, setVisaReferenceNumber] = useState(app?.visaReferenceNumber || '');
  const [visaConsulate, setVisaConsulate] = useState(app?.visaConsulate || 'Turkish Embassy / Consulate');

  // Outcome states
  const [outcome, setOutcome] = useState('Approved'); // 'Approved' | 'Rejected'
  const [outcomeFile, setOutcomeFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen || !app) return null;

  const getAuthHeaders = () => {
    const token =
      localStorage.getItem('spearhead_token') ||
      localStorage.getItem('token') ||
      '';
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  };

  // Submit Visa Applied Details (Step 6)
  const handleVisaAppliedSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const config = getAuthHeaders();
      await axios.post(
        `/api/v1/applications/${app._id}/visa-applied`,
        {
          visaAppliedDate: visaAppliedDate || new Date(),
          visaReferenceNumber,
          visaConsulate,
        },
        config
      );

      if (onSuccess) {
        onSuccess('Visa application details recorded and synced to Zoho!');
      }
      onClose();
    } catch (err) {
      console.error('Visa applied error:', err);
      setErrorMsg(err.response?.data?.message || 'Failed to record visa application.');
    } finally {
      setLoading(false);
    }
  };

  // Submit Visa Outcome Decision (Step 7: Approved vs Rejected)
  const handleVisaOutcomeSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const token =
        localStorage.getItem('spearhead_token') ||
        localStorage.getItem('token') ||
        '';

      const formData = new FormData();
      formData.append('outcome', outcome);
      if (outcomeFile) {
        formData.append('document', outcomeFile);
      }

      await axios.post(
        `/api/v1/applications/${app._id}/visa-outcome`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        }
      );

      if (onSuccess) {
        onSuccess(
          outcome === 'Approved'
            ? 'Visa Approved! Visa copy recorded. Ready for University Registration.'
            : 'Visa Refusal recorded. 30-Day University Refund SLA timeline activated.'
        );
      }
      onClose();
    } catch (err) {
      console.error('Visa outcome error:', err);
      setErrorMsg(err.response?.data?.message || 'Failed to record visa outcome.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#1170a8] flex items-center justify-center shadow-sm">
            <Plane className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1170a8]">
              Step 6 & 7 of Workflow
            </span>
            <h3 className="text-xl font-extrabold text-[#14305a] font-heading">
              Student Visa Processing
            </h3>
          </div>
        </div>

        {/* Sub-Tabs: Visa Lodged vs Visa Outcome */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('outcome')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === 'outcome'
                ? 'bg-white text-[#14305a] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Record Visa Outcome (Approve / Reject)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('applied')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === 'applied'
                ? 'bg-white text-[#14305a] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lodge Visa Info
          </button>
        </div>

        {errorMsg && (
          <div className="p-3.5 mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* View 1: Record Visa Outcome (Step 7) */}
        {activeTab === 'outcome' ? (
          <form onSubmit={handleVisaOutcomeSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Select Embassy Visa Decision:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setOutcome('Approved')}
                  className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                    outcome === 'Approved'
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-800 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Approved</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOutcome('Rejected')}
                  className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                    outcome === 'Rejected'
                      ? 'bg-rose-50 border-rose-400 text-rose-800 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <XCircle className="w-4 h-4 text-rose-600" />
                  <span>Rejected</span>
                </button>
              </div>
            </div>

            {/* Outcome Guidance */}
            <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
              outcome === 'Approved'
                ? 'bg-emerald-50/60 border-emerald-200 text-emerald-800'
                : 'bg-rose-50/60 border-rose-200 text-rose-800'
            }`}>
              {outcome === 'Approved' ? (
                <p>
                  <strong>Approval Path:</strong> Attach student's approved e-Visa or embassy passport stamp. The student will then be ready to register at the university.
                </p>
              ) : (
                <p>
                  <strong>Refusal Path:</strong> Attach embassy refusal letter. This will activate the <strong>30-day university tuition refund timeline (SLA)</strong>.
                </p>
              )}
            </div>

            {/* File Upload for Visa / Rejection letter */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {outcome === 'Approved' ? 'Upload Visa Copy (PDF/Image)' : 'Upload Official Embassy Refusal Notice (PDF/Image)'}
              </label>
              <div className="border-2 border-dashed border-slate-300 hover:border-[#1170a8] rounded-2xl p-4 text-center transition bg-slate-50/50">
                <input
                  type="file"
                  id="visa-outcome-file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={(e) => setOutcomeFile(e.target.files[0])}
                  className="hidden"
                />
                <label
                  htmlFor="visa-outcome-file"
                  className="cursor-pointer flex flex-col items-center justify-center gap-1.5"
                >
                  <UploadCloud className="w-7 h-7 text-[#1170a8]" />
                  <span className="text-xs font-semibold text-slate-700">
                    {outcomeFile ? outcomeFile.name : 'Select file to attach'}
                  </span>
                  <span className="text-[10px] text-slate-400">PDF, JPG, or PNG (Max 10MB)</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${
                outcome === 'Approved' ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-rose-700 hover:bg-rose-800'
              }`}
            >
              <FileCheck className="w-4 h-4" />
              <span>{loading ? 'Recording Outcome...' : `Confirm Visa ${outcome}`}</span>
            </button>
          </form>
        ) : (
          /* View 2: Record Visa Lodged Info (Step 6) */
          <form onSubmit={handleVisaAppliedSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-[#1170a8]" />
                <span>Embassy / Consulate Location</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Turkish Embassy Islamabad / Istanbul Visa Center"
                value={visaConsulate}
                onChange={(e) => setVisaConsulate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-[#1170a8]" />
                <span>Visa Tracking / Reference Number</span>
              </label>
              <input
                type="text"
                placeholder="e.g. TR-VISA-984210"
                value={visaReferenceNumber}
                onChange={(e) => setVisaReferenceNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50 font-medium font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#1170a8]" />
                <span>Appointment / Lodged Date</span>
              </label>
              <input
                type="date"
                value={visaAppliedDate}
                onChange={(e) => setVisaAppliedDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50 font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#14305a] hover:bg-[#0c1f3d] text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{loading ? 'Saving...' : 'Save Visa Application Info'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}