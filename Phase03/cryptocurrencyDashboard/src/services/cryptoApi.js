const BASE_URL = 'https://api.coingecko.com/api/v3';
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

function buildHeaders() {
  return API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {};
}

async function fetchJson(url) {
  const response = await fetch(url, { headers: buildHeaders() });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/**
 * Fetches top cryptocurrencies ordered by market cap for the given currency.
 */
export function fetchCryptoData(currency = 'usd', perPage = 12) {
  const vsCurrency = currency.toLowerCase();
  return fetchJson(
    `${BASE_URL}/coins/markets?vs_currency=${vsCurrency}&order=market_cap_desc&per_page=${perPage}&page=1&sparkline=false`
  );
}

/**
 * Fetches historical price points ([timestamp, price]) for a coin.
 */
export async function fetchCryptoHistory(id, days = 7, currency = 'usd') {
  const vsCurrency = currency.toLowerCase();
  const data = await fetchJson(
    `${BASE_URL}/coins/${id}/market_chart?vs_currency=${vsCurrency}&days=${days}`
  );
  return data.prices;
}
