const PAPER_SIZES_DEF = [
  {
    code: 'A3',
    dims: '30×50',
    price: 90,
    cap: { ar: 'لـ 10 أفراد', en: '10 people', it: '10 persone', fr: '10 pers.', de: '10 Pers.' },
    capFull: { ar: 'مناسبة لـ 10 أفراد', en: 'Fits 10 people', it: 'Per 10 persone', fr: 'Pour 10 personnes', de: 'Für 10 Personen' }
  },
  {
    code: 'A4',
    dims: '20×30',
    price: 60,
    cap: { ar: 'لـ 5 أفراد', en: '5 people', it: '5 persone', fr: '5 pers.', de: '5 Pers.' },
    capFull: { ar: 'مناسبة لـ 5 أفراد', en: 'Fits 5 people', it: 'Per 5 persone', fr: 'Pour 5 personnes', de: 'Für 5 Personen' }
  },
  {
    code: 'A5',
    dims: '15×20',
    price: 25,
    cap: { ar: 'لفرد واحد', en: '1 person', it: '1 persona', fr: '1 pers.', de: '1 Pers.' },
    capFull: { ar: 'مناسبة لفرد واحد', en: 'Fits 1 person', it: 'Per 1 persona', fr: 'Pour 1 personne', de: 'Für 1 Person' }
  }
];

const EDITIONS_DEF = [
  { code: 'kids', labels: { ar: 'أطفال', en: 'Kids', it: 'Bambini', fr: 'Enfants', de: 'Kinder' } },
  { code: 'youth', labels: { ar: 'شباب', en: 'Youth', it: 'Giovani', fr: 'Jeunes', de: 'Jugend' } }
];

const I18N = {
  ar: {
    dir: 'rtl',
    brandName: 'الحكاية ومافيها',
    brandSub: 'ورش الكتاب المقدس والتراث القبطي',
    ordersBtn: 'الطلبات',
    cartLabel: 'السلة',
    heroKicker: 'الأرشيف الكامل والمطبوعات الأصلية • 42 ورشة تعليمية',
    heroTitle: 'مكتبة ورش الحكاية ومافيها للتعليم الكنسي والتفاعلي',
    heroLead: 'لوحات، خرائط، بطاقات تمثيل، قصص تلوين، وألعاب خشبية بمقاسات A3 و A4 و A5 ونسختين (أطفال وشباب) — متاحة بالعربية واللغات المترجمة.',
    heroCta: 'تصفح جميع الورش (42)',
    heroBest: 'عرض الأكثر مبيعاً',
    mWorkshops: 'ورشة متكاملة',
    mLangs: 'لغات ترجمة وطباعة',
    mPrint: 'جودة PNG للطباعة',
    searchPh: 'ابحث عن ورشة، سفر، شخصية، أو مرحلة...',
    ageAll: 'كل المراحل العمرية',
    agePrimary: 'ابتدائي وأطفال',
    ageYouth: 'شباب وإعدادي وثانوي',
    ageFamily: 'للكنيسة والعائلة والجميع',
    sortPopular: 'الأكثر طلباً',
    sortIndex: 'الترتيب الرقمي (1–42)',
    sortAsc: 'السعر: من الأقل',
    sortDesc: 'السعر: من الأعلى',
    footerBrand: 'الحكاية ومافيها — متجر الورش الكنسية',
    footerNote: 'الورش الورقية المصرية بمقاسات A3 (90 ج.م) و A4 (60 ج.م) و A5 (25 ج.م) • نسخ أطفال وشباب.',
    payCod: 'دفع 50% من المبلغ',
    tabOrig: 'التصميم الأصلي',
    tabPrints: 'نسخة الطباعة PNG',
    compHdr: 'مكونات الورشة:',
    intHdr: 'المحتوى الداخلي الكامل:',
    addToCart: '+ أضف إلى السلة',
    added: '✓ تمت الإضافة',
    details: 'معاينة',
    cartTitle: 'سلة المشتريات',
    cartEmpty: 'السلة فارغة حالياً — اختر أي ورشة للبدء.',
    subtotal: 'الإجمالي:',
    checkoutBtn: 'إتمام الطلب',
    coTitle: 'تأكيد طلب الورش',
    lblName: 'الاسم بالكامل',
    custNamePh: 'مثال: مينا جرجس',
    lblPhone: 'رقم الموبايل / واتساب',
    lblGov: 'المحافظة / المنطقة',
    lblPay: 'طريقة الدفع المفضلة',
    optCod: 'دفع 50% من المبلغ',
    lblNotes: 'ملاحظات (اسم الكنيسة / اللغة المطلوبة للطباعة)',
    custNotesPh: 'اسم الكنيسة، عدد المجموعات، أو تفاصيل إضافية...',
    submitOrder: 'تأكيد وإرسال الطلب',
    submitQuote: 'إرسال طلب تسعير',
    orderDone: 'تم تسجيل طلبك بنجاح!',
    quoteDone: 'تم استلام طلب التسعير بنجاح!',
    copyWa: 'نسخ نص طلب واتساب',
    copiedWa: '✓ تم النسخ!',
    backStore: 'العودة للمتجر',
    ordersTitle: 'سجل الطلبات المسجلة',
    noOrders: 'لا توجد طلبات مسجلة بعد.',
    countWord: 'ورشة',
    egp: 'ج.م',
    printReady: 'ملفات PNG',
    sizeLbl: 'المقاس:',
    editionLbl: 'النسخة:',
    bothEditionsNote: 'متاحة بنسختين: أطفال وشباب',
    fixedKitLbl: 'طقم / كتاب بسعر ثابت',
    quotePill: 'تسعير عند الطلب',
    quoteOrderNote: '',
    depositLbl: 'المطلوب دفعه الآن (50% من المبلغ):',
    remainingLbl: 'المتبقي عند الاستلام:',
    depositQuoteNote: 'سياسة الدفع: دفع 50% من المبلغ عند تأكيد الطلب والباقي عند الاستلام.',
    totalWord: 'الإجمالي',
    cats: {
      all: 'جميع الورش',
      liturgical_seasons: 'المواسم والأعياد',
      new_testament: 'العهد الجديد وبولس',
      old_testament: 'العهد القديم',
      christmas_saints: 'الميلاد والقديسين',
      theology_church: 'العقيدة والكنيسة',
      card_games: 'ألعاب الكروت',
      wood_laser_kits: 'ألعاب خشبية وليزر',
      story_coloring_books: 'قصص وتلوين',
    }
  },
  en: {
    dir: 'ltr',
    brandName: 'AlHekaya & More',
    brandSub: 'Coptic Biblical & Liturgical Workshops',
    ordersBtn: 'Orders',
    cartLabel: 'Cart',
    heroKicker: 'Complete Archive & Print Editions • 42 Interactive Workshops',
    heroTitle: 'AlHekaya & More Educational & Sunday School Store',
    heroLead: 'Illustrated boards, historical Bible maps, acting decks, coloring books, and wooden kits — translated and print-ready in Arabic, English, Italian, French, and German.',
    heroCta: 'Browse All Workshops (42)',
    heroBest: 'Filter Top Sellers',
    mWorkshops: 'Complete Workshops',
    mLangs: 'Translated Languages',
    mPrint: 'Print-Ready PNG Sheets',
    searchPh: 'Search workshops, Bible books, characters...',
    ageAll: 'All Age Groups',
    agePrimary: 'Primary & Children',
    ageYouth: 'Youth & Teens',
    ageFamily: 'Family & All Ages',
    sortPopular: 'Most Popular',
    sortIndex: 'Numeric Order (1–42)',
    sortAsc: 'Price: Low to High',
    sortDesc: 'Price: High to Low',
    footerBrand: 'AlHekaya & More — Coptic Workshops Store',
    footerNote: 'Egyptian paper editions priced in EGP (A3/A4/A5) • Translated international editions quoted upon request.',
    payCod: '50% Advance Payment',
    tabOrig: 'Original Artwork',
    tabPrints: 'Print PNG Preview',
    compHdr: 'Kit Components:',
    intHdr: 'Complete Internal Content:',
    addToCart: '+ Add to Cart',
    added: '✓ Added',
    details: 'Preview',
    cartTitle: 'Shopping Cart',
    cartEmpty: 'Your cart is empty — select a workshop to begin.',
    subtotal: 'Subtotal:',
    checkoutBtn: 'Proceed to Checkout',
    coTitle: 'Complete Your Quote / Order',
    lblName: 'Full Name',
    custNamePh: 'e.g. Mina Girgis',
    lblPhone: 'Mobile / WhatsApp Number',
    lblGov: 'Governorate / Delivery Mode',
    lblPay: 'Preferred Payment Method',
    optCod: '50% Deposit Payment',
    lblNotes: 'Notes (Church name / Print language edition)',
    custNotesPh: 'Church name, print quantity, or delivery notes...',
    submitOrder: 'Confirm & Place Order',
    submitQuote: 'Request Pricing Quote',
    orderDone: 'Order Confirmed!',
    quoteDone: 'Quote Request Recorded!',
    copyWa: 'Copy WhatsApp Order Summary',
    copiedWa: '✓ Copied!',
    backStore: 'Back to Store',
    ordersTitle: 'Recorded Store Orders',
    noOrders: 'No orders recorded yet.',
    countWord: 'workshops',
    egp: 'EGP',
    printReady: 'Print PNGs',
    sizeLbl: 'Size:',
    editionLbl: 'Edition:',
    bothEditionsNote: 'Available in 2 Editions: Kids & Youth',
    fixedKitLbl: 'Physical Kit / Book',
    quotePill: 'Pricing TBD · Quote',
    quoteOrderNote: 'Translated editions (EN / IT / FR / DE) are currently being priced — select your preferred sizes & editions to request a quote.',
    depositLbl: '50% Deposit Required:',
    remainingLbl: 'Remaining Balance:',
    depositQuoteNote: 'Payment policy: 50% advance deposit upon quote confirmation.',
    totalWord: 'Total',
    cats: {
      all: 'All Workshops',
      liturgical_seasons: 'Liturgical Seasons',
      new_testament: 'New Testament & Paul',
      old_testament: 'Old Testament',
      christmas_saints: 'Nativity & Saints',
      theology_church: 'Theology & Church',
      card_games: 'Card Games',
      wood_laser_kits: 'Wooden & Laser Kits',
      story_coloring_books: 'Stories & Coloring',
    }
  },
  it: {
    dir: 'ltr',
    brandName: 'AlHekaya & More',
    brandSub: 'Laboratori Biblici e Liturgici Copti',
    ordersBtn: 'Ordini',
    cartLabel: 'Carrello',
    heroKicker: 'Archivio Completo • 42 Laboratori Educativi',
    heroTitle: 'Negozio AlHekaya & More per Catechismo e Famiglie',
    heroLead: 'Tabelloni illustrati, mappe bibliche, carte gioco, libri da colorare e kit in legno — tradotti e pronti per la stampa in 5 lingue.',
    heroCta: 'Esplora i Laboratori (42)',
    heroBest: 'Più Richiesti',
    mWorkshops: 'Laboratori Completi',
    mLangs: 'Lingue Tradotte',
    mPrint: 'Qualità PNG Stampa',
    searchPh: 'Cerca laboratori, libri biblici, personaggi...',
    ageAll: 'Tutte le Età',
    agePrimary: 'Bambini / Elementari',
    ageYouth: 'Giovani e Ragazzi',
    ageFamily: 'Famiglie e Parrocchie',
    sortPopular: 'Più Popolari',
    sortIndex: 'Ordine Numerico (1–42)',
    sortAsc: 'Prezzo Crescente',
    sortDesc: 'Prezzo Decrescente',
    footerBrand: 'AlHekaya & More — Negozio Ufficiale',
    footerNote: 'Edizioni tradotte in fase di prezzatura — invia la selezione per un preventivo personalizzato.',
    payCod: 'Acconto del 50%',
    tabOrig: 'Arte Originale',
    tabPrints: 'Anteprima Stampa PNG',
    compHdr: 'Contenuto del Kit:',
    intHdr: 'Contenuto Interno Completo:',
    addToCart: '+ Aggiungi al Carrello',
    added: '✓ Aggiunto',
    details: 'Dettagli',
    cartTitle: 'Carrello',
    cartEmpty: 'Il carrello è vuoto.',
    subtotal: 'Totale:',
    checkoutBtn: 'Completa Richiesta',
    coTitle: 'Conferma Richiesta / Ordine',
    lblName: 'Nome Completo',
    custNamePh: 'es. Marco Rossi',
    lblPhone: 'Cellulare / WhatsApp',
    lblGov: 'Città / Modalità Consegna',
    lblPay: 'Metodo di Pagamento',
    optCod: 'Acconto del 50%',
    lblNotes: 'Note (Parrocchia / Lingua richiesta)',
    custNotesPh: 'Nome parrocchia, quantità o note...',
    submitOrder: 'Conferma e Invia Ordine',
    submitQuote: 'Richiedi Preventivo',
    orderDone: 'Ordine Registrato!',
    quoteDone: 'Richiesta di Preventivo Inviata!',
    copyWa: 'Copia Riepilogo WhatsApp',
    copiedWa: '✓ Copiato!',
    backStore: 'Torna al Negozio',
    ordersTitle: 'Storico Ordini',
    noOrders: 'Nessun ordine ancora registrato.',
    countWord: 'laboratori',
    egp: 'EGP',
    printReady: 'PNG Stampa',
    sizeLbl: 'Formato:',
    editionLbl: 'Edizione:',
    bothEditionsNote: '2 Edizioni: Bambini & Giovani',
    fixedKitLbl: 'Kit / Libro Fisico',
    quotePill: 'Prezzo da definire',
    quoteOrderNote: 'I prezzi delle edizioni tradotte sono in fase di definizione — seleziona formati ed edizioni per richiedere un preventivo.',
    depositLbl: 'Acconto del 50%:',
    remainingLbl: 'Saldo alla consegna:',
    depositQuoteNote: 'Modalità di pagamento: acconto del 50% alla conferma.',
    totalWord: 'Totale',
    cats: {
      all: 'Tutti',
      liturgical_seasons: 'Tempi Liturgici',
      new_testament: 'Nuovo Testamento e Paolo',
      old_testament: 'Antico Testamento',
      christmas_saints: 'Natale e Santi',
      theology_church: 'Teologia e Chiesa',
      card_games: 'Giochi di Carte',
      wood_laser_kits: 'Kit Legno Laser',
      story_coloring_books: 'Storie e Disegni',
    }
  },
  fr: {
    dir: 'ltr',
    brandName: 'AlHekaya & More',
    brandSub: 'Ateliers Bibliques et Liturgiques Coptes',
    ordersBtn: 'Commandes',
    cartLabel: 'Panier',
    heroKicker: 'Catalogue Complet • 42 Ateliers Éducatifs',
    heroTitle: 'Boutique AlHekaya & More d’Éducation Biblique Interactive',
    heroLead: 'Plateaux illustrés, cartes bibliques, jeux de cartes, albums à colorier et coffrets bois — traduits et prêts à imprimer en 5 langues.',
    heroCta: 'Parcourir les Ateliers (42)',
    heroBest: 'Les Plus Populaires',
    mWorkshops: 'Ateliers Complets',
    mLangs: 'Langues Disponibles',
    mPrint: 'Planches PNG Prêtes',
    searchPh: 'Rechercher un atelier, livre biblique, personnage...',
    ageAll: 'Tous les Âges',
    agePrimary: 'Enfants / Primaire',
    ageYouth: 'Jeunes & Ados',
    ageFamily: 'Familles & Paroisses',
    sortPopular: 'Plus Demandés',
    sortIndex: 'Ordre Numérique (1–42)',
    sortAsc: 'Prix Croissant',
    sortDesc: 'Prix Décroissant',
    footerBrand: 'AlHekaya & More — Boutique Officielle',
    footerNote: 'Tarifs des éditions traduites bientôt disponibles — envoyez votre sélection pour un devis.',
    payCod: 'Acompte de 50%',
    tabOrig: 'Visuel Original',
    tabPrints: 'Aperçu PNG Imprimable',
    compHdr: 'Contenu du Coffret :',
    intHdr: 'Contenu Pédagogique Complet :',
    addToCart: '+ Ajouter au Panier',
    added: '✓ Ajouté',
    details: 'Aperçu',
    cartTitle: 'Mon Panier',
    cartEmpty: 'Votre panier est vide.',
    subtotal: 'Total :',
    checkoutBtn: 'Valider la Demande',
    coTitle: 'Confirmer votre Demande',
    lblName: 'Nom Complet',
    custNamePh: 'ex. Jean Marc',
    lblPhone: 'Téléphone / WhatsApp',
    lblGov: 'Région / Livraison',
    lblPay: 'Mode de Paiement',
    optCod: 'Acompte de 50%',
    lblNotes: 'Notes (Église / Langue d’impression)',
    custNotesPh: 'Nom de la paroisse, quantités ou remarques...',
    submitOrder: 'Confirmer et Envoyer',
    submitQuote: 'Demander un Devis',
    orderDone: 'Commande Enregistrée !',
    quoteDone: 'Demande de Devis Enregistrée !',
    copyWa: 'Copier le message WhatsApp',
    copiedWa: '✓ Copié !',
    backStore: 'Retour à la Boutique',
    ordersTitle: 'Commandes Enregistrées',
    noOrders: 'Aucune commande enregistrée.',
    countWord: 'ateliers',
    egp: 'EGP',
    printReady: 'PNG Prêts',
    sizeLbl: 'Format :',
    editionLbl: 'Édition :',
    bothEditionsNote: '2 Éditions : Enfants & Jeunes',
    fixedKitLbl: 'Coffret / Livre',
    quotePill: 'Tarif à définir',
    quoteOrderNote: 'Les tarifs des éditions traduites sont en cours de définition — choisissez vos formats et éditions pour demander un devis.',
    depositLbl: 'Acompte de 50% requis :',
    remainingLbl: 'Solde à la livraison :',
    depositQuoteNote: 'Modalité de paiement : acompte de 50 % à la confirmation.',
    totalWord: 'Total',
    cats: {
      all: 'Tous les Ateliers',
      liturgical_seasons: 'Temps Liturgiques',
      new_testament: 'Nouveau Testament & Paul',
      old_testament: 'Ancien Testament',
      christmas_saints: 'Noël & Saints',
      theology_church: 'Théologie & Église',
      card_games: 'Jeux de Cartes',
      wood_laser_kits: 'Coffrets Bois Laser',
      story_coloring_books: 'Contes & Coloriage',
    }
  },
  de: {
    dir: 'ltr',
    brandName: 'AlHekaya & More',
    brandSub: 'Koptische Bibel- & Gemeindewerkstätten',
    ordersBtn: 'Bestellungen',
    cartLabel: 'Warenkorb',
    heroKicker: 'Gesamtausgabe • 42 Lernwerkstätten',
    heroTitle: 'AlHekaya & More — Shop für Bibelworkshops & Druckausgaben',
    heroLead: 'Illustrierte Tafeln, biblische Landkarten, Kartenspiele, Malbücher und Holzbausätze — in 5 Sprachen übersetzt und druckfertig als PNG.',
    heroCta: 'Alle 42 Workshops ansehen',
    heroBest: 'Bestseller anzeigen',
    mWorkshops: 'Komplette Workshops',
    mLangs: 'Übersetzte Sprachen',
    mPrint: 'Druckfertige PNGs',
    searchPh: 'Suche nach Workshop, Bibelbuch, Figur...',
    ageAll: 'Alle Altersgruppen',
    agePrimary: 'Kinder / Grundschule',
    ageYouth: 'Jugendliche',
    ageFamily: 'Gemeinden & Familien',
    sortPopular: 'Beliebteste',
    sortIndex: 'Nummernfolge (1–42)',
    sortAsc: 'Preis: Aufsteigend',
    sortDesc: 'Preis: Absteigend',
    footerBrand: 'AlHekaya & More — Workshop Store',
    footerNote: 'Preise für übersetzte Ausgaben folgen in Kürze — Auswahl als unverbindliche Anfrage senden.',
    payCod: '50% Anzahlung',
    tabOrig: 'Originaldesign',
    tabPrints: 'Druck-PNG Vorschau',
    compHdr: 'Enthaltene Teile:',
    intHdr: 'Vollständiger Lerninhalt:',
    addToCart: '+ In den Warenkorb',
    added: '✓ Hinzugefügt',
    details: 'Vorschau',
    cartTitle: 'Warenkorb',
    cartEmpty: 'Dein Warenkorb ist noch leer.',
    subtotal: 'Zwischensumme:',
    checkoutBtn: 'Anfrage senden',
    coTitle: 'Anfrage / Bestellung abschließen',
    lblName: 'Vollständiger Name',
    custNamePh: 'z.B. Lukas Weber',
    lblPhone: 'Mobilnummer / WhatsApp',
    lblGov: 'Lieferregion / Digital',
    lblPay: 'Zahlungsart',
    optCod: '50% Anzahlung',
    lblNotes: 'Hinweise (Gemeinde / gewünschte Drucksprache)',
    custNotesPh: 'Gemeindename, Stückzahl oder Hinweise...',
    submitOrder: 'Bestellung absenden',
    submitQuote: 'Preisanfrage absenden',
    orderDone: 'Bestellung bestätigt!',
    quoteDone: 'Preisanfrage gespeichert!',
    copyWa: 'WhatsApp-Zusammenfassung kopieren',
    copiedWa: '✓ Kopiert!',
    backStore: 'Zurück zum Shop',
    ordersTitle: 'Gespeicherte Bestellungen',
    noOrders: 'Noch keine Bestellungen.',
    countWord: 'Workshops',
    egp: 'EGP',
    printReady: 'Druck-PNGs',
    sizeLbl: 'Größe:',
    editionLbl: 'Ausgabe:',
    bothEditionsNote: '2 Ausgaben: Kinder & Jugend',
    fixedKitLbl: 'Holz-Set / Buch',
    quotePill: 'Preis auf Anfrage',
    quoteOrderNote: 'Die Preise der übersetzten Ausgaben werden noch festgelegt — wählen Sie Größe & Ausgabe für eine Preisanfrage.',
    depositLbl: '50% Anzahlung fällig:',
    remainingLbl: 'Restbetrag bei Lieferung:',
    depositQuoteNote: 'Zahlungsbedingung: 50 % Anzahlung bei Bestätigung.',
    totalWord: 'Gesamt',
    cats: {
      all: 'Alle Workshops',
      liturgical_seasons: 'Kirchenjahr & Feste',
      new_testament: 'Neues Testament & Paulus',
      old_testament: 'Altes Testament',
      christmas_saints: 'Weihnachten & Heilige',
      theology_church: 'Theologie & Kirche',
      card_games: 'Kartenspiele',
      wood_laser_kits: 'Holz- & Laser-Sets',
      story_coloring_books: 'Geschichten & Malbuch',
    }
  }
};

function normalizeCart(rawCart) {
  if (!Array.isArray(rawCart)) return [];
  return rawCart.map((c) => ({
    index: Number(c.index),
    size: c.size || 'A3',
    edition: c.edition || 'youth',
    qty: Math.max(1, Number(c.qty) || 1),
  }));
}

const state = {
  lang: 'ar',
  category: 'all',
  age: 'all',
  sort: 'popular',
  search: '',
  workshops: [],
  selectedVariants: {},
  cart: normalizeCart(JSON.parse(localStorage.getItem('alhekaya_cart_v1') || '[]')),
  activeModalId: null,
  activeMediaTab: 'original',
};

const $ = (id) => document.getElementById(id);

function getVariant(idx) {
  if (!state.selectedVariants[idx]) {
    const w = state.workshops.find((x) => x.index === idx);
    state.selectedVariants[idx] = {
      size: w && w.pricing_mode === 'paper_tiers' ? (w.default_size || 'A3') : 'STD',
      edition: (w && w.default_edition) || 'youth',
    };
  }
  return state.selectedVariants[idx];
}

function getPriceInfo(w, lang, size) {
  const t = I18N[lang];
  if (lang !== 'ar') {
    return { isQuote: true, price: 0, display: t.quotePill };
  }
  if (w.pricing_mode === 'paper_tiers') {
    const sz = size || w.default_size || 'A3';
    const pr = (w.size_prices && w.size_prices[sz]) || 60;
    return { isQuote: false, price: pr, display: `${pr} ${t.egp}` };
  }
  const pr = w.price_egp || 80;
  return { isQuote: false, price: pr, display: `${pr} ${t.egp}` };
}

function formatVariantSummary(w, lang, size, edition) {
  const edDef = EDITIONS_DEF.find((e) => e.code === edition) || EDITIONS_DEF[1];
  const edText = edDef.labels[lang] || edDef.labels.ar;
  if (w && w.pricing_mode === 'paper_tiers') {
    const szDef = PAPER_SIZES_DEF.find((s) => s.code === size) || PAPER_SIZES_DEF[0];
    return `${szDef.code} (${szDef.dims} · ${szDef.cap[lang] || szDef.cap.ar}) • ${edText}`;
  }
  return edText;
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function detectAgeBucket(ageText) {
  const t = String(ageText || '').toLowerCase();
  if (/primary|طفل|أطفال|ابتدائي|4–10|6–12|bambini|enfants|kinder|elementar|primaire|grundschul/.test(t)) return 'primary';
  if (/youth|شباب|إعدادي|ثانوي|teens|giovani|jeunes|jugend/.test(t)) return 'youth';
  return 'family';
}

function saveCart() {
  localStorage.setItem('alhekaya_cart_v1', JSON.stringify(state.cart));
  updateCartBadge();
}

function updateCartBadge() {
  const totalQty = state.cart.reduce((s, x) => s + x.qty, 0);
  $('cartCountBadge').textContent = totalQty;
}

function renderSizeGuideStrip() {
  const t = I18N[state.lang];
  const strip = $('sizeGuideStrip');
  if (!strip) return;
  const isAr = state.lang === 'ar';
  const sizePills = PAPER_SIZES_DEF.map((s) => {
    const capTxt = s.capFull[state.lang] || s.capFull.ar;
    const priceBit = isAr ? ` — <strong>${s.price} ${escapeHtml(t.egp)}</strong>` : '';
    return `<span class="size-guide-pill"><strong>${s.code} (${s.dims})</strong> · ${escapeHtml(capTxt)}${priceBit}</span>`;
  }).join('');
  const edPill = `<span class="size-guide-pill edition-note">${escapeHtml(t.bothEditionsNote)}</span>`;
  const quoteBar = !isAr && t.quoteOrderNote
    ? `<span class="size-guide-pill quote-notice">${escapeHtml(t.quoteOrderNote)}</span>`
    : '';
  strip.innerHTML = sizePills + edPill + quoteBar;
}

function applyUiTranslations() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = t.dir;

  $('tBrandName').textContent = t.brandName;
  $('tBrandSub').textContent = t.brandSub;
  $('tOrdersBtn').textContent = t.ordersBtn;
  $('tCartLabel').textContent = t.cartLabel;
  $('tHeroKicker').textContent = t.heroKicker;
  $('tHeroTitle').textContent = t.heroTitle;
  $('tHeroLead').textContent = t.heroLead;
  $('tHeroCta').textContent = t.heroCta;
  $('heroBestsellerBtn').textContent = t.heroBest;
  $('tMetricWorkshops').textContent = t.mWorkshops;
  $('tMetricLangs').textContent = t.mLangs;
  $('tMetricPrint').textContent = t.mPrint;
  $('searchInput').placeholder = t.searchPh;
  $('tAgeAll').textContent = t.ageAll;
  $('tAgePrimary').textContent = t.agePrimary;
  $('tAgeYouth').textContent = t.ageYouth;
  $('tAgeFamily').textContent = t.ageFamily;
  $('tSortPopular').textContent = t.sortPopular;
  $('tSortIndex').textContent = t.sortIndex;
  $('tSortPriceAsc').textContent = t.sortAsc;
  $('tSortPriceDesc').textContent = t.sortDesc;
  $('tFooterBrand').textContent = t.footerBrand;
  $('tFooterNote').textContent = t.footerNote;
  $('tPayCod').textContent = t.payCod;
  $('tabOriginalBtn').textContent = t.tabOrig;
  $('tComponentsHdr').textContent = t.compHdr;
  $('tInternalHdr').textContent = t.intHdr;
  $('tCartTitle').textContent = t.cartTitle;
  $('tSubtotalLbl').textContent = t.subtotal;
  $('proceedCheckoutBtn').textContent = t.checkoutBtn;
  $('tCheckoutTitle').textContent = t.coTitle;
  $('tLblName').textContent = t.lblName;
  $('custName').placeholder = t.custNamePh;
  $('tLblPhone').textContent = t.lblPhone;
  $('tLblGov').textContent = t.lblGov;
  $('tLblPay').textContent = t.lblPay;
  $('tOptCod').textContent = t.optCod;
  $('tLblNotes').textContent = t.lblNotes;
  $('custNotes').placeholder = t.custNotesPh;
  $('submitOrderBtn').textContent = state.lang === 'ar' ? t.submitOrder : t.submitQuote;
  $('tOrderDoneTitle').textContent = state.lang === 'ar' ? t.orderDone : t.quoteDone;
  $('copyWaBtn').textContent = t.copyWa;
  $('closeSuccessBtn').textContent = t.backStore;
  $('tOrdersTitle').textContent = t.ordersTitle;

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === state.lang);
  });

  renderSizeGuideStrip();
  renderCategoryTabs();
  renderGrid();
  renderCart();
  if (state.activeModalId !== null) openDetailModal(state.activeModalId);
}

function renderCategoryTabs() {
  const t = I18N[state.lang];
  const bar = $('categoryBar');
  const order = ['all', 'liturgical_seasons', 'new_testament', 'old_testament', 'christmas_saints', 'theology_church', 'card_games', 'wood_laser_kits', 'story_coloring_books'];
  bar.innerHTML = order.map((cat) => {
    const active = state.category === cat ? 'active' : '';
    return `<button type="button" class="cat-tab ${active}" data-cat="${cat}" id="catTab_${cat}">${escapeHtml(t.cats[cat] || cat)}</button>`;
  }).join('');

  bar.querySelectorAll('.cat-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      renderCategoryTabs();
      renderGrid();
    });
  });
}

function getFilteredWorkshops() {
  const q = state.search.trim().toLowerCase();
  const list = state.workshops.filter((w) => {
    const m = w.meta[state.lang] || w.meta.ar;
    if (state.category !== 'all' && w.meta.ar.category !== state.category && m.category !== state.category) {
      if (!matchCategory(w, state.category)) return false;
    }
    if (state.age !== 'all' && detectAgeBucket(m.age_group) !== state.age) return false;
    if (q) {
      const hay = `${m.title} ${m.subtitle} ${m.description} ${m.biblical_ref} ${w.folder_name}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const effectivePrice = (w) => {
    if (w.pricing_mode === 'paper_tiers') {
      const v = getVariant(w.index);
      return (w.size_prices && w.size_prices[v.size]) || 60;
    }
    return w.price_egp || 80;
  };

  if (state.sort === 'popular') {
    list.sort((a, b) => (b.orders_count || 0) - (a.orders_count || 0) || a.index - b.index);
  } else if (state.sort === 'price-asc') {
    list.sort((a, b) => effectivePrice(a) - effectivePrice(b) || a.index - b.index);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => effectivePrice(b) - effectivePrice(a) || a.index - b.index);
  } else {
    list.sort((a, b) => a.index - b.index);
  }
  return list;
}

const CAT_MAP_BY_INDEX = {
  1: 'card_games', 2: 'liturgical_seasons', 3: 'liturgical_seasons', 4: 'liturgical_seasons',
  5: 'wood_laser_kits', 6: 'new_testament', 7: 'old_testament', 8: 'old_testament',
  9: 'new_testament', 10: 'new_testament', 11: 'old_testament', 12: 'theology_church',
  13: 'liturgical_seasons', 14: 'liturgical_seasons', 15: 'theology_church', 16: 'old_testament',
  17: 'christmas_saints', 18: 'christmas_saints', 19: 'new_testament', 20: 'old_testament',
  21: 'theology_church', 22: 'story_coloring_books', 23: 'christmas_saints', 24: 'old_testament',
  25: 'liturgical_seasons', 26: 'new_testament', 27: 'wood_laser_kits', 28: 'new_testament',
  29: 'old_testament', 30: 'christmas_saints', 31: 'christmas_saints', 32: 'christmas_saints',
  33: 'christmas_saints', 34: 'story_coloring_books', 35: 'old_testament', 36: 'new_testament',
  37: 'new_testament', 38: 'liturgical_seasons', 39: 'liturgical_seasons', 40: 'old_testament',
  41: 'christmas_saints', 42: 'old_testament'
};

function matchCategory(w, target) {
  return (CAT_MAP_BY_INDEX[w.index] || 'old_testament') === target;
}

window.selectVariant = function (idx, field, val) {
  const v = getVariant(idx);
  v[field] = val;
  renderGrid();
  if (state.activeModalId === idx) {
    renderModalVariants(idx);
  }
};

function buildCardVariantControls(w) {
  const t = I18N[state.lang];
  const isAr = state.lang === 'ar';
  const v = getVariant(w.index);
  const edButtons = EDITIONS_DEF.map((e) => {
    const active = v.edition === e.code ? 'active' : '';
    const lbl = e.labels[state.lang] || e.labels.ar;
    return `<button type="button" class="variant-chip edition-chip ${active}" onclick="selectVariant(${w.index}, 'edition', '${e.code}')">${escapeHtml(lbl)}</button>`;
  }).join('');

  if (w.pricing_mode === 'paper_tiers') {
    const szButtons = PAPER_SIZES_DEF.map((s) => {
      const active = v.size === s.code ? 'active' : '';
      const txt = isAr ? `${s.code} · ${s.dims} (${s.price}${t.egp})` : `${s.code} · ${s.dims}`;
      return `<button type="button" class="variant-chip ${active}" onclick="selectVariant(${w.index}, 'size', '${s.code}')">${escapeHtml(txt)}</button>`;
    }).join('');
    const curSz = PAPER_SIZES_DEF.find((s) => s.code === v.size) || PAPER_SIZES_DEF[0];
    const capTxt = curSz.capFull[state.lang] || curSz.capFull.ar;
    return `
      <div class="card-variants">
        <div class="variant-row">${szButtons}</div>
        <div class="capacity-hint">${escapeHtml(capTxt)}</div>
        <div class="variant-row"><span class="variant-row-lbl">${escapeHtml(t.editionLbl)}</span>${edButtons}</div>
      </div>
    `;
  }

  return `
    <div class="card-variants">
      <div class="capacity-hint">${escapeHtml(t.fixedKitLbl)}</div>
      <div class="variant-row"><span class="variant-row-lbl">${escapeHtml(t.editionLbl)}</span>${edButtons}</div>
    </div>
  `;
}

function renderGrid() {
  const t = I18N[state.lang];
  const items = getFilteredWorkshops();
  $('resultsCountText').textContent = `${items.length} ${t.countWord}`;
  const grid = $('workshopGrid');

  grid.innerHTML = items.map((w) => {
    const m = w.meta[state.lang] || w.meta.en;
    const catSlug = CAT_MAP_BY_INDEX[w.index];
    const catLabel = t.cats[catSlug] || m.category;
    const thumb = `/assets/thumbnails/${w.thumbnail}`;
    const hasPrint = Object.keys(w.print_files || {}).length > 0;
    const printTag = hasPrint ? `<span class="w-print-tag">${escapeHtml(t.printReady)}</span>` : '';
    const v = getVariant(w.index);
    const pInfo = getPriceInfo(w, state.lang, v.size);
    const priceCls = pInfo.isQuote ? 'w-price quote-tag' : 'w-price';
    return `
      <article class="w-card" data-id="${w.index}" id="workshopCard_${w.index}">
        <div class="w-thumb-box" onclick="openDetailModal(${w.index})">
          <img src="${thumb}" alt="${escapeHtml(m.title)}" loading="lazy" />
          <span class="w-index-tag">#${String(w.index).padStart(2, '0')}</span>
          ${printTag}
        </div>
        <div class="w-body">
          <div class="w-meta-line">
            <span>${escapeHtml(catLabel)}</span>
            <span>${escapeHtml(m.age_group)}</span>
          </div>
          <h3 class="w-title" onclick="openDetailModal(${w.index})">${escapeHtml(m.title)}</h3>
          <p class="w-sub">${escapeHtml(m.subtitle || m.description)}</p>
          ${buildCardVariantControls(w)}
          <div class="w-foot">
            <span class="${priceCls}">${escapeHtml(pInfo.display)}</span>
            <div class="w-actions">
              <button type="button" class="btn-outline-sm" onclick="openDetailModal(${w.index})">${escapeHtml(t.details)}</button>
              <button type="button" class="btn-solid-sm" id="addBtn_${w.index}" onclick="addToCart(${w.index}, this)">${escapeHtml(t.addToCart)}</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function formatInternalContent(icObj) {
  if (!icObj) return '';
  let html = '';
  for (const [k, v] of Object.entries(icObj)) {
    if (Array.isArray(v)) {
      for (const item of v) {
        if (typeof item === 'object' && item !== null) {
          html += `<div class="internal-item"><strong>${escapeHtml(item.name || '')}</strong><ul>${(item.items || []).map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ul></div>`;
        } else {
          html += `<div class="internal-item">${escapeHtml(item)}</div>`;
        }
      }
    } else if (typeof v === 'string') {
      html += `<div class="internal-item">${escapeHtml(v)}</div>`;
    }
  }
  return html;
}

function renderModalVariants(idx) {
  const w = state.workshops.find((x) => x.index === idx);
  if (!w) return;
  const t = I18N[state.lang];
  const isAr = state.lang === 'ar';
  const v = getVariant(idx);
  const pInfo = getPriceInfo(w, state.lang, v.size);
  $('modalPrice').textContent = pInfo.display;

  const edBtns = EDITIONS_DEF.map((e) => {
    const active = v.edition === e.code ? 'active' : '';
    const lbl = e.labels[state.lang] || e.labels.ar;
    return `<button type="button" class="variant-chip edition-chip ${active}" onclick="selectVariant(${idx}, 'edition', '${e.code}')">${escapeHtml(lbl)}</button>`;
  }).join('');

  let szHtml = '';
  if (w.pricing_mode === 'paper_tiers') {
    const szBtns = PAPER_SIZES_DEF.map((s) => {
      const active = v.size === s.code ? 'active' : '';
      const priceText = isAr ? `${s.price} ${t.egp}` : t.quotePill;
      const capTxt = s.capFull[state.lang] || s.capFull.ar;
      return `
        <button type="button" class="modal-size-btn ${active}" onclick="selectVariant(${idx}, 'size', '${s.code}')">
          <span class="sz-top">${s.code} (${s.dims})</span>
          <span class="sz-cap">${escapeHtml(capTxt)}</span>
          <span class="sz-price">${escapeHtml(priceText)}</span>
        </button>
      `;
    }).join('');
    szHtml = `<div class="variant-row-lbl">${escapeHtml(t.sizeLbl)}</div><div class="modal-size-grid">${szBtns}</div>`;
  } else {
    szHtml = `<div class="capacity-hint">${escapeHtml(t.fixedKitLbl)}</div>`;
  }

  $('modalVariantSelectors').innerHTML = `
    ${szHtml}
    <div class="variant-row"><span class="variant-row-lbl">${escapeHtml(t.editionLbl)}</span>${edBtns}</div>
  `;
}

window.openDetailModal = function (idx) {
  const w = state.workshops.find((x) => x.index === idx);
  if (!w) return;
  state.activeModalId = idx;
  const t = I18N[state.lang];
  const m = w.meta[state.lang] || w.meta.en;
  const catSlug = CAT_MAP_BY_INDEX[w.index];

  $('modalCategory').textContent = t.cats[catSlug] || m.category;
  $('modalAge').textContent = m.age_group;
  $('modalRef').textContent = m.biblical_ref;
  $('modalTitle').textContent = `#${String(w.index).padStart(2, '0')} — ${m.title}`;
  $('modalSubtitle').textContent = m.subtitle;
  $('modalFormat').textContent = m.format;
  $('modalDesc').textContent = m.description;
  $('modalComponents').innerHTML = (m.components || []).map((c) => `<li>${escapeHtml(c)}</li>`).join('');

  renderModalVariants(idx);

  const ic = w.internal_content[state.lang] || w.internal_content.en;
  $('modalInternal').innerHTML = formatInternalContent(ic);

  const pLang = state.lang === 'ar' ? 'en' : state.lang;
  const pFiles = (w.print_files && (w.print_files[pLang] || w.print_files.en)) || [];
  $('tabPrintsBtn').innerHTML = `${escapeHtml(t.tabPrints)} ${pFiles.length ? `(${pFiles.length})` : ''}`;
  $('tabPrintsBtn').disabled = pFiles.length === 0;

  if (state.activeMediaTab === 'prints' && pFiles.length > 0) {
    renderPrintPreviewMedia(pFiles);
  } else {
    state.activeMediaTab = 'original';
    $('tabOriginalBtn').classList.add('active');
    $('tabPrintsBtn').classList.remove('active');
    $('printThumbsStrip').hidden = true;
    $('modalMainImg').src = `/assets/thumbnails/${w.thumbnail}`;
  }

  $('modalAddToCartBtn').textContent = t.addToCart;
  $('modalAddToCartBtn').onclick = () => addToCart(w.index, $('modalAddToCartBtn'));
  $('detailModalBackdrop').hidden = false;
};

function renderPrintPreviewMedia(pFiles) {
  state.activeMediaTab = 'prints';
  $('tabOriginalBtn').classList.remove('active');
  $('tabPrintsBtn').classList.add('active');
  $('modalMainImg').src = pFiles[0].url;
  const strip = $('printThumbsStrip');
  strip.hidden = false;
  strip.innerHTML = pFiles.map((f, i) => `
    <button type="button" class="print-thumb-btn ${i === 0 ? 'active' : ''}" data-url="${escapeHtml(f.url)}">
      ${escapeHtml(f.name.replace(/\.png$/i, ''))}
    </button>
  `).join('');
  strip.querySelectorAll('.print-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      strip.querySelectorAll('.print-thumb-btn').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      $('modalMainImg').src = btn.dataset.url;
    });
  });
}

window.addToCart = function (idx, btnEl) {
  const w = state.workshops.find((x) => x.index === idx);
  const v = getVariant(idx);
  const sz = w && w.pricing_mode === 'paper_tiers' ? v.size : 'STD';
  const ed = v.edition;
  const existing = state.cart.find((c) => c.index === idx && c.size === sz && c.edition === ed);
  if (existing) existing.qty += 1;
  else state.cart.push({ index: idx, size: sz, edition: ed, qty: 1 });
  saveCart();
  renderCart();

  if (btnEl) {
    const t = I18N[state.lang];
    btnEl.textContent = t.added;
    setTimeout(() => { btnEl.textContent = t.addToCart; }, 1000);
  }
};

window.changeQty = function (idx, size, edition, delta) {
  const item = state.cart.find((c) => c.index === idx && c.size === size && c.edition === edition);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => !(c.index === idx && c.size === size && c.edition === edition));
  }
  saveCart();
  renderCart();
};

function renderCart() {
  const t = I18N[state.lang];
  const isAr = state.lang === 'ar';
  const body = $('cartItemsList');
  if (state.cart.length === 0) {
    body.innerHTML = `<p class="cart-empty">${escapeHtml(t.cartEmpty)}</p>`;
    $('cartSubtotalVal').textContent = isAr ? `0 ${t.egp}` : t.quotePill;
    $('proceedCheckoutBtn').disabled = true;
    return;
  }
  $('proceedCheckoutBtn').disabled = false;
  let subtotal = 0;
  body.innerHTML = state.cart.map((ci) => {
    const w = state.workshops.find((x) => x.index === ci.index);
    if (!w) return '';
    const m = w.meta[state.lang] || w.meta.en;
    const pInfo = getPriceInfo(w, state.lang, ci.size);
    const line = pInfo.price * ci.qty;
    subtotal += line;
    const varLabel = formatVariantSummary(w, state.lang, ci.size, ci.edition);
    const priceLine = pInfo.isQuote
      ? `${escapeHtml(t.quotePill)} × ${ci.qty}`
      : `${pInfo.price} ${escapeHtml(t.egp)} × ${ci.qty} = ${line} ${escapeHtml(t.egp)}`;
    return `
      <div class="cart-row">
        <img src="/assets/thumbnails/${w.thumbnail}" alt="${escapeHtml(m.title)}" />
        <div class="cart-row-info">
          <div class="cart-row-title">${escapeHtml(m.title)}</div>
          <div class="cart-row-variant">${escapeHtml(varLabel)}</div>
          <div class="cart-row-price">${priceLine}</div>
          <div class="qty-bar">
            <button type="button" class="qty-btn" onclick="changeQty(${w.index}, '${escapeHtml(ci.size)}', '${escapeHtml(ci.edition)}', -1)">−</button>
            <span>${ci.qty}</span>
            <button type="button" class="qty-btn" onclick="changeQty(${w.index}, '${escapeHtml(ci.size)}', '${escapeHtml(ci.edition)}', 1)">+</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  $('cartSubtotalVal').textContent = isAr ? `${subtotal} ${t.egp}` : t.quotePill;
}

const STATIC_ORDERS_KEY = 'alhekaya_static_orders_v1';

function readLocalOrders() {
  try {
    return JSON.parse(localStorage.getItem(STATIC_ORDERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function createLocalFallbackOrder(payload) {
  const lang = ['ar', 'en', 'it', 'fr', 'de'].includes(payload.language) ? payload.language : 'ar';
  const isQuote = lang !== 'ar';
  const wMap = new Map(state.workshops.map((w) => [w.index, w]));
  let totalEgp = 0;
  const cleanItems = (payload.items || []).map((it) => {
    const w = wMap.get(Number(it.index));
    const qty = Math.max(1, parseInt(it.qty, 10) || 1);
    const edCode = it.edition === 'kids' ? 'kids' : 'youth';
    const isPaper = w && w.pricing_mode === 'paper_tiers';
    const szCode = isPaper ? (['A3', 'A4', 'A5'].includes(it.size) ? it.size : (w.default_size || 'A3')) : 'STD';
    const pInfo = w ? getPriceInfo(w, lang, szCode) : { isQuote, price: 0 };
    const unitPrice = isQuote ? 0 : pInfo.price;
    const lineTotal = unitPrice * qty;
    totalEgp += lineTotal;
    const m = w ? (w.meta[lang] || w.meta.ar || w.meta.en) : { title: `#${it.index}` };
    return {
      index: Number(it.index),
      title: m.title,
      size: szCode,
      edition: edCode,
      variantLabel: formatVariantSummary(w, lang, szCode, edCode),
      isQuote,
      qty,
      unitPrice,
      lineTotal,
    };
  });
  const depositEgp = isQuote ? 0 : Math.round(totalEgp * 50) / 100;
  const remainingEgp = isQuote ? 0 : Math.round((totalEgp - depositEgp) * 100) / 100;
  const order = {
    orderId: 'AH-' + Math.random().toString(16).slice(2, 8).toUpperCase(),
    createdAt: new Date().toISOString(),
    customerName: payload.customerName || 'Guest',
    phone: payload.phone || '',
    governorate: payload.governorate || 'Cairo / Giza',
    paymentMethod: payload.paymentMethod || 'Instapay',
    language: lang,
    isQuote,
    notes: payload.notes || '',
    items: cleanItems,
    totalEgp,
    depositPercent: 50,
    depositEgp,
    remainingEgp,
    status: isQuote ? 'quote_requested' : 'confirmed',
  };
  const existing = readLocalOrders();
  existing.unshift(order);
  localStorage.setItem(STATIC_ORDERS_KEY, JSON.stringify(existing));
  return order;
}

async function fetchOrders() {
  try {
    let orders = [];
    if (!state.staticFallback) {
      try {
        const r = await fetch('/api/orders');
        if (r.ok) {
          const data = await r.json();
          orders = data.orders || [];
        } else {
          state.staticFallback = true;
          orders = readLocalOrders();
        }
      } catch {
        state.staticFallback = true;
        orders = readLocalOrders();
      }
    } else {
      orders = readLocalOrders();
    }
    $('ordersCountBadge').textContent = orders.length;
    const list = $('ordersLedgerList');
    const t = I18N[state.lang];
    if (orders.length === 0) {
      list.innerHTML = `<p style="color:var(--ink-muted);text-align:center;">${escapeHtml(t.noOrders)}</p>`;
    } else {
      list.innerHTML = orders.map((o) => {
        const totalBadge = o.isQuote ? escapeHtml(t.quotePill) : `${o.totalEgp} ${escapeHtml(t.egp)}`;
        const depVal = o.depositEgp != null ? o.depositEgp : (Math.round((o.totalEgp || 0) * 50) / 100);
        const depLine = !o.isQuote && depVal > 0
          ? `<div style="color:#92400e;font-weight:700;margin-top:3px;">${escapeHtml(t.depositLbl)} ${depVal} ${escapeHtml(t.egp)}</div>`
          : '';
        return `
          <div class="order-ledger-card">
            <div style="display:flex;justify-content:space-between;font-weight:800;color:var(--crimson);">
              <span>#${escapeHtml(o.orderId)} — ${escapeHtml(o.customerName)}</span>
              <span>${totalBadge}</span>
            </div>
            <div style="color:var(--ink-secondary);margin-top:4px;">${escapeHtml(o.governorate)} • ${escapeHtml(o.paymentMethod)} • ${escapeHtml(o.phone)}</div>
            ${depLine}
            <ul style="padding-inline-start:18px;margin-top:6px;">
              ${(o.items || []).map((it) => {
                const vTxt = it.variantLabel ? ` [${escapeHtml(it.variantLabel)}]` : '';
                const pTxt = it.isQuote ? escapeHtml(t.quotePill) : `${it.lineTotal} EGP`;
                return `<li>${escapeHtml(it.title)}${vTxt} × ${it.qty} (${pTxt})</li>`;
              }).join('')}
            </ul>
          </div>
        `;
      }).join('');
    }
  } catch (e) {
    console.error(e);
  }
}

async function loadCatalogData() {
  try {
    const res = await fetch('/api/workshops');
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.workshops)) return data;
    }
  } catch {
    // Fall back to static JSON when running on pure CDN/static hosting
  }
  state.staticFallback = true;
  const fallbackRes = await fetch('/data/workshops.json');
  return fallbackRes.json();
}

async function init() {
  const data = await loadCatalogData();
  state.workshops = data.workshops || [];

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      applyUiTranslations();
    });
  });

  $('searchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderGrid();
  });
  $('ageSelect').addEventListener('change', (e) => {
    state.age = e.target.value;
    renderGrid();
  });
  $('sortSelect').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderGrid();
  });
  $('heroBestsellerBtn').addEventListener('click', () => {
    state.sort = 'popular';
    $('sortSelect').value = 'popular';
    renderGrid();
    $('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  $('closeDetailBtn').addEventListener('click', () => {
    $('detailModalBackdrop').hidden = true;
    state.activeModalId = null;
  });
  $('detailModalBackdrop').addEventListener('click', (e) => {
    if (e.target === $('detailModalBackdrop')) {
      $('detailModalBackdrop').hidden = true;
      state.activeModalId = null;
    }
  });

  $('tabOriginalBtn').addEventListener('click', () => {
    state.activeMediaTab = 'original';
    if (state.activeModalId !== null) openDetailModal(state.activeModalId);
  });
  $('tabPrintsBtn').addEventListener('click', () => {
    const w = state.workshops.find((x) => x.index === state.activeModalId);
    if (!w) return;
    const pLang = state.lang === 'ar' ? 'en' : state.lang;
    const pFiles = (w.print_files && (w.print_files[pLang] || w.print_files.en)) || [];
    if (pFiles.length) renderPrintPreviewMedia(pFiles);
  });

  $('openCartBtn').addEventListener('click', () => {
    renderCart();
    $('cartDrawerBackdrop').hidden = false;
  });
  $('closeCartBtn').addEventListener('click', () => { $('cartDrawerBackdrop').hidden = true; });
  $('cartDrawerBackdrop').addEventListener('click', (e) => {
    if (e.target === $('cartDrawerBackdrop')) $('cartDrawerBackdrop').hidden = true;
  });

  $('proceedCheckoutBtn').addEventListener('click', () => {
    const t = I18N[state.lang];
    const isAr = state.lang === 'ar';
    $('cartDrawerBackdrop').hidden = true;
    $('checkoutForm').hidden = false;
    $('orderSuccessView').hidden = true;
    let total = 0;
    const lines = state.cart.map((ci) => {
      const w = state.workshops.find((x) => x.index === ci.index);
      if (!w) return '';
      const m = w.meta[state.lang] || w.meta.en;
      const pInfo = getPriceInfo(w, state.lang, ci.size);
      total += pInfo.price * ci.qty;
      const varLabel = formatVariantSummary(w, state.lang, ci.size, ci.edition);
      const amt = pInfo.isQuote ? escapeHtml(t.quotePill) : `${pInfo.price * ci.qty} ${escapeHtml(t.egp)}`;
      return `<div>• ${escapeHtml(m.title)} (${escapeHtml(varLabel)}) × ${ci.qty} — <strong>${amt}</strong></div>`;
    });
    const depAmt = Math.round(total * 50) / 100;
    const remAmt = Math.round((total - depAmt) * 100) / 100;
    const totalLine = isAr
      ? `<div><strong>${escapeHtml(t.totalWord)}: ${total} ${escapeHtml(t.egp)}</strong></div><div class="deposit-summary-box">${escapeHtml(t.depositLbl)} <strong>${depAmt} ${escapeHtml(t.egp)}</strong> • ${escapeHtml(t.remainingLbl)} ${remAmt} ${escapeHtml(t.egp)}</div>`
      : `<div><strong>${escapeHtml(t.totalWord)}: ${escapeHtml(t.quotePill)}</strong></div><div class="deposit-summary-box">${escapeHtml(t.depositQuoteNote)}</div>`;
    $('checkoutSummaryText').innerHTML = `${lines.join('')}<hr style="margin:8px 0;border-color:#e4d7c5"/>${totalLine}`;
    $('checkoutBackdrop').hidden = false;
  });

  $('closeCheckoutBtn').addEventListener('click', () => { $('checkoutBackdrop').hidden = true; });
  $('closeSuccessBtn').addEventListener('click', () => { $('checkoutBackdrop').hidden = true; });

  $('checkoutForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const t = I18N[state.lang];
    const payMethod = document.querySelector('input[name="payMethod"]:checked')?.value || 'Instapay';
    const payload = {
      customerName: $('custName').value,
      phone: $('custPhone').value,
      governorate: $('custGov').value,
      paymentMethod: payMethod,
      notes: $('custNotes').value,
      language: state.lang,
      items: state.cart,
    };
    let o = null;
    if (!state.staticFallback) {
      try {
        const resp = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (resp.ok) {
          const res = await resp.json();
          o = res.order;
        } else if (resp.status >= 400 && resp.status < 500 && resp.status !== 404 && resp.status !== 405) {
          const res = await resp.json().catch(() => ({}));
          alert(res.error || 'Error submitting order');
          return;
        } else {
          state.staticFallback = true;
        }
      } catch {
        state.staticFallback = true;
      }
    }
    if (!o) {
      o = createLocalFallbackOrder(payload);
    }
    const totalStr = o.isQuote ? t.quotePill : `${o.totalEgp} EGP`;
    const depAmt = o.depositEgp != null ? o.depositEgp : (Math.round((o.totalEgp || 0) * 50) / 100);
    const remAmt = o.remainingEgp != null ? o.remainingEgp : (Math.round(((o.totalEgp || 0) - depAmt) * 100) / 100);
    const depositWaLine = o.isQuote
      ? `Payment Policy: 50% Advance Deposit`
      : `Deposit (50%): ${depAmt} EGP (Remaining: ${remAmt} EGP)`;
    const waText = [
      `AlHekaya & More Order #${o.orderId} (${o.language.toUpperCase()})`,
      `Name: ${o.customerName}`,
      `Phone: ${o.phone}`,
      `Location: ${o.governorate}`,
      `Payment: ${o.paymentMethod}`,
      `Items:`,
      ...o.items.map((it) => `- ${it.title} [${it.variantLabel || 'STD'}] x${it.qty} (${it.isQuote ? t.quotePill : `${it.lineTotal} EGP`})`),
      `Total: ${totalStr}`,
      depositWaLine,
      o.notes ? `Notes: ${o.notes}` : ''
    ].filter(Boolean).join('\n');

    $('orderReceiptId').textContent = o.isQuote
      ? `Order ID: #${o.orderId} • ${totalStr}`
      : `Order ID: #${o.orderId} • ${totalStr} (50%: ${depAmt} EGP)`;
    $('whatsappSummaryBox').textContent = waText;
    $('checkoutForm').hidden = true;
    $('orderSuccessView').hidden = false;

    state.cart = [];
    saveCart();
    renderCart();
    await fetchOrders();
  });

  $('copyWaBtn').addEventListener('click', () => {
    const txt = $('whatsappSummaryBox').textContent;
    navigator.clipboard?.writeText(txt);
    const t = I18N[state.lang];
    $('copyWaBtn').textContent = t.copiedWa;
    setTimeout(() => { $('copyWaBtn').textContent = t.copyWa; }, 1500);
  });

  $('openOrdersBtn').addEventListener('click', async () => {
    await fetchOrders();
    $('ordersBackdrop').hidden = false;
  });
  $('closeOrdersBtn').addEventListener('click', () => { $('ordersBackdrop').hidden = true; });
  $('ordersBackdrop').addEventListener('click', (e) => {
    if (e.target === $('ordersBackdrop')) $('ordersBackdrop').hidden = true;
  });

  updateCartBadge();
  await fetchOrders();
  applyUiTranslations();
}

init();
