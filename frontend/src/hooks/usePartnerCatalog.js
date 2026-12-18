// Exact file location: frontend/src/hooks/usePartnerCatalog.js


import { useEffect, useState } from 'react';
import axios from 'axios';


/* ──────────────────────────────────────────────────────────────
   CONFIG: these must match the endpoints your PUBLIC website uses.
   ────────────────────────────────────────────────────────────── */
export const PROGRAMS_ENDPOINT = '/api/v1/programs';
export const UNIVERSITIES_ENDPOINT = '/api/v1/universities';


export const DEFAULT_PROGRAM_IMAGE =
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop';


const getAuthConfig = () => {
  const token = localStorage.getItem('spearhead_token') || localStorage.getItem('token');
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
};


// Accepts { data: [...] }, [...], { data: { key: [...] } } or { key: [...] }
const extractList = (res, key) => {
  const body = res?.data;
  if (Array.isArray(body)) return body;
  if (Array.isArray(body?.data)) return body.data;
  if (Array.isArray(body?.data?.[key])) return body.data[key];
  if (Array.isArray(body?.[key])) return body[key];
  return [];
};


// Converts a date string to a number (0 when missing or invalid)
const toTime = (value) => {
  if (!value) return 0;
  const t = Date.parse(value);
  return Number.isNaN(t) ? 0 : t;
};


// Most recent of "last updated" and "date added"
const getRecency = (uni) => Math.max(toTime(uni.updatedAt), toTime(uni.createdAt));


const formatDuration = (raw) => {
  if (raw.duration) {
    return typeof raw.duration === 'number' ? `${raw.duration} year` : String(raw.duration);
  }
  if (raw.durationYears) return `${raw.durationYears} year`;
  return '4 year';
};


// Converts any university record (API or derived) into one shape the UI uses
function normalizeUniversity(u) {
  if (!u || typeof u !== 'object') return null;
  // Hide unpublished universities from the public-facing pages
  if (u.isPublished === false || u.isActive === false || u.status === 'draft') return null;


  const name = String(u.name || u.universityName || u.title || '').trim();
  if (!name) return null;


  const rawType = String(u.type || u.universityType || 'Private').toLowerCase();


  return {
    id: String(u._id || u.id || name),
    name,
    city: u.city || u.location?.city || 'Turkey',
    type: rawType.includes('state') || rawType.includes('public') ? 'State' : 'Private',
    image: u.image || u.coverImage || u.heroImage || '',
    logo: u.logo || '',
    description: u.description || u.shortDescription || '',
    website: u.website || '',
    ranking: u.ranking || null,
    founded: u.establishedYear || u.founded || null,
    createdAt: u.createdAt || null,
    updatedAt: u.updatedAt || null,
    programCount: 0,
  };
}


// Converts any program record into one shape the UI uses
function normalizeProgram(raw, uni) {
  const tuitionFee = Number(raw.tuitionFee || raw.tuitionFeeUSD || raw.price || 0);
  const originalPrice = Number(raw.originalPrice) || Math.round(tuitionFee * 1.2);
  const discountPercent =
    Number(raw.discountPercent) ||
    (tuitionFee > 0 && originalPrice > tuitionFee
      ? Math.round(((originalPrice - tuitionFee) / originalPrice) * 100)
      : 0);


  return {
    ...raw,
    _id: String(raw._id || raw.id || `${raw.name || 'program'}-${uni?.id || 'none'}`),
    name: raw.name || raw.title || 'Untitled Program',
    faculty: raw.faculty || raw.facultyName || '',
    degree: raw.degree || raw.degreeLevel || "Bachelor's",
    language: raw.language || 'English',
    duration: formatDuration(raw),
    studyType: raw.studyType || raw.format || 'Full time',
    campusType: raw.campusType || 'On Campus',
    tuitionFee,
    originalPrice,
    discountPercent,
    description: raw.description || '',
    image: raw.image || uni?.image || DEFAULT_PROGRAM_IMAGE,
    universityId: uni?.id || null,
    universityName: uni?.name || 'Partner University',
    universityCity: uni?.city || 'Turkey',
    universityType: uni?.type || 'Private',
  };
}


/**
 * Joins programs to universities.
 * - Uses the universities API when available.
 * - Any university that only exists in program data is added automatically.
 * - Each university gets a programCount.
 * - Universities are sorted newest first (last updated, then date added).
 */
function buildCatalog(rawPrograms, rawUniversities) {
  const byId = new Map();
  const byName = new Map();
  const universities = [];


  const register = (uni) => {
    if (!uni) return null;
    const key = uni.name.toLowerCase();
    if (byName.has(key)) return byName.get(key);
    universities.push(uni);
    byName.set(key, uni);
    byId.set(uni.id, uni);
    return uni;
  };


  rawUniversities.forEach((u) => register(normalizeUniversity(u)));


  const programs = rawPrograms.map((raw) => {
    const populated =
      raw.universityId && typeof raw.universityId === 'object'
        ? raw.universityId
        : raw.university && typeof raw.university === 'object'
        ? raw.university
        : null;


    const refId = typeof raw.universityId === 'string' ? raw.universityId : populated?._id;
    const nameHint =
      raw.universityName ||
      populated?.name ||
      (typeof raw.university === 'string' ? raw.university : '');


    let uni = null;
    if (refId && byId.has(String(refId))) uni = byId.get(String(refId));
    if (!uni && nameHint && byName.has(nameHint.toLowerCase())) {
      uni = byName.get(nameHint.toLowerCase());
    }
    if (!uni && populated) uni = register(normalizeUniversity(populated));
    if (!uni && nameHint) {
      uni = register(
        normalizeUniversity({ name: nameHint, city: raw.city, universityType: raw.universityType })
      );
    }


    return normalizeProgram(raw, uni);
  });


  const counts = {};
  programs.forEach((p) => {
    if (p.universityId) counts[p.universityId] = (counts[p.universityId] || 0) + 1;
  });


  const withCounts = universities
    .map((u) => ({ ...u, programCount: counts[u.id] || 0 }))
    .sort((a, b) => getRecency(b) - getRecency(a) || a.name.localeCompare(b.name));


  return { programs, universities: withCounts };
}


export default function usePartnerCatalog() {
  const [state, setState] = useState({
    programs: [],
    universities: [],
    loading: true,
    error: '',
  });
  const [reloadKey, setReloadKey] = useState(0);


  useEffect(() => {
    let cancelled = false;


    const load = async () => {
      setState((s) => ({ ...s, loading: true }));
      const config = getAuthConfig();


      const [progRes, uniRes] = await Promise.allSettled([
        axios.get(PROGRAMS_ENDPOINT, config),
        axios.get(UNIVERSITIES_ENDPOINT, config),
      ]);


      if (cancelled) return;


      let error = '';


      let rawPrograms = [];
      if (progRes.status === 'fulfilled') {
        rawPrograms = extractList(progRes.value, 'programs');
      } else {
        console.warn('Programs endpoint unavailable:', progRes.reason);
        error = 'Live program catalog unavailable. Showing sample data.';
      }
      if (!rawPrograms.length) {
        rawPrograms = getFallbackPartnerPrograms();
        if (!error) error = 'No live programs published yet. Showing sample data.';
      }


      let rawUniversities = [];
      if (uniRes.status === 'fulfilled') {
        rawUniversities = extractList(uniRes.value, 'universities');
      } else {
        console.warn(
          'Universities endpoint unavailable. Deriving universities from program data.',
          uniRes.reason
        );
      }


      try {
        const catalog = buildCatalog(rawPrograms, rawUniversities);
        setState({ ...catalog, loading: false, error });
      } catch (err) {
        console.error('Failed to build partner catalog:', err);
        const catalog = buildCatalog(getFallbackPartnerPrograms(), []);
        setState({ ...catalog, loading: false, error: 'Catalog could not be loaded.' });
      }
    };


    load();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);


  return { ...state, reload: () => setReloadKey((k) => k + 1) };
}


// Fallback verified partner catalog for smooth development
function getFallbackPartnerPrograms() {
  return [
    {
      _id: 'prog-1',
      name: 'Advanced Electronics & Communication Technology',
      faculty: 'Faculty of Engineering & Natural Sciences',
      universityName: 'Istanbul Okan University',
      universityType: 'Private',
      city: 'Istanbul, Turkey',
      degree: 'Master With Thesis',
      language: 'English',
      duration: '2 year',
      studyType: 'Evening Period',
      campusType: 'On Campus',
      tuitionFee: 6000,
      originalPrice: 8000,
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop'
    },
    {
      _id: 'prog-2',
      name: 'Architecture',
      faculty: 'Faculty of Arts, Design and Architecture',
      universityName: 'Istanbul Okan University',
      universityType: 'Private',
      city: 'Istanbul, Turkey',
      degree: 'Master With Thesis',
      language: 'English',
      duration: '2 year',
      studyType: 'Evening Period',
      campusType: 'On Campus',
      tuitionFee: 6000,
      originalPrice: 7500,
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop'
    },
    {
      _id: 'prog-3',
      name: 'Doctorate in Architecture',
      faculty: 'Faculty of Arts, Design and Architecture',
      universityName: 'Istanbul Okan University',
      universityType: 'Private',
      city: 'Istanbul, Turkey',
      degree: 'PhD Degree',
      language: 'English',
      duration: '4 year',
      studyType: 'Evening Period',
      campusType: 'On Campus',
      tuitionFee: 9000,
      originalPrice: 10000,
      discountPercent: 10,
      image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=800&auto=format&fit=crop'
    },
    {
      _id: 'prog-4',
      name: 'Artificial Intelligence Engineering',
      faculty: 'Faculty of Computer & Information Technologies',
      universityName: 'Bahçeşehir University (BAU)',
      universityType: 'Private',
      city: 'Istanbul, Turkey',
      degree: 'Bachelor Degree',
      language: 'English',
      duration: '4 year',
      studyType: 'Full time',
      campusType: 'On Campus',
      tuitionFee: 7900,
      originalPrice: 12000,
      discountPercent: 34,
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop'
    },
    {
      _id: 'prog-5',
      name: 'Medicine (MD)',
      faculty: 'School of Medicine',
      universityName: 'Istanbul Medipol University',
      universityType: 'Private',
      city: 'Istanbul, Turkey',
      degree: 'Bachelor Degree',
      language: 'English',
      duration: '6 year',
      studyType: 'Full time',
      campusType: 'On Campus',
      tuitionFee: 24000,
      originalPrice: 32000,
      discountPercent: 25,
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop'
    },
    {
      _id: 'prog-6',
      name: 'Dentistry (DDS)',
      faculty: 'Faculty of Dentistry',
      universityName: 'Istanbul Aydın University',
      universityType: 'Private',
      city: 'Istanbul, Turkey',
      degree: 'Bachelor Degree',
      language: 'English',
      duration: '5 year',
      studyType: 'Full time',
      campusType: 'On Campus',
      tuitionFee: 15000,
      originalPrice: 18000,
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop'
    },
    {
      _id: 'prog-7',
      name: 'Automotive Mechatronics & Intelligent Vehicles',
      faculty: 'Faculty of Mechanical Engineering',
      universityName: 'Istanbul Okan University',
      universityType: 'Private',
      city: 'Istanbul, Turkey',
      degree: 'Master Non-Thesis',
      language: 'English',
      duration: '1.5 year',
      studyType: 'Evening Period',
      campusType: 'On Campus',
      tuitionFee: 5000,
      originalPrice: 6500,
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop'
    },
    {
      _id: 'prog-8',
      name: 'Software Engineering',
      faculty: 'Faculty of Engineering',
      universityName: 'Sabancı University',
      universityType: 'Private',
      city: 'Istanbul, Turkey',
      degree: 'Bachelor Degree',
      language: 'English',
      duration: '4 year',
      studyType: 'Full time',
      campusType: 'On Campus',
      tuitionFee: 9500,
      originalPrice: 19500,
      discountPercent: 50,
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop'
    }
  ];
}