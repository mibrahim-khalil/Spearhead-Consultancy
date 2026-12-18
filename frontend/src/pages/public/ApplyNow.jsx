// Exact file location: frontend/src/pages/public/ApplyNow.jsx

import React, { useState } from 'react';
import axios from 'axios';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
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

// Split the disclaimer paragraph into separate points (1., 2., 3., ...)
const DISCLAIMER_POINTS = DISCLAIMER_TEXT.split(/\s+(?=\d+\.\s)/)
  .map((point) => point.replace(/^\d+\.\s*/, '').trim())
  .filter(Boolean);

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-[#F8FBFE] px-4 py-3 text-sm text-[#14305A] placeholder:text-slate-400 outline-none transition focus:border-[#1F7AAE] focus:bg-white focus:ring-4 focus:ring-[#1F7AAE]/15';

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
    <section className="overflow-hidden rounded-3xl border border-white bg-white/90 shadow-[0_12px_40px_-14px_rgba(20,48,90,0.22)] backdrop-blur-sm">
      <div className="bg-gradient-to-r from-[#14305A] to-[#0B2A5C] px-5 py-4 sm:px-7">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#FCC434] sm:text-sm">
          {title}
        </h3>
      </div>
      <div className="h-0.5 bg-gradient-to-r from-[#F5B73B] via-[#FCC434] to-[#F5B73B]/10" />
      <div className="p-5 sm:p-7">{children}</div>
    </section>
  );
}

function Field({ label, required = false, className = '', children }) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-xs font-bold text-[#14305A]">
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
    <div className="flex flex-wrap gap-2.5 pt-1">
      {options.map((opt) => {
        const checked = isChecked(opt);
        return (
          <label
            key={opt}
            className={`inline-flex cursor-pointer select-none items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
              checked
                ? 'border-[#1F7AAE] bg-[#EAF3FA] text-[#14305A] shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-[#1F7AAE]/50 hover:text-[#14305A]'
            }`}
          >
            <input
              type={multi ? 'checkbox' : 'radio'}
              name={name}
              value={opt}
              checked={checked}
              onChange={() => onChange(opt)}
              className="h-4 w-4 cursor-pointer accent-[#14305A]"
            />
            {opt}
          </label>
        );
      })}
    </div>
  );
}

function ReadinessItem({ item, value, onChange }) {
  return (
    <div className="space-y-2.5 rounded-2xl border border-slate-100 bg-[#F8FBFE] p-4">
      <p className="text-xs font-semibold leading-snug text-[#14305A]">{item.label}</p>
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
      <div className="flex min-h-[70vh] items-center justify-center px-6 py-16 sm:py-24">
        <div className="w-full max-w-xl space-y-6 rounded-3xl border border-white bg-white/95 p-8 text-center shadow-2xl sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF3FA] text-[#1F7AAE] shadow-inner">
            <CheckCircle2 className="h-10 w-10 stroke-[2.2]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-[#14305A] sm:text-3xl">
              Enrollment Form Received!
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Thank you, <strong className="text-[#14305A]">{submitted.fullName}</strong>. Your
              enrollment form has been assigned to a Spearhead counsellor.
            </p>
          </div>

          {submitted.referenceNo && (
            <div className="rounded-2xl bg-gradient-to-br from-[#14305A] to-[#0B2A5C] p-5 text-white shadow-lg">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FCC434]">
                Your Reference Number
              </p>
              <p className="mt-1 font-mono text-xl font-bold">{submitted.referenceNo}</p>
              <p className="mt-1 text-[11px] text-slate-300">Please keep this for your records.</p>
            </div>
          )}

          <div className="space-y-1.5 rounded-2xl border border-[#1F7AAE]/20 bg-[#EAF3FA]/60 p-4 text-left text-xs text-slate-600">
            <p className="flex items-center gap-1.5 font-bold text-[#1F7AAE]">
              <Sparkles className="h-4 w-4" /> Next Steps:
            </p>
            <p>
              • Our counsellor will contact you on <strong>{submitted.contact}</strong>.
            </p>
            <p>
              • Check your inbox at <strong>{submitted.email}</strong> for next steps.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
            <button
              onClick={onBackToHome}
              className="cursor-pointer rounded-xl bg-[#14305A] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#0c1f3d]"
            >
              Back to Homepage
            </button>
            <button
              onClick={resetForm}
              className="cursor-pointer rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-[#14305A] transition hover:bg-white"
            >
              Submit Another Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-8">
          <button
            onClick={onBackToHome}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#14305A]/70 transition hover:text-[#1F7AAE]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to homepage</span>
          </button>
        </div>

        <div className="mb-10 space-y-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F5B73B]/40 bg-white/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#946500] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#F5B73B]" />
            Official Enrollment Form
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#14305A] sm:text-4xl md:text-5xl">
            Join Thousands Of <span className="text-[#1F7AAE]">Happy Students!</span>
          </h1>
          <p className="text-sm font-medium text-[#5B6B82] sm:text-base">
            Fill up the form so that we can contact you as soon as possible!
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Form header */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#14305A] via-[#0B2A5C] to-[#14305A] px-6 py-6 shadow-xl">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#F5B73B]/15 blur-3xl" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-md">
                  <img
                    src="/spearhead-logo.png"
                    alt="Spearhead Consultants"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#FCC434]">
                    Spearhead Consultants
                  </p>
                  <h2 className="text-lg font-bold text-white">Student Initial Enrollment Form</h2>
                  <p className="text-xs text-slate-300">
                    Turkey Education Consultancy | Student Registration
                  </p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center rounded-full border border-[#F5B73B]/40 bg-[#F5B73B]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FCC434]">
                Primary Destination: Turkey
              </span>
            </div>
            <div className="relative mt-5 h-0.5 bg-gradient-to-r from-[#F5B73B] via-[#FCC434] to-transparent" />
          </div>

          {/* SECTION A */}
          <SectionCard title="Section A – Student Personal Information">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
            <div className="space-y-5">
              {DOC_ITEMS_LEFT.map((left, i) => {
                const right = DOC_ITEMS_RIGHT[i];
                return (
                  <div key={left.key} className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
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

              <div className="grid grid-cols-1 gap-5 pt-3 md:grid-cols-2">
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
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
            <ol className="space-y-3 rounded-2xl border border-slate-200 bg-[#F8FBFE] p-5">
              {DISCLAIMER_POINTS.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-xs leading-relaxed text-slate-600">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14305A] text-[10px] font-bold text-[#FCC434]">
                    {i + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>

            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FBFE] p-4 text-[#14305A]/85">
              <input
                type="checkbox"
                checked={form.declarationAccepted}
                onChange={(e) => setField('declarationAccepted', e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 cursor-pointer accent-[#14305A]"
              />
              <span className="text-xs italic leading-relaxed">{DECLARATION_TEXT}</span>
            </label>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <TextField
                label="Type your full name as signature"
                required
                value={form.signatureName}
                onChange={set('signatureName')}
                placeholder="Full name"
              />
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border-l-4 border-[#F5B73B] bg-[#FFF9E9] p-3.5 text-[11px] leading-relaxed text-[#5b4a1c]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#946500]" />
              <span>{FEE_NOTICE}</span>
            </div>
          </SectionCard>

          <div className="flex flex-col items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#F5B73B] to-[#FCC434] px-10 py-4 text-sm font-extrabold uppercase tracking-wider text-[#14305A] shadow-lg shadow-[#F5B73B]/30 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Submitting Form...</span>
                </>
              ) : (
                <>
                  <span>Submit Enrollment Form</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
            <p className="text-center text-[11px] text-[#5B6B82]">
              Your information is kept confidential and used only for your application.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}