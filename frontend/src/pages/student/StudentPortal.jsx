// Exact file location: frontend/src/pages/student/StudentPortal.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LayoutDashboard,
  GraduationCap,
  FileText,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  UploadCloud,
  Compass,
  Building2,
  Menu,
  X,
  ChevronDown,
  LogOut,
  User,
  Award,
  Heart,
  Megaphone,
  Check,
  ArrowRight
} from 'lucide-react';


// Sub-component Tabs
import StudentDashboardTab from '../../components/student/tabs/StudentDashboardTab';
import MyApplicationsTab from '../../components/student/tabs/MyApplicationsTab';
import DocumentVaultTab from '../../components/student/tabs/DocumentVaultTab';
import StudentAccountTab from '../../components/student/tabs/StudentAccountTab';
import PortalSearchTab from '../../components/student/tabs/PortalSearchTab';
import ShortlistTab, { readShortlistIds } from '../../components/student/tabs/ShortlistTab';


// Sub-component Modals
import SwiftUploadModal from '../../components/modals/SwiftUploadModal';
import VisaActionModal from '../../components/modals/VisaActionModal';
import RefundTrackingModal from '../../components/modals/RefundTrackingModal';


export default function StudentPortal({
  user,
  currentUser,
  onBrowsePrograms,
  onApplyMore,
  onBackToWebsite
}) {
  const activeUser =
    user ||
    currentUser ||
    (() => {
      try {
        const s = localStorage.getItem('spearhead_user');
        return s ? JSON.parse(s) : null;
      } catch {
        return null;
      }
    })();


  const [activeTab, setActiveTab] = useState('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);


  const [applications, setApplications] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [shortlistCount, setShortlistCount] = useState(() => readShortlistIds().length);


  // Modal Control States
  const [selectedApp, setSelectedApp] = useState(null);
  const [showSwiftModal, setShowSwiftModal] = useState(false);
  const [showVisaModal, setShowVisaModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);


  // Document Upload Form State (for quick reupload from overview or vault)
  const [docType, setDocType] = useState('passport');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState('');
  const [uploadError, setUploadError] = useState('');


  const fetchPortalData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('spearhead_token') || localStorage.getItem('token');
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};


      const [appsRes, docsRes, annRes] = await Promise.allSettled([
        axios.get('/api/v1/applications/my', config),
        axios.get('/api/v1/documents/my', config),
        axios.get('/api/v1/public/announcements', config)
      ]);


      if (appsRes.status === 'fulfilled') {
        const appsData = appsRes.value.data?.data || appsRes.value.data?.applications || [];
        setApplications(Array.isArray(appsData) ? appsData : []);
      } else {
        setApplications([]);
      }


      if (docsRes.status === 'fulfilled') {
        const docsData = docsRes.value.data?.data || docsRes.value.data?.documents || [];
        setDocuments(Array.isArray(docsData) ? docsData : []);
      } else {
        setDocuments([]);
      }


      if (annRes.status === 'fulfilled') {
        const annData = annRes.value.data?.data || annRes.value.data?.announcements || [];
        setAnnouncements(Array.isArray(annData) && annData.length ? annData : getFallbackAnnouncements());
      } else {
        setAnnouncements(getFallbackAnnouncements());
      }
    } catch (err) {
      console.error('Error fetching portal data:', err);
      setAnnouncements(getFallbackAnnouncements());
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchPortalData();
  }, []);


  // Keep the sidebar shortlist count in step with localStorage on every tab change
  useEffect(() => {
    setShortlistCount(readShortlistIds().length);
  }, [activeTab]);


  const handleLogout = () => {
    localStorage.removeItem('spearhead_token');
    localStorage.removeItem('token');
    localStorage.removeItem('spearhead_user');
    localStorage.removeItem('user');
    window.location.href = '/';
  };


  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setUploadError('Please select a file to upload');
      return;
    }


    setUploading(true);
    setUploadSuccess('');
    setUploadError('');


    try {
      const token = localStorage.getItem('spearhead_token') || localStorage.getItem('token');
      const formData = new FormData();
      formData.append('document', selectedFile);
      formData.append('documentType', docType);


      await axios.post('/api/v1/documents/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
      });


      setUploadSuccess(
        `Uploaded ${docType.replace('_', ' ')} successfully. Verification has been requested.`
      );
      setSelectedFile(null);


      const fileInput = document.getElementById('portal-file-input');
      if (fileInput) fileInput.value = '';


      fetchPortalData();
    } catch (err) {
      console.error('Upload error:', err);
      setUploadError(err.response?.data?.message || 'File upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };


  const handleQuickReupload = (typeKey) => {
    setDocType(typeKey);
    setActiveTab('vault');
    setTimeout(() => {
      const fileInput = document.getElementById('portal-file-input');
      if (fileInput) {
        fileInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        fileInput.click();
      }
    }, 150);
  };


  const getInitials = (name) => {
    if (!name) return 'ST';
    return name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };


  const navSections = [
    {
      label: 'OVERVIEW',
      items: [{ id: 'overview', name: 'Dashboard', icon: LayoutDashboard }]
    },
    {
      label: 'MY PROFILE',
      items: [
        { id: 'profile', name: 'Account & Profile', icon: User },
        { id: 'vault', name: 'Document Vault', icon: ShieldCheck, badge: documents.length }
      ]
    },
    {
      label: 'EXPLORE',
      items: [
        { id: 'search', name: 'Program Finder', icon: Compass },
        { id: 'scholarships', name: 'Scholarship Quotas', icon: Award },
        { id: 'wishlist', name: `My Shortlist (${shortlistCount})`, icon: Heart }
      ]
    },
    {
      label: 'ADMISSIONS',
      items: [
        {
          id: 'applications',
          name: 'My Applications',
          icon: FileText,
          badge: applications.length
        }
      ]
    }
  ];


  const getPageTitle = () => {
    switch (activeTab) {
      case 'overview':
        return { title: 'Dashboard', sub: 'Overview of your university journey at a glance' };
      case 'profile':
        return {
          title: 'My Account & Profile',
          sub: 'Personal details, passport credentials, documents, and contact details'
        };
      case 'applications':
        return { title: 'My Applications', sub: 'Track your Turkish university admissions timeline' };
      case 'vault':
        return { title: 'Document Vault', sub: 'Upload passport, transcripts, and diplomas for verification' };
      case 'search':
        return { title: 'Program Finder', sub: 'Search partner degrees with language, tuition, and duration filters' };
      case 'scholarships':
        return { title: 'Scholarship Quotas', sub: 'Prepaid partner scholarship seats and expiry dates' };
      case 'wishlist':
        return { title: 'My Target Shortlist', sub: 'Your top 3 shortlisted Turkish degree choices' };
      default:
        return { title: 'Student Portal', sub: 'Spearhead Student Hub' };
    }
  };


  const pageMeta = getPageTitle();


  return (
    <div
      className="min-h-screen w-full bg-[#F8FAFC] flex antialiased text-slate-800"
      style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      {/* Mobile Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}


      {/* ────────────────── SIRA DARK NAVY SIDEBAR ────────────────── */}
      <aside
        className={`fixed lg:sticky top-0 lg:h-screen bottom-0 left-0 z-50 w-[260px] shrink-0 bg-[#0B1E34] text-white flex flex-col transition-transform duration-300 ease-in-out ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Logo Presentation - SIRA Style */}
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
                STUDENT PORTAL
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
              <p className="px-3 text-[11px] font-bold tracking-[0.12em] text-[#627D99] uppercase mb-2">
                {section.label}
              </p>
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
            <span className="text-[12px] font-medium text-[#9BB1C6]">Live Status Active</span>
          </div>
          <span className="text-[11px] text-[#627D99] font-mono">v2.4</span>
        </div>
      </aside>


      {/* ────────────────── MAIN WORKSPACE (FULL WIDTH 100%) ────────────────── */}
      <div className="flex-1 w-full min-w-0 flex flex-col overflow-y-auto">
        <header className="w-full bg-white border-b border-slate-200/80 px-6 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-[20px] font-bold text-slate-900 tracking-tight truncate leading-tight">
                {pageMeta.title}
              </h1>
              <p className="text-[13px] text-slate-500 mt-0.5 truncate">{pageMeta.sub}</p>
            </div>
          </div>


          <div className="flex items-center gap-3">
            <button
              onClick={fetchPortalData}
              disabled={loading}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition cursor-pointer"
              title="Refresh Portal Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>


            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-3 py-1.5 pl-1.5 pr-3 bg-white hover:bg-slate-50 rounded-full border border-slate-200/90 transition shadow-2xs cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-[#0B1E34] text-white flex items-center justify-center font-bold text-xs">
                  {getInitials(activeUser?.fullName || activeUser?.name || 'Student')}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-slate-900 leading-tight">
                    {activeUser?.fullName || activeUser?.name || 'Student User'}
                  </p>
                  <p className="text-[10px] font-semibold text-slate-500 capitalize leading-tight mt-0.5">
                    {activeUser?.role || 'Applicant'}
                  </p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>


              {profileDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50">
                    <div className="px-3 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">
                        {activeUser?.fullName || activeUser?.name || 'Student'}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {activeUser?.email || 'student@spearhead.com'}
                      </p>
                    </div>


                    <button
                      onClick={() => {
                        setActiveTab('profile');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 mt-1 cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      My Profile
                    </button>


                    <button
                      onClick={() => {
                        setActiveTab('vault');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                      Document Vault
                    </button>


                    {onBackToWebsite ? (
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          onBackToWebsite();
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 cursor-pointer"
                      >
                        <Compass className="w-3.5 h-3.5 text-slate-400" />
                        Public Website
                      </button>
                    ) : (
                      onBrowsePrograms && (
                        <button
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            onBrowsePrograms();
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <Compass className="w-3.5 h-3.5 text-slate-400" />
                          Public Website
                        </button>
                      )
                    )}


                    <div className="border-t border-slate-100 my-1" />


                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5 text-red-500" />
                      Sign out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>


        {/* ────────────────── FULL WIDTH WORKSPACE CONTAINER ────────────────── */}
        <div className="w-full min-w-0 p-6 lg:p-8 space-y-6">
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


          {/* TAB 1: OVERVIEW (MODULARIZED INTO StudentDashboardTab) */}
          {activeTab === 'overview' && (
            <StudentDashboardTab
              user={activeUser}
              applications={applications}
              documents={documents}
              announcements={announcements}
              onNavigateTab={(targetTab) => setActiveTab(targetTab)}
            />
          )}


          {/* TAB 2: MY ACCOUNT & PROFILE */}
          {activeTab === 'profile' && (
            <StudentAccountTab
              user={activeUser}
              documents={documents}
              onRefreshData={fetchPortalData}
              onGoToVault={() => setActiveTab('vault')}
            />
          )}


          {/* TAB 3: MY APPLICATIONS */}
          {activeTab === 'applications' && (
            <MyApplicationsTab
              applications={applications}
              onBrowsePrograms={() => setActiveTab('search')}
              onApplyMore={() => setActiveTab('search')}
              onGoToVault={() => setActiveTab('vault')}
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


          {/* TAB 4: DOCUMENT VAULT */}
          {activeTab === 'vault' && (
            <DocumentVaultTab
              documents={documents}
              docType={docType}
              setDocType={setDocType}
              selectedFile={selectedFile}
              setSelectedFile={setSelectedFile}
              uploading={uploading}
              uploadSuccess={uploadSuccess}
              uploadError={uploadError}
              onFileUpload={handleFileUpload}
              onQuickReupload={handleQuickReupload}
            />
          )}


          {/* TAB 5: IN-PORTAL PROGRAM FINDER */}
          {activeTab === 'search' && (
            <PortalSearchTab
              onApplyProgram={(prog) => {
                setStatusMsg({
                  type: 'success',
                  text: `Application started for ${prog.name}. Complete your personal info and document vault.`
                });
                setActiveTab('applications');
              }}
            />
          )}


          {/* TAB 6: SCHOLARSHIPS TABLE */}
          {activeTab === 'scholarships' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Prepaid Scholarship Quota Allocation</h2>
                    <p className="text-xs text-slate-500">
                      Direct university merit discounts guaranteed for Spearhead applicants
                    </p>
                  </div>
                </div>


                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="pb-3">University</th>
                        <th className="pb-3">Scholarship Description</th>
                        <th className="pb-3">Quota Available</th>
                        <th className="pb-3">Expiry Deadline</th>
                        <th className="pb-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        {
                          uni: 'Istanbul Medipol University',
                          desc: '50% Direct Merit Waiver on Medicine & Dentistry',
                          quota: '12 seats',
                          date: 'Aug 30, 2025'
                        },
                        {
                          uni: 'Bahçeşehir University (BAU)',
                          desc: 'Up to 60% Tuition Grant on AI & Software Engineering',
                          quota: '18 seats',
                          date: 'Jul 15, 2025'
                        },
                        {
                          uni: 'Istanbul Okan University',
                          desc: 'Prepaid 40% Waiver on Master & PhD Programs',
                          quota: '25 seats',
                          date: 'Sep 10, 2025'
                        },
                        {
                          uni: 'Sabancı University',
                          desc: 'Direct High-Merit 80% Scholarship for A-Level / FSc Top Scorers',
                          quota: '5 seats',
                          date: 'Jun 30, 2025'
                        }
                      ].map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/60 transition">
                          <td className="py-3.5 font-bold text-slate-900">{item.uni}</td>
                          <td className="py-3.5 text-slate-600">{item.desc}</td>
                          <td className="py-3.5 font-bold text-emerald-600">{item.quota}</td>
                          <td className="py-3.5 text-red-600 font-semibold">{item.date}</td>
                          <td className="py-3.5 text-right">
                            <button
                              onClick={() => setActiveTab('search')}
                              className="px-3 py-1.5 bg-[#0066FF] hover:bg-blue-600 text-white rounded-lg font-bold text-[11px] transition cursor-pointer"
                            >
                              View Programs
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}


          {/* TAB 7: SHORTLIST (MAX 3) */}
          {activeTab === 'wishlist' && (
            <ShortlistTab
              onBrowsePrograms={() => setActiveTab('search')}
              onApplyProgram={(prog) => {
                setStatusMsg({
                  type: 'success',
                  text: `Application started for shortlisted program: ${prog.name}.`
                });
                setActiveTab('applications');
              }}
              onShortlistChange={(count) => setShortlistCount(count)}
            />
          )}
        </div>
      </div>


      {/* Action Modals */}
      <SwiftUploadModal
        app={selectedApp}
        isOpen={showSwiftModal}
        onClose={() => {
          setShowSwiftModal(false);
          setSelectedApp(null);
        }}
        onSuccess={(msg) => {
          setStatusMsg({ type: 'success', text: msg });
          fetchPortalData();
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
          fetchPortalData();
        }}
      />


      <RefundTrackingModal
        app={selectedApp}
        isOpen={showRefundModal}
        onClose={() => {
          setShowRefundModal(false);
          setSelectedApp(null);
        }}
        onSuccess={(msg) => {
          setStatusMsg({ type: 'success', text: msg });
          fetchPortalData();
        }}
      />
    </div>
  );
}


function getFallbackAnnouncements() {
  return [
    {
      _id: 'ann-1',
      universityName: 'Istanbul Medipol University',
      title: 'Fall intake medicine and dentistry quota allocation is open.',
      publishDate: new Date().toISOString()
    },
    {
      _id: 'ann-2',
      universityName: 'Bahçeşehir University',
      title: 'Conditional offer review is currently running on a 48-hour target.',
      publishDate: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    {
      _id: 'ann-3',
      universityName: 'Partner Universities',
      title: 'Direct merit scholarship guidance is available inside your application tracker.',
      publishDate: new Date(Date.now() - 86400000 * 5).toISOString()
    }
  ];
}