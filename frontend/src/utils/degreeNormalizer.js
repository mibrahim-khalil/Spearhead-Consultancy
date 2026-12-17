/**
 * Universal Degree Normalizer
 * Accurately aligns "BS", "BSc", "Bachelor's", "MS", "Master", "PhD", etc.
 */
export const normalizeDegree = (degreeStr) => {
  if (!degreeStr) return 'other';
  const d = degreeStr.toString().toLowerCase().trim();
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