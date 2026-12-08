import { useState } from 'react';
import logo from '../assets/cryptotrackerLogo.png';
import './Navbar.css';

const CURRENCIES = ['USD', 'EUR', 'INR', 'BTC'];

/**
 * Sticky, responsive navigation bar for CryptoTracker with coin search,
 * currency selector, and a mobile menu drawer.
 */
function Navbar({ searchQuery, onSearchChange, currency, onCurrencyChange }) {
  const [internalSearch, setInternalSearch] = useState('');
  const [internalCurrency, setInternalCurrency] = useState('USD');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const currentSearch = searchQuery ?? internalSearch;
  const currentCurrency = currency ?? internalCurrency;

  const handleSearchInput = (value) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setInternalSearch(value);
    }
  };

  const handleCurrencySelect = (value) => {
    if (onCurrencyChange) {
      onCurrencyChange(value);
    } else {
      setInternalCurrency(value);
    }
  };

  const renderSearchAndCurrency = () => (
    <>
      <div className="navbar-search">
        <svg
          className="navbar-search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          className="navbar-search-input"
          placeholder="Search coins..."
          aria-label="Search cryptocurrencies"
          value={currentSearch}
          onChange={(e) => handleSearchInput(e.target.value)}
        />
        {currentSearch && (
          <button
            type="button"
            className="navbar-search-clear"
            aria-label="Clear search"
            onClick={() => handleSearchInput('')}
          >
            &times;
          </button>
        )}
      </div>

      <select
        className="navbar-currency"
        aria-label="Display currency"
        value={currentCurrency}
        onChange={(e) => handleCurrencySelect(e.target.value)}
      >
        {CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
    </>
  );

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#markets" className="navbar-brand">
          <span className="navbar-logo-ring">
            <img src={logo} alt="CryptoTracker Logo" className="navbar-logo" />
          </span>
          <span className="navbar-brand-text">
            <span className="navbar-app-name">
              Crypto<span className="navbar-app-accent">Tracker</span>
            </span>
            <span className="navbar-live-badge" aria-label="Live market data">
              <span className="navbar-live-dot" aria-hidden="true" />
              LIVE
            </span>
          </span>
        </a>

        <div className="navbar-actions">{renderSearchAndCurrency()}</div>

        <button
          type="button"
          className="navbar-toggle"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
      </nav>

      <div
        id="mobile-nav-menu"
        className={`navbar-mobile-menu${isMenuOpen ? ' is-open' : ''}`}
      >
        <div className="navbar-mobile-controls">{renderSearchAndCurrency()}</div>
      </div>
    </header>
  );
}

export default Navbar;
