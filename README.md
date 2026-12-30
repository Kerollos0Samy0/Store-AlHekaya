# AlHekaya & More — متجر ورش الحكاية ومافيها

Multilingual e-commerce & quote catalog storefront for **42 Coptic Biblical & Liturgical Workshops** across **5 languages**: العربية (`ar`), English (`en`), Italiano (`it`), Français (`fr`), and Deutsch (`de`).

## Features
- **5-Language Live Switching** with automatic RTL (`ar`) / LTR (`en`, `it`, `fr`, `de`) layout and localized checkout forms.
- **Egyptian Paper Sizes & Pricing (`ar`)**:
  - `A3` (`30×50` cm — fits 10 people): `90 EGP`
  - `A4` (`20×30` cm — fits 5 people): `60 EGP`
  - `A5` (`15×20` cm — fits 1 person): `25 EGP`
  - Fixed-price physical kits & books retain fixed pricing while offering editions.
- **Stage Categories**: Separate categories for **Primary Workshops (`ورش ابتدائي`)** and **Youth Workshops (`ورش شباب`)** (with shared all-ages workshops included in both), alongside thematic categories and age-group filter.
- **Translated Quote Mode**: Foreign language editions (`en`, `it`, `fr`, `de`) display quote-request status (`quote_requested`) cleanly until international pricing is finalized.
- **Payment Policy**: Supports Instapay, Vodafone Cash, Visa/Card, and **50% advance deposit (`دفع 50% من المبلغ`)** with balance upon delivery.
- **WhatsApp Order Summary & Orders Ledger**: Generates ready-to-copy order summaries and persists orders in `data/orders.json`.

## Running Locally
```bash
npm install
npm start
```
By default the server listens on port `8080` (configurable via `PORT`).

## Deployment (Vercel)
- Static frontend assets are served from `public/` (including `public/data/workshops.json` as an automatic CDN fallback).
- Serverless Express API routes (`/api/workshops`, `/api/orders`, `/api/health`) are exposed via [`api/index.js`](api/index.js) and [`vercel.json`](vercel.json).

