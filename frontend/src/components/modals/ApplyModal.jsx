import React, { useState } from 'react';
import axios from 'axios';
import { 
  X, 
  GraduationCap, 
  Building2, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  Send, 
  UserCheck, 
  Lock 
} from 'lucide-react';

export default function ApplyModal({
  isOpen,
  onClose,
  program,
  user,
  onSuccess,
  onOpenAuth,
}) {
  // Resiliently detect active authenticated user
  const activeUser =
    user ||
    (() => {
      try {
        const stored = localStorage.getItem('spearhead_user');
        return stored ? JSON.parse(stored) : null;
      } catch {
        return null;
      }
    })();

  const token = localStorage.getItem('spearhead_token');
  const isLoggedIn = Boolean(activeUser || token);

  const [intake, setIntake] = useState('Fall 2025');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen || !program) return null;

  const uniName =
    program.university?.name ||
    program.universityId?.name ||
    'Turkish Partner University';

  const uniCity =
    program.university?.city ||
    program.universityId?.city ||
    'Turkey';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      if (onOpenAuth) onOpenAuth('signin');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const payload = {
        programId: program._id,
        universityId:
          program.universityId?._id ||
          program.universityId ||
          program.university?._id ||
          program.university,
        intake: intake,
        notes: notes,
      };

      const res = await axios.post('/api/v1/applications', payload, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      setSuccessMsg(
        'Application submitted successfully! Your case is now open in Zoho CRM.'
      );

      setTimeout(() => {
        if (onSuccess) onSuccess(res.data?.data || res.data?.application);
        onClose();
      }, 1200);
    } catch (err) {
      console.error('Application submission error:', err);
      setErrorMsg(
        err.response?.data?.message ||
          'Failed to submit application. Please verify your connection.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Top Banner */}
        <div className="bg-[#14305a] text-white p-6 pt-7">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-[#f5b73b] mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ONLINE UNIVERSITY ADMISSION (UR-ST-11)</span>
          </div>

          <h3 className="text-xl font-bold font-heading text-white">
            Apply to {program.name}
          </h3>

          <div className="flex items-center gap-2 text-xs text-white/80 mt-1.5">
            <Building2 className="w-4 h-4 text-sky-300" />
            <span>
              {uniName} • {uniCity}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Active Logged In Student Indicator */}
          {isLoggedIn ? (
            <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-[#1170a8] font-bold">
                <UserCheck className="w-4 h-4" />
                <span>
                  Applying as: {activeUser?.name || 'Logged-in Student'}
                </span>
              </div>
              <span className="text-[10px] uppercase font-extrabold bg-[#1170a8] text-white px-2 py-0.5 rounded-md">
                Verified
              </span>
            </div>
          ) : (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2 text-xs text-amber-800">
              <Lock className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>Please sign in to submit your university application.</span>
            </div>
          )}

          {/* Feedback messages */}
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Intake Selection */}
          <div>
            <label className="block text-xs font-bold text-[#14305a] mb-1">
              Select Intake *
            </label>
            <div className="relative">
              <select
                value={intake}
                onChange={(e) => setIntake(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50"
              >
                <option value="Fall 2025">Fall 2025 (Starts September/October)</option>
                <option value="Spring 2026">Spring 2026 (Starts February)</option>
                <option value="Fall 2026">Fall 2026</option>
              </select>
            </div>
          </div>

          {/* Personal Statement / Notes */}
          <div>
            <label className="block text-xs font-bold text-[#14305a] mb-1">
              Personal Statement / Additional Notes (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell our admission counselors about your previous GPA, test scores, or program preferences..."
              className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50 placeholder-slate-400"
            />
          </div>

          {/* Placement Notice */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-500 leading-relaxed">
            Submitting this application creates your placement file in our system and opens a live deal in Zoho CRM's <strong>Student Placement</strong> pipeline.
          </div>

          {/* Action Button */}
          {isLoggedIn ? (
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#14305a] hover:bg-[#0c1f3d] text-white font-bold text-xs tracking-wide transition shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center justify-center gap-2 active:scale-[0.99]"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>{loading ? 'Opening Placement Deal...' : 'Submit Application (Sync to Zoho)'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                if (onOpenAuth) onOpenAuth('signin');
              }}
              className="w-full py-3.5 rounded-xl bg-[#14305a] hover:bg-[#0c1f3d] text-white font-bold text-xs tracking-wide transition shadow-lg"
            >
              Sign In to Apply
            </button>
          )}
        </form>
      </div>
    </div>
  );
}