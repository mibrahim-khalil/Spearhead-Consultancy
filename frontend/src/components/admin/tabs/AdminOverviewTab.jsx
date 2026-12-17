import React from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  Users,
  ArrowUpRight,
  Plus,
  Building2,
  GraduationCap,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

const AdminOverviewTab = ({
  applications = [],
  leads = [],
  programs = [],
  universities = [],
  onNavigateTab,
  onOpenAddProgram,
  onOpenAddUniversity
}) => {
  // Compute Dashboard Metrics
  const totalApps = applications.length;
  const pendingDocs = applications.filter((a) =>
    ['DRAFT', 'SUBMITTED', 'DOCUMENTS_UNDER_REVIEW'].includes(a.status)
  ).length;
  const pendingSwift = applications.filter(
    (a) => a.status === 'SWIFT_DEPOSIT_PAID' && !a.swiftVerified
  ).length;
  const enrolledStudents = applications.filter(
    (a) => a.status === 'ENROLLED' || a.status === 'VISA_APPROVED'
  ).length;

  const unreadLeads = leads.filter((l) => l.status === 'NEW' || !l.status).length;

  // Format Date Helper
  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    const d = new Date(dateString);
    return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
  };

  return (
    <div className="space-y-6">
      {/* ────────────────── TOP 4 METRIC STAT CARDS ────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Card 1: Total Applications (Blue) */}
        <div
          onClick={() => onNavigateTab('pipeline')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-blue-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition" />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {totalApps}
            </h3>
            <p className="text-xs font-bold text-slate-700 mt-1">Applications</p>
            <p className="text-[11px] text-slate-400">Total pipeline records</p>
          </div>
        </div>

        {/* Card 2: Pending SWIFT / Docs (Amber) */}
        <div
          onClick={() => onNavigateTab('pipeline')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-amber-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition" />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {pendingSwift + pendingDocs}
            </h3>
            <p className="text-xs font-bold text-slate-700 mt-1">Pending Action</p>
            <p className="text-[11px] text-slate-400">
              {pendingSwift} SWIFT slips • {pendingDocs} docs
            </p>
          </div>
        </div>

        {/* Card 3: Consultation Leads (Purple) */}
        <div
          onClick={() => onNavigateTab('leads')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-purple-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition" />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {leads.length}
            </h3>
            <p className="text-xs font-bold text-slate-700 mt-1">Total Leads</p>
            <p className="text-[11px] text-slate-400">{unreadLeads} uncontacted</p>
          </div>
        </div>

        {/* Card 4: Enrolled & Visa Approved (Green) */}
        <div
          onClick={() => onNavigateTab('pipeline')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-emerald-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition" />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {enrolledStudents}
            </h3>
            <p className="text-xs font-bold text-slate-700 mt-1">Enrolled / Placed</p>
            <p className="text-[11px] text-slate-400">Successful students</p>
          </div>
        </div>
      </div>

      {/* ────────────────── RECENT LEADS & APPLICANTS CARD ────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Inquiries</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Latest consultation leads synced directly from public site & Zoho CRM
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('leads')}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            View all
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {leads.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              No recent leads captured yet.
            </div>
          ) : (
            leads.slice(0, 5).map((lead) => {
              const initial = (lead.fullName || lead.name || 'L')
                .charAt(0)
                .toUpperCase();
              return (
                <div
                  key={lead._id || lead.id}
                  className="p-4 sm:px-6 flex items-center justify-between hover:bg-slate-50/70 transition"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs shrink-0">
                      {initial}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {lead.fullName || lead.name || 'Prospective Student'}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {lead.email}
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:block text-xs text-slate-600 truncate max-w-xs">
                    {lead.degreeTarget
                      ? `Interest: ${lead.degreeTarget} in Turkey`
                      : lead.message || 'General Inquiry'}
                  </div>

                  <div className="text-[11px] font-mono text-slate-400">
                    {formatDate(lead.createdAt)}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ────────────────── QUICK ACTIONS ────────────────── */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Quick Actions</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Jump straight into managing catalog offerings and admissions
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onOpenAddProgram}
            className="px-4 py-2 bg-[#0F1E36] hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition"
          >
            <Plus className="w-3.5 h-3.5 text-blue-400" />
            Add Program
          </button>
          <button
            onClick={onOpenAddUniversity}
            className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition flex items-center gap-2"
          >
            <Building2 className="w-3.5 h-3.5 text-slate-500" />
            Add University
          </button>
          <button
            onClick={() => onNavigateTab('leads')}
            className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition flex items-center gap-2"
          >
            <Users className="w-3.5 h-3.5 text-slate-500" />
            View Leads
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewTab;