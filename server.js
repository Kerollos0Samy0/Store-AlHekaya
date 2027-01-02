const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { syncStoreOrderToCrm } = require('./lib/crmSync');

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
app.use(['/assets/thumbnails', '/assets/cards'], (req, res, next) => {
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
  next();
});
app.use('/data/workshops.json', (req, res, next) => {
  res.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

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

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'alhekaya-store', port: PORT });
});

app.get('/api/workshops', (req, res) => {
  try {
    const data = loadWorkshops();
    res.json({
      brand: data.brand,
      total: data.total,
      pricing_catalog: data.pricing_catalog || null,
      workshops: data.workshops,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load workshop catalog', detail: err.message });
  }
});

app.get('/api/orders', (req, res) => {
  res.status(403).json({ error: 'Public orders listing is disabled. Orders are managed privately inside AlHekaya CRM.' });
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

const FIXED_KIT_LABEL = {
  ar: 'طقم / كتاب بسعر ثابت',
  en: 'Physical Kit / Book',
  it: 'Kit / Libro Fisico',
  fr: 'Coffret / Livre',
  de: 'Holz-Set / Buch',
};

const ATTENDANCE_CARD_TIERS = {
  4: { price: 3, dims: '7×10 سم', ar: 'كارت حضور - 4 دواير (7×10 سم)', en: 'Attendance Card — 4 Circles (7×10 cm)' },
  8: { price: 5, dims: '7×12 سم', ar: 'كارت حضور - 8 دواير (7×12 سم)', en: 'Attendance Card — 8 Circles (7×12 cm)' },
  12: { price: 7, dims: '7×15 سم', ar: 'كارت حضور - 12 دايرة (7×15 سم)', en: 'Attendance Card — 12 Circles (7×15 cm)' },
  15: { price: 8, dims: '7×15 سم', ar: 'كارت حضور - 15 دايرة (7×15 سم)', en: 'Attendance Card — 15 Circles (7×15 cm)' },
  20: { price: 10, dims: '7×18.5 سم', ar: 'كارت حضور - 20 دايرة (7×18.5 سم)', en: 'Attendance Card — 20 Circles (7×18.5 cm)' },
};

const STAMP_TIERS = {
  wood: { price: 100, ar: 'ختم خشب حفر ليزر (باسم الاجتماع)', en: 'Custom Laser Wood Stamp' },
  logo: { price: 300, ar: 'ختم مخصص باللوجو (4 سم)', en: 'Custom Logo Stamp (4 cm)' },
};

app.post('/api/orders', async (req, res) => {
  const { customerName, phone, governorate, church, paymentMethod, language, items, notes } = req.body || {};
  if (!customerName || !phone || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Customer name, phone, and at least one item are required.' });
  }
  const lang = ['ar', 'en', 'it', 'fr', 'de'].includes(language) ? language : 'ar';
  const isTranslatedQuote = lang !== 'ar';
  const catalog = loadWorkshops().workshops;
  const priceMap = new Map(catalog.map((w) => [w.index, w]));

  const cleanItems = [];
  let totalEgp = 0;
  for (const it of items) {
    if (it.kind === 'attendance_card') {
      const circles = Number(it.circles);
      const tier = ATTENDANCE_CARD_TIERS[circles];
      if (!tier) continue;
      const qty = Math.max(1, Math.min(5000, parseInt(it.qty, 10) || 1));
      const unitPrice = isTranslatedQuote ? 0 : tier.price;
      const churchName = String(it.churchName || church || '').trim().slice(0, 120);
      const meetingName = String(it.meetingName || '').trim().slice(0, 120);
      totalEgp += unitPrice * qty;
      cleanItems.push({
        kind: 'attendance_card',
        circles,
        title: lang === 'ar' ? tier.ar : tier.en,
        size: `${circles}C`,
        variantLabel: [churchName, meetingName].filter(Boolean).join(' • ') || tier.dims,
        churchName,
        meetingName,
        isQuote: isTranslatedQuote,
        qty,
        unitPrice,
        lineTotal: unitPrice * qty,
      });
      continue;
    }

    if (it.kind === 'stamp') {
      const stampType = STAMP_TIERS[it.stampType] ? it.stampType : 'wood';
      const st = STAMP_TIERS[stampType];
      const qty = Math.max(1, Math.min(100, parseInt(it.qty, 10) || 1));
      const unitPrice = isTranslatedQuote ? 0 : st.price;
      const stampName = String(it.stampName || '').trim().slice(0, 120);
      const churchName = String(it.churchName || church || '').trim().slice(0, 120);
      const meetingName = String(it.meetingName || '').trim().slice(0, 120);
      totalEgp += unitPrice * qty;
      cleanItems.push({
        kind: 'stamp',
        stampType,
        title: lang === 'ar' ? st.ar : st.en,
        size: 'STAMP',
        variantLabel: [stampName ? `الختم: ${stampName}` : '', churchName, meetingName].filter(Boolean).join(' • ') || 'STD',
        stampName,
        churchName,
        meetingName,
        isQuote: isTranslatedQuote,
        qty,
        unitPrice,
        lineTotal: unitPrice * qty,
      });
      continue;
    }

    const w = priceMap.get(Number(it.index));
    if (!w) continue;
    const qty = Math.max(1, Math.min(100, parseInt(it.qty, 10) || 1));

    let size = 'STD';
    let unitPrice = 0;
    let variantLabel = '';

    if (w.pricing_mode === 'paper_tiers') {
      size = PAPER_SIZE_META[it.size] ? it.size : (w.default_size || 'A3');
      const szMeta = PAPER_SIZE_META[size];
      variantLabel = szMeta[lang] || szMeta.ar;
      unitPrice = isTranslatedQuote ? 0 : szMeta.price;
    } else {
      variantLabel = FIXED_KIT_LABEL[lang] || FIXED_KIT_LABEL.ar;
      unitPrice = isTranslatedQuote ? 0 : (w.price_egp || 80);
    }

    totalEgp += unitPrice * qty;
    cleanItems.push({
      index: w.index,
      title: (w.meta[lang] || w.meta.ar || w.meta.en).title,
      size,
      variantLabel,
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
    church: String(church || '').trim().slice(0, 120),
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

  let crmSync = { ok: false };
  try {
    crmSync = await syncStoreOrderToCrm(order, catalog);
  } catch (err) {
    console.error('Failed to sync store order to CRM:', err);
    crmSync = { ok: false, error: err.message };
  }

  res.status(201).json({ order: { ...order, crmOrderId: crmSync.crmOrderId || null, sheetSynced: Boolean(crmSync.sheetSynced) }, crmSync });
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`AlHekaya Store listening on http://${HOST}:${PORT}`);
  });
}

module.exports = app;
