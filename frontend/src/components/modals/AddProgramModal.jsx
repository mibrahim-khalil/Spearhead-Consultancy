import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

export default function AddProgramModal({ isOpen, onClose, onSuccess, universities, getAuthHeaders }) {
  const [form, setForm] = useState({
    name: '',
    universityId: '',
    degree: 'Bachelor',
    discipline: 'Engineering',
    language: 'English',
    tuitionFee: 4500,
    intakeName: 'Fall 2025',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (universities && universities.length > 0 && !form.universityId) {
      setForm((prev) => ({ ...prev, universityId: universities[0]._id }));
    }
  }, [universities]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const config = getAuthHeaders();
      await axios.post('/api/v1/catalog/programs', form, config);
      onSuccess(`Academic Program "${form.name}" created successfully!`);
      setForm({
        name: '',
        universityId: universities[0]?._id || '',
        degree: 'Bachelor',
        discipline: 'Engineering',
        language: 'English',
        tuitionFee: 4500,
        intakeName: 'Fall 2025',
      });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create program.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-[#14305a]">Add Academic Program</h3>
            <p className="text-xs text-slate-500">Degree will be available for student discovery and applications</p>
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
            <label className="block text-xs font-bold text-[#14305a] mb-1">Program Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Artificial Intelligence & Data Science (BS)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#14305a] mb-1">University *</label>
            <select
              required
              value={form.universityId}
              onChange={(e) => setForm({ ...form, universityId: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none cursor-pointer"
            >
              {universities.map((uni) => (
                <option key={uni._id} value={uni._id}>
                  {uni.name} ({uni.city})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#14305a] mb-1">Degree Level</label>
              <select
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none cursor-pointer"
              >
                <option value="Bachelor">Bachelor (BS/BA)</option>
                <option value="Master">Master (MS/MA)</option>
                <option value="PhD">Doctorate (PhD)</option>
                <option value="Associate">Associate Degree</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14305a] mb-1">Study Discipline</label>
              <select
                value={form.discipline}
                onChange={(e) => setForm({ ...form, discipline: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none cursor-pointer"
              >
                <option value="Engineering">Engineering</option>
                <option value="Medicine & Health">Medicine & Health</option>
                <option value="Business & Management">Business & Management</option>
                <option value="Computer Science & IT">Computer Science & IT</option>
                <option value="Social Sciences & Humanities">Social Sciences & Humanities</option>
                <option value="Architecture & Design">Architecture & Design</option>
                <option value="Natural Sciences">Natural Sciences</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#14305a] mb-1">Tuition (USD/yr)</label>
              <input
                type="number"
                min="0"
                step="100"
                value={form.tuitionFee}
                onChange={(e) => setForm({ ...form, tuitionFee: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14305a] mb-1">Language</label>
              <select
                value={form.language}
                onChange={(e) => setForm({ ...form, language: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none cursor-pointer"
              >
                <option value="English">English</option>
                <option value="Turkish">Turkish</option>
                <option value="Bilingual">Bilingual</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14305a] mb-1">Intake</label>
              <input
                type="text"
                value={form.intakeName}
                onChange={(e) => setForm({ ...form, intakeName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-[#14305a] font-medium focus:border-[#1170a8] outline-none"
              />
            </div>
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
              className="px-5 py-2.5 rounded-xl bg-[#1170a8] hover:bg-sky-600 text-white font-extrabold text-xs transition cursor-pointer shadow-sm disabled:opacity-50"
            >
              {submitting ? 'Creating...' : 'Create Program'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}