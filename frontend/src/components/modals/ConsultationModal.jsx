
import React, { useState } from 'react';
import axios from 'axios';
import { Send, X, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ConsultationModal({ isOpen, onClose, onLeadCreated }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    intendedDegree: "Bachelor's",
    preferredDiscipline: 'Engineering & Technology',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      await axios.post('/api/v1/leads', {
        ...form,
        countryOfInterest: ['Turkey']
      });

      setSuccess(true);
      if (onLeadCreated) onLeadCreated();

      setTimeout(() => {
        setSuccess(false);
        setForm({
          name: '',
          email: '',
          phone: '',
          intendedDegree: "Bachelor's",
          preferredDiscipline: 'Engineering & Technology',
          message: ''
        });
        onClose();
      }, 2000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl border border-[#e1ebf5] max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-[#1170a8] bg-[#1170a8]/10 px-2.5 py-1 rounded-full">
            Free Guidance • 100% Direct Placement
          </span>
          <h3 className="font-heading font-extrabold text-2xl text-[#14305a] mt-2">Book Free Consultation</h3>
          <p className="text-xs text-[#6b7d96] mt-1">
            Our placement counselors will contact you and sync directly with Zoho CRM Leads.
          </p>
        </div>

        {success ? (
          <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center animate-fadeIn">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-emerald-900">Inquiry Submitted Successfully!</h4>
            <p className="text-xs text-emerald-700 mt-1">
              Your inquiry has been synced to Zoho CRM Leads and assigned to a study counselor.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-heading font-bold text-[#14305a] mb-1">Your Full Name *</label>
              <input
                type="text"
                placeholder="e.g. Muhammad Ibrahim Khalil"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#e1ebf5] text-xs focus:outline-none focus:border-[#1170a8]"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-heading font-bold text-[#14305a] mb-1">Email Address *</label>
                <input
                  type="email"
                  placeholder="name@gmail.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e1ebf5] text-xs focus:outline-none focus:border-[#1170a8]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-heading font-bold text-[#14305a] mb-1">Phone / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="+90 555 123 4567"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e1ebf5] text-xs focus:outline-none focus:border-[#1170a8]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-heading font-bold text-[#14305a] mb-1">Intended Degree</label>
                <select
                  value={form.intendedDegree}
                  onChange={(e) => setForm({ ...form, intendedDegree: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e1ebf5] text-xs bg-white focus:outline-none focus:border-[#1170a8] cursor-pointer"
                >
                  <option value="Bachelor's">Bachelor's Degree</option>
                  <option value="Master's">Master's Degree</option>
                  <option value="PhD">PhD / Doctorate</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-heading font-bold text-[#14305a] mb-1">Field of Study</label>
                <input
                  type="text"
                  placeholder="e.g. Computer Science"
                  value={form.preferredDiscipline}
                  onChange={(e) => setForm({ ...form, preferredDiscipline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e1ebf5] text-xs focus:outline-none focus:border-[#1170a8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-heading font-bold text-[#14305a] mb-1">Questions / Notes</label>
              <textarea
                rows="2"
                placeholder="Tell us about your educational background..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#e1ebf5] text-xs focus:outline-none focus:border-[#1170a8] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl font-heading font-bold text-xs bg-[#14305a] hover:bg-[#0c1f3d] text-white shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <span>Syncing with Zoho CRM Leads...</span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Free Consultation Inquiry</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}