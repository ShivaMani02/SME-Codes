import { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import { fetchCryptoHistory } from '../services/cryptoApi';
import './PriceChart.css';

const DAY_OPTIONS = [
  { label: '1D', value: 1 },
  { label: '7D', value: 7 },
  { label: '30D', value: 30 },
];

/**
 * Modal popup displaying historical price line chart for a selected coin
 * using Chart.js and CoinGecko market_chart data.
 */
function PriceChart({ crypto, currency = 'USD', onClose }) {
  const canvasRef = useRef(null);
  const [days, setDays] = useState(7);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!crypto) return;
    let cancelled = false;
    let chartInstance = null;

    const loadChart = async () => {
      setStatus('loading');
      setErrorMsg('');
      try {
        const prices = await fetchCryptoHistory(crypto.id, days, currency);
        if (cancelled || !canvasRef.current) return;

        const labels = prices.map(([ts]) =>
          new Date(ts).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            ...(days === 1 ? { hour: '2-digit', minute: '2-digit' } : {}),
          })
        );

        chartInstance = new Chart(canvasRef.current, {
          type: 'line',
          data: {
            labels,
            datasets: [
              {
                label: `${crypto.name} (${currency})`,
                data: prices.map(([, price]) => price),
                borderColor: '#38bdf8',
                backgroundColor: 'rgba(56, 189, 248, 0.14)',
                borderWidth: 2,
                pointRadius: 0,
                fill: true,
                tension: 0.25,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { color: '#94a3b8', maxTicksLimit: 6 }, grid: { display: false } },
              y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148, 163, 184, 0.1)' } },
            },
          },
        });
        setStatus('ready');
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err.message);
          setStatus('error');
        }
      }
    };

    loadChart();
    return () => {
      cancelled = true;
      chartInstance?.destroy();
    };
  }, [crypto, days, currency]);

  if (!crypto) return null;

  return (
    <div className="chart-modal-overlay" onClick={onClose}>
      <div
        className="chart-modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="chart-modal-header">
          <div className="chart-modal-title">
            <img src={crypto.image} alt={crypto.name} />
            <h2>
              {crypto.name} ({crypto.symbol.toUpperCase()})
            </h2>
          </div>

          <div className="chart-modal-controls">
            {DAY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`chart-days-btn${days === opt.value ? ' is-active' : ''}`}
                onClick={() => setDays(opt.value)}
              >
                {opt.label}
              </button>
            ))}
            <button
              type="button"
              className="chart-close-btn"
              aria-label="Close chart"
              onClick={onClose}
            >
              &times;
            </button>
          </div>
        </div>

        <div className="chart-canvas-wrap">
          {status === 'loading' && <div className="chart-status">Loading chart...</div>}
          {status === 'error' && (
            <div className="chart-status">Failed to load chart: {errorMsg}</div>
          )}
          <canvas
            ref={canvasRef}
            style={{ display: status === 'ready' ? 'block' : 'none' }}
          />
        </div>
      </div>
    </div>
  );
}

export default PriceChart;
