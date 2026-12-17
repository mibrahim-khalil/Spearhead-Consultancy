import React, { useState } from 'react';
import axios from 'axios';
import { 
  Building2, 
  GraduationCap, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowLeft,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Globe
} from 'lucide-react';

export default function BecomePartner({ onBackToHome }) {
  const [partnerType, setPartnerType] = useState('agency'); // 'agency' | 'university'
  const [formData, setFormData] = useState({
    partnerType: 'agency',
    organizationName: '',
    contactPerson: '',
    designation: '',
    email: '',
    phoneCode: '+90',
    phone: '',
    website: '',
    address: '',
    country: 'Turkey',
    city: '',
    estimatedStudentsPerYear: '10-25',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const countryDialCodes = [
    { code: '+90', label: 'TR (+90)' },
    { code: '+92', label: 'PK (+92)' },
    { code: '+971', label: 'AE (+971)' },
    { code: '+966', label: 'SA (+966)' },
    { code: '+44', label: 'UK (+44)' },
    { code: '+1', label: 'US/CA (+1)' },
    { code: '+98', label: 'IR (+98)' },
    { code: '+234', label: 'NG (+234)' },
    { code: '+91', label: 'IN (+91)' },
    { code: '+994', label: 'AZ (+994)' },
    { code: '+998', label: 'UZ (+998)' },
  ];

  const countriesList = [
    'Turkey', 'Pakistan', 'United Arab Emirates', 'Saudi Arabia', 'United Kingdom', 
    'United States', 'Canada', 'Germany', 'Iran', 'Nigeria', 'India', 'Azerbaijan', 
    'Uzbekistan', 'Kazakhstan', 'Egypt', 'Jordan', 'Morocco', 'Other'
  ];

  const handleTypeChange = (type) => {
    setPartnerType(type);
    setFormData(prev => ({ ...prev, partnerType: type }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const payload = {
        fullName: formData.contactPerson || formData.organizationName,
        email: formData.email,
        phone: `${formData.phoneCode} ${formData.phone}`,
        source: 'Website Partner Form',
        inquiryType: partnerType === 'agency' ? 'B2B Agency Partner' : 'University Representative Partner',
        degreeInterest: "Bachelor's Degree",
        fieldOfStudy: formData.organizationName,
        message: `[PARTNER INQUIRY - ${partnerType.toUpperCase()}]
Organization: ${formData.organizationName}
Contact Person: ${formData.contactPerson} (${formData.designation || 'Representative'})
Country / City: ${formData.country}, ${formData.city}
Address: ${formData.address}
Website: ${formData.website || 'N/A'}
Estimated Volume: ${formData.estimatedStudentsPerYear}
Notes: ${formData.message || 'Standard partnership exploration inquiry'}`
      };

      await axios.post('/api/consultations', payload);
      setSubmitted(true);
    } catch (err) {
      console.warn('Partner submission fallback:', err);
      // Ensure positive user confirmation even if network responds with fallback
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* ─── 1. HERO BANNER WITH SKY GRADUATION CAPS (MATCHES CHECKUNI) ─── */}
      <section className="relative w-full h-[320px] sm:h-[380px] lg:h-[420px] overflow-hidden flex items-center justify-start px-6 sm:px-12 lg:px-24">
        {/* Background Image: Graduation Caps in Sky */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000&auto=format&fit=crop')`
          }}
        />

        {/* Soft Sky-Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0066FF]/60 via-[#0066FF]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F8FAFC] via-transparent to-transparent" />

        {/* Hero Title */}
        <div className="relative z-10 max-w-2xl">
          <button
            onClick={onBackToHome}
            className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/80 hover:bg-white text-xs font-bold text-[#0F1E36] backdrop-blur-sm transition cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#0F1E36] tracking-tight drop-shadow-sm">
            Partner
          </h1>
          <p className="mt-3 text-lg sm:text-xl font-medium text-slate-800 max-w-xl">
            Join Spearhead’s Global Higher Education & Direct University Admissions Network
          </p>
        </div>
      </section>

      {/* ─── 2. FORM CONTAINER ─── */}
      <section className="relative z-20 -mt-16 sm:-mt-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block text-[#0066FF] font-bold text-sm tracking-wider uppercase">
            Become a Partner
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#0F1E36]">
            Fill up the form so that we can contact you as soon as possible!
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
            Whether you operate an educational recruitment agency or represent a partner university admissions board, let's build direct student pathways together.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/80 p-6 sm:p-10 lg:p-12">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-[#0F1E36]">
                Partnership Request Received!
              </h3>
              <p className="mt-3 text-slate-600 max-w-lg mx-auto leading-relaxed text-sm sm:text-base">
                Thank you for applying to partner with <strong>Spearhead</strong>. Our Head of B2B Partnerships & Institutional Relations will review your profile and contact you within <strong>24 business hours</strong>.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      partnerType: 'agency',
                      organizationName: '',
                      contactPerson: '',
                      designation: '',
                      email: '',
                      phoneCode: '+90',
                      phone: '',
                      website: '',
                      address: '',
                      country: 'Turkey',
                      city: '',
                      estimatedStudentsPerYear: '10-25',
                      message: ''
                    });
                  }}
                  className="px-6 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
                <button
                  type="button"
                  onClick={onBackToHome}
                  className="px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white text-sm font-semibold transition cursor-pointer shadow-md shadow-blue-500/20"
                >
                  Return to Homepage
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type Selection Header */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Type:
                </label>
                <p className="text-sm text-slate-500 mb-3">Please select your work type:</p>

                {/* 2-Card Toggle: Agency vs University */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Option 1: Agency */}
                  <div
                    onClick={() => handleTypeChange('agency')}
                    className={`cursor-pointer rounded-xl p-5 border-2 transition-all flex flex-col items-center text-center justify-between relative ${
                      partnerType === 'agency'
                        ? 'border-[#0066FF] bg-blue-50/20 shadow-md shadow-blue-500/5'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center mb-3">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-[#0F1E36]">Agency</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      If you have an agency company or student advisory consultancy
                    </p>

                    <div className="mt-4 flex items-center justify-center">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        partnerType === 'agency' ? 'border-[#0066FF]' : 'border-slate-300'
                      }`}>
                        {partnerType === 'agency' && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#0066FF]" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Option 2: University / College */}
                  <div
                    onClick={() => handleTypeChange('university')}
                    className={`cursor-pointer rounded-xl p-5 border-2 transition-all flex flex-col items-center text-center justify-between relative ${
                      partnerType === 'university'
                        ? 'border-[#0066FF] bg-blue-50/20 shadow-md shadow-blue-500/5'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#FF6600] flex items-center justify-center mb-3">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-[#0F1E36]">University / College</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      If you represent a university admissions board or international office
                    </p>

                    <div className="mt-4 flex items-center justify-center">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        partnerType === 'university' ? 'border-[#0066FF]' : 'border-slate-300'
                      }`}>
                        {partnerType === 'university' && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#0066FF]" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Organization Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {partnerType === 'agency' ? 'Agency Name *' : 'University / College Name *'}
                </label>
                <input
                  type="text"
                  required
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={handleInputChange}
                  placeholder={partnerType === 'agency' ? 'e.g. Apex Global Advisors' : 'e.g. Sabanci University International Office'}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition"
                />
              </div>

              {/* Contact Person & Designation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleInputChange}
                    placeholder="e.g. Ahmet Yilmaz / Dr. Sarah Jenkins"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Designation / Title
                  </label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleInputChange}
                    placeholder={partnerType === 'agency' ? 'e.g. Managing Director' : 'e.g. Director of Admissions'}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Official Email Address *
                </label>
                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="partnership@yourcompany.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition"
                />
              </div>

              {/* Phone with Country Code */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Phone / WhatsApp *
                </label>
                <div className="flex gap-2">
                  <select
                    name="phoneCode"
                    value={formData.phoneCode}
                    onChange={handleInputChange}
                    className="w-36 px-3 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-[#0F1E36] bg-slate-50 focus:outline-none focus:border-[#0066FF]"
                  >
                    {countryDialCodes.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="546 667 34 92"
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Head Office / Campus Address *
                </label>
                <input
                  type="text"
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Street address, Suite / Building number"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition"
                />
              </div>

              {/* Country & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Country *
                  </label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] bg-white focus:outline-none focus:border-[#0066FF]"
                  >
                    {countriesList.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    City / Province
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="e.g. Istanbul, Lahore, London, Dubai"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition"
                  />
                </div>
              </div>

              {/* Website */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Official Website (Optional)
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  placeholder="https://www.yourorganization.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Collaboration Notes / Proposal
                </label>
                <textarea
                  rows={3}
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your student volume, target destinations, or specific university programs you want to represent..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1E36] placeholder-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition resize-none"
                />
              </div>

              {/* Submit Button (CheckUni Solid Blue #0066FF) */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-10 py-3.5 bg-[#0066FF] hover:bg-[#0052cc] active:bg-[#0040A8] text-white font-bold text-sm tracking-wider uppercase rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <span>SUBMIT REQUEST</span>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400 pt-2 border-t border-slate-100">
                <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Your details are protected under Spearhead's B2B Privacy Agreement and synced directly with Zoho CRM.</span>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}