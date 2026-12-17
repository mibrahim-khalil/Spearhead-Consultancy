import React, { useState } from 'react';
import axios from 'axios';
import { Building2, X } from 'lucide-react';

export default function AddUniversityModal({ isOpen, onClose, onSuccess, getAuthHeaders }) {
  const [form, setForm] = useState({
    name: '',
    city: 'Istanbul',
    type: 'Foundation',
    websiteUrl: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const config = getAuthHeaders();
      await axios.post('/api/v1/catalog/universities', form, config);
      onSuccess(`University "${form.name}" registered and synced to Zoho CRM Partner Organizations!`);
      setForm({ name: '', city: 'Istanbul', type: 'Foundation', websiteUrl: '', description: '' });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create university.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-[#14305a]">Add Partner University</h3>
            <p className="text-xs text-slate-500">Syncs directly to Zoho CRM Partner Organizations (Accounts)</p>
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
          <div>
            <label className="block text-xs font-bold text-[#14305a] mb-1">University Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Sabancı University"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#14305a] mb-1">City</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#14305a] mb-1">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none cursor-pointer"
              >
                <option value="Foundation">Foundation (Private)</option>
                <option value="Public">Public State</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#14305a] mb-1">Website URL</label>
            <input
              type="url"
              placeholder="https://www.sabanciuniv.edu"
              value={form.websiteUrl}
              onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#14305a] mb-1">Description</label>
            <textarea
              rows="3"
              placeholder="Key rankings, campuses, and specializations..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none resize-none"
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
              className="px-5 py-2.5 rounded-xl bg-[#f5b73b] hover:bg-amber-400 text-[#14305a] font-extrabold text-xs transition cursor-pointer shadow-sm disabled:opacity-50"
            >
              {submitting ? 'Syncing to Zoho...' : 'Create & Sync to Zoho'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}