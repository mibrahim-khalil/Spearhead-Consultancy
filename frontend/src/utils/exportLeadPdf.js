// Exact file location: frontend/src/utils/exportLeadPdf.js

import { jsPDF } from 'jspdf';
import {
  GENDER_OPTIONS,
  INTAKE_OPTIONS,
  LANGUAGE_OPTIONS,
  YES_NO_OPTIONS,
  STATUS_OPTIONS,
  LEAD_SOURCE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  DOC_ITEMS_LEFT,
  DOC_ITEMS_RIGHT,
  DISCLAIMER_TEXT,
  DECLARATION_TEXT,
  FEE_NOTICE
} from '../constants/enrollmentForm';

const PAGE_W = 210;
const PAGE_H = 297;
const M = 12;
const CONTENT_W = PAGE_W - M * 2;
const BOTTOM = 272;

const NAVY = [15, 30, 54];
const GOLD = [212, 169, 60];
const INK = [15, 23, 42];
const MUTED = [100, 116, 139];
const BORDER = [203, 213, 225];
const WHITE = [255, 255, 255];
const FEE_BG = [255, 250, 235];

/* ───────────── value helpers ───────────── */

const dash = (value) => {
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (value === undefined || value === null) return '-';
  if (Array.isArray(value)) return value.length ? value.join(', ') : '-';
  const text = String(value).trim();
  return text || '-';
};

const pad = (n) => String(n).padStart(2, '0');

const formatDate = (value) => {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};

const refOf = (lead) =>
  lead?.referenceNo || (lead?._id ? `LEAD-${String(lead._id).slice(-6).toUpperCase()}` : '-');

const safeName = (text) =>
  String(text || 'Student')
    .replace(/[^a-z0-9]+/gi, '_')
    .replace(/^_+|_+$/g, '');

/* ───────────── drawing primitives ───────────── */

const setLabelFont = (doc) => {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.3);
  doc.setTextColor(...MUTED);
};

const setValueFont = (doc) => {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...INK);
};

function drawRunningHeader(ctx) {
  const { doc } = ctx;
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, PAGE_W, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...GOLD);
  doc.text('SPEARHEAD CONSULTANTS  |  STUDENT INITIAL ENROLLMENT FORM', M, 6);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...WHITE);
  doc.text(`Ref: ${ctx.ref}`, PAGE_W - M, 6, { align: 'right' });
  ctx.y = 16;
}

function drawHero(ctx) {
  const { doc } = ctx;
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, PAGE_W, 30, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(...GOLD);
  doc.text('SPEARHEAD CONSULTANTS', M, 12);

  doc.setFontSize(11);
  doc.setTextColor(...WHITE);
  doc.text('STUDENT INITIAL ENROLLMENT FORM', M, 19);

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.5);
  doc.setTextColor(180, 195, 212);
  doc.text('Turkey Education Consultancy | Internal Student Registration', M, 25);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...GOLD);
  doc.text('PRIMARY DESTINATION: TURKEY', PAGE_W - M, 12, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...WHITE);
  doc.text("Programs: Bachelor's | Master's | PhD", PAGE_W - M, 17, { align: 'right' });
  doc.text(`Form Ref / Reg. No.: ${ctx.ref}`, PAGE_W - M, 22, { align: 'right' });

  doc.setFillColor(...GOLD);
  doc.rect(0, 30, PAGE_W, 1, 'F');

  ctx.y = 38;
}

function ensureSpace(ctx, needed) {
  if (ctx.y + needed <= BOTTOM) return;
  ctx.doc.addPage();
  drawRunningHeader(ctx);
}

function sectionBar(ctx, title) {
  ensureSpace(ctx, 14);
  const { doc } = ctx;
  doc.setFillColor(...NAVY);
  doc.rect(M, ctx.y, CONTENT_W, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...GOLD);
  doc.text(title, M + 3, ctx.y + 4.7);
  ctx.y += 7;
  doc.setFillColor(...GOLD);
  doc.rect(M, ctx.y, CONTENT_W, 0.6, 'F');
  ctx.y += 2.5;
}

function drawOptions(doc, options, selected, x, y) {
  const chosen = Array.isArray(selected) ? selected : [selected];
  let cx = x;

  options.forEach((opt) => {
    const on = chosen.includes(opt);

    doc.setDrawColor(...NAVY);
    doc.setLineWidth(0.25);
    doc.rect(cx, y - 2.6, 2.9, 2.9);
    if (on) {
      doc.setFillColor(...NAVY);
      doc.rect(cx + 0.6, y - 2.0, 1.7, 1.7, 'F');
    }

    doc.setFont('helvetica', on ? 'bold' : 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...INK);
    doc.text(opt, cx + 4.2, y);

    cx += 4.2 + doc.getTextWidth(opt) + 5;
  });
}

function cellHeight(doc, cell) {
  if (cell.options) return 12;
  setValueFont(doc);
  const lines = doc.splitTextToSize(dash(cell.value), CONTENT_W * cell.span - 4);
  return 5.5 + lines.length * 3.9;
}

function drawCell(doc, cell, x, y, w, h) {
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.2);
  doc.rect(x, y, w, h);

  setLabelFont(doc);
  doc.text(cell.label, x + 2, y + 3.6);

  if (cell.options) {
    drawOptions(doc, cell.options, cell.selected, x + 2, y + 8.4);
    return;
  }

  setValueFont(doc);
  const lines = doc.splitTextToSize(dash(cell.value), w - 4);
  doc.text(lines, x + 2, y + 8.2);
}

function drawRow(ctx, cells) {
  const { doc } = ctx;
  const h = Math.max(11, ...cells.map((cell) => cellHeight(doc, cell)));
  ensureSpace(ctx, h);

  let x = M;
  cells.forEach((cell) => {
    const w = CONTENT_W * cell.span;
    drawCell(doc, cell, x, ctx.y, w, h);
    x += w;
  });
  ctx.y += h;
}

function paragraph(ctx, text, { size = 7, bold = false, color = MUTED, lineH = 3.1 } = {}) {
  const { doc } = ctx;
  doc.setFont('helvetica', bold ? 'bold' : 'normal');
  doc.setFontSize(size);
  doc.setTextColor(...color);

  const lines = doc.splitTextToSize(text, CONTENT_W - 4);
  lines.forEach((line) => {
    ensureSpace(ctx, lineH);
    doc.text(line, M + 2, ctx.y + 2.5);
    ctx.y += lineH;
  });
  ctx.y += 2;
}

function feeBox(ctx) {
  ensureSpace(ctx, 22);
  const { doc } = ctx;
  doc.setFillColor(...FEE_BG);
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.3);
  doc.rect(M, ctx.y + 2, CONTENT_W, 14, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...INK);
  doc.text('INITIAL REGISTRATION FORM FEE: PKR 500', M + 4, ctx.y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(...MUTED);
  const lines = doc.splitTextToSize(FEE_NOTICE, CONTENT_W - 8);
  doc.text(lines, M + 4, ctx.y + 12.5);

  ctx.y += 20;
}

function signatures(ctx, items) {
  ensureSpace(ctx, 26);
  const { doc } = ctx;
  const colW = CONTENT_W / items.length;
  const top = ctx.y + 4;

  items.forEach((item, i) => {
    const x = M + colW * i;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(item.typed || '', x + 4, top + 5);

    doc.setDrawColor(...INK);
    doc.setLineWidth(0.2);
    doc.line(x + 4, top + 8, x + colW - 6, top + 8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...MUTED);
    doc.text(item.label, x + 4, top + 12);
    doc.text(`Date: ${item.date || '-'}`, x + 4, top + 15.5);
  });

  ctx.y = top + 19;
}

function drawFooters(doc) {
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.2);
    doc.line(M, 285, PAGE_W - M, 285);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...MUTED);
    doc.text('Spearhead Consultants | Internal Student Record | Confidential', M, 290);
    doc.text(`Page ${i} of ${total}`, PAGE_W - M, 290, { align: 'right' });
  }
}

/* ───────────── one student = one form ───────────── */

function renderLead(doc, lead) {
  const L = lead || {};
  const I = L.internal || {};
  const R = L.documentReadiness || {};
  const ctx = { doc, y: 0, ref: refOf(L) };

  drawHero(ctx);

  // SECTION A
  sectionBar(ctx, 'SECTION A – STUDENT PERSONAL INFORMATION');
  drawRow(ctx, [
    { label: 'Student Full Name', value: L.fullName || L.name, span: 0.5 },
    { label: "Father's Name", value: L.fatherName, span: 0.5 }
  ]);
  drawRow(ctx, [
    { label: 'CNIC / B-Form Number', value: L.cnic, span: 0.34 },
    { label: 'Date of Birth (DD/MM/YYYY)', value: L.dateOfBirth, span: 0.33 },
    { label: 'Gender', options: GENDER_OPTIONS, selected: L.gender, span: 0.33 }
  ]);
  drawRow(ctx, [
    { label: 'Contact Number', value: L.phone, span: 0.34 },
    { label: 'WhatsApp Number', value: L.whatsappNumber, span: 0.33 },
    { label: 'Email Address', value: L.email, span: 0.33 }
  ]);
  drawRow(ctx, [
    { label: 'Current City / Residential Address', value: L.currentCity, span: 1 }
  ]);

  // SECTION B
  const levels =
    Array.isArray(L.studyLevels) && L.studyLevels.length
      ? L.studyLevels
      : L.intendedDegree
        ? [L.intendedDegree]
        : [];

  sectionBar(ctx, 'SECTION B – EDUCATIONAL BACKGROUND');
  drawRow(ctx, [
    { label: 'Last Completed Qualification', value: L.lastQualification, span: 0.34 },
    { label: 'Degree / Program Name', value: L.lastDegreeProgram, span: 0.33 },
    { label: 'Passing Year', value: L.passingYear, span: 0.33 }
  ]);
  drawRow(ctx, [
    { label: 'Institution / University', value: L.institution, span: 0.5 },
    { label: 'Obtained Marks / CGPA', value: L.obtainedMarks, span: 0.25 },
    { label: 'Total Marks / CGPA', value: L.totalMarks, span: 0.25 }
  ]);
  drawRow(ctx, [
    {
      label: 'Study Level Applying For',
      options: ["Bachelor's", "Master's", 'PhD'],
      selected: levels,
      span: 0.5
    },
    {
      label: 'Intended Field of Study',
      value: L.intendedFieldOfStudy || L.preferredDiscipline,
      span: 0.5
    }
  ]);
  drawRow(ctx, [
    { label: 'Preferred University (if any)', value: L.preferredUniversity, span: 1 }
  ]);

  // SECTION C
  sectionBar(ctx, 'SECTION C – STUDY ABROAD DOCUMENT READINESS');
  DOC_ITEMS_LEFT.forEach((left, i) => {
    const right = DOC_ITEMS_RIGHT[i];
    drawRow(ctx, [
      { label: left.label, options: STATUS_OPTIONS, selected: R[left.key], span: 0.5 },
      { label: right.label, options: STATUS_OPTIONS, selected: R[right.key], span: 0.5 }
    ]);
  });
  drawRow(ctx, [
    { label: 'Passport Expiry Date (DD/MM/YYYY)', value: L.passportExpiryDate, span: 0.5 },
    { label: 'Language Test / Score (if any)', value: L.languageTestScore, span: 0.5 }
  ]);

  // SECTION D
  sectionBar(ctx, "SECTION D – STUDENT'S STUDY PREFERENCES");
  drawRow(ctx, [
    { label: 'Preferred Intake', options: INTAKE_OPTIONS, selected: L.preferredIntake, span: 0.34 },
    { label: 'Preferred Study Location in Turkey', value: L.preferredStudyLocation, span: 0.33 },
    { label: 'Scholarship Required', options: YES_NO_OPTIONS, selected: L.scholarshipRequired, span: 0.33 }
  ]);
  drawRow(ctx, [
    {
      label: 'Preferred Study Language',
      options: LANGUAGE_OPTIONS,
      selected: L.preferredStudyLanguage,
      span: 0.5
    },
    { label: 'Estimated Annual Budget (PKR)', value: L.estimatedBudgetPKR, span: 0.5 }
  ]);

  // SECTION E (staff)
  sectionBar(ctx, 'SECTION E – INTERNAL COUNSELLOR INFORMATION');
  drawRow(ctx, [
    { label: 'Counsellor Name', value: I.counsellorName, span: 0.34 },
    { label: 'Registration Date (DD/MM/YYYY)', value: I.registrationDate, span: 0.33 },
    { label: 'Form Fee Received: PKR 500', options: YES_NO_OPTIONS, selected: I.formFeeReceived, span: 0.33 }
  ]);
  drawRow(ctx, [
    { label: 'Lead Source', options: LEAD_SOURCE_OPTIONS, selected: I.leadSource, span: 1 }
  ]);
  drawRow(ctx, [
    { label: 'Payment Method', options: PAYMENT_METHOD_OPTIONS, selected: I.paymentMethod, span: 0.5 },
    { label: 'Payment Confirmed (PKR 500)', value: I.paymentConfirmed, span: 0.25 },
    { label: 'Receipt / Ref No.', value: I.receiptRef, span: 0.25 }
  ]);
  drawRow(ctx, [
    { label: 'Initial Assessment / Counsellor Remarks', value: I.remarks, span: 1 }
  ]);

  feeBox(ctx);

  // DISCLAIMER & DECLARATION
  sectionBar(ctx, 'IMPORTANT DISCLAIMERS & CONFIDENTIALITY STATEMENT');
  paragraph(ctx, DISCLAIMER_TEXT, { size: 6.8 });
  paragraph(ctx, DECLARATION_TEXT, { size: 7, color: INK, lineH: 3.3 });

  signatures(ctx, [
    {
      typed: L.signatureName,
      label: 'Student Signature (typed & accepted online)',
      date: formatDate(L.declarationAcceptedAt)
    },
    {
      typed: '',
      label: 'Parent / Guardian Signature (if applicable)',
      date: ''
    },
    {
      typed: I.counsellorName,
      label: 'Counsellor Signature & Date',
      date: I.registrationDate || '-'
    }
  ]);
}

/* ───────────── public API ───────────── */

/**
 * Exports one or more leads. Each lead starts on a new page.
 */
export function exportLeadsPdf(leads, fileName) {
  const list = (Array.isArray(leads) ? leads : []).filter(Boolean);
  if (!list.length) return false;

  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });

  list.forEach((lead, index) => {
    if (index > 0) doc.addPage();
    renderLead(doc, lead);
  });

  drawFooters(doc);

  const stamp = formatDate(new Date()).replace(/\//g, '-');
  doc.save(fileName || `Spearhead_Enrollments_${stamp}.pdf`);
  return true;
}

/**
 * Exports a single student's enrollment form.
 */
export function exportLeadPdf(lead) {
  const name = safeName(lead?.fullName || lead?.name);
  const ref = safeName(refOf(lead));
  return exportLeadsPdf([lead], `Spearhead_Enrollment_${name}_${ref}.pdf`);
}