// Exact file location: frontend/src/components/student/tabs/ShortlistTab.jsx

import React, { useEffect, useMemo, useState } from 'react';
import {
  Heart,
  Trash2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Languages,
  Clock,
  CalendarDays,
  GraduationCap,
  Building2,
  MapPin,
  AlertCircle,
  RefreshCw,
  Plus
} from 'lucide-react';
import usePartnerCatalog from '../../../hooks/usePartnerCatalog';

export const SHORTLIST_STORAGE_KEY = 'spearhead_shortlist';
export const SHORTLIST_MAX = 3;

export function readShortlistIds() {
  try {
    const raw = localStorage.getItem(SHORTLIST_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const unique = [...new Set(parsed.map((value) => String(value)))];
    return unique.slice(0, SHORTLIST_MAX);
  } catch {
    return [];
  }
}

function writeShortlistIds(ids) {
  try {
    localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage unavailable. The state still updates for this session.
  }
}

function getProgramId(program) {
  return String(program?._id ?? program?.id ?? '');
}

function getTuition(program) {
  const raw =
    program?.tuition ?? program?.tuitionFee ?? program?.tuitionFeeUSD ?? program?.price;
  const num = Number(raw);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function formatMoney(amount) {
  return `$${amount.toLocaleString('en-US')}`;
}

function getDegreeLabel(program) {
  return program?.degree || program?.gradeType || program?.level || "Bachelor's";
}

function Chip({ icon: Icon, label }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-700">
      {Icon && <Icon className="w-3.5 h-3.5 text-slate-400" />}
      {label}
    </span>
  );
}

function ShortlistCard({
  index,
  program,
  loading,
  expanded,
  onToggleDetails,
  onApply,
  onRemove
}) {
  if (!program) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900">
              Choice {index + 1}: {loading ? 'Loading...' : 'no longer available'}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {loading
                ? 'Fetching program details.'
                : 'This program is not currently published. Remove it and pick another degree.'}
            </p>
          </div>
        </div>
        {!loading && (
          <button
            onClick={onRemove}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove
          </button>
        )}
      </div>
    );
  }

  const uniName = program.universityName || 'Partner University';
  const city = program.universityCity || '';
  const uniType = program.universityType || '';
  const tuition = getTuition(program);
  const description = program.description || program.shortDescription || '';

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="p-6 flex flex-col lg:flex-row lg:items-start gap-6">
        <div className="flex-1 min-w-0 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-[#0B1E34] text-white text-[10px] font-bold tracking-wider">
              CHOICE {index + 1}
            </span>
            {uniType && (
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider">
                {uniType}
              </span>
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold text-slate-700">{uniName}</span>
              {city && (
                <>
                  <span className="text-slate-300">•</span>
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{city}</span>
                </>
              )}
            </div>
            <h3 className="mt-1.5 text-lg font-bold text-slate-900 tracking-tight">
              {program.name || 'Untitled program'}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip icon={Languages} label={program.language || 'English'} />
            <Chip icon={Clock} label={program.duration || '4 year'} />
            <Chip icon={CalendarDays} label={program.studyType || 'Full time'} />
            <Chip icon={GraduationCap} label={getDegreeLabel(program)} />
            <Chip label={program.campusType || 'On Campus'} />
          </div>

          {expanded && (
            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 text-xs text-slate-600 leading-relaxed">
              {description || 'Full programme details are shown in Program Finder.'}
            </div>
          )}
        </div>

        <div className="lg:w-72 shrink-0 lg:border-l lg:border-slate-100 lg:pl-6 space-y-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Annual Tuition
            </p>
            {tuition ? (
              <p className="mt-1 text-2xl font-black text-[#0066FF]">
                {formatMoney(tuition)}{' '}
                <span className="text-xs font-semibold text-slate-500">/ Full Tuition</span>
              </p>
            ) : (
              <p className="mt-1 text-sm font-bold text-slate-700">On request</p>
            )}
            <p className="text-[11px] text-slate-500 mt-1">2025/2026 Fall Intake</p>
          </div>

          <button
            onClick={onApply}
            className="w-full py-3 rounded-xl bg-[#0066FF] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer"
          >
            Apply
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onToggleDetails}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              {expanded ? 'Hide' : 'Details'}
            </button>
            <button
              onClick={onRemove}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptySlot({ index, onBrowse }) {
  return (
    <button
      onClick={onBrowse}
      className="w-full rounded-3xl border border-dashed border-slate-300 bg-white/60 hover:bg-white hover:border-[#0066FF]/40 p-6 flex items-center justify-between gap-4 transition cursor-pointer text-left"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
          <Plus className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-700">Choice {index + 1}: empty slot</p>
          <p className="text-xs text-slate-500">Add a degree from Program Finder using the heart icon</p>
        </div>
      </div>
      <span className="text-xs font-bold text-[#0066FF] shrink-0">Find a degree</span>
    </button>
  );
}

export default function ShortlistTab({ onApplyProgram, onBrowsePrograms, onShortlistChange }) {
  const { programs, loading, error, reload } = usePartnerCatalog();
  const [shortlistIds, setShortlistIds] = useState(readShortlistIds);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === SHORTLIST_STORAGE_KEY) {
        setShortlistIds(readShortlistIds());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const items = useMemo(() => {
    const byId = new Map((programs || []).map((p) => [getProgramId(p), p]));
    return shortlistIds.map((id) => ({ id, program: byId.get(id) || null }));
  }, [programs, shortlistIds]);

  const filledCount = shortlistIds.length;
  const emptySlots = Math.max(0, SHORTLIST_MAX - filledCount);

  const removeChoice = (id) => {
    const next = shortlistIds.filter((value) => value !== id);
    writeShortlistIds(next);
    setShortlistIds(next);
    if (expandedId === id) setExpandedId(null);
    onShortlistChange?.(next.length);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">My Target Choices (Max {SHORTLIST_MAX})</h2>
            <p className="text-xs text-slate-500">
              Compare your top {SHORTLIST_MAX} chosen Turkish university degrees before final submission
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 rounded-full bg-red-50 text-red-600 text-[11px] font-bold">
            {filledCount}/{SHORTLIST_MAX} Shortlisted
          </span>
          <button
            onClick={onBrowsePrograms}
            className="px-4 py-2 bg-blue-50 text-[#0066FF] hover:bg-blue-100 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            Explore More in Finder
          </button>
        </div>
      </div>

      {/* Catalog status notice */}
      {error && !loading && (
        <div className="flex items-start justify-between gap-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl p-4 text-xs font-semibold">
          <div className="flex items-start gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-px" />
            <span>{error}</span>
          </div>
          <button
            onClick={reload}
            className="inline-flex items-center gap-1.5 text-amber-800 hover:text-amber-900 font-bold shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      )}

      {/* Choices */}
      <div className="space-y-4">
        {items.map(({ id, program }, index) => (
          <ShortlistCard
            key={id}
            index={index}
            program={program}
            loading={loading}
            expanded={expandedId === id}
            onToggleDetails={() => setExpandedId(expandedId === id ? null : id)}
            onApply={() => program && onApplyProgram?.(program)}
            onRemove={() => removeChoice(id)}
          />
        ))}

        {Array.from({ length: emptySlots }).map((_, i) => (
          <EmptySlot
            key={`empty-${i}`}
            index={filledCount + i}
            onBrowse={onBrowsePrograms}
          />
        ))}
      </div>
    </div>
  );
}