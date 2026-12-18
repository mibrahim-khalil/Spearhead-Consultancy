/**
 * Currency helpers for the public catalog.
 * Tuition is stored in USD. "rate" = how many units of this currency equal 1 USD.
 * "flag" = ISO country code used to load the flag image.
 */
export const CURRENCIES = {
  USD: { code: 'USD', name: 'US Dollar', rate: 1, flag: 'us' },
  PKR: { code: 'PKR', name: 'Pakistani Rupee', rate: 280, flag: 'pk' },
  TRY: { code: 'TRY', name: 'Turkish Lira', rate: 40, flag: 'tr' },
};

/** Flag image URL from flagcdn.com, e.g. flagUrl('us') */
export const flagUrl = (countryCode, width = 40) =>
  `https://flagcdn.com/w${width}/${countryCode}.png`;

export const CURRENCY_OPTIONS = Object.values(CURRENCIES).map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
  short: c.code,
  flag: c.flag,
}));

export const toUSD = (amount, fromCode = 'USD') => {
  const rate = CURRENCIES[fromCode]?.rate || 1;
  return Number(amount || 0) / rate;
};

export const formatMoney = (amountUSD, code = 'USD') => {
  const cur = CURRENCIES[code] || CURRENCIES.USD;
  const value = Math.round(Number(amountUSD || 0) * cur.rate);
  return `${cur.code} ${value.toLocaleString('en-US')}`;
};

export const getProgramFeeUSD = (program) => {
  if (!program) return 0;
  if (program.tuitionFeeUSD) return Number(program.tuitionFeeUSD);
  return toUSD(program.tuitionFee, program.currency);
};