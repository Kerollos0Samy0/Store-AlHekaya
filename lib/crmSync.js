const FIREBASE_PROJECT_ID = process.env.CRM_FIREBASE_PROJECT_ID || 'crm-alhekaya';
const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/crm`;

// خريطة مطابقة منتجات المتجر (42 ورشة ومنتج) مع أسماء المنتجات في CRM وشيت 2027
const STORE_PRODUCT_MAP = {
  'Part1': { fixed: 'لعبة أبطال العهد القديم' },
  'أحاد الخماسين': { sized: (s) => `ورشة أحاد الخمسين (${s})` },
  'أحاد الصوم': { sized: (s) => `ورشة أحاد الصوم الكبير (${s})` },
  'أسبوع الالام': { sized: (s) => `ورشة أسبوع الآلام (${s})` },
  'أسفار الكتاب المقدس': { fixed: 'ورشة تقسيم أسفار العهد القديم (6 ألواح خشب)' },
  'اختام الرؤيا': { sized: (s) => `ورشة الختوم السبعة - سفر الرؤيا (${s})` },
  'استير 1': { sized: (s) => `ورشة أستير - الجزء الأول (${s})` },
  'استير 2': { sized: (s) => `ورشة أستير - الجزء الثاني (${s})` },
  'اعمال الرسل': {
    bySize: { A3: 'ورشة أعمال الرسل (1 إلى 12)' },
    sized: (s) => `ورشة أعمال الرسل (1 إلى 12) (${s})`,
  },
  'الخدمة الاولي': { sized: (s) => `ورشة الخدمة الأولى - اليهودية (${s})` },
  'الخروج': { sized: (s) => `ورشة سفر الخروج (${s})` },
  'الروح القدس': { sized: (s) => `ورشة عقيدة الثالوث والروح القدس (${s})` },
  'القيامة ابتدائي': { sized: (s) => `ورشة القيامة - ابتدائي (${s})` },
  'القيامة شباب': { sized: (s) => `ورشة القيامة - شباب (${s})` },
  'المجامع المسكونية': { sized: (s) => `ورشة المجامع المسكونية (${s})` },
  'ايام الخليقة + فلك نوح': { sized: (s) => `ورشة التكوين - أيام الخليقة وفلك نوح (${s})` },
  'بابا نويل ابتدائي': { sized: (s) => `ورشة القديس نيقولاوس / بابا نويل (${s})` },
  'بابا نويل شباب': { sized: (s) => `ورشة القديس نيقولاوس / بابا نويل (${s})` },
  'بداية الخدمة': { sized: (s) => `ورشة خريطة أورشليم - حياة المسيح (${s})` },
  'تقسيم الارض': { sized: (s) => `ورشة تقسيم الأرض (${s})` },
  'حامل الايقونات': { sized: (s) => `ورشة حامل الأيقونات (${s})` },
  'حدوتي': { fixed: 'كتاب حدوتي: كيرلس وموسى' },
  'خريطة البشارة': { sized: (s) => `ورشة محطات البشارة والميلاد (${s})` },
  'خيمة الاجتماع': { sized: (s) => `ورشة خيمة الاجتماع (${s})` },
  'دورة عيد الصليب': { sized: (s) => `ورشة دورة عيد الصليب (${s})` },
  'رحلات بولس خرايط': { fixed: 'ورشة بولس الرسول - كرتون' },
  'رحلات بولس خشب': { fixed: 'ورشة بولس الرسول - خشب' },
  'رحلات بولس ورق': { fixed: 'ورشة بولس الرسول - كرتون' },
  'رحلة يعقوب': { sized: (s) => `ورشة حياة يعقوب (${s})` },
  'صوم الميلاد ابتدائي': { sized: (s) => `ورشة الصوم المجيد - ابتدائي (${s})` },
  'صوم الميلاد شباب': { sized: (s) => `ورشة صوم الميلاد - شباب (${s})` },
  'عيد الميلاد المجيد ابتدائي': { sized: (s) => `ورشة عيد الميلاد / الكريسماس (${s})` },
  'عيد الميلاد المجيد شباب': { sized: (s) => `ورشة عيد الميلاد / الكريسماس (${s})` },
  'قصة تلوين': { fixed: 'كتاب حدوتة ولون مع أمنا العذراء' },
  'قضاه': { sized: (s) => `ورشة القضاة - كلمات متقاطعة (${s})` },
  'كورنثوس الاولي': { sized: (s) => `ورشة كورنثوس الأولى (${s})` },
  'كورنثوس اولي و تانية - غلاطية': { sized: (s) => `ورشة رسائل بولس (كورنثوس وغلاطية) (${s})` },
  'كيهك ابتدائي': { sized: (s) => `ورشة شهر كيهك - ابتدائي (${s})` },
  'كيهك شباب': { sized: (s) => `ورشة كيهك - شباب (${s})` },
  'ملوك': { sized: (s) => `ورشة الملوك (${s})` },
  'ورشة السيدة العذراء': { sized: (s) => `ورشة محطات حياة العذراء (${s})` },
  'ورشة الصحاب (دانيال)': { sized: (s) => `ورشة الصحاب (دانيال) (${s})` },
};

function decodeFs(val) {
  if (!val || typeof val !== 'object') return val;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return parseInt(val.integerValue, 10);
  if ('doubleValue' in val) return parseFloat(val.doubleValue);
  if ('booleanValue' in val) return val.booleanValue;
  if ('nullValue' in val) return null;
  if ('timestampValue' in val) return val.timestampValue;
  if ('arrayValue' in val) return (val.arrayValue.values || []).map(decodeFs);
  if ('mapValue' in val) {
    const out = {};
    const fields = val.mapValue.fields || {};
    for (const k of Object.keys(fields)) {
      out[k] = decodeFs(fields[k]);
    }
    return out;
  }
  return val;
}

function encodeFs(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return { integerValue: '0' };
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map(encodeFs) } };
  }
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = encodeFs(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

async function fsGetDoc(docName, maskPaths = []) {
  const qs = maskPaths.map((p) => `mask.fieldPaths=${encodeURIComponent(p)}`).join('&');
  const url = `${FIRESTORE_BASE}/${docName}${qs ? `?${qs}` : ''}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (res.status === 404) return null;
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Firestore GET ${docName} failed (${res.status}): ${txt}`);
  }
  const json = await res.json();
  return decodeFs({ mapValue: { fields: json.fields || {} } });
}

async function fsPatchDoc(docName, dataObj, updateMaskPaths) {
  const qs = updateMaskPaths.map((p) => `updateMask.fieldPaths=${encodeURIComponent(p)}`).join('&');
  const url = `${FIRESTORE_BASE}/${docName}?${qs}`;
  const encoded = encodeFs(dataObj).mapValue;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(encoded),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Firestore PATCH ${docName} failed (${res.status}): ${txt}`);
  }
  return res.json();
}

function normPhone(p) {
  const digits = String(p || '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');
  if (digits.length === 10 && digits.startsWith('1')) return `0${digits}`;
  return digits;
}

function normKey(s) {
  return String(s || '')
    .trim()
    .toLowerCase()
    .replace(/[أإآا]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ');
}

function cleanGov(gov) {
  const g = String(gov || '').trim();
  if (!g) return '';
  if (g.includes('القاهرة') || g.includes('الجيزة') || g.includes('Cairo')) return 'القاهرة';
  if (g.includes('القليوبية') || g.includes('شبرا')) return 'القليوبية';
  if (g.includes('الإسكندرية') || g.includes('Alexandria')) return 'الإسكندرية';
  if (g.includes('خارج مصر') || g.includes('Print')) return 'خارج مصر';
  return g;
}

function mapPaymentMethod(payMethod) {
  const s = String(payMethod || '').toLowerCase();
  if (s.includes('vodafone') || s === 'vf') return 'VF';
  if (s.includes('visa') || s.includes('card')) return 'Visa post';
  if (s.includes('post')) return 'Postaa';
  if (s.includes('cash') && !s.includes('vodafone')) return 'Cash';
  return 'Instapay';
}

const ATTENDANCE_CARD_CRM_NAMES = {
  4: 'كارت حضور - 4 دواير (شهر)',
  8: 'كارت حضور - 8 دواير',
  12: 'كارت حضور - 12 دايرة',
  15: 'كارت حضور - 15 دايرة',
  20: 'كارت حضور - 20 دايرة',
};

const STAMP_CRM_NAMES = {
  wood: 'ختم خشب حفر ليزر (باسم الاجتماع)',
  logo: 'ختم مخصص باللوجو (4 سم)',
};

function resolveCrmProductName(catalogItem, cleanItem, productNamesSet) {
  if (cleanItem?.kind === 'attendance_card') {
    return ATTENDANCE_CARD_CRM_NAMES[Number(cleanItem.circles)] || 'كارت حضور - 12 دايرة';
  }
  if (cleanItem?.kind === 'stamp') {
    return STAMP_CRM_NAMES[cleanItem.stampType] || STAMP_CRM_NAMES.wood;
  }

  const folder = catalogItem?.folder_name || '';
  const size = cleanItem.size && cleanItem.size !== 'STD' ? cleanItem.size : '';
  const rule = STORE_PRODUCT_MAP[folder];

  const candidates = [];
  if (rule) {
    if (rule.bySize && size && rule.bySize[size]) candidates.push(rule.bySize[size]);
    if (rule.fixed) candidates.push(rule.fixed);
    if (rule.sized) candidates.push(rule.sized(size || 'A3'));
  }

  for (const cand of candidates) {
    if (productNamesSet && productNamesSet.has(cand)) return cand;
  }
  if (candidates.length > 0) return candidates[0];

  const arTitle = catalogItem?.meta?.ar?.title || cleanItem.title || folder;
  return size ? `${arTitle} (${size})` : arTitle;
}

let cachedProductNames = null;
let cachedProductNamesAt = 0;

async function getCrmProductNamesSet() {
  if (cachedProductNames && Date.now() - cachedProductNamesAt < 5 * 60 * 1000) {
    return cachedProductNames;
  }
  try {
    const doc = await fsGetDoc('v3_products', ['products']);
    const list = Array.isArray(doc?.products) ? doc.products : [];
    cachedProductNames = new Set(list.map((p) => p?.name).filter(Boolean));
    cachedProductNamesAt = Date.now();
    return cachedProductNames;
  } catch {
    return null;
  }
}

function buildCrmOrderFromStore(storeOrder, catalogByIndex, productNamesSet) {
  const safeId = `store_${String(storeOrder.orderId || '').replace(/[^a-zA-Z0-9_]/g, '_')}`;
  const createdAt = storeOrder.createdAt || new Date().toISOString();
  const deadlineDate = new Date(new Date(createdAt).getTime() + 3 * 24 * 60 * 60 * 1000);
  const deadline = deadlineDate.toISOString().split('T')[0];

  let inferredChurch = String(storeOrder.church || '').trim();
  const customDetails = [];

  const crmItems = (storeOrder.items || []).map((it) => {
    const catalogItem = catalogByIndex.get(Number(it.index));
    const crmName = resolveCrmProductName(catalogItem, it, productNamesSet);
    if (!inferredChurch && it.churchName) inferredChurch = String(it.churchName).trim();
    if (it.kind === 'attendance_card' && (it.churchName || it.meetingName)) {
      customDetails.push(`كارت (${it.circles} دايرة): ${it.churchName || '-'} / ${it.meetingName || '-'}`);
    }
    if (it.kind === 'stamp') {
      const qTag = Number(it.qty) > 1 ? ` (×${Number(it.qty)})` : '';
      const stampParts = [it.stampName ? `باسم (${it.stampName})` : '', it.churchName || '', it.meetingName || ''].filter(Boolean);
      if (stampParts.length > 0) customDetails.push(`ختم${qTag}: ${stampParts.join(' / ')}`);
    }
    return {
      workshop: crmName,
      quantity: Number(it.qty) || 1,
      unitPrice: Number(it.unitPrice) || 0,
      status: 'new',
      storeTitle: it.title || crmName,
      size: it.size || 'STD',
      ...(it.stampName ? { stampName: String(it.stampName) } : {}),
    };
  });

  const totalAmount = Number(storeOrder.totalEgp) || 0;
  const langTag = storeOrder.language && storeOrder.language !== 'ar'
    ? ` | لغة: ${storeOrder.language.toUpperCase()}`
    : '';
  const depositHint = storeOrder.isQuote
    ? 'طلب تسعير أجنبي'
    : `المطلوب عربون 50%: ${storeOrder.depositEgp} ج.م`;
  const noteParts = [
    `طلب متجر #${storeOrder.orderId}${langTag}`,
    `الدفع المختار: ${storeOrder.paymentMethod || 'Instapay'} (${depositHint})`,
    ...customDetails,
    storeOrder.notes ? `ملاحظات العميل: ${storeOrder.notes}` : '',
  ].filter(Boolean);

  return {
    id: safeId,
    storeOrderId: storeOrder.orderId,
    source: 'store',
    language: storeOrder.language || 'ar',
    isQuote: Boolean(storeOrder.isQuote),
    createdBy: 'store',
    name: String(storeOrder.customerName || '').trim(),
    mobile: normPhone(storeOrder.phone) || String(storeOrder.phone || '').trim(),
    church: inferredChurch,
    governorate: cleanGov(storeOrder.governorate),
    address: String(storeOrder.address || '').trim(),
    socialPlatform: 'Store',
    items: crmItems,
    totalAmount,
    discount: 0,
    paidAmount: 0,
    remainingAmount: totalAmount,
    depositMethod: mapPaymentMethod(storeOrder.paymentMethod),
    isDepositPaid: false,
    isRestPaid: false,
    status: 'pending',
    date: createdAt,
    createdAt,
    deadline,
    orderNotes: noteParts.join(' — '),
    notes: [],
    payments: [],
    sheetSynced: false,
  };
}

async function upsertClientInCrm(crmOrder) {
  if (!crmOrder.name) return;
  const doc = await fsGetDoc('v3_clients', ['clients']);
  const clients = Array.isArray(doc?.clients) ? doc.clients : [];
  const phoneKey = normPhone(crmOrder.mobile);
  const nameKey = normKey(crmOrder.name);

  let foundIdx = -1;
  for (let i = 0; i < clients.length; i++) {
    const c = clients[i];
    if (!c) continue;
    const cPhone = normPhone(c.phone || c.mobile || '');
    const cName = normKey(c.name || '');
    if ((phoneKey && cPhone && cPhone === phoneKey) || (nameKey && cName === nameKey)) {
      foundIdx = i;
      break;
    }
  }

  if (foundIdx === -1) {
    const newClient = {
      id: `cli_${crmOrder.id}`,
      name: crmOrder.name,
      phone: crmOrder.mobile || '',
      governorate: crmOrder.governorate || '',
      address: crmOrder.address || '',
      church: crmOrder.church || '',
      source: 'store',
    };
    const nextClients = [...clients, newClient];
    await fsPatchDoc('v3_clients', { clients: nextClients }, ['clients']);
  } else {
    const existing = clients[foundIdx];
    const updated = {
      ...existing,
      phone: existing.phone || crmOrder.mobile || '',
      governorate: existing.governorate || crmOrder.governorate || '',
      address: existing.address || crmOrder.address || '',
      church: existing.church || crmOrder.church || '',
    };
    if (JSON.stringify(updated) !== JSON.stringify(existing)) {
      const nextClients = [...clients];
      nextClients[foundIdx] = updated;
      await fsPatchDoc('v3_clients', { clients: nextClients }, ['clients']);
    }
  }
}

async function sendOrderViaCrmSheetWebhook(crmOrder) {
  let webhookUrl = process.env.SHEET_WEBHOOK_URL || '';
  if (!webhookUrl) {
    try {
      const settings = await fsGetDoc('v3_settings', ['sheetWebhookUrl']);
      webhookUrl = (settings?.sheetWebhookUrl || '').trim();
    } catch {
      webhookUrl = '';
    }
  }
  if (!webhookUrl) return { sent: false, reason: 'no_webhook_url' };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ event: 'order_upsert', order: crmOrder }),
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok || (res.status >= 300 && res.status < 400)) {
      return { sent: true };
    }
    return { sent: false, reason: `http_${res.status}` };
  } catch (err) {
    return { sent: false, reason: err.message };
  }
}

async function syncStoreOrderToCrm(storeOrder, catalogWorkshops) {
  const catalogByIndex = new Map((catalogWorkshops || []).map((w) => [Number(w.index), w]));
  const productNamesSet = await getCrmProductNamesSet();
  const crmOrder = buildCrmOrderFromStore(storeOrder, catalogByIndex, productNamesSet);

  // 1. حفظ الأوردر في Firestore (crm/v3_main -> عمود "قيد المراجعة")
  const mainDoc = await fsGetDoc('v3_main', ['columns.pending']);
  const pendingCol = mainDoc?.columns?.pending || {
    id: 'pending',
    title: 'قيد المراجعة',
    orderIds: [],
    color: '#48bb78',
  };
  const existingIds = Array.isArray(pendingCol.orderIds) ? pendingCol.orderIds : [];
  const nextOrderIds = [crmOrder.id, ...existingIds.filter((x) => x !== crmOrder.id)];

  await fsPatchDoc(
    'v3_main',
    {
      orders: { [crmOrder.id]: crmOrder },
      columns: { pending: { ...pendingCol, orderIds: nextOrderIds } },
    },
    [`orders.${crmOrder.id}`, 'columns.pending.orderIds']
  );

  // 2. تسجيل / تحديث العميل في قاعدة بيانات العملاء (crm/v3_clients)
  await upsertClientInCrm(crmOrder).catch((err) => {
    console.warn('CRM client upsert warning:', err.message);
  });

  // 3. تفعيل إرسال الأوردر من الـ CRM إلى Google Sheet إذا كان رابط المزامنة مسجلاً
  const sheetRes = await sendOrderViaCrmSheetWebhook(crmOrder);
  if (sheetRes.sent) {
    crmOrder.sheetSynced = true;
    await fsPatchDoc(
      'v3_main',
      { orders: { [crmOrder.id]: { ...crmOrder, sheetSynced: true } } },
      [`orders.${crmOrder.id}.sheetSynced`]
    ).catch(() => {});
  }

  return {
    ok: true,
    crmOrderId: crmOrder.id,
    sheetSynced: sheetRes.sent,
    sheetReason: sheetRes.reason || null,
  };
}

async function fetchRecentStoreOrdersFromCrm(limit = 50) {
  try {
    const mainDoc = await fsGetDoc('v3_main', ['orders']);
    const ordersMap = mainDoc?.orders || {};
    const storeOrders = Object.values(ordersMap)
      .filter((o) => o && (o.source === 'store' || o.createdBy === 'store'))
      .sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0))
      .slice(0, limit)
      .map((o) => ({
        orderId: o.storeOrderId || o.id,
        createdAt: o.createdAt || o.date,
        customerName: o.name,
        phone: o.mobile || '',
        governorate: o.governorate || '',
        paymentMethod: o.depositMethod || 'Instapay',
        language: o.language || 'ar',
        isQuote: Boolean(o.isQuote),
        notes: o.orderNotes || '',
        items: (o.items || []).map((it) => ({
          title: it.storeTitle || it.workshop,
          variantLabel: it.size || 'STD',
          isQuote: Boolean(o.isQuote),
          qty: Number(it.quantity) || 1,
          unitPrice: Number(it.unitPrice) || 0,
          lineTotal: (Number(it.quantity) || 1) * (Number(it.unitPrice) || 0),
        })),
        totalEgp: Number(o.totalAmount) || 0,
        depositEgp: o.isQuote ? 0 : Math.round((Number(o.totalAmount) || 0) * 50) / 100,
        remainingEgp: o.isQuote ? 0 : Math.round(((Number(o.totalAmount) || 0) * 0.5) * 100) / 100,
        status: o.status || 'pending',
        crmOrderId: o.id,
        sheetSynced: Boolean(o.sheetSynced),
      }));
    return storeOrders;
  } catch {
    return null;
  }
}

module.exports = {
  syncStoreOrderToCrm,
  fetchRecentStoreOrdersFromCrm,
};
