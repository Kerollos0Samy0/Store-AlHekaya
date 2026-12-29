const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const IS_VERCEL = Boolean(process.env.VERCEL);

const DATA_DIR = path.join(__dirname, 'data');
const ORDERS_FILE = IS_VERCEL
  ? path.join('/tmp', 'alhekaya_orders.json')
  : path.join(DATA_DIR, 'orders.json');
const WORKSHOPS_FILE = [
  path.join(DATA_DIR, 'workshops.json'),
  path.join(__dirname, 'public', 'data', 'workshops.json'),
].find((p) => fs.existsSync(p)) || path.join(DATA_DIR, 'workshops.json');
const PRINTS_DIR = process.env.PRINTS_DIR || path.join(__dirname, 'prints');

let memoryOrders = [];

try {
  fs.mkdirSync(path.dirname(ORDERS_FILE), { recursive: true });
  if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2), 'utf-8');
  } else {
    memoryOrders = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf-8')) || [];
  }
} catch {
  memoryOrders = [];
}

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));
if (fs.existsSync(PRINTS_DIR)) {
  app.use('/prints', express.static(PRINTS_DIR));
}

function loadWorkshops() {
  const raw = fs.readFileSync(WORKSHOPS_FILE, 'utf-8');
  return JSON.parse(raw);
}

function readOrders() {
  try {
    if (fs.existsSync(ORDERS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf-8'));
      if (Array.isArray(parsed)) {
        memoryOrders = parsed;
        return parsed;
      }
    }
  } catch {
    // Fall back to in-memory orders store
  }
  return memoryOrders;
}

function writeOrders(orders) {
  memoryOrders = orders;
  try {
    fs.mkdirSync(path.dirname(ORDERS_FILE), { recursive: true });
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf-8');
  } catch {
    // Read-only fallback keeps memoryOrders intact for active warm lambda
  }
}

const LANG_FOLDERS = {
  en: 'English',
  it: 'Italiano',
  fr: 'Francais',
  de: 'Deutsch',
};

function findWorkshopPrintSamples(idx) {
  const res = {};
  if (!fs.existsSync(PRINTS_DIR)) return res;
  const prefix = `${String(idx).padStart(2, '0')}_`;
  for (const [lang, folder] of Object.entries(LANG_FOLDERS)) {
    const langDir = path.join(PRINTS_DIR, folder);
    if (!fs.existsSync(langDir)) continue;
    const match = fs.readdirSync(langDir).find((d) => d.startsWith(prefix));
    if (!match) continue;
    const targetDir = path.join(langDir, match);
    const files = fs.readdirSync(targetDir)
      .filter((fn) => fn.toLowerCase().endsWith('.png'))
      .sort()
      .map((fn) => ({
        name: fn,
        url: `/prints/${encodeURIComponent(folder)}/${encodeURIComponent(match)}/${encodeURIComponent(fn)}`,
      }));
    res[lang] = files;
  }
  return res;
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'alhekaya-store', port: PORT });
});

app.get('/api/workshops', (req, res) => {
  try {
    const data = loadWorkshops();
    const enriched = data.workshops.map((w) => ({
      ...w,
      print_files: findWorkshopPrintSamples(w.index),
    }));
    res.json({
      brand: data.brand,
      total: data.total,
      pricing_catalog: data.pricing_catalog || null,
      workshops: enriched,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load workshop catalog', detail: err.message });
  }
});

app.get('/api/orders', (req, res) => {
  res.json({ orders: readOrders() });
});

const PAPER_SIZE_META = {
  A3: {
    price: 90,
    ar: 'A3 (30×50 — لـ 10 أفراد)',
    en: 'A3 (30×50 cm — 10 people)',
    it: 'A3 (30×50 cm — 10 persone)',
    fr: 'A3 (30×50 cm — 10 pers.)',
    de: 'A3 (30×50 cm — 10 Pers.)',
  },
  A4: {
    price: 60,
    ar: 'A4 (20×30 — لـ 5 أفراد)',
    en: 'A4 (20×30 cm — 5 people)',
    it: 'A4 (20×30 cm — 5 persone)',
    fr: 'A4 (20×30 cm — 5 pers.)',
    de: 'A4 (20×30 cm — 5 Pers.)',
  },
  A5: {
    price: 25,
    ar: 'A5 (15×20 — لفرد واحد)',
    en: 'A5 (15×20 cm — 1 person)',
    it: 'A5 (15×20 cm — 1 persona)',
    fr: 'A5 (15×20 cm — 1 pers.)',
    de: 'A5 (15×20 cm — 1 Pers.)',
  },
};

const EDITION_META = {
  kids: { ar: 'أطفال', en: 'Kids', it: 'Bambini', fr: 'Enfants', de: 'Kinder' },
  youth: { ar: 'شباب', en: 'Youth', it: 'Giovani', fr: 'Jeunes', de: 'Jugend' },
};

app.post('/api/orders', (req, res) => {
  const { customerName, phone, governorate, paymentMethod, language, items, notes } = req.body || {};
  if (!customerName || !phone || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Customer name, phone, and at least one workshop item are required.' });
  }
  const lang = ['ar', 'en', 'it', 'fr', 'de'].includes(language) ? language : 'ar';
  const isTranslatedQuote = lang !== 'ar';
  const catalog = loadWorkshops().workshops;
  const priceMap = new Map(catalog.map((w) => [w.index, w]));

  const cleanItems = [];
  let totalEgp = 0;
  for (const it of items) {
    const w = priceMap.get(Number(it.index));
    if (!w) continue;
    const qty = Math.max(1, Math.min(100, parseInt(it.qty, 10) || 1));
    const edition = it.edition === 'kids' || it.edition === 'youth' ? it.edition : (w.default_edition || 'youth');
    const editionLbl = EDITION_META[edition][lang] || EDITION_META[edition].ar;

    let size = 'STD';
    let unitPrice = 0;
    let variantParts = [editionLbl];

    if (w.pricing_mode === 'paper_tiers') {
      size = PAPER_SIZE_META[it.size] ? it.size : (w.default_size || 'A3');
      const szMeta = PAPER_SIZE_META[size];
      variantParts.unshift(szMeta[lang] || szMeta.ar);
      unitPrice = isTranslatedQuote ? 0 : szMeta.price;
    } else {
      unitPrice = isTranslatedQuote ? 0 : (w.price_egp || 80);
    }

    totalEgp += unitPrice * qty;
    cleanItems.push({
      index: w.index,
      title: (w.meta[lang] || w.meta.ar || w.meta.en).title,
      size,
      edition,
      variantLabel: variantParts.join(' • '),
      isQuote: isTranslatedQuote,
      qty,
      unitPrice,
      lineTotal: unitPrice * qty,
    });
  }
  if (cleanItems.length === 0) {
    return res.status(400).json({ error: 'No valid catalog items in order.' });
  }

  const depositEgp = isTranslatedQuote ? 0 : Math.round(totalEgp * 50) / 100;
  const remainingEgp = isTranslatedQuote ? 0 : Math.round((totalEgp - depositEgp) * 100) / 100;

  const order = {
    orderId: 'AH-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
    createdAt: new Date().toISOString(),
    customerName: String(customerName).trim().slice(0, 120),
    phone: String(phone).trim().slice(0, 40),
    governorate: String(governorate || 'Cairo / Giza').trim().slice(0, 80),
    paymentMethod: String(paymentMethod || 'Instapay').trim().slice(0, 60),
    language: lang,
    isQuote: isTranslatedQuote,
    notes: String(notes || '').trim().slice(0, 400),
    items: cleanItems,
    totalEgp,
    depositPercent: 50,
    depositEgp,
    remainingEgp,
    status: isTranslatedQuote ? 'quote_requested' : 'confirmed',
  };

  const orders = readOrders();
  orders.unshift(order);
  writeOrders(orders);
  res.status(201).json({ order });
});

app.delete('/api/orders/:orderId', (req, res) => {
  const { orderId } = req.params;
  const orders = readOrders();
  const next = orders.filter((o) => o.orderId !== orderId);
  if (next.length === orders.length) {
    return res.status(404).json({ error: 'Order not found' });
  }
  writeOrders(next);
  res.json({ ok: true });
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`AlHekaya Store listening on http://${HOST}:${PORT}`);
  });
}

module.exports = app;
