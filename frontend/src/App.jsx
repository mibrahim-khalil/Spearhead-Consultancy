// Exact file location: frontend/src/App.jsx


import React, { useState, useEffect } from 'react';
import axios from 'axios';




// 1. Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Backdrop from './components/layout/Backdrop';




// 2. Modal & Drawer Components
import ConsultationModal from './components/modals/ConsultationModal';
import AuthModal from './components/modals/AuthModal';
import ApplyModal from './components/modals/ApplyModal';
import WishlistDrawer from './components/modals/WishlistDrawer';




// 3. Homepage Section Components
import HeroSearch from './components/sections/HeroSearch';
import DisciplineGrid from './components/sections/DisciplineGrid';
import StepsSection from './components/sections/StepsSection';
import TopUniversities from './components/sections/TopUniversities';
import VideoShowcase from './components/sections/VideoShowcase';
import Testimonials from './components/sections/Testimonials';
import PartnerLogos from './components/sections/PartnerLogos';




// 4. Feature Pages & Views
import ProgramCatalog from './pages/public/ProgramCatalog';
import UniversityPage from './pages/public/UniversityPage';
import UniversitiesPage from './pages/public/UniversitiesPage';
import ProgramRequirementsPage from './pages/public/ProgramRequirementsPage';
import AboutPage from './pages/public/AboutPage';
import BecomePartner from './pages/public/BecomePartner';
import RequiredDocuments from './pages/public/RequiredDocuments';
import ErasmusProgram from './pages/public/ErasmusProgram';
import CostOfLiving from './pages/public/CostOfLiving';
import Top10Universities from './pages/public/Top10Universities';
import TurkishEquivalence from './pages/public/TurkishEquivalence';
import ApplyNow from './pages/public/ApplyNow';
import StudentPortal from './pages/student/StudentPortal';
import StaffControlCenter from './pages/admin/StaffControlCenter';




// Initialize Axios default token if stored
const savedToken = localStorage.getItem('spearhead_token');
if (savedToken) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`;
}




export default function App() {
  // Navigation & View state
  const [currentView, setCurrentView] = useState(() => {
    const saved = localStorage.getItem('spearhead_user');
    if (saved) {
      try {
        const u = JSON.parse(saved);
        if (
          u.role === 'manager' ||
          u.role === 'counselor' ||
          u.role === 'admin' ||
          u.role === 'super_admin'
        ) {
          return 'staff-admin';
        }
        return 'student-portal';
      } catch (e) {
        return 'home';
      }
    }
    return 'home';
  });




  // Selected university for the university page
  const [selectedUniversity, setSelectedUniversity] = useState(null);


  // Selected program for the program requirements page
  const [selectedProgram, setSelectedProgram] = useState(null);




  // User session state
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('spearhead_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });




  const isStaff =
    user?.role === 'manager' ||
    user?.role === 'counselor' ||
    user?.role === 'admin' ||
    user?.role === 'super_admin';




  // Dedicated SaaS Portal View Check
  const isDedicatedPortalView =
    currentView === 'student-portal' || currentView === 'staff-admin';




  // Wishlist state (persisted in localStorage, max 3 choices)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const stored = localStorage.getItem('spearhead_wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });




  // Modals state
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedProgramForApply, setSelectedProgramForApply] = useState(null);




  // Global Program Filter State
  const [filters, setFilters] = useState({
    search: '',
    degree: 'All',
    discipline: 'All',
    city: 'All',
    language: 'All',
    maxTuition: 0,
    sortBy: 'recommended',
  });




  // Keep Axios Authorization header synced
  useEffect(() => {
    const token = localStorage.getItem('spearhead_token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [user]);




  // Persist Wishlist
  useEffect(() => {
    localStorage.setItem('spearhead_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);




  // Wishlist Handlers (Only students/guests can modify)
  const handleToggleWishlist = (program) => {
    if (isStaff) return;
    setWishlist((prev) => {
      const exists = prev.some((p) => p._id === program._id);
      if (exists) return prev.filter((p) => p._id !== program._id);
      if (prev.length >= 3) return prev;
      return [...prev, program];
    });
  };




  const handleRemoveFromWishlist = (programId) => {
    setWishlist((prev) => prev.filter((p) => p._id !== programId));
  };




  const handleAuthSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    const token = localStorage.getItem('spearhead_token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }




    if (
      authenticatedUser?.role === 'manager' ||
      authenticatedUser?.role === 'counselor' ||
      authenticatedUser?.role === 'admin' ||
      authenticatedUser?.role === 'super_admin'
    ) {
      setCurrentView('staff-admin');
    } else {
      setCurrentView('student-portal');
    }
  };




  const handleLogout = () => {
    localStorage.removeItem('spearhead_token');
    localStorage.removeItem('spearhead_user');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    setCurrentView('home');
  };




  const handleApplyClick = (program) => {
    if (!user) {
      setAuthMode('signin');
      setIsAuthOpen(true);
      return;
    }
    setSelectedProgramForApply(program);
  };




  const handleApplySuccess = () => {
    setSelectedProgramForApply(null);
    setCurrentView('student-portal');
  };




  // Opens a separate university page. Accepts { id, name }.
  const handleOpenUniversity = (uni) => {
    if (!uni) return;
    setSelectedUniversity(uni);
    setCurrentView('university');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };




  // Opens the program requirements page for one program.
  const handleOpenProgram = (program) => {
    if (!program) return;
    setSelectedProgram(program);
    setCurrentView('program-requirements');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };




  // Opens the full list of partner universities.
  const goToUniversities = () => {
    setCurrentView('universities');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };




  const scrollToCatalog = () => {
    setCurrentView('home');
    setTimeout(() => {
      const el = document.getElementById('programs-catalog');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };




  // ────────────────── IF STUDENT PORTAL VIEW (FULL SCREEN SIRA LAYOUT) ──────────────────
  if (currentView === 'student-portal') {
    return (
      <StudentPortal
        user={user}
        currentUser={user}
        wishlist={wishlist}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onApply={handleApplyClick}
        onBrowsePrograms={() => setCurrentView('home')}
        onApplyMore={scrollToCatalog}
        onBackToHome={() => setCurrentView('home')}
        onLogout={handleLogout}
      />
    );
  }




  // ────────────────── IF STAFF ADMIN VIEW ──────────────────
  if (currentView === 'staff-admin') {
    return (
      <StaffControlCenter
        user={user}
        currentUser={user}
        onBackToHome={() => setCurrentView('home')}
        onLogout={handleLogout}
      />
    );
  }




  // ────────────────── PUBLIC WEBSITE LAYOUT ──────────────────
  return (
    <div className="relative min-h-screen text-[#334763] font-sans bg-[#f6f9fd] selection:bg-[#0066FF] selection:text-white flex flex-col justify-between">
      {/* Background Ambience */}
      <Backdrop />




      {/* Primary Navigation Header */}
      <Navbar
        user={user}
        currentUser={user}
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenConsultation={() => setCurrentView('apply-now')}
        onOpenAuth={(mode = 'signin') => {
          setAuthMode(mode);
          setIsAuthOpen(true);
        }}
        onLogout={handleLogout}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => !isStaff && setIsWishlistOpen(true)}
      />




      {/* Main Content Router */}
      <main className="relative z-10 pt-20 sm:pt-24 flex-grow">
        {/* VIEW 1: HOMEPAGE */}
        {currentView === 'home' && (
          <>
            <HeroSearch
              filters={filters}
              setFilters={setFilters}
              setCurrentView={setCurrentView}
              onOpenConsultation={() => setCurrentView('apply-now')}
            />




            <DisciplineGrid
              onSelectDiscipline={(disc) => {
                setFilters((prev) => ({ ...prev, discipline: disc }));
                const el = document.getElementById('programs-catalog');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />




            <div id="programs-catalog">
              <ProgramCatalog
                filters={filters}
                setFilters={setFilters}
                onApply={handleApplyClick}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                onOpenUniversity={handleOpenUniversity}
                onOpenProgram={handleOpenProgram}
                isStaff={isStaff}
              />
            </div>




            <div id="process-section">
              <StepsSection
                setCurrentView={setCurrentView}
                onOpenConsultation={() => setCurrentView('apply-now')}
              />
            </div>




            <TopUniversities
              setCurrentView={setCurrentView}
              onOpenUniversity={handleOpenUniversity}
            />




            <VideoShowcase onOpenConsultation={() => setCurrentView('apply-now')} />
            <Testimonials />
            <PartnerLogos />
          </>
        )}




        {/* VIEW 2: UNIVERSITY PAGE (one university) */}
        {currentView === 'university' && (
          <UniversityPage
            selectedUniversity={selectedUniversity}
            onBackToCatalog={goToUniversities}
            onOpenUniversity={handleOpenUniversity}
            onOpenProgram={handleOpenProgram}
            onApply={handleApplyClick}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            isStaff={isStaff}
          />
        )}




        {/* VIEW 3: PROGRAM REQUIREMENTS (one program) */}
        {currentView === 'program-requirements' && (
          <ProgramRequirementsPage
            program={selectedProgram}
            onBack={() => setCurrentView('university')}
            onApply={handleApplyClick}
          />
        )}




        {/* VIEW 4: ALL PARTNER UNIVERSITIES */}
        {currentView === 'universities' && (
          <UniversitiesPage
            onOpenUniversity={handleOpenUniversity}
            onBackToHome={() => setCurrentView('home')}
          />
        )}




        {/* VIEW 5: ABOUT US */}
        {currentView === 'about' && (
          <AboutPage onNavigate={setCurrentView} />
        )}




        {/* VIEW 6: APPLY NOW INTAKE PAGE */}
        {currentView === 'apply-now' && (
          <ApplyNow onBackToHome={() => setCurrentView('home')} />
        )}




        {/* VIEW 7: BECOME A PARTNER */}
        {currentView === 'partner' && (
          <BecomePartner onBackToHome={() => setCurrentView('home')} />
        )}




        {/* VIEW 8: REQUIRED DOCUMENTS */}
        {currentView === 'required-documents' && (
          <RequiredDocuments
            onBackToHome={() => setCurrentView('home')}
            onOpenConsultation={() => setCurrentView('apply-now')}
          />
        )}




        {/* VIEW 9: ERASMUS EXCHANGE PROGRAM */}
        {currentView === 'erasmus-program' && (
          <ErasmusProgram
            onApplyClick={scrollToCatalog}
            onConsultClick={() => setCurrentView('apply-now')}
            onBackToHome={() => setCurrentView('home')}
          />
        )}




        {/* VIEW 10: COST OF LIVING IN TURKEY */}
        {currentView === 'cost-of-living' && (
          <CostOfLiving
            onBackToHome={() => setCurrentView('home')}
            onOpenConsultation={() => setCurrentView('apply-now')}
            onApply={handleApplyClick}
          />
        )}




        {/* VIEW 11: TOP 10 UNIVERSITIES IN TURKEY */}
        {currentView === 'top-10-universities' && (
          <Top10Universities
            onBackToHome={() => setCurrentView('home')}
            onExplorePrograms={scrollToCatalog}
            onOpenConsultation={() => setCurrentView('apply-now')}
          />
        )}




        {/* VIEW 12: TURKISH EQUIVALENCE PROCESS */}
        {currentView === 'turkish-equivalence' && (
          <TurkishEquivalence
            onBackToHome={() => setCurrentView('home')}
            onOpenConsultation={() => setCurrentView('apply-now')}
          />
        )}
      </main>




      {/* Footer */}
      <Footer
        onOpenConsultation={() => setCurrentView('apply-now')}
        onNavigate={setCurrentView}
        onSelectDegree={(deg) => {
          setFilters((prev) => ({ ...prev, degree: deg }));
          scrollToCatalog();
        }}
      />




      {/* Split-Screen Auth Portal */}
      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />




      {/* Wishlist Drawer */}
      {!isStaff && (
        <WishlistDrawer
          isOpen={isWishlistOpen}
          onClose={() => setIsWishlistOpen(false)}
          wishlist={wishlist}
          onRemoveFromWishlist={handleRemoveFromWishlist}
          onApply={handleApplyClick}
        />
      )}




      {/* Program Application Modal */}
      {selectedProgramForApply && (
        <ApplyModal
          isOpen={Boolean(selectedProgramForApply)}
          program={selectedProgramForApply}
          user={user}
          onClose={() => setSelectedProgramForApply(null)}
          onSuccess={handleApplySuccess}
        />
      )}
    </div>
  );
}