import React, { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  User,
  FolderLock,
  Search,
  Award,
  Heart,
  FileCheck,
  ChevronDown,
  LogOut,
  Globe,
  RotateCw,
  ArrowLeft,
  GraduationCap
} from 'lucide-react';

export default function StudentLayout({
  user,
  activeTab,
  setActiveTab,
  onLogout,
  onBackToHome,
  wishlistCount = 0,
  applicationsCount = 0,
  verifiedDocsCount = 1,
  totalDocsCount = 3,
  children
}) {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const userName = user?.name || user?.fullName || 'Student Applicant';
  const userEmail = user?.email || 'student@spearhead.com';
  const userRole = 'Student';

  // SIRA Navigation Structure with CheckUni features
  const navSections = [
    {
      category: 'OVERVIEW',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          icon: LayoutDashboard,
        },
      ],
    },
    {
      category: 'MY PROFILE',
      items: [
        {
          id: 'account',
          label: 'My Account',
          icon: User,
        },
        {
          id: 'documents',
          label: 'Document Vault',
          icon: FolderLock,
          badge: `${verifiedDocsCount}/${totalDocsCount}`,
          badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
        },
      ],
    },
    {
      category: 'EXPLORE',
      items: [
        {
          id: 'search',
          label: 'Search Programs',
          icon: Search,
        },
        {
          id: 'scholarships',
          label: 'Scholarships',
          icon: Award,
          badge: 'Quota',
          badgeColor: 'bg-[#FF6600]/20 text-[#FF6600] border border-[#FF6600]/30',
        },
        {
          id: 'wishlist',
          label: 'My Wishlist',
          icon: Heart,
          badge: wishlistCount > 0 ? wishlistCount : null,
          badgeColor: 'bg-rose-500 text-white',
        },
      ],
    },
    {
      category: 'ADMISSIONS',
      items: [
        {
          id: 'applications',
          label: 'My Applications',
          icon: FileCheck,
          badge: applicationsCount > 0 ? applicationsCount : null,
          badgeColor: 'bg-[#0066FF] text-white',
        },
      ],
    },
  ];

  // Tab Header Titles
  const tabTitles = {
    dashboard: { title: 'Dashboard', subtitle: 'Overview of your university journey at a glance' },
    account: { title: 'My Account', subtitle: 'Manage personal details, passport, and visa preferences' },
    documents: { title: 'Document Vault', subtitle: 'Upload and track essential academic records for admission' },
    search: { title: 'Program Search', subtitle: 'Explore accredited English & Turkish taught degree programs' },
    scholarships: { title: 'Prepaid Scholarships', subtitle: 'Exclusive institutional fee waivers and university quotas' },
    wishlist: { title: 'My Wishlist', subtitle: 'Your shortlisted academic programs (maximum 3 choices)' },
    applications: { title: 'My Applications', subtitle: 'Real-time placement lifecycle and visa processing tracker' },
  };

  const currentTabInfo = tabTitles[activeTab] || tabTitles.dashboard;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-row font-sans text-slate-800">
      
      {/* ────────────────── 1. SIRA DARK NAVY SIDEBAR ────────────────── */}
      <aside className="w-64 bg-[#0F1E36] text-slate-300 flex flex-col justify-between shrink-0 min-h-screen border-r border-[#1B2F4E] sticky top-0 h-screen select-none z-30">
        <div>
          {/* Brand Logo & Subtitle */}
          <div className="p-6 border-b border-[#1B2F4E]/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center p-1.5 border border-white/10">
                <img
                  src="/spearhead-logo.png"
                  alt="Spearhead"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <GraduationCap className="w-6 h-6 text-[#0066FF]" />
              </div>
              <div>
                <h1 className="text-sm font-black text-white tracking-wide uppercase">Spearhead</h1>
                <span className="text-[10px] font-bold text-sky-400 tracking-widest uppercase block">
                  Student Hub
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links Grouped by Category */}
          <div className="px-3 py-4 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)]">
            {navSections.map((section, idx) => (
              <div key={idx}>
                <p className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400/80 mb-2">
                  {section.category}
                </p>
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                          isActive
                            ? 'bg-[#0066FF] text-white shadow-md shadow-blue-600/30 font-bold'
                            : 'text-slate-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                          <span>{item.label}</span>
                        </div>

                        {item.badge && (
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${item.badgeColor}`}>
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
        </div>

        {/* Sidebar Footer with Live Indicator & Return Link */}
        <div className="p-4 border-t border-[#1B2F4E]/80 bg-[#0A1628]/60">
          <button
            onClick={onBackToHome}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Website</span>
          </button>

          <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live Status Active</span>
            </div>
            <span className="font-mono text-[10px] text-slate-400">v2.4</span>
          </div>
        </div>
      </aside>

      {/* ────────────────── 2. MAIN APPLICATION CANVAS ────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Bar */}
        <header className="h-20 bg-white border-b border-slate-200/80 px-8 flex items-center justify-between sticky top-0 z-20 shadow-2xs">
          
          {/* Header Left: Tab Title & Breadcrumb Subtitle */}
          <div>
            <h2 className="text-xl font-black text-[#0F1E36] tracking-tight">
              {currentTabInfo.title}
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              {currentTabInfo.subtitle}
            </p>
          </div>

          {/* Header Right: Refresh Action + SIRA User Profile Pill */}
          <div className="flex items-center gap-4">
            
            {/* Quick Refresh Button */}
            <button
              onClick={() => window.location.reload()}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-[#0066FF] hover:bg-slate-50 transition cursor-pointer"
              title="Refresh Data"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            {/* SIRA User Profile Pill with Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50/80 transition cursor-pointer bg-white shadow-2xs"
              >
                <div className="w-9 h-9 rounded-full bg-[#0066FF] text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs">
                  {userName.substring(0, 2)}
                </div>

                <div className="text-left">
                  <div className="text-xs font-bold text-[#0F1E36] leading-tight">
                    {userName}
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400 capitalize">
                    {userRole}
                  </div>
                </div>

                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* SIRA Profile Popover Dropdown Card */}
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-3 z-50 animate-fadeIn">
                  <div className="px-4 py-2 border-b border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0066FF] text-white flex items-center justify-center font-bold text-sm">
                      {userName.substring(0, 2)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0F1E36] truncate">{userName}</p>
                      <p className="text-[11px] text-slate-400 truncate">{userEmail}</p>
                    </div>
                  </div>

                  <div className="p-1.5">
                    <button
                      onClick={() => {
                        setActiveTab('account');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#0066FF] hover:bg-blue-50/70 transition cursor-pointer"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>My Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('documents');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#0066FF] hover:bg-blue-50/70 transition cursor-pointer"
                    >
                      <FolderLock className="w-4 h-4 text-slate-400" />
                      <span>Document Vault</span>
                    </button>

                    <button
                      onClick={onBackToHome}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#0066FF] hover:bg-blue-50/70 transition cursor-pointer"
                    >
                      <Globe className="w-4 h-4 text-slate-400" />
                      <span>Public Website</span>
                    </button>
                  </div>

                  <div className="pt-1.5 border-t border-slate-100 px-1.5">
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 text-rose-500" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Tab Content Body */}
        <main className="p-8 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
}