import { useState } from 'react';
import './App.css';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import CryptoCard from './components/CryptoCard';
import PriceChart from './components/PriceChart';
import { useCrypto } from './hooks/useCrypto';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const { cryptoData: cryptos, loading, error } = useCrypto(currency);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCryptos = normalizedQuery
    ? cryptos.filter(
        (coin) =>
          coin.name?.toLowerCase().includes(normalizedQuery) ||
          coin.symbol?.toLowerCase().includes(normalizedQuery)
      )
    : cryptos;

  return (
    <div className="app-shell">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currency={currency}
        onCurrencyChange={setCurrency}
      />
      <main className="dashboard-main" id="markets">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Market Overview</h1>
            <p className="dashboard-subtitle">
              Top cryptocurrencies ranked by market capitalization &mdash; click
              any card to inspect price history
            </p>
          </div>
          {!loading && !error && (
            <span className="dashboard-count">
              {filteredCryptos.length}{' '}
              {filteredCryptos.length === 1 ? 'Asset' : 'Assets'}
            </span>
          )}
        </div>

        {loading && (
          <div className="dashboard-state">Loading cryptocurrencies...</div>
        )}
        {error && (
          <div className="dashboard-state is-error">
            Failed to load cryptocurrencies: {error.message}
          </div>
        )}
        {!loading && !error && filteredCryptos.length === 0 && (
          <div className="dashboard-state">
            No cryptocurrencies match &ldquo;{searchQuery}&rdquo;.
          </div>
        )}
        {!loading && !error && filteredCryptos.length > 0 && (
          <section className="crypto-grid" aria-label="Cryptocurrency cards">
            {filteredCryptos.map((crypto) => (
              <CryptoCard
                key={crypto.id}
                crypto={crypto}
                currency={currency}
                isSelected={selectedCrypto?.id === crypto.id}
                onSelect={setSelectedCrypto}
              />
            ))}
          </section>
        )}
      </main>
      <PriceChart
        crypto={selectedCrypto}
        currency={currency}
        onClose={() => setSelectedCrypto(null)}
      />
      <Footer />
    </div>
  );
}

export default App;
