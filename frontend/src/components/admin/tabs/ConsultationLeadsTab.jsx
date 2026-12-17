// Exact file location: frontend/src/components/admin/tabs/ConsultationLeadsTab.jsx

import React from 'react';
import { Mail, Phone, Eye, FileDown } from 'lucide-react';
import { exportLeadPdf, exportLeadsPdf } from '../../../utils/exportLeadPdf';

const STATUS_STYLES = {
  New: 'bg-sky-50 text-sky-700 border-sky-200',
  Contacted: 'bg-amber-50 text-amber-700 border-amber-200',
  Qualified: 'bg-violet-50 text-violet-700 border-violet-200',
  Converted: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Closed: 'bg-slate-100 text-slate-600 border-slate-200'
};

export default function ConsultationLeadsTab({ leads, onSelectLead }) {
  const list = leads || [];

  const handleExportAll = () => {
    try {
      exportLeadsPdf(list);
    } catch (err) {
      console.error('PDF export failed:', err);
    }
  };

  const handleExportOne = (e, lead) => {
    e.stopPropagation();
    try {
      exportLeadPdf(lead);
    } catch (err) {
      console.error('PDF export failed:', err);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#14305a] font-heading">
            Enrollment Forms & Consultation Inquiries (Synced to Zoho Leads)
          </h2>
          <p className="text-xs text-slate-500">
            Submissions from the public website. <strong className="text-[#1170a8]">Click any row or 'View' to open full details, or use 'PDF' to export the student form.</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold px-3 py-1 bg-sky-50 text-[#1170a8] rounded-full whitespace-nowrap">
            {list.length} Leads Captured
          </span>
          <button
            onClick={handleExportAll}
            disabled={!list.length}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#14305a] hover:bg-[#0c1f3d] text-white text-xs font-bold shadow-sm transition disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            <FileDown className="w-3.5 h-3.5" />
            Export All (PDF)
          </button>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="p-12 text-center text-slate-400 text-xs">
          No enrollment forms or consultation leads submitted yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200">
                <th className="py-3 px-6">Reference</th>
                <th className="py-3 px-6">Lead Name</th>
                <th className="py-3 px-6">Contact Info</th>
                <th className="py-3 px-6">Study Preferences</th>
                <th className="py-3 px-6">Zoho Lead ID</th>
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {list.map((lead) => {
                const leadName = lead.fullName || lead.name || 'Anonymous Lead';
                const phone = lead.phone || '';
                const levels =
                  Array.isArray(lead.studyLevels) && lead.studyLevels.length
                    ? lead.studyLevels.join(', ')
                    : lead.intendedDegree || "Bachelor's";
                const field = lead.intendedFieldOfStudy || lead.preferredDiscipline || '—';
                const status = lead.status || 'New';

                return (
                  <tr
                    key={lead._id}
                    onClick={() => onSelectLead(lead)}
                    className="hover:bg-sky-50/50 transition cursor-pointer group"
                    title="Click to view full details"
                  >
                    <td className="py-4 px-6">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {lead.referenceNo || `LEAD-${String(lead._id).slice(-6).toUpperCase()}`}
                      </span>
                      <p className="mt-1">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            STATUS_STYLES[status] || STATUS_STYLES.New
                          }`}
                        >
                          {status}
                        </span>
                      </p>
                    </td>

                    <td className="py-4 px-6">
                      <p className="font-bold text-[#14305a] group-hover:text-[#1170a8] transition-colors flex items-center gap-1.5">
                        <span>{leadName}</span>
                        <Eye className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#1170a8] transition-opacity" />
                      </p>
                      {lead.formType === 'enrollment' && (
                        <p className="text-[10px] text-[#1170a8] font-semibold mt-0.5">Enrollment Form</p>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      <p className="text-slate-700 flex items-center gap-1.5">
                        <Mail className="w-3 h-3 text-slate-400" />
                        <span>{lead.email}</span>
                      </p>
                      {phone ? (
                        <p className="text-slate-500 flex items-center gap-1.5 mt-0.5">
                          <Phone className="w-3 h-3 text-slate-400" />
                          <span>{phone}</span>
                        </p>
                      ) : (
                        <p className="text-slate-400 text-[10px] mt-0.5">No phone provided</p>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      <span className="font-semibold text-slate-800">{levels}</span>
                      <p className="text-[11px] text-slate-400">{field}</p>
                    </td>

                    <td className="py-4 px-6">
                      {lead.zohoLeadId ? (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          #{String(lead.zohoLeadId).slice(-6)}
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          Local DB
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-6 text-slate-400">
                      {lead.createdAt ? new Date(lead.createdAt).toLocaleDateString('en-GB') : 'Recent'}
                    </td>

                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectLead(lead);
                          }}
                          className="px-3 py-1 rounded-xl bg-sky-50 group-hover:bg-[#1170a8] text-[#1170a8] group-hover:text-white font-bold text-[11px] transition-all border border-sky-100 flex items-center gap-1 cursor-pointer shadow-2xs"
                        >
                          <Eye className="w-3 h-3" />
                          <span>View</span>
                        </button>
                        <button
                          onClick={(e) => handleExportOne(e, lead)}
                          className="px-3 py-1 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-[11px] transition border border-slate-200 flex items-center gap-1 cursor-pointer shadow-2xs"
                        >
                          <FileDown className="w-3 h-3" />
                          <span>PDF</span>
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
