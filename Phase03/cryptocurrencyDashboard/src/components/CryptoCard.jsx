import {
  formatCompactCurrency,
  formatCompactNumber,
  formatPrice,
} from '../utils/formatters';
import './CryptoCard.css';

/**
 * Displays a cryptocurrency market card with rank, price, 24h change badge,
 * 24h low/high range bar, and key market statistics.
 */
const CryptoCard = ({
  crypto,
  currency = 'USD',
  isSelected = false,
  onSelect,
}) => {
  const symbol = crypto.symbol ? crypto.symbol.toUpperCase() : '';
  const change24h = crypto.price_change_percentage_24h;
  const hasChange = Number.isFinite(change24h);
  const isPositive = hasChange ? change24h >= 0 : true;

  const hasRange =
    Number.isFinite(crypto.low_24h) &&
    Number.isFinite(crypto.high_24h) &&
    Number.isFinite(crypto.current_price) &&
    crypto.high_24h > crypto.low_24h;

  const rangePercent = hasRange
    ? Math.min(
        100,
        Math.max(
          0,
          ((crypto.current_price - crypto.low_24h) /
            (crypto.high_24h - crypto.low_24h)) *
            100
        )
      )
    : 50;

  return (
    <article
      className={`crypto-card${isSelected ? ' is-selected' : ''}${
        onSelect ? ' is-clickable' : ''
      }`}
      onClick={onSelect ? () => onSelect(crypto) : undefined}
    >
      <div className="crypto-card-header">
        <div className="crypto-card-identity">
          <div className="crypto-logo-wrap">
            <img
              src={crypto.image}
              alt={`${crypto.name} logo`}
              className="crypto-logo"
            />
            {Number.isFinite(crypto.market_cap_rank) && (
              <span className="crypto-rank">#{crypto.market_cap_rank}</span>
            )}
          </div>
          <div className="crypto-title-group">
            <h2 className="crypto-name">{crypto.name}</h2>
            <span className="crypto-symbol">{symbol}</span>
          </div>
        </div>

        <span
          className={`crypto-change-badge ${
            isPositive ? 'is-positive' : 'is-negative'
          }`}
        >
          <span aria-hidden="true">{isPositive ? '▲' : '▼'}</span>
          {hasChange
            ? `${isPositive ? '+' : ''}${change24h.toFixed(2)}%`
            : '—'}
        </span>
      </div>

      <div className="crypto-price-row">
        <span className="crypto-price">
          {formatPrice(crypto.current_price, currency)}
        </span>
        <span className="crypto-price-label">24h</span>
      </div>

      <div className="crypto-range">
        <div className="crypto-range-labels">
          <span>L: {formatPrice(crypto.low_24h, currency)}</span>
          <span>H: {formatPrice(crypto.high_24h, currency)}</span>
        </div>
        <div
          className="crypto-range-track"
          role="progressbar"
          aria-label={`${crypto.name} 24-hour price range`}
          aria-valuenow={Math.round(rangePercent)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="crypto-range-fill"
            style={{ width: `${rangePercent}%` }}
          />
        </div>
      </div>

      <div className="crypto-stats">
        <div className="crypto-stat">
          <span className="crypto-stat-label">Market Cap</span>
          <span className="crypto-stat-value">
            {formatCompactCurrency(crypto.market_cap, currency)}
          </span>
        </div>
        <div className="crypto-stat">
          <span className="crypto-stat-label">24h Volume</span>
          <span className="crypto-stat-value">
            {formatCompactCurrency(crypto.total_volume, currency)}
          </span>
        </div>
        <div className="crypto-stat">
          <span className="crypto-stat-label">Circulating</span>
          <span className="crypto-stat-value">
            {formatCompactNumber(crypto.circulating_supply)} {symbol}
          </span>
        </div>
        <div className="crypto-stat">
          <span className="crypto-stat-label">All-Time High</span>
          <span className="crypto-stat-value">
            {formatPrice(crypto.ath, currency)}
          </span>
        </div>
      </div>
    </article>
  );
};

export default CryptoCard;
