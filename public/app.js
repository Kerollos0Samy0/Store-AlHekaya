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

const I18N = {
  ar: {
    dir: 'rtl',
    brandName: 'الحكاية ومافيها',
    brandSub: 'ورش الكتاب المقدس والتراث القبطي',
    ordersBtn: 'الطلبات',
    cartLabel: 'السلة',
    heroKicker: 'الأرشيف الكامل والمطبوعات الأصلية • 42 ورشة تعليمية',
    heroTitle: 'مكتبة ورش الحكاية ومافيها للتعليم الكنسي والتفاعلي',
    heroLead: 'لوحات، خرائط، بطاقات تمثيل، قصص تلوين، وألعاب خشبية بمقاسات A3 و A4 و A5 — متاحة بالعربية واللغات المترجمة.',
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
    footerNote: 'الورش الورقية المصرية بمقاسات A3 (90 ج.م) و A4 (60 ج.م) و A5 (25 ج.م).',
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
    fixedKitLbl: 'طقم / كتاب بسعر ثابت',
    quotePill: 'تسعير عند الطلب',
    quoteOrderNote: '',
    depositLbl: 'المطلوب دفعه الآن (50% من المبلغ):',
    remainingLbl: 'المتبقي عند الاستلام:',
    depositQuoteNote: 'سياسة الدفع: دفع 50% من المبلغ عند تأكيد الطلب والباقي عند الاستلام.',
    totalWord: 'الإجمالي',
    previewBadge: 'للمعاينة فقط • محمي بعلامة مائية',
    protectNotice: 'جميع تصميمات ورش الحكاية ومافيها محمية بعلامة مائية وحقوق نشر — للطباعة اطلب النسخة الأصلية.',
    printProtectNotice: 'تصميمات ورش الحكاية ومافيها محمية بحقوق النشر — الطباعة المباشرة غير متاحة، يُرجى إتمام الطلب للحصول على النسخة المطبوعة أو الأصلية.',
    cats: {
      all: 'جميع الورش',
      primary_workshops: 'ورش ابتدائي',
      youth_workshops: 'ورش شباب',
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
    fixedKitLbl: 'Physical Kit / Book',
    quotePill: 'Pricing TBD · Quote',
    quoteOrderNote: 'Translated editions (EN / IT / FR / DE) are currently being priced — select your preferred sizes to request a quote.',
    depositLbl: '50% Deposit Required:',
    remainingLbl: 'Remaining Balance:',
    depositQuoteNote: 'Payment policy: 50% advance deposit upon quote confirmation.',
    totalWord: 'Total',
    previewBadge: 'Preview Only • Watermarked',
    protectNotice: 'AlHekaya workshop designs are watermarked and copyright-protected — place an order for clean print editions.',
    printProtectNotice: 'AlHekaya workshop designs are copyright-protected — direct printing is disabled. Please order the print edition.',
    cats: {
      all: 'All Workshops',
      primary_workshops: 'Primary Workshops',
      youth_workshops: 'Youth Workshops',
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
    fixedKitLbl: 'Kit / Libro Fisico',
    quotePill: 'Prezzo da definire',
    quoteOrderNote: 'I prezzi delle edizioni tradotte sono in fase di definizione — seleziona i formati per richiedere un preventivo.',
    depositLbl: 'Acconto del 50%:',
    remainingLbl: 'Saldo alla consegna:',
    depositQuoteNote: 'Modalità di pagamento: acconto del 50% alla conferma.',
    totalWord: 'Totale',
    previewBadge: 'Solo Anteprima • Protetto',
    protectNotice: 'I laboratori AlHekaya sono protetti da filigrana e copyright — effettua un ordine per la versione stampabile.',
    printProtectNotice: 'I laboratori AlHekaya sono protetti da copyright — la stampa diretta è disabilitata.',
    cats: {
      all: 'Tutti',
      primary_workshops: 'Laboratori Bambini',
      youth_workshops: 'Laboratori Giovani',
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
    fixedKitLbl: 'Coffret / Livre',
    quotePill: 'Tarif à définir',
    quoteOrderNote: 'Les tarifs des éditions traduites sont en cours de définition — choisissez vos formats pour demander un devis.',
    depositLbl: 'Acompte de 50% requis :',
    remainingLbl: 'Solde à la livraison :',
    depositQuoteNote: 'Modalité de paiement : acompte de 50 % à la confirmation.',
    totalWord: 'Total',
    previewBadge: 'Aperçu uniquement • Protégé',
    protectNotice: 'Les ateliers AlHekaya sont filigranés et protégés par le droit d’auteur — commandez l’édition imprimable.',
    printProtectNotice: 'Les ateliers AlHekaya sont protégés par le droit d’auteur — l’impression directe est désactivée.',
    cats: {
      all: 'Tous les Ateliers',
      primary_workshops: 'Ateliers Enfants',
      youth_workshops: 'Ateliers Jeunes',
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
    fixedKitLbl: 'Holz-Set / Buch',
    quotePill: 'Preis auf Anfrage',
    quoteOrderNote: 'Die Preise der übersetzten Ausgaben werden noch festgelegt — wählen Sie die gewünschte Größe für eine Preisanfrage.',
    depositLbl: '50% Anzahlung fällig:',
    remainingLbl: 'Restbetrag bei Lieferung:',
    depositQuoteNote: 'Zahlungsbedingung: 50 % Anzahlung bei Bestätigung.',
    totalWord: 'Gesamt',
    previewBadge: 'Nur Vorschau • Wasserzeichen',
    protectNotice: 'AlHekaya-Workshops sind mit Wasserzeichen und Urheberrecht geschützt — bestellen Sie die Druckausgabe.',
    printProtectNotice: 'AlHekaya-Workshops sind urheberrechtlich geschützt — direktes Drucken ist deaktiviert.',
    cats: {
      all: 'Alle Workshops',
      primary_workshops: 'Kinder-Workshops',
      youth_workshops: 'Jugend-Workshops',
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

const ATTENDANCE_TIERS = [
  { circles: 4,  dims: '7×10 سم',   dimsEn: '7×10 cm',   price: 3 },
  { circles: 8,  dims: '7×12 سم',   dimsEn: '7×12 cm',   price: 5 },
  { circles: 12, dims: '7×15 سم',   dimsEn: '7×15 cm',   price: 7 },
  { circles: 15, dims: '7×15 سم',   dimsEn: '7×15 cm',   price: 8 },
  { circles: 20, dims: '7×18.5 سم', dimsEn: '7×18.5 cm', price: 10 },
];

const STAMP_TIERS = {
  wood: { price: 100, ar: 'ختم خشب حفر ليزر (باسم الاجتماع)', en: 'Custom Laser Wood Stamp' },
  logo: { price: 300, ar: 'ختم مخصص باللوجو (4 سم)', en: 'Custom Logo Stamp (4 cm)' },
};

const ATT_I18N = {
  ar: {
    heroBtn: 'كارت الحضور والختم',
    badge: '★ المنتج الأكثر طلباً للكنائس',
    title: 'كارت الحضور والختم المخصص',
    desc: 'صمّم كارت الحضور باسم الكنيسة والاجتماع (من 4 إلى 20 دايرة) مع الختم الخشب المخصص المحفور بالاسم المطلوب.',
    frontBtn: 'الوجه الأمامي',
    backBtn: 'الوجه الخلفي',
    stampTabBtn: 'صورة الختم',
    lblCircles: 'اختر عدد الدوائر والمقاس:',
    lblChurch: 'اسم الكنيسة',
    phChurch: 'مثال: كنيسة السيدة العذراء...',
    lblMeeting: 'اسم الاجتماع / الخدمة',
    phMeeting: 'مثال: اجتماع ابتدائي / شباب...',
    lblQty: 'عدد الكروت المطلوب',
    lblStamp: 'الختم المخصص (أساسي مع الكارت)',
    lblStampQty: 'عدد الأختام',
    lblStampName: 'اسم الختم (النص المحفور)',
    phStampName: 'مثال: أسرة القديسين / كنيسة العذراء...',
    modeHint: 'نظام أسماء الأختام:',
    modeSame: 'نفس الاسم لكل الأختام',
    modeDiff: 'أسماء مختلفة لكل ختم',
    stampItemLbl: 'اسم الختم #',
    optNone: 'بدون ختم (لدي ختم مسبقاً)',
    optWood: 'ختم خشب حفر ليزر — أساسي (100 ج.م)',
    optLogo: 'ختم مخصص باللوجو 4 سم (300 ج.م)',
    stampMiniKicker: 'الختم المرفق (أساسي)',
    stampMiniNone: 'بدون ختم',
    stampDimsNote: 'ختم خشب حفر ليزر — جاهز للاستخدام على كارت الحضور',
    totalLbl: 'الإجمالي:',
    addBtn: 'أضف الكارت والختم للسلة',
    addMultiBtn: 'أضف الكارت والأختام للسلة',
    addOnlyBtn: 'أضف الكارت للسلة',
    addedBtn: '✓ تم الإضافة للسلة',
    circleWord: 'دوائر',
    dimsPrefix: 'المقاس الفعلي:',
    printNote: 'طباعة وش وضهر',
    needChurch: 'من فضلك اكتب اسم الكنيسة أو الاجتماع.',
  },
  en: {
    heroBtn: 'Attendance Card & Stamp',
    badge: '★ Most Popular for Churches',
    title: 'Custom Attendance Card & Stamp',
    desc: 'Personalize attendance cards with your church & group name (4 to 20 circles) paired with your custom engraved wooden stamp.',
    frontBtn: 'Front Side',
    backBtn: 'Back Side',
    stampTabBtn: 'Stamp Preview',
    lblCircles: 'Choose Circles Count & Size:',
    lblChurch: 'Church Name',
    phChurch: 'e.g. St. Mary Coptic Church...',
    lblMeeting: 'Meeting / Group Name',
    phMeeting: 'e.g. Primary / Youth...',
    lblQty: 'Cards Quantity',
    lblStamp: 'Custom Stamp (Included Essential)',
    lblStampQty: 'Stamps Qty',
    lblStampName: 'Stamp Name (Engraved Text)',
    phStampName: 'e.g. St. Mark Youth / St. Mary...',
    modeHint: 'Stamp Names Mode:',
    modeSame: 'Same Name for All',
    modeDiff: 'Different Names per Stamp',
    stampItemLbl: 'Stamp #',
    optNone: 'Cards Only (Already have a stamp)',
    optWood: 'Laser Wood Stamp — Primary',
    optLogo: 'Custom Logo Stamp (4 cm)',
    stampMiniKicker: 'Included Stamp (Primary)',
    stampMiniNone: 'No Stamp',
    stampDimsNote: 'Laser-engraved wooden stamp — matched to attendance circles',
    totalLbl: 'Total:',
    addBtn: 'Add Card & Stamp to Cart',
    addMultiBtn: 'Add Card & Stamps to Cart',
    addOnlyBtn: 'Add Card to Cart',
    addedBtn: '✓ Added to Cart',
    circleWord: 'Circles',
    dimsPrefix: 'Print Size:',
    printNote: 'Double-Sided',
    needChurch: 'Please enter church or meeting name.',
  },
  it: {
    heroBtn: 'Tessera & Timbro',
    badge: '★ Più Richiesto dalle Chiese',
    title: 'Tessera Presenze & Timbro Personalizzato',
    desc: 'Personalizza la tessera con il nome della chiesa e del gruppo (4–20 cerchi) con il timbro in legno inciso incluso.',
    frontBtn: 'Fronte',
    backBtn: 'Retro',
    stampTabBtn: 'Timbro',
    lblCircles: 'Scegli Numero di Cerchi:',
    lblChurch: 'Nome della Chiesa',
    phChurch: 'Es. Chiesa di Santa Maria...',
    lblMeeting: 'Gruppo / Incontro',
    phMeeting: 'Es. Catechismo / Giovani...',
    lblQty: 'Quantità Tessere',
    lblStamp: 'Timbro Personalizzato (Principale)',
    lblStampQty: 'Qtà Timbri',
    lblStampName: 'Testo sul Timbro',
    phStampName: 'Es. Gruppo San Marco...',
    modeHint: 'Nomi dei Timbri:',
    modeSame: 'Stesso Nome per Tutti',
    modeDiff: 'Nomi Diversi',
    stampItemLbl: 'Timbro #',
    optNone: 'Solo Tessere (Ho già un timbro)',
    optWood: 'Timbro in Legno Laser — Principale',
    optLogo: 'Timbro Logo (4 cm)',
    stampMiniKicker: 'Timbro Incluso (Principale)',
    stampMiniNone: 'Senza Timbro',
    stampDimsNote: 'Timbro in legno inciso al laser per le presenze',
    totalLbl: 'Totale:',
    addBtn: 'Aggiungi Tessera e Timbro',
    addMultiBtn: 'Aggiungi Tessera e Timbri',
    addOnlyBtn: 'Aggiungi al Carrello',
    addedBtn: '✓ Aggiunto',
    circleWord: 'Cerchi',
    dimsPrefix: 'Formato:',
    printNote: 'Fronte / Retro',
    needChurch: 'Inserisci il nome della chiesa o del gruppo.',
  },
  fr: {
    heroBtn: 'Carte & Tampon',
    badge: '★ Produit Phare des Églises',
    title: 'Carte de Présence & Tampon Personnalisé',
    desc: 'Personnalisez avec le nom de votre église et groupe (4 à 20 cercles) avec votre tampon en bois gravé inclus.',
    frontBtn: 'Recto',
    backBtn: 'Verso',
    stampTabBtn: 'Tampon',
    lblCircles: 'Nombre de Cercles & Format :',
    lblChurch: 'Nom de l’Église',
    phChurch: 'Ex. Église Sainte-Marie...',
    lblMeeting: 'Nom du Groupe',
    phMeeting: 'Ex. Catéchisme / Jeunes...',
    lblQty: 'Quantité de Cartes',
    lblStamp: 'Tampon Personnalisé (Essentiel)',
    lblStampQty: 'Qté Tampons',
    lblStampName: 'Nom / Texte du Tampon',
    phStampName: 'Ex. Jeunes Saint-Marc...',
    modeHint: 'Noms des Tampons :',
    modeSame: 'Même Nom pour Tous',
    modeDiff: 'Noms Différents',
    stampItemLbl: 'Tampon #',
    optNone: 'Cartes seules (J’ai déjà un tampon)',
    optWood: 'Tampon Bois Gravé — Principal',
    optLogo: 'Tampon Logo (4 cm)',
    stampMiniKicker: 'Tampon Inclus (Principal)',
    stampMiniNone: 'Sans Tampon',
    stampDimsNote: 'Tampon en bois gravé au laser pour cartes de présence',
    totalLbl: 'Total :',
    addBtn: 'Ajouter Carte & Tampon',
    addMultiBtn: 'Ajouter Carte & Tampons',
    addOnlyBtn: 'Ajouter au Panier',
    addedBtn: '✓ Ajouté',
    circleWord: 'Cercles',
    dimsPrefix: 'Format :',
    printNote: 'Recto / Verso',
    needChurch: 'Veuillez saisir le nom de l’église ou du groupe.',
  },
  de: {
    heroBtn: 'Anwesenheitskarte & Stempel',
    badge: '★ Beliebtestes Gemeinde-Produkt',
    title: 'Anwesenheitskarte & Holzstempel',
    desc: 'Personalisiert mit Gemeinde- & Gruppennamen (4 bis 20 Stempelfelder) inklusive individuellem Holzstempel.',
    frontBtn: 'Vorderseite',
    backBtn: 'Rückseite',
    stampTabBtn: 'Stempel-Bild',
    lblCircles: 'Anzahl Kreise & Format:',
    lblChurch: 'Gemeinde / Kirche',
    phChurch: 'z.B. St. Maria Gemeinde...',
    lblMeeting: 'Gruppe / Treffen',
    phMeeting: 'z.B. Kinder / Jugend...',
    lblQty: 'Anzahl Karten',
    lblStamp: 'Individueller Stempel (Standard)',
    lblStampQty: 'Anzahl Stempel',
    lblStampName: 'Stempel-Text (Gravur)',
    phStampName: 'z.B. St. Markus Jugend...',
    modeHint: 'Stempel-Namen:',
    modeSame: 'Gleicher Name für alle',
    modeDiff: 'Unterschiedliche Namen',
    stampItemLbl: 'Stempel #',
    optNone: 'Nur Karten (Stempel vorhanden)',
    optWood: 'Laser-Holzstempel — Standard',
    optLogo: 'Logo-Stempel (4 cm)',
    stampMiniKicker: 'Enthaltener Stempel',
    stampMiniNone: 'Ohne Stempel',
    stampDimsNote: 'Lasergravierter Holzstempel passend zur Anwesenheitskarte',
    totalLbl: 'Gesamt:',
    addBtn: 'Karte & Stempel in den Warenkorb',
    addMultiBtn: 'Karte & Stempel in den Warenkorb',
    addOnlyBtn: 'In den Warenkorb',
    addedBtn: '✓ Hinzugefügt',
    circleWord: 'Felder',
    dimsPrefix: 'Format:',
    printNote: 'Beidseitig',
    needChurch: 'Bitte Gemeinde- oder Gruppennamen eingeben.',
  },
};

function cartItemKey(c) {
  if (c.kind === 'attendance_card') {
    return `card::${c.circles}::${c.churchName || ''}::${c.meetingName || ''}`;
  }
  if (c.kind === 'stamp') {
    return `stamp::${c.stampType || 'wood'}::${c.stampName || ''}::${c.churchName || ''}::${c.meetingName || ''}`;
  }
  return `ws::${Number(c.index)}::${c.size || 'A3'}`;
}

function normalizeCart(rawCart) {
  if (!Array.isArray(rawCart)) return [];
  const byKey = new Map();
  for (const c of rawCart) {
    if (!c) continue;
    const qty = Math.max(1, Number(c.qty) || 1);
    let normalized;
    if (c.kind === 'attendance_card') {
      normalized = {
        kind: 'attendance_card',
        circles: Number(c.circles) || 12,
        churchName: String(c.churchName || ''),
        meetingName: String(c.meetingName || ''),
        qty,
      };
    } else if (c.kind === 'stamp') {
      normalized = {
        kind: 'stamp',
        stampType: c.stampType === 'logo' ? 'logo' : 'wood',
        stampName: String(c.stampName || ''),
        churchName: String(c.churchName || ''),
        meetingName: String(c.meetingName || ''),
        qty,
      };
    } else {
      const index = Number(c.index);
      if (!Number.isFinite(index)) continue;
      normalized = { index, size: c.size || 'A3', qty };
    }
    const key = cartItemKey(normalized);
    const prev = byKey.get(key);
    if (prev) prev.qty += qty;
    else byKey.set(key, normalized);
  }
  return Array.from(byKey.values());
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
  attCard: {
    circles: 12,
    side: 'front',
    church: '',
    meeting: '',
    stampName: '',
    stampQty: 1,
    stampNameMode: 'same',
    stampNames: [''],
    activeStampIdx: 0,
    qty: 50,
    stamp: 'wood',
  },
};

const $ = (id) => document.getElementById(id);

function getVariant(idx) {
  if (!state.selectedVariants[idx]) {
    const w = state.workshops.find((x) => x.index === idx);
    state.selectedVariants[idx] = {
      size: w && w.pricing_mode === 'paper_tiers' ? (w.default_size || 'A3') : 'STD',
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

function formatVariantSummary(w, lang, size) {
  const t = I18N[lang] || I18N.ar;
  if (w && w.pricing_mode === 'paper_tiers') {
    const szDef = PAPER_SIZES_DEF.find((s) => s.code === size) || PAPER_SIZES_DEF[0];
    return `${szDef.code} (${szDef.dims} · ${szDef.cap[lang] || szDef.cap.ar})`;
  }
  return t.fixedKitLbl;
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function detectAgeBucket(ageText) {
  const t = String(ageText || '').toLowerCase();
  if (/primary|طفل|أطفال|ابتدائي|8\+|ages 8|ab 8|4–10|6–12|bambini|enfants|kinder|elementar|primaire|grundschul/.test(t)) return 'primary';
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
  const quoteBar = !isAr && t.quoteOrderNote
    ? `<span class="size-guide-pill quote-notice">${escapeHtml(t.quoteOrderNote)}</span>`
    : '';
  strip.innerHTML = sizePills + quoteBar;
}

function applyUiTranslations() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = t.dir;

  $('tBrandName').textContent = t.brandName;
  $('tBrandSub').textContent = t.brandSub;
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

  const at = ATT_I18N[state.lang] || ATT_I18N.ar;
  $('heroAttendanceBtn').textContent = at.heroBtn;
  $('attBadge').textContent = at.badge;
  $('attTitle').textContent = at.title;
  $('attDesc').textContent = at.desc;
  $('attSideFrontBtn').textContent = at.frontBtn;
  $('attSideBackBtn').textContent = at.backBtn;
  $('attSideStampBtn').textContent = at.stampTabBtn;
  $('attLblCircles').textContent = at.lblCircles;
  $('attLblChurch').textContent = at.lblChurch;
  $('attChurchInput').placeholder = at.phChurch;
  $('attLblMeeting').textContent = at.lblMeeting;
  $('attMeetingInput').placeholder = at.phMeeting;
  $('attLblQty').textContent = at.lblQty;
  $('attLblStamp').textContent = at.lblStamp;
  $('attLblStampQty').textContent = at.lblStampQty;
  $('attLblStampName').textContent = at.lblStampName;
  $('attStampNameInput').placeholder = at.phStampName;
  $('attStampModeHint').textContent = at.modeHint;
  $('attStampModeSameBtn').textContent = at.modeSame;
  $('attStampModeDiffBtn').textContent = at.modeDiff;
  $('attOptNoStamp').textContent = at.optNone;
  $('attOptWoodStamp').textContent = at.optWood;
  $('attOptLogoStamp').textContent = at.optLogo;
  $('attTotalLbl').textContent = at.totalLbl;

  if ($('modalPreviewPill')) $('modalPreviewPill').textContent = t.previewBadge;
  if ($('printProtectBanner')) $('printProtectBanner').textContent = t.printProtectNotice;

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === state.lang);
  });

  renderAttendanceSection();
  renderSizeGuideStrip();
  renderCategoryTabs();
  renderGrid();
  renderCart();
  if (state.activeModalId !== null) openDetailModal(state.activeModalId);
}

function getEffectiveStampPreviewText() {
  const at = ATT_I18N[state.lang] || ATT_I18N.ar;
  const isAr = state.lang === 'ar';
  const ac = state.attCard;
  const fallback = ac.meeting.trim() || ac.church.trim() || (isAr ? 'اسم الختم .......' : at.phStampName.replace('...', ''));
  if (ac.stampQty > 1 && ac.stampNameMode === 'different') {
    const filled = ac.stampNames.slice(0, ac.stampQty).map((s) => s.trim()).filter(Boolean);
    const activeVal = (ac.stampNames[ac.activeStampIdx] || '').trim();
    return {
      sealText: activeVal || filled[0] || fallback,
      miniText: filled.length > 0 ? filled.join(' • ') : fallback,
    };
  }
  const single = ac.stampName.trim() || fallback;
  return { sealText: single, miniText: single };
}

function updateStampPreviewVisuals() {
  const t = I18N[state.lang];
  const at = ATT_I18N[state.lang] || ATT_I18N.ar;
  const isAr = state.lang === 'ar';
  const ac = state.attCard;
  const hasStamp = ac.stamp === 'wood' || ac.stamp === 'logo';
  const stampQty = hasStamp ? Math.max(1, Math.min(50, parseInt(ac.stampQty, 10) || 1)) : 0;
  const { sealText, miniText } = getEffectiveStampPreviewText();

  if ($('attStampTextBig')) {
    $('attStampTextBig').textContent = hasStamp ? sealText : at.stampMiniNone;
  }
  if ($('attStampSealBadge')) {
    $('attStampSealBadge').style.opacity = hasStamp ? '1' : '0.35';
  }
  if ($('attStampMiniCard')) {
    $('attStampMiniCard').classList.toggle('is-none', !hasStamp);
    const stTier = hasStamp ? STAMP_TIERS[ac.stamp] : null;
    if ($('attStampMiniKicker')) {
      $('attStampMiniKicker').textContent = hasStamp
        ? (stampQty > 1 ? `${at.stampMiniKicker} × ${stampQty}` : at.stampMiniKicker)
        : at.stampMiniNone;
    }
    if ($('attStampNamePreviewMini')) {
      $('attStampNamePreviewMini').textContent = hasStamp ? miniText : at.optNone;
    }
    if ($('attStampMiniPrice')) {
      $('attStampMiniPrice').textContent = stTier
        ? (isAr ? `${stTier.price * stampQty} ${t.egp}` : t.quotePill)
        : '—';
    }
  }
}

function renderStampDiffGridIfNeeded(hasStamp, stampQty, showDiffInputs) {
  const grid = $('attStampDiffGrid');
  if (!grid) return;
  const ac = state.attCard;
  const at = ATT_I18N[state.lang] || ATT_I18N.ar;

  grid.hidden = !showDiffInputs;
  if (!showDiffInputs) return;

  while (ac.stampNames.length < stampQty) ac.stampNames.push('');
  if (!ac.stampNames[0] && ac.stampName.trim()) {
    ac.stampNames[0] = ac.stampName.trim();
  }

  if (grid.dataset.renderedQty === String(stampQty) && grid.dataset.renderedLang === state.lang) {
    return;
  }

  grid.dataset.renderedQty = String(stampQty);
  grid.dataset.renderedLang = state.lang;
  grid.innerHTML = Array.from({ length: stampQty }, (_, i) => `
    <div class="att-stamp-diff-item">
      <label for="attStampDiff_${i}">${escapeHtml(at.stampItemLbl)}${i + 1}</label>
      <input type="text" id="attStampDiff_${i}" data-sidx="${i}" value="${escapeHtml(ac.stampNames[i] || '')}" placeholder="${escapeHtml(at.phStampName)}" />
    </div>
  `).join('');

  grid.querySelectorAll('input[data-sidx]').forEach((inp) => {
    inp.addEventListener('focus', () => {
      state.attCard.activeStampIdx = Number(inp.dataset.sidx) || 0;
      updateStampPreviewVisuals();
    });
    inp.addEventListener('input', (e) => {
      const idx = Number(inp.dataset.sidx) || 0;
      state.attCard.stampNames[idx] = e.target.value;
      state.attCard.activeStampIdx = idx;
      if (idx === 0) {
        state.attCard.stampName = e.target.value;
        if ($('attStampNameInput')) $('attStampNameInput').value = e.target.value;
      }
      updateStampPreviewVisuals();
    });
  });
}

function renderAttendanceSection() {
  const t = I18N[state.lang];
  const at = ATT_I18N[state.lang] || ATT_I18N.ar;
  const isAr = state.lang === 'ar';
  const ac = state.attCard;
  const tier = ATTENDANCE_TIERS.find((x) => x.circles === ac.circles) || ATTENDANCE_TIERS[2];

  const tierGrid = $('attTierGrid');
  if (tierGrid) {
    tierGrid.innerHTML = ATTENDANCE_TIERS.map((tr) => {
      const active = tr.circles === ac.circles ? 'active' : '';
      const dims = isAr ? tr.dims : tr.dimsEn;
      const pTxt = isAr ? `${tr.price} ${escapeHtml(t.egp)}` : escapeHtml(t.quotePill);
      return `
        <button type="button" class="att-tier-btn ${active}" onclick="selectAttendanceCircles(${tr.circles})">
          <span class="tier-c">${tr.circles} ${escapeHtml(at.circleWord)}</span>
          <span class="tier-d">${escapeHtml(dims)}</span>
          <span class="tier-p">${pTxt}</span>
        </button>
      `;
    }).join('');
  }

  const wrap = $('attCanvasWrap');
  if (wrap) {
    wrap.dataset.circles = String(ac.circles);
    wrap.dataset.side = ac.side;
  }
  const img = $('attCardImg');
  if (img && (ac.side === 'front' || ac.side === 'back')) {
    img.src = `/assets/cards/card-${ac.circles}-${ac.side}.webp`;
  }
  if ($('attStampStage')) {
    $('attStampStage').hidden = ac.side !== 'stamp';
  }

  $('attSideFrontBtn')?.classList.toggle('active', ac.side === 'front');
  $('attSideBackBtn')?.classList.toggle('active', ac.side === 'back');
  $('attSideStampBtn')?.classList.toggle('active', ac.side === 'stamp');

  const chText = ac.church.trim() || (isAr ? 'كنيسة .......' : at.phChurch.replace('...', ''));
  const mtText = ac.meeting.trim() || (isAr ? 'اجتماع .......' : at.phMeeting.replace('...', ''));
  if ($('attChurchPreview')) $('attChurchPreview').textContent = chText;
  if ($('attMeetingPreview')) $('attMeetingPreview').textContent = mtText;

  const hasStamp = ac.stamp === 'wood' || ac.stamp === 'logo';
  const stampQty = Math.max(1, Math.min(50, parseInt(ac.stampQty, 10) || 1));
  ac.stampQty = stampQty;
  const showMulti = hasStamp && stampQty > 1;
  const showDiffInputs = showMulti && ac.stampNameMode === 'different';

  if ($('attStampSelect') && $('attStampSelect').value !== ac.stamp) {
    $('attStampSelect').value = ac.stamp;
  }
  if ($('attStampQtyInput')) {
    $('attStampQtyInput').value = stampQty;
    $('attStampQtyInput').disabled = !hasStamp;
  }
  if ($('attStampMinusBtn')) $('attStampMinusBtn').disabled = !hasStamp || stampQty <= 1;
  if ($('attStampPlusBtn')) $('attStampPlusBtn').disabled = !hasStamp || stampQty >= 50;

  if ($('attStampNameInput')) {
    $('attStampNameInput').disabled = !hasStamp;
  }
  if ($('attStampNameSingleWrap')) {
    $('attStampNameSingleWrap').style.opacity = showDiffInputs ? '0.45' : '1';
    if ($('attStampNameInput')) {
      $('attStampNameInput').disabled = !hasStamp || showDiffInputs;
    }
  }
  if ($('attStampMultiBox')) {
    $('attStampMultiBox').hidden = !showMulti;
  }
  $('attStampModeSameBtn')?.classList.toggle('active', ac.stampNameMode === 'same');
  $('attStampModeDiffBtn')?.classList.toggle('active', ac.stampNameMode === 'different');
  renderStampDiffGridIfNeeded(hasStamp, stampQty, showDiffInputs);

  updateStampPreviewVisuals();

  if ($('attDimsNote')) {
    $('attDimsNote').textContent = ac.side === 'stamp'
      ? at.stampDimsNote
      : `${at.dimsPrefix} ${isAr ? tier.dims : tier.dimsEn} — ${at.printNote}`;
  }

  const stampCost = hasStamp && STAMP_TIERS[ac.stamp] ? STAMP_TIERS[ac.stamp].price * stampQty : 0;
  const total = tier.price * (Math.max(1, Number(ac.qty) || 1)) + stampCost;
  if ($('attTotalPrice')) {
    $('attTotalPrice').textContent = isAr ? `${total} ${t.egp}` : t.quotePill;
  }
  if ($('attAddToCartBtn')) {
    $('attAddToCartBtn').textContent = hasStamp
      ? (stampQty > 1 ? at.addMultiBtn : at.addBtn)
      : at.addOnlyBtn;
  }
}

window.selectAttendanceCircles = function (c) {
  state.attCard.circles = c;
  renderAttendanceSection();
};

function renderCategoryTabs() {
  const t = I18N[state.lang];
  const bar = $('categoryBar');
  const order = ['all', 'primary_workshops', 'youth_workshops', 'liturgical_seasons', 'new_testament', 'old_testament', 'christmas_saints', 'theology_church', 'card_games', 'wood_laser_kits', 'story_coloring_books'];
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
    const ageBucket = w.stage_bucket ? (w.stage_bucket === 'all_ages' ? 'family' : w.stage_bucket) : detectAgeBucket(m.age_group);
    if (state.age !== 'all' && ageBucket !== state.age) return false;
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
  if (target === 'primary_workshops' || target === 'youth_workshops') {
    if (Array.isArray(w.stage_categories)) return w.stage_categories.includes(target);
    const bucket = detectAgeBucket((w.meta && w.meta.ar && w.meta.ar.age_group) || '');
    return target === 'primary_workshops'
      ? (bucket === 'primary' || bucket === 'family')
      : (bucket === 'youth' || bucket === 'family');
  }
  return (CAT_MAP_BY_INDEX[w.index] || 'old_testament') === target;
}

window.selectVariant = function (idx, field, val) {
  const v = getVariant(idx);
  v[field] = val;
  if (state.sort === 'price-asc' || state.sort === 'price-desc') {
    renderGrid();
  } else {
    const card = $(`workshopCard_${idx}`);
    const w = state.workshops.find((x) => x.index === idx);
    if (card && w) {
      const variantsEl = card.querySelector('.card-variants');
      if (variantsEl) variantsEl.outerHTML = buildCardVariantControls(w);
      const priceEl = card.querySelector('.w-price');
      if (priceEl) {
        const pInfo = getPriceInfo(w, state.lang, v.size);
        priceEl.className = pInfo.isQuote ? 'w-price quote-tag' : 'w-price';
        priceEl.textContent = pInfo.display;
      }
    }
  }
  if (state.activeModalId === idx) {
    renderModalVariants(idx);
  }
};

function buildCardVariantControls(w) {
  const t = I18N[state.lang];
  const isAr = state.lang === 'ar';
  const v = getVariant(w.index);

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
      </div>
    `;
  }

  return `
    <div class="card-variants">
      <div class="capacity-hint">${escapeHtml(t.fixedKitLbl)}</div>
    </div>
  `;
}

function renderGrid() {
  const t = I18N[state.lang];
  const items = getFilteredWorkshops();
  $('resultsCountText').textContent = `${items.length} ${t.countWord}`;
  const grid = $('workshopGrid');

  grid.innerHTML = items.map((w, pos) => {
    const m = w.meta[state.lang] || w.meta.en;
    const catSlug = CAT_MAP_BY_INDEX[w.index];
    const catLabel = t.cats[catSlug] || m.category;
    const thumb = `/assets/thumbnails/${w.thumbnail}`;
    const v = getVariant(w.index);
    const pInfo = getPriceInfo(w, state.lang, v.size);
    const priceCls = pInfo.isQuote ? 'w-price quote-tag' : 'w-price';
    const loadMode = pos < 8 ? 'eager' : 'lazy';
    const prioAttr = pos < 4 ? ' fetchpriority="high"' : '';
    return `
      <article class="w-card" data-id="${w.index}" id="workshopCard_${w.index}">
        <div class="w-thumb-box protected-media" onclick="openDetailModal(${w.index})">
          <img src="${thumb}" alt="${escapeHtml(m.title)}" loading="${loadMode}" decoding="async"${prioAttr} draggable="false" />
          <div class="img-guard" aria-hidden="true"></div>
          <span class="w-index-tag">#${String(w.index).padStart(2, '0')}</span>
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

  grid.querySelectorAll('.w-thumb-box img').forEach((img) => {
    const markLoaded = () => img.parentElement && img.parentElement.classList.add('is-loaded');
    if (img.complete) {
      markLoaded();
    } else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markLoaded, { once: true });
    }
  });
}

function renderModalVariants(idx) {
  const w = state.workshops.find((x) => x.index === idx);
  if (!w) return;
  const t = I18N[state.lang];
  const isAr = state.lang === 'ar';
  const v = getVariant(idx);
  const pInfo = getPriceInfo(w, state.lang, v.size);
  $('modalPrice').textContent = pInfo.display;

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

  $('modalVariantSelectors').innerHTML = szHtml;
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

  renderModalVariants(idx);

  $('modalMainImg').src = `/assets/thumbnails/${w.thumbnail}`;

  $('modalAddToCartBtn').textContent = t.addToCart;
  $('modalAddToCartBtn').onclick = () => addToCart(w.index, $('modalAddToCartBtn'));
  $('detailModalBackdrop').hidden = false;
};

window.addToCart = function (idx, btnEl) {
  const w = state.workshops.find((x) => x.index === idx);
  const v = getVariant(idx);
  const sz = w && w.pricing_mode === 'paper_tiers' ? v.size : 'STD';
  const existing = state.cart.find((c) => c.index === idx && c.size === sz);
  if (existing) existing.qty += 1;
  else state.cart.push({ index: idx, size: sz, qty: 1 });
  saveCart();
  renderCart();

  if (btnEl) {
    const t = I18N[state.lang];
    btnEl.textContent = t.added;
    setTimeout(() => { btnEl.textContent = t.addToCart; }, 1000);
  }
};

window.changeQty = function (idx, size, delta) {
  const item = state.cart.find((c) => !c.kind && c.index === idx && c.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => !(!c.kind && c.index === idx && c.size === size));
  }
  saveCart();
  renderCart();
};

window.changeCartPosQty = function (pos, delta) {
  const item = state.cart[pos];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(pos, 1);
  }
  saveCart();
  renderCart();
};

function getCartItemDisplay(ci, lang) {
  const t = I18N[lang] || I18N.ar;
  const at = ATT_I18N[lang] || ATT_I18N.ar;
  const isQuote = lang !== 'ar';
  if (ci.kind === 'attendance_card') {
    const tier = ATTENDANCE_TIERS.find((x) => x.circles === Number(ci.circles)) || ATTENDANCE_TIERS[2];
    const title = lang === 'ar' ? `كارت حضور - ${tier.circles} دايرة (${tier.dims})` : `Attendance Card — ${tier.circles} ${at.circleWord}`;
    const varLabel = [ci.churchName, ci.meetingName].filter(Boolean).join(' • ') || (lang === 'ar' ? tier.dims : tier.dimsEn);
    const unitPrice = isQuote ? 0 : tier.price;
    return {
      title,
      varLabel,
      unitPrice,
      isQuote,
      thumb: `/assets/cards/card-${tier.circles}-front.webp`,
    };
  }
  if (ci.kind === 'stamp') {
    const st = STAMP_TIERS[ci.stampType] || STAMP_TIERS.wood;
    const title = lang === 'ar' ? st.ar : st.en;
    const stampTxt = ci.stampName ? (lang === 'ar' ? `الختم: ${ci.stampName}` : `Stamp: ${ci.stampName}`) : '';
    const varLabel = [stampTxt, ci.churchName, ci.meetingName].filter(Boolean).join(' • ') || 'STD';
    const unitPrice = isQuote ? 0 : st.price;
    return {
      title,
      varLabel,
      unitPrice,
      isQuote,
      thumb: `/assets/cards/stamp-wood.webp`,
    };
  }
  const w = state.workshops.find((x) => x.index === ci.index);
  if (!w) return null;
  const m = w.meta[lang] || w.meta.en;
  const pInfo = getPriceInfo(w, lang, ci.size);
  return {
    title: m.title,
    varLabel: formatVariantSummary(w, lang, ci.size),
    unitPrice: pInfo.price,
    isQuote: pInfo.isQuote,
    thumb: `/assets/thumbnails/${w.thumbnail}`,
  };
}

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
  body.innerHTML = state.cart.map((ci, pos) => {
    const info = getCartItemDisplay(ci, state.lang);
    if (!info) return '';
    const line = info.unitPrice * ci.qty;
    subtotal += line;
    const priceLine = info.isQuote
      ? `${escapeHtml(t.quotePill)} × ${ci.qty}`
      : `${info.unitPrice} ${escapeHtml(t.egp)} × ${ci.qty} = ${line} ${escapeHtml(t.egp)}`;
    return `
      <div class="cart-row">
        <img src="${info.thumb}" alt="${escapeHtml(info.title)}" draggable="false" />
        <div class="cart-row-info">
          <div class="cart-row-title">${escapeHtml(info.title)}</div>
          <div class="cart-row-variant">${escapeHtml(info.varLabel)}</div>
          <div class="cart-row-price">${priceLine}</div>
          <div class="qty-bar">
            <button type="button" class="qty-btn" onclick="changeCartPosQty(${pos}, -1)">−</button>
            <span>${ci.qty}</span>
            <button type="button" class="qty-btn" onclick="changeCartPosQty(${pos}, 1)">+</button>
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
    if (it.kind === 'attendance_card' || it.kind === 'stamp') {
      const info = getCartItemDisplay(it, lang);
      const qty = Math.max(1, parseInt(it.qty, 10) || 1);
      const unitPrice = isQuote ? 0 : (info ? info.unitPrice : 0);
      const lineTotal = unitPrice * qty;
      totalEgp += lineTotal;
      return {
        kind: it.kind,
        title: info ? info.title : 'Attendance Card',
        size: it.kind === 'stamp' ? 'STAMP' : `${it.circles}C`,
        variantLabel: info ? info.varLabel : '',
        isQuote,
        qty,
        unitPrice,
        lineTotal,
      };
    }
    const w = wMap.get(Number(it.index));
    const qty = Math.max(1, parseInt(it.qty, 10) || 1);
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
      variantLabel: formatVariantSummary(w, lang, szCode),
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

async function loadCatalogData() {
  try {
    const staticRes = await fetch('/data/workshops.json');
    if (staticRes.ok) {
      const data = await staticRes.json();
      if (data && Array.isArray(data.workshops)) return data;
    }
  } catch {
    // Fall back to API route if static JSON fails
  }
  const res = await fetch('/api/workshops');
  return res.json();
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

  // Attendance Card configurator listeners
  $('attSideFrontBtn').addEventListener('click', () => {
    state.attCard.side = 'front';
    renderAttendanceSection();
  });
  $('attSideBackBtn').addEventListener('click', () => {
    state.attCard.side = 'back';
    renderAttendanceSection();
  });
  $('attSideStampBtn').addEventListener('click', () => {
    state.attCard.side = 'stamp';
    renderAttendanceSection();
  });
  $('attStampMiniCard').addEventListener('click', () => {
    state.attCard.side = state.attCard.side === 'stamp' ? 'front' : 'stamp';
    renderAttendanceSection();
  });
  $('attChurchInput').addEventListener('input', (e) => {
    state.attCard.church = e.target.value;
    renderAttendanceSection();
  });
  $('attMeetingInput').addEventListener('input', (e) => {
    state.attCard.meeting = e.target.value;
    renderAttendanceSection();
  });
  $('attStampNameInput').addEventListener('input', (e) => {
    state.attCard.stampName = e.target.value;
    state.attCard.stampNames[0] = e.target.value;
    updateStampPreviewVisuals();
  });
  $('attStampMinusBtn').addEventListener('click', () => {
    state.attCard.stampQty = Math.max(1, (parseInt(state.attCard.stampQty, 10) || 1) - 1);
    renderAttendanceSection();
  });
  $('attStampPlusBtn').addEventListener('click', () => {
    state.attCard.stampQty = Math.min(50, (parseInt(state.attCard.stampQty, 10) || 1) + 1);
    renderAttendanceSection();
  });
  $('attStampQtyInput').addEventListener('input', (e) => {
    state.attCard.stampQty = Math.max(1, Math.min(50, parseInt(e.target.value, 10) || 1));
    renderAttendanceSection();
  });
  $('attStampModeSameBtn').addEventListener('click', () => {
    state.attCard.stampNameMode = 'same';
    renderAttendanceSection();
  });
  $('attStampModeDiffBtn').addEventListener('click', () => {
    state.attCard.stampNameMode = 'different';
    renderAttendanceSection();
  });
  $('attQtyInput').addEventListener('input', (e) => {
    state.attCard.qty = Math.max(1, parseInt(e.target.value, 10) || 1);
    document.querySelectorAll('.att-preset-btn').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.qty) === state.attCard.qty);
    });
    renderAttendanceSection();
  });
  document.querySelectorAll('.att-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = Number(btn.dataset.qty) || 50;
      state.attCard.qty = q;
      $('attQtyInput').value = q;
      document.querySelectorAll('.att-preset-btn').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.qty) === q);
      });
      renderAttendanceSection();
    });
  });
  $('attStampSelect').addEventListener('change', (e) => {
    state.attCard.stamp = e.target.value;
    renderAttendanceSection();
  });
  $('attAddToCartBtn').addEventListener('click', () => {
    const at = ATT_I18N[state.lang] || ATT_I18N.ar;
    const ac = state.attCard;
    const ch = ac.church.trim();
    const mt = ac.meeting.trim();
    const stName = ac.stampName.trim() || mt || ch;
    const qty = Math.max(1, parseInt(ac.qty, 10) || 1);
    const stampQty = Math.max(1, Math.min(50, parseInt(ac.stampQty, 10) || 1));

    const cardItem = {
      kind: 'attendance_card',
      circles: ac.circles,
      churchName: ch,
      meetingName: mt,
      qty,
    };
    const nextCart = [...state.cart, cardItem];
    const hasStamp = ac.stamp === 'wood' || ac.stamp === 'logo';
    if (hasStamp) {
      if (stampQty > 1 && ac.stampNameMode === 'different') {
        for (let i = 0; i < stampQty; i += 1) {
          const customName = String(ac.stampNames[i] || '').trim() || (stName ? `${stName} #${i + 1}` : `ختم #${i + 1}`);
          nextCart.push({
            kind: 'stamp',
            stampType: ac.stamp,
            stampName: customName,
            churchName: ch,
            meetingName: mt,
            qty: 1,
          });
        }
      } else {
        nextCart.push({
          kind: 'stamp',
          stampType: ac.stamp,
          stampName: stName,
          churchName: ch,
          meetingName: mt,
          qty: stampQty,
        });
      }
    }
    state.cart = normalizeCart(nextCart);
    saveCart();
    renderCart();
    const btn = $('attAddToCartBtn');
    btn.textContent = at.addedBtn;
    setTimeout(() => {
      const curAt = ATT_I18N[state.lang] || ATT_I18N.ar;
      const curHasStamp = state.attCard.stamp === 'wood' || state.attCard.stamp === 'logo';
      const curSQty = Math.max(1, parseInt(state.attCard.stampQty, 10) || 1);
      btn.textContent = curHasStamp
        ? (curSQty > 1 ? curAt.addMultiBtn : curAt.addBtn)
        : curAt.addOnlyBtn;
    }, 1200);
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
      const info = getCartItemDisplay(ci, state.lang);
      if (!info) return '';
      total += info.unitPrice * ci.qty;
      const amt = info.isQuote ? escapeHtml(t.quotePill) : `${info.unitPrice * ci.qty} ${escapeHtml(t.egp)}`;
      return `<div>• ${escapeHtml(info.title)} (${escapeHtml(info.varLabel)}) × ${ci.qty} — <strong>${amt}</strong></div>`;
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
    const cardChurch = state.cart.find((c) => c.churchName)?.churchName || state.attCard.church || '';
    const payload = {
      customerName: $('custName').value,
      phone: $('custPhone').value,
      church: cardChurch,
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
      o.church ? `Church: ${o.church}` : '',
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
  });

  $('copyWaBtn').addEventListener('click', () => {
    const txt = $('whatsappSummaryBox').textContent;
    navigator.clipboard?.writeText(txt);
    const t = I18N[state.lang];
    $('copyWaBtn').textContent = t.copiedWa;
    setTimeout(() => { $('copyWaBtn').textContent = t.copyWa; }, 1500);
  });

  updateCartBadge();
  applyUiTranslations();
  installWorkshopProtection();
}

let protectToastTimer = null;
function showProtectionToast() {
  const toast = $('protectionToast');
  if (!toast) return;
  const t = I18N[state.lang] || I18N.ar;
  toast.textContent = t.protectNotice;
  toast.hidden = false;
  clearTimeout(protectToastTimer);
  protectToastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function installWorkshopProtection() {
  const isProtectedTarget = (el) => Boolean(
    el && el.closest && el.closest('.protected-media, .w-thumb-box, #mediaStage, .showcase-stack, #attCanvasWrap, #attStampStage, #attStampMiniCard, .cart-row img')
  );

  document.addEventListener('contextmenu', (e) => {
    if (isProtectedTarget(e.target)) {
      e.preventDefault();
      showProtectionToast();
    }
  });

  document.addEventListener('dragstart', (e) => {
    if (isProtectedTarget(e.target) || (e.target && e.target.tagName === 'IMG')) {
      e.preventDefault();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const key = String(e.key || '').toLowerCase();
    const isOrderReceiptVisible = $('checkoutBackdrop') && !$('checkoutBackdrop').hidden && $('orderSuccessView') && !$('orderSuccessView').hidden;
    if (key === 's' || (key === 'p' && !isOrderReceiptVisible)) {
      e.preventDefault();
      showProtectionToast();
    }
  });
}

init();

