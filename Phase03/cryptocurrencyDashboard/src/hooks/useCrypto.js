import { useState, useEffect } from 'react';
import { fetchCryptoData } from '../services/cryptoApi';
// const useState = require('react').useState;

/**
 * Loads top cryptocurrency market data for the active display currency.
 */
export const useCrypto = (currency = 'USD') => {
  const [cryptoData, setCryptoData] = useState([]);
  const [loadedCurrency, setLoadedCurrency] = useState(null);
  const [error, setError] = useState(null);

  const loading = loadedCurrency !== currency;

  useEffect(() => {
    let cancelled = false;

    const getCryptoData = async () => {
      try {
        const data = await fetchCryptoData(currency);
        if (!cancelled) {
          setCryptoData(data);
          setError(null);
          setLoadedCurrency(currency);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err);
          setLoadedCurrency(currency);
        }
      }
    };

    getCryptoData();
    return () => {
      cancelled = true;
    };
  }, [currency]);

  return { cryptoData, loading, error };
};
