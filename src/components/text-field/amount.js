// Reads an amount of money that someone typed, and what a currency looks like.

/** The sign, the name in the language of the page, and the number of decimals of a currency, like "EUR". */
export function currencyParts(currency, locale = 'en-GB') {
  try {
    const format = new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'narrowSymbol' });
    return {
      sign: format.formatToParts(0).find(({ type }) => type === 'currency').value,
      name: new Intl.DisplayNames(locale, { type: 'currency' }).of(currency),
      decimals: format.resolvedOptions().maximumFractionDigits,
    };
  } catch {
    // Not a code that exists, so show what the page wrote.
    return { sign: currency, name: currency, decimals: 2 };
  }
}

/**
 * Turns "12,5" or "€ 1.250,00" into "12.50" and "1250.00". A comma and a dot can both be the decimal sign.
 * Gives undefined if it is not an amount, or if it can mean two things, like "1.250". With money, we never guess.
 */
export function readAmount(text, { sign, decimals }) {
  const typed = text.replace(sign, '').replace(/\s/g, '');
  if (!typed) return text.trim() ? undefined : '';
  const [, whole, end = ''] = typed.match(new RegExp(`^(\\d*)(?:[.,](\\d{0,${decimals}}))?$`)) ?? groups(typed, decimals) ?? [];
  if (whole === undefined || !(whole + end)) return undefined;
  const start = whole.replace(/^0+(?=\d)/, '') || '0';
  return decimals ? `${start}.${end.padEnd(decimals, '0')}` : start;
}

// A large amount with a comma or a dot between the thousands. The decimal sign has to be the other one.
function groups(typed, decimals) {
  const [all, whole, separator, , end] = typed.match(/^(\d{1,3}(?:([.,])\d{3})(?:\2\d{3})*)(?:([.,])(\d*))?$/) ?? [];
  if (!all) return undefined;
  const decimalSign = all[whole.length];
  if (decimalSign === separator || (end?.length ?? 0) > decimals) return undefined;
  const clear = decimalSign || !decimals || whole.split(separator).length > 2;
  return clear ? [all, whole.replaceAll(separator, ''), end] : undefined;
}
