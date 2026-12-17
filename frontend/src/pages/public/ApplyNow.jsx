// Exact file location: frontend/src/pages/public/ApplyNow.jsx

import React, { useState } from 'react';
import axios from 'axios';
import { CheckCircle2, AlertCircle, Loader2, Sparkles, ArrowLeft } from 'lucide-react';
import {
  STUDY_LEVELS,
  GENDER_OPTIONS,
  INTAKE_OPTIONS,
  LANGUAGE_OPTIONS,
  YES_NO_OPTIONS,
  STATUS_OPTIONS,
  DOC_ITEMS_LEFT,
  DOC_ITEMS_RIGHT,
  DISCLAIMER_TEXT,
  DECLARATION_TEXT,
  FEE_NOTICE
} from '../../constants/enrollmentForm';

const DATE_RE = /^\d{2}\/\d{2}\/\d{4}$/;

const inputCls =
  'w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 text-sm outline-none transition bg-white';

const createInitialForm = (program = '') => ({
  fullName: '',
  fatherName: '',
  cnic: '',
  dateOfBirth: '',
  gender: '',
  contactNumber: '',
  whatsappNumber: '',
  email: '',
  currentCity: '',

  lastQualification: '',
  lastDegreeProgram: '',
  passingYear: '',
  institution: '',
  obtainedMarks: '',
  totalMarks: '',
  studyLevels: [],
  intendedFieldOfStudy: program || '',
  preferredUniversity: '',

  documentReadiness: {
    passport: '',
    matric: '',
    intermediate: '',
    bachelorsTranscript: '',
    mastersTranscript: '',
    educationalAttested: '',
    ibcc: '',
    mofa: '',
    translated: '',
    languageCertificate: ''
  },
  passportExpiryDate: '',
  languageTestScore: '',

  preferredIntake: '',
  preferredStudyLocation: '',
  scholarshipRequired: '',
  preferredStudyLanguage: '',
  estimatedBudgetPKR: '',

  declarationAccepted: false,
  signatureName: ''
});

function SectionCard({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm">
      <div className="bg-[#0F1E36] px-5 py-3 border-b-2 border-[#D4A93C]">
        <h3 className="text-xs sm:text-sm font-bold tracking-wider text-[#D4A93C] uppercase">
          {title}
        </h3>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

function Field({ label, required = false, className = '', children }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label className="block text-xs font-bold text-slate-700">
        {label}
        {required && <span className="text-rose-500"> *</span>}
      </label>
      {children}
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
  required = false,
  type = 'text',
  placeholder = '',
  pattern,
  title,
  className = ''
}) {
  return (
    <Field label={label} required={required} className={className}>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        pattern={pattern}
        title={title}
        className={inputCls}
      />
    </Field>
  );
}

function ChoiceGroup({ name, options, value, onChange, multi = false }) {
  const isChecked = (opt) => (multi ? value.includes(opt) : value === opt);

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
      {options.map((opt) => (
        <label
          key={opt}
          className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none"
        >
          <input
            type={multi ? 'checkbox' : 'radio'}
            name={name}
            value={opt}
            checked={isChecked(opt)}
            onChange={() => onChange(opt)}
            className="w-4 h-4 accent-[#0F1E36] cursor-pointer"
          />
          {opt}
        </label>
      ))}
    </div>
  );
}

function ReadinessItem({ item, value, onChange }) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-semibold text-slate-700">{item.label}</p>
      <ChoiceGroup
        name={`doc-${item.key}`}
        options={STATUS_OPTIONS}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default function ApplyNow({ onBackToHome, initialProgram = '' }) {
  const [form, setForm] = useState(() => createInitialForm(initialProgram));
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const setField = (key, value) => {
    setErrorMsg('');
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const set = (key) => (value) => setField(key, value);

  const setReadiness = (key, value) => {
    setForm((prev) => ({
      ...prev,
      documentReadiness: { ...prev.documentReadiness, [key]: value }
    }));
  };

  const toggleStudyLevel = (level) => {
    setErrorMsg('');
    setForm((prev) => ({
      ...prev,
      studyLevels: prev.studyLevels.includes(level)
        ? prev.studyLevels.filter((l) => l !== level)
        : [...prev.studyLevels, level]
    }));
  };

  const showError = (msg) => {
    setErrorMsg(msg);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setSubmitted(null);
    setErrorMsg('');
    setForm(createInitialForm(''));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.studyLevels.length) return showError('Please select at least one study level.');
    if (!DATE_RE.test(form.dateOfBirth)) return showError('Date of birth must be in DD/MM/YYYY format.');
    if (form.passportExpiryDate && !DATE_RE.test(form.passportExpiryDate)) {
      return showError('Passport expiry date must be in DD/MM/YYYY format.');
    }
    if (!form.declarationAccepted) return showError('Please accept the declaration to submit.');

    setLoading(true);
    setErrorMsg('');

    try {
      const payload = {
        ...form,
        formType: 'enrollment',
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        contactNumber: form.contactNumber.trim(),
        signatureName: form.signatureName.trim()
      };

      const { data } = await axios.post('/api/v1/leads', payload);

      setSubmitted({
        referenceNo: data?.referenceNo || '',
        fullName: payload.fullName,
        email: payload.email,
        contact: payload.contactNumber
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message ||
          'Failed to submit the form. Please check your fields and try again.'
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 py-16 sm:py-24 px-6 sm:px-10 flex items-center justify-center">
        <div className="max-w-xl w-full bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1E36]">
              Enrollment Form Received!
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Thank you, <strong className="text-[#0F1E36]">{submitted.fullName}</strong>. Your
              enrollment form has been assigned to a Spearhead counsellor.
            </p>
          </div>

          {submitted.referenceNo && (
            <div className="p-4 rounded-2xl bg-[#0F1E36] text-white">
              <p className="text-[11px] font-bold tracking-wider text-[#D4A93C] uppercase">
                Your Reference Number
              </p>
              <p className="text-xl font-mono font-bold mt-1">{submitted.referenceNo}</p>
              <p className="text-[11px] text-slate-300 mt-1">Please keep this for your records.</p>
            </div>
          )}

          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 text-xs text-slate-600 text-left space-y-1.5">
            <p className="font-bold text-[#0066FF] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Next Steps:
            </p>
            <p>
              • Our counsellor will contact you on <strong>{submitted.contact}</strong>.
            </p>
            <p>
              • Check your inbox at <strong>{submitted.email}</strong> for next steps.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={onBackToHome}
              className="px-6 py-3 rounded-xl bg-[#0066FF] text-white font-bold text-sm shadow-md hover:bg-[#0052cc] transition cursor-pointer"
            >
              Back to Homepage
            </button>
            <button
              onClick={resetForm}
              className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition cursor-pointer"
            >
              Submit Another Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-6 sm:px-10">
        <div className="mb-8">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#0066FF] transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to homepage</span>
          </button>
        </div>

        <div className="text-center space-y-3 mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F1E36] tracking-tight">
            Join Thousands Of Happy Students!
          </h1>
          <p className="text-sm sm:text-base text-slate-500 font-medium">
            Fill up the form so that we can contact you as soon as possible!
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Form header */}
          <div className="bg-[#0F1E36] rounded-2xl px-6 py-5 border-b-2 border-[#D4A93C] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-[#D4A93C] text-xs font-bold tracking-widest uppercase">
                Spearhead Consultants
              </p>
              <h2 className="text-white text-lg font-bold">Student Initial Enrollment Form</h2>
              <p className="text-slate-300 text-xs">Turkey Education Consultancy | Student Registration</p>
            </div>
            <p className="text-[#D4A93C] text-xs font-bold">PRIMARY DESTINATION: TURKEY</p>
          </div>

          {/* SECTION A */}
          <SectionCard title="Section A – Student Personal Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <TextField label="Student Full Name" required value={form.fullName} onChange={set('fullName')} />
              <TextField label="Father's Name" value={form.fatherName} onChange={set('fatherName')} />
              <TextField label="CNIC / B-Form Number" value={form.cnic} onChange={set('cnic')} />
              <TextField
                label="Date of Birth (DD/MM/YYYY)"
                required
                value={form.dateOfBirth}
                onChange={set('dateOfBirth')}
                placeholder="DD/MM/YYYY"
                pattern="\d{2}/\d{2}/\d{4}"
                title="Use the format DD/MM/YYYY"
              />
              <Field label="Gender" className="md:col-span-2">
                <ChoiceGroup
                  name="gender"
                  options={GENDER_OPTIONS}
                  value={form.gender}
                  onChange={set('gender')}
                />
              </Field>
              <TextField
                label="Contact Number"
                required
                type="tel"
                value={form.contactNumber}
                onChange={set('contactNumber')}
                placeholder="+92 300 0000000"
              />
              <TextField
                label="WhatsApp Number"
                type="tel"
                value={form.whatsappNumber}
                onChange={set('whatsappNumber')}
                placeholder="+92 300 0000000"
              />
              <TextField
                label="Email Address"
                required
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="name@example.com"
              />
              <TextField
                label="Current City / Residential Address"
                value={form.currentCity}
                onChange={set('currentCity')}
                className="md:col-span-2"
              />
            </div>
          </SectionCard>

          {/* SECTION B */}
          <SectionCard title="Section B – Educational Background">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <TextField
                label="Last Completed Qualification"
                value={form.lastQualification}
                onChange={set('lastQualification')}
              />
              <TextField
                label="Degree / Program Name"
                value={form.lastDegreeProgram}
                onChange={set('lastDegreeProgram')}
              />
              <TextField label="Passing Year" value={form.passingYear} onChange={set('passingYear')} />
              <TextField
                label="Institution / University"
                value={form.institution}
                onChange={set('institution')}
              />
              <TextField
                label="Obtained Marks / CGPA"
                value={form.obtainedMarks}
                onChange={set('obtainedMarks')}
              />
              <TextField label="Total Marks / CGPA" value={form.totalMarks} onChange={set('totalMarks')} />

              <Field label="Study Level Applying For" required className="md:col-span-2">
                <ChoiceGroup
                  name="studyLevels"
                  options={STUDY_LEVELS}
                  value={form.studyLevels}
                  multi
                  onChange={toggleStudyLevel}
                />
              </Field>

              <TextField
                label="Intended Field of Study"
                required
                value={form.intendedFieldOfStudy}
                onChange={set('intendedFieldOfStudy')}
                placeholder="e.g. Computer Engineering"
              />
              <TextField
                label="Preferred University (if any)"
                value={form.preferredUniversity}
                onChange={set('preferredUniversity')}
              />
            </div>
          </SectionCard>

          {/* SECTION C */}
          <SectionCard title="Section C – Study Abroad Document Readiness">
            <div className="space-y-6">
              {DOC_ITEMS_LEFT.map((left, i) => {
                const right = DOC_ITEMS_RIGHT[i];
                return (
                  <div key={left.key} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                    <ReadinessItem
                      item={left}
                      value={form.documentReadiness[left.key]}
                      onChange={(v) => setReadiness(left.key, v)}
                    />
                    <ReadinessItem
                      item={right}
                      value={form.documentReadiness[right.key]}
                      onChange={(v) => setReadiness(right.key, v)}
                    />
                  </div>
                );
              })}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                <TextField
                  label="Passport Expiry Date (DD/MM/YYYY)"
                  value={form.passportExpiryDate}
                  onChange={set('passportExpiryDate')}
                  placeholder="DD/MM/YYYY"
                  pattern="\d{2}/\d{2}/\d{4}"
                  title="Use the format DD/MM/YYYY"
                />
                <TextField
                  label="Language Test / Score (if any)"
                  value={form.languageTestScore}
                  onChange={set('languageTestScore')}
                />
              </div>
            </div>
          </SectionCard>

          {/* SECTION D */}
          <SectionCard title="Section D – Student's Study Preferences">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Preferred Intake">
                <ChoiceGroup
                  name="preferredIntake"
                  options={INTAKE_OPTIONS}
                  value={form.preferredIntake}
                  onChange={set('preferredIntake')}
                />
              </Field>
              <TextField
                label="Preferred Study Location in Turkey"
                value={form.preferredStudyLocation}
                onChange={set('preferredStudyLocation')}
                placeholder="e.g. Istanbul"
              />
              <Field label="Scholarship Required">
                <ChoiceGroup
                  name="scholarshipRequired"
                  options={YES_NO_OPTIONS}
                  value={form.scholarshipRequired}
                  onChange={set('scholarshipRequired')}
                />
              </Field>
              <Field label="Preferred Study Language">
                <ChoiceGroup
                  name="preferredStudyLanguage"
                  options={LANGUAGE_OPTIONS}
                  value={form.preferredStudyLanguage}
                  onChange={set('preferredStudyLanguage')}
                />
              </Field>
              <TextField
                label="Estimated Annual Budget (PKR)"
                value={form.estimatedBudgetPKR}
                onChange={set('estimatedBudgetPKR')}
                className="md:col-span-2"
              />
            </div>
          </SectionCard>

          {/* DECLARATION */}
          <SectionCard title="Important Disclaimers & Declaration">
            <div className="max-h-44 overflow-y-auto rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
              {DISCLAIMER_TEXT}
            </div>

            <label className="mt-5 flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.declarationAccepted}
                onChange={(e) => setField('declarationAccepted', e.target.checked)}
                required
                className="mt-1 w-4 h-4 accent-[#0F1E36] cursor-pointer"
              />
              <span className="italic text-xs leading-relaxed">{DECLARATION_TEXT}</span>
            </label>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              <TextField
                label="Type your full name as signature"
                required
                value={form.signatureName}
                onChange={set('signatureName')}
                placeholder="Full name"
              />
            </div>

            <p className="text-[11px] text-slate-500 mt-4">{FEE_NOTICE}</p>
          </SectionCard>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3.5 bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-sm uppercase tracking-wider rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Form...</span>
                </>
              ) : (
                'SUBMIT ENROLLMENT FORM'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}