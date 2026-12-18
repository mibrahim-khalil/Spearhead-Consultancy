// Exact file location: frontend/src/components/layout/Navbar.jsx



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



const linkCls = (active) =>
  `relative py-2 text-[15px] font-medium transition cursor-pointer ${
    active
      ? 'font-semibold text-[#14305A] after:absolute after:-bottom-0.5 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-[#F5B73B]'
      : 'text-slate-600 hover:text-[#1F7AAE]'
  }`;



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



  const isUniversitiesActive =
    currentView === 'universities' || currentView === 'university';



  const isAboutActive = currentView === 'about';



  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center bg-white/90 backdrop-blur-md transition-all duration-200 h-20 sm:h-24 ${
        isScrolled
          ? 'border-b border-slate-200/80 shadow-[0_8px_30px_-12px_rgba(20,48,90,0.18)]'
          : 'border-b border-[#14305A]/5'
      }`}
    >
      {/* ─── FULL-WIDTH SPACIOUS CONTAINER ─── */}
      <div className="flex w-full items-center justify-between px-6 sm:px-10 lg:px-14">



        {/* ────────────────── 1. SPEARHEAD BRAND LOGO ────────────────── */}
        <div
          onClick={() => handleNavClick('home')}
          className="group flex shrink-0 cursor-pointer select-none items-center py-1"
        >
          {!logoError ? (
            <img
              src="/spearhead-logo.png"
              alt="Spearhead Study Abroad"
              className="h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105 sm:h-14 lg:h-16"
              onError={() => setLogoError(true)}
            />
          ) : (
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-10 w-10 stroke-[2.2] text-[#14305A]" />
              <span className="text-2xl font-bold tracking-tight text-[#14305A]">Spearhead</span>
            </div>
          )}
        </div>



        {/* ────────────────── 2. NAVIGATION & ACTIONS (DESKTOP) ────────────────── */}
        <div className="hidden items-center gap-9 lg:flex">
          {/* Navigation Links */}
          <nav className="flex items-center gap-8">
            <button
              onClick={() => handleNavClick('home')}
              className={linkCls(currentView === 'home')}
            >
              Home
            </button>



            <button
              onClick={() => handleNavClick('about')}
              className={linkCls(isAboutActive)}
            >
              About
            </button>



            <button
              onClick={() => handleNavClick('universities')}
              className={linkCls(isUniversitiesActive)}
            >
              Universities
            </button>



            <button
              onClick={() => handleNavClick('partner')}
              className={linkCls(currentView === 'partner')}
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
                className={`flex items-center gap-1.5 ${linkCls(isServicesActive)}`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180 text-[#F5B73B]' : 'text-slate-400'
                  }`}
                />
              </button>



              {servicesDropdownOpen && (
                <div className="animate-fadeIn absolute left-0 top-full z-50 mt-3 w-64 rounded-2xl border border-slate-100 bg-white py-3 shadow-2xl">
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
                          className={`w-full cursor-pointer px-5 py-2.5 text-left text-sm font-medium transition ${
                            isItemActive
                              ? 'bg-[#EAF3FA] font-semibold text-[#14305A]'
                              : 'text-slate-600 hover:bg-[#EAF3FA]/60 hover:text-[#1F7AAE]'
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
                className={`flex items-center gap-1.5 ${linkCls(resourcesDropdownOpen)}`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    resourcesDropdownOpen ? 'rotate-180 text-[#F5B73B]' : 'text-slate-400'
                  }`}
                />
              </button>



              {resourcesDropdownOpen && (
                <div className="animate-fadeIn absolute right-0 top-full z-50 mt-3 w-64 rounded-2xl border border-slate-100 bg-white py-3 shadow-2xl">
                  <div className="flex flex-col space-y-1">
                    <button
                      onClick={() => handleNavClick('home', 'process-section')}
                      className="flex w-full cursor-pointer items-center gap-2.5 px-5 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-[#EAF3FA]/60 hover:text-[#1F7AAE]"
                    >
                      <BookOpen className="h-4 w-4 text-[#1F7AAE]" />
                      <span>7-Step Admission Guide</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('home', 'faq-section')}
                      className="flex w-full cursor-pointer items-center gap-2.5 px-5 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-[#EAF3FA]/60 hover:text-[#1F7AAE]"
                    >
                      <HelpCircle className="h-4 w-4 text-[#1F7AAE]" />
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
                className="relative flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-slate-700 shadow-sm transition hover:bg-slate-50"
                title="View your shortlisted choices"
              >
                <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              </button>
            )}



            {activeUser ? (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => handleNavClick(isStaff ? 'staff-admin' : 'student-portal')}
                  className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#14305A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0c1f3d]"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>{isStaff ? 'Admin Console' : 'My Portal'}</span>
                </button>



                <button
                  onClick={onLogout}
                  className="cursor-pointer rounded-xl border border-slate-200 p-2.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                  title="Sign Out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onOpenAuth('signin')}
                  className="cursor-pointer rounded-xl bg-[#14305A] px-7 py-2.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#0c1f3d]"
                >
                  Sign In
                </button>



                <button
                  onClick={() => handleNavClick('apply-now')}
                  className="cursor-pointer rounded-xl bg-gradient-to-r from-[#F5B73B] to-[#FCC434] px-7 py-2.5 text-[15px] font-bold text-[#14305A] shadow-md shadow-[#F5B73B]/30 transition hover:brightness-105"
                >
                  Apply Now
                </button>
              </div>
            )}
          </div>
        </div>



        {/* ────────────────── 3. MOBILE HAMBURGER TOGGLE ────────────────── */}
        <div className="flex items-center gap-2.5 lg:hidden">
          {!isStaff && onOpenWishlist && wishlistCount > 0 && (
            <button
              onClick={onOpenWishlist}
              className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700"
            >
              <Heart className="h-5 w-5 fill-rose-500 text-rose-500" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-black text-white">
                {wishlistCount}
              </span>
            </button>
          )}



          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="cursor-pointer rounded-xl p-2.5 text-[#14305A] transition hover:bg-[#EAF3FA]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>



      {/* ────────────────── 4. MOBILE DRAWER MENU ────────────────── */}
      {mobileMenuOpen && (
        <div className="animate-fadeIn absolute left-0 right-0 top-full space-y-3 border-b border-slate-200 bg-white px-6 pb-6 pt-3 shadow-xl lg:hidden">
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full rounded-xl p-2.5 text-left text-sm font-semibold ${
                currentView === 'home' ? 'bg-[#EAF3FA] text-[#14305A]' : 'text-slate-600'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`w-full rounded-xl p-2.5 text-left text-sm font-semibold ${
                isAboutActive ? 'bg-[#EAF3FA] text-[#14305A]' : 'text-slate-600'
              }`}
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('universities')}
              className={`w-full rounded-xl p-2.5 text-left text-sm font-semibold ${
                isUniversitiesActive ? 'bg-[#EAF3FA] text-[#14305A]' : 'text-slate-600'
              }`}
            >
              Universities
            </button>
            <button
              onClick={() => handleNavClick('partner')}
              className={`w-full rounded-xl p-2.5 text-left text-sm font-semibold ${
                currentView === 'partner' ? 'bg-[#EAF3FA] text-[#14305A]' : 'text-slate-600'
              }`}
            >
              Be our Partner
            </button>



            {/* Mobile Services Sub-items */}
            <div className="border-t border-slate-100 pl-2 pt-2">
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#946500]">Services</p>
              {servicesList.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleNavClick(item.view)}
                  className={`w-full py-1.5 text-left text-xs font-medium ${
                    currentView === item.view
                      ? 'font-bold text-[#14305A]'
                      : 'text-slate-600 hover:text-[#1F7AAE]'
                  }`}
                >
                  • {item.label}
                </button>
              ))}
            </div>
          </div>



          <div className="flex flex-col gap-2 border-t border-slate-100 pt-3">
            {activeUser ? (
              <>
                <button
                  onClick={() => handleNavClick(isStaff ? 'staff-admin' : 'student-portal')}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#14305A] py-2.5 text-sm font-semibold text-white"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>{isStaff ? 'Staff Control Center' : 'My Portal'}</span>
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full rounded-xl bg-rose-50 py-2 text-xs font-semibold text-rose-600"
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
                  className="w-full rounded-xl bg-[#14305A] py-2.5 text-center text-sm font-semibold text-white"
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleNavClick('apply-now')}
                  className="w-full rounded-xl bg-gradient-to-r from-[#F5B73B] to-[#FCC434] py-2.5 text-center text-sm font-bold text-[#14305A]"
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