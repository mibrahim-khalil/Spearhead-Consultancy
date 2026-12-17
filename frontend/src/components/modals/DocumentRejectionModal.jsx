// File: frontend/src/components/modals/DocumentRejectionModal.jsx
import React, { useState } from 'react';
import { XCircle, X } from 'lucide-react';

export default function DocumentRejectionModal({ doc, isOpen, onClose, onConfirm, updatingId }) {
  const [reason, setReason] = useState('');

  if (!isOpen || !doc) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reason.trim()) return;
    onConfirm(doc._id, 'rejected', reason.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2 text-rose-700">
            <XCircle className="w-5 h-5" />
            <h3 className="text-base font-bold text-[#14305a]">Reject Document</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200 text-xs text-rose-900">
            <p className="font-bold">Document: {(doc.documentType || doc.type || 'Document').replace('_', ' ')}</p>
            <p className="text-[11px] text-rose-700 mt-0.5">
              The student will be prompted to re-upload this document, and the note below will sync to their Zoho Contact notes.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#14305a] mb-1">
              Reason for Rejection *
            </label>
            <textarea
              rows="3"
              required
              placeholder="e.g. Blurry photo page, expired passport, or missing transcript grades..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-[#14305a] font-medium focus:border-rose-500 outline-none resize-none"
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
              disabled={updatingId === doc._id || !reason.trim()}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs transition cursor-pointer shadow-sm disabled:opacity-50"
            >
              {updatingId === doc._id ? 'Rejecting...' : 'Reject & Notify Zoho'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}