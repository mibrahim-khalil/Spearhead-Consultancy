import React, { useState, useEffect, useRef } from 'react';
import {
  GraduationCap,
  ChevronDown,
  Menu,
  X,
  Heart,
  LogOut,
  LayoutDashboard,
  BookOpen,
  HelpCircle
} from 'lucide-react';

export default function Navbar({
  user,
  currentUser,
  currentView,
  setCurrentView,
  onOpenConsultation,
  onOpenAuth,
  onLogout,
  wishlistCount = 0,
  onOpenWishlist,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [resourcesDropdownOpen, setResourcesDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const servicesRef = useRef(null);
  const resourcesRef = useRef(null);

  const activeUser = user || currentUser;
  const isStaff =
    activeUser?.role === 'manager' ||
    activeUser?.role === 'counselor' ||
    activeUser?.role === 'admin' ||
    activeUser?.role === 'super_admin' ||
    activeUser?.role === 'staff';

  // Handle outside click for dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setServicesDropdownOpen(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(event.target)) {
        setResourcesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Track scroll position for subtle shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (viewName, scrollTargetId = null) => {
    if (setCurrentView) setCurrentView(viewName);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setResourcesDropdownOpen(false);

    if (scrollTargetId) {
      setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Exact Services items matching CheckUni
  const servicesList = [
    { label: 'Required Documents', view: 'required-documents' },
    { label: 'Erasmus Exchange Program', view: 'erasmus-program' },
    { label: 'Cost Of Living In Turkey', view: 'cost-of-living' },
    { label: 'Top 10 Universities In Turkey', view: 'top-10-universities' },
    { label: 'Turkish Equivalence Process', view: 'turkish-equivalence' },
  ];

  const isServicesActive =
    servicesDropdownOpen ||
    currentView === 'required-documents' ||
    currentView === 'erasmus-program' ||
    currentView === 'cost-of-living' ||
    currentView === 'top-10-universities' ||
    currentView === 'turkish-equivalence';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-200 ${
        isScrolled
          ? 'shadow-md border-b border-slate-200/80 h-20'
          : 'border-b border-slate-100 h-22 sm:h-24'
      } flex items-center`}
    >
      {/* ─── FULL-WIDTH SPACIOUS CONTAINER ─── */}
      <div className="w-full px-6 sm:px-10 lg:px-14 flex items-center justify-between">
        
        {/* ────────────────── 1. PROMINENT SPEARHEAD BRAND LOGO ────────────────── */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center cursor-pointer group select-none shrink-0 py-1"
        >
          {!logoError ? (
            <img
              src="/spearhead-logo.png"
              alt="Spearhead Study Abroad"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              onError={() => setLogoError(true)}
            />
          ) : (
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-10 h-10 text-[#0066FF] stroke-[2.2]" />
              <span className="text-2xl font-bold text-[#0066FF] tracking-tight">Spearhead</span>
            </div>
          )}
        </div>

        {/* ────────────────── 2. RIGHT-ALIGNED NAVIGATION & ACTIONS ────────────────── */}
        <div className="hidden lg:flex items-center gap-9">
          {/* Navigation Links */}
          <nav className="flex items-center gap-8">
            <button
              onClick={() => handleNavClick('home')}
              className={`text-[15px] font-medium transition cursor-pointer ${
                currentView === 'home'
                  ? 'text-[#0066FF] font-semibold'
                  : 'text-slate-700 hover:text-[#0066FF]'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('home', 'about-section')}
              className="text-[15px] font-medium text-slate-700 hover:text-[#0066FF] transition cursor-pointer"
            >
              About
            </button>

            <button
              onClick={() => handleNavClick('home', 'programs-catalog')}
              className="text-[15px] font-medium text-slate-700 hover:text-[#0066FF] transition cursor-pointer"
            >
              Universities
            </button>

            <button
              onClick={() => handleNavClick('partner')}
              className={`text-[15px] font-medium transition cursor-pointer ${
                currentView === 'partner'
                  ? 'text-[#0066FF] font-semibold'
                  : 'text-slate-700 hover:text-[#0066FF]'
              }`}
            >
              Be our Partner
            </button>

            {/* Services Dropdown */}
            <div className="relative" ref={servicesRef}>
              <button
                onClick={() => {
                  setServicesDropdownOpen(!servicesDropdownOpen);
                  setResourcesDropdownOpen(false);
                }}
                className={`flex items-center gap-1.5 text-[15px] font-medium transition cursor-pointer py-2 ${
                  isServicesActive
                    ? 'text-[#FF6600] font-semibold'
                    : 'text-slate-700 hover:text-[#0066FF]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180 text-[#FF6600]' : 'text-slate-500'
                  }`}
                />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100/80 py-3 z-50 animate-fadeIn">
                  <div className="flex flex-col space-y-1">
                    {servicesList.map((item, index) => {
                      const isItemActive = currentView === item.view;

                      return (
                        <button
                          key={index}
                          onClick={() => {
                            handleNavClick(item.view);
                            setServicesDropdownOpen(false);
                          }}
                          className={`w-full text-left px-5 py-2.5 text-sm font-medium transition cursor-pointer ${
                            isItemActive
                              ? 'text-[#0066FF] bg-blue-50/60 font-semibold'
                              : 'text-slate-700 hover:text-[#0066FF] hover:bg-slate-50/80'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div className="relative" ref={resourcesRef}>
              <button
                onClick={() => {
                  setResourcesDropdownOpen(!resourcesDropdownOpen);
                  setServicesDropdownOpen(false);
                }}
                className={`flex items-center gap-1.5 text-[15px] font-medium transition cursor-pointer py-2 ${
                  resourcesDropdownOpen
                    ? 'text-[#0066FF] font-semibold'
                    : 'text-slate-700 hover:text-[#0066FF]'
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    resourcesDropdownOpen ? 'rotate-180 text-[#0066FF]' : 'text-slate-500'
                  }`}
                />
              </button>

              {resourcesDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100/80 py-3 z-50 animate-fadeIn">
                  <div className="flex flex-col space-y-1">
                    <button
                      onClick={() => handleNavClick('home', 'process-section')}
                      className="w-full text-left px-5 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0066FF] hover:bg-slate-50 transition flex items-center gap-2.5 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span>7-Step Admission Guide</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('home', 'faq-section')}
                      className="w-full text-left px-5 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0066FF] hover:bg-slate-50 transition flex items-center gap-2.5 cursor-pointer"
                    >
                      <HelpCircle className="w-4 h-4 text-slate-400" />
                      <span>Frequently Asked Questions</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3.5">
            {!isStaff && onOpenWishlist && wishlistCount > 0 && (
              <button
                onClick={onOpenWishlist}
                className="relative px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition flex items-center gap-2 cursor-pointer shadow-2xs"
                title="View your shortlisted choices"
              >
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              </button>
            )}

            {activeUser ? (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => handleNavClick(isStaff ? 'staff-admin' : 'student-portal')}
                  className="px-5 py-2.5 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white text-sm font-semibold transition cursor-pointer flex items-center gap-2 shadow-xs"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>{isStaff ? 'Admin Console' : 'My Portal'}</span>
                </button>

                <button
                  onClick={onLogout}
                  className="p-2.5 rounded-xl border border-slate-200 hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onOpenAuth('signin')}
                  className="px-7 py-2.5 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white text-[15px] font-semibold transition cursor-pointer shadow-xs"
                >
                  Sign In
                </button>

                <button
                  onClick={() => handleNavClick('apply-now')}
                  className="px-7 py-2.5 rounded-xl bg-[#FF6600] hover:bg-[#e65c00] text-white text-[15px] font-semibold transition cursor-pointer shadow-xs"
                >
                  Apply Now
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ────────────────── 3. MOBILE HAMBURGER TOGGLE ────────────────── */}
        <div className="flex lg:hidden items-center gap-2.5">
          {!isStaff && onOpenWishlist && wishlistCount > 0 && (
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700"
            >
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center">
                {wishlistCount}
              </span>
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ────────────────── 4. MOBILE DRAWER MENU ────────────────── */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 px-6 pt-3 pb-6 space-y-3 shadow-xl animate-fadeIn">
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left p-2.5 rounded-xl text-sm font-semibold ${
                currentView === 'home' ? 'bg-blue-50 text-[#0066FF]' : 'text-slate-700'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('home', 'about-section')}
              className="w-full text-left p-2.5 rounded-xl text-sm font-semibold text-slate-700"
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('home', 'programs-catalog')}
              className="w-full text-left p-2.5 rounded-xl text-sm font-semibold text-slate-700"
            >
              Universities
            </button>
            <button
              onClick={() => handleNavClick('partner')}
              className={`w-full text-left p-2.5 rounded-xl text-sm font-semibold ${
                currentView === 'partner' ? 'bg-blue-50 text-[#0066FF]' : 'text-slate-700'
              }`}
            >
              Be our Partner
            </button>

            {/* Mobile Services Sub-items */}
            <div className="pt-2 pl-2 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Services</p>
              {servicesList.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleNavClick(item.view)}
                  className={`w-full text-left py-1.5 text-xs font-medium ${
                    currentView === item.view ? 'text-[#0066FF] font-bold' : 'text-slate-600 hover:text-[#0066FF]'
                  }`}
                >
                  • {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {activeUser ? (
              <>
                <button
                  onClick={() => handleNavClick(isStaff ? 'staff-admin' : 'student-portal')}
                  className="w-full py-2.5 rounded-xl bg-[#0066FF] text-white text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>{isStaff ? 'Staff Control Center' : 'My Portal'}</span>
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50"
                >
                  Sign Out ({activeUser.name || 'User'})
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onOpenAuth('signin');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#0066FF] text-white text-sm font-semibold text-center"
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleNavClick('apply-now')}
                  className="w-full py-2.5 rounded-xl bg-[#FF6600] text-white text-sm font-semibold text-center"
                >
                  Apply Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}