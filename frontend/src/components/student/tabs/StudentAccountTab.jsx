import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Lock,
  Building2,
  CreditCard,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  FileText,
  Eye,
  RefreshCw,
  Globe,
  Award,
  Sparkles,
  Info,
  Check,
  X,
  ExternalLink,
  KeyRound,
  Landmark,
  ShieldCheck,
  FileCheck,
  Plane,
  Camera,
  ShieldAlert,
  ChevronDown,
  Search,
} from 'lucide-react';

// ─── Country Code Data with Flag Images ──────────────────────────
const COUNTRY_CODES = [
  { code: '+92', iso: 'pk', name: 'Pakistan' },
  { code: '+90', iso: 'tr', name: 'Turkey' },
  { code: '+971', iso: 'ae', name: 'UAE' },
  { code: '+966', iso: 'sa', name: 'Saudi Arabia' },
  { code: '+1', iso: 'us', name: 'USA' },
  { code: '+44', iso: 'gb', name: 'United Kingdom' },
  { code: '+234', iso: 'ng', name: 'Nigeria' },
  { code: '+20', iso: 'eg', name: 'Egypt' },
  { code: '+98', iso: 'ir', name: 'Iran' },
  { code: '+994', iso: 'az', name: 'Azerbaijan' },
  { code: '+880', iso: 'bd', name: 'Bangladesh' },
  { code: '+91', iso: 'in', name: 'India' },
  { code: '+93', iso: 'af', name: 'Afghanistan' },
  { code: '+251', iso: 'et', name: 'Ethiopia' },
  { code: '+254', iso: 'ke', name: 'Kenya' },
  { code: '+27', iso: 'za', name: 'South Africa' },
  { code: '+7', iso: 'ru', name: 'Russia' },
  { code: '+49', iso: 'de', name: 'Germany' },
  { code: '+33', iso: 'fr', name: 'France' },
  { code: '+60', iso: 'my', name: 'Malaysia' },
  { code: '+62', iso: 'id', name: 'Indonesia' },
];

const flagUrl = (iso) => `https://flagcdn.com/w40/${iso}.png`;

export default function StudentAccountTab({
  user,
  documents = [],
  onRefreshData,
  onGoToVault,
}) {
  const [subTab, setSubTab] = useState('detail');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ type: '', text: '' });

  // Phone Code Dropdown State
  const [phoneDropdownOpen, setPhoneDropdownOpen] = useState(false);
  const [phoneSearch, setPhoneSearch] = useState('');
  const phoneDropdownRef = useRef(null);

  // Close phone dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (phoneDropdownRef.current && !phoneDropdownRef.current.contains(e.target)) {
        setPhoneDropdownOpen(false);
        setPhoneSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 1. DETAIL TAB FORM STATE
  const [detailForm, setDetailForm] = useState({
    title: 'Mr',
    firstName: '',
    lastName: '',
    email: '',
    dialCode: '+92',
    phone: '',
    gender: 'Male',
    country: 'Pakistan',
    avatarUrl: '',
  });

  // 2. INFORMATION TAB FORM STATE
  const [infoForm, setInfoForm] = useState({
    passportNumber: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    nationality: 'Pakistani',
    birthPlace: '',
    birthDate: '',
    address: '',
    city: '',
    residenceCountry: 'Pakistan',
    postalCode: '',
    fatherName: '',
    motherName: '',
    needVisa: true,
  });

  // 3. SECURITY TAB FORM STATE
  const [securityForm, setSecurityForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // 4. BANK ACCOUNT TAB FORM STATE
  const [bankForm, setBankForm] = useState({
    accountHolderName: '',
    bankName: '',
    branchCity: '',
    accountNumber: '',
    iban: '',
    swiftCode: '',
    currency: 'USD',
  });

  // Populate data on mount or user change
  useEffect(() => {
    if (user) {
      const names = (user.fullName || user.name || '').split(' ');
      const fName = names[0] || '';
      const lName = names.slice(1).join(' ') || '';

      setDetailForm((prev) => ({
        ...prev,
        firstName: user.firstName || fName,
        lastName: user.lastName || lName,
        email: user.email || '',
        phone: user.phone || user.mobile || '',
        dialCode: user.dialCode || '+92',
        gender: user.gender || 'Male',
        country: user.country || 'Pakistan',
        title: user.title || 'Mr',
        avatarUrl: user.avatar || user.profilePhoto || '',
      }));

      if (user.passportDetails || user.identityInfo) {
        const idInfo = user.passportDetails || user.identityInfo || {};
        setInfoForm((prev) => ({
          ...prev,
          passportNumber: idInfo.passportNumber || '',
          passportIssueDate: idInfo.issueDate ? idInfo.issueDate.slice(0, 10) : '',
          passportExpiryDate: idInfo.expiryDate ? idInfo.expiryDate.slice(0, 10) : '',
          nationality: user.nationality || 'Pakistani',
          birthPlace: user.birthPlace || '',
          birthDate: user.birthDate ? user.birthDate.slice(0, 10) : '',
          address: user.address || '',
          city: user.city || '',
          residenceCountry: user.residenceCountry || 'Pakistan',
          postalCode: user.postalCode || '',
          fatherName: user.fatherName || '',
          motherName: user.motherName || '',
          needVisa: user.needVisa !== undefined ? user.needVisa : true,
        }));
      }

      if (user.bankDetails) {
        setBankForm({
          accountHolderName: user.bankDetails.accountHolderName || '',
          bankName: user.bankDetails.bankName || '',
          branchCity: user.bankDetails.branchCity || '',
          accountNumber: user.bankDetails.accountNumber || '',
          iban: user.bankDetails.iban || '',
          swiftCode: user.bankDetails.swiftCode || '',
          currency: user.bankDetails.currency || 'USD',
        });
      }
    }
  }, [user]);

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast({ type: '', text: '' });
    }, 4500);
  };

  const findDoc = (typeKey) => {
    return documents.find(
      (d) =>
        (d.type || d.documentType || '').toLowerCase() === typeKey.toLowerCase()
    );
  };

  // Get current selected country code object
  const selectedCountry = COUNTRY_CODES.find((c) => c.code === detailForm.dialCode) || COUNTRY_CODES[0];

  // Filtered countries for search
  const filteredCountries = COUNTRY_CODES.filter(
    (c) =>
      c.name.toLowerCase().includes(phoneSearch.toLowerCase()) ||
      c.code.includes(phoneSearch) ||
      c.iso.includes(phoneSearch.toLowerCase())
  );

  // Submit Detail Form
  const handleSaveDetail = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = localStorage.getItem('spearhead_token') || localStorage.getItem('token');
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      const payload = {
        fullName: `${detailForm.firstName} ${detailForm.lastName}`.trim(),
        firstName: detailForm.firstName,
        lastName: detailForm.lastName,
        title: detailForm.title,
        phone: detailForm.phone,
        dialCode: detailForm.dialCode,
        gender: detailForm.gender,
        country: detailForm.country,
      };

      await axios.put('/api/v1/auth/me', payload, config);

      try {
        const stored = JSON.parse(localStorage.getItem('spearhead_user') || '{}');
        localStorage.setItem(
          'spearhead_user',
          JSON.stringify({ ...stored, ...payload })
        );
      } catch {
        // silent fail
      }

      showToast('success', 'Profile details updated and synchronized with SIRA CRM.');
      if (onRefreshData) onRefreshData();
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to update personal details.');
    } finally {
      setSaving(false);
    }
  };

  // Submit Information Form (Identity & Visa)
  const handleSaveInfo = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = localStorage.getItem('spearhead_token') || localStorage.getItem('token');
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      const payload = {
        passportDetails: {
          passportNumber: infoForm.passportNumber,
          issueDate: infoForm.passportIssueDate,
          expiryDate: infoForm.passportExpiryDate,
        },
        nationality: infoForm.nationality,
        birthPlace: infoForm.birthPlace,
        birthDate: infoForm.birthDate,
        address: infoForm.address,
        city: infoForm.city,
        residenceCountry: infoForm.residenceCountry,
        postalCode: infoForm.postalCode,
        fatherName: infoForm.fatherName,
        motherName: infoForm.motherName,
        needVisa: infoForm.needVisa,
      };

      await axios.put('/api/v1/auth/me', payload, config);

      showToast('success', 'Demographic & Visa preference saved successfully.');
      if (onRefreshData) onRefreshData();
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to update identity records.');
    } finally {
      setSaving(false);
    }
  };

  // Submit Password Change
  const handleSaveSecurity = async (e) => {
    e.preventDefault();
    if (securityForm.newPassword !== securityForm.confirmPassword) {
      showToast('error', 'New password and confirmation do not match.');
      return;
    }
    if (securityForm.newPassword.length < 8) {
      showToast('error', 'New password must be at least 8 characters long.');
      return;
    }

    setSaving(true);
    try {
      const token = localStorage.getItem('spearhead_token') || localStorage.getItem('token');
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      await axios.put(
        '/api/v1/auth/change-password',
        {
          currentPassword: securityForm.currentPassword,
          newPassword: securityForm.newPassword,
        },
        config
      );

      setSecurityForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      showToast('success', 'Password changed successfully. Your account is secured.');
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Incorrect current password or server error.');
    } finally {
      setSaving(false);
    }
  };

  // Submit Bank Account Form
  const handleSaveBank = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = localStorage.getItem('spearhead_token') || localStorage.getItem('token');
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      await axios.put(
        '/api/v1/auth/me',
        {
          bankDetails: bankForm,
        },
        config
      );

      showToast('success', 'Bank account information securely stored for refund processing.');
      if (onRefreshData) onRefreshData();
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to update bank details.');
    } finally {
      setSaving(false);
    }
  };

  const getDocStatusBadge = (doc) => {
    if (!doc) {
      return (
        <span className="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
          Not Uploaded
        </span>
      );
    }
    const st = (doc.status || doc.verificationStatus || 'pending').toLowerCase();
    if (st === 'approved' || st === 'verified') {
      return (
        <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200/80 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          Verified
        </span>
      );
    }
    if (st === 'rejected' || st === 'action_required') {
      return (
        <span className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200/80 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
          Action Required
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200/80 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
        Under Review
      </span>
    );
  };

  const tabsConfig = [
    { id: 'detail', label: 'DETAIL', icon: User },
    { id: 'information', label: 'INFORMATION', icon: Globe },
    { id: 'essential', label: 'ESSENTIAL DOCUMENTS', icon: ShieldCheck },
    { id: 'other', label: 'OTHER DOCUMENTS', icon: FileCheck },
    { id: 'security', label: 'SECURITY', icon: Lock },
    { id: 'bank', label: 'BANK ACCOUNT', icon: Landmark },
  ];

  return (
    <div className="space-y-6 w-full min-w-0">
      {/* Toast Notification */}
      {toast.text && (
        <div
          className={`p-4 rounded-xl border text-xs font-semibold flex items-center justify-between shadow-xs animate-fadeIn ${
            toast.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
          <button
            onClick={() => setToast({ type: '', text: '' })}
            className="text-slate-400 hover:text-slate-600 font-bold p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Account Card with 6-Tab Navigation (NO overflow-hidden so popups don't get cut) */}
      <div className="w-full min-w-0 bg-white rounded-2xl border border-slate-200/80 shadow-xs relative">
        {/* Horizontal Sub-Tabs Header */}
        <div className="border-b border-slate-200/80 bg-slate-50/70 px-4 sm:px-6 pt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full rounded-t-2xl">
          {tabsConfig.map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setSubTab(t.id)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 text-xs font-bold transition-all whitespace-nowrap cursor-pointer rounded-t-xl ${
                  active
                    ? 'border-[#0B1E34] text-[#0B1E34] bg-white shadow-2xs font-extrabold'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/60 font-semibold'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#0B1E34]' : 'text-slate-400'}`} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="p-6 sm:p-8 w-full">
          {/* ──────────────── SUB-TAB 1: DETAIL (FULL-WIDTH 4-COLUMN GRID) ──────────────── */}
          {subTab === 'detail' && (
            <form onSubmit={handleSaveDetail} className="space-y-6 w-full">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#0B1E34]">Personal Details</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Update your personal profile information displayed to partner Turkish universities.
                </p>
              </div>

              {/* Avatar Section */}
              <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#0B1E34] text-white flex items-center justify-center font-bold text-lg shadow-xs ring-2 ring-white shrink-0">
                    {detailForm.firstName ? detailForm.firstName[0].toUpperCase() : 'S'}
                    {detailForm.lastName ? detailForm.lastName[0].toUpperCase() : 'T'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0B1E34]">Applicant Identification Photo</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Clear white background portrait recommended for Turkish university ID badges.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onGoToVault && onGoToVault()}
                  className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs self-start sm:self-auto shrink-0"
                >
                  <Camera className="w-3.5 h-3.5 text-slate-500" />
                  <span>Upload via Vault</span>
                </button>
              </div>

              {/* Row 1: Title, First Name, Last Name, Gender (4 Columns) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Title <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={detailForm.title}
                    onChange={(e) => setDetailForm({ ...detailForm, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15 focus:border-[#0B1E34] transition-all"
                  >
                    <option value="Mr">Mr.</option>
                    <option value="Ms">Ms.</option>
                    <option value="Mrs">Mrs.</option>
                    <option value="Dr">Dr.</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    First Name (as in Passport) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={detailForm.firstName}
                    onChange={(e) => setDetailForm({ ...detailForm, firstName: e.target.value })}
                    placeholder="e.g. Muhammad"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15 focus:border-[#0B1E34] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Last Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={detailForm.lastName}
                    onChange={(e) => setDetailForm({ ...detailForm, lastName: e.target.value })}
                    placeholder="e.g. Ali"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15 focus:border-[#0B1E34] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Gender <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={detailForm.gender}
                    onChange={(e) => setDetailForm({ ...detailForm, gender: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15 focus:border-[#0B1E34] transition-all"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Email, Phone (with custom flag dropdown), Country (3 Columns) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
                {/* Email (Read Only) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      disabled
                      value={detailForm.email}
                      className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-medium text-slate-500 cursor-not-allowed"
                    />
                    <span className="absolute right-3 top-2.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/80">
                      Verified
                    </span>
                  </div>
                </div>

                {/* ─── MOBILE PHONE WITH CUSTOM FLAG DROPDOWN ─── */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Mobile Phone <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    {/* Custom Country Code Dropdown with relative z-30 stack */}
                    <div ref={phoneDropdownRef} className="relative z-30">
                      <button
                        type="button"
                        onClick={() => setPhoneDropdownOpen(!phoneDropdownOpen)}
                        className="flex items-center gap-2 w-[110px] px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 cursor-pointer hover:border-slate-300 transition-colors shadow-2xs"
                      >
                        <img
                          src={flagUrl(selectedCountry.iso)}
                          alt={selectedCountry.name}
                          className="w-5 h-3.5 rounded-sm object-cover shadow-2xs"
                        />
                        <span>{selectedCountry.code}</span>
                        <ChevronDown className={`w-3 h-3 ml-auto text-slate-400 transition-transform ${phoneDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {/* Dropdown Panel with z-50 and full shadow */}
                      {phoneDropdownOpen && (
                        <div className="absolute top-full left-0 mt-1.5 w-72 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
                          {/* Search */}
                          <div className="p-2 border-b border-slate-100 bg-slate-50/50">
                            <div className="relative">
                              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                              <input
                                type="text"
                                value={phoneSearch}
                                onChange={(e) => setPhoneSearch(e.target.value)}
                                placeholder="Search country or code..."
                                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                                autoFocus
                              />
                            </div>
                          </div>

                          {/* Country List */}
                          <div className="max-h-56 overflow-y-auto">
                            {filteredCountries.length === 0 ? (
                              <div className="p-4 text-center text-xs text-slate-400">
                                No countries found
                              </div>
                            ) : (
                              filteredCountries.map((c) => {
                                const isSelected = c.code === detailForm.dialCode;
                                return (
                                  <button
                                    key={c.code + c.iso}
                                    type="button"
                                    onClick={() => {
                                      setDetailForm({ ...detailForm, dialCode: c.code });
                                      setPhoneDropdownOpen(false);
                                      setPhoneSearch('');
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 text-xs hover:bg-slate-50 transition-colors cursor-pointer ${
                                      isSelected ? 'bg-sky-50/60 font-semibold' : ''
                                    }`}
                                  >
                                    <img
                                      src={flagUrl(c.iso)}
                                      alt={c.name}
                                      className="w-5 h-3.5 rounded-sm object-cover shadow-2xs"
                                    />
                                    <span className="font-semibold text-slate-800 w-12 text-left">
                                      {c.code}
                                    </span>
                                    <span className="text-slate-600 flex-1 text-left truncate">
                                      {c.name}
                                    </span>
                                    {isSelected && (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1E34] shrink-0" />
                                    )}
                                  </button>
                                );
                              })
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Phone Input */}
                    <input
                      type="tel"
                      required
                      value={detailForm.phone}
                      onChange={(e) => setDetailForm({ ...detailForm, phone: e.target.value })}
                      placeholder="300 1234567"
                      className="flex-1 min-w-0 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15 focus:border-[#0B1E34] transition-all"
                    />
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Country of Citizenship <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={detailForm.country}
                    onChange={(e) => setDetailForm({ ...detailForm, country: e.target.value })}
                    placeholder="e.g. Pakistan"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15 focus:border-[#0B1E34] transition-all"
                  />
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  All changes are saved directly to your permanent admissions record.
                </span>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#0B1E34] hover:bg-[#163050] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {saving && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* ──────────────── SUB-TAB 2: INFORMATION (YÖK & VISA DEMOGRAPHICS) ──────────────── */}
          {subTab === 'information' && (
            <form onSubmit={handleSaveInfo} className="space-y-6 w-full">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#0B1E34]">
                  Identity, Address &amp; Family Information
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Mandatory for Turkish Higher Education Council (YÖK) portal registration and Acceptance Letter issuance.
                </p>
              </div>

              {/* Need Visa Toggle Card */}
              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-4 w-full">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#0B1E34]">Need Turkish Student Visa?</span>
                    <span className="px-2 py-0.5 bg-[#0B1E34]/10 text-[#0B1E34] text-[10px] font-bold rounded-md">
                      Official Flag
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Enable this if you will apply for a Turkish Student Visa at your local Turkish Embassy / Consulate. We will generate an embassy-stamped Acceptance and Visa Support Letter.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInfoForm({ ...infoForm, needVisa: !infoForm.needVisa })}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                    infoForm.needVisa ? 'bg-[#0B1E34]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                      infoForm.needVisa ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Passport & Identity Group */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Passport &amp; Birth Records
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 w-full">
                  <div className="xl:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Passport Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={infoForm.passportNumber}
                      onChange={(e) => setInfoForm({ ...infoForm, passportNumber: e.target.value.toUpperCase() })}
                      placeholder="e.g. AB1234567"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-medium text-slate-800 uppercase focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Passport Issue Date
                    </label>
                    <input
                      type="date"
                      value={infoForm.passportIssueDate}
                      onChange={(e) => setInfoForm({ ...infoForm, passportIssueDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Passport Expiry Date <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={infoForm.passportExpiryDate}
                      onChange={(e) => setInfoForm({ ...infoForm, passportExpiryDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nationality <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={infoForm.nationality}
                      onChange={(e) => setInfoForm({ ...infoForm, nationality: e.target.value })}
                      placeholder="e.g. Pakistani"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Date of Birth <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={infoForm.birthDate}
                      onChange={(e) => setInfoForm({ ...infoForm, birthDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>
                </div>
              </div>

              {/* Parents Demographics */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Parents Information (Required for Turkish Equivalency / Denklik)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Father&apos;s Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={infoForm.fatherName}
                      onChange={(e) => setInfoForm({ ...infoForm, fatherName: e.target.value })}
                      placeholder="e.g. Tariq Mehmood"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mother&apos;s Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={infoForm.motherName}
                      onChange={(e) => setInfoForm({ ...infoForm, motherName: e.target.value })}
                      placeholder="e.g. Nasreen Akhtar"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>
                </div>
              </div>

              {/* Residential Address */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Residential Address
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Street Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={infoForm.address}
                      onChange={(e) => setInfoForm({ ...infoForm, address: e.target.value })}
                      placeholder="House / Apartment, Street, Area"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      City <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={infoForm.city}
                      onChange={(e) => setInfoForm({ ...infoForm, city: e.target.value })}
                      placeholder="e.g. Islamabad"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Country of Residence <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={infoForm.residenceCountry}
                      onChange={(e) => setInfoForm({ ...infoForm, residenceCountry: e.target.value })}
                      placeholder="e.g. Pakistan"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                    />
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Synchronized with SIRA Student Portal and Zoho CRM.
                </span>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#0B1E34] hover:bg-[#163050] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {saving && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                  Save Information
                </button>
              </div>
            </form>
          )}

          {/* ──────────────── SUB-TAB 3: ESSENTIAL DOCUMENTS ──────────────── */}
          {subTab === 'essential' && (
            <div className="space-y-6 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#0B1E34]">Essential Academic Documents</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    These 3 records are mandatory to trigger official university pre-evaluation within 48 hours.
                  </p>
                </div>
                {onGoToVault && (
                  <button
                    onClick={onGoToVault}
                    className="px-4 py-2 bg-[#0B1E34] hover:bg-[#163050] text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-2 self-start cursor-pointer shadow-xs"
                  >
                    <UploadCloud className="w-3.5 h-3.5 text-sky-400" />
                    Open Vault Uploader
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
                {(() => {
                  const doc = findDoc('passport');
                  return (
                    <div className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-colors w-full">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#1170a8] flex items-center justify-center font-bold">
                            <FileText className="w-5 h-5" />
                          </div>
                          {getDocStatusBadge(doc)}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#0B1E34]">Passport Bio Page</h3>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                            High resolution color copy of the photo &amp; signature page (minimum 6 months validity).
                          </p>
                        </div>
                      </div>
                      {doc ? (
                        <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                          <span className="font-medium text-slate-700 truncate max-w-[180px]">
                            {doc.fileName || doc.originalName || 'Passport.pdf'}
                          </span>
                          {doc.fileUrl && (
                            <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="text-[#1170a8] hover:text-[#0c537d] font-semibold flex items-center gap-1 text-[11px]">
                              <Eye className="w-3 h-3" /> View
                            </a>
                          )}
                        </div>
                      ) : (
                        <button type="button" onClick={onGoToVault} className="w-full py-2.5 bg-white border border-dashed border-slate-300 hover:border-[#0B1E34] rounded-xl text-xs font-semibold text-[#0B1E34] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs">
                          <UploadCloud className="w-4 h-4 text-slate-500" /> Upload Passport
                        </button>
                      )}
                    </div>
                  );
                })()}

                {(() => {
                  const doc = findDoc('diploma') || findDoc('certificate');
                  return (
                    <div className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-colors w-full">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                            <Award className="w-5 h-5" />
                          </div>
                          {getDocStatusBadge(doc)}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#0B1E34]">Graduation Diploma</h3>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                            High School Certificate (HSSC/A-Levels) or Bachelor&apos;s Degree certificate.
                          </p>
                        </div>
                      </div>
                      {doc ? (
                        <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                          <span className="font-medium text-slate-700 truncate max-w-[180px]">
                            {doc.fileName || doc.originalName || 'Diploma.pdf'}
                          </span>
                          {doc.fileUrl && (
                            <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="text-purple-700 hover:text-purple-800 font-semibold flex items-center gap-1 text-[11px]">
                              <Eye className="w-3 h-3" /> View
                            </a>
                          )}
                        </div>
                      ) : (
                        <button type="button" onClick={onGoToVault} className="w-full py-2.5 bg-white border border-dashed border-slate-300 hover:border-purple-400 rounded-xl text-xs font-semibold text-purple-700 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs">
                          <UploadCloud className="w-4 h-4 text-purple-600" /> Upload Diploma
                        </button>
                      )}
                    </div>
                  );
                })()}

                {(() => {
                  const doc = findDoc('transcript');
                  return (
                    <div className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-colors w-full">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                            <FileCheck className="w-5 h-5" />
                          </div>
                          {getDocStatusBadge(doc)}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#0B1E34]">Official Transcript</h3>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                            Complete semester-by-semester mark sheet with institutional grading scale.
                          </p>
                        </div>
                      </div>
                      {doc ? (
                        <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                          <span className="font-medium text-slate-700 truncate max-w-[180px]">
                            {doc.fileName || doc.originalName || 'Transcript.pdf'}
                          </span>
                          {doc.fileUrl && (
                            <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="text-amber-700 hover:text-amber-800 font-semibold flex items-center gap-1 text-[11px]">
                              <Eye className="w-3 h-3" /> View
                            </a>
                          )}
                        </div>
                      ) : (
                        <button type="button" onClick={onGoToVault} className="w-full py-2.5 bg-white border border-dashed border-slate-300 hover:border-amber-400 rounded-xl text-xs font-semibold text-amber-700 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs">
                          <UploadCloud className="w-4 h-4 text-amber-600" /> Upload Transcript
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {/* ──────────────── SUB-TAB 4: OTHER DOCUMENTS ──────────────── */}
          {subTab === 'other' && (
            <div className="space-y-6 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#0B1E34]">Supplementary Documents</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Optional records for scholarship waiver upgrades, graduate admissions, and visa files.
                  </p>
                </div>
                {onGoToVault && (
                  <button
                    onClick={onGoToVault}
                    className="px-4 py-2 bg-[#0B1E34] hover:bg-[#163050] text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-2 self-start cursor-pointer shadow-xs"
                  >
                    <UploadCloud className="w-3.5 h-3.5 text-sky-400" />
                    Open Vault Uploader
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                {[
                  {
                    key: 'language_cert',
                    title: 'Language Certificate (IELTS / TOEFL / TÖMER)',
                    desc: 'Proof of English or Turkish proficiency to exempt from preparatory school.',
                  },
                  {
                    key: 'cv',
                    title: 'Curriculum Vitae (CV / Resume)',
                    desc: 'Detailed chronological background for Master and Ph.D. scholarship applications.',
                  },
                  {
                    key: 'recommendation',
                    title: 'Letter of Recommendation (LOR)',
                    desc: 'Signed letters from professors or academic supervisors.',
                  },
                  {
                    key: 'denklik',
                    title: 'Equivalence Certificate (MEB Denklik)',
                    desc: 'Turkish Ministry of National Education certificate of equivalency.',
                  },
                ].map((item) => {
                  const doc = findDoc(item.key);
                  return (
                    <div
                      key={item.key}
                      className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex items-center justify-between gap-4 w-full"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-[#0B1E34]">{item.title}</h4>
                          {getDocStatusBadge(doc)}
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                      {doc ? (
                        doc.fileUrl && (
                          <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="p-2 text-[#1170a8] hover:bg-sky-50 rounded-lg text-xs font-semibold flex items-center gap-1 shrink-0">
                            <Eye className="w-4 h-4" /> View
                          </a>
                        )
                      ) : (
                        <button type="button" onClick={onGoToVault} className="px-3 py-1.5 bg-white border border-slate-200 hover:border-[#0B1E34] text-slate-700 text-xs font-semibold rounded-lg shrink-0 transition-colors cursor-pointer shadow-2xs">
                          Upload
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ──────────────── SUB-TAB 5: SECURITY (BALANCED HORIZONTAL ROW) ──────────────── */}
          {subTab === 'security' && (
            <form onSubmit={handleSaveSecurity} className="space-y-6 w-full">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#0B1E34]">Change Password</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Keep your student portal account and admissions records protected.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Current Password <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    value={securityForm.currentPassword}
                    onChange={(e) => setSecurityForm({ ...securityForm, currentPassword: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    New Password <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    value={securityForm.newPassword}
                    onChange={(e) => setSecurityForm({ ...securityForm, newPassword: e.target.value })}
                    placeholder="Minimum 8 characters"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Confirm New Password <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    value={securityForm.confirmPassword}
                    onChange={(e) => setSecurityForm({ ...securityForm, confirmPassword: e.target.value })}
                    placeholder="Re-enter new password"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
                <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0" />
                <p className="text-[11px] text-slate-600">
                  Password changes will require you to log in again on other active mobile and desktop devices.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#0B1E34] hover:bg-[#163050] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {saving && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                  Update Password
                </button>
              </div>
            </form>
          )}

          {/* ──────────────── SUB-TAB 6: BANK ACCOUNT ──────────────── */}
          {subTab === 'bank' && (
            <form onSubmit={handleSaveBank} className="space-y-6 w-full">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#0B1E34]">Bank Account &amp; SWIFT Details</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Used exclusively for conditional tuition deposit refunds or direct scholarship disbursements.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3 w-full">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
                  Under Turkish University regulations, in the event of visa refusal, initial conditional offer deposits are refunded directly to the applicant&apos;s verified international bank account within 14–21 business days.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Account Beneficiary Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={bankForm.accountHolderName}
                    onChange={(e) => setBankForm({ ...bankForm, accountHolderName: e.target.value })}
                    placeholder="Must match Passport Name"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Bank Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={bankForm.bankName}
                    onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                    placeholder="e.g. Habib Bank Limited / Ziraat Bankası"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Branch City &amp; Country
                  </label>
                  <input
                    type="text"
                    value={bankForm.branchCity}
                    onChange={(e) => setBankForm({ ...bankForm, branchCity: e.target.value })}
                    placeholder="e.g. Blue Area, Islamabad"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Currency of Account
                  </label>
                  <select
                    value={bankForm.currency}
                    onChange={(e) => setBankForm({ ...bankForm, currency: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                  >
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="TRY">TRY - Turkish Lira</option>
                    <option value="PKR">PKR - Pakistani Rupee</option>
                    <option value="AED">AED - UAE Dirham</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    IBAN (International Bank Account Number) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={bankForm.iban}
                    onChange={(e) => setBankForm({ ...bankForm, iban: e.target.value.toUpperCase() })}
                    placeholder="e.g. PK36HABB0000001234567801"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-medium text-slate-800 uppercase focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    SWIFT / BIC Code <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={bankForm.swiftCode}
                    onChange={(e) => setBankForm({ ...bankForm, swiftCode: e.target.value.toUpperCase() })}
                    placeholder="e.g. HABBPKKA"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-medium text-slate-800 uppercase focus:outline-none focus:ring-2 focus:ring-[#0B1E34]/15"
                  />
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Secured with 256-bit institutional encryption for refund processing.
                </span>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#0B1E34] hover:bg-[#163050] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {saving && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                  Save Bank Account
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}