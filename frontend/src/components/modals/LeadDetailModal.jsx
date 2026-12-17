// Exact file location: frontend/src/components/modals/LeadDetailModal.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { X, FileDown, Save, Pencil, XCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { exportLeadPdf } from '../../utils/exportLeadPdf';
import {
  STUDY_LEVELS,
  GENDER_OPTIONS,
  INTAKE_OPTIONS,
  LANGUAGE_OPTIONS,
  YES_NO_OPTIONS,
  STATUS_OPTIONS,
  LEAD_SOURCE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  LEAD_STATUS_OPTIONS,
  DOC_ITEMS_LEFT,
  DOC_ITEMS_RIGHT
} from '../../constants/enrollmentForm';

const pad = (n) => String(n).padStart(2, '0');

const todayText = () => {
  const d = new Date();
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};

const getPath = (obj, path) =>
  path
    .split('.')
    .reduce((acc, key) => (acc === undefined || acc === null ? undefined : acc[key]), obj);

const setPath = (obj, path, value) => {
  const keys = path.split('.');
  const copy = { ...obj };
  let node = copy;
  keys.slice(0, -1).forEach((key) => {
    node[key] = { ...(node[key] || {}) };
    node = node[key];
  });
  node[keys[keys.length - 1]] = value;
  return copy;
};

const DOC_FIELDS = [...DOC_ITEMS_LEFT, ...DOC_ITEMS_RIGHT].map((item) => ({
  path: `documentReadiness.${item.key}`,
  label: item.label,
  type: 'select',
  options: STATUS_OPTIONS
}));

// Each field: path (dot notation into the lead), label, optional type, options, wide, staffOnly.
// staffOnly fields can be edited on consultation leads too; all others need an enrollment form.
const SECTIONS = [
  {
    title: 'Section A – Student Personal Information',
    fields: [
      { path: 'fullName', label: 'Full Name' },
      { path: 'fatherName', label: "Father's Name" },
      { path: 'cnic', label: 'CNIC / B-Form' },
      { path: 'dateOfBirth', label: 'Date of Birth (DD/MM/YYYY)', placeholder: 'DD/MM/YYYY' },
      { path: 'gender', label: 'Gender', type: 'select', options: GENDER_OPTIONS },
      { path: 'phone', label: 'Contact Number' },
      { path: 'whatsappNumber', label: 'WhatsApp' },
      { path: 'email', label: 'Email', type: 'email' },
      { path: 'currentCity', label: 'Current City / Address', wide: true }
    ]
  },
  {
    title: 'Section B – Educational Background',
    fields: [
      { path: 'lastQualification', label: 'Last Qualification' },
      { path: 'lastDegreeProgram', label: 'Degree / Program' },
      { path: 'passingYear', label: 'Passing Year' },
      { path: 'institution', label: 'Institution' },
      { path: 'obtainedMarks', label: 'Obtained Marks / CGPA' },
      { path: 'totalMarks', label: 'Total Marks / CGPA' },
      {
        path: 'studyLevels',
        label: 'Study Level Applying For',
        type: 'multi',
        options: STUDY_LEVELS,
        wide: true
      },
      { path: 'intendedFieldOfStudy', label: 'Intended Field of Study' },
      { path: 'preferredUniversity', label: 'Preferred University' }
    ]
  },
  {
    title: 'Section C – Document Readiness',
    fields: [
      ...DOC_FIELDS,
      { path: 'passportExpiryDate', label: 'Passport Expiry (DD/MM/YYYY)', placeholder: 'DD/MM/YYYY' },
      { path: 'languageTestScore', label: 'Language Test / Score' }
    ]
  },
  {
    title: 'Section D – Study Preferences',
    fields: [
      { path: 'preferredIntake', label: 'Preferred Intake', type: 'select', options: INTAKE_OPTIONS },
      { path: 'preferredStudyLocation', label: 'Preferred Location in Turkey' },
      {
        path: 'scholarshipRequired',
        label: 'Scholarship Required',
        type: 'select',
        options: YES_NO_OPTIONS
      },
      {
        path: 'preferredStudyLanguage',
        label: 'Preferred Study Language',
        type: 'select',
        options: LANGUAGE_OPTIONS
      },
      { path: 'estimatedBudgetPKR', label: 'Estimated Annual Budget (PKR)', wide: true }
    ]
  },
  {
    title: 'Section E – Internal Counsellor Information (Staff Only)',
    card: true,
    fields: [
      { path: 'internal.counsellorName', label: 'Counsellor Name', staffOnly: true },
      {
        path: 'internal.registrationDate',
        label: 'Registration Date (DD/MM/YYYY)',
        placeholder: 'DD/MM/YYYY',
        staffOnly: true
      },
      {
        path: 'internal.formFeeReceived',
        label: 'Form Fee Received (PKR 500)',
        type: 'select',
        options: YES_NO_OPTIONS,
        staffOnly: true
      },
      {
        path: 'internal.leadSource',
        label: 'Lead Source',
        type: 'select',
        options: LEAD_SOURCE_OPTIONS,
        staffOnly: true
      },
      {
        path: 'internal.paymentMethod',
        label: 'Payment Method',
        type: 'select',
        options: PAYMENT_METHOD_OPTIONS,
        staffOnly: true
      },
      { path: 'internal.receiptRef', label: 'Receipt / Ref No.', staffOnly: true },
      {
        path: 'internal.paymentConfirmed',
        label: 'Payment Confirmed (PKR 500)',
        type: 'bool',
        staffOnly: true
      },
      {
        path: 'status',
        label: 'Lead Status',
        type: 'select',
        options: LEAD_STATUS_OPTIONS,
        staffOnly: true
      },
      {
        path: 'internal.remarks',
        label: 'Initial Assessment / Counsellor Remarks',
        type: 'textarea',
        wide: true,
        staffOnly: true
      }
    ]
  }
];

const ALL_FIELDS = SECTIONS.flatMap((section) => section.fields);

// Builds the editable form state from a lead record.
const buildForm = (lead) => {
  let form = {};
  ALL_FIELDS.forEach((field) => {
    let value = getPath(lead, field.path);
    if (field.type === 'multi') {
      value = Array.isArray(value) ? [...value] : [];
    } else if (field.type === 'bool') {
      value = Boolean(value);
    } else if (value === undefined || value === null) {
      value = '';
    }
    if (field.path === 'internal.registrationDate' && !value) {
      value = todayText();
    }
    form = setPath(form, field.path, value);
  });
  return form;
};

const isEmpty = (value) =>
  value === undefined ||
  value === null ||
  value === '' ||
  (Array.isArray(value) && value.length === 0);

const smallInput =
  'w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 outline-none focus:border-[#1170a8]';

function Info({ label, value }) {
  const shown = isEmpty(value)
    ? '—'
    : Array.isArray(value)
      ? value.join(', ')
      : typeof value === 'boolean'
        ? value
          ? 'Yes'
          : 'No'
        : String(value);

  return (
    <div className="p-3 rounded-xl bg-white border border-slate-100">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-800 break-words">{shown}</p>
    </div>
  );
}

function Section({ title, card = false, children }) {
  return (
    <div className="space-y-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">{title}</h4>
      {card ? (
        <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200">{children}</div>
      ) : (
        children
      )}
    </div>
  );
}

function SmallField({ label, children }) {
  return (
    <div className="space-y-1">
      <label className="block text-[11px] font-bold text-slate-500">{label}</label>
      {children}
    </div>
  );
}

function FieldInput({ field, value, onChange }) {
  if (field.type === 'select') {
    return (
      <select
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className={smallInput}
      >
        <option value="">Select</option>
        {field.options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === 'multi') {
    const selected = Array.isArray(value) ? value : [];
    return (
      <div className="flex flex-wrap gap-2">
        {field.options.map((option) => {
          const checked = selected.includes(option);
          return (
            <label
              key={option}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() =>
                  onChange(
                    checked
                      ? selected.filter((item) => item !== option)
                      : [...selected, option]
                  )
                }
                className="accent-[#0F1E36]"
              />
              {option}
            </label>
          );
        })}
      </div>
    );
  }

  if (field.type === 'textarea') {
    return (
      <textarea
        rows={3}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className={`${smallInput} resize-none`}
      />
    );
  }

  return (
    <input
      type={field.type === 'email' ? 'email' : 'text'}
      value={value ?? ''}
      placeholder={field.placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={smallInput}
    />
  );
}

function FieldRow({ field, canEdit, form, current, onChange }) {
  const span = field.wide ? 'sm:col-span-2' : '';

  if (!canEdit) {
    return (
      <div className={span}>
        <Info label={field.label} value={getPath(current, field.path)} />
      </div>
    );
  }

  const value = getPath(form, field.path);
  const change = (next) => onChange(field.path, next);

  if (field.type === 'bool') {
    return (
      <div className={`${span} flex items-center`}>
        <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) => change(e.target.checked)}
            className="w-4 h-4 accent-[#0F1E36]"
          />
          {field.label}
        </label>
      </div>
    );
  }

  return (
    <div className={span}>
      <SmallField label={field.label}>
        <FieldInput field={field} value={value} onChange={change} />
      </SmallField>
    </div>
  );
}

export default function LeadDetailModal({ lead, onClose, onUpdated }) {
  const [current, setCurrent] = useState(lead);
  const [form, setForm] = useState(() => buildForm(lead));
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    setCurrent(lead);
    setForm(buildForm(lead));
    setEditing(false);
  }, [lead]);

  useEffect(() => {
    setSaveMsg({ type: '', text: '' });
  }, [lead?._id]);

  if (!lead || !current) return null;

  const isEnrollment = current.formType === 'enrollment';
  const fullName = current.fullName || current.name || 'Anonymous Lead';
  const email = current.email || '';
  const phone = current.phone || '';
  const reference =
    current.referenceNo || `LEAD-${String(current._id || '').slice(-6).toUpperCase()}`;
  const submittedOn = current.createdAt
    ? new Date(current.createdAt).toLocaleString('en-GB')
    : '—';

  const handleFieldChange = (path, value) => {
    setForm((prev) => setPath(prev, path, value));
  };

  const startEdit = () => {
    setForm(buildForm(current));
    setSaveMsg({ type: '', text: '' });
    setEditing(true);
  };

  const cancelEdit = () => {
    setForm(buildForm(current));
    setSaveMsg({ type: '', text: '' });
    setEditing(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveMsg({ type: '', text: '' });
    try {
      const token =
        localStorage.getItem('spearhead_token') || localStorage.getItem('token') || '';
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
      const { data } = await axios.put(`/api/v1/leads/${current._id}`, form, config);
      const updated = data?.lead || current;
      setCurrent(updated);
      setForm(buildForm(updated));
      setEditing(false);
      setSaveMsg({
        type: 'success',
        text: 'Lead details saved. Export PDF now to get the updated form.'
      });
      if (onUpdated) onUpdated(updated);
    } catch (err) {
      setSaveMsg({
        type: 'error',
        text: err.response?.data?.message || 'Could not save lead details.'
      });
    } finally {
      setSaving(false);
    }
  };

  const handleExport = () => {
    try {
      exportLeadPdf(current);
    } catch (err) {
      console.error('PDF export failed:', err);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-[#0F1E36] px-8 py-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-[#D4A93C] text-[#0F1E36] flex items-center justify-center text-2xl font-black shrink-0">
              {fullName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl font-bold tracking-tight text-white truncate">{fullName}</h3>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#D4A93C]/20 text-[#D4A93C] border border-[#D4A93C]/30">
                  {isEnrollment ? 'Enrollment Form' : 'Lead Inquiry'}
                </span>
                {editing && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-200 border border-sky-400/30">
                    Editing
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Ref {reference} • Submitted {submittedOn}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-8 space-y-8 max-h-[72vh] overflow-y-auto">
          {saveMsg.text && (
            <div
              className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                saveMsg.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {saveMsg.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              )}
              <span>{saveMsg.text}</span>
            </div>
          )}

          {SECTIONS.map((section) => (
            <Section key={section.title} title={section.title} card={section.card}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {section.fields.map((field) => (
                  <FieldRow
                    key={field.path}
                    field={field}
                    canEdit={editing && (isEnrollment || Boolean(field.staffOnly))}
                    form={form}
                    current={current}
                    onChange={handleFieldChange}
                  />
                ))}
              </div>
            </Section>
          ))}

          <Section title="Declaration">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600">
              {current.declarationAccepted ? (
                <p>
                  Accepted by{' '}
                  <strong className="text-slate-800">{current.signatureName || '—'}</strong> on{' '}
                  {current.declarationAcceptedAt
                    ? new Date(current.declarationAcceptedAt).toLocaleString('en-GB')
                    : '—'}
                </p>
              ) : (
                <p>Declaration not accepted (consultation inquiry).</p>
              )}
              {current.message && (
                <p className="mt-2 text-slate-700">
                  <strong>Message:</strong> {current.message}
                </p>
              )}
            </div>
          </Section>
        </div>

        {/* Footer */}
        <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            {email && (
              <a
                href={`mailto:${email}?subject=Spearhead Study Abroad Consultation`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-700 hover:bg-slate-800 text-white transition"
              >
                Email Student
              </a>
            )}
            {phone && (
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition"
              >
                Call Student
              </a>
            )}
            <button
              onClick={handleExport}
              disabled={editing}
              title={editing ? 'Save your changes first' : 'Export this lead as PDF'}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#1170a8] hover:bg-[#0e5b8a] text-white transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <FileDown className="w-3.5 h-3.5" />
              Export PDF
            </button>
          </div>

          <div className="flex items-center gap-2">
            {editing ? (
              <>
                <button
                  onClick={cancelEdit}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold bg-slate-200 hover:bg-slate-300 text-slate-700 transition disabled:opacity-50"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-[#0F1E36] hover:bg-[#0c1f3d] text-white transition cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={startEdit}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 transition cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-slate-200 hover:bg-slate-300 text-slate-700 transition"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}