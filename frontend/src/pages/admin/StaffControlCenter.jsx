// Exact file location: frontend/src/pages/admin/StaffControlCenter.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LayoutDashboard,
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Users,
  BookOpen,
  ArrowUpRight,
  Plus,
  Building2,
  Clock,
  Menu,
  X,
  ChevronDown,
  LogOut,
  GraduationCap
} from 'lucide-react';


// Sub-components: Tab Sections
import CatalogManagerTab from '../../components/admin/tabs/CatalogManagerTab';
import ApplicationsPipelineTab from '../../components/admin/tabs/ApplicationsPipelineTab';
import DocumentVerificationTab from '../../components/admin/tabs/DocumentVerificationTab';
import ConsultationLeadsTab from '../../components/admin/tabs/ConsultationLeadsTab';


// Sub-components: Modals
import LeadDetailModal from '../../components/modals/LeadDetailModal';
import AddUniversityModal from '../../components/modals/AddUniversityModal';
import AddProgramModal from '../../components/modals/AddProgramModal';
import OfferLetterModal from '../../components/modals/OfferLetterModal';
import DocumentRejectionModal from '../../components/modals/DocumentRejectionModal';
import SwiftUploadModal from '../../components/modals/SwiftUploadModal';
import VisaActionModal from '../../components/modals/VisaActionModal';
import RefundTrackingModal from '../../components/modals/RefundTrackingModal';


export default function StaffControlCenter({ user, currentUser }) {
  const activeUser =
    user ||
    currentUser ||
    (() => {
      try {
        const s = localStorage.getItem('spearhead_user') || localStorage.getItem('user');
        return s ? JSON.parse(s) : null;
      } catch {
        return null;
      }
    })();


  const [activeTab, setActiveTab] = useState('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);


  // Data states
  const [applications, setApplications] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [leads, setLeads] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [universities, setUniversities] = useState([]);


  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [updatingId, setUpdatingId] = useState(null);


  // Modal control states
  const [showUniModal, setShowUniModal] = useState(false);
  const [showProgModal, setShowProgModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showSwiftModal, setShowSwiftModal] = useState(false);
  const [showVisaModal, setShowVisaModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);


  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);


  const getAuthHeaders = () => {
    const token =
      localStorage.getItem('spearhead_token') ||
      localStorage.getItem('token') ||
      '';
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  };


  const extractArray = (res, ...keys) => {
    if (!res || !res.data) return [];
    if (Array.isArray(res.data)) return res.data;
    if (Array.isArray(res.data?.data)) return res.data.data;
    for (const k of keys) {
      if (Array.isArray(res.data?.[k])) return res.data[k];
    }
    return [];
  };


  const fetchStaffData = async () => {
    setLoading(true);
    const config = getAuthHeaders();


    try {
      const [appsRes, docsRes, leadsRes, progsRes, unisRes] = await Promise.allSettled([
        axios.get('/api/v1/applications', config),
        axios.get('/api/v1/documents', config),
        axios.get('/api/v1/leads', config),
        axios.get('/api/v1/catalog/programs', config),
        axios.get('/api/v1/catalog/universities', config),
      ]);


      if (appsRes.status === 'fulfilled') setApplications(extractArray(appsRes.value, 'applications', 'data'));
      if (docsRes.status === 'fulfilled') setDocuments(extractArray(docsRes.value, 'documents', 'data'));
      if (leadsRes.status === 'fulfilled') setLeads(extractArray(leadsRes.value, 'leads', 'inquiries', 'data'));
      if (progsRes.status === 'fulfilled') setPrograms(extractArray(progsRes.value, 'programs', 'data'));
      if (unisRes.status === 'fulfilled') setUniversities(extractArray(unisRes.value, 'universities', 'data'));
    } catch (err) {
      console.error('Staff data loading error:', err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchStaffData();
  }, []);


  const handleLogout = () => {
    localStorage.removeItem('spearhead_token');
    localStorage.removeItem('token');
    localStorage.removeItem('spearhead_user');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };


  // Application Stage Transition
  const handleStageChange = async (appId, newStage) => {
    setUpdatingId(appId);
    setStatusMsg({ type: '', text: '' });
    try {
      const config = getAuthHeaders();
      await axios.put(`/api/v1/applications/${appId}/stage`, { stage: newStage }, config);
      setApplications((prev) =>
        prev.map((app) => (app._id === appId ? { ...app, currentStage: newStage, stage: newStage } : app))
      );
      setStatusMsg({
        type: 'success',
        text: `Application moved to "${newStage}". Live stage synchronized to Zoho CRM!`,
      });
    } catch (err) {
      console.error('Failed to update stage:', err);
      setStatusMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update application stage.',
      });
    } finally {
      setUpdatingId(null);
    }
  };


  // Fast Campus Registration (Enroll)
  const handleEnrollStudent = async (appId) => {
    setUpdatingId(appId);
    setStatusMsg({ type: '', text: '' });
    try {
      const config = getAuthHeaders();
      await axios.put(`/api/v1/applications/${appId}/enroll`, {}, config);
      setStatusMsg({
        type: 'success',
        text: 'Student enrolled and registered at university campus! Deal Won in Zoho CRM.',
      });
      fetchStaffData();
    } catch (err) {
      console.error('Enroll error:', err);
      setStatusMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to register student.',
      });
    } finally {
      setUpdatingId(null);
    }
  };


  // Document Verification (Approve / Reject)
  const handleDocStatus = async (docId, newStatus, reason = '') => {
    setUpdatingId(docId);
    setStatusMsg({ type: '', text: '' });
    try {
      const config = getAuthHeaders();
      const payload = {
        status: newStatus,
        remarks: reason || `Document ${newStatus} by ${activeUser?.name || 'Staff'}`,
        rejectionReason: reason || '',
      };
      await axios.put(`/api/v1/documents/${docId}/status`, payload, config);


      setDocuments((prev) =>
        prev.map((d) =>
          d._id === docId
            ? {
                ...d,
                status: newStatus,
                verificationStatus: newStatus,
                rejectionReason: reason || '',
                remarks: payload.remarks,
              }
            : d
        )
      );


      setStatusMsg({
        type: 'success',
        text: `Document status updated to "${newStatus.toUpperCase()}" and synced to Zoho Notes!`,
      });
      setShowRejectModal(false);
      setSelectedDoc(null);
    } catch (err) {
      console.error('Failed to update document status:', err);
      setStatusMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update document status.',
      });
    } finally {
      setUpdatingId(null);
    }
  };


  // Compute Metrics for Dashboard Overview Tab
  const pendingDocs = documents.filter((d) => d.status === 'pending' || d.verificationStatus === 'pending').length;
  const pendingSwift = applications.filter((a) => (a.currentStage === 'SWIFT_DEPOSIT_PAID' || a.stage === 'SWIFT_DEPOSIT_PAID') && !a.swiftVerified).length;
  const enrolledCount = applications.filter((a) => ['ENROLLED', 'VISA_APPROVED'].includes(a.currentStage || a.stage)).length;


  const getInitials = (name) => {
    if (!name) return 'ST';
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  };


  const navSections = [
    {
      label: 'OVERVIEW',
      items: [{ id: 'overview', name: 'Dashboard', icon: LayoutDashboard }]
    },
    {
      label: 'ADMISSIONS PIPELINE',
      items: [
        { id: 'applications', name: 'Applications', icon: FileText, badge: applications.length },
        { id: 'documents', name: 'Document Approvals', icon: ShieldCheck, badge: pendingDocs }
      ]
    },
    {
      label: 'CATALOG & PARTNERS',
      items: [
        { id: 'catalog', name: 'Catalog Manager', icon: BookOpen, badge: programs.length }
      ]
    },
    {
      label: 'COMMUNICATION',
      items: [
        { id: 'leads', name: 'Consultation Leads', icon: Users, badge: leads.length }
      ]
    }
  ];


  const getPageTitle = () => {
    switch (activeTab) {
      case 'overview': return { title: 'Dashboard', sub: 'Overview of your admissions pipeline at a glance' };
      case 'applications': return { title: 'Applications Pipeline', sub: 'Manage student placement lifecycle & CRM stages' };
      case 'documents': return { title: 'Document Approvals', sub: 'Review and approve applicant academic records' };
      case 'catalog': return { title: 'Catalog Manager', sub: 'Manage Turkish partner universities and academic programs' };
      case 'leads': return { title: 'Consultation Leads', sub: 'Prospective student inquiries synced with Zoho CRM' };
      default: return { title: 'Admin Console', sub: 'Spearhead Admissions Management' };
    }
  };


  const pageMeta = getPageTitle();


  return (
    <div
      className="min-h-screen w-full bg-[#F8FAFC] flex antialiased text-slate-800"
      style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}


      {/* ────────────────── DARK NAVY SIDEBAR (MATCHES STUDENT PORTAL) ────────────────── */}
      <aside
        className={`fixed lg:sticky top-0 lg:h-screen bottom-0 left-0 z-50 w-[260px] shrink-0 bg-[#0B1E34] text-white flex flex-col transition-transform duration-300 ease-in-out ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Logo Presentation */}
        <div className="px-5 py-5 flex items-center justify-between border-b border-white/[0.08]">
          <div className="flex items-center gap-3 select-none min-w-0">
            <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shrink-0 p-1.5 shadow-sm border border-white/10">
              <img
                src="/spearhead-logo.png"
                alt="Spearhead"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div className="min-w-0">
              <p className="text-[16px] font-black tracking-wide text-white leading-none truncate">SPEARHEAD</p>
              <p className="text-[9px] font-bold tracking-[0.2em] text-[#7E9AB2] mt-1.5 uppercase leading-none truncate">
                ADMIN CONSOLE
              </p>
            </div>
          </div>
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>


        {/* Sidebar Nav Items */}
        <div className="flex-1 overflow-y-auto px-3.5 py-5 space-y-6">
          {navSections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1">
              {section.label && (
                <p className="px-3 text-[11px] font-bold tracking-[0.12em] text-[#627D99] uppercase mb-2">
                  {section.label}
                </p>
              )}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[14px] transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#163050] border border-white/10 text-white font-semibold shadow-xs'
                          : 'text-[#9BB1C6] hover:bg-white/[0.06] hover:text-white font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`w-[18px] h-[18px] ${isActive ? 'text-white' : 'text-[#7D98B3]'}`}
                          strokeWidth={1.8}
                        />
                        <span>{item.name}</span>
                      </div>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                            isActive ? 'bg-white text-[#0B1E34]' : 'bg-white/10 text-[#A8C2DC]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>


        {/* Bottom Sidebar Status */}
        <div className="px-5 py-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[12px] font-medium text-[#9BB1C6]">Zoho CRM Sync Live</span>
          </div>
          <span className="text-[11px] text-[#627D99] font-mono">v2.4</span>
        </div>
      </aside>


      {/* ────────────────── MAIN CONTENT WORKSPACE ────────────────── */}
      <div className="flex-1 w-full min-w-0 flex flex-col overflow-y-auto">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-slate-200/80 px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                {pageMeta.title}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                {pageMeta.sub}
              </p>
            </div>
          </div>


          <div className="flex items-center gap-3">
            <button
              onClick={fetchStaffData}
              disabled={loading}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>


            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-3 p-1.5 pl-2 pr-3 bg-slate-50 hover:bg-slate-100 rounded-full border border-slate-200/80 transition shadow-2xs cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs ring-2 ring-white">
                  {getInitials(activeUser?.fullName || activeUser?.name || 'Staff')}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-slate-800 leading-tight">
                    {activeUser?.fullName || activeUser?.name || 'Staff Member'}
                  </p>
                  <p className="text-[10px] font-semibold text-slate-500 capitalize leading-tight">
                    {activeUser?.role || 'Admin'}
                  </p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>


              {profileDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-fadeIn">
                    <div className="px-3 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">{activeUser?.fullName || activeUser?.name || 'Admin User'}</p>
                      <p className="text-[11px] text-slate-500 truncate">{activeUser?.email || 'admin@spearhead.com'}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2 mt-1 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5 text-red-500" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>


        {/* Global Toast */}
        <div className="p-6 lg:p-8 space-y-6">
          {statusMsg.text && (
            <div
              className={`p-4 rounded-2xl border text-xs font-semibold flex items-center justify-between ${
                statusMsg.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              <div className="flex items-center gap-2">
                {statusMsg.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                )}
                <span>{statusMsg.text}</span>
              </div>
              <button
                onClick={() => setStatusMsg({ type: '', text: '' })}
                className="text-slate-400 hover:text-slate-600 cursor-pointer font-bold"
              >
                ✕
              </button>
            </div>
          )}


          {/* ────────────────── OVERVIEW TAB (SIRA REFERENCE DESIGN) ────────────────── */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 4 Top Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {/* 1. Applications (Blue) */}
                <div
                  onClick={() => setActiveTab('applications')}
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
                      {applications.length}
                    </h3>
                    <p className="text-xs font-bold text-slate-700 mt-1">Applications</p>
                    <p className="text-[11px] text-slate-400">Total pipeline records</p>
                  </div>
                </div>


                {/* 2. Pending Actions (Purple) */}
                <div
                  onClick={() => setActiveTab('applications')}
                  className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-purple-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center">
                      <Clock className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition" />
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


                {/* 3. Total Leads (Amber) */}
                <div
                  onClick={() => setActiveTab('leads')}
                  className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-amber-400 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition" />
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                      {leads.length}
                    </h3>
                    <p className="text-xs font-bold text-slate-700 mt-1">Total Leads</p>
                    <p className="text-[11px] text-slate-400">Synced with Zoho</p>
                  </div>
                </div>


                {/* 4. Enrolled Students (Emerald Green) */}
                <div
                  onClick={() => setActiveTab('applications')}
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
                      {enrolledCount}
                    </h3>
                    <p className="text-xs font-bold text-slate-700 mt-1">Enrolled / Placed</p>
                    <p className="text-[11px] text-slate-400">Successful students</p>
                  </div>
                </div>
              </div>


              {/* Recent Inquiries List */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Recent Leads</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Latest inquiries from public site & Zoho CRM
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('leads')}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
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
                    leads.slice(0, 4).map((lead) => {
                      const name = lead.fullName || lead.name || lead.First_Name || 'Prospective Student';
                      const initial = name.charAt(0).toUpperCase();
                      const email = lead.email || lead.Email || 'No email provided';
                      const interest = lead.degreeTarget ? `Interest: ${lead.degreeTarget}` : lead.message || 'General Inquiry';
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
                              <p className="text-xs font-bold text-slate-900 truncate">{name}</p>
                              <p className="text-[11px] text-slate-500 truncate">{email}</p>
                            </div>
                          </div>
                          <div className="hidden md:block text-xs text-slate-600 truncate max-w-xs">
                            {interest}
                          </div>
                          <div className="text-[11px] font-mono text-slate-400">
                            {lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : 'Recent'}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>


              {/* Quick Actions Bar */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Quick Actions</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Jump straight into managing your offerings & applicants
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => setShowProgModal(true)}
                    className="px-4 py-2 bg-[#0F1E36] hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-blue-400" />
                    Add Program
                  </button>
                  <button
                    onClick={() => setShowUniModal(true)}
                    className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition flex items-center gap-2 cursor-pointer"
                  >
                    <Building2 className="w-3.5 h-3.5 text-slate-500" />
                    Add University
                  </button>
                  <button
                    onClick={() => setActiveTab('leads')}
                    className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition flex items-center gap-2 cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5 text-slate-500" />
                    View Leads
                  </button>
                </div>
              </div>
            </div>
          )}


          {/* Tab 2: Applications Pipeline */}
          {activeTab === 'applications' && (
            <ApplicationsPipelineTab
              applications={applications}
              updatingId={updatingId}
              onStageChange={handleStageChange}
              onEnrollStudent={handleEnrollStudent}
              onOpenOfferModal={(app) => {
                setSelectedApp(app);
                setShowOfferModal(true);
              }}
              onOpenSwiftModal={(app) => {
                setSelectedApp(app);
                setShowSwiftModal(true);
              }}
              onOpenVisaModal={(app) => {
                setSelectedApp(app);
                setShowVisaModal(true);
              }}
              onOpenRefundModal={(app) => {
                setSelectedApp(app);
                setShowRefundModal(true);
              }}
            />
          )}


          {/* Tab 3: Document Verification */}
          {activeTab === 'documents' && (
            <DocumentVerificationTab
              documents={documents}
              updatingId={updatingId}
              onApprove={(docId) => handleDocStatus(docId, 'approved')}
              onOpenRejectModal={(doc) => {
                setSelectedDoc(doc);
                setShowRejectModal(true);
              }}
            />
          )}


          {/* Tab 4: Catalog Manager */}
          {activeTab === 'catalog' && (
            <CatalogManagerTab
              universities={universities}
              programs={programs}
              onOpenAddUni={() => setShowUniModal(true)}
              onOpenAddProg={() => setShowProgModal(true)}
            />
          )}


          {/* Tab 5: Consultation Leads */}
          {activeTab === 'leads' && (
            <ConsultationLeadsTab
              leads={leads}
              onSelectLead={(lead) => setSelectedLead(lead)}
            />
          )}
        </div>
      </div>


      {/* ================= MODALS ================= */}
      {selectedLead && (
        <LeadDetailModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
        />
      )}


      <AddUniversityModal
        isOpen={showUniModal}
        onClose={() => setShowUniModal(false)}
        onSuccess={(msg) => {
          setStatusMsg({ type: 'success', text: msg });
          fetchStaffData();
        }}
        getAuthHeaders={getAuthHeaders}
      />


      <AddProgramModal
        isOpen={showProgModal}
        onClose={() => setShowProgModal(false)}
        onSuccess={(msg) => {
          setStatusMsg({ type: 'success', text: msg });
          fetchStaffData();
        }}
        universities={universities}
        getAuthHeaders={getAuthHeaders}
      />


      <OfferLetterModal
        app={selectedApp}
        isOpen={showOfferModal}
        onClose={() => {
          setShowOfferModal(false);
          setSelectedApp(null);
        }}
        onSuccess={(msg) => {
          setStatusMsg({ type: 'success', text: msg });
          fetchStaffData();
        }}
      />


      <DocumentRejectionModal
        doc={selectedDoc}
        isOpen={showRejectModal}
        onClose={() => {
          setShowRejectModal(false);
          setSelectedDoc(null);
        }}
        onConfirm={handleDocStatus}
        updatingId={updatingId}
      />


      <SwiftUploadModal
        app={selectedApp}
        isOpen={showSwiftModal}
        isStaff={true}
        onClose={() => {
          setShowSwiftModal(false);
          setSelectedApp(null);
        }}
        onSuccess={(msg) => {
          setStatusMsg({ type: 'success', text: msg });
          fetchStaffData();
        }}
      />


      <VisaActionModal
        app={selectedApp}
        isOpen={showVisaModal}
        onClose={() => {
          setShowVisaModal(false);
          setSelectedApp(null);
        }}
        onSuccess={(msg) => {
          setStatusMsg({ type: 'success', text: msg });
          fetchStaffData();
        }}
      />


      <RefundTrackingModal
        app={selectedApp}
        isOpen={showRefundModal}
        isStaff={true}
        onClose={() => {
          setShowRefundModal(false);
          setSelectedApp(null);
        }}
        onSuccess={(msg) => {
          setStatusMsg({ type: 'success', text: msg });
          fetchStaffData();
        }}
      />
    </div>
  );
}