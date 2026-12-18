/**
 * Universal Degree Normalizer
 * Accurately aligns "BS", "BSc", "Bachelor's", "MS", "Master", "PhD", etc.
 */

const DEGREE_LABELS = {
  bachelor: "Bachelor's",
  master: "Master's",
  phd: 'PhD',
  associate: 'Associate Degree',
};

// Every accepted abbreviation for each degree group (letters only, lowercase)
const DEGREE_ALIASES = {
  bachelor: ['bachelor', 'bachelors', 'bs', 'bsc', 'ba', 'bba', 'beng', 'undergraduate'],
  master: ['master', 'masters', 'ms', 'msc', 'ma', 'mba', 'meng', 'postgraduate'],
  phd: ['phd', 'doctorate', 'doctoral', 'dphil'],
  associate: ['associate', 'aa', 'as'],
};

export const normalizeDegree = (degreeStr) => {
  if (!degreeStr) return 'other';
  const d = degreeStr.toString().toLowerCase().replace(/\./g, '').trim();
  if (
    d.includes('bach') ||
    d === 'bs' ||
    d === 'bsc' ||
    d === 'ba' ||
    d === 'beng' ||
    d === 'bba' ||
    d.includes('undergrad')
  ) {
    return 'bachelor';
  }
  if (
    d.includes('mast') ||
    d === 'ms' ||
    d === 'msc' ||
    d === 'ma' ||
    d === 'mba' ||
    d === 'meng' ||
    d.includes('postgrad')
  ) {
    return 'master';
  }
  if (d.includes('phd') || d.includes('doc') || d.includes('ph.d')) {
    return 'phd';
  }
  if (d.includes('assoc') || d.includes('vocat') || d === 'aa' || d === 'as') {
    return 'associate';
  }
  return d;
};

/** Full readable label for a degree, e.g. "BS" -> "Bachelor's" */
export const degreeLabel = (degreeStr) =>
  DEGREE_LABELS[normalizeDegree(degreeStr)] || degreeStr || "Bachelor's";

/** True when a single search word is an abbreviation of the program's degree */
export const matchesDegreeAlias = (degreeStr, token) => {
  const aliases = DEGREE_ALIASES[normalizeDegree(degreeStr)];
  if (!aliases || !token) return false;
  const cleaned = token.toString().toLowerCase().replace(/[^a-z]/g, '');
  return aliases.includes(cleaned);
};