# CryptoTracker — Cryptocurrency Dashboard

Real-time cryptocurrency market dashboard built with **React 19**, **Vite**, **Chart.js**, and the **CoinGecko API**.

LINK - https://crypto-tracker-tsv.netlify.app/

## Project Structure

```text
src/
├── assets/          # Brand logo and static assets
├── components/      # Navbar, CryptoCard, PriceChart modal, Footer
├── hooks/           # useCrypto custom data-fetching hook
├── services/        # CoinGecko API client (cryptoApi.js)
├── utils/           # Currency and compact number formatters
├── App.jsx          # Main dashboard shell and state orchestration
└── main.jsx         # Application entry point
```

## Setup & Environment Variables

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file (see `.env.example`):

   ```env
   VITE_COINGECKO_API_KEY=your_coingecko_api_key_here
   ```

3. Run locally:

   ```bash
   npm run dev
   ```

## Production Build & Deployment

```bash
npm run lint
npm run build
```

Deploy the generated `dist/` directory to any static hosting provider (Vercel, Netlify, Cloudflare Pages, etc.) and configure `VITE_COINGECKO_API_KEY` in the hosting environment settings.
