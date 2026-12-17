import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  X, 
  ArrowLeft, 
  GraduationCap, 
  Building2, 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Sparkles,
  Phone,
  ShieldCheck
} from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onAuthSuccess, initialMode = 'signin' }) {
  // Mode: 'signin' | 'register'
  const [mode, setMode] = useState(initialMode);
  // Account Type: 'student' | 'partner'
  const [accountType, setAccountType] = useState('student');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    institutionName: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Sync mode whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMsg('');
      setSuccessMsg('');
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setErrorMsg('');
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRoleSelect = (type) => {
    setAccountType(type);
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      if (mode === 'register') {
        const payload = {
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
          phone: formData.phone.trim(),
          role: accountType === 'partner' ? 'university_rep' : 'student',
          institutionName: accountType === 'partner' ? formData.institutionName.trim() : undefined,
        };

        const res = await axios.post('/api/v1/auth/register', payload);
        const token = res.data?.token || res.data?.data?.token;
        const user = res.data?.user || res.data?.data?.user;

        if (token) {
          localStorage.setItem('spearhead_token', token);
          localStorage.setItem('spearhead_user', JSON.stringify(user));
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }

        setSuccessMsg(
          accountType === 'partner'
            ? 'Institution partner account created successfully!'
            : 'Student account created and synced to Zoho CRM!'
        );

        setTimeout(() => {
          if (onAuthSuccess) onAuthSuccess(user);
          onClose();
        }, 1000);
      } else {
        // Sign In
        const res = await axios.post('/api/v1/auth/login', {
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        });

        const token = res.data?.token || res.data?.data?.token;
        const user = res.data?.user || res.data?.data?.user;

        if (token) {
          localStorage.setItem('spearhead_token', token);
          localStorage.setItem('spearhead_user', JSON.stringify(user));
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }

        setSuccessMsg(`Welcome back, ${user?.name || 'User'}!`);

        setTimeout(() => {
          if (onAuthSuccess) onAuthSuccess(user);
          onClose();
        }, 800);
      }
    } catch (err) {
      console.error('Auth error:', err);
      setErrorMsg(
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Authentication failed. Please verify your credentials and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 md:p-6 overflow-y-auto animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        className="relative w-full h-full sm:h-auto sm:max-h-[92vh] sm:max-w-5xl bg-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-200/80"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* ────────────────── LEFT COLUMN: ROYAL BLUE BRAND PANEL ────────────────── */}
        <div className="relative md:w-1/2 bg-gradient-to-br from-[#07162c] via-[#0b2b5c] to-[#0052cc] p-8 sm:p-12 text-white flex flex-col justify-between overflow-hidden">
          {/* Subtle Background Glows */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Top Row: Logo & Back to Homepage Button */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="/spearhead-logo.png"
                alt="Spearhead"
                className="h-10 sm:h-12 w-auto object-contain filter brightness-0 invert"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.nextSibling) e.currentTarget.nextSibling.style.display = 'flex';
                }}
              />
              <div className="hidden items-center gap-2 text-white font-bold text-xl">
                <GraduationCap className="w-8 h-8 text-white" />
                <span>Spearhead</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-100 hover:text-white transition bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full cursor-pointer backdrop-blur-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to homepage</span>
            </button>
          </div>

          {/* Center Graphic: Digital Campus Portal Illustration */}
          <div className="relative z-10 my-8 flex items-center justify-center">
            <div className="relative w-full max-w-sm rounded-2xl bg-white/95 p-6 shadow-2xl border border-white/20 backdrop-blur-sm text-slate-800">
              {/* Browser Window Controls */}
              <div className="flex items-center gap-1.5 pb-4 border-b border-slate-100">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="text-[10px] font-mono text-slate-400 ml-2">portal.spearhead.com</span>
              </div>

              {/* Graphic Hero Content */}
              <div className="py-6 flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0066FF] shadow-inner">
                  <GraduationCap className="w-9 h-9 stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#0F1E36]">Authorized Admissions Hub</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Turkey's Top 100+ Accredited Universities</p>
                </div>

                <div className="flex items-center justify-center gap-2 pt-2">
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#0066FF] text-[11px] font-semibold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Direct Placement
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified Status
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Heading & Subtitle */}
          <div className="relative z-10 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Find Your Dream Programs
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-sm">
              Study any topic, anytime. Choose from thousands of expert-led programs with guaranteed scholarship evaluation.
            </p>
          </div>
        </div>

        {/* ────────────────── RIGHT COLUMN: CLEAN AUTH FORM ────────────────── */}
        <div className="md:w-1/2 p-8 sm:p-12 flex flex-col justify-between bg-white relative">
          
          {/* Mobile Close Button */}
          <button
            onClick={onClose}
            className="md:hidden absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-md mx-auto w-full space-y-6">
            
            {/* Header */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1E36] tracking-tight">
                {mode === 'signin' 
                  ? (accountType === 'student' ? 'Student sign-in' : 'Partner sign-in')
                  : (accountType === 'student' ? 'Create student account' : 'Partner registration')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Choose your account type, then enter your email and password.
              </p>
            </div>

            {/* ─── 2 Account Switcher Cards (Student vs Partner) ─── */}
            <div className="grid grid-cols-2 gap-3">
              {/* Card 1: Student */}
              <button
                type="button"
                onClick={() => handleRoleSelect('student')}
                className={`relative text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  accountType === 'student'
                    ? 'border-[#0066FF] bg-blue-50/50 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <GraduationCap className={`w-5 h-5 ${accountType === 'student' ? 'text-[#0066FF]' : 'text-slate-400'}`} />
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                    accountType === 'student' ? 'border-[#0066FF] bg-[#0066FF] text-white' : 'border-slate-300'
                  }`}>
                    {accountType === 'student' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0F1E36]">Student</p>
                  <p className="text-[11px] text-slate-500">I apply to programs</p>
                </div>
              </button>

              {/* Card 2: Institution / Partner */}
              <button
                type="button"
                onClick={() => handleRoleSelect('partner')}
                className={`relative text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  accountType === 'partner'
                    ? 'border-[#0066FF] bg-blue-50/50 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Building2 className={`w-5 h-5 ${accountType === 'partner' ? 'text-[#0066FF]' : 'text-slate-400'}`} />
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                    accountType === 'partner' ? 'border-[#0066FF] bg-[#0066FF] text-white' : 'border-slate-300'
                  }`}>
                    {accountType === 'partner' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0F1E36]">Institution / Partner</p>
                  <p className="text-[11px] text-slate-500">Agency or institution staff</p>
                </div>
              </button>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Success Message */}
            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* ─── FORM INPUTS ─── */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name / Representative Name (Register mode only) */}
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {accountType === 'partner' ? 'Representative Name *' : 'Full Name *'}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 text-sm outline-none transition"
                    />
                  </div>
                </div>
              )}

              {/* Institution / Agency Name (Partner register only) */}
              {mode === 'register' && accountType === 'partner' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Institution / Agency Name *
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      name="institutionName"
                      required
                      value={formData.institutionName}
                      onChange={handleChange}
                      placeholder="e.g. Istanbul Medipol University"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 text-sm outline-none transition"
                    />
                  </div>
                </div>
              )}

              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {accountType === 'partner' ? 'Official Business Email *' : 'Email Address *'}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 text-sm outline-none transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 text-sm outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Phone (Register mode only) */}
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+92 345 1234567"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 text-sm outline-none transition"
                    />
                  </div>
                </div>
              )}

              {/* Forgot Password Link */}
              {mode === 'signin' && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => alert('Password reset link will be sent to your registered email address.')}
                    className="text-xs font-semibold text-[#0066FF] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {/* Solid Royal Blue Action Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : mode === 'signin' ? (
                  accountType === 'student' ? 'SIGN IN AS STUDENT' : 'SIGN IN AS PARTNER'
                ) : (
                  accountType === 'student' ? 'CREATE STUDENT ACCOUNT' : 'REGISTER AS PARTNER'
                )}
              </button>
            </form>

            {/* Toggle Sign In vs Register */}
            <div className="text-center pt-2 text-xs text-slate-500">
              {mode === 'signin' ? (
                <p>
                  New on our platform?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setErrorMsg('');
                    }}
                    className="font-bold text-[#0066FF] hover:underline cursor-pointer"
                  >
                    Create a {accountType === 'student' ? 'student' : 'partner'} account
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signin');
                      setErrorMsg('');
                    }}
                    className="font-bold text-[#0066FF] hover:underline cursor-pointer"
                  >
                    Sign in to your account
                  </button>
                </p>
              )}
            </div>

          </div>

          {/* Footer Security Badge */}
          <div className="text-center pt-6 text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Protected by 256-bit SSL encryption. Official Turkish Higher Education Placement Partner.</span>
          </div>

        </div>

      </div>
    </div>
  );
}