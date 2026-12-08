/**
 * Formats a cryptocurrency price in the selected display currency.
 */
export function formatPrice(value, currency = 'USD') {
  if (!Number.isFinite(value)) return '—';
  const code = currency.toUpperCase();

  if (code === 'BTC') {
    const decimals = value >= 1 ? 4 : value >= 0.001 ? 6 : 8;
    return `${new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: decimals,
    }).format(value)} BTC`;
  }

  const maxDecimals = value >= 1 ? 2 : value >= 0.01 ? 4 : 6;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: code,
    minimumFractionDigits: 2,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

/**
 * Formats large monetary values (market cap, volume) compactly.
 */
export function formatCompactCurrency(value, currency = 'USD') {
  if (!Number.isFinite(value)) return '—';
  const code = currency.toUpperCase();

  if (code === 'BTC') {
    return `${formatCompactNumber(value)} BTC`;
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: code,
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Formats large numeric quantities (circulating supply) compactly.
 */
export function formatCompactNumber(value) {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value);
}
