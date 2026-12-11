// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (1-QISM: Sections 1–10)
// Unified Core, Translations, Design System, Auth & Hero Sliders
// Developed by Dilmurod Xamroqulov (@dilmurod_tm)
// ============================================================================

// ================= 1. SUPABASE & GLOBAL CONSTANTS =================
const SUPABASE_URL = 'https://cptdbdaehqoywbovyste.supabase.co';
const SUPABASE_KEY = 'sb_publishable_1VEHHQp8wfCeg__XTrF_Hg_mVuVI0dh';
const STORAGE_BUCKET = 'cabani-media';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const ALL_SIZES = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];
const CHAT_REACTIONS = ['👍', '❤️', '🔥', '👌', '🙏'];
const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

const SAMARKAND_BRANCHES = [
  { id: 'jomiy66', name: 'Abdurahmon Jomiy 66 (Самарканд)', mapUrl: 'https://maps.google.com/?q=Samarkand+Abdurahmon+Jomiy+66' },
  { id: 'gagarina150', name: 'Gagarina 150 (Самарканд)', mapUrl: 'https://maps.google.com/?q=Samarkand+Gagarina+150' }
];

const COLOR_PALETTE = [
  { hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black' },
  { hex: '#FFFFFF', ru: 'Белый', uz: 'Oq', en: 'White' },
  { hex: '#F3EAD8', ru: 'Кремовый', uz: 'Krem / Sut rang', en: 'Cream' },
  { hex: '#D8C3A5', ru: 'Бежевый', uz: 'Bej', en: 'Beige' },
  { hex: '#C68B59', ru: 'Рыжий / Кэмел', uz: 'Och jigarrang', en: 'Tan / Camel' },
  { hex: '#6B4226', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown' },
  { hex: '#3B2314', ru: 'Тёмно-коричневый', uz: 'To‘q jigarrang', en: 'Dark Brown' },
  { hex: '#A8ADB8', ru: 'Светло-серый', uz: 'Och kulrang', en: 'Light Grey' },
  { hex: '#7D8491', ru: 'Серый', uz: 'Kulrang', en: 'Grey' },
  { hex: '#3A3F47', ru: 'Графитовый', uz: 'To‘q kulrang / Grafit', en: 'Graphite' },
  { hex: '#1B365D', ru: 'Тёмно-синий', uz: 'To‘q ko‘k', en: 'Navy' },
  { hex: '#2563EB', ru: 'Синий', uz: 'Ko‘k', en: 'Blue' },
  { hex: '#7DD3FC', ru: 'Голубой', uz: 'Havorang', en: 'Light Blue' },
  { hex: '#2D5A27', ru: 'Зелёный', uz: 'Yashil', en: 'Green' },
  { hex: '#6B705C', ru: 'Хаки / Оливковый', uz: 'Xaki / Zaytun', en: 'Khaki / Olive' },
  { hex: '#7A1C1C', ru: 'Бордовый', uz: 'Bordo', en: 'Burgundy' },
  { hex: '#DC2626', ru: 'Красный', uz: 'Qizil', en: 'Red' },
  { hex: '#F472B6', ru: 'Розовый', uz: 'Pushti', en: 'Pink' },
  { hex: '#EA580C', ru: 'Оранжевый', uz: 'To‘q sariq', en: 'Orange' },
  { hex: '#EAB308', ru: 'Жёлтый / Горчичный', uz: 'Sariq', en: 'Yellow' },
  { hex: '#6D28D9', ru: 'Фиолетовый', uz: 'Binafsha', en: 'Purple' },
  { hex: '#D4AF37', ru: 'Золотой', uz: 'Oltin rang', en: 'Gold' },
  { hex: '#C0C0C0', ru: 'Серебряный', uz: 'Kumush rang', en: 'Silver' }
];

const SHOE_SPECS_CATALOG = [
  { key: 'leather', ru: 'Натуральная кожа', uz: 'Tabiiy charm', en: 'Genuine Leather', icon: 'shield' },
  { key: 'suede', ru: 'Натуральная замша', uz: 'Tabiiy zamsha', en: 'Genuine Suede', icon: 'feather' },
  { key: 'nubuck', ru: 'Премиум нубук', uz: 'Premium nubuk', en: 'Premium Nubuck', icon: 'feather' },
  { key: 'anatomical', ru: 'Анатомическая стелька', uz: 'Anatomik taglik', en: 'Anatomical Insole', icon: 'foot' },
  { key: 'breathable', ru: 'Дышащий материал', uz: 'Nafas oluvchi', en: 'Breathable', icon: 'wind' },
  { key: 'waterproof', ru: 'Водонепроницаемые', uz: 'Suv o‘tkazmas', en: 'Waterproof', icon: 'drop' },
  { key: 'fur', ru: 'Натуральный мех', uz: 'Tabiiy mo‘yna', en: 'Natural Fur', icon: 'snow' },
  { key: 'handmade', ru: 'Ручная работа', uz: 'Qo‘l mehnati', en: 'Handcrafted', icon: 'star' },
  { key: 'lightweight', ru: 'Лёгкая подошва', uz: 'Yengil taglik', en: 'Lightweight Sole', icon: 'feather' },
  { key: 'nonslip', ru: 'Нескользящая подошва', uz: 'Sirpanmaydigan taglik', en: 'Non-slip Sole', icon: 'grid' },
  { key: 'orthopedic', ru: 'Ортопедическая поддержка', uz: 'Ortopedik tayanch', en: 'Orthopedic Support', icon: 'heart' },
  { key: 'turkey', ru: 'Производство Турция', uz: 'Turkiya ishlab chiqarishi', en: 'Made in Turkey', icon: 'globe' },
  { key: 'italy', ru: 'Итальянский дизайн', uz: 'Italiya dizayni', en: 'Italian Design', icon: 'crown' },
  { key: 'allseason', ru: 'Демисезонные', uz: 'Bahor-kuzgi', en: 'All-Season', icon: 'sun' },
  { key: 'summer', ru: 'Летняя перфорация', uz: 'Yozgi teshikli', en: 'Summer Perforated', icon: 'sun' },
  { key: 'winter', ru: 'Зимнее утепление', uz: 'Qishki issiq', en: 'Winter Insulated', icon: 'snow' },
  { key: 'flexible', ru: 'Гибкая колодка', uz: 'Egiluvchan qolip', en: 'Flexible Last', icon: 'wave' },
  { key: 'warranty', ru: 'Гарантия качества', uz: 'Sifat kafolati', en: 'Quality Guarantee', icon: 'check' }
];

const SPEC_SVG_ICONS = {
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  feather: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/></svg>',
  foot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 16v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>',
  wind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
  snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
  crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 18h20l-2-11-5 5-3-7-3 7-5-5-2 11z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>'
};

const SIZE_CHART_ROWS = [
  ['36', '3,5', '4', '23'], ['37', '4', '5', '23,7'], ['38', '5', '6', '24,3'],
  ['39', '6', '7', '25'], ['40', '6,5', '7,5', '25,7'], ['41', '7', '8', '26,3'],
  ['42', '8', '9', '27'], ['43', '9', '10', '27,7'], ['44', '9,5', '10,5', '28,3'],
  ['45', '10,5', '11,5', '29'], ['46', '11', '12', '29,7'], ['47', '12', '13', '31,1'],
  ['48', '13', '14', '31,8'], ['49', '14', '15', '32,5']
];

const SIZE_CALC_DATA = [
  { tr: '36', ru: '36', uk: '3.5', us: '4', cm: 23.0 },
  { tr: '37', ru: '37', uk: '4', us: '5', cm: 23.7 },
  { tr: '38', ru: '38', uk: '5', us: '6', cm: 24.3 },
  { tr: '39', ru: '39', uk: '6', us: '7', cm: 25.0 },
  { tr: '40', ru: '40', uk: '6.5', us: '7.5', cm: 25.7 },
  { tr: '41', ru: '41', uk: '7', us: '8', cm: 26.3 },
  { tr: '42', ru: '42', uk: '8', us: '9', cm: 27.0 },
  { tr: '43', ru: '43', uk: '9', us: '10', cm: 27.7 },
  { tr: '44', ru: '44', uk: '9.5', us: '10.5', cm: 28.3 },
  { tr: '45', ru: '45', uk: '10.5', us: '11.5', cm: 29.0 },
  { tr: '46', ru: '46', uk: '11', us: '12', cm: 29.7 },
  { tr: '47', ru: '47', uk: '12', us: '13', cm: 31.1 },
  { tr: '48', ru: '48', uk: '13', us: '14', cm: 31.8 },
  { tr: '49', ru: '49', uk: '14', us: '15', cm: 32.5 }
];

const DESIGN_TEMPLATES = [
  { id: 'signature', icon: '👑', short: { uz: 'Signature', ru: 'Signature', en: 'Signature' }, name: { uz: 'CABANI Signature', ru: 'CABANI Signature', en: 'CABANI Signature' }, desc: { uz: 'Editorial luks, Playfair, oltin chiziqlar (#B08A3E)', ru: 'Editorial люкс, Playfair, золотые линии (#B08A3E)', en: 'Editorial luxury, Playfair & gold lines (#B08A3E)' }, isDark: false, defaultHeader: '#F7F6F2', prevHdr: '#F7F6F2', prevBody: '#FAF8F4', prevAcc: '#B08A3E' },
  { id: 'navy_white', icon: '🌊', short: { uz: 'Oq + Ko‘k', ru: 'Белый + Синий', en: 'White + Navy' }, name: { uz: 'Oq + Ko‘k Header', ru: 'Белый + Синий Header', en: 'White + Navy Header' }, desc: { uz: 'Sof oq fon va #092240 brend ko‘k header', ru: 'Белый фон и синий #092240 header', en: 'Crisp white body with #092240 navy header' }, isDark: false, defaultHeader: '#092240', prevHdr: '#092240', prevBody: '#FFFFFF', prevAcc: '#092240' },
  { id: 'classic', icon: '✨', short: { uz: 'Oq-Oltin', ru: 'Бело-Золотой', en: 'Classic Gold' }, name: { uz: 'Klassik Oq-Oltin', ru: 'Классика Бело-Золотой', en: 'Classic Ivory-Gold' }, desc: { uz: 'Krem #F7F6F2 fon, oq header, oltin urg‘u', ru: 'Кремовый #F7F6F2 фон, белый header, золото', en: 'Warm cream #F7F6F2 with crisp white header' }, isDark: false, defaultHeader: '#FFFFFF', prevHdr: '#FFFFFF', prevBody: '#F7F6F2', prevAcc: '#B89146' },
  { id: 'navy', icon: '🌌', short: { uz: 'To‘q Ko‘k', ru: 'Тёмно-Синий', en: 'Deep Navy' }, name: { uz: 'To‘liq To‘q Ko‘k', ru: 'Полный Тёмно-Синий', en: 'Full Midnight Navy' }, desc: { uz: '#092240 to‘liq tungi brend uslubi', ru: '#092240 полный ночной стиль бренда', en: 'Full #092240 midnight navy brand theme' }, isDark: true, defaultHeader: '#092240', prevHdr: '#092240', prevBody: '#0F2D52', prevAcc: '#D4AF37' },
  { id: 'obsidian', icon: '🖤', short: { uz: 'Qora-Oltin', ru: 'Чёрно-Золотой', en: 'Obsidian' }, name: { uz: 'Qora-Oltin Luks', ru: 'Чёрно-Золотой Люкс', en: 'Obsidian Gold Luxury' }, desc: { uz: '#0B0C10 obsidian qora va #E5B84B oltin', ru: '#0B0C10 чёрный обсидиан и #E5B84B золото', en: 'Obsidian #0B0C10 with #E5B84B luxury gold' }, isDark: true, defaultHeader: '#0B0C10', prevHdr: '#0B0C10', prevBody: '#13151B', prevAcc: '#E5B84B' }
];

const HEADER_PRESETS = [
  { hex: '#092240', tone: 'dark', label: { uz: 'Brend Ko‘k', ru: 'Бренд Синий', en: 'Brand Navy' } },
  { hex: '#FFFFFF', tone: 'light', label: { uz: 'Oq', ru: 'Белый', en: 'White' } },
  { hex: '#F7F6F2', tone: 'light', label: { uz: 'Krem', ru: 'Кремовый', en: 'Cream' } },
  { hex: '#0B0C10', tone: 'dark', label: { uz: 'Qora', ru: 'Чёрный', en: 'Black' } },
  { hex: '#3B1820', tone: 'dark', label: { uz: 'Bordo', ru: 'Бордо', en: 'Bordeaux' } }
];

const ACCENT_PRESETS = [
  { val: 'auto', hex: '#B08A3E', label: { uz: 'Avto (Shablon)', ru: 'Авто (Шаблон)', en: 'Auto' } },
  { val: '#B08A3E', hex: '#B08A3E', label: { uz: 'Signature Oltin', ru: 'Signature Золото', en: 'Signature Gold' } },
  { val: '#D4AF37', hex: '#D4AF37', label: { uz: 'Qirollik Oltin', ru: 'Королев. Золото', en: 'Royal Gold' } },
  { val: '#092240', hex: '#092240', label: { uz: 'Brend Ko‘k', ru: 'Бренд Синий', en: 'Brand Navy' } },
  { val: '#8B2635', hex: '#8B2635', label: { uz: 'Bordo', ru: 'Бордо', en: 'Bordeaux' } },
  { val: '#1E7E53', hex: '#1E7E53', label: { uz: 'Zumrad', ru: 'Изумруд', en: 'Emerald' } },
  { val: '#C97A40', hex: '#C97A40', label: { uz: 'Konyak / Mis', ru: 'Коньяк / Медь', en: 'Cognac' } }
];

const RADIUS_PRESETS = [
  { id: 'sharp', px: '5px', label: { uz: 'Qirrali (Editorial)', ru: 'Чёткие (Editorial)', en: 'Sharp' } },
  { id: 'classic', px: '14px', label: { uz: 'Standart Luks', ru: 'Стандарт Люкс', en: 'Classic' } },
  { id: 'soft', px: '22px', label: { uz: 'Yumshoq', ru: 'Мягкие', en: 'Soft' } }
];

const DEMO_PRODUCTS = [
  {
    id: 'demo-1',
    article: 'CB-104',
    name_ru: 'Cabani Classic Oxford Премиум Кожа',
    name_uz: 'Cabani Classic Oxford Premium Charm',
    name_en: 'Cabani Classic Oxford Premium Leather',
    desc_ru: 'Натуральная телячья кожа премиум-класса, дышащая анатомическая стелька.',
    desc_uz: 'Premium toifadagi tabiiy buzoq charmi, nafas oluvchi anatomik taglik.',
    desc_en: 'Premium genuine calfskin leather with breathable anatomical insole.',
    category_id: null,
    _demoCatNameRu: 'Туфли',
    _demoCatNameUz: 'Tuflilar',
    _demoCatNameEn: 'Dress Shoes',
    price: 680000,
    old_price: 850000,
    discount_percent: 20,
    sizes: [40, 41, 42, 43],
    low_stock: true,
    colors: [
      { hex: '#111111', ru: 'Чёрный', uz: 'Qora', en: 'Black', in_stock: true },
      { hex: '#6B4226', ru: 'Коричневый', uz: 'Jigarrang', en: 'Brown', in_stock: true },
      { hex: '#1B365D', ru: 'Тёмно-синий', uz: 'To‘q ko‘k', en: 'Navy', in_stock: false }
    ],
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=85' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=85' }
    ],
    created_at: new Date().toISOString()
  }
];

// ================= 2. TRANSLATIONS (RU / UZ / EN) =================
const I18N = {
  ru: {
    all: 'Все товары', discounts: '🔥 Скидки', savedTitle: '🔖 Сохранённые',
    filterAndSort: 'Фильтр и сортировка', language: 'Язык / Til / Lang',
    appearance: 'Оформление', themeLight: '☀️ День', themeDark: '🌙 Ночь',
    forYou: 'Для вас', personalSettings: 'Персональный подбор',
    navigation: 'Навигация и связь', savedItems: 'Сохранённые модели',
    contactAdmin: 'Написать администратору', socialMedia: 'Мы в соцсетях',
    staffLogin: 'Вход для персонала', creatorCredit: 'Разработка сайта: @dilmurod_tm',
    personalTitle: 'Персональный подбор',
    personalDesc: 'Настройте каталог под себя. Выбор сохранится на вашем устройстве.',
    prefCategory: 'Предпочитаемая категория', prefSizeRange: 'Ваш размер или диапазон',
    prefSort: 'Порядок показа', sortNewest: 'Сначала новинки', sortDiscount: 'Сначала со скидкой',
    sortAsc: 'Сначала дешевле', sortDesc: 'Сначала дороже', resetPersonal: 'Отключить',
    saveApply: 'Сохранить и применить', personalActiveLabel: 'Персональный подбор:',
    edit: 'Изменить', turnOff: '✕ Отключить', sortBy: 'Сортировка', chooseSizes: 'Размеры',
    priceRange: 'Цена (сум)', onlyDiscounts: 'Только товары со скидкой', reset: 'Сбросить',
    apply: 'Применить', searchPlaceholder: 'Поиск обуви, артикула или размера...',
    currency: 'сум', productsCount: (n) => `${n} товаров`, lowStock: 'Осталось мало',
    onlyLeft: (n) => `Осталось всего ${n} шт.`, specsTitle: 'Характеристики',
    emptyDbTitle: 'Каталог готов к наполнению',
    emptyDbText: 'Войдите в Админ-панель, чтобы добавить товары, или включите демо-режим.',
    showDemoBtn: 'Показать демо-товары', emptyFilterTitle: 'Ничего не найдено',
    emptyFilterText: 'Попробуйте изменить параметры фильтра или сбросить поиск.',
    resetAllBtn: 'Показать все товары', savedAdded: 'Добавлено в сохранённые',
    savedRemoved: 'Удалено из сохранённых', copiedShare: 'Информация и ссылка скопированы!',
    personalSaved: 'Персональный подбор сохранён', personalDisabled: 'Персональный подбор отключён',
    demoActiveNotice: 'Демо-режим (примерные товары)', hideDemo: 'Скрыть',
    anyCategory: 'Любая категория', selectSize: 'Выберите размер',
    selectColor: 'Выберите цвет', colorsLabel: 'Цвета', outOfStock: 'Нет в наличии',
    pleaseSelectSize: 'Пожалуйста, выберите размер!', pleaseSelectColor: 'Пожалуйста, выберите цвет!',
    sizeChartBtn: '📏 Таблица размеров', sizeChartHint: 'Измерьте длину стопы от пятки до кончика большого пальца в см.',
    description: 'Описание', noDescription: 'Оригинальная обувь CABANI SHOES. Высокое качество материалов и комфортная колодка.',
    trustOrig: '100% Оригинал', trustFast: 'Быстрый ответ в TG', orderInTelegram: '⚡ Заказать в 1 клик',
    similarModels: 'Похожие модели', recentlyViewed: 'Вы недавно смотрели', clear: 'Очистить',
    articlePrefix: 'Арт:', openingTelegram: 'Открываем Telegram с готовым заказом...',
    footerTagline: 'Оригинальная премиальная обувь и аксессуары в Самарканде.',
    branchesTitle: 'Наши филиалы (Самарканд)',
    loginLabel: 'Логин', passwordLabel: 'Пароль', rememberAdmin: 'Сохранить логин и пароль на этом устройстве',
    cancel: 'Отмена', signIn: 'Войти', save: 'Сохранить', backToStore: '← На сайт', logout: 'Выйти',
    wrongCreds: 'Неверный логин или пароль',
    admTabProducts: 'Товары', admTabWarehouse: 'Склад', admTabDiscounts: 'Цены и Скидки',
    admTabCategories: 'Категории', admTabBanners: 'Баннеры', admTabOrders: 'Заказы',
    admTabTrash: 'Корзина (90 дн)', admTabSettings: 'Настройки', admTabComments: 'Отзывы',
    admTrashHint: 'Фото и видео удаляются из Supabase сразу, а текстовая запись хранится 90 дней, затем удаляется автоматически.',
    admProductList: 'Каталог товаров', admAddProduct: 'Добавить обувь',
    admBulkDiscount: 'Массовое управление скидками', admBulkHint: 'Выберите категорию, процент скидки и режим.',
    admTargetCategory: 'Категория', admDiscountPct: 'Скидка (%)', admDiscountMode: 'Режим скидки',
    admModeReal: 'Реальная скидка (снизить цену)', admModeMarketing: 'Маркетинговая скидка (поднять старую цену)',
    admModeClear: 'Убрать скидки', admApplyBulk: 'Применить', admPriceHistory: 'История изменений цен',
    admColDate: 'Дата', admColProduct: 'Товар', admColPrice: 'Цена', admColDiscount: 'Скидка', admColNote: 'Примечание',
    admAddCategory: 'Добавить / Изменить категорию', admSortOrder: 'Порядок',
    admAddBanner: 'Добавить / Изменить объявление', admBannerHint: 'С фото баннер показывается большим слайдером над категориями; без фото — текстовой полосой вверху.',
    admBannerTarget: 'Куда переводить при клике', admBannerColor: 'Цвет полосы',
    admBannerOnlyDisc: 'Только товары со скидкой', admActive: 'Активно (показывать на сайте)',
    admContactsTitle: 'Контакты, Telegram и Соцсети', admTgUser: 'Telegram менеджера (без @)',
    admTgChannel: 'Ссылка на Telegram-канал', admDefaultTheme: 'Тема сайта по умолчанию',
    admBotTitle: 'Уведомления о заказах в Telegram Bot', admBotHint: 'Необязательно: уведомления о каждом заказе.',
    admTestBot: '🔔 Отправить тест в Telegram', admSecurityTitle: '3 равноправных администратора',
    admSaveSettings: 'Сохранить настройки', admMediaLabel: 'Фото (до 10 шт., авто-WebP) и Видео',
    admUploadClick: 'Нажмите, чтобы выбрать фото или видео',
    admUploadHint: 'Фото сжимаются в WebP (~500 KB). Рекомендуемый размер видео до 2 МБ.',
    admArticle: 'Артикул', admSellPrice: 'Цена продажи (сум) *', admOldPrice: 'Старая цена (зачёркнутая)',
    admMarketingFlag: 'Маркетинговая скидка', admSizesInStock: 'Размеры в наличии',
    savedSuccess: 'Успешно сохранено!', deletedSuccess: 'Удалено',
    commentsTitle: 'Отзывы', attachPhoto: 'Фото', sendComment: 'Отправить',
    admMultiCategories: 'Категории (можно выбрать несколько)',
    admProdCommentsToggle: '💬 Разрешить отзывы к этому товару',
    admCommentsControl: 'Управление отзывами', admGlobalComments: '💬 Включить отзывы на всём сайте',
    admCatCommentsLabel: 'Отзывы по категориям:',
    admProdCommentNote: 'Для отдельного товара переключатель находится внизу карточки редактирования товара.',
    admAllComments: 'Все отзывы клиентов', admBannerImage: '📷 Фото баннера (WebP, необязательно)',
    admBannerTemplate: 'Шаблон дизайна (для фото-баннера)'
  },
  uz: {
    all: 'Barchasi', discounts: '🔥 Chegirmalar', savedTitle: '🔖 Saqlanganlar',
    filterAndSort: 'Filtr va saralash', language: 'Til / Язык / Lang',
    appearance: 'Dizayn', themeLight: '☀️ Kun', themeDark: '🌙 Tun',
    forYou: 'Siz uchun', personalSettings: 'Shaxsiy sozlamalar',
    navigation: 'Navigatsiya va aloqa', savedItems: 'Saqlangan modellar',
    contactAdmin: 'Adminga murojaat', socialMedia: 'Ijtimoiy tarmoqlar',
    staffLogin: 'Xodimlar kirishi', creatorCredit: 'Sayt yaratuvchisi: @dilmurod_tm',
    personalTitle: 'Shaxsiy sozlamalar',
    personalDesc: 'Katalogni o‘zingizga moslang. Tanlovingiz telefoningizda saqlanadi.',
    prefCategory: 'Doimiy kategoriya', prefSizeRange: 'Razmeringiz yoki oralig‘i',
    prefSort: 'Ko‘rsatish tartibi', sortNewest: 'Avval yangilari', sortDiscount: 'Avval chegirmalilar',
    sortAsc: 'Arzonidan qimmatiga', sortDesc: 'Qimmatidan arzoniga', resetPersonal: 'O‘chirish',
    saveApply: 'Saqlash va qo‘llash', personalActiveLabel: 'Shaxsiy filtr:',
    edit: 'Tahrirlash', turnOff: '✕ O‘chirish', sortBy: 'Saralash', chooseSizes: 'Razmerlar',
    priceRange: 'Narx oralig‘i (so‘m)', onlyDiscounts: 'Faqat chegirmalilar', reset: 'Tozalash',
    apply: 'Qo‘llash', searchPlaceholder: 'Oyoq kiyim, artikul yoki razmer qidirish...',
    currency: 'so‘m', productsCount: (n) => `${n} ta mahsulot`, lowStock: 'Kam qoldi',
    onlyLeft: (n) => `Faqat ${n} ta qoldi`, specsTitle: 'Xususiyatlari',
    emptyDbTitle: 'Katalog to‘ldirishga tayyor',
    emptyDbText: 'Mahsulot qo‘shish uchun Admin panelga kiring yoki namuna rejimini yoqing.',
    showDemoBtn: 'Namuna mahsulotlarni ko‘rish', emptyFilterTitle: 'Hech narsa topilmadi',
    emptyFilterText: 'Filtr parametrlarini o‘zgartirib ko‘ring.', resetAllBtn: 'Barcha tovarlar',
    savedAdded: 'Saqlanganlarga qo‘shildi', savedRemoved: 'Saqlanganlardan olib tashlandi',
    copiedShare: 'Ma’lumot va havola nusxalandi!', personalSaved: 'Shaxsiy sozlamalar saqlandi',
    personalDisabled: 'Shaxsiy filtr o‘chirildi', demoActiveNotice: 'Namuna rejimi', hideDemo: 'Yopish',
    anyCategory: 'Barcha kategoriyalar', selectSize: 'Razmerni tanlang',
    selectColor: 'Rangni tanlang', colorsLabel: 'Ranglar', outOfStock: 'Tugagan',
    pleaseSelectSize: 'Iltimos, razmerni tanlang!', pleaseSelectColor: 'Iltimos, rangni tanlang!',
    sizeChartBtn: '📏 Razmer jadvali', sizeChartHint: 'Oyog‘ingiz uzunligini tovondan bosh barmoq uchigacha sm da o‘lchang.',
    description: 'Tavsif', noDescription: 'Original CABANI SHOES poyabzali. Yuqori sifatli material va qulay qolip.',
    trustOrig: '100% Original', trustFast: 'Telegramda tezkor javob', orderInTelegram: '⚡ Bir bosishda buyurtma berish',
    similarModels: 'O‘xshash modellar', recentlyViewed: 'Oxirgi ko‘rilganlar', clear: 'Tozalash',
    articlePrefix: 'Art:', openingTelegram: 'Tayyor buyurtma bilan Telegram ochilmoqda...',
    footerTagline: 'Samarqanddagi original premium oyoq kiyim va aksessuarlar.',
    branchesTitle: 'Filiallarimiz (Samarqand)',
    loginLabel: 'Login', passwordLabel: 'Parol', rememberAdmin: 'Login va parolni telefonda saqlash',
    cancel: 'Bekor qilish', signIn: 'Kirish', save: 'Saqlash', backToStore: '← Saytga', logout: 'Chiqish',
    wrongCreds: 'Login yoki parol noto‘g‘ri',
    admTabProducts: 'Mahsulotlar', admTabWarehouse: 'Ombor', admTabDiscounts: 'Narx va Chegirma',
    admTabCategories: 'Kategoriyalar', admTabBanners: 'E’lonlar', admTabOrders: 'Buyurtmalar',
    admTabTrash: 'Savatcha (90 kun)', admTabSettings: 'Sozlamalar', admTabComments: 'Izohlar',
    admTrashHint: 'Tovar o‘chirilganda rasm/videolari Supabase xotirasidan darhol o‘chadi, matnli ma’lumoti 90 kun saqlanib keyin avtomatik o‘chadi.',
    admProductList: 'Mahsulotlar katalogi', admAddProduct: 'Oyoq kiyim qo‘shish',
    admBulkDiscount: 'Ommaviy chegirma', admBulkHint: 'Kategoriya, chegirma foizi va rejimni tanlang.',
    admTargetCategory: 'Kategoriya', admDiscountPct: 'Chegirma (%)', admDiscountMode: 'Chegirma rejimi',
    admModeReal: 'Haqiqiy chegirma', admModeMarketing: 'Marketing chegirmasi',
    admModeClear: 'Chegirmalarni olib tashlash', admApplyBulk: 'Qo‘llash', admPriceHistory: 'Narx tarixi',
    admColDate: 'Sana', admColProduct: 'Mahsulot', admColPrice: 'Narx', admColDiscount: 'Chegirma', admColNote: 'Izoh',
    admAddCategory: 'Kategoriya qo‘shish / tahrirlash', admSortOrder: 'Tartib',
    admAddBanner: 'E’lon qo‘shish / tahrirlash', admBannerHint: 'Rasmli banner katta slayder sifatida, rasmsizi esa yuqorida matnli tasma sifatida chiqadi.',
    admBannerTarget: 'Bosilganda qayerga olib boradi', admBannerColor: 'E’lon rangi',
    admBannerOnlyDisc: 'Faqat chegirmalilar', admActive: 'Faol (saytda ko‘rinsin)',
    admContactsTitle: 'Aloqa, Telegram va Ijtimoiy tarmoqlar', admTgUser: 'Admin Telegram (@ siz)',
    admTgChannel: 'Telegram kanal havolasi', admDefaultTheme: 'Standart dizayn',
    admBotTitle: 'Telegram Bot xabarnomasi', admBotHint: 'Ixtiyoriy: har bir buyurtma haqida xabar.',
    admTestBot: '🔔 Sinov xabari yuborish', admSecurityTitle: '3 ta teng huquqli admin',
    admSaveSettings: 'Sozlamalarni saqlash', admMediaLabel: 'Rasmlar (10 tagacha, avto-WebP) va Video',
    admUploadClick: 'Rasm yoki video tanlash uchun bosing',
    admUploadHint: 'Rasmlar WebP (~500 KB) qilib siqiladi. Maksimum 2 MB video yuklang.',
    admArticle: 'Artikul', admSellPrice: 'Sotuv narxi (so‘m) *', admOldPrice: 'Eski narx (ustidan chizilgan)',
    admMarketingFlag: 'Marketing chegirmasi', admSizesInStock: 'Mavjud razmerlar',
    savedSuccess: 'Muvaffaqiyatli saqlandi!', deletedSuccess: 'O‘chirildi',
    commentsTitle: 'Izohlar', attachPhoto: 'Rasm', sendComment: 'Yuborish',
    admMultiCategories: 'Kategoriyalar (bir nechtasini tanlash mumkin)',
    admProdCommentsToggle: '💬 Ushbu mahsulotga izoh yozishga ruxsat berish',
    admCommentsControl: 'Izohlarni boshqarish', admGlobalComments: '💬 Butun saytda izohlarni yoqish',
    admCatCommentsLabel: 'Kategoriyalar bo‘yicha izohlar:',
    admProdCommentNote: 'Alohida mahsulot uchun izohni o‘chirish mahsulot tahrirlash oynasining eng pastida joylashgan.',
    admAllComments: 'Barcha mijoz izohlari', admBannerImage: '📷 Banner rasmi (WebP, ixtiyoriy)',
    admBannerTemplate: 'Dizayn shabloni (rasmli banner uchun)'
  },
  en: {
    all: 'All Items', discounts: '🔥 Sale', savedTitle: '🔖 Saved',
    filterAndSort: 'Filter & Sort', language: 'Language',
    appearance: 'Theme', themeLight: '☀️ Light', themeDark: '🌙 Dark',
    forYou: 'For You', personalSettings: 'Personal Preferences',
    navigation: 'Navigation & Contact', savedItems: 'Saved Models',
    contactAdmin: 'Message Manager', socialMedia: 'Social Media',
    staffLogin: 'Staff Login', creatorCredit: 'Developed by @dilmurod_tm',
    personalTitle: 'Personal Preferences',
    personalDesc: 'Customize your catalog. Preferences are saved on your device.',
    prefCategory: 'Preferred Category', prefSizeRange: 'Your Size Range',
    prefSort: 'Sort Order', sortNewest: 'Newest First', sortDiscount: 'Biggest Discount',
    sortAsc: 'Price: Low to High', sortDesc: 'Price: High to Low', resetPersonal: 'Disable',
    saveApply: 'Save & Apply', personalActiveLabel: 'Personal filter:',
    edit: 'Edit', turnOff: '✕ Off', sortBy: 'Sort By', chooseSizes: 'Sizes',
    priceRange: 'Price (UZS)', onlyDiscounts: 'Sale items only', reset: 'Reset',
    apply: 'Apply', searchPlaceholder: 'Search shoes, article or size...',
    currency: 'UZS', productsCount: (n) => `${n} items`, lowStock: 'Low stock',
    onlyLeft: (n) => `Only ${n} left`, specsTitle: 'Specifications',
    emptyDbTitle: 'Catalog is ready',
    emptyDbText: 'Sign in to Admin Panel to add products, or preview demo items.',
    showDemoBtn: 'Show Demo Items', emptyFilterTitle: 'Nothing found',
    emptyFilterText: 'Try adjusting your filters or clearing search.', resetAllBtn: 'Show all items',
    savedAdded: 'Saved to bookmarks', savedRemoved: 'Removed from bookmarks',
    copiedShare: 'Product info & link copied!', personalSaved: 'Preferences saved',
    personalDisabled: 'Personal filter disabled', demoActiveNotice: 'Demo mode', hideDemo: 'Hide',
    anyCategory: 'Any category', selectSize: 'Select size',
    selectColor: 'Select color', colorsLabel: 'Colors', outOfStock: 'Out of stock',
    pleaseSelectSize: 'Please select a size!', pleaseSelectColor: 'Please select a color!',
    sizeChartBtn: '📏 Size Chart', sizeChartHint: 'Measure your foot length from heel to toe in centimeters.',
    description: 'Description', noDescription: 'Original CABANI SHOES. Premium materials and ergonomic comfort.',
    trustOrig: '100% Original', trustFast: 'Fast TG Reply', orderInTelegram: '⚡ Order in 1 Click',
    similarModels: 'Similar Models', recentlyViewed: 'Recently Viewed', clear: 'Clear',
    articlePrefix: 'Art:', openingTelegram: 'Opening Telegram with your order...',
    footerTagline: 'Original premium footwear and accessories in Samarkand.',
    branchesTitle: 'Our Stores (Samarkand)',
    loginLabel: 'Login', passwordLabel: 'Password', rememberAdmin: 'Save login & password on this device',
    cancel: 'Cancel', signIn: 'Sign In', save: 'Save', backToStore: '← Store', logout: 'Logout',
    wrongCreds: 'Invalid login or password',
    admTabProducts: 'Products', admTabWarehouse: 'Warehouse', admTabDiscounts: 'Prices & Sale',
    admTabCategories: 'Categories', admTabBanners: 'Banners', admTabOrders: 'Orders',
    admTabTrash: 'Trash (90d)', admTabSettings: 'Settings', admTabComments: 'Reviews',
    admTrashHint: 'Media is deleted from Supabase Storage immediately; compact text stays 90 days then auto-purges.',
    admProductList: 'Product Catalog', admAddProduct: 'Add Product',
    admBulkDiscount: 'Bulk Discounts', admBulkHint: 'Select category, discount percentage and mode.',
    admTargetCategory: 'Category', admDiscountPct: 'Discount (%)', admDiscountMode: 'Mode',
    admModeReal: 'Real discount', admModeMarketing: 'Marketing discount',
    admModeClear: 'Clear discounts', admApplyBulk: 'Apply', admPriceHistory: 'Price History',
    admColDate: 'Date', admColProduct: 'Product', admColPrice: 'Price', admColDiscount: 'Sale', admColNote: 'Note',
    admAddCategory: 'Add / Edit Category', admSortOrder: 'Order',
    admAddBanner: 'Add / Edit Banner', admBannerHint: 'With photo it appears as a hero slider; without photo as a top promo bar.',
    admBannerTarget: 'Target Category', admBannerColor: 'Banner Color',
    admBannerOnlyDisc: 'Sale items only', admActive: 'Active',
    admContactsTitle: 'Contacts & Socials', admTgUser: 'Manager Telegram (no @)',
    admTgChannel: 'Telegram Channel URL', admDefaultTheme: 'Default Theme',
    admBotTitle: 'Telegram Bot Alerts', admBotHint: 'Optional instant order notifications.',
    admTestBot: '🔔 Send Test Message', admSecurityTitle: '3 Equal Admins',
    admSaveSettings: 'Save Settings', admMediaLabel: 'Photos (max 10, auto-WebP) & Video',
    admUploadClick: 'Tap to select photos or video',
    admUploadHint: 'Photos auto-compress to WebP (~500 KB). Recommended video size up to 2 MB.',
    admArticle: 'Article', admSellPrice: 'Price (UZS) *', admOldPrice: 'Old Price',
    admMarketingFlag: 'Marketing discount', admSizesInStock: 'Available Sizes',
    savedSuccess: 'Saved successfully!', deletedSuccess: 'Deleted',
    commentsTitle: 'Reviews', attachPhoto: 'Photo', sendComment: 'Post',
    admMultiCategories: 'Categories (select one or more)',
    admProdCommentsToggle: '💬 Allow reviews on this product',
    admCommentsControl: 'Reviews Moderation', admGlobalComments: '💬 Enable reviews site-wide',
    admCatCommentsLabel: 'Reviews by category:',
    admProdCommentNote: 'Per-product toggle is at the bottom of the product edit form.',
    admAllComments: 'All Customer Reviews', admBannerImage: '📷 Banner Image (WebP, optional)',
    admBannerTemplate: 'Design Template (for image banner)'
  }
};

// ================= 3. GLOBAL DEVICE TOKEN, TIMERS & STATE =================
function setCookie90d(name, val) {
  try {
    const exp = new Date(Date.now() + NINETY_DAYS_MS).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(val)}; expires=${exp}; path=/; SameSite=Lax`;
  } catch (_) {}
}

function getCookie90d(name) {
  try {
    const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : null;
  } catch (_) {
    return null;
  }
}

const DEVICE_TOKEN = (() => {
  let uid = getCookie90d('cabani_uid90') || localStorage.getItem('cabani_device_token');
  if (!uid) uid = 'cb_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36);
  localStorage.setItem('cabani_device_token', uid);
  setCookie90d('cabani_uid90', uid);
  return uid;
})();

const ActiveTimers = {};
window.ActiveTimers = ActiveTimers;

function registerV31Interval(name, fn, ms) {
  if (ActiveTimers[name]) clearInterval(ActiveTimers[name]);
  ActiveTimers[name] = setInterval(fn, ms);
}

const defaultWhConfig = { period: 'all', lowStockLimit: 5, fastDays: 7, fastMinSold: 3, slowDays: 14, slowMaxSold: 0 };

const state = {
  lang: localStorage.getItem('cabani_lang') || 'ru',
  theme: localStorage.getItem('cabani_theme') || null,
  categories: [],
  products: [],
  allProducts: [],
  productColors: [],
  productVariants: [],
  banners: [],
  allBanners: [],
  orders: [],
  priceHistory: [],
  adminComments: [],
  stockMovements: [],
  managedAdmins: [],
  auditLogs: [],
  pendingChanges: [],
  trash: JSON.parse(localStorage.getItem('cabani_trash_90d') || '[]'),
  settings: {
    admin_telegram: 'cabanishoesuz',
    channel_telegram: 'https://t.me/cabanishoesuz',
    instagram_url: 'https://instagram.com/cabanishoes.uz',
    whatsapp_url: '+998973955515',
    default_theme: 'light',
    design_template: 'signature',
    header_bg: '#092240',
    accent_color: 'auto',
    card_radius: 'classic',
    comments_enabled: true,
    banner_autoplay: true
  },
  savedIds: JSON.parse(localStorage.getItem('cabani_saved') || '[]'),
  recentIds: JSON.parse(localStorage.getItem('cabani_recent') || '[]'),
  cart: JSON.parse(localStorage.getItem('cabani_cart_v7') || '[]'),
  personal: JSON.parse(localStorage.getItem('cabani_personal') || 'null'),
  customerProfile: Object.assign(
    { name: '', phone: '+998 ', address: '', delivery: 'delivery', branchId: 'jomiy66', branchName: SAMARKAND_BRANCHES[0].name },
    JSON.parse(localStorage.getItem('cabani_customer_profile') || 'null') || {}
  ),
  demoMode: false,
  activeCategory: 'all',
  searchQuery: '',
  filters: { sort: 'newest', sizes: [], priceMin: null, priceMax: null, onlyDiscounts: false, colorHex: null },
  bannerIndex: 0,
  bannerTimer: null,
  bannerDismissed: false,
  discountDisplayMode: {},
  activeDetailProduct: null,
  selectedSize: null,
  selectedColor: null,
  selectedColorId: null,
  detailSlideIdx: 0,
  detailCombos: [],
  activeCartTab: 'cart',
  pendingCheckoutItems: [],
  pendingCheckoutFromCart: false,
  checkoutEditingProfile: false,
  chatMessages: [],
  pendingChatCard: null,
  adminChatThreads: [],
  adminActiveThreadId: null,
  adminActiveChatMsgs: [],
  adminLoggedIn: false,
  adminUser: null,
  adminRole: null,
  currentAdminName: 'Admin',
  pfCategoryIds: [],
  pfMediaList: [],
  pfSizes: [],
  pfColors: [],
  pfSpecs: [],
  isUploadingMedia: false,
  expandedWhProductId: null,
  whConfig: Object.assign({}, defaultWhConfig, JSON.parse(localStorage.getItem('cabani_wh_config') || '{}')),
  whExpand: { out: false, low: false, fast: false, slow: false }
};

const dState = {
  activeDesign: 'navy_white',
  activeHeader: '#092240',
  activeAccent: 'auto',
  activeRadius: 'classic',
  draftDesign: 'signature',
  draftHeader: '#F7F6F2',
  draftAccent: 'auto',
  draftRadius: 'classic'
};

// ================= 4. CORE SHARED HELPERS =================
function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) ?? I18N.ru[key] ?? key;
}

function getLoc(obj, field) {
  if (!obj) return '';
  if (state.lang === 'en') return obj[`${field}_en`] || obj[`${field}_ru`] || obj[`${field}_uz`] || '';
  if (state.lang === 'uz') return obj[`${field}_uz`] || obj[`${field}_ru`] || obj[`${field}_en`] || '';
  return obj[`${field}_ru`] || obj[`${field}_uz`] || obj[`${field}_en`] || '';
}

function getColorName(c) {
  if (!c) return '';
  return c[state.lang] || c[`name_${state.lang}`] || c.ru || c.name_ru || c.uz || c.name_uz || c.en || c.name_en || c.name || '';
}

function isNewProduct(p) {
  if (!p || !p.created_at) return false;
  return (Date.now() - new Date(p.created_at).getTime()) < 7 * 24 * 60 * 60 * 1000;
}

function formatPrice(num) {
  if (num === null || num === undefined || isNaN(num)) return '';
  return Number(num).toLocaleString('ru-RU') + ' ' + t('currency');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2700);
}

function renderSkeleton() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = Array(4).fill(
    `<div class="skeleton-card"><div class="skeleton-img"></div><div class="skeleton-line" style="width:75%;"></div><div class="skeleton-line" style="width:45%;"></div></div>`
  ).join('');
}

function detectAutoSpecIcon(text) {
  const s = String(text || '').toLowerCase();
  if (/сув|вод|water|yomg/.test(s)) return 'drop';
  if (/мо‘йн|мех|қиш|зим|fur|winter|qish/.test(s)) return 'snow';
  if (/нафас|дыш|breath|havo|vent/.test(s)) return 'wind';
  if (/енгил|лёгк|легк|light|замш|нубук|suede/.test(s)) return 'feather';
  if (/турк|итал|germ|origin|turk|ital/.test(s)) return 'globe';
  if (/қўл|ручн|hand|prem|lux/.test(s)) return 'crown';
  if (/ёз|лет|bahor|sun|summer/.test(s)) return 'sun';
  if (/ортоп|анат|комф|qulay|patak/.test(s)) return 'heart';
  if (/чарм|кож|leather/.test(s)) return 'shield';
  return 'check';
}

function getRussianColorName(product, colorId, colorName) {
  if (!product && !colorName) return '';
  try {
    const cols = getProductColorsFor(product);
    let m = colorId ? cols.find(c => c.id === colorId) : null;
    if (!m && colorName) {
      const target = String(colorName).trim().toLowerCase();
      m = cols.find(c => [c.ru, c.uz, c.en, c.name, getColorName(c)].some(n => n && String(n).trim().toLowerCase() === target));
    }
    if (!m && product && Array.isArray(product.colors) && colorName) {
      const target = String(colorName).trim().toLowerCase();
      m = product.colors.find(c => [c.ru, c.uz, c.en, c.name].some(n => n && String(n).trim().toLowerCase() === target));
    }
    if (m && (m.ru || m.name_ru)) return m.ru || m.name_ru;
    if (colorName) {
      const target = String(colorName).trim().toLowerCase();
      const pm = COLOR_PALETTE.find(c => [c.ru, c.uz, c.en].some(n => n.toLowerCase() === target));
      if (pm) return pm.ru;
    }
  } catch (_) {}
  return colorName || '';
}

function getExactColorPhotoUrl(product, colorId, colorName) {
  if (!product) return '';
  try {
    const cols = getProductColorsFor(product);
    let m = colorId ? cols.find(c => c.id === colorId) : null;
    if (!m && colorName) {
      const target = String(colorName).trim().toLowerCase();
      m = cols.find(c => [c.ru, c.uz, c.en, c.name, getColorName(c)].some(n => n && String(n).trim().toLowerCase() === target));
    }
    if (m && Array.isArray(m.gallery) && m.gallery.length > 0) {
      const g0 = m.gallery[0];
      return typeof g0 === 'string' ? g0 : (g0?.url || '');
    }
    const img = Array.isArray(product.media) ? product.media.find(x => x.type === 'image' && x.url) : null;
    return img ? img.url : '';
  } catch (_) {
    return '';
  }
}

// ================= 5. KEYLESS AUTO-TRANSLATION ENGINE (SHARED) =================
const SHOE_DICT = {
  uz: [
    ['натуральная телячья кожа', 'tabiiy buzoq charmi'],
    ['натуральная кожа', 'tabiiy charm'],
    ['лакированная кожа', 'laklangan charm'],
    ['искусственная кожа', 'sun’iy charm'],
    ['экокожа', 'ekocharm'],
    ['анатомическая стелька', 'anatomik taglik (patak)'],
    ['ортопедическая стелька', 'ortopedik taglik (patak)'],
    ['ручная работа', 'qo‘l mehnati'],
    ['мужские туфли', 'erkaklar tuflisi'],
    ['мужская обувь', 'erkaklar poyabzali'],
    ['мужские', 'erkaklar'], ['мужская', 'erkaklar'], ['мужской', 'erkaklar'],
    ['женские', 'ayollar'], ['женская', 'ayollar'], ['женский', 'ayollar'],
    ['замша', 'zamsha'], ['замшевые', 'zamshali'],
    ['нубук', 'nubuk'], ['подошва', 'taglik'], ['стелька', 'patak'], ['колодка', 'qolip'],
    ['туфли', 'tufli'], ['мокасины', 'mokasinlar'], ['слипоны', 'sliponlar'],
    ['лоферы', 'loferlar'], ['оксфорды', 'oksfordlar'], ['дерби', 'derbi'],
    ['кроссовки', 'krossovkalar'], ['кеды', 'kedalar'], ['ботинки', 'botinkalar'],
    ['полуботинки', 'yarim botinkalar'], ['сапоги', 'etiklar'], ['тапочки', 'shippaklar'],
    ['шлепанцы', 'shippaklar'], ['сандалии', 'sandallar'], ['босоножки', 'bosonojkalar'],
    ['демисезонные', 'bahor-kuzgi'], ['зимние', 'qishki'], ['летние', 'yozgi'],
    ['классические', 'klassik'], ['повседневные', 'kundalik'], ['спортивные', 'sport'],
    ['водонепроницаемые', 'suv o‘tkazmaydigan'], ['дышащие', 'nafas oluvchi'],
    ['мех', 'mo‘yna'], ['шерсть', 'jun'], ['ремень', 'kamar'], ['сумка', 'sumka'], ['кошелек', 'hamyon']
  ],
  en: [
    ['натуральная телячья кожа', 'genuine calfskin leather'],
    ['натуральная кожа', 'genuine leather'],
    ['лакированная кожа', 'patent leather'],
    ['экокожа', 'eco-leather'],
    ['анатомическая стелька', 'anatomical insole'],
    ['ортопедическая стелька', 'orthopedic insole'],
    ['ручная работа', 'handcrafted'],
    ['мужские', 'Men’s'], ['мужская', 'Men’s'], ['мужской', 'Men’s'],
    ['женские', 'Women’s'], ['женская', 'Women’s'], ['женский', 'Women’s'],
    ['замша', 'suede'], ['нубук', 'nubuck'], ['подошва', 'outsole'], ['стелька', 'insole'], ['колодка', 'shoe last'],
    ['туфли', 'dress shoes'], ['мокасины', 'moccasins'], ['слипоны', 'slip-ons'],
    ['лоферы', 'loafers'], ['оксфорды', 'oxfords'], ['кроссовки', 'sneakers'],
    ['ботинки', 'boots'], ['сапоги', 'high boots'], ['тапочки', 'slippers'],
    ['демисезонные', 'all-season'], ['зимние', 'winter'], ['летние', 'summer']
  ]
};

function isBadTranslation(str) {
  if (!str || typeof str !== 'string') return true;
  const up = str.toUpperCase();
  return up.includes('MYMEMORY WARNING') ||
    up.includes('YOU USED ALL AVAILABLE FREE') ||
    up.includes('QUERY LENGTH LIMIT') ||
    up.includes('PLEASE SELECT TWO DISTINCT');
}

function applyShoeDictionary(text, targetLang) {
  const rules = SHOE_DICT[targetLang];
  if (!rules || !text) return text;
  let out = text;
  for (const [ruTerm, trTerm] of rules) {
    const re = new RegExp('(^|[\\s,.;:!?()\\-/"«»])' + ruTerm + '(?=$|[\\s,.;:!?()\\-/"«»])', 'gi');
    out = out.replace(re, (m, p1) => p1 + trTerm);
  }
  return out;
}

async function translateChunkFrom(chunk, sourceLang, targetLang) {
  if (!chunk || !chunk.trim() || sourceLang === targetLang) return chunk;
  const sl = sourceLang || 'auto';

  try {
    const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${targetLang}&dt=t&q=${encodeURIComponent(chunk)}`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.[0])) {
        const out = data[0].map(x => x?.[0] || '').join('');
        if (!isBadTranslation(out)) return out;
      }
    }
  } catch (_) {}

  try {
    const res = await fetch(`https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${sl}&tl=${targetLang}&q=${encodeURIComponent(chunk)}`);
    if (res.ok) {
      const data = await res.json();
      let out = '';
      if (Array.isArray(data)) {
        if (typeof data[0] === 'string') out = data[0];
        else if (Array.isArray(data[0]) && typeof data[0][0] === 'string') out = data[0][0];
      }
      if (!isBadTranslation(out)) return out;
    }
  } catch (_) {}

  for (const host of ['https://lingva.ml', 'https://lingva.thedaviddelta.com']) {
    try {
      const res = await fetch(`${host}/api/v1/${sl}/${targetLang}/${encodeURIComponent(chunk)}`);
      if (res.ok) {
        const data = await res.json();
        if (data?.translation && !isBadTranslation(data.translation)) return data.translation;
      }
    } catch (_) {}
  }

  try {
    if (chunk.length <= 480 && sl !== 'auto') {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunk)}&langpair=${sl}|${targetLang}`);
      if (res.ok) {
        const data = await res.json();
        const txt = data?.responseData?.translatedText;
        if (data?.responseStatus === 200 && txt && !isBadTranslation(txt)) return txt;
      }
    }
  } catch (_) {}

  return null;
}

async function translateChunk(chunk, targetLang) {
  return translateChunkFrom(chunk, 'auto', targetLang);
}

async function translateSmart(text, sourceLang, targetLang) {
  if (!text || !text.trim() || sourceLang === targetLang) return text;
  const preText = sourceLang === 'ru' ? applyShoeDictionary(text, targetLang) : text;
  const lines = preText.split('\n');
  const chunks = [];
  let current = '';
  for (const line of lines) {
    if ((current + '\n' + line).length > 420 && current) {
      chunks.push(current);
      current = line;
    } else {
      current = current ? (current + '\n' + line) : line;
    }
  }
  if (current) chunks.push(current);
  const out = [];
  for (const ch of chunks) {
    const res = await translateChunkFrom(ch, sourceLang, targetLang);
    out.push(res !== null ? res : ch);
  }
  return out.join('\n');
}

async function translateText(text, targetLang) {
  return translateSmart(text, 'ru', targetLang);
}

async function autoTranslateTriplet(idRu, idUz, idEn) {
  const elRu = document.getElementById(idRu);
  const elUz = document.getElementById(idUz);
  const elEn = document.getElementById(idEn);
  if (!elRu || !elUz || !elEn) return false;

  const vRu = elRu.value.trim();
  const vUz = elUz.value.trim();
  const vEn = elEn.value.trim();

  let srcLang = null;
  let srcText = '';
  if (state.lang === 'uz' && vUz) { srcLang = 'uz'; srcText = vUz; }
  else if (state.lang === 'en' && vEn) { srcLang = 'en'; srcText = vEn; }
  else if (state.lang === 'ru' && vRu) { srcLang = 'ru'; srcText = vRu; }
  else if (vUz) { srcLang = 'uz'; srcText = vUz; }
  else if (vRu) { srcLang = 'ru'; srcText = vRu; }
  else if (vEn) { srcLang = 'en'; srcText = vEn; }
  else return false;

  const tasks = [];
  if (srcLang !== 'ru' && !vRu) tasks.push(translateSmart(srcText, srcLang, 'ru').then(r => { if (r) elRu.value = r; }));
  if (srcLang !== 'uz' && !vUz) tasks.push(translateSmart(srcText, srcLang, 'uz').then(r => { if (r) elUz.value = r; }));
  if (srcLang !== 'en' && !vEn) tasks.push(translateSmart(srcText, srcLang, 'en').then(r => { if (r) elEn.value = r; }));

  if (tasks.length === 0) {
    if (srcLang !== 'ru') tasks.push(translateSmart(srcText, srcLang, 'ru').then(r => { if (r) elRu.value = r; }));
    if (srcLang !== 'uz') tasks.push(translateSmart(srcText, srcLang, 'uz').then(r => { if (r) elUz.value = r; }));
    if (srcLang !== 'en') tasks.push(translateSmart(srcText, srcLang, 'en').then(r => { if (r) elEn.value = r; }));
  }
  await Promise.all(tasks);
  return true;
}

// ================= 6. MEDIA, COMPRESSION & STORAGE HELPERS =================
const bannerBlobCache = {};

function compressImageFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const MAX = 1200;
        let w = img.width;
        let h = img.height;
        if (w > MAX || h > MAX) {
          if (w > h) { h = Math.round(h * (MAX / w)); w = MAX; }
          else { w = Math.round(w * (MAX / h)); h = MAX; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        canvas.toBlob((blob) => resolve(blob || file), 'image/webp', 0.85);
      };
      img.onerror = () => resolve(file);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function extractStoragePath(url) {
  if (!url) return null;
  const marker = `/object/public/${STORAGE_BUCKET}/`;
  const idx = url.indexOf(marker);
  return idx > -1 ? decodeURIComponent(url.slice(idx + marker.length)) : null;
}

async function deleteMediaFromStorage(mediaList) {
  const paths = (Array.isArray(mediaList) ? mediaList : [])
    .map(m => extractStoragePath(typeof m === 'string' ? m : m?.url))
    .filter(Boolean);
  if (paths.length > 0) {
    try {
      await db.storage.from(STORAGE_BUCKET).remove(paths);
    } catch (e) {
      console.error('Storage cleanup:', e);
    }
  }
}

function inspectBytesMime(uint8) {
  const b = uint8;
  if (!b || b.length < 12) return { ext: 'jpg', mime: 'image/jpeg', isVideo: false };
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return { ext: 'gif', mime: 'image/gif', isVideo: false };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return { ext: 'png', mime: 'image/png', isVideo: false };
  if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return { ext: 'jpg', mime: 'image/jpeg', isVideo: false };
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return { ext: 'webp', mime: 'image/webp', isVideo: false };
  if (b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) return { ext: 'mp4', mime: 'video/mp4', isVideo: true };
  if (b[0] === 0x1A && b[1] === 0x45 && b[2] === 0xDF && b[3] === 0xA3) return { ext: 'webm', mime: 'video/webm', isVideo: true };
  return { ext: 'mp4', mime: 'video/mp4', isVideo: true };
}

async function detectRealMediaFormat(file) {
  try {
    const buf = await file.slice(0, 16).arrayBuffer();
    return inspectBytesMime(new Uint8Array(buf));
  } catch (_) {
    return { ext: 'gif', mime: 'image/gif', isVideo: false };
  }
}

async function healBannerElement(el, rawUrl) {
  const url = rawUrl || el?.getAttribute('data-banner-url') || el?.getAttribute('src');
  if (!el || !url || el.dataset.healed === '1') return;
  el.dataset.healed = '1';
  try {
    let info = bannerBlobCache[url];
    if (!info) {
      const resp = await fetch(url);
      if (!resp.ok) return;
      const ab = await resp.arrayBuffer();
      const fmt = inspectBytesMime(new Uint8Array(ab.slice(0, 16)));
      const blob = new Blob([ab], { type: fmt.mime });
      info = { blobUrl: URL.createObjectURL(blob), isVideo: fmt.isVideo, mime: fmt.mime };
      bannerBlobCache[url] = info;
    }
    if (info.isVideo) {
      const v = document.createElement('video');
      v.src = info.blobUrl;
      v.autoplay = true;
      v.loop = true;
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.setAttribute('autoplay', '');
      v.setAttribute('loop', '');
      v.style.cssText = el.style.cssText || 'width:100%;height:auto;object-fit:contain;display:block;border-radius:16px;';
      el.replaceWith(v);
      v.muted = true;
      v.play().catch(() => {});
    } else if (el.tagName === 'IMG') {
      el.src = info.blobUrl;
    } else {
      const img = document.createElement('img');
      img.src = info.blobUrl;
      img.style.cssText = el.style.cssText || 'width:100%;height:auto;object-fit:contain;display:block;border-radius:16px;';
      el.replaceWith(img);
    }
  } catch (e) {
    console.warn('Banner heal fallback:', e);
  }
}

function renderSmartBannerMedia(url, altText, customStyle) {
  const cu = escapeHtml(url || '');
  const ca = escapeHtml(altText || '');
  const st = customStyle ? `style="${customStyle}"` : '';
  if (/\.(mp4|webm|mov)(\?|$)/i.test(String(url || ''))) {
    return `<video src="${cu}" data-banner-url="${cu}" ${st} autoplay loop muted playsinline webkit-playsinline preload="auto" onloadeddata="this.muted=true;this.play().catch(()=>{})" onerror="healBannerElement(this)"></video>`;
  }
  return `<img src="${cu}" data-banner-url="${cu}" alt="${ca}" ${st} onerror="healBannerElement(this)" onload="if(this.naturalWidth===0)healBannerElement(this)" />`;
}

// ================= 7. STOREFRONT DATA & VARIANT SYNC =================
function syncVariantsFromProductsJson() {
  const freshColors = [];
  const freshVariants = [];
  (state.allProducts || []).forEach(p => {
    const cols = (Array.isArray(p.colors) && p.colors.length > 0)
      ? p.colors
      : [{ id: 'col_' + p.id + '_0', hex: '#111111', ru: 'Основной', uz: 'Asosiy', en: 'Default', in_stock: true }];
    cols.forEach((c, cIdx) => {
      const colId = c.id || ('col_' + p.id + '_' + cIdx);
      const szArr = (Array.isArray(c.sizes) && c.sizes.length > 0)
        ? c.sizes
        : (Array.isArray(p.sizes) ? p.sizes.map(s => ({ size: String(s), qty: c.in_stock === false ? 0 : 5, initial_qty: 5, sold_qty: 0 })) : []);
      const colTotalQty = szArr.reduce((sum, x) => {
        const qVal = (x.qty !== undefined && x.qty !== null) ? Number(x.qty) : Number(x.physical_qty ?? 0);
        return sum + Math.max(0, isNaN(qVal) ? 0 : qVal);
      }, 0);
      freshColors.push({
        id: colId,
        product_id: p.id,
        name_ru: c.ru || c.name || 'Цвет',
        name_uz: c.uz || c.ru || 'Rang',
        name_en: c.en || c.ru || 'Color',
        hex_code: c.hex || '#111111',
        gallery: Array.isArray(c.gallery) ? c.gallery : [],
        marketing_low_stock: !!c.marketing_low_stock,
        is_active: szArr.length > 0 ? colTotalQty > 0 : (c.in_stock !== false)
      });
      szArr.forEach((sObj, sIdx) => {
        const rawQ = (sObj.qty !== undefined && sObj.qty !== null) ? Number(sObj.qty) : Number(sObj.physical_qty ?? 0);
        const q = Math.max(0, isNaN(rawQ) ? 0 : rawQ);
        const rawInit = (sObj.initial_qty !== undefined && sObj.initial_qty !== null) ? Number(sObj.initial_qty) : q;
        const initQ = Math.max(q, isNaN(rawInit) ? q : rawInit);
        const soldQ = Math.max(0, Number(sObj.sold_qty ?? 0));
        freshVariants.push({
          id: sObj.variant_id || ('var_' + p.id + '_' + cIdx + '_' + sIdx),
          product_id: p.id,
          color_id: colId,
          size: String(sObj.size),
          initial_qty: initQ,
          physical_qty: q,
          reserved_qty: 0,
          sold_qty: soldQ,
          marketing_low_stock: !!sObj.marketing_low_stock
        });
      });
    });
  });
  state.productColors = freshColors;
  state.productVariants = freshVariants;
}

async function fetchStorefrontData() {
  try {
    const [catRes, prodRes, banRes, setRes, colRes, varRes] = await Promise.all([
      db.from('categories').select('*').order('sort_order', { ascending: true }),
      db.from('products').select('*').order('created_at', { ascending: false }),
      db.from('banners').select('*').order('created_at', { ascending: false }),
      db.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      db.from('product_colors').select('*'),
      db.from('product_variants').select('*')
    ]);

    if (catRes.data) state.categories = catRes.data;
    if (prodRes.data) {
      state.allProducts = prodRes.data;
      state.products = prodRes.data.filter(p => p.is_active !== false);
    }
    if (banRes.data) {
      state.allBanners = banRes.data;
      state.banners = banRes.data.filter(b => b.is_active !== false);
    }
    if (setRes.data) {
      state.settings = { ...state.settings, ...setRes.data };
    }
    if (colRes.data) state.productColors = colRes.data;
    if (varRes.data) state.productVariants = varRes.data;
    syncVariantsFromProductsJson();
    applyEffectiveDesign();
  } catch (err) {
    console.error('Supabase fetch error:', err);
  }
}

function getSourceProducts() {
  if (state.products.length > 0) return state.products;
  if (state.demoMode) return DEMO_PRODUCTS;
  return [];
}

function getProductCatIds(p) {
  if (!p) return [];
  const ids = Array.isArray(p.category_ids) && p.category_ids.length > 0
    ? [...p.category_ids]
    : (p.category_id ? [p.category_id] : []);
  return ids.filter(Boolean);
}

function getCategoryLabel(p) {
  if (!p) return 'CABANI';
  if (typeof p === 'string') {
    const c = state.categories.find(x => x.id === p);
    return c ? getLoc(c, 'name') : 'CABANI';
  }
  const ids = getProductCatIds(p);
  const names = ids.map(id => {
    const c = state.categories.find(x => x.id === id);
    return c ? getLoc(c, 'name') : null;
  }).filter(Boolean);
  if (names.length > 0) return names.join(' • ');
  return state.lang === 'en'
    ? (p._demoCatNameEn || 'CABANI')
    : state.lang === 'uz'
    ? (p._demoCatNameUz || 'CABANI')
    : (p._demoCatNameRu || 'CABANI');
}

function getProductColorsFor(p) {
  if (!p) return [];
  const dbCols = state.productColors.filter(c => c.product_id === p.id);
  if (dbCols.length > 0) {
    return dbCols.map(c => ({
      id: c.id,
      hex: c.hex_code || c.hex || '#111111',
      ru: c.name_ru || c.name_uz || '',
      uz: c.name_uz || c.name_ru || '',
      en: c.name_en || c.name_ru || '',
      gallery: Array.isArray(c.gallery) ? c.gallery : [],
      marketing_low_stock: !!c.marketing_low_stock,
      in_stock: c.is_active !== false
    }));
  }
  return Array.isArray(p.colors) ? p.colors : [];
}

function getVariantsFor(productId, colorId) {
  const vars = state.productVariants.filter(v => v.product_id === productId);
  if (colorId) {
    const byCol = vars.filter(v => v.color_id === colorId);
    if (byCol.length > 0) return byCol;
  }
  return vars;
}

function getProductTotalAvailable(p) {
  const vars = state.productVariants.filter(v => v.product_id === p.id);
  if (vars.length === 0) return null;
  return vars.reduce((sum, v) => sum + Math.max(0, (Number(v.physical_qty) || 0) - (Number(v.reserved_qty) || 0)), 0);
}

function getLowStockInfo(p, colorId = null, sizeVal = null) {
  const mode = p.low_stock_mode || (p.low_stock ? 'manual' : 'auto_countdown');
  const limit = Math.max(1, Number(p.low_stock_threshold) || 10);
  const cols = getProductColorsFor(p);
  const vars = getVariantsFor(p.id, colorId);

  let qty = null;
  if (vars.length > 0) {
    if (sizeVal) {
      const m = vars.find(v => String(v.size) === String(sizeVal));
      qty = m ? Math.max(0, (Number(m.physical_qty) || 0) - (Number(m.reserved_qty) || 0)) : 0;
    } else {
      qty = vars.reduce((s, v) => s + Math.max(0, (Number(v.physical_qty) || 0) - (Number(v.reserved_qty) || 0)), 0);
    }
    if (qty <= 0) return { show: false, outOfStock: true };
  }

  const activeCol = colorId ? cols.find(c => c.id === colorId) : null;
  const activeVar = (vars.length > 0 && sizeVal) ? vars.find(v => String(v.size) === String(sizeVal)) : null;
  const anyColorMarketing = cols.some(c => c.marketing_low_stock);
  const anySizeMarketing = state.productVariants.some(v => v.product_id === p.id && v.marketing_low_stock);

  const isMarketing = (mode === 'manual') ||
    (activeCol && activeCol.marketing_low_stock) ||
    (activeVar && activeVar.marketing_low_stock) ||
    (!colorId && !sizeVal && (anyColorMarketing || anySizeMarketing));

  if (qty !== null && qty <= limit) {
    if (mode === 'auto_countdown' || mode === 'countdown_10') {
      return { show: true, text: I18N[state.lang].onlyLeft(qty) };
    }
    return { show: true, text: t('lowStock') };
  }
  if (isMarketing) return { show: true, text: t('lowStock') };
  return { show: false };
}

// ================= 8. BRAND DESIGN SYSTEM, THEME, LANGUAGE & LINKS =================
const LS_DESIGN = 'cabani_design_template';
const LS_HEADER = 'cabani_header_bg';

function lPick(obj) {
  return obj[state.lang] || obj.ru || obj.uz || obj.en || '';
}

function normDesign(id) {
  return DESIGN_TEMPLATES.some(x => x.id === id) ? id : 'signature';
}

function normHeader(hex) {
  const u = String(hex || '').trim().toUpperCase();
  const f = HEADER_PRESETS.find(h => h.hex.toUpperCase() === u);
  return f ? f.hex : '#092240';
}

function hdrTone(hex) {
  return HEADER_PRESETS.find(h => h.hex.toUpperCase() === normHeader(hex).toUpperCase())?.tone || 'dark';
}

function tplMeta(id) {
  return DESIGN_TEMPLATES.find(x => x.id === normDesign(id)) || DESIGN_TEMPLATES[0];
}

function normRadius(r) {
  return RADIUS_PRESETS.some(x => x.id === r) ? r : 'classic';
}

function hexToSoftRgba(hex, alpha) {
  const clean = String(hex || '').replace('#', '');
  if (clean.length !== 6) return 'rgba(176, 138, 62, 0.14)';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getStoreDefDesign() {
  return normDesign(state.settings.design_template || 'navy_white');
}

function getStoreDefHeader() {
  return normHeader(state.settings.header_bg || tplMeta(getStoreDefDesign()).defaultHeader);
}

function getStoreDefAccent() {
  return state.settings.accent_color || 'auto';
}

function getStoreDefRadius() {
  return normRadius(state.settings.card_radius || 'classic');
}

function applyBrandDesign(designId, headerBg, accentColor, cardRadius, persistLocal = false) {
  const tpl = tplMeta(designId);
  const hdr = normHeader(headerBg || tpl.defaultHeader);
  const tone = hdrTone(hdr);
  const acc = accentColor || 'auto';
  const rad = normRadius(cardRadius || 'classic');

  dState.activeDesign = tpl.id;
  dState.activeHeader = hdr;
  dState.activeAccent = acc;
  dState.activeRadius = rad;

  const root = document.documentElement;
  root.setAttribute('data-design', tpl.id);
  root.setAttribute('data-header-bg', hdr);
  root.setAttribute('data-header-tone', tone);
  root.setAttribute('data-card-radius', rad);
  root.setAttribute('data-theme', tpl.isDark ? 'dark' : 'light');

  if (acc && acc !== 'auto' && /^#[0-9A-Fa-f]{6}$/.test(acc)) {
    root.style.setProperty('--accent-gold', acc);
    root.style.setProperty('--accent-gold-soft', hexToSoftRgba(acc, 0.15));
  } else {
    root.style.removeProperty('--accent-gold');
    root.style.removeProperty('--accent-gold-soft');
  }

  state.theme = tpl.isDark ? 'dark' : 'light';
  document.getElementById('themeLightBtn')?.classList.toggle('active', !tpl.isDark);
  document.getElementById('themeDarkBtn')?.classList.toggle('active', tpl.isDark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', hdr);

  if (persistLocal) {
    localStorage.setItem(LS_DESIGN, tpl.id);
    localStorage.setItem(LS_HEADER, hdr);
    localStorage.setItem('cabani_theme', tpl.isDark ? 'dark' : 'light');
  }
}

function applyEffectiveDesign() {
  const lsD = localStorage.getItem(LS_DESIGN);
  const lsH = localStorage.getItem(LS_HEADER);
  const lsT = localStorage.getItem('cabani_theme');
  if (lsD) {
    applyBrandDesign(normDesign(lsD), lsH ? normHeader(lsH) : getStoreDefHeader(), getStoreDefAccent(), getStoreDefRadius(), false);
  } else if (lsT === 'dark' || lsT === 'light') {
    setTheme(lsT, false);
  } else {
    applyBrandDesign(getStoreDefDesign(), getStoreDefHeader(), getStoreDefAccent(), getStoreDefRadius(), false);
  }
}

function setTheme(theme, save = true) {
  const isDark = theme === 'dark';
  const storeDef = tplMeta(getStoreDefDesign());
  const tplId = isDark
    ? (storeDef.isDark ? storeDef.id : 'navy')
    : (!storeDef.isDark ? storeDef.id : 'navy_white');
  const hdr = isDark ? '#092240' : getStoreDefHeader();
  applyBrandDesign(tplId, hdr, getStoreDefAccent(), getStoreDefRadius(), save);
}

function toggleLangMenu(e) {
  if (e) e.stopPropagation();
  document.getElementById('langDropdown')?.classList.toggle('open');
}

function applyLanguageUI() {
  document.documentElement.lang = state.lang;
  ['ru', 'uz', 'en'].forEach(l => {
    const cap = l[0].toUpperCase() + l.slice(1);
    document.getElementById(`lang${cap}Btn`)?.classList.toggle('active', state.lang === l);
    document.getElementById(`admLang${cap}Btn`)?.classList.toggle('active', state.lang === l);
  });
  const lbl = document.getElementById('langCurrentLabel');
  if (lbl) lbl.textContent = (state.lang || 'ru').toUpperCase();
  document.getElementById('langDropdown')?.classList.remove('open');

  const searchInp = document.getElementById('searchInput');
  if (searchInp) searchInp.placeholder = t('searchPlaceholder');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') el.textContent = val;
  });
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem('cabani_lang', lang);
  applyLanguageUI();
  renderPromoBanner();
  renderHeroSlider();
  renderCategories();
  renderPersonalBar();
  renderProducts();
  renderRecentlyViewed();
  renderCabaniSizeChart();
  updateCartBadges();

  if (state.activeDetailProduct) renderProductDetailContent();
  if (document.getElementById('cabaniCartModal')?.classList.contains('open')) renderCabaniCartModal();
  if (document.getElementById('cabaniCheckoutModal')?.classList.contains('open')) renderCheckoutModalBody();
  if (document.getElementById('cabaniCustomerChatModal')?.classList.contains('open')) {
    refreshCustomerChatHeaderTexts();
    loadCustomerChatMessages();
  }

  if (document.getElementById('adminPanel')?.classList.contains('open')) {
    if (typeof window.renderAllAdminViews === 'function') window.renderAllAdminViews();
    if (typeof window.renderWarehouseAll === 'function') window.renderWarehouseAll();
    if (typeof window.renderManagedAdmins === 'function') window.renderManagedAdmins();
    if (typeof window.applyExactAdminLocalization === 'function') window.applyExactAdminLocalization();
    if (typeof window.localizeChatAndBannerV28 === 'function') window.localizeChatAndBannerV28();
    if (document.getElementById('adm-tab-chat')?.classList.contains('active')) {
      if (typeof window.loadAdminChatThreads === 'function') window.loadAdminChatThreads(true);
      if (state.adminActiveThreadId && typeof window.openAdminChatThread === 'function') window.openAdminChatThread(state.adminActiveThreadId);
    }
  }
}

function formatWhatsAppUrl(raw) {
  const v = String(raw || '').trim();
  if (!v) return 'https://wa.me/998973955515';
  if (v.startsWith('http://') || v.startsWith('https://')) return v;
  const digits = v.replace(/\D/g, '');
  if (digits.length >= 9) return `https://wa.me/${digits}`;
  return `https://wa.me/${v.replace(/^@+/, '')}`;
}

function ensureWhatsAppAlwaysVisible() {
  const rawWa = state.settings?.whatsapp_url || localStorage.getItem('cabani_wa_url') || '+998973955515';
  if (state.settings?.whatsapp_url) localStorage.setItem('cabani_wa_url', state.settings.whatsapp_url);
  const href = formatWhatsAppUrl(rawWa);

  const waBtn = document.getElementById('socialWaLink');
  if (waBtn) {
    waBtn.href = href;
    waBtn.style.setProperty('display', 'flex', 'important');
  }
  const fWa = document.getElementById('footerWaLink');
  if (fWa) {
    fWa.href = href;
    fWa.style.setProperty('display', 'inline-flex', 'important');
  }
}

function applySiteSettingsLinks() {
  const adminTg = (state.settings.admin_telegram || 'cabanishoesuz').replace(/^@+/, '').trim() || 'cabanishoesuz';
  let channelTg = (state.settings.channel_telegram || 'https://t.me/cabanishoesuz').trim();
  if (!channelTg.startsWith('http')) channelTg = 'https://t.me/' + channelTg.replace(/^@+/, '');
  let igUrl = (state.settings.instagram_url || 'https://instagram.com/cabanishoes.uz').trim();
  if (!igUrl.startsWith('http')) igUrl = 'https://instagram.com/' + igUrl.replace(/^@+/, '');

  const setHref = (id, url) => { const el = document.getElementById(id); if (el) el.href = url; };
  setHref('contactAdminLink', `https://t.me/${adminTg}`);
  setHref('socialTgLink', channelTg);
  setHref('floatingTgBtn', channelTg);
  setHref('socialIgLink', igUrl);
  setHref('footerTgLink', channelTg);
  setHref('footerIgLink', igUrl);
  ensureWhatsAppAlwaysVisible();
}

// ================= 9. SECRET 3x-TAP TRIGGER & STRICT ADMIN AUTH =================
let brandTapCount = 0;
let brandTapTimer = null;

function handleBrandTap(allowHomeReset = false) {
  brandTapCount++;
  clearTimeout(brandTapTimer);
  if (brandTapCount >= 3) {
    brandTapCount = 0;
    openAdminLoginModal();
    return;
  }
  brandTapTimer = setTimeout(() => {
    if (brandTapCount === 1 && allowHomeReset) resetAllToHome();
    brandTapCount = 0;
  }, 850);
}

function clearAdminState() {
  state.adminLoggedIn = false;
  state.adminUser = null;
  state.adminRole = null;
  state.currentAdminName = 'Admin';
}

async function hydrateAdminProfile(user) {
  if (!user || !user.id) {
    clearAdminState();
    return false;
  }
  let row = null;
  try {
    const res = await db
      .from('admin_users')
      .select('user_id, email, role, full_name, is_active')
      .eq('user_id', user.id)
      .maybeSingle();
    if (!res.error && res.data) {
      if (res.data.is_active !== true) {
        clearAdminState();
        return false;
      }
      row = res.data;
    }
  } catch (_) {}

  if (!row) {
    try {
      const r = await db.rpc('get_my_admin_profile');
      if (!r.error && r.data && r.data.ok === true && r.data.is_active === true && (r.data.role === 'owner' || r.data.role === 'manager')) {
        row = {
          user_id: user.id,
          email: r.data.email || user.email,
          role: r.data.role,
          full_name: r.data.full_name,
          is_active: true
        };
      }
    } catch (_) {}
  }

  if (!row || row.is_active !== true || (row.role !== 'owner' && row.role !== 'manager')) {
    clearAdminState();
    return false;
  }

  state.adminLoggedIn = true;
  state.adminUser = user;
  state.adminRole = row.role;
  state.currentAdminName = row.full_name || (row.email || user.email || 'Admin').split('@')[0];
  return true;
}

async function restoreAdminSession() {
  try {
    const { data } = await db.auth.getSession();
    if (data?.session?.user) {
      const ok = await hydrateAdminProfile(data.session.user);
      if (!ok) {
        await db.auth.signOut().catch(() => {});
        clearAdminState();
      }
    } else {
      clearAdminState();
    }
  } catch (err) {
    console.error('Session restore error:', err);
    clearAdminState();
  }
}

function openAdminLoginModal() {
  closeAllOverlays();
  if (state.adminLoggedIn && typeof window.openAdminPanel === 'function') {
    window.openAdminPanel();
    return;
  }
  const saved = JSON.parse(localStorage.getItem('cabani_saved_admin') || 'null');
  const loginInp = document.getElementById('adminLoginInput');
  const passInp = document.getElementById('adminPassInput');
  const remInp = document.getElementById('adminRememberMe');
  if (loginInp) loginInp.value = saved ? saved.login : '';
  if (passInp) passInp.value = '';
  if (remInp) remInp.checked = true;
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('adminLoginModal')?.classList.add('open');
  setTimeout(() => loginInp?.focus(), 180);
}

async function attemptAdminLogin() {
  const rawLogin = (document.getElementById('adminLoginInput')?.value || '').trim();
  const pass = (document.getElementById('adminPassInput')?.value || '').trim();
  const remember = !!document.getElementById('adminRememberMe')?.checked;
  if (!rawLogin || !pass) {
    showToast(t('wrongCreds'));
    return;
  }

  const email = rawLogin.includes('@') ? rawLogin.toLowerCase() : `${rawLogin.toLowerCase()}@cabani.local`;
  showToast('⏳ Tekshirilmoqda...');
  try {
    const { data, error } = await db.auth.signInWithPassword({ email, password: pass });
    if (error || !data?.user) {
      showToast(t('wrongCreds'));
      return;
    }
    const ok = await hydrateAdminProfile(data.user);
    if (!ok) {
      await db.auth.signOut().catch(() => {});
      clearAdminState();
      showToast('⛔ Bu akkaunt faol adminlar (admin_users) ro‘yxatida topilmadi');
      return;
    }
    if (remember) localStorage.setItem('cabani_saved_admin', JSON.stringify({ login: rawLogin }));
    else localStorage.removeItem('cabani_saved_admin');
    const passInp = document.getElementById('adminPassInput');
    if (passInp) passInp.value = '';
    closeAllOverlays();
    if (typeof window.openAdminPanel === 'function') window.openAdminPanel();
  } catch (_) {
    showToast(t('wrongCreds'));
  }
}

// ================= 10. SMART PROMO BANNER & HERO SLIDER (10 EFFECTS) =================
function renderPromoBanner() {
  const wrap = document.getElementById('promoBannerWrap');
  const bannerEl = document.getElementById('promoBanner');
  const textEl = document.getElementById('promoBannerText');
  const dotsEl = document.getElementById('promoDots');
  if (!wrap || !bannerEl || !textEl || !dotsEl) return;
  if (state.bannerTimer) clearInterval(state.bannerTimer);

  const list = state.banners.filter(b => !b.image_url);
  if (state.bannerDismissed || list.length === 0) {
    wrap.classList.remove('active');
    return;
  }
  wrap.classList.add('active');
  if (state.bannerIndex >= list.length) state.bannerIndex = 0;

  const updateSlide = () => {
    const item = list[state.bannerIndex];
    if (!item) return;
    bannerEl.style.backgroundColor = item.bg_color || '#0B192C';
    textEl.textContent = getLoc(item, 'text');
    bannerEl.classList.toggle('single-glow', list.length === 1);
    dotsEl.innerHTML = list.length > 1
      ? list.map((_, idx) => `<span class="promo-dot ${idx === state.bannerIndex ? 'active' : ''}"></span>`).join('')
      : '';
  };

  updateSlide();
  if (list.length > 1) {
    state.bannerTimer = setInterval(() => {
      state.bannerIndex = (state.bannerIndex + 1) % list.length;
      updateSlide();
    }, 4500);
  }
}

function handleBannerClick() {
  const item = state.banners.filter(b => !b.image_url)[state.bannerIndex];
  if (!item) return;
  if (item.only_discounts && !item.target_category_id) {
    selectCategory('discounts');
  } else if (item.target_category_id) {
    state.filters.onlyDiscounts = !!item.only_discounts;
    selectCategory(item.target_category_id);
  }
  window.scrollTo({ top: 120, behavior: 'smooth' });
}

function dismissBanner(e) {
  if (e) e.stopPropagation();
  state.bannerDismissed = true;
  document.getElementById('promoBannerWrap')?.classList.remove('active');
}

function buildBannerEffectHtml(effectType) {
  if (!effectType || effectType === 'none' || ['ken_burns', 'pulse', 'gold_border', 'glow'].includes(effectType)) return '';
  if (effectType === 'gold_ray') {
    return '<div class="banner-fx-layer"><div class="fx-ray-bar"></div></div>';
  }
  if (effectType === 'snow') {
    const flakes = Array.from({ length: 14 }, (_, i) =>
      `<span class="fx-particle" style="left:${(i * 7 + 4) % 96}%;font-size:${10 + (i % 4) * 3}px;color:rgba(255,255,255,0.85);animation:fxFall ${4 + (i % 4)}s linear ${(i * 0.4) % 3}s infinite;">❄</span>`
    ).join('');
    return `<div class="banner-fx-layer">${flakes}</div>`;
  }
  if (effectType === 'sparkles') {
    const stars = Array.from({ length: 12 }, (_, i) =>
      `<span class="fx-particle" style="left:${(i * 9 + 5) % 92}%;top:${(i * 17 + 10) % 80}%;font-size:${11 + (i % 3) * 4}px;color:#FDE68A;animation:fxTwinkle ${1.8 + (i % 3) * 0.6}s ease-in-out ${(i * 0.3) % 2}s infinite;">✦</span>`
    ).join('');
    return `<div class="banner-fx-layer">${stars}</div>`;
  }
  if (effectType === 'rain') {
    const drops = Array.from({ length: 16 }, (_, i) =>
      `<span class="fx-particle" style="left:${(i * 6 + 3) % 96}%;width:1.5px;height:14px;background:rgba(186,230,253,0.7);animation:fxRain ${1.2 + (i % 3) * 0.3}s linear ${(i * 0.2) % 1.2}s infinite;"></span>`
    ).join('');
    return `<div class="banner-fx-layer">${drops}</div>`;
  }
  if (effectType === 'leaves') {
    const leaves = Array.from({ length: 10 }, (_, i) =>
      `<span class="fx-particle" style="left:${(i * 10 + 4) % 94}%;font-size:${12 + (i % 3) * 3}px;animation:fxFall ${5 + (i % 3)}s linear ${(i * 0.6) % 4}s infinite;">🍂</span>`
    ).join('');
    return `<div class="banner-fx-layer">${leaves}</div>`;
  }
  return '';
}

let heroAutoTimer = null;
function renderHeroSlider() {
  const wrap = document.getElementById('heroSliderWrap');
  const track = document.getElementById('heroTrack');
  const dots = document.getElementById('heroDots');
  if (heroAutoTimer) clearInterval(heroAutoTimer);
  const heroBanners = (state.banners || []).filter(b => b.image_url);
  if (!wrap || !track || !dots || heroBanners.length === 0) {
    if (wrap) wrap.classList.remove('active');
    return;
  }

  wrap.classList.add('active');
  track.innerHTML = heroBanners.map(b => {
    const txt = (getLoc(b, 'text') || '').trim();
    const tpl = b.template_style || 'hero_overlay';
    const mode = b.banner_mode || 'compact';
    const eff = b.effect_type || 'none';
    return `<div class="hero-slide ${txt ? 'tpl-' + escapeHtml(tpl) : ''} mode-${escapeHtml(mode)} eff-${escapeHtml(eff)}" onclick="handleHeroBannerClick('${b.id}')">
      ${renderSmartBannerMedia(b.image_url, txt)}
      ${buildBannerEffectHtml(eff)}
      ${txt ? `<div class="hero-caption" style="z-index:4;"><h3>${escapeHtml(txt)}</h3></div>` : ''}
    </div>`;
  }).join('');

  if (heroBanners.length > 1) {
    dots.className = 'uzum-indicators';
    dots.style.display = 'flex';
    dots.innerHTML = heroBanners.map((_, i) => `<span class="uzum-bar ${i === 0 ? 'active' : ''}" onclick="goToHeroSlide(${i})"></span>`).join('');
    if (state.settings.banner_autoplay !== false) {
      let idx = 0;
      heroAutoTimer = setInterval(() => {
        idx = (idx + 1) % heroBanners.length;
        if (track.clientWidth) track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
      }, 3000);
    }
  } else {
    dots.style.display = 'none';
    dots.innerHTML = '';
  }
}

function onHeroScroll() {
  const track = document.getElementById('heroTrack');
  const dots = document.getElementById('heroDots');
  if (!track || !dots || !track.clientWidth) return;
  const idx = Math.round(track.scrollLeft / track.clientWidth);
  [...dots.children].forEach((d, i) => d.classList.toggle('active', i === idx));
}

function goToHeroSlide(idx) {
  const track = document.getElementById('heroTrack');
  if (track && track.clientWidth) track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
}

function handleHeroBannerClick(id) {
  const item = state.banners.find(b => b.id === id);
  if (!item) return;
  if (item.only_discounts && !item.target_category_id) {
    selectCategory('discounts');
  } else if (item.target_category_id) {
    state.filters.onlyDiscounts = !!item.only_discounts;
    selectCategory(item.target_category_id);
  }
  document.getElementById('categoriesStrip')?.scrollIntoView({ behavior: 'smooth' });
}

// Expose Part 1 globals cleanly
Object.assign(window, {
  SUPABASE_URL, SUPABASE_KEY, STORAGE_BUCKET, db,
  ALL_SIZES, CHAT_REACTIONS, NINETY_DAYS_MS, SAMARKAND_BRANCHES,
  COLOR_PALETTE, SHOE_SPECS_CATALOG, SPEC_SVG_ICONS,
  SIZE_CHART_ROWS, SIZE_CALC_DATA, DESIGN_TEMPLATES,
  HEADER_PRESETS, ACCENT_PRESETS, RADIUS_PRESETS, DEMO_PRODUCTS,
  I18N, DEVICE_TOKEN, ActiveTimers, registerV31Interval,
  defaultWhConfig, state, dState,
  t, getLoc, getColorName, isNewProduct, formatPrice, escapeHtml,
  showToast, renderSkeleton, detectAutoSpecIcon,
  getRussianColorName, getExactColorPhotoUrl,
  SHOE_DICT, isBadTranslation, applyShoeDictionary,
  translateChunkFrom, translateChunk, translateSmart, translateText, autoTranslateTriplet,
  compressImageFile, extractStoragePath, deleteMediaFromStorage,
  inspectBytesMime, detectRealMediaFormat, healBannerElement, renderSmartBannerMedia,
  syncVariantsFromProductsJson, fetchStorefrontData, getSourceProducts,
  getProductCatIds, getCategoryLabel, getProductColorsFor, getVariantsFor,
  getProductTotalAvailable, getLowStockInfo,
  applyBrandDesign, applyEffectiveDesign, setTheme, toggleLangMenu,
  applyLanguageUI, setLanguage, formatWhatsAppUrl, ensureWhatsAppAlwaysVisible, applySiteSettingsLinks,
  handleBrandTap, clearAdminState, hydrateAdminProfile, restoreAdminSession,
  openAdminLoginModal, attemptAdminLogin,
  renderPromoBanner, handleBannerClick, dismissBanner,
  buildBannerEffectHtml, renderHeroSlider, onHeroScroll, goToHeroSlide, handleHeroBannerClick
});

// ============================================================================
// CABANI SHOES — 3_mijoz_client.js (2-QISM: Sections 11–20)
// Customer Storefront, Cart, Checkout, Reviews, In-App Chat, Lightbox & Init
// Continues directly from Part 1 (Sections 1–10)
// Developed by Dilmurod Xamroqulov (@dilmurod_tm)
// ============================================================================

// ================= 11. CATEGORIES, PERSONALIZATION, SEARCH & FILTERS =================
function renderCategories() {
  const strip = document.getElementById('categoriesStrip');
  if (!strip) return;
  const hasDiscounts = getSourceProducts().some(p => p.old_price && p.old_price > p.price);
  let html = `<button class="cat-pill ${state.activeCategory === 'all' ? 'active' : ''}" onclick="selectCategory('all')">${t('all')}</button>`;
  if (hasDiscounts) {
    html += `<button class="cat-pill discount-pill ${state.activeCategory === 'discounts' ? 'active' : ''}" onclick="selectCategory('discounts')">${t('discounts')}</button>`;
  }
  state.categories.forEach(c => {
    html += `<button class="cat-pill ${state.activeCategory === c.id ? 'active' : ''}" onclick="selectCategory('${c.id}')">${escapeHtml(getLoc(c, 'name'))}</button>`;
  });
  strip.innerHTML = html;
}

function selectCategory(id) {
  state.activeCategory = id;
  renderCategories();
  renderProducts();
}

function openPersonalModal() {
  closeAllOverlays();
  const sel = document.getElementById('prefCategorySelect');
  if (sel) {
    sel.innerHTML = `<option value="">${t('anyCategory')}</option>` +
      state.categories.map(c => `<option value="${c.id}">${escapeHtml(getLoc(c, 'name'))}</option>`).join('');
  }
  const p = state.personal || {};
  if (sel) sel.value = p.categoryId || '';
  const minEl = document.getElementById('prefSizeMin');
  const maxEl = document.getElementById('prefSizeMax');
  const sortEl = document.getElementById('prefSortSelect');
  if (minEl) minEl.value = p.sizeMin || '';
  if (maxEl) maxEl.value = p.sizeMax || '';
  if (sortEl) sortEl.value = p.sort || 'newest';

  const lbl = document.getElementById('prefColorLbl');
  const cSel = document.getElementById('prefColorSelect');
  if (lbl) {
    lbl.textContent = state.lang === 'uz'
      ? '🎨 Sevimli rang (ixtiyoriy)'
      : state.lang === 'en'
      ? '🎨 Preferred Color (optional)'
      : '🎨 Предпочитаемый цвет (необязательно)';
  }
  if (cSel) {
    const anyTxt = state.lang === 'uz' ? 'Barcha ranglar' : state.lang === 'en' ? 'Any color' : 'Любой цвет';
    cSel.innerHTML = `<option value="">${anyTxt}</option>` +
      COLOR_PALETTE.map(c => `<option value="${c.hex}">${escapeHtml(getColorName(c))}</option>`).join('');
    cSel.value = p.colorHex || '';
  }

  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('personalModal')?.classList.add('open');
}

function applyPersonalToFilters() {
  const p = state.personal;
  if (!p || !p.enabled) return;
  if (p.categoryId) state.activeCategory = p.categoryId;
  if (p.sort) state.filters.sort = p.sort;
  state.filters.colorHex = p.colorHex || null;
  if (p.sizeMin || p.sizeMax) {
    const min = parseInt(p.sizeMin || p.sizeMax, 10);
    const max = parseInt(p.sizeMax || p.sizeMin, 10);
    const lo = Math.min(min, max);
    const hi = Math.max(min, max);
    state.filters.sizes = ALL_SIZES.filter(s => s >= lo && s <= hi);
  }
}

function savePersonalization() {
  const categoryId = document.getElementById('prefCategorySelect')?.value || '';
  const sizeMin = document.getElementById('prefSizeMin')?.value || '';
  const sizeMax = document.getElementById('prefSizeMax')?.value || '';
  const sort = document.getElementById('prefSortSelect')?.value || 'newest';
  const colorHex = document.getElementById('prefColorSelect')?.value || '';

  state.personal = { enabled: true, categoryId, sizeMin, sizeMax, sort, colorHex };
  localStorage.setItem('cabani_personal', JSON.stringify(state.personal));
  applyPersonalToFilters();
  closeAllOverlays();
  renderCategories();
  renderPersonalBar();
  renderProducts();
  showToast(t('personalSaved'));
}

function disablePersonalization() {
  state.personal = { enabled: false };
  localStorage.removeItem('cabani_personal');
  state.activeCategory = 'all';
  state.filters = { sort: 'newest', sizes: [], priceMin: null, priceMax: null, onlyDiscounts: false, colorHex: null };
  closeAllOverlays();
  renderCategories();
  renderPersonalBar();
  renderProducts();
  showToast(t('personalDisabled'));
}

function renderPersonalBar() {
  const bar = document.getElementById('personalActiveBar');
  const sum = document.getElementById('personalSummaryText');
  if (!bar || !sum) return;
  if (!state.personal || !state.personal.enabled) {
    bar.classList.remove('active', 'show');
    return;
  }
  const parts = [];
  if (state.personal.categoryId) {
    const cat = state.categories.find(c => c.id === state.personal.categoryId);
    if (cat) parts.push(getLoc(cat, 'name'));
  }
  if (state.personal.sizeMin || state.personal.sizeMax) {
    parts.push(`${state.personal.sizeMin || state.personal.sizeMax}–${state.personal.sizeMax || state.personal.sizeMin}`);
  }
  if (state.personal.colorHex) {
    const cObj = COLOR_PALETTE.find(c => c.hex === state.personal.colorHex);
    if (cObj) parts.push('🎨 ' + getColorName(cObj));
  }
  const sortMap = {
    newest: t('sortNewest'),
    discount: t('sortDiscount'),
    price_asc: t('sortAsc'),
    price_desc: t('sortDesc')
  };
  parts.push(sortMap[state.personal.sort] || '');
  sum.textContent = `${t('personalActiveLabel')} ${parts.filter(Boolean).join(' • ')}`;
  bar.classList.add('active', 'show');
}

function buildFilterSizesGrid() {
  const el = document.getElementById('filterSizesGrid');
  if (!el) return;
  el.innerHTML = ALL_SIZES.map(s => `<button type="button" class="size-chip" data-size="${s}" onclick="toggleFilterSize(${s})">${s}</button>`).join('');
}

function openFilterModal() {
  closeAllOverlays();
  const sortEl = document.getElementById('filterSortSelect');
  const minEl = document.getElementById('filterPriceMin');
  const maxEl = document.getElementById('filterPriceMax');
  const discEl = document.getElementById('filterOnlyDiscounts');
  if (sortEl) sortEl.value = state.filters.sort;
  if (minEl) minEl.value = state.filters.priceMin || '';
  if (maxEl) maxEl.value = state.filters.priceMax || '';
  if (discEl) discEl.checked = !!state.filters.onlyDiscounts;
  document.querySelectorAll('#filterSizesGrid .size-chip').forEach(btn => {
    const sz = parseInt(btn.getAttribute('data-size'), 10);
    btn.classList.toggle('active', state.filters.sizes.includes(sz));
  });
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('filterModal')?.classList.add('open');
}

function toggleFilterSize(sz) {
  const idx = state.filters.sizes.indexOf(sz);
  if (idx >= 0) state.filters.sizes.splice(idx, 1);
  else state.filters.sizes.push(sz);
  document.querySelectorAll('#filterSizesGrid .size-chip').forEach(btn => {
    const bSz = parseInt(btn.getAttribute('data-size'), 10);
    btn.classList.toggle('active', state.filters.sizes.includes(bSz));
  });
}

function applyFilters() {
  state.filters.sort = document.getElementById('filterSortSelect')?.value || 'newest';
  const minV = document.getElementById('filterPriceMin')?.value;
  const maxV = document.getElementById('filterPriceMax')?.value;
  state.filters.priceMin = minV ? parseInt(minV, 10) : null;
  state.filters.priceMax = maxV ? parseInt(maxV, 10) : null;
  state.filters.onlyDiscounts = !!document.getElementById('filterOnlyDiscounts')?.checked;
  closeAllOverlays();
  renderProducts();
}

function resetFilters() {
  state.filters = { sort: 'newest', sizes: [], priceMin: null, priceMax: null, onlyDiscounts: false, colorHex: null };
  state.activeCategory = 'all';
  state.searchQuery = '';
  const searchInp = document.getElementById('searchInput');
  if (searchInp) searchInp.value = '';
  document.getElementById('searchClearBtn')?.classList.remove('visible', 'show');
  closeAllOverlays();
  renderCategories();
  renderProducts();
}

function toggleSearch() {
  const drawer = document.getElementById('searchDrawer');
  if (!drawer) return;
  const open = drawer.classList.toggle('open');
  if (open) setTimeout(() => document.getElementById('searchInput')?.focus(), 100);
}

function onSearchInput(val) {
  state.searchQuery = val.trim().toLowerCase();
  const clearBtn = document.getElementById('searchClearBtn');
  if (clearBtn) {
    clearBtn.classList.toggle('visible', val.length > 0);
    clearBtn.classList.toggle('show', val.length > 0);
  }
  renderProducts();
}

function clearSearch() {
  const inp = document.getElementById('searchInput');
  if (inp) inp.value = '';
  state.searchQuery = '';
  document.getElementById('searchClearBtn')?.classList.remove('visible', 'show');
  renderProducts();
}

function getFilteredProducts() {
  let list = [...getSourceProducts()];

  if (state.activeCategory === 'saved') {
    list = list.filter(p => state.savedIds.includes(p.id));
  } else if (state.activeCategory === 'discounts') {
    list = list.filter(p => p.old_price && p.old_price > p.price);
  } else if (state.activeCategory !== 'all') {
    list = list.filter(p => getProductCatIds(p).includes(state.activeCategory));
  }

  if (state.searchQuery) {
    const q = state.searchQuery;
    list = list.filter(p => {
      const text = `${p.name_ru || ''} ${p.name_uz || ''} ${p.name_en || ''} ${p.article || ''} ${p.desc_ru || ''} ${(p.sizes || []).join(' ')}`.toLowerCase();
      return text.includes(q);
    });
  }

  if (state.filters.sizes && state.filters.sizes.length > 0) {
    list = list.filter(p => Array.isArray(p.sizes) && state.filters.sizes.some(sz => p.sizes.map(Number).includes(sz)));
  }
  if (state.filters.priceMin) list = list.filter(p => Number(p.price) >= state.filters.priceMin);
  if (state.filters.priceMax) list = list.filter(p => Number(p.price) <= state.filters.priceMax);
  if (state.filters.onlyDiscounts) list = list.filter(p => p.old_price && Number(p.old_price) > Number(p.price));

  if (state.filters.colorHex) {
    const targetHex = String(state.filters.colorHex).toLowerCase();
    const targetObj = COLOR_PALETTE.find(c => c.hex.toLowerCase() === targetHex);
    const targetNames = targetObj ? [targetObj.ru.toLowerCase(), targetObj.uz.toLowerCase(), targetObj.en.toLowerCase()] : [];
    list = list.filter(p => {
      const cols = getProductColorsFor(p);
      return cols.some(c => {
        if ((c.hex || '').toLowerCase() === targetHex) return true;
        const n = [c.ru, c.uz, c.en, c.name].filter(Boolean).map(x => x.toLowerCase());
        return targetNames.some(tn => n.some(cn => cn.includes(tn.split(' ')[0])));
      });
    });
  }

  const sort = state.filters.sort;
  if (sort === 'price_asc') list.sort((a, b) => Number(a.price) - Number(b.price));
  else if (sort === 'price_desc') list.sort((a, b) => Number(b.price) - Number(a.price));
  else if (sort === 'discount') {
    list.sort((a, b) => {
      const da = a.old_price > a.price ? ((a.old_price - a.price) / a.old_price) : 0;
      const dbv = b.old_price > b.price ? ((b.old_price - b.price) / b.old_price) : 0;
      return dbv - da;
    });
  } else {
    list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  }

  // Push completely out-of-stock products to the bottom (legacy products without variants stay visible)
  list.sort((a, b) => {
    const aTot = getProductTotalAvailable(a);
    const bTot = getProductTotalAvailable(b);
    const aOut = (aTot !== null && aTot <= 0) ? 1 : 0;
    const bOut = (bTot !== null && bTot <= 0) ? 1 : 0;
    return aOut - bOut;
  });

  return list;
}

// ================= 12. CATALOG GRID, CARDS, RECENT, SAVED & SHARE =================
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const emptyMount = document.getElementById('emptyStateMount');
  const meta = document.getElementById('productsMeta');
  const demoBanner = document.getElementById('demoBanner');
  if (!grid || !emptyMount || !meta) return;

  if (demoBanner) {
    const showDemo = state.demoMode && state.products.length === 0;
    demoBanner.classList.toggle('active', showDemo);
    demoBanner.classList.toggle('show', showDemo);
  }

  const hasFilter = (state.filters.sizes && state.filters.sizes.length > 0) ||
    state.filters.priceMin || state.filters.priceMax ||
    state.filters.onlyDiscounts || state.filters.sort !== 'newest' || !!state.filters.colorHex;
  document.getElementById('filterActiveDot')?.classList.toggle('show', !!hasFilter);

  const list = getFilteredProducts();
  const countFn = t('productsCount');
  meta.textContent = typeof countFn === 'function' ? countFn(list.length) : `${list.length}`;

  if (list.length === 0) {
    grid.innerHTML = '';
    const isEmptyDb = state.products.length === 0 && !state.demoMode && state.activeCategory !== 'saved';
    emptyMount.innerHTML = isEmptyDb ? `
      <div class="empty-state">
        <div class="empty-icon">👞</div>
        <h3>${t('emptyDbTitle')}</h3>
        <p>${t('emptyDbText')}</p>
        <button class="btn-primary" onclick="toggleDemoMode(true)">${t('showDemoBtn')}</button>
      </div>` : `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3>${t('emptyFilterTitle')}</h3>
        <p>${t('emptyFilterText')}</p>
        <button class="btn-primary" onclick="resetAllToHome()">${t('resetAllBtn')}</button>
      </div>`;
    return;
  }

  emptyMount.innerHTML = '';
  grid.innerHTML = list.map(p => renderProductCard(p)).join('');
}

function getDiscountBadgeText(p, mode) {
  if (!p.old_price || Number(p.old_price) <= Number(p.price)) return '';
  const pct = p.discount_percent || Math.round(((p.old_price - p.price) / p.old_price) * 100);
  if (mode === 'amount') {
    const diff = Number(p.old_price) - Number(p.price);
    return `-${diff.toLocaleString('ru-RU')} ${t('currency')}`;
  }
  return `-${pct}%`;
}

function renderProductCard(p) {
  const title = getLoc(p, 'name');
  const isSaved = state.savedIds.includes(p.id);
  const hasDisc = p.old_price && Number(p.old_price) > Number(p.price);
  const mode = state.discountDisplayMode[p.id] || 'percent';
  const discText = getDiscountBadgeText(p, mode);
  const showNew = isNewProduct(p);
  const cols = getProductColorsFor(p);

  const firstColGallery = (cols.length > 0 && Array.isArray(cols[0].gallery) && cols[0].gallery.length > 0)
    ? cols[0].gallery.map(x => (typeof x === 'string' ? { type: 'image', url: x } : x))
    : null;
  const media = (Array.isArray(p.media) && p.media.length > 0)
    ? p.media
    : (firstColGallery || [{ type: 'image', url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80' }]);

  const slidesHtml = media.map(m => {
    if (m.type === 'video') {
      return `<div class="card-slide"><div class="card-video-thumb"><span>▶</span></div></div>`;
    }
    return `<div class="card-slide"><img src="${escapeHtml(m.url)}" loading="lazy" alt="${escapeHtml(title)}" /></div>`;
  }).join('');

  const dotsHtml = media.length > 1
    ? `<div class="card-dots">${media.map((_, i) => `<span class="card-dot ${i === 0 ? 'active' : ''}"></span>`).join('')}</div>`
    : '';

  const colorDotsHtml = cols.length > 0
    ? `<div class="card-colors-row">${cols.slice(0, 5).map(c => `<span class="color-dot-sm ${c.in_stock === false ? 'out' : ''}" style="background:${escapeHtml(c.hex)};" title="${escapeHtml(getColorName(c))}"></span>`).join('')}${cols.length > 5 ? `<span style="font-size:10px;color:var(--text-muted);">+${cols.length - 5}</span>` : ''}</div>`
    : '';

  const totalAvail = getProductTotalAvailable(p);
  const lowInfo = getLowStockInfo(p);
  const pVars = (state.productVariants || []).filter(v => v.product_id === p.id);
  const availSizes = pVars.length > 0
    ? [...new Set(pVars.filter(v => (Number(v.physical_qty) || 0) > 0).map(v => String(v.size)))].sort((a, b) => Number(a) - Number(b))
    : (Array.isArray(p.sizes) ? p.sizes.map(String) : []);
  const sizesHtml = availSizes.length > 0
    ? `<div class="card-sizes">${availSizes.slice(0, 6).map(s => `<span class="size-tag">${escapeHtml(s)}</span>`).join('')}</div>`
    : '';

  return `
    <article class="product-card ${totalAvail === 0 ? 'sold-out' : ''}" data-id="${p.id}" onclick="openProductDetail('${p.id}')">
      <div class="card-media-box">
        <div class="card-media-track" onscroll="onCardScroll(this)">${slidesHtml}</div>
        ${dotsHtml}
        <div class="card-badges">
          ${showNew ? `<span class="badge-new">NEW</span>` : ''}
          ${hasDisc ? `<span class="badge-discount" onclick="event.stopPropagation(); toggleDiscountDisplay('${p.id}')" title="Click to toggle % / sum">${discText}</span>` : ''}
          ${totalAvail === 0
            ? `<span class="badge-low-stock" style="background:#374151;">${t('outOfStock')}</span>`
            : (lowInfo && lowInfo.show ? `<span class="badge-low-stock">${escapeHtml(lowInfo.text)}</span>` : '')}
        </div>
        <button class="card-save-btn ${isSaved ? 'saved' : ''}" onclick="event.stopPropagation(); toggleSave('${p.id}')" aria-label="Save">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
      </div>
      <div class="card-body">
        <div class="card-cat-label">${escapeHtml(getCategoryLabel(p))}</div>
        <div class="card-title">${escapeHtml(title)}</div>
        ${colorDotsHtml}
        ${sizesHtml}
        <div class="card-price-row">
          <span class="price-current">${formatPrice(p.price)}</span>
          ${hasDisc ? `<span class="price-old">${formatPrice(p.old_price)}</span>` : ''}
        </div>
      </div>
    </article>`;
}

function onCardScroll(track) {
  if (!track.clientWidth) return;
  const idx = Math.round(track.scrollLeft / track.clientWidth);
  const dotsWrap = track.parentElement?.querySelector('.card-dots');
  if (!dotsWrap) return;
  [...dotsWrap.children].forEach((d, i) => d.classList.toggle('active', i === idx));
}

function toggleDiscountDisplay(id) {
  state.discountDisplayMode[id] = state.discountDisplayMode[id] === 'amount' ? 'percent' : 'amount';
  renderProducts();
  if (state.activeDetailProduct && state.activeDetailProduct.id === id) {
    renderProductDetailContent();
  }
}

function addRecentlyViewed(id) {
  state.recentIds = [id, ...state.recentIds.filter(x => x !== id)].slice(0, 12);
  localStorage.setItem('cabani_recent', JSON.stringify(state.recentIds));
  renderRecentlyViewed();
}

function clearRecentlyViewed() {
  state.recentIds = [];
  localStorage.removeItem('cabani_recent');
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const sec = document.getElementById('recentSection');
  const strip = document.getElementById('recentStrip');
  if (!sec || !strip) return;
  const src = getSourceProducts();
  const items = state.recentIds.map(id => src.find(p => p.id === id)).filter(Boolean);
  if (items.length === 0) {
    sec.classList.remove('active', 'show');
    return;
  }
  sec.classList.add('active', 'show');
  strip.innerHTML = items.map(p => renderMiniCard(p)).join('');
}

function renderMiniCard(p) {
  const cols = getProductColorsFor(p);
  const firstColUrl = (cols.length > 0 && Array.isArray(cols[0].gallery) && cols[0].gallery.length > 0)
    ? (typeof cols[0].gallery[0] === 'string' ? cols[0].gallery[0] : cols[0].gallery[0].url)
    : '';
  const img = (Array.isArray(p.media) && p.media.find(m => m.type === 'image'))?.url ||
    firstColUrl ||
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=75';
  const title = getLoc(p, 'name');
  return `
    <div class="mini-card" onclick="openProductDetail('${p.id}')">
      <img src="${escapeHtml(img)}" loading="lazy" alt="${escapeHtml(title)}" />
      <div class="mini-card-body">
        <div class="mini-card-title">${escapeHtml(title)}</div>
        <div class="mini-card-price">${formatPrice(p.price)}</div>
      </div>
    </div>`;
}

function toggleSave(id) {
  const idx = state.savedIds.indexOf(id);
  if (idx >= 0) {
    state.savedIds.splice(idx, 1);
    showToast(t('savedRemoved'));
  } else {
    state.savedIds.unshift(id);
    showToast(t('savedAdded'));
  }
  if (typeof window.persistCartAndSaved90d === 'function') window.persistCartAndSaved90d();
  else localStorage.setItem('cabani_saved', JSON.stringify(state.savedIds));

  updateSavedBadges();
  renderProducts();
  if (document.getElementById('cabaniCartModal')?.classList.contains('open')) renderCabaniCartModal();
  if (state.activeDetailProduct && state.activeDetailProduct.id === id) {
    const saved = state.savedIds.includes(id);
    const btn = document.getElementById('detailSaveBtn');
    if (btn) {
      btn.classList.toggle('saved', saved);
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', saved ? 'currentColor' : 'none');
    }
  }
}

function updateSavedBadges() {
  const count = state.savedIds.length;
  const badge = document.getElementById('savedBadge');
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle('show', count > 0);
  }
  const sb = document.getElementById('sidebarSavedCount');
  if (sb) sb.textContent = count;
}

function toggleSavedView() {
  openCabaniCartModal('saved');
}

function openSavedFromSidebar() {
  closeAllOverlays();
  openCabaniCartModal('saved');
}

async function convertUrlToJpegFile(imgUrl, filename) {
  try {
    const resp = await fetch(imgUrl, { mode: 'cors' });
    const blob = await resp.blob();
    const imgEl = await new Promise((res, rej) => {
      const u = URL.createObjectURL(blob);
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => { URL.revokeObjectURL(u); res(im); };
      im.onerror = (e) => { URL.revokeObjectURL(u); rej(e); };
      im.src = u;
    });
    const maxW = 1200;
    const scale = Math.min(1, maxW / (imgEl.naturalWidth || 800));
    const w = Math.max(1, Math.round((imgEl.naturalWidth || 800) * scale));
    const h = Math.max(1, Math.round((imgEl.naturalHeight || 800) * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(imgEl, 0, 0, w, h);
    const jpegBlob = await new Promise(res => canvas.toBlob(res, 'image/jpeg', 0.9));
    return new File([jpegBlob], filename || 'cabani-shoes.jpg', { type: 'image/jpeg' });
  } catch (_) {
    return null;
  }
}

async function shareProduct(p) {
  if (!p) return;
  const title = getLoc(p, 'name');
  const url = `${window.location.origin}${window.location.pathname}?product=${encodeURIComponent(p.id)}`;
  const cols = getProductColorsFor(p);
  const availColors = cols.filter(c => c.in_stock !== false).map(c => getColorName(c)).join(', ');
  const sizesList = Array.isArray(p.sizes) ? p.sizes : [];

  const lines = [
    `👞 ${title}${p.article ? ` (${p.article})` : ''}`,
    `💰 ${formatPrice(p.price)}${p.old_price > p.price ? ` (~${formatPrice(p.old_price)}~)` : ''}`,
    sizesList.length ? `📏 ${t('chooseSizes')}: ${sizesList.join(', ')}` : '',
    availColors ? `🎨 ${t('colorsLabel')}: ${availColors}` : '',
    `🔗 ${url}`
  ].filter(Boolean).join('\n');

  let firstImgUrl = null;
  if (state.activeDetailProduct && state.activeDetailProduct.id === p.id && state.selectedColorId) {
    const selCol = cols.find(c => c.id === state.selectedColorId);
    if (selCol && Array.isArray(selCol.gallery) && selCol.gallery.length > 0) {
      firstImgUrl = typeof selCol.gallery[0] === 'string' ? selCol.gallery[0] : selCol.gallery[0].url;
    }
  }
  if (!firstImgUrl && Array.isArray(p.media)) {
    const m = p.media.find(x => x.type === 'image' && x.url);
    if (m) firstImgUrl = m.url;
  }
  if (!firstImgUrl) {
    const colWithImg = cols.find(c => Array.isArray(c.gallery) && c.gallery.length > 0);
    if (colWithImg) firstImgUrl = typeof colWithImg.gallery[0] === 'string' ? colWithImg.gallery[0] : colWithImg.gallery[0].url;
  }

  if (navigator.share) {
    try {
      if (firstImgUrl && navigator.canShare) {
        const jpegFile = await convertUrlToJpegFile(firstImgUrl, 'cabani-shoes.jpg');
        if (jpegFile && navigator.canShare({ files: [jpegFile] })) {
          await navigator.share({ title: 'CABANI SHOES', text: lines, files: [jpegFile] });
          return;
        }
      }
      await navigator.share({ title: 'CABANI SHOES', text: lines, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  try { await navigator.clipboard.writeText(lines); } catch (_) {}
  showToast(t('copiedShare'));
}

function toggleDemoMode(enable) {
  state.demoMode = typeof enable === 'boolean' ? enable : !state.demoMode;
  renderCategories();
  renderProducts();
}

function resetAllToHome() {
  state.activeCategory = 'all';
  state.searchQuery = '';
  state.filters = { sort: 'newest', sizes: [], priceMin: null, priceMax: null, onlyDiscounts: false, colorHex: null };
  const searchInp = document.getElementById('searchInput');
  if (searchInp) searchInp.value = '';
  document.getElementById('searchClearBtn')?.classList.remove('visible', 'show');
  closeProductDetail();
  closeAllOverlays();
  renderCategories();
  renderProducts();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ================= 13. PRODUCT DETAIL MODAL, MULTI-COMBO PICKER & 4 ACCORDIONS =================
function openProductDetail(id) {
  const p = getSourceProducts().find(x => x.id === id);
  if (!p) return;

  state.activeDetailProduct = p;
  state.selectedSize = null;
  state.detailSlideIdx = 0;
  state.detailCombos = [];

  const cols = getProductColorsFor(p);
  const availCol = cols.find(c => c.in_stock !== false) || cols[0] || null;
  state.selectedColor = availCol ? getColorName(availCol) : null;
  state.selectedColorId = availCol ? availCol.id : null;

  renderProductDetailContent();
  addRecentlyViewed(id);
  document.getElementById('productDetailModal')?.classList.add('open');
  document.body.classList.add('no-scroll');
  const scrollArea = document.getElementById('detailScrollArea');
  if (scrollArea) scrollArea.scrollTop = 0;

  if (!state.adminLoggedIn && id && !String(id).startsWith('demo-') && /^[0-9a-f-]{36}$/i.test(String(id))) {
    try {
      const viewedKey = 'cabani_viewed_sess';
      const viewed = JSON.parse(sessionStorage.getItem(viewedKey) || '[]');
      if (!viewed.includes(id)) {
        viewed.push(id);
        sessionStorage.setItem(viewedKey, JSON.stringify(viewed));
        db.rpc('increment_product_views', { p_product_id: id }).then(() => {}, () => {});
      }
    } catch (_) {}
  }
}

function closeProductDetail() {
  document.getElementById('productDetailModal')?.classList.remove('open');
  document.querySelectorAll('#detailMediaTrack video').forEach(v => v.pause());
  if (!document.getElementById('adminPanel')?.classList.contains('open')) {
    document.body.classList.remove('no-scroll');
  }
  state.activeDetailProduct = null;
}

function renderProductDetailContent() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const title = getLoc(p, 'name');

  const isSaved = state.savedIds.includes(p.id);
  const saveBtn = document.getElementById('detailSaveBtn');
  if (saveBtn) {
    saveBtn.classList.toggle('saved', isSaved);
    const svg = saveBtn.querySelector('svg');
    if (svg) svg.setAttribute('fill', isSaved ? 'currentColor' : 'none');
  }

  const cols = getProductColorsFor(p);
  let activeColorObj = cols.find(c => c.id === state.selectedColorId) || cols[0] || null;
  if (activeColorObj && !state.selectedColorId) {
    state.selectedColorId = activeColorObj.id;
    state.selectedColor = getColorName(activeColorObj);
  }

  let media = [];
  if (activeColorObj && Array.isArray(activeColorObj.gallery) && activeColorObj.gallery.length > 0) {
    media = activeColorObj.gallery.map(item => (typeof item === 'string' ? { type: 'image', url: item } : item));
  } else if (Array.isArray(p.media) && p.media.length > 0) {
    media = p.media;
  } else {
    media = [{ type: 'image', url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85' }];
  }

  const track = document.getElementById('detailMediaTrack');
  const thumbs = document.getElementById('detailThumbs');
  if (track) {
    track.innerHTML = media.map(m => {
      if (m.type === 'video') {
        return `<div class="detail-slide"><video src="${escapeHtml(m.url)}" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:contain;"></video></div>`;
      }
      return `<div class="detail-slide"><img src="${escapeHtml(m.url)}" alt="${escapeHtml(title)}" /></div>`;
    }).join('');
    track.scrollLeft = 0;
  }
  if (thumbs) {
    thumbs.innerHTML = media.length > 1
      ? media.map((m, idx) => `
          <div class="detail-thumb ${idx === 0 ? 'active' : ''}" onclick="goToDetailSlide(${idx})">
            ${m.type === 'video' ? '<div style="width:100%;height:100%;display:grid;place-items:center;background:#111;color:#fff;">▶</div>' : `<img src="${escapeHtml(m.url)}" />`}
          </div>`).join('')
      : '';
  }

  const showNav = media.length > 1;
  document.getElementById('galleryPrevBtn')?.classList.toggle('show', showNav);
  document.getElementById('galleryNextBtn')?.classList.toggle('show', showNav);
  const ctr = document.getElementById('galleryCounter');
  if (ctr) ctr.textContent = `1 / ${media.length}`;

  const catPill = document.getElementById('detailCatPill');
  const artEl = document.getElementById('detailArticle');
  const titleEl = document.getElementById('detailTitle');
  const priceCurEl = document.getElementById('detailPriceCurrent');
  const priceOldEl = document.getElementById('detailPriceOld');
  if (catPill) catPill.textContent = getCategoryLabel(p);
  if (artEl) artEl.textContent = p.article ? `${t('articlePrefix')} ${p.article}` : '';
  if (titleEl) titleEl.textContent = title;
  if (priceCurEl) priceCurEl.textContent = formatPrice(p.price);

  const hasDisc = p.old_price && Number(p.old_price) > Number(p.price);
  const mode = state.discountDisplayMode[p.id] || 'percent';
  const discChip = document.getElementById('detailDiscountChip');
  if (priceOldEl) priceOldEl.textContent = hasDisc ? formatPrice(p.old_price) : '';
  if (discChip) {
    if (hasDisc) {
      discChip.style.display = 'inline-block';
      discChip.textContent = getDiscountBadgeText(p, mode);
    } else {
      discChip.style.display = 'none';
    }
  }

  const totalAvail = getProductTotalAvailable(p);
  const lowEl = document.getElementById('detailLowStock');
  if (lowEl) {
    if (totalAvail === 0) {
      lowEl.style.display = 'inline-block';
      lowEl.textContent = t('outOfStock');
    } else {
      const lowInfo = getLowStockInfo(p, state.selectedColorId, state.selectedSize);
      if (lowInfo && lowInfo.show) {
        lowEl.style.display = 'inline-block';
        lowEl.textContent = lowInfo.text;
      } else {
        lowEl.style.display = 'none';
      }
    }
  }

  const colorsBlock = document.getElementById('detailColorsBlock');
  const colorsGrid = document.getElementById('detailColorsGrid');
  const colorHint = document.getElementById('selectedColorHint');
  if (colorsBlock && colorsGrid && colorHint) {
    if (cols.length > 0) {
      colorsBlock.style.display = 'block';
      colorHint.textContent = state.selectedColor || '';
      colorsGrid.innerHTML = cols.map(c => {
        const cName = getColorName(c);
        const out = c.in_stock === false;
        const active = !out && state.selectedColorId === c.id;
        return `
          <button type="button" class="detail-color-pill ${active ? 'active' : ''} ${out ? 'out-of-stock' : ''}"
            onclick="selectDetailColor('${escapeHtml(c.id)}', '${escapeHtml(cName)}', ${out})">
            <span class="detail-color-swatch" style="background:${escapeHtml(c.hex)};"></span>
            <span>${escapeHtml(cName)}</span>
          </button>`;
      }).join('');
    } else {
      colorsBlock.style.display = 'none';
    }
  }

  let variantSizes = [];
  if (activeColorObj) {
    variantSizes = getVariantsFor(p.id, activeColorObj.id);
    if (!variantSizes.length && Array.isArray(activeColorObj.sizes)) {
      variantSizes = activeColorObj.sizes.map(s => ({
        size: String(s.size),
        physical_qty: Number(s.qty ?? s.physical_qty ?? 0)
      }));
    }
  }

  const sizesGrid = document.getElementById('detailSizesGrid');
  const sizeHint = document.getElementById('selectedSizeHint');
  if (sizesGrid) {
    if (variantSizes.length > 0) {
      sizesGrid.innerHTML = variantSizes.map(v => {
        const q = Math.max(0, Number(v.physical_qty ?? v.qty) || 0);
        const isOut = q <= 0;
        const isPicked = (state.detailCombos || []).some(c => c.productId === p.id && c.colorId === (activeColorObj?.id || null) && String(c.size) === String(v.size));
        return `<button type="button" class="size-pill ${isOut ? 'out-of-stock' : ''} ${isPicked ? 'active' : ''}" ${isOut ? 'disabled' : ''} onclick="selectDetailSize('${escapeHtml(v.size)}')">
          <span>${escapeHtml(v.size)}</span>${q > 0 && q <= 3 ? `<small style="display:block;font-size:9px;opacity:.78;">${q}</small>` : ''}
        </button>`;
      }).join('');
    } else {
      const legacySizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes : [];
      sizesGrid.innerHTML = legacySizes.map(sz => {
        const isPicked = (state.detailCombos || []).some(c => c.productId === p.id && c.colorId === (activeColorObj?.id || null) && String(c.size) === String(sz));
        return `<button type="button" class="size-pill ${isPicked ? 'active' : ''}" onclick="selectDetailSize('${escapeHtml(sz)}')">${escapeHtml(sz)}</button>`;
      }).join('');
    }
  }
  if (sizeHint) sizeHint.textContent = state.selectedSize ? `(${state.selectedSize})` : '';

  renderDetailSelectedCombosUI();
  renderDetailAccordionsAndStd();
  upgradeDetailBar();
  renderSimilarModels(p);
  loadProductReactionsAndComments(p);
}

function onDetailGalleryScroll() {
  const track = document.getElementById('detailMediaTrack');
  if (!track || !track.clientWidth) return;
  const idx = Math.round(track.scrollLeft / track.clientWidth);
  state.detailSlideIdx = idx;
  const slides = track.children.length || 1;
  const ctr = document.getElementById('galleryCounter');
  if (ctr) ctr.textContent = `${idx + 1} / ${slides}`;
  document.querySelectorAll('#detailThumbs .detail-thumb').forEach((th, i) => th.classList.toggle('active', i === idx));
}

function goToDetailSlide(idx) {
  const track = document.getElementById('detailMediaTrack');
  if (!track || !track.clientWidth) return;
  track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
}

function scrollDetailGallery(dir) {
  const track = document.getElementById('detailMediaTrack');
  if (!track || !track.clientWidth) return;
  const next = Math.max(0, Math.min(track.children.length - 1, state.detailSlideIdx + dir));
  goToDetailSlide(next);
}

function selectDetailColor(colId, name, isOut) {
  if (isOut) {
    showToast(t('outOfStock'));
    return;
  }
  state.selectedColorId = colId;
  state.selectedColor = name;
  state.selectedSize = null;
  renderProductDetailContent();
}

function selectDetailSize(sz) {
  const p = state.activeDetailProduct;
  if (!p) return;
  const cols = getProductColorsFor(p);
  const activeCol = cols.find(c => c.id === state.selectedColorId) || cols[0] || null;
  if (cols.length > 0 && !activeCol) {
    showToast(getCartText().pickColorFirst);
    return;
  }

  let maxQty = 50;
  let colPhoto = null;
  if (activeCol) {
    const vars = getVariantsFor(p.id, activeCol.id);
    const mv = vars.find(v => String(v.size) === String(sz));
    if (mv) maxQty = Math.max(0, Number(mv.physical_qty) || 0);
    if (maxQty === 0) {
      showToast(t('outOfStock'));
      return;
    }
    if (Array.isArray(activeCol.gallery) && activeCol.gallery.length > 0) {
      colPhoto = typeof activeCol.gallery[0] === 'string' ? activeCol.gallery[0] : activeCol.gallery[0].url;
    }
  }
  if (!colPhoto && Array.isArray(p.media)) {
    const m = p.media.find(x => x.type === 'image' && x.url);
    if (m) colPhoto = m.url;
  }

  state.selectedSize = sz;
  const hint = document.getElementById('selectedSizeHint');
  if (hint) hint.textContent = `(${sz})`;

  const colId = activeCol ? activeCol.id : 'default';
  const colName = activeCol ? getColorName(activeCol) : (state.selectedColor || '');
  const colHex = activeCol ? activeCol.hex : '#111111';
  const comboKey = `${p.id}__${colId}__${sz}`;

  const existingIdx = state.detailCombos.findIndex(x => x.key === comboKey);
  if (existingIdx >= 0) {
    state.detailCombos.splice(existingIdx, 1);
  } else {
    state.detailCombos.push({
      key: comboKey,
      productId: p.id,
      title: getLoc(p, 'name'),
      article: p.article || '',
      price: Number(p.price) || 0,
      image: colPhoto || '',
      colorId: activeCol ? activeCol.id : null,
      colorName: colName,
      colorHex: colHex,
      size: String(sz),
      qty: 1,
      maxQty: maxQty
    });
  }

  document.querySelectorAll('#detailSizesGrid .size-pill').forEach(btn => {
    const val = String(btn.firstElementChild ? btn.firstElementChild.textContent : btn.textContent).trim();
    const isPicked = state.detailCombos.some(c => c.productId === p.id && c.colorId === (activeCol ? activeCol.id : null) && String(c.size) === val);
    btn.classList.toggle('active', isPicked);
  });

  renderDetailSelectedCombosUI();
}

function stepDetailComboQty(idx, delta) {
  const item = state.detailCombos[idx];
  if (!item) return;
  const next = item.qty + delta;
  if (next < 1) {
    state.detailCombos.splice(idx, 1);
    renderDetailSelectedCombosUI();
    renderProductDetailContent();
    return;
  }
  if (item.maxQty && next > item.maxQty) {
    showToast(getCartText().maxStockToast(item.maxQty));
    return;
  }
  item.qty = next;
  renderDetailSelectedCombosUI();
}

function removeDetailCombo(idx) {
  state.detailCombos.splice(idx, 1);
  renderDetailSelectedCombosUI();
  renderProductDetailContent();
}

function renderDetailSelectedCombosUI() {
  const mount = document.getElementById('detailSelectedCombosMount');
  if (!mount) return;
  const L = getCartText();
  if (!state.detailCombos || !state.detailCombos.length) {
    mount.innerHTML = `<div style="margin-top:8px;font-size:12px;color:var(--text-muted);">${L.tapSizesHint}</div>`;
    return;
  }
  const totalPairs = state.detailCombos.reduce((s, x) => s + x.qty, 0);
  const totalSum = state.detailCombos.reduce((s, x) => s + (x.price * x.qty), 0);

  mount.innerHTML = `
    <div class="detail-combos-box">
      <div style="font-size:12px;font-weight:700;color:var(--text-secondary);">${L.selectedCombosTitle}</div>
      ${state.detailCombos.map((c, idx) => `
        <div class="combo-row">
          <div class="combo-info">
            ${c.colorName ? `<span class="combo-color-dot" style="background:${escapeHtml(c.colorHex || '#111')};"></span>` : ''}
            <span>${c.colorName ? `${escapeHtml(c.colorName)} • ` : ''}<b>${escapeHtml(c.size)}</b></span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="qty-stepper">
              <button type="button" onclick="stepDetailComboQty(${idx}, -1)">−</button>
              <span>${c.qty}</span>
              <button type="button" onclick="stepDetailComboQty(${idx}, 1)">+</button>
            </div>
            <button type="button" class="btn-mini danger" onclick="removeDetailCombo(${idx})">✕</button>
          </div>
        </div>
      `).join('')}
      <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;padding-top:4px;border-top:1px dashed var(--border-color);">
        <span>${L.selectedSummary(state.detailCombos.length, totalPairs)}</span>
        <span style="color:var(--accent-gold);">${totalSum.toLocaleString('ru-RU')} ${t('currency')}</span>
      </div>
    </div>`;
}

function toggleDetailDiscountDisplay() {
  if (state.activeDetailProduct) toggleDiscountDisplay(state.activeDetailProduct.id);
}

function toggleDetailSave() {
  if (state.activeDetailProduct) toggleSave(state.activeDetailProduct.id);
}

function shareDetailProduct() {
  if (state.activeDetailProduct) shareProduct(state.activeDetailProduct);
}

function renderSimilarModels(p) {
  const wrap = document.getElementById('detailSimilarWrap');
  const strip = document.getElementById('detailSimilarStrip');
  if (!wrap || !strip) return;
  const pCats = getProductCatIds(p);
  const similar = getSourceProducts().filter(x => x.id !== p.id && getProductCatIds(x).some(cid => pCats.includes(cid))).slice(0, 8);
  if (similar.length === 0) {
    wrap.style.display = 'none';
    return;
  }
  wrap.style.display = 'block';
  strip.innerHTML = similar.map(x => renderMiniCard(x)).join('');
}

function toggleCabaniAcc(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const willOpen = !el.classList.contains('open');
  document.querySelectorAll('#cabaniAccordionsWrap .cabani-acc-item').forEach(item => {
    item.classList.remove('open');
    const ic = item.querySelector('.acc-ic');
    if (ic) ic.textContent = '+';
  });
  if (willOpen) {
    el.classList.add('open');
    const ic = el.querySelector('.acc-ic');
    if (ic) ic.textContent = '−';
  }
}

function renderDetailAccordionsAndStd() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const l = state.lang || 'ru';

  const stdTag = document.getElementById('detailSizeStdAlert');
  const std = (p.size_standard || 'TR').toUpperCase();
  if (stdTag) {
    if (std && std !== 'EU') {
      stdTag.style.display = 'inline-flex';
      stdTag.innerHTML = l === 'uz'
        ? `ℹ️ Razmerlar <b>${escapeHtml(std)}</b> standarti bo‘yicha — oyoq uzunligingizga qarab tekshiring`
        : l === 'en'
        ? `ℹ️ Sized in <b>${escapeHtml(std)}</b> standard — check using foot length calculator`
        : `ℹ️ Размеры по сетке <b>${escapeHtml(std)}</b> — рекомендуем проверить по длине стопы`;
    } else {
      stdTag.style.display = 'none';
    }
  }

  const oldDesc = document.getElementById('detailDescBlock');
  const oldSpecs = document.getElementById('detailSpecsBlock');
  if (oldDesc) oldDesc.style.display = 'none';
  if (oldSpecs) oldSpecs.style.display = 'none';

  const wrap = document.getElementById('cabaniAccordionsWrap');
  if (!wrap) return;

  const extra = p.extra_sections || {};
  const specs = Array.isArray(p.specs) ? p.specs : [];
  const specsHtml = specs.length > 0 ? `<div class="detail-specs-grid" style="margin-bottom:8px;">${specs.map(sp => {
    const label = sp[l] || sp.ru || sp.uz || sp.en || '';
    const iconKey = sp.icon || detectAutoSpecIcon(label);
    return `<div class="spec-badge">${SPEC_SVG_ICONS[iconKey] || SPEC_SVG_ICONS.check}<span>${escapeHtml(label)}</span></div>`;
  }).join('')}</div>` : '';

  const descText = getLoc(p, 'desc') || t('noDescription');
  const matText = p[`material_${l}`] || extra[`material_${l}`] || p.material_ru || extra.material_ru || p.material_uz || extra.material_uz ||
    (l === 'uz' ? '100% tabiiy yuqori sifatli charm. Nafas oluvchi yumshoq ichki qism.' :
      l === 'en' ? '100% genuine premium leather. Soft breathable lining.' :
      '100% натуральная кожа премиум-качества. Дышащая мягкая подкладка.');
  const soleText = p[`sole_${l}`] || extra[`sole_${l}`] || p.sole_ru || extra.sole_ru || p.sole_uz || extra.sole_uz ||
    (l === 'uz' ? 'Yengil, sirpanmaydigan va anatomik qulay taglik. Oyoq charchashini kamaytiradi.' :
      l === 'en' ? 'Lightweight, anti-slip ergonomic sole for all-day walking comfort.' :
      'Лёгкая, нескользящая и гибкая подошва с анатомическим комфортом.');
  const delivText = p[`delivery_${l}`] || extra[`delivery_${l}`] || p.delivery_ru || extra.delivery_ru || p.delivery_uz || extra.delivery_uz ||
    (l === 'uz' ? 'Samarqand bo‘ylab tezkor yetkazib berish yoki do‘konlarimizdan (Abdurahmon Jomiy 66, Gagarina 150) olib ketish.' :
      l === 'en' ? 'Fast delivery in Samarkand or store pickup (Abdurahmon Jomiy 66, Gagarina 150).' :
      'Быстрая доставка по Самарканду или самовывоз из филиалов (Abdurahmon Jomiy 66, Gagarina 150).');
  const storeText = p[`store_info_${l}`] || extra[`store_${l}`] || p.store_info_ru || extra.store_ru || p.store_info_uz || extra.store_uz ||
    (l === 'uz' ? 'CABANI SHOES — original poyabzallar. Filiallarimizda kiyib ko‘rib xarid qilishingiz mumkin.' :
      l === 'en' ? 'CABANI SHOES — 100% original footwear. Try on in our Samarkand stores.' :
      'CABANI SHOES — оригинальная обувь. Примерка доступна в наших магазинах Самарканда.');

  const titles = l === 'uz'
    ? { mat: 'Material va tavsif', sole: 'Taglik va o‘lcham xususiyatlari', deliv: 'Yetkazib berish va qaytarish', store: 'Do‘konlarimizda mavjudligi' }
    : l === 'en'
    ? { mat: 'Materials & Description', sole: 'Sole & Sizing Details', deliv: 'Delivery & Returns', store: 'Availability in Stores' }
    : { mat: 'Материал и описание', sole: 'Подошва и детали посадки', deliv: 'Доставка и возврат', store: 'Наличие в магазинах' };

  const items = [
    { id: 'accMat', title: titles.mat, body: `${specsHtml}<div style="white-space:pre-line;"><b>${escapeHtml(matText)}</b>\n\n${escapeHtml(descText)}</div>` },
    { id: 'accSole', title: titles.sole, body: `<div style="white-space:pre-line;">${escapeHtml(soleText)}</div>` },
    { id: 'accDeliv', title: titles.deliv, body: `<div style="white-space:pre-line;">${escapeHtml(delivText)}</div>` },
    { id: 'accStore', title: titles.store, body: `<div style="white-space:pre-line;">${escapeHtml(storeText)}</div>` }
  ];

  wrap.innerHTML = items.map((it, idx) => `
    <div class="cabani-acc-item ${idx === 0 ? 'open' : ''}" id="${it.id}">
      <button type="button" class="cabani-acc-head" onclick="toggleCabaniAcc('${it.id}')">
        <span>${it.title}</span>
        <span class="acc-ic">${idx === 0 ? '−' : '+'}</span>
      </button>
      <div class="cabani-acc-body">${it.body}</div>
    </div>`).join('');
}

function upgradeDetailBar() {
  const l = state.lang || 'ru';
  const cartTxt = document.getElementById('addToCartCtaText');
  if (cartTxt) cartTxt.textContent = getCartText().addToCartBtn;
  const orderBtn = document.getElementById('orderTgBtn');
  if (orderBtn) {
    const sp = orderBtn.querySelector('span');
    if (sp) sp.textContent = l === 'uz' ? '⚡ Bir bosishda buyurtma berish' : l === 'en' ? '⚡ Order in 1 Click' : '⚡ Заказать в 1 клик';
  }
}

function askProductInTelegram(product, colorName, sizeVal) {
  if (!product) {
    openCustomerChatModal(null);
    return;
  }
  const photoUrl = getExactColorPhotoUrl(product, null, colorName);
  const activeCombo = (state.detailCombos && state.detailCombos[0]) || null;
  const chosenColor = colorName || activeCombo?.colorName || state.selectedColor || '';
  const chosenColorId = activeCombo?.colorId || state.selectedColorId || null;
  const chosenSize = sizeVal || activeCombo?.size || state.selectedSize || ((product.sizes && product.sizes[0]) ? String(product.sizes[0]) : '');
  const chosenQty = activeCombo?.qty || 1;

  const card = {
    type: 'product_inquiry',
    id: product.id,
    productId: product.id,
    title: product.name_ru || product.name_uz || 'CABANI',
    title_uz: product.name_uz || product.name_ru || 'CABANI',
    article: product.article || '',
    color: chosenColor,
    colorId: chosenColorId,
    size: String(chosenSize || ''),
    qty: chosenQty,
    price: Number(product.price) || 0,
    photo: photoUrl
  };
  openCustomerChatModal(card);
}

// ================= 14. SIZE CHART & FOOT LENGTH CALCULATOR =================
function openSizeChartModal() {
  renderCabaniSizeChart();
  document.getElementById('sizeChartModal')?.classList.add('open');
}

function closeSizeChartModal() {
  document.getElementById('sizeChartModal')?.classList.remove('open');
}

function renderCabaniSizeChart() {
  const modal = document.getElementById('sizeChartModal');
  if (!modal) return;
  const l = state.lang || 'ru';
  const hdr = l === 'uz'
    ? { tr: 'TR<small>(Turkiya)</small>', uk: 'UK<small>(Britaniya)</small>', us: 'US<small>(Amerika)</small>', cm: 'CM<small>(Oyoq sm)</small>', motto: 'To‘g‘ri tanlangan razmer — qulayligingiz garovi!', calcLbl: 'Oyoq uzunligi, sm (kalkulyator)', calcPh: 'Masalan: 27,5' }
    : l === 'en'
    ? { tr: 'TR<small>(Turkish)</small>', uk: 'UK<small>(British)</small>', us: 'US<small>(American)</small>', cm: 'CM<small>(Foot length)</small>', motto: 'The right size is the key to your comfort!', calcLbl: 'Foot length, cm (size calculator)', calcPh: 'E.g.: 27.5' }
    : { tr: 'TR<small>(Турецкий)</small>', uk: 'UK<small>(Британский)</small>', us: 'US<small>(Американский)</small>', cm: 'CM<small>(Длина стопы)</small>', motto: 'Правильно подобранный размер — залог вашего комфорта!', calcLbl: 'Длина стопы, см (калькулятор)', calcPh: 'Например: 27,5' };

  const thead = modal.querySelector('.cabani-size-table thead');
  const tbody = modal.querySelector('.cabani-size-table tbody');
  const motto = modal.querySelector('.cabani-size-motto');
  const calcLblEl = modal.querySelector('#szCalcBox .form-label');
  const calcInpEl = document.getElementById('szCalcCmInput');

  if (thead) thead.innerHTML = `<tr><th>${hdr.tr}</th><th>${hdr.uk}</th><th>${hdr.us}</th><th>${hdr.cm}</th></tr>`;
  if (tbody) tbody.innerHTML = SIZE_CHART_ROWS.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]} ${l === 'uz' ? 'sm' : l === 'en' ? 'cm' : 'см'}</td></tr>`).join('');
  if (motto) motto.textContent = hdr.motto;
  if (calcLblEl) calcLblEl.textContent = hdr.calcLbl;
  if (calcInpEl) {
    calcInpEl.placeholder = hdr.calcPh;
    if (calcInpEl.value) onFootCmInput(calcInpEl.value);
  }
}

function onFootCmInput(rawVal) {
  const resEl = document.getElementById('szCalcResult');
  if (!resEl) return;
  const cm = parseFloat(String(rawVal || '').replace(',', '.'));
  const l = state.lang || 'ru';
  if (!cm || isNaN(cm) || cm < 18 || cm > 36) {
    resEl.classList.remove('show');
    return;
  }
  let match = SIZE_CALC_DATA.find(r => r.cm >= cm - 0.15) || SIZE_CALC_DATA[SIZE_CALC_DATA.length - 1];
  const recSize = match.tr;
  resEl.classList.add('show');
  const txt = l === 'uz'
    ? `✅ Tavsiya etilgan razmer: <b>${recSize}</b> (TR/EU: ${match.tr} • UK: ${match.uk} • US: ${match.us})`
    : l === 'en'
    ? `✅ Recommended Size: <b>${recSize}</b> (TR/EU: ${match.tr} • UK: ${match.uk} • US: ${match.us})`
    : `✅ Рекомендуемый размер: <b>${recSize}</b> (TR/EU: ${match.tr} • UK: ${match.uk} • US: ${match.us})`;
  const btnLbl = l === 'uz' ? `${recSize} razmerni tanlash` : l === 'en' ? `Select size ${recSize}` : `Выбрать размер ${recSize}`;
  resEl.innerHTML = `<div>${txt}</div>` +
    (state.activeDetailProduct ? `<button type="button" class="btn-primary" style="padding:7px 14px;font-size:12.5px;align-self:flex-start;" onclick="applyRecommendedSize('${recSize}')">${btnLbl}</button>` : '');
}

function applyRecommendedSize(sz) {
  closeSizeChartModal();
  if (state.activeDetailProduct) selectDetailSize(sz);
}

// ================= 15. CART, SAVED TAB & 90-DAY PERSISTENCE =================
function getCartText() {
  const l = state.lang || 'ru';
  return {
    ru: {
      cartTitle: '🛒 Корзина и Сохранённые', tabCart: '🛒 Корзина', tabSaved: '🔖 Сохранённые',
      selectAll: 'Выбрать все', clearCart: 'Очистить',
      emptyCart: 'В корзине пока пусто. Выберите модель, размер и количество или добавьте из сохранённых!',
      emptySaved: 'Нет сохранённых моделей. Нажмите 🔖 на карточке товара, чтобы сохранить.',
      goToSavedBtn: '🔖 Перейти к сохранённым моделям',
      addToCartBtn: '🛒 В корзину', addedToCart: '✅ Добавлено в корзину!',
      selectedCombosTitle: 'Выбранные размеры и количество (можно несколько):',
      tapSizesHint: '👆 Нажмите на один или несколько размеров выше, чтобы указать количество (- / +)',
      maxStockToast: (m) => `На складе осталось максимум ${m} пар этого размера`,
      pickColorFirst: 'Пожалуйста, сначала выберите цвет!',
      pickSizeAndQty: 'Пожалуйста, выберите размер и количество!',
      selectedSummary: (models, pairs) => `Выбрано: ${models} поз. (${pairs} пар)`,
      totalLabel: 'Итого:',
      orderSelectedTg: (pairs) => `✈️ Заказать в Telegram (${pairs} пар)`,
      moveToCart: '🛒 В корзину', remove: 'Удалить',
      cleared: 'Корзина очищена', savedCleared: 'Сохранённые очищены',
      sizeWord: 'Размер', qtyWord: 'Кол-во',
      clearCartConfirm: 'Очистить всю корзину?',
      clearSavedConfirm: 'Удалить все сохранённые товары?'
    },
    uz: {
      cartTitle: '🛒 Savatcha va Saqlanganlar', tabCart: '🛒 Savatcha', tabSaved: '🔖 Saqlanganlar',
      selectAll: 'Barchasini tanlash', clearCart: 'Tozalash',
      emptyCart: 'Savatcha hozircha bo‘sh. Model, razmer va sonini tanlang yoki saqlanganlardan o‘tkazing!',
      emptySaved: 'Saqlangan modellar yo‘q. Yoqqan poyabzal ustidagi 🔖 belgisini bosing.',
      goToSavedBtn: '🔖 Saqlangan modellarga o‘tish',
      addToCartBtn: '🛒 Savatga qo‘shish', addedToCart: '✅ Savatchaga qo‘shildi!',
      selectedCombosTitle: 'Tanlangan razmer va soni (bir nechta mumkin):',
      tapSizesHint: '👆 Yuqoridan bir yoki bir nechta razmerni bosing va sonini (- / +) belgilang',
      maxStockToast: (m) => `Omborda bu razmerdan ko‘pi bilan ${m} juft qolgan`,
      pickColorFirst: 'Iltimos, avval rangni tanlang!',
      pickSizeAndQty: 'Iltimos, razmer va sonini tanlang!',
      selectedSummary: (models, pairs) => `Tanlandi: ${models} xil (${pairs} juft)`,
      totalLabel: 'Jami summa:',
      orderSelectedTg: (pairs) => `✈️ Telegramda buyurtma berish (${pairs} juft)`,
      moveToCart: '🛒 Savatchaga o‘tkazish', remove: 'O‘chirish',
      cleared: 'Savatcha tozalandi', savedCleared: 'Saqlanganlar tozalandi',
      sizeWord: 'Razmer', qtyWord: 'Soni',
      clearCartConfirm: 'Butun savatchani tozalaysizmi?',
      clearSavedConfirm: 'Barcha saqlanganlarni o‘chirasizmi?'
    },
    en: {
      cartTitle: '🛒 Cart & Saved Items', tabCart: '🛒 Cart', tabSaved: '🔖 Saved',
      selectAll: 'Select All', clearCart: 'Clear',
      emptyCart: 'Your cart is empty. Pick color, size & quantity or move items from Saved!',
      emptySaved: 'No saved items yet. Tap 🔖 on any shoe card to save it.',
      goToSavedBtn: '🔖 View Saved Models',
      addToCartBtn: '🛒 Add to Cart', addedToCart: '✅ Added to cart!',
      selectedCombosTitle: 'Selected sizes & quantities (multi-select):',
      tapSizesHint: '👆 Tap one or more sizes above to set quantities (- / +)',
      maxStockToast: (m) => `Only ${m} pairs left in stock for this size`,
      pickColorFirst: 'Please select a color first!',
      pickSizeAndQty: 'Please select a size and quantity!',
      selectedSummary: (models, pairs) => `Selected: ${models} items (${pairs} pairs)`,
      totalLabel: 'Total:',
      orderSelectedTg: (pairs) => `✈️ Order in Telegram (${pairs} pairs)`,
      moveToCart: '🛒 Move to Cart', remove: 'Remove',
      cleared: 'Cart cleared', savedCleared: 'Saved items cleared',
      sizeWord: 'Size', qtyWord: 'Qty',
      clearCartConfirm: 'Clear all items from cart?',
      clearSavedConfirm: 'Remove all saved items?'
    }
  }[l];
}

function updateCartBadges() {
  const totalPairs = (state.cart || []).reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.textContent = totalPairs;
    badge.classList.toggle('show', totalPairs > 0);
  }
}

function filterExpired90d(list) {
  const now = Date.now();
  return (Array.isArray(list) ? list : []).filter(item => {
    if (!item) return false;
    if (!item.addedAt) item.addedAt = now;
    return (now - Number(item.addedAt)) < NINETY_DAYS_MS;
  });
}

let dbSyncTimer90d = null;
function persistCartAndSaved90d() {
  const now = Date.now();
  state.cart = filterExpired90d(state.cart);
  const savedArr = Array.isArray(state.savedIds) ? state.savedIds : [];
  const payload = { updatedAt: now, cart: state.cart, savedIds: savedArr };
  try {
    localStorage.setItem('cabani_cart_v7', JSON.stringify(state.cart));
    localStorage.setItem('cabani_saved', JSON.stringify(savedArr));
    localStorage.setItem('cabani_persist_meta90', JSON.stringify(payload));
    setCookie90d('cabani_cart_meta', JSON.stringify({ u: now, c: state.cart.slice(0, 12), s: savedArr.slice(0, 20) }));
  } catch (_) {}
  updateCartBadges();

  clearTimeout(dbSyncTimer90d);
  dbSyncTimer90d = setTimeout(async () => {
    try {
      await db.from('customer_carts').upsert([{
        device_id: DEVICE_TOKEN,
        cart_data: state.cart,
        saved_ids: savedArr,
        updated_at: new Date(now).toISOString()
      }], { onConflict: 'device_id' });
    } catch (_) {}
  }, 350);
}

function saveCartToStorage() {
  persistCartAndSaved90d();
}

async function restoreCartAndSaved90d() {
  const now = Date.now();
  try {
    const metaRaw = localStorage.getItem('cabani_persist_meta90');
    if (metaRaw) {
      const meta = JSON.parse(metaRaw);
      if (meta.updatedAt && (now - Number(meta.updatedAt)) > NINETY_DAYS_MS) {
        state.cart = [];
        state.savedIds = [];
        localStorage.removeItem('cabani_cart_v7');
        localStorage.removeItem('cabani_saved');
        localStorage.removeItem('cabani_persist_meta90');
      }
    }
  } catch (_) {}

  if ((!state.cart || state.cart.length === 0) && (!state.savedIds || state.savedIds.length === 0)) {
    try {
      const ckRaw = getCookie90d('cabani_cart_meta') || getCookie90d('cabani_cart_ meta');
      if (ckRaw) {
        const ck = JSON.parse(ckRaw);
        if (ck.u && (now - Number(ck.u)) < NINETY_DAYS_MS) {
          if (Array.isArray(ck.c) && ck.c.length) state.cart = filterExpired90d(ck.c);
          if (Array.isArray(ck.s) && ck.s.length) state.savedIds = ck.s;
        }
      }
    } catch (_) {}

    try {
      const { data } = await db.from('customer_carts').select('*').eq('device_id', DEVICE_TOKEN).maybeSingle();
      if (data) {
        const dbAge = data.updated_at ? (now - new Date(data.updated_at).getTime()) : 0;
        if (dbAge < NINETY_DAYS_MS) {
          if (Array.isArray(data.cart_data) && data.cart_data.length && (!state.cart || !state.cart.length)) {
            state.cart = filterExpired90d(data.cart_data);
          }
          if (Array.isArray(data.saved_ids) && data.saved_ids.length && (!state.savedIds || !state.savedIds.length)) {
            state.savedIds = data.saved_ids;
          }
        }
      }
    } catch (_) {}
  }

  state.cart = filterExpired90d(state.cart);
  localStorage.setItem('cabani_cart_v7', JSON.stringify(state.cart));
  localStorage.setItem('cabani_saved', JSON.stringify(state.savedIds || []));
  updateCartBadges();
  updateSavedBadges();
}

function addSelectedCombosToCart() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const L = getCartText();

  if (!state.detailCombos || state.detailCombos.length === 0) {
    if (!state.selectedSize) {
      showToast(L.pickSizeAndQty);
      return;
    }
    selectDetailSize(state.selectedSize);
  }
  if (!state.detailCombos || state.detailCombos.length === 0) {
    showToast(L.pickSizeAndQty);
    return;
  }

  const now = Date.now();
  state.detailCombos.forEach(c => {
    const existing = state.cart.find(item => item.key === c.key);
    if (existing) {
      const targetQty = existing.qty + c.qty;
      existing.qty = c.maxQty ? Math.min(c.maxQty, targetQty) : targetQty;
      existing.checked = true;
      existing.addedAt = now;
    } else {
      state.cart.unshift({ ...c, checked: true, addedAt: now });
    }
  });

  state.detailCombos = [];
  state.selectedSize = null;
  saveCartToStorage();
  renderDetailSelectedCombosUI();
  renderProductDetailContent();
  showToast(L.addedToCart);
}

async function openCabaniCartModal(defaultTab) {
  await syncCartWithOrderStatuses();
  state.activeCartTab = defaultTab || 'cart';
  renderCabaniCartModal();
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('cabaniCartModal')?.classList.add('open');
}

function closeCabaniCartModal() {
  document.getElementById('cabaniCartModal')?.classList.remove('open');
  if (!document.getElementById('productDetailModal')?.classList.contains('open')) {
    document.getElementById('overlay')?.classList.remove('open');
  }
}

function switchCabaniCartTab(tab) {
  state.activeCartTab = tab;
  renderCabaniCartModal();
}

function renderCabaniCartModal() {
  const L = getCartText();
  const l = state.lang || 'ru';
  const cur = t('currency');
  const titleEl = document.getElementById('uzumCartModalTitle');
  const tabCartTxt = document.getElementById('uzumTabCartTxt');
  const tabSavedTxt = document.getElementById('uzumTabSavedTxt');
  const topClrBtn = document.getElementById('uzumTopClearBtn');
  if (titleEl) titleEl.textContent = L.cartTitle;
  if (tabCartTxt) tabCartTxt.textContent = L.tabCart;
  if (tabSavedTxt) tabSavedTxt.textContent = L.tabSaved;
  if (topClrBtn) topClrBtn.textContent = `🗑 ${L.clearCart}`;

  const totalCartPairs = (state.cart || []).reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
  const tabCartCnt = document.getElementById('uzumTabCartCnt');
  const tabSavedCnt = document.getElementById('uzumTabSavedCnt');
  if (tabCartCnt) tabCartCnt.textContent = totalCartPairs;
  if (tabSavedCnt) tabSavedCnt.textContent = (state.savedIds || []).length;

  document.getElementById('uzumTabCartBtn')?.classList.toggle('active', state.activeCartTab === 'cart');
  document.getElementById('uzumTabSavedBtn')?.classList.toggle('active', state.activeCartTab === 'saved');

  const body = document.getElementById('uzumCartModalBody');
  const bar = document.getElementById('uzumCartCheckoutBar');
  if (!body || !bar) return;

  if (state.activeCartTab === 'saved') {
    bar.innerHTML = '';
    const src = getSourceProducts();
    const savedProds = (state.savedIds || []).map(id => src.find(x => x.id === id)).filter(Boolean);
    if (!savedProds.length) {
      body.innerHTML = `<div style="text-align:center;padding:34px 14px;color:var(--text-muted);">${L.emptySaved}</div>`;
      return;
    }
    body.innerHTML = savedProds.map(p => {
      const cols = getProductColorsFor(p);
      const colImg = (cols.length > 0 && Array.isArray(cols[0].gallery) && cols[0].gallery.length > 0)
        ? (typeof cols[0].gallery[0] === 'string' ? cols[0].gallery[0] : cols[0].gallery[0].url)
        : '';
      const img = (Array.isArray(p.media) && p.media.find(m => m.type === 'image'))?.url || colImg || '';
      const title = getLoc(p, 'name');
      return `
        <div class="uzum-item-card">
          ${img ? `<img class="uzum-item-img" src="${escapeHtml(img)}" onclick="closeCabaniCartModal();openProductDetail('${p.id}')" style="cursor:pointer;" />` : ''}
          <div class="uzum-item-body">
            <div class="uzum-item-title" onclick="closeCabaniCartModal();openProductDetail('${p.id}')" style="cursor:pointer;">${escapeHtml(title)}</div>
            <div style="font-size:13.5px;font-weight:800;color:var(--accent-gold);">${formatPrice(p.price)}</div>
            <div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap;">
              <button type="button" class="btn-primary" style="padding:6px 12px;font-size:12px;" onclick="moveSavedItemToCart('${p.id}')">${L.moveToCart}</button>
              <button type="button" class="btn-mini danger" onclick="toggleSave('${p.id}');renderCabaniCartModal();">✕ ${L.remove}</button>
            </div>
          </div>
        </div>`;
    }).join('');
    return;
  }

  if (!state.cart || !state.cart.length) {
    body.innerHTML = `
      <div style="text-align:center;padding:34px 14px;color:var(--text-muted);display:flex;flex-direction:column;gap:12px;align-items:center;">
        <div>${L.emptyCart}</div>
        ${state.savedIds.length > 0 ? `<button type="button" class="btn-outline" onclick="switchCabaniCartTab('saved')">${L.goToSavedBtn} (${state.savedIds.length})</button>` : ''}
      </div>`;
    bar.innerHTML = '';
    return;
  }

  const allChecked = state.cart.every(x => x.checked !== false);
  const checkedItems = state.cart.filter(x => x.checked !== false);
  const selPairs = checkedItems.reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
  const selSum = checkedItems.reduce((s, x) => s + ((Number(x.price) || 0) * Math.max(1, Number(x.qty) || 1)), 0);

  const askLbl = l === 'uz' ? '💬 So‘rash' : l === 'en' ? '💬 Ask' : '💬 Спросить';
  const stMap = {
    new: { txt: l === 'uz' ? '🟡 Tekshirilmoqda' : l === 'en' ? '🟡 Pending review' : '🟡 Ожидает ответа', cls: 'st-new' },
    contacted: { txt: l === 'uz' ? '🔵 Ko‘rib chiqilmoqda' : l === 'en' ? '🔵 In progress' : '🔵 В обработке', cls: 'st-contacted' },
    shipping: { txt: l === 'uz' ? '🚚 Yo‘lda!' : l === 'en' ? '🚚 On the way!' : '🚚 В пути!', cls: 'st-shipping' },
    cancelled: { txt: l === 'uz' ? '🔴 Rad etildi / Mavjud emas' : l === 'en' ? '🔴 Declined / Out of stock' : '🔴 Отклонено / Нет в наличии', cls: 'st-cancelled' }
  };

  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:6px;border-bottom:1px solid var(--border-color);">
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;cursor:pointer;">
        <input type="checkbox" style="width:17px;height:17px;accent-color:var(--accent-gold);" ${allChecked ? 'checked' : ''} onchange="toggleCartSelectAll(this.checked)" />
        <span>${L.selectAll} (${state.cart.length})</span>
      </label>
      <button type="button" class="btn-mini danger" onclick="clearCabaniCart()">🗑 ${L.clearCart}</button>
    </div>` +
    state.cart.map((item, idx) => {
      const p = getSourceProducts().find(x => x.id === item.productId);
      const dispTitle = p ? getLoc(p, 'name') : item.title;
      const itemImg = item.image || (p && Array.isArray(p.media) && p.media.find(m => m.type === 'image')?.url) || '';
      const lineSum = (Number(item.price) || 0) * Math.max(1, Number(item.qty) || 1);
      const stInfo = item.orderStatus && stMap[item.orderStatus] ? stMap[item.orderStatus] : null;
      return `
        <div class="uzum-item-card">
          <input type="checkbox" class="uzum-check" ${item.checked !== false ? 'checked' : ''} onchange="toggleCartItemCheck(${idx}, this.checked)" />
          ${itemImg ? `<img class="uzum-item-img" src="${escapeHtml(itemImg)}" onclick="closeCabaniCartModal();openProductDetail('${item.productId}')" style="cursor:pointer;" />` : ''}
          <div class="uzum-item-body">
            <div style="display:flex;justify-content:space-between;gap:6px;align-items:flex-start;">
              <div class="uzum-item-title">${escapeHtml(dispTitle)}</div>
              <button type="button" class="btn-mini danger" onclick="removeCartItem(${idx})">🗑</button>
            </div>
            <div class="uzum-item-meta">
              ${item.colorName ? `<span style="display:inline-flex;align-items:center;gap:4px;"><span class="combo-color-dot" style="background:${escapeHtml(item.colorHex || '#111')};"></span>${escapeHtml(item.colorName)}</span> • ` : ''}
              ${L.sizeWord}: <b>${escapeHtml(item.size)}</b>
            </div>
            ${stInfo ? `<div style="margin-top:4px;"><span class="cart-order-pill ${stInfo.cls}">${stInfo.txt}</span>${item.adminNote ? `<div class="cart-admin-note">💬 ${escapeHtml(item.adminNote)}</div>` : ''}</div>` : ''}
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;gap:6px;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:6px;">
                <div class="qty-stepper">
                  <button type="button" onclick="stepCartItemQty(${idx}, -1)">−</button>
                  <span>${item.qty}</span>
                  <button type="button" onclick="stepCartItemQty(${idx}, 1)">+</button>
                </div>
                ${p ? `<button type="button" class="btn-mini" onclick="askProductInTelegram(getSourceProducts().find(x=>x.id==='${escapeHtml(item.productId)}'), '${escapeHtml((item.colorName || '').replace(/'/g, "\\'"))}', '${escapeHtml(item.size)}')">${askLbl}</button>` : ''}
              </div>
              <div style="font-size:13.5px;font-weight:800;color:var(--accent-gold);">${lineSum.toLocaleString('ru-RU')} ${cur}</div>
            </div>
          </div>
        </div>`;
    }).join('');

  bar.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:13.5px;">
      <span style="color:var(--text-secondary);font-weight:600;">${L.selectedSummary(checkedItems.length, selPairs)}</span>
      <span style="font-size:16px;font-weight:800;color:var(--accent-gold);">${selSum.toLocaleString('ru-RU')} ${cur}</span>
    </div>
    <button type="button" class="btn-telegram-order" style="width:100%;" ${checkedItems.length === 0 ? 'disabled' : ''} onclick="checkoutCheckedCartItems()">
      ${L.orderSelectedTg(selPairs)}
    </button>`;
}

function toggleCartItemCheck(idx, isChecked) {
  if (!state.cart[idx]) return;
  state.cart[idx].checked = isChecked;
  saveCartToStorage();
  renderCabaniCartModal();
}

function toggleCartSelectAll(isChecked) {
  state.cart.forEach(x => { x.checked = isChecked; });
  saveCartToStorage();
  renderCabaniCartModal();
}

function stepCartItemQty(idx, delta) {
  const item = state.cart[idx];
  if (!item) return;
  const next = (Number(item.qty) || 1) + delta;
  if (next < 1) {
    state.cart.splice(idx, 1);
    saveCartToStorage();
    renderCabaniCartModal();
    return;
  }
  if (item.maxQty && next > item.maxQty) {
    showToast(getCartText().maxStockToast(item.maxQty));
    return;
  }
  item.qty = next;
  saveCartToStorage();
  renderCabaniCartModal();
}

function removeCartItem(idx) {
  state.cart.splice(idx, 1);
  saveCartToStorage();
  renderCabaniCartModal();
}

function moveSavedItemToCart(pid) {
  const p = getSourceProducts().find(x => x.id === pid);
  if (!p) return;
  const cols = getProductColorsFor(p);
  if (cols.length > 0) {
    closeCabaniCartModal();
    openProductDetail(pid);
    showToast(getCartText().pickSizeAndQty);
    return;
  }
  if (Array.isArray(p.sizes) && p.sizes.length === 1) {
    const sz = String(p.sizes[0]);
    const key = `${p.id}__default__${sz}`;
    const img = (Array.isArray(p.media) && p.media.find(m => m.type === 'image'))?.url || '';
    const existing = state.cart.find(c => c.key === key);
    if (existing) {
      existing.qty++;
      existing.checked = true;
      existing.addedAt = Date.now();
    } else {
      state.cart.unshift({
        key, productId: p.id, title: getLoc(p, 'name'), article: p.article || '',
        price: Number(p.price) || 0, image: img, colorId: null, colorName: '',
        colorHex: '#111', size: sz, qty: 1, maxQty: 50, checked: true, addedAt: Date.now()
      });
    }
    saveCartToStorage();
    switchCabaniCartTab('cart');
    showToast(getCartText().addedToCart);
  } else {
    closeCabaniCartModal();
    openProductDetail(pid);
    showToast(getCartText().pickSizeAndQty);
  }
}

function clearActiveCartOrSavedTop() {
  const L = getCartText();
  if (state.activeCartTab === 'saved') {
    if (!state.savedIds.length) return;
    if (!confirm(L.clearSavedConfirm)) return;
    state.savedIds = [];
    persistCartAndSaved90d();
    updateSavedBadges();
    renderProducts();
    renderCabaniCartModal();
    showToast(L.savedCleared);
  } else {
    clearCabaniCart();
  }
}

function clearCabaniCart() {
  const L = getCartText();
  if (!state.cart.length) return;
  if (!confirm(L.clearCartConfirm)) return;
  state.cart = [];
  persistCartAndSaved90d();
  renderCabaniCartModal();
  showToast(L.cleared);
}

async function syncCartWithOrderStatuses() {
  if (!Array.isArray(state.cart) || !state.cart.length) return;
  const ids = state.cart.map(x => x.lastOrderId).filter(id => /^[0-9a-f-]{36}$/i.test(String(id || '')));
  if (!ids.length) return;
  try {
    const { data, error } = await db.rpc('get_customer_order_statuses', { p_ids: ids });
    if (error || !Array.isArray(data)) return;
    const map = {};
    data.forEach(r => { map[r.id] = r; });
    let changed = false;
    const kept = [];
    for (const item of state.cart) {
      const rec = item.lastOrderId ? map[item.lastOrderId] : null;
      if (rec) {
        if (rec.status === 'sold') {
          changed = true;
          continue;
        }
        if (item.orderStatus !== rec.status || item.adminNote !== (rec.admin_note || '')) {
          item.orderStatus = rec.status;
          item.adminNote = rec.admin_note || '';
          changed = true;
        }
      }
      kept.push(item);
    }
    if (changed) {
      state.cart = kept;
      persistCartAndSaved90d();
      renderCabaniCartModal();
    }
  } catch (_) {}
}

// ================= 16. CHECKOUT, SAMARKAND PICKUP, GPS & STRICT DB-FIRST ORDER =================
function hasValidCustomerProfile() {
  const p = state.customerProfile || {};
  return !!(p.name && p.name.trim().length >= 2 && p.phone && p.phone.replace(/\D/g, '').length >= 9);
}

async function loadCustomerProfileFromDb() {
  if (!DEVICE_TOKEN) return;
  try {
    const { data } = await db.from('customer_carts').select('customer_profile').eq('device_id', DEVICE_TOKEN).maybeSingle();
    if (data && data.customer_profile && (data.customer_profile.name || data.customer_profile.phone)) {
      state.customerProfile = { ...state.customerProfile, ...data.customer_profile };
      localStorage.setItem('cabani_customer_profile', JSON.stringify(state.customerProfile));
    }
  } catch (_) {}
}

function saveCustomerProfile(prof) {
  state.customerProfile = { ...state.customerProfile, ...prof };
  localStorage.setItem('cabani_customer_profile', JSON.stringify(state.customerProfile));
  db.from('customer_carts').upsert([{
    device_id: DEVICE_TOKEN,
    cart_data: state.cart || [],
    saved_ids: state.savedIds || [],
    customer_profile: state.customerProfile,
    updated_at: new Date().toISOString()
  }], { onConflict: 'device_id' }).then(() => {}, () => {});
}

function openCheckoutForItems(items, fromCart) {
  state.pendingCheckoutItems = items || [];
  state.pendingCheckoutFromCart = !!fromCart;
  state.checkoutEditingProfile = !hasValidCustomerProfile();
  renderCheckoutModalBody();
  document.getElementById('cabaniCheckoutModal')?.classList.add('open');
}

function closeCheckoutModal() {
  document.getElementById('cabaniCheckoutModal')?.classList.remove('open');
}

function setCheckoutDelivery(mode) {
  state.customerProfile.delivery = mode;
  if (mode === 'pickup' && !state.customerProfile.branchId) {
    state.customerProfile.branchId = SAMARKAND_BRANCHES[0].id;
    state.customerProfile.branchName = SAMARKAND_BRANCHES[0].name;
  }
  renderCheckoutModalBody();
}

function selectCheckoutBranch(branchId) {
  const br = SAMARKAND_BRANCHES.find(b => b.id === branchId) || SAMARKAND_BRANCHES[0];
  state.customerProfile.branchId = br.id;
  state.customerProfile.branchName = br.name;
  renderCheckoutModalBody();
}

function enableCheckoutProfileEdit() {
  state.checkoutEditingProfile = true;
  renderCheckoutModalBody();
}

function checkTypedAddressOnMap() {
  const inp = document.getElementById('chkAddrInp');
  const val = (inp ? inp.value : state.customerProfile.address || '').trim();
  const q = val ? (val.toLowerCase().includes('samarkand') || val.toLowerCase().includes('самарканд') ? val : `Samarkand, ${val}`) : 'Samarkand, Uzbekistan';
  const w = window.open(`https://maps.google.com/?q=${encodeURIComponent(q)}`, '_blank');
  if (!w) showToast('Google Maps: ' + q);
}

function detectGpsLocationForCheckout() {
  const l = state.lang || 'ru';
  if (!navigator.geolocation) {
    showToast('GPS qo‘llab-quvvatlanmaydi');
    return;
  }
  showToast(l === 'uz' ? '📍 Joylashuv aniqlanmoqda...' : l === 'en' ? '📍 Getting location...' : '📍 Определяем локацию...');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude.toFixed(6);
      const lng = pos.coords.longitude.toFixed(6);
      const mapLink = `https://maps.google.com/?q=${lat},${lng}`;
      const inp = document.getElementById('chkAddrInp');
      if (inp) {
        const prev = inp.value.replace(/https:\/\/maps\.google\.com\/\?q=[0-9.,-]+/g, '').trim();
        inp.value = prev ? `${prev} | ${mapLink}` : mapLink;
        state.customerProfile.address = inp.value;
      }
      showToast(l === 'uz' ? '✅ Lokatsiya biriktirildi!' : l === 'en' ? '✅ Location attached!' : '✅ Локация прикреплена!');
    },
    () => showToast(l === 'uz' ? '❌ GPS ruxsat berilmadi' : l === 'en' ? '❌ GPS permission denied' : '❌ Нет доступа к GPS'),
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function renderCheckoutModalBody() {
  const l = state.lang || 'ru';
  const cur = t('currency');
  const items = state.pendingCheckoutItems || [];
  const totalPairs = items.reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
  const totalSum = items.reduce((s, x) => s + (Number(x.price) || 0) * Math.max(1, Number(x.qty) || 1), 0);
  const prof = state.customerProfile;
  if (!prof.branchId) {
    prof.branchId = SAMARKAND_BRANCHES[0].id;
    prof.branchName = SAMARKAND_BRANCHES[0].name;
  }

  const showSavedCard = hasValidCustomerProfile() && !state.checkoutEditingProfile;
  const isDeliv = (prof.delivery || 'delivery') !== 'pickup';

  const L = {
    ru: {
      title: '📋 Оформление заказа', cancel: 'Отмена', submit: '✈️ Подтвердить и отправить',
      summary: `Товаров: ${totalPairs} пар • Итого: ${totalSum.toLocaleString('ru-RU')} ${cur}`,
      savedTitle: 'Ваши сохранённые данные:', editBtn: '✏️ Изменить',
      nameLbl: 'Имя и фамилия *', namePh: 'Иван Иванов', phoneLbl: 'Телефон *',
      delivLbl: 'Способ получения', deliv: '🚚 Доставка', pickup: '🏪 Самовывоз (Магазин)',
      pickBranchLbl: 'Выберите филиал (Самарканд) *', checkMap: '🗺 На карте ↗',
      gpsBtn: '📍 Моя локация',
      addrLbl: 'Адрес доставки *', addrPh: 'Район, улица, дом, ориентир...',
      noteLbl: 'Комментарий к заказу (необязательно)', notePh: 'Например: позвонить перед доставкой'
    },
    uz: {
      title: '📋 Buyurtmani rasmiylashtirish', cancel: 'Bekor qilish', submit: '✈️ Tasdiqlash va yuborish',
      summary: `Jami: ${totalPairs} juft • Summa: ${totalSum.toLocaleString('ru-RU')} ${cur}`,
      savedTitle: 'Saqlangan ma’lumotlaringiz:', editBtn: '✏️ O‘zgartirish',
      nameLbl: 'Ism va familiya *', namePh: 'Ali Valiyev', phoneLbl: 'Telefon raqami *',
      delivLbl: 'Olish usuli', deliv: '🚚 Yetkazib berish', pickup: '🏪 Do‘kondan olib ketish',
      pickBranchLbl: 'Filialni tanlang (Samarqand) *', checkMap: '🗺 Kartadan tekshirish ↗',
      gpsBtn: '📍 Mening lokatsiyam',
      addrLbl: 'Yetkazib berish manzili *', addrPh: 'Tuman, ko‘cha, uy, mo‘ljal...',
      noteLbl: 'Buyurtma uchun izoh (ixtiyoriy)', notePh: 'Masalan: yetkazishdan oldin qo‘ng‘iroq qiling'
    },
    en: {
      title: '📋 Checkout Details', cancel: 'Cancel', submit: '✈️ Confirm & Send Order',
      summary: `Total: ${totalPairs} pairs • Sum: ${totalSum.toLocaleString('ru-RU')} ${cur}`,
      savedTitle: 'Your saved contact details:', editBtn: '✏️ Edit',
      nameLbl: 'Full Name *', namePh: 'John Doe', phoneLbl: 'Phone Number *',
      delivLbl: 'Delivery Method', deliv: '🚚 Delivery', pickup: '🏪 Store Pickup',
      pickBranchLbl: 'Select Store Branch (Samarkand) *', checkMap: '🗺 Check on Map ↗',
      gpsBtn: '📍 My GPS',
      addrLbl: 'Delivery Address *', addrPh: 'District, street, house, landmark...',
      noteLbl: 'Order Note (optional)', notePh: 'E.g.: call before delivery'
    }
  }[l];

  const titleEl = document.getElementById('chkModalTitle');
  const cancelBtn = document.getElementById('chkCancelBtn');
  const submitBtn = document.getElementById('chkSubmitBtn');
  const bodyEl = document.getElementById('chkModalBody');
  if (titleEl) titleEl.textContent = L.title;
  if (cancelBtn) cancelBtn.textContent = L.cancel;
  if (submitBtn) submitBtn.textContent = L.submit;
  if (!bodyEl) return;

  bodyEl.innerHTML = `
    <div style="padding:10px 12px;border-radius:12px;background:var(--bg-surface-alt);font-size:13px;font-weight:700;color:var(--accent-gold);">
      🛍 ${L.summary}
    </div>

    ${showSavedCard ? `
      <div class="chk-saved-card">
        <div style="font-size:13px;line-height:1.45;">
          <div style="font-size:11px;color:var(--text-muted);font-weight:600;">${L.savedTitle}</div>
          <div><strong>👤 ${escapeHtml(prof.name)}</strong></div>
          <div>📞 ${escapeHtml(prof.phone)}</div>
        </div>
        <button type="button" class="btn-mini" onclick="enableCheckoutProfileEdit()">${L.editBtn}</button>
      </div>
    ` : `
      <div class="form-group">
        <label class="form-label">${L.nameLbl}</label>
        <input type="text" id="chkNameInp" class="form-input" value="${escapeHtml(prof.name || '')}" placeholder="${L.namePh}" />
      </div>
      <div class="form-group">
        <label class="form-label">${L.phoneLbl}</label>
        <input type="tel" id="chkPhoneInp" class="form-input" value="${escapeHtml(prof.phone || '+998 ')}" placeholder="+998 90 123 45 67" />
      </div>
    `}

    <div class="form-group">
      <label class="form-label">${L.delivLbl}</label>
      <div class="chk-delivery-tabs">
        <button type="button" class="chk-deliv-btn ${isDeliv ? 'active' : ''}" onclick="setCheckoutDelivery('delivery')">${L.deliv}</button>
        <button type="button" class="chk-deliv-btn ${!isDeliv ? 'active' : ''}" onclick="setCheckoutDelivery('pickup')">${L.pickup}</button>
      </div>
    </div>

    ${isDeliv ? `
      <div class="form-group">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
          <label class="form-label">${L.addrLbl}</label>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" id="chkGpsBtn" class="chk-map-btn" onclick="detectGpsLocationForCheckout()">${L.gpsBtn}</button>
            <button type="button" class="chk-map-btn" onclick="checkTypedAddressOnMap()">${L.checkMap}</button>
          </div>
        </div>
        <input type="text" id="chkAddrInp" class="form-input" value="${escapeHtml(prof.address || '')}" placeholder="${L.addrPh}" />
      </div>
    ` : `
      <div class="form-group">
        <label class="form-label">${L.pickBranchLbl}</label>
        <div class="chk-branch-list">
          ${SAMARKAND_BRANCHES.map(br => `
            <div class="chk-branch-card ${prof.branchId === br.id ? 'active' : ''}" onclick="selectCheckoutBranch('${br.id}')">
              <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;">
                <span>${prof.branchId === br.id ? '🔘' : '⚪'}</span>
                <span>📍 ${escapeHtml(br.name)}</span>
              </div>
              <a href="${br.mapUrl}" target="_blank" class="chk-map-btn" onclick="event.stopPropagation();">${L.checkMap}</a>
            </div>
          `).join('')}
        </div>
      </div>
    `}

    <div class="form-group">
      <label class="form-label">${L.noteLbl}</label>
      <input type="text" id="chkNoteInp" class="form-input" placeholder="${L.notePh}" />
    </div>
    <div id="chkErrMsg" style="color:var(--danger);font-size:12.5px;font-weight:700;display:none;"></div>`;
}

function checkoutCheckedCartItems() {
  const checked = (state.cart || []).filter(x => x.checked !== false);
  if (!checked.length) {
    showToast(getCartText().pickSizeAndQty);
    return;
  }
  openCheckoutForItems(checked, true);
}

function submitTelegramOrder() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const L = getCartText();

  if (state.detailCombos && state.detailCombos.length > 0) {
    openCheckoutForItems(state.detailCombos, false);
    return;
  }

  const cols = getProductColorsFor(p);
  if (cols.length > 0 && !state.selectedColor) {
    showToast(L.pickColorFirst);
    return;
  }
  if (!state.selectedSize) {
    showToast(L.pickSizeAndQty);
    return;
  }

  const activeCol = cols.find(c => c.id === state.selectedColorId) || cols[0] || null;
  let colPhoto = '';
  if (activeCol && Array.isArray(activeCol.gallery) && activeCol.gallery.length > 0) {
    colPhoto = typeof activeCol.gallery[0] === 'string' ? activeCol.gallery[0] : activeCol.gallery[0].url;
  }
  if (!colPhoto && Array.isArray(p.media)) {
    const m = p.media.find(x => x.type === 'image' && x.url);
    if (m) colPhoto = m.url;
  }

  openCheckoutForItems([{
    productId: p.id,
    product: p,
    title: getLoc(p, 'name'),
    article: p.article || '',
    price: Number(p.price) || 0,
    image: colPhoto,
    colorId: state.selectedColorId || null,
    colorName: state.selectedColor || '',
    size: String(state.selectedSize),
    qty: 1
  }], false);
}

async function finalizeCheckoutOrder() {
  const l = state.lang || 'ru';
  const prof = { ...state.customerProfile };
  const nameInp = document.getElementById('chkNameInp');
  const phoneInp = document.getElementById('chkPhoneInp');
  const addrInp = document.getElementById('chkAddrInp');
  const noteInp = document.getElementById('chkNoteInp');

  if (nameInp) prof.name = nameInp.value.trim();
  if (phoneInp) prof.phone = phoneInp.value.trim();
  if (addrInp) prof.address = addrInp.value.trim();
  const custNote = noteInp ? noteInp.value.trim() : '';

  const isDeliv = (prof.delivery || 'delivery') !== 'pickup';
  const selectedBranch = SAMARKAND_BRANCHES.find(b => b.id === prof.branchId) || SAMARKAND_BRANCHES[0];
  const finalAddr = isDeliv ? prof.address : `Филиал: ${selectedBranch.name}`;
  const delivMethodRu = isDeliv ? 'Доставка' : `Самовывоз (${selectedBranch.name})`;

  const errEl = document.getElementById('chkErrMsg');
  if (!prof.name || (prof.phone || '').replace(/\D/g, '').length < 9) {
    if (errEl) {
      errEl.style.display = 'block';
      errEl.textContent = l === 'uz'
        ? 'Ism familiya va to‘liq telefon raqamini (+998...) kiriting!'
        : l === 'en'
        ? 'Enter full name and phone (+998...)!'
        : 'Введите имя, фамилию и телефон (+998...)!';
    }
    return;
  }
  if (isDeliv && !prof.address) {
    if (errEl) {
      errEl.style.display = 'block';
      errEl.textContent = l === 'uz'
        ? 'Yetkazib berish manzilini kiriting!'
        : l === 'en'
        ? 'Enter delivery address!'
        : 'Укажите адрес доставки!';
    }
    return;
  }
  if (errEl) errEl.style.display = 'none';

  saveCustomerProfile(prof);

  const items = state.pendingCheckoutItems || [];
  const fromCart = state.pendingCheckoutFromCart;
  if (!items.length) return;

  const isDemo = items.every(it => String(it.productId).startsWith('demo-'));
  const btn = document.getElementById('chkSubmitBtn');
  if (btn) btn.disabled = true;

  try {
    if (!isDemo) {
      syncVariantsFromProductsJson();
      const orderRows = items.filter(it => !String(it.productId).startsWith('demo-')).map(it => {
        const p = it.product || getSourceProducts().find(x => x.id === it.productId);
        const ruTitle = p ? (p.name_ru || p.name_uz || p.name_en || 'CABANI') : 'CABANI';
        const ruColor = getRussianColorName(p, it.colorId, it.colorName);
        const vars = getVariantsFor(it.productId, it.colorId);
        const mv = vars.find(v => String(v.size) === String(it.size)) || null;
        return {
          product_id: String(it.productId || ''),
          product_name: ruTitle,
          article: it.article || p?.article || '',
          selected_size: ruColor ? `${it.size} | ${ruColor}` : `${it.size}`,
          color_id: String(it.colorId || ''),
          variant_id: String(mv?.id || ''),
          color_name: ruColor || '',
          qty: Math.max(1, Number(it.qty) || 1),
          price: Number(it.price) || 0,
          source: 'online',
          device_id: DEVICE_TOKEN,
          customer_name: prof.name,
          customer_phone: prof.phone,
          customer_address: finalAddr,
          delivery_method: isDeliv ? 'delivery' : 'pickup',
          customer_note: custNote || ''
        };
      });

      const rpcRes = await db.rpc('create_customer_order', { p_orders: orderRows });
      if (rpcRes.error || !rpcRes.data || !rpcRes.data.ok) {
        const errDetail = rpcRes.error?.message || rpcRes.data?.error || 'DB error';
        if (errEl) {
          errEl.style.display = 'block';
          errEl.textContent = l === 'uz'
            ? `❌ Buyurtmani bazaga saqlab bo‘lmadi (${errDetail}). Internetni tekshirib qayta urinib ko‘ring!`
            : l === 'en'
            ? `❌ Failed to save order to database (${errDetail}). Please try again!`
            : `❌ Не удалось сохранить заказ в базе (${errDetail}). Проверьте интернет и повторите!`;
        }
        return;
      }

      const ids = rpcRes.data.ids || [];
      if (Array.isArray(state.cart)) {
        items.forEach((it, idx) => {
          const cartItem = it.key ? state.cart.find(c => c.key === it.key) : null;
          if (cartItem) {
            if (ids[idx]) cartItem.lastOrderId = ids[idx];
            cartItem.orderStatus = 'new';
            cartItem.adminNote = '';
          }
        });
        persistCartAndSaved90d();
      }
    }

    const groupMap = new Map();
    let grandTotalPairs = 0;
    let grandTotalSum = 0;
    items.forEach(it => {
      const p = it.product || getSourceProducts().find(x => x.id === it.productId);
      const ruTitle = p ? (p.name_ru || p.name_uz || p.name_en || 'CABANI SHOES') : 'CABANI SHOES';
      const ruColor = getRussianColorName(p, it.colorId, it.colorName);
      const photoUrl = getExactColorPhotoUrl(p, it.colorId, it.colorName) || it.image || '';
      const unitPrice = Number(it.price) || 0;
      const qty = Math.max(1, Number(it.qty) || 1);
      const gk = `${it.productId}__${(it.colorId || ruColor || 'def').toLowerCase()}`;
      if (!groupMap.has(gk)) {
        groupMap.set(gk, {
          ruTitle,
          article: it.article || p?.article || '',
          ruColor,
          photoUrl,
          unitPrice,
          sizes: {},
          groupPairs: 0,
          groupSum: 0
        });
      }
      const g = groupMap.get(gk);
      g.sizes[String(it.size)] = (g.sizes[String(it.size)] || 0) + qty;
      g.groupPairs += qty;
      g.groupSum += unitPrice * qty;
      grandTotalPairs += qty;
      grandTotalSum += unitPrice * qty;
    });

    const groups = Array.from(groupMap.values()).map((g, idx) => {
      g.index = idx + 1;
      g.sizesLabel = Object.entries(g.sizes)
        .sort((a, b) => Number(a[0]) - Number(b[0]))
        .map(([s, q]) => `${s} (${q}x)`)
        .join(', ');
      return g;
    });

    const clientLang = l === 'uz' ? "O'zbekcha (UZ)" : l === 'en' ? 'English (EN)' : 'Русский (RU)';
    const personalFooter = [
      `Язык клиента: ${clientLang}`,
      `Клиент: ${prof.name}`,
      `Тел: ${prof.phone}`,
      `Получение: ${delivMethodRu}`,
      `Адрес: ${finalAddr}`,
      custNote ? `Комментарий: ${custNote}` : '',
      `ИТОГО К ОПЛАТЕ: ${grandTotalPairs} пар = ${grandTotalSum.toLocaleString('ru-RU')} сум`
    ].filter(Boolean).join('\n');

    if (!isDemo) {
      const photosArr = groups.map(g => g.photoUrl).filter(Boolean);
      const botHtml = `<b>Заказ CABANI SHOES:</b>\n\n` + groups.map(g =>
        `<b>${g.index}) ${escapeHtml(g.ruTitle)}</b>${g.article ? ` (${escapeHtml(g.article)})` : ''}\n` +
        `${g.ruColor ? `Цвет: <b>${escapeHtml(g.ruColor)}</b>\n` : ''}Разм: <b>${escapeHtml(g.sizesLabel)}</b>\n` +
        `Цена: ${g.unitPrice.toLocaleString('ru-RU')} x ${g.groupPairs} = <b>${g.groupSum.toLocaleString('ru-RU')} сум</b>`
      ).join('\n\n') + `\n\n` + escapeHtml(personalFooter);
      db.rpc('send_telegram_order_album', { p_photos: photosArr, p_caption: botHtml }).then(() => {}, () => {});
    }

    const buildMsg = (maxLen) => `Заказ CABANI SHOES:\n\n` + groups.map(g => [
      `${g.index}) ${maxLen && g.ruTitle.length > maxLen ? g.ruTitle.slice(0, maxLen) + '..' : g.ruTitle}${g.article ? ` (${g.article})` : ''}`,
      g.photoUrl ? `Фото: ${g.photoUrl}` : '',
      g.ruColor ? `Цвет: ${g.ruColor}` : '',
      `Разм: ${g.sizesLabel}`,
      `Цена: ${g.unitPrice.toLocaleString('ru-RU')} x ${g.groupPairs} = ${g.groupSum.toLocaleString('ru-RU')} сум`
    ].filter(Boolean).join('\n')).join('\n\n') + `\n\n${personalFooter}`;

    let msg = buildMsg(40);
    if (encodeURIComponent(msg).length > 1880) msg = buildMsg(18);
    if (encodeURIComponent(msg).length > 1900) {
      msg = `Заказ CABANI:\n` + groups.map(g =>
        `${g.index}) ${g.article || g.ruTitle.slice(0, 14)} | ${g.ruColor || '-'} | ${g.sizesLabel} = ${g.groupSum.toLocaleString('ru-RU')}` +
        (g.photoUrl ? `\n${g.photoUrl}` : '')
      ).join('\n') + `\n\n${personalFooter}`;
    }

    closeCheckoutModal();
    if (fromCart) closeCabaniCartModal();
    showToast(l === 'uz' ? '✅ Buyurtma bazaga saqlandi! Telegram ochilmoqda...' : l === 'en' ? '✅ Order saved! Opening Telegram...' : '✅ Заказ сохранён! Открываем Telegram...');

    const adminUsername = (state.settings.admin_telegram || 'cabanishoesuz').replace(/^@+/, '').trim() || 'cabanishoesuz';
    const tgUrl = `https://t.me/${adminUsername}?text=${encodeURIComponent(msg)}`;
    const w = window.open(tgUrl, '_blank');
    if (!w) window.location.href = tgUrl;
  } finally {
    if (btn) btn.disabled = false;
  }
}

// ================= 17. PRODUCT REVIEWS / COMMENTS =================
let pendingCommentImageFile = null;

function isCommentsAllowedForProduct(product) {
  if (!product) return false;
  if (state.settings.comments_enabled === false) return false;
  if (product.comments_enabled === false) return false;
  const cats = getProductCatIds(product);
  for (const cid of cats) {
    const c = state.categories.find(x => x.id === cid);
    if (c && c.comments_enabled === false) return false;
  }
  return true;
}

function syncSavedCommentAuthorUI() {
  const savedName = (localStorage.getItem('cabani_cmt_author') || '').trim();
  const bar = document.getElementById('cmtSavedAuthorBar');
  const nameSpan = document.getElementById('cmtSavedAuthorName');
  const inp = document.getElementById('cmtAuthorInput');
  if (!inp) return;
  if (savedName) {
    inp.value = savedName;
    inp.style.display = 'none';
    if (bar && nameSpan) {
      nameSpan.textContent = savedName;
      bar.style.display = 'flex';
    }
  } else {
    inp.style.display = 'block';
    if (bar) bar.style.display = 'none';
  }
}

function editSavedCommentAuthor() {
  const bar = document.getElementById('cmtSavedAuthorBar');
  const inp = document.getElementById('cmtAuthorInput');
  if (bar) bar.style.display = 'none';
  if (inp) {
    inp.style.display = 'block';
    inp.focus();
  }
}

function previewCommentImage(file) {
  pendingCommentImageFile = file || null;
  const st = document.getElementById('cmtImgStatus');
  if (st) st.textContent = file ? `📷 ${file.name}` : '';
}

async function loadProductReactionsAndComments(product) {
  const cmtSec = document.getElementById('detailCommentsSection');
  if (!cmtSec) return;
  if (!product || String(product.id).startsWith('demo-')) {
    cmtSec.style.display = 'none';
    return;
  }
  if (!isCommentsAllowedForProduct(product)) {
    cmtSec.style.display = 'none';
    return;
  }
  cmtSec.style.display = 'flex';
  syncSavedCommentAuthorUI();

  const { data: cmts } = await db
    .from('product_comments')
    .select('*')
    .eq('product_id', product.id)
    .order('created_at', { ascending: false });

  const cList = cmts || [];
  const countEl = document.getElementById('detailCommentsCount');
  const listEl = document.getElementById('detailCommentsList');
  if (countEl) countEl.textContent = cList.length;
  if (!listEl) return;

  listEl.innerHTML = cList.length === 0
    ? `<p class="form-hint" style="text-align:center;padding:8px;">—</p>`
    : cList.map(c => {
        const canEdit = c.device_token === DEVICE_TOKEN || state.adminLoggedIn;
        const dt = new Date(c.created_at).toLocaleDateString('ru-RU');
        return `<div class="comment-card">
          <div class="comment-head">
            <strong>${escapeHtml(c.author_name)}</strong>
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="color:var(--text-muted);">${dt}</span>
              ${canEdit ? `<button type="button" class="btn-mini" onclick="editCommentItem('${c.id}', false)">✏️</button>
                <button type="button" class="btn-mini danger" onclick="deleteCommentItem('${c.id}', '${escapeHtml(c.image_url || '')}', false)">🗑</button>` : ''}
            </div>
          </div>
          <div style="font-size:13.5px;white-space:pre-line;" id="cmt-txt-${c.id}">${escapeHtml(c.comment_text)}</div>
          ${c.image_url ? `<a href="${escapeHtml(c.image_url)}" target="_blank"><img src="${escapeHtml(c.image_url)}" class="comment-img" /></a>` : ''}
        </div>`;
      }).join('');
}

async function submitProductComment() {
  const p = state.activeDetailProduct;
  if (!p) return;
  const author = (document.getElementById('cmtAuthorInput')?.value || '').trim();
  const text = (document.getElementById('cmtTextInput')?.value || '').trim();
  if (!author || !text) {
    showToast('Ismingiz va izohingizni yozing / Укажите имя и текст');
    return;
  }
  const btn = document.getElementById('cmtSubmitBtn');
  if (btn) btn.disabled = true;
  try {
    localStorage.setItem('cabani_cmt_author', author);
    syncSavedCommentAuthorUI();
    let imageUrl = null;
    if (pendingCommentImageFile) {
      const blob = await compressImageFile(pendingCommentImageFile);
      const path = `comments/${Date.now()}_${Math.random().toString(36).slice(2, 7)}.webp`;
      const { error } = await db.storage.from(STORAGE_BUCKET).upload(path, blob, { contentType: 'image/webp' });
      if (!error) imageUrl = db.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
    }
    const { error } = await db.from('product_comments').insert([{
      product_id: p.id,
      product_name: p.name_ru || p.name_uz || '',
      author_name: author,
      comment_text: text,
      image_url: imageUrl,
      device_token: DEVICE_TOKEN
    }]);
    if (error) throw error;

    const textEl = document.getElementById('cmtTextInput');
    const imgEl = document.getElementById('cmtImageInput');
    const stEl = document.getElementById('cmtImgStatus');
    if (textEl) textEl.value = '';
    if (imgEl) imgEl.value = '';
    if (stEl) stEl.textContent = '';
    pendingCommentImageFile = null;
    showToast('✅ Izohingiz qo‘shildi!');
    loadProductReactionsAndComments(p);
  } catch (err) {
    showToast('Ошибка: ' + (err.message || 'Comment'));
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function editCommentItem(id, isAdminView) {
  const el = document.getElementById(`cmt-txt-${id}`) || document.getElementById(`adm-cmt-txt-${id}`);
  const currentText = el ? el.textContent : '';
  const next = prompt('Izohni tahrirlash / Редактировать отзыв:', currentText);
  if (next === null || !next.trim()) return;
  let q = db.from('product_comments').update({
    comment_text: next.trim(),
    updated_at: new Date().toISOString()
  }).eq('id', id);
  if (!state.adminLoggedIn) q = q.eq('device_token', DEVICE_TOKEN);
  await q;
  showToast(t('savedSuccess'));
  if (isAdminView && typeof window.loadAdminComments === 'function') window.loadAdminComments();
  else if (state.activeDetailProduct) loadProductReactionsAndComments(state.activeDetailProduct);
}

async function deleteCommentItem(id, imageUrl, isAdminView) {
  if (!confirm('Izohni o‘chirasizmi? / Удалить отзыв?')) return;
  if (imageUrl) await deleteMediaFromStorage([{ url: imageUrl }]);
  let q = db.from('product_comments').delete().eq('id', id);
  if (!state.adminLoggedIn) q = q.eq('device_token', DEVICE_TOKEN);
  await q;
  showToast(t('deletedSuccess'));
  if (isAdminView && typeof window.loadAdminComments === 'function') window.loadAdminComments();
  else if (state.activeDetailProduct) loadProductReactionsAndComments(state.activeDetailProduct);
}

// ================= 18. IN-APP CUSTOMER CHAT, REACTIONS & PURCHASE OFFERS =================
const chatTrCache = {};
let lastKnownUnreadByCust = 0;

function getV31LocaleText(lang) {
  const l = lang || state.lang || 'ru';
  return {
    ru: {
      offerBadge: '🛍 Предложение к покупке',
      yesBuyBtn: '✅ Да, покупаю',
      noLaterBtn: '🕒 Нет, позже',
      statusAccepted: '✅ Вы подтвердили — заказ открыт',
      statusLater: '🛒 Отложено в вашу корзину',
      custClickedYesMsg: '✅ Клиент нажал «Да, покупаю» и открыл оформление заказа!',
      custClickedLaterMsg: '🔖 Клиент нажал «Нет, позже» — модель автоматически сохранена в корзине.',
      savedToCartToast: '🛒 Товар добавлен в корзину! Вы сможете оформить его в любое время.',
      newAdminMsgToast: '💬 Новое сообщение от администратора!'
    },
    uz: {
      offerBadge: '🛍 Xarid taklifi',
      yesBuyBtn: '✅ Ha, sotib olaman',
      noLaterBtn: '🕒 Yo‘q, keyinroq',
      statusAccepted: '✅ Siz tasdiqladingiz — buyurtma ochildi',
      statusLater: '🛒 Keyinroq xarid uchun savatingizga qo‘shildi',
      custClickedYesMsg: '✅ Mijoz «Ha, sotib olaman» tugmasini bosib buyurtma oynasini ochdi!',
      custClickedLaterMsg: '🔖 Mijoz «Yo‘q, keyinroq» dedi — mahsulot avtomatik savatchasiga qo‘shildi.',
      savedToCartToast: '🛒 Savatchaga qo‘shildi! Istalgan vaqt buyurtma qilishingiz mumkin.',
      newAdminMsgToast: '💬 Admindan yangi xabar keldi!'
    },
    en: {
      offerBadge: '🛍 Purchase Offer',
      yesBuyBtn: '✅ Yes, I’ll buy it',
      noLaterBtn: '🕒 No, maybe later',
      statusAccepted: '✅ Confirmed — checkout opened',
      statusLater: '🛒 Saved to your cart for later',
      custClickedYesMsg: '✅ Customer clicked "Yes, I\'ll buy it" and opened the checkout form!',
      custClickedLaterMsg: '🔖 Customer clicked "No, maybe later" — item was automatically added to their cart.',
      savedToCartToast: '🛒 Added to your cart! You can complete your purchase anytime.',
      newAdminMsgToast: '💬 New message from admin!'
    }
  }[l];
}

async function autoTranslateChatText(text, fromLang, toLang) {
  if (!text || !text.trim() || fromLang === toLang) return null;
  const key = `${fromLang}_${toLang}_${text}`;
  if (chatTrCache[key]) return chatTrCache[key];
  try {
    const out = await translateSmart(text, fromLang || 'auto', toLang);
    if (out && out.trim() && out.trim().toLowerCase() !== text.trim().toLowerCase()) {
      chatTrCache[key] = out.trim();
      return chatTrCache[key];
    }
  } catch (_) {}
  return null;
}

function getCustomerCanonicalThreadId() {
  return localStorage.getItem('cabani_chat_thread_id') || localStorage.getItem('cabani_device_token') || DEVICE_TOKEN;
}

async function syncUnifiedThreadWithDb() {
  const p = state.customerProfile || {};
  const curId = getCustomerCanonicalThreadId();
  try {
    const { data } = await db.rpc('sync_and_merge_customer_chat', {
      p_device_id: curId,
      p_name: p.name || '',
      p_phone: p.phone || '',
      p_address: p.address || '',
      p_lang: state.lang || 'ru'
    });
    if (data && data.ok && data.thread_id) {
      localStorage.setItem('cabani_chat_thread_id', data.thread_id);
      localStorage.setItem('cabani_device_token', data.thread_id);
      if (data.address && !state.customerProfile.address) {
        state.customerProfile.address = data.address;
        localStorage.setItem('cabani_customer_profile', JSON.stringify(state.customerProfile));
      }
      return data.thread_id;
    }
  } catch (_) {}
  return curId;
}

function showOrHideChatGate() {
  const gate = document.getElementById('custChatIntroGate');
  const chatBox = document.getElementById('custChatBox');
  const inputBar = document.querySelector('#cabaniCustomerChatModal .chat-input-bar');
  if (!gate || !chatBox || !inputBar) return true;

  if (hasValidCustomerProfile()) {
    gate.style.display = 'none';
    chatBox.style.display = 'flex';
    inputBar.style.display = 'flex';
    return true;
  }

  chatBox.style.display = 'none';
  inputBar.style.display = 'none';
  gate.style.display = 'flex';
  const l = state.lang || 'ru';
  const G = {
    ru: {
      title: '👋 Представьтесь перед началом чата',
      hint: 'Укажите имя, фамилию и номер телефона — вся история ваших сообщений и заказов будет сохранена в одном чате.',
      nameLbl: 'Имя и фамилия *', namePh: 'Иван Иванов',
      phoneLbl: 'Телефон *', btn: '💬 Начать чат'
    },
    uz: {
      title: '👋 Chatni boshlashdan oldin tanishtiring',
      hint: 'Ism familiya va telefon raqamingizni kiriting — barcha yozishmalar va buyurtmalaringiz tarixi saqlanadi.',
      nameLbl: 'Ism va familiya *', namePh: 'Ali Valiyev',
      phoneLbl: 'Telefon raqami *', btn: '💬 Chatni boshlash'
    },
    en: {
      title: '👋 Introduce yourself first',
      hint: 'Enter your full name and phone — all your messages and orders will stay linked in one chat history.',
      nameLbl: 'Full Name *', namePh: 'John Doe',
      phoneLbl: 'Phone *', btn: '💬 Start Chat'
    }
  }[l];

  gate.innerHTML = `
    <div style="font-size:15px;font-weight:800;">${G.title}</div>
    <p class="form-hint">${G.hint}</p>
    <div class="form-group">
      <label class="form-label">${G.nameLbl}</label>
      <input type="text" id="chatGateNameInp" class="form-input" value="${escapeHtml(state.customerProfile?.name || '')}" placeholder="${G.namePh}" />
    </div>
    <div class="form-group">
      <label class="form-label">${G.phoneLbl}</label>
      <input type="tel" id="chatGatePhoneInp" class="form-input" value="${escapeHtml(state.customerProfile?.phone || '+998 ')}" placeholder="+998 90 123 45 67" />
    </div>
    <div id="chatGateErr" style="color:var(--danger);font-size:12px;font-weight:700;display:none;"></div>
    <button type="button" class="btn-primary" style="width:100%;" onclick="submitChatIntroGate()">${G.btn}</button>`;
  return false;
}

async function submitChatIntroGate() {
  const l = state.lang || 'ru';
  const n = (document.getElementById('chatGateNameInp')?.value || '').trim();
  const ph = (document.getElementById('chatGatePhoneInp')?.value || '').trim();
  const errEl = document.getElementById('chatGateErr');
  if (n.length < 2 || ph.replace(/\D/g, '').length < 9) {
    if (errEl) {
      errEl.style.display = 'block';
      errEl.textContent = l === 'uz'
        ? 'Ism familiya va to‘g‘ri telefon raqamini (+998...) kiriting!'
        : l === 'en'
        ? 'Enter full name and valid phone (+998...)!'
        : 'Укажите имя и корректный номер телефона (+998...)!';
    }
    return;
  }
  saveCustomerProfile({ name: n, phone: ph });
  const card = state.pendingChatCard || null;
  state.pendingChatCard = null;
  await syncUnifiedThreadWithDb();
  showOrHideChatGate();
  await openCustomerChatModal(card);
}

function refreshCustomerChatHeaderTexts() {
  const l = state.lang || 'ru';
  const titleEl = document.getElementById('custChatTitle');
  const clrBtn = document.getElementById('custClearHistoryBtn');
  const inp = document.getElementById('custChatInput');
  if (titleEl) titleEl.textContent = l === 'uz' ? '💬 CABANI SHOES bilan chat' : l === 'en' ? '💬 Chat with CABANI SHOES' : '💬 Чат с CABANI SHOES';
  if (clrBtn) clrBtn.textContent = l === 'uz' ? '🗑 Tarixni tozalash' : l === 'en' ? '🗑 Clear History' : '🗑 Очистить историю';
  if (inp) inp.placeholder = l === 'uz' ? 'Xabar yozing...' : l === 'en' ? 'Type a message...' : 'Напишите сообщение...';
}

function toggleReactionPopover(ev, msgId) {
  if (ev) ev.stopPropagation();
  const pop = document.getElementById(`react-pop-${msgId}`);
  const wasOpen = pop && pop.classList.contains('open');
  document.querySelectorAll('.chat-react-popover.open').forEach(el => el.classList.remove('open'));
  if (pop && !wasOpen) pop.classList.add('open');
}

function buildCompactReactionHtml(m, isAdm) {
  const myReact = isAdm ? m.reaction_admin : m.reaction_customer;
  const theirReact = isAdm ? m.reaction_customer : m.reaction_admin;

  const activePills = [];
  if (theirReact) {
    activePills.push(`<span class="chat-active-reaction-pill" title="Reaction">${theirReact}</span>`);
  }
  if (myReact) {
    activePills.push(`<button type="button" class="chat-active-reaction-pill" onclick="toggleReactionPopover(event, '${m.id}')">${myReact}</button>`);
  }
  const plusBtnHtml = !myReact
    ? `<button type="button" class="chat-plus-react-btn" onclick="toggleReactionPopover(event, '${m.id}')">+😊</button>`
    : '';
  const popoverHtml = `
    <div id="react-pop-${m.id}" class="chat-react-popover" onclick="event.stopPropagation()">
      ${CHAT_REACTIONS.map(em => `<button type="button" class="chat-pop-emoji ${myReact === em ? 'selected' : ''}" onclick="toggleChatReaction('${m.id}', '${em}', ${isAdm})">${em}</button>`).join('')}
    </div>`;

  return `<div class="chat-react-bar">${activePills.join('')}${plusBtnHtml}${popoverHtml}</div>`;
}

async function toggleChatReaction(msgId, emoji, isAdminView) {
  document.querySelectorAll('.chat-react-popover.open').forEach(el => el.classList.remove('open'));
  const col = isAdminView ? 'reaction_admin' : 'reaction_customer';
  const list = isAdminView ? (state.adminActiveChatMsgs || []) : (state.chatMessages || []);
  const msg = list.find(x => String(x.id) === String(msgId));
  const nextVal = (msg && msg[col] === emoji) ? null : emoji;
  await db.from('chat_messages').update({ [col]: nextVal }).eq('id', msgId);
  if (isAdminView && typeof window.openAdminChatThread === 'function') {
    await window.openAdminChatThread(state.adminActiveThreadId);
  } else {
    await loadCustomerChatMessages();
  }
}

function buildOfferCardHtml(m, isAdm) {
  const pc = m.product_card;
  if (!pc || pc.type !== 'purchase_offer') return '';
  const L = getV31LocaleText();
  const title = state.lang === 'uz' ? (pc.title_uz || pc.title) : pc.title;
  const qty = Math.max(1, Number(pc.qty) || 1);
  const totalPrice = (Number(pc.price) || 0) * qty;
  const status = pc.status || 'pending';

  let actionArea = '';
  if (status === 'pending' && !isAdm) {
    actionArea = `
      <div class="chat-offer-btns">
        <button type="button" class="btn-offer-yes" onclick="respondToPurchaseOffer('${m.id}', 'yes')">${L.yesBuyBtn}</button>
        <button type="button" class="btn-offer-later" onclick="respondToPurchaseOffer('${m.id}', 'later')">${L.noLaterBtn}</button>
      </div>`;
  } else if (status === 'pending' && isAdm) {
    actionArea = `<div class="offer-status-tag later">⏳ Mijoz javobi kutilmoqda...</div>`;
  } else if (status === 'accepted') {
    actionArea = `<div class="offer-status-tag accepted">${L.statusAccepted}</div>`;
  } else if (status === 'later') {
    actionArea = `<div class="offer-status-tag later">${L.statusLater}</div>`;
  }

  return `
    <div class="chat-offer-box" data-v31-offer="${m.id}" data-offer-status="${escapeHtml(status)}">
      <div class="chat-offer-head"><span>${L.offerBadge}</span>${pc.article ? `<span>${escapeHtml(pc.article)}</span>` : ''}</div>
      <div class="chat-offer-prod">
        ${pc.photo ? `<img src="${escapeHtml(pc.photo)}" alt="" />` : ''}
        <div style="min-width:0;flex:1;font-size:12.5px;">
          <div style="font-weight:800;font-size:13.5px;">${escapeHtml(title)}</div>
          <div style="color:var(--text-secondary);margin-top:2px;">
            ${pc.color ? `🎨 <strong>${escapeHtml(pc.color)}</strong> • ` : ''}📏 <strong>${escapeHtml(pc.size || '—')}</strong> • 🔢 <strong>${qty}</strong>
          </div>
          <div style="font-weight:800;color:var(--accent-gold);margin-top:3px;">${totalPrice.toLocaleString('ru-RU')} ${t('currency')}</div>
        </div>
      </div>
      ${actionArea}
    </div>`;
}

async function renderCustomerChatMessages(boxEl, messages, viewerRole = 'customer') {
  if (!boxEl) return;
  const viewerLang = state.lang || 'ru';
  const isAdm = viewerRole === 'admin';
  if (!messages || !messages.length) {
    boxEl.innerHTML = `<p class="form-hint" style="text-align:center;margin:auto;">💬 ${viewerLang === 'uz' ? 'Savolingizni yoki rasmni yuboring, tezda javob beramiz!' : viewerLang === 'en' ? 'Send a message or photo, we reply fast!' : 'Напишите ваш вопрос или отправьте фото, мы быстро ответим!'}</p>`;
    return;
  }

  const translatedMap = {};
  await Promise.all(messages.map(async m => {
    if (m.sender_role !== viewerRole && m.message_text && m.sender_lang && m.sender_lang !== viewerLang) {
      const tr = await autoTranslateChatText(m.message_text, m.sender_lang, viewerLang);
      if (tr) translatedMap[m.id] = tr;
    }
  }));

  boxEl.innerHTML = messages.map(m => {
    const isMine = m.sender_role === viewerRole;
    const dt = new Date(m.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const pc = m.product_card;
    let attachmentHtml = '';
    if (pc && pc.type === 'purchase_offer') {
      attachmentHtml = buildOfferCardHtml(m, isAdm);
    } else if (pc && (pc.type === 'chat_image' || (!pc.title && pc.image_url))) {
      const imgU = escapeHtml(pc.image_url || pc.photo || '');
      attachmentHtml = `<a href="${imgU}" target="_blank" rel="noopener"><img src="${imgU}" class="chat-uploaded-img" style="max-width:220px;max-height:240px;border-radius:10px;object-fit:contain;display:block;margin-top:4px;" alt="Chat photo" /></a>`;
    } else if (pc && (pc.title || pc.photo)) {
      attachmentHtml = `
        <div class="chat-prod-card" onclick="${!isAdm && pc.id ? `closeCustomerChatModal();openProductDetail('${escapeHtml(pc.id)}')` : ''}">
          ${pc.photo ? `<img src="${escapeHtml(pc.photo)}" alt="" />` : ''}
          <div style="min-width:0;font-size:12px;">
            <div style="font-weight:700;">${escapeHtml(viewerLang === 'uz' ? (pc.title_uz || pc.title) : pc.title)}</div>
            <div>${pc.color ? `🎨 ${escapeHtml(pc.color)} ` : ''}${pc.size ? `• 📏 ${escapeHtml(pc.size)}` : ''}</div>
            <div style="font-weight:700;">${Number(pc.price || 0).toLocaleString('ru-RU')} ${t('currency')}</div>
          </div>
        </div>`;
    }

    const trText = translatedMap[m.id];
    return `
      <div class="chat-msg ${isMine ? 'mine' : 'theirs'}">
        ${attachmentHtml}
        ${m.message_text ? `<div style="white-space:pre-line;">${escapeHtml(m.message_text)}</div>` : ''}
        ${trText ? `<div class="chat-translated-note">🌐 ${escapeHtml(trText)}</div>` : ''}
        <div class="chat-msg-meta">
          <span>${escapeHtml(m.sender_name || '')} • ${dt}${m.is_edited ? ' (ред.)' : ''}</span>
          <span class="chat-msg-actions">
            ${isMine ? `<button type="button" class="chat-act-btn" onclick="editChatMsg('${m.id}', ${isAdm})">✏️</button>
              <button type="button" class="chat-act-btn" onclick="deleteChatMsg('${m.id}', ${isAdm})">🗑</button>` : ''}
          </span>
        </div>
        ${buildCompactReactionHtml(m, isAdm)}
      </div>`;
  }).join('');

  boxEl.scrollTop = boxEl.scrollHeight;
}

async function loadCustomerChatMessages() {
  const devId = getCustomerCanonicalThreadId();
  const { data } = await db.from('chat_messages').select('*').eq('device_id', devId).order('created_at', { ascending: true });
  const custCut = localStorage.getItem('cabani_customer_cleared_chat_at');
  state.chatMessages = (data || []).filter(m => !custCut || new Date(m.created_at).getTime() > new Date(custCut).getTime());
  await db.from('chat_threads').update({ unread_by_customer: 0 }).eq('device_id', devId).then(() => {}, () => {});
  const badge = document.getElementById('chatHeaderBadge');
  if (badge) {
    badge.textContent = '0';
    badge.classList.remove('show');
  }
  lastKnownUnreadByCust = 0;
  await renderCustomerChatMessages(document.getElementById('custChatBox'), state.chatMessages, 'customer');
}

async function openCustomerChatModal(productCard = null) {
  refreshCustomerChatHeaderTexts();
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('cabaniCustomerChatModal')?.classList.add('open');

  if (!showOrHideChatGate()) {
    state.pendingChatCard = productCard;
    return;
  }

  const devId = await syncUnifiedThreadWithDb();

  if (productCard) {
    const l = state.lang || 'ru';
    const p = state.customerProfile || {};
    const autoQuestion = l === 'uz'
      ? `Assalomu alaykum! Shu model haqida so‘ramoqchi edim: ${productCard.title_uz || productCard.title}${productCard.size ? ` (${productCard.size}-razmer)` : ''}`
      : l === 'en'
      ? `Hello! I would like to ask about: ${productCard.title}${productCard.size ? ` (size ${productCard.size})` : ''}`
      : `Здравствуйте! Вопрос по модели: ${productCard.title}${productCard.size ? ` (размер ${productCard.size})` : ''}`;

    const { data: ex } = await db.from('chat_threads').select('*').eq('device_id', devId).maybeSingle();
    await db.from('chat_threads').upsert([{
      device_id: devId,
      customer_name: p.name || ex?.customer_name || 'Mijoz',
      customer_phone: p.phone || ex?.customer_phone || '',
      customer_address: p.address || ex?.customer_address || '',
      customer_lang: l,
      last_message: autoQuestion.slice(0, 120),
      unread_by_admin: (Number(ex?.unread_by_admin) || 0) + 1,
      unread_by_customer: 0,
      updated_at: new Date().toISOString()
    }], { onConflict: 'device_id' });

    await db.from('chat_messages').insert([{
      device_id: devId,
      sender_role: 'customer',
      sender_name: p.name || 'Mijoz',
      sender_lang: l,
      message_text: autoQuestion,
      product_card: productCard
    }]);
  }

  await loadCustomerChatMessages();
  registerV31Interval('customerChatModalPoll', () => {
    if (document.getElementById('cabaniCustomerChatModal')?.classList.contains('open')) {
      loadCustomerChatMessages();
    }
  }, 4000);
}

function closeCustomerChatModal() {
  document.getElementById('cabaniCustomerChatModal')?.classList.remove('open');
  if (ActiveTimers.customerChatModalPoll) {
    clearInterval(ActiveTimers.customerChatModalPoll);
    delete ActiveTimers.customerChatModalPoll;
  }
  if (!document.getElementById('productDetailModal')?.classList.contains('open')) {
    document.getElementById('overlay')?.classList.remove('open');
  }
}

async function sendCustomerChatMessage() {
  if (!showOrHideChatGate()) return;
  const inp = document.getElementById('custChatInput');
  const txt = (inp?.value || '').trim();
  if (!txt) return;
  inp.value = '';

  const tid = await syncUnifiedThreadWithDb();
  const p = state.customerProfile || {};
  const { data: ex } = await db.from('chat_threads').select('*').eq('device_id', tid).maybeSingle();
  await db.from('chat_threads').upsert([{
    device_id: tid,
    customer_name: p.name || ex?.customer_name || 'Mijoz',
    customer_phone: p.phone || ex?.customer_phone || '',
    customer_address: p.address || ex?.customer_address || '',
    customer_lang: state.lang || 'ru',
    last_message: txt.slice(0, 120),
    unread_by_admin: (Number(ex?.unread_by_admin) || 0) + 1,
    unread_by_customer: 0,
    updated_at: new Date().toISOString()
  }], { onConflict: 'device_id' });

  await db.from('chat_messages').insert([{
    device_id: tid,
    sender_role: 'customer',
    sender_name: p.name || 'Mijoz',
    sender_lang: state.lang || 'ru',
    message_text: txt,
    product_card: null
  }]);

  await loadCustomerChatMessages();
}

async function handleCustomerChatPhotoSelected(file) {
  if (!file) return;
  const l = state.lang || 'ru';
  const inp = document.getElementById('custChatPhotoInput');
  const gate = document.getElementById('custChatIntroGate');
  if (gate && gate.style.display !== 'none') {
    showToast(l === 'uz' ? 'Avval ismingiz va telefoningizni kiriting!' : l === 'en' ? 'Please enter your name & phone first!' : 'Сначала введите имя и телефон!');
    if (inp) inp.value = '';
    return;
  }
  showToast(l === 'uz' ? '⏳ Rasm yuklanmoqda...' : l === 'en' ? '⏳ Uploading photo...' : '⏳ Загрузка фото...');
  try {
    const fmt = await detectRealMediaFormat(file);
    const blob = (!fmt.isVideo && fmt.ext !== 'gif') ? await compressImageFile(file) : new Blob([file], { type: fmt.mime });
    const ext = (!fmt.isVideo && fmt.ext !== 'gif') ? 'webp' : fmt.ext;
    const mime = (!fmt.isVideo && fmt.ext !== 'gif') ? 'image/webp' : fmt.mime;
    const path = `chat/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await db.storage.from(STORAGE_BUCKET).upload(path, blob, { contentType: mime });
    if (error) throw error;
    const imgUrl = db.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;

    const tid = getCustomerCanonicalThreadId();
    const capEl = document.getElementById('custChatInput');
    const cap = (capEl?.value || '').trim();
    if (capEl) capEl.value = '';

    const p = state.customerProfile || {};
    const { data: ex } = await db.from('chat_threads').select('*').eq('device_id', tid).maybeSingle();
    await db.from('chat_threads').upsert([{
      device_id: tid,
      customer_name: p.name || ex?.customer_name || 'Mijoz',
      customer_phone: p.phone || ex?.customer_phone || '',
      customer_address: p.address || ex?.customer_address || '',
      customer_lang: state.lang || 'ru',
      last_message: cap ? `📷 ${cap}` : '📷 Фото',
      unread_by_admin: (Number(ex?.unread_by_admin) || 0) + 1,
      unread_by_customer: 0,
      updated_at: new Date().toISOString()
    }], { onConflict: 'device_id' });

    await db.from('chat_messages').insert([{
      device_id: tid,
      sender_role: 'customer',
      sender_name: p.name || 'Mijoz',
      sender_lang: state.lang || 'ru',
      message_text: cap,
      product_card: { type: 'chat_image', image_url: imgUrl }
    }]);

    await loadCustomerChatMessages();
    showToast(l === 'uz' ? '✅ Rasm yuborildi!' : l === 'en' ? '✅ Photo sent!' : '✅ Фото отправлено!');
  } catch (e) {
    showToast('❌ ' + (e.message || 'Error'));
  } finally {
    if (inp) inp.value = '';
  }
}

function clearCustomerOwnChatHistory() {
  const l = state.lang || 'ru';
  if (!confirm(l === 'uz' ? 'Chat tarixini o‘zingiz uchun tozalaysizmi?' : l === 'en' ? 'Clear chat history on your device?' : 'Очистить историю чата у себя?')) return;
  localStorage.setItem('cabani_customer_cleared_chat_at', new Date().toISOString());
  state.chatMessages = [];
  const box = document.getElementById('custChatBox');
  const clearedTxt = l === 'uz' ? '🧹 Chat tarixi tozalandi.' : l === 'en' ? '🧹 Chat history cleared.' : '🧹 История чата очищена.';
  if (box) box.innerHTML = `<p class="form-hint" style="text-align:center;margin:auto;">${clearedTxt}</p>`;
  showToast(clearedTxt);
}

async function editChatMsg(msgId, oldTextOrIsAdm, isAdminFlag) {
  const isAdminView = typeof oldTextOrIsAdm === 'boolean' ? oldTextOrIsAdm : !!isAdminFlag;
  const list = isAdminView ? (state.adminActiveChatMsgs || []) : (state.chatMessages || []);
  const found = list.find(x => String(x.id) === String(msgId));
  const initialText = typeof oldTextOrIsAdm === 'string' ? oldTextOrIsAdm : (found?.message_text || '');
  const next = prompt(state.lang === 'uz' ? 'Xabarni tahrirlash:' : 'Редактировать сообщение:', initialText);
  if (next === null || !next.trim()) return;
  await db.from('chat_messages').update({ message_text: next.trim(), is_edited: true }).eq('id', msgId);
  if (isAdminView && typeof window.openAdminChatThread === 'function') {
    await window.openAdminChatThread(state.adminActiveThreadId);
  } else {
    await loadCustomerChatMessages();
  }
}

async function deleteChatMsg(msgId, isAdminView) {
  if (!confirm(state.lang === 'uz' ? 'Xabarni o‘chirasizmi?' : 'Удалить сообщение?')) return;
  await db.from('chat_messages').delete().eq('id', msgId);
  if (isAdminView && typeof window.openAdminChatThread === 'function') {
    await window.openAdminChatThread(state.adminActiveThreadId);
  } else {
    await loadCustomerChatMessages();
  }
}

async function pushAutomatedChatNotice(deviceId, senderRole, senderName, text, productCard = null) {
  if (!deviceId || !text) return;
  const { data: ex } = await db.from('chat_threads').select('*').eq('device_id', deviceId).maybeSingle();
  const isAdm = senderRole === 'admin';
  await db.from('chat_threads').upsert([{
    device_id: deviceId,
    customer_name: ex?.customer_name || state.customerProfile?.name || 'Mijoz',
    customer_phone: ex?.customer_phone || state.customerProfile?.phone || '',
    customer_address: ex?.customer_address || state.customerProfile?.address || '',
    customer_lang: ex?.customer_lang || state.lang || 'ru',
    last_message: String(text).slice(0, 120),
    unread_by_admin: isAdm ? (Number(ex?.unread_by_admin) || 0) : ((Number(ex?.unread_by_admin) || 0) + 1),
    unread_by_customer: isAdm ? ((Number(ex?.unread_by_customer) || 0) + 1) : 0,
    updated_at: new Date().toISOString()
  }], { onConflict: 'device_id' });

  await db.from('chat_messages').insert([{
    device_id: deviceId,
    sender_role: senderRole,
    sender_name: senderName,
    sender_lang: state.lang || 'ru',
    message_text: text,
    product_card: productCard
  }]);
}

async function respondToPurchaseOffer(msgId, decision) {
  const msg = (state.chatMessages || []).find(m => String(m.id) === String(msgId));
  if (!msg || !msg.product_card) return;
  const pc = { ...msg.product_card };
  const L = getV31LocaleText();
  const devId = getCustomerCanonicalThreadId();
  const prodId = pc.productId || pc.id;
  const p = getSourceProducts().find(x => x.id === prodId) || (state.allProducts || []).find(x => x.id === prodId);

  if (decision === 'yes') {
    pc.status = 'accepted';
    await db.from('chat_messages').update({ product_card: pc }).eq('id', msgId);
    msg.product_card = pc;

    await pushAutomatedChatNotice(devId, 'customer', state.customerProfile?.name || 'Mijoz', L.custClickedYesMsg, null);

    const checkoutItem = {
      productId: prodId,
      product: p || null,
      article: pc.article || p?.article || '',
      price: Number(pc.price) || Number(p?.price) || 0,
      colorId: pc.colorId || null,
      colorName: pc.color || '',
      size: String(pc.size || ((p?.sizes && p.sizes[0]) ? p.sizes[0] : '41')),
      qty: Math.max(1, Number(pc.qty) || 1),
      image: pc.photo || (p?.media && p.media[0]?.url) || ''
    };

    closeCustomerChatModal();
    openCheckoutForItems([checkoutItem], false);
  } else if (decision === 'later') {
    pc.status = 'later';
    await db.from('chat_messages').update({ product_card: pc }).eq('id', msgId);
    msg.product_card = pc;

    const szVal = String(pc.size || ((p?.sizes && p.sizes[0]) ? p.sizes[0] : '41'));
    const colName = pc.color || '';
    const colId = pc.colorId || null;
    const qtyVal = Math.max(1, Number(pc.qty) || 1);
    const comboKey = `${prodId}__${colId || colName || 'default'}__${szVal}`;

    let colHex = '#111111';
    if (p && Array.isArray(p.colors)) {
      const mc = p.colors.find(c => [c.ru, c.uz, c.en, c.name].some(n => n && n.toLowerCase() === colName.toLowerCase()));
      if (mc && mc.hex) colHex = mc.hex;
    }

    if (!Array.isArray(state.cart)) state.cart = [];
    const existing = state.cart.find(item => item.key === comboKey);
    if (existing) {
      existing.qty = (Number(existing.qty) || 1) + qtyVal;
      existing.checked = true;
      existing.addedAt = Date.now();
    } else {
      state.cart.unshift({
        key: comboKey,
        productId: prodId,
        title: pc.title || p?.name_ru || 'CABANI',
        article: pc.article || p?.article || '',
        price: Number(pc.price) || Number(p?.price) || 0,
        image: pc.photo || (p?.media && p.media[0]?.url) || '',
        colorId: colId,
        colorName: colName,
        colorHex: colHex,
        size: szVal,
        qty: qtyVal,
        maxQty: 50,
        checked: true,
        addedAt: Date.now()
      });
    }

    persistCartAndSaved90d();
    await pushAutomatedChatNotice(devId, 'customer', state.customerProfile?.name || 'Mijoz', L.custClickedLaterMsg, null);
    showToast(L.savedToCartToast);
    await loadCustomerChatMessages();
  }
}

async function pollCustomerUnreadMessagesV31() {
  try {
    const devId = getCustomerCanonicalThreadId();
    const { data: th } = await db.from('chat_threads').select('unread_by_customer, last_message').eq('device_id', devId).maybeSingle();
    const unreadCnt = Math.max(0, Number(th?.unread_by_customer) || 0);
    const chatModalOpen = document.getElementById('cabaniCustomerChatModal')?.classList.contains('open');
    const badge = document.getElementById('chatHeaderBadge');

    if (chatModalOpen && unreadCnt > 0) {
      await db.from('chat_threads').update({ unread_by_customer: 0 }).eq('device_id', devId).then(() => {}, () => {});
      if (badge) {
        badge.textContent = '0';
        badge.classList.remove('show');
      }
      lastKnownUnreadByCust = 0;
      await loadCustomerChatMessages();
      return;
    }

    if (badge) {
      badge.textContent = unreadCnt;
      badge.classList.toggle('show', unreadCnt > 0);
    }

    if (unreadCnt > lastKnownUnreadByCust && !chatModalOpen) {
      showToast(getV31LocaleText().newAdminMsgToast);
    }
    lastKnownUnreadByCust = unreadCnt;
  } catch (_) {}
}

// ================= 19. FULLSCREEN LIGHTBOX ZOOM (PINCH, DRAG, WHEEL, SWIPE) =================
const lbState = {
  open: false, images: [], index: 0, scale: 1, tx: 0, ty: 0,
  dragging: false, dragStartX: 0, dragStartY: 0, startTx: 0, startTy: 0,
  pinchDist: 0, pinchScale: 1, swipeX: 0, swipeY: 0, lastTap: 0
};
let lightboxEventsBound = false;

function clampLightboxPan() {
  const img = document.getElementById('clbImg');
  if (!img) return;
  const maxX = Math.max(0, ((img.clientWidth * lbState.scale) - window.innerWidth * 0.9) / 2 + 80);
  const maxY = Math.max(0, ((img.clientHeight * lbState.scale) - window.innerHeight * 0.72) / 2 + 80);
  lbState.tx = Math.max(-maxX, Math.min(maxX, lbState.tx));
  lbState.ty = Math.max(-maxY, Math.min(maxY, lbState.ty));
}

function applyLightboxTransform() {
  const img = document.getElementById('clbImg');
  const pct = document.getElementById('clbZoomPct');
  if (img) img.style.transform = `translate3d(${lbState.tx}px, ${lbState.ty}px, 0) scale(${lbState.scale})`;
  if (pct) pct.textContent = `${Math.round(lbState.scale * 100)}%`;
}

function setLightboxScale(next) {
  lbState.scale = Math.max(1, Math.min(4.5, Number(next) || 1));
  if (lbState.scale <= 1.01) {
    lbState.scale = 1;
    lbState.tx = 0;
    lbState.ty = 0;
  } else {
    clampLightboxPan();
  }
  applyLightboxTransform();
}

function resetLightboxTransform() {
  lbState.scale = 1;
  lbState.tx = 0;
  lbState.ty = 0;
  applyLightboxTransform();
}

function renderLightboxSlide() {
  const img = document.getElementById('clbImg');
  if (!img || !lbState.images.length) return;
  img.src = lbState.images[lbState.index];
  const ctr = document.getElementById('clbCounter');
  if (ctr) ctr.textContent = `${lbState.index + 1} / ${lbState.images.length}`;
  const multi = lbState.images.length > 1;
  document.getElementById('clbPrevBtn')?.classList.toggle('show', multi);
  document.getElementById('clbNextBtn')?.classList.toggle('show', multi);
  resetLightboxTransform();
}

function stepLightbox(dir) {
  if (lbState.images.length > 1) {
    lbState.index = (lbState.index + dir + lbState.images.length) % lbState.images.length;
    renderLightboxSlide();
  }
}

function openLightbox(images, startIndex) {
  if (!images || !images.length) return;
  initLightboxEvents();
  const root = document.getElementById('cabaniLightbox');
  if (!root) return;
  lbState.images = images;
  lbState.index = Math.max(0, Math.min(images.length - 1, startIndex || 0));
  lbState.open = true;
  renderLightboxSlide();
  root.classList.add('open');
}

function closeLightbox() {
  document.getElementById('cabaniLightbox')?.classList.remove('open');
  lbState.open = false;
  resetLightboxTransform();
}

function initLightboxEvents() {
  if (lightboxEventsBound) return;
  const stage = document.getElementById('clbStage');
  if (!stage) return;
  lightboxEventsBound = true;

  document.getElementById('clbCloseBtn')?.addEventListener('click', closeLightbox);
  document.getElementById('clbPrevBtn')?.addEventListener('click', (ev) => { ev.stopPropagation(); stepLightbox(-1); });
  document.getElementById('clbNextBtn')?.addEventListener('click', (ev) => { ev.stopPropagation(); stepLightbox(1); });
  document.getElementById('clbZoomInBtn')?.addEventListener('click', (ev) => { ev.stopPropagation(); setLightboxScale(lbState.scale + 0.5); });
  document.getElementById('clbZoomOutBtn')?.addEventListener('click', (ev) => { ev.stopPropagation(); setLightboxScale(lbState.scale - 0.5); });
  document.getElementById('clbResetBtn')?.addEventListener('click', (ev) => { ev.stopPropagation(); resetLightboxTransform(); });

  stage.addEventListener('dblclick', (ev) => {
    ev.preventDefault();
    lbState.scale > 1.05 ? resetLightboxTransform() : setLightboxScale(2.5);
  });
  stage.addEventListener('wheel', (ev) => {
    ev.preventDefault();
    setLightboxScale(lbState.scale + (ev.deltaY < 0 ? 0.35 : -0.35));
  }, { passive: false });

  stage.addEventListener('mousedown', (ev) => {
    if (lbState.scale <= 1) return;
    lbState.dragging = true;
    lbState.dragStartX = ev.clientX;
    lbState.dragStartY = ev.clientY;
    lbState.startTx = lbState.tx;
    lbState.startTy = lbState.ty;
    stage.classList.add('dragging');
  });
  window.addEventListener('mousemove', (ev) => {
    if (!lbState.open || !lbState.dragging) return;
    lbState.tx = lbState.startTx + (ev.clientX - lbState.dragStartX);
    lbState.ty = lbState.startTy + (ev.clientY - lbState.dragStartY);
    clampLightboxPan();
    applyLightboxTransform();
  });
  window.addEventListener('mouseup', () => {
    if (lbState.dragging) {
      lbState.dragging = false;
      stage.classList.remove('dragging');
    }
  });

  const touchDist = (ts) => Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY);
  stage.addEventListener('touchstart', (ev) => {
    if (ev.touches.length === 2) {
      lbState.dragging = false;
      lbState.pinchDist = touchDist(ev.touches);
      lbState.pinchScale = lbState.scale;
    } else if (ev.touches.length === 1) {
      const now = Date.now();
      if (now - lbState.lastTap < 280) {
        ev.preventDefault();
        lbState.scale > 1.05 ? resetLightboxTransform() : setLightboxScale(2.5);
        lbState.lastTap = 0;
        return;
      }
      lbState.lastTap = now;
      lbState.swipeX = ev.touches[0].clientX;
      lbState.swipeY = ev.touches[0].clientY;
      if (lbState.scale > 1) {
        lbState.dragging = true;
        lbState.dragStartX = ev.touches[0].clientX;
        lbState.dragStartY = ev.touches[0].clientY;
        lbState.startTx = lbState.tx;
        lbState.startTy = lbState.ty;
      }
    }
  }, { passive: false });

  stage.addEventListener('touchmove', (ev) => {
    if (ev.touches.length === 2 && lbState.pinchDist > 0) {
      ev.preventDefault();
      setLightboxScale(lbState.pinchScale * (touchDist(ev.touches) / lbState.pinchDist));
    } else if (ev.touches.length === 1 && lbState.dragging && lbState.scale > 1) {
      ev.preventDefault();
      lbState.tx = lbState.startTx + (ev.touches[0].clientX - lbState.dragStartX);
      lbState.ty = lbState.startTy + (ev.touches[0].clientY - lbState.dragStartY);
      clampLightboxPan();
      applyLightboxTransform();
    }
  }, { passive: false });

  stage.addEventListener('touchend', (ev) => {
    if (ev.touches.length < 2) lbState.pinchDist = 0;
    if (ev.touches.length === 0) {
      if (!lbState.dragging && lbState.scale <= 1.02 && lbState.images.length > 1 && ev.changedTouches.length === 1) {
        const dx = ev.changedTouches[0].clientX - lbState.swipeX;
        const dy = ev.changedTouches[0].clientY - lbState.swipeY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) stepLightbox(dx < 0 ? 1 : -1);
      }
      lbState.dragging = false;
    }
  });

  const detailTrackEl = document.getElementById('detailMediaTrack');
  if (detailTrackEl) {
    detailTrackEl.addEventListener('click', (ev) => {
      const clickedImg = ev.target.closest('img');
      if (!clickedImg) return;
      const allImgs = Array.from(detailTrackEl.querySelectorAll('.detail-slide img'));
      const urls = allImgs.map(el => el.getAttribute('src')).filter(Boolean);
      const idx = Math.max(0, allImgs.indexOf(clickedImg));
      if (urls.length) openLightbox(urls, idx);
    });
  }
}

// ================= 20. OVERLAYS, GLOBAL LISTENERS & APP INIT =================
function openSidebar() {
  ensureWhatsAppAlwaysVisible();
  closeAllOverlays();
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById('sidebar')?.classList.add('open');
}

function closeAllOverlays() {
  document.getElementById('overlay')?.classList.remove('open');
  document.getElementById('sidebar')?.classList.remove('open');
  document.querySelectorAll('.modal-sheet').forEach(m => m.classList.remove('open'));
}

document.addEventListener('click', (e) => {
  const wrap = document.getElementById('langDropdown');
  if (wrap && !wrap.contains(e.target)) wrap.classList.remove('open');
  document.querySelectorAll('.chat-react-popover.open').forEach(el => el.classList.remove('open'));
});

document.addEventListener('keydown', (e) => {
  if (lbState.open) {
    if (e.key === 'Escape') { e.stopImmediatePropagation(); closeLightbox(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); return; }
    if (e.key === '+' || e.key === '=') { e.preventDefault(); setLightboxScale(lbState.scale + 0.5); return; }
    if (e.key === '-') { e.preventDefault(); setLightboxScale(lbState.scale - 0.5); return; }
  }
  if (e.key === 'Escape') {
    if (document.getElementById('cabaniCustomerChatModal')?.classList.contains('open')) closeCustomerChatModal();
    else if (document.getElementById('cabaniCheckoutModal')?.classList.contains('open')) closeCheckoutModal();
    else if (document.getElementById('cabaniCartModal')?.classList.contains('open')) closeCabaniCartModal();
    else if (document.getElementById('sizeChartModal')?.classList.contains('open')) closeSizeChartModal();
    else if (document.getElementById('productFormModal')?.classList.contains('open')) {
      if (typeof window.closeProductFormModal === 'function') window.closeProductFormModal();
      else closeAllOverlays();
    } else if (document.getElementById('productDetailModal')?.classList.contains('open')) closeProductDetail();
    else closeAllOverlays();
  }
});

// Expose Part 2 globals cleanly for inline handlers and 4_admin_panel.js
Object.assign(window, {
  renderCategories, selectCategory, openPersonalModal, applyPersonalToFilters,
  savePersonalization, disablePersonalization, renderPersonalBar,
  buildFilterSizesGrid, openFilterModal, toggleFilterSize, applyFilters, resetFilters,
  toggleSearch, onSearchInput, clearSearch, getFilteredProducts,
  renderProducts, getDiscountBadgeText, renderProductCard, onCardScroll, toggleDiscountDisplay,
  addRecentlyViewed, clearRecentlyViewed, renderRecentlyViewed, renderMiniCard,
  toggleSave, updateSavedBadges, toggleSavedView, openSavedFromSidebar,
  convertUrlToJpegFile, shareProduct, toggleDemoMode, resetAllToHome,
  openProductDetail, closeProductDetail, renderProductDetailContent,
  onDetailGalleryScroll, goToDetailSlide, scrollDetailGallery,
  selectDetailColor, selectDetailSize, stepDetailComboQty, removeDetailCombo,
  renderDetailSelectedCombosUI, toggleDetailDiscountDisplay, toggleDetailSave,
  shareDetailProduct, renderSimilarModels, toggleCabaniAcc, renderDetailAccordionsAndStd,
  upgradeDetailBar, askProductInTelegram,
  openSizeChartModal, closeSizeChartModal, renderCabaniSizeChart, onFootCmInput, applyRecommendedSize,
  getCartText, updateCartBadges, persistCartAndSaved90d, saveCartToStorage, restoreCartAndSaved90d,
  addSelectedCombosToCart, openCabaniCartModal, closeCabaniCartModal, switchCabaniCartTab,
  renderCabaniCartModal, toggleCartItemCheck, toggleCartSelectAll, stepCartItemQty,
  removeCartItem, moveSavedItemToCart, clearActiveCartOrSavedTop, clearCabaniCart,
  syncCartWithOrderStatuses,
  loadCustomerProfileFromDb, saveCustomerProfile, hasValidCustomerProfile,
  openCheckoutForItems, closeCheckoutModal, setCheckoutDelivery, selectCheckoutBranch,
  enableCheckoutProfileEdit, checkTypedAddressOnMap, detectGpsLocationForCheckout,
  renderCheckoutModalBody, renderCheckoutModalV19: renderCheckoutModalBody,
  checkoutCheckedCartItems, submitTelegramOrder, finalizeCheckoutOrder,
  isCommentsAllowedForProduct, syncSavedCommentAuthorUI, editSavedCommentAuthor,
  previewCommentImage, loadProductReactionsAndComments, submitProductComment,
  editCommentItem, deleteCommentItem,
  getCustomerCanonicalThreadId, syncUnifiedThreadWithDb, showOrHideChatGate, submitChatIntroGate,
  refreshCustomerChatHeaderTexts, toggleReactionPopover, buildCompactReactionHtml, toggleChatReaction,
  buildOfferCardHtml, renderCustomerChatMessages, renderEnhancedChatBox: renderCustomerChatMessages,
  openCustomerChatModal, closeCustomerChatModal, loadCustomerChatMessages,
  sendCustomerChatMessage, handleCustomerChatPhotoSelected, clearCustomerOwnChatHistory,
  editChatMsg, deleteChatMsg, pushAutomatedChatNotice, respondToPurchaseOffer,
  pollCustomerUnreadMessagesV31,
  initLightboxEvents, openLightbox, closeLightbox, stepLightbox, setLightboxScale, resetLightboxTransform,
  openSidebar, closeAllOverlays, initApp
});

async function initApp() {
  renderSkeleton();
  applyLanguageUI();
  buildFilterSizesGrid();
  if (typeof window.buildPfColorPalette === 'function') window.buildPfColorPalette();
  updateSavedBadges();
  await restoreCartAndSaved90d();
  loadCustomerProfileFromDb();
  if (typeof window.purgeExpiredTrash === 'function') window.purgeExpiredTrash(false);
  await restoreAdminSession();
  await fetchStorefrontData();

  const initialTheme = state.theme || state.settings.default_theme || 'light';
  setTheme(initialTheme, false);
  applyEffectiveDesign();
  applySiteSettingsLinks();

  if (state.personal && state.personal.enabled) applyPersonalToFilters();

  const urlParams = new URLSearchParams(window.location.search);
  const deepProductId = urlParams.get('product');
  if (deepProductId && deepProductId.startsWith('demo-') && state.products.length === 0) {
    state.demoMode = true;
  }

  renderPromoBanner();
  renderHeroSlider();
  renderCategories();
  renderPersonalBar();
  renderProducts();
  renderRecentlyViewed();
  renderCabaniSizeChart();
  updateCartBadges();

  if (deepProductId) {
    const found = getSourceProducts().find(x => x.id === deepProductId);
    if (found) openProductDetail(found.id);
  }

  syncCartWithOrderStatuses();
  pollCustomerUnreadMessagesV31();
  registerV31Interval('customerUnreadPoll', pollCustomerUnreadMessagesV31, 4000);
  initLightboxEvents();
}

window.addEventListener('DOMContentLoaded', initApp);

// ============================================================================
// CABANI SHOES — mijoz_v3_1.js (3-BOSQICH, 1/2-QISM)
// Original 3_mijoz_client.js OXIRIGA ulanadi.
// Aksessuar & Oyoq kiyim Meta-Engine, Katalog Kartochkasi, Razmersiz Miqdor (- 1 +)
// va Dinamik Akkordeonlar (SQL migratsiyasiz 100% mos).
// ============================================================================

(function () {
  const ONE_SIZE_TOKEN = 'ONE_SIZE';
  const LEGACY_NOSIZE_SET = new Set([
    'one_size', 'onesize', 'one size', 'количество', 'кол-во', 'miqdor', 'soni',
    'qty', 'quantity', 'standard', 'стандарт', 'standart', 'без размера', 'razmersiz',
    'nosize', 'no_size', '-', '—', ''
  ]);

  const ACC_KEYWORDS_RE = /(сумк|портфел|барсетк|кошел|кошелёк|ремен|ремн|рюкзак|клатч|визитниц|ключниц|обложк|аксессуар|чемодан|дорожн|sumka|portfel|barsetka|hamyon|kamar|ryukzak|klatch|aksessuar|bag|briefcase|wallet|belt|backpack|clutch|accessor|cardholder)/i;

  const CABANI_ACC_SPECS_CATALOG = [
    { key: 'leather', ru: 'Натуральная кожа', uz: 'Tabiiy charm', en: 'Genuine Leather', icon: 'shield' },
    { key: 'handmade', ru: 'Ручная работа', uz: 'Qo‘l mehnati', en: 'Handcrafted', icon: 'star' },
    { key: 'turkey', ru: 'Производство Турция', uz: 'Turkiya ishlab chiqarishi', en: 'Made in Turkey', icon: 'globe' },
    { key: 'italy', ru: 'Итальянский дизайн', uz: 'Italiya dizayni', en: 'Italian Design', icon: 'crown' },
    { key: 'waterproof', ru: 'Влагостойкая пропитка', uz: 'Namlikdan himoya', en: 'Water Resistant', icon: 'drop' },
    { key: 'metal_hardware', ru: 'Металлическая фурнитура', uz: 'Metall furnitura', en: 'Metal Hardware', icon: 'shield' },
    { key: 'laptop_slot', ru: 'Отделение для ноутбука', uz: 'Noutbuk bo‘limi', en: 'Laptop Compartment', icon: 'grid' },
    { key: 'a4_fit', ru: 'Помещается формат A4', uz: 'A4 hujjat sig‘adi', en: 'Fits A4 Documents', icon: 'grid' },
    { key: 'shoulder_strap', ru: 'Съёмный плечевой ремень', uz: 'Yechiladigan yelka kamari', en: 'Detachable Strap', icon: 'wave' },
    { key: 'gift_box', ru: 'Подарочная упаковка', uz: 'Sovg‘a qutisi bilan', en: 'Gift Box Included', icon: 'crown' },
    { key: 'rfid_safe', ru: 'Защита карт', uz: 'Karta bo‘limlari', en: 'Card Slots', icon: 'check' },
    { key: 'warranty', ru: 'Гарантия качества', uz: 'Sifat kafolati', en: 'Quality Guarantee', icon: 'check' }
  ];

  // ================= 1. META & PRODUCT TYPE ENGINE =================
  function isNoSizeToken(sz) {
    return LEGACY_NOSIZE_SET.has(String(sz ?? '').trim().toLowerCase());
  }

  function extractRawProductMeta(p) {
    if (!p || !Array.isArray(p.specs)) return null;
    return p.specs.find(s => s && typeof s === 'object' && s._cabani_meta === true) || null;
  }

  function getVisibleProductSpecs(p) {
    if (!p || !Array.isArray(p.specs)) return [];
    return p.specs.filter(s => !(s && typeof s === 'object' && s._cabani_meta === true));
  }

  function collectProductRawSizes(p) {
    const out = [];
    if (!p) return out;
    const vars = (state.productVariants || []).filter(v => v.product_id === p.id);
    if (vars.length) {
      vars.forEach(v => { if (v.size !== undefined && v.size !== null) out.push(String(v.size).trim()); });
    }
    if (!out.length && Array.isArray(p.colors)) {
      p.colors.forEach(c => {
        if (Array.isArray(c.sizes)) {
          c.sizes.forEach(s => { if (s && s.size !== undefined) out.push(String(s.size).trim()); });
        }
      });
    }
    if (!out.length && Array.isArray(p.sizes)) {
      p.sizes.forEach(s => { if (s !== undefined && s !== null) out.push(String(s).trim()); });
    }
    return out;
  }

  function getProductMeta(p) {
    const raw = extractRawProductMeta(p);
    if (raw) {
      const pt = (raw.product_type === 'accessory' || raw.product_type === 'accessory_sized') ? raw.product_type : 'shoes';
      const isAcc = pt !== 'shoes';
      return {
        _cabani_meta: true,
        product_type: pt,
        show_size_chart: raw.show_size_chart !== undefined ? !!raw.show_size_chart : !isAcc,
        show_material: raw.show_material !== undefined ? !!raw.show_material : true,
        show_sole: raw.show_sole !== undefined ? !!raw.show_sole : !isAcc,
        show_delivery: raw.show_delivery !== undefined ? !!raw.show_delivery : true,
        show_store: raw.show_store !== undefined ? !!raw.show_store : true,
        dim_ru: String(raw.dim_ru || '').trim(),
        dim_uz: String(raw.dim_uz || '').trim(),
        dim_en: String(raw.dim_en || '').trim()
      };
    }

    // Legacy mahsulotlarni avtomatik aniqlash (masalan "Количество" razmerli sumkalar)
    const rawSizes = collectProductRawSizes(p);
    const hasOnlyNoSize = rawSizes.length > 0 && rawSizes.every(sz => isNoSizeToken(sz));
    const hasNumericShoeSize = rawSizes.some(sz => {
      const n = Number(sz);
      return Number.isFinite(n) && n >= 34 && n <= 49;
    });
    const catText = typeof getCategoryLabel === 'function' ? getCategoryLabel(p) : '';
    const textBlob = `${p?.name_ru || ''} ${p?.name_uz || ''} ${p?.name_en || ''} ${catText}`;
    const looksLikeAccessory = ACC_KEYWORDS_RE.test(textBlob);

    let inferredType = 'shoes';
    if (hasOnlyNoSize) {
      inferredType = 'accessory';
    } else if (looksLikeAccessory && !hasNumericShoeSize) {
      const realSizes = rawSizes.filter(sz => !isNoSizeToken(sz));
      inferredType = realSizes.length > 0 ? 'accessory_sized' : 'accessory';
    }

    const isAcc = inferredType !== 'shoes';
    return {
      _cabani_meta: true,
      product_type: inferredType,
      show_size_chart: !isAcc,
      show_material: true,
      show_sole: !isAcc,
      show_delivery: true,
      show_store: true,
      dim_ru: '',
      dim_uz: '',
      dim_en: ''
    };
  }

  function isAccessoryProduct(p) {
    if (!p) return false;
    return getProductMeta(p).product_type !== 'shoes';
  }

  function isUnsizedAccessory(p) {
    if (!p) return false;
    return getProductMeta(p).product_type === 'accessory';
  }

  function getProductDimText(p) {
    if (!p) return '';
    const m = getProductMeta(p);
    const l = state.lang || 'ru';
    if (l === 'uz') return m.dim_uz || m.dim_ru || m.dim_en || '';
    if (l === 'en') return m.dim_en || m.dim_ru || m.dim_uz || '';
    return m.dim_ru || m.dim_uz || m.dim_en || '';
  }

  function getUnitLabel(pOrType, lang) {
    const l = lang || state.lang || 'ru';
    let isAcc = false;
    if (typeof pOrType === 'string') {
      isAcc = pOrType === 'accessory' || pOrType === 'accessory_sized';
    } else if (pOrType && typeof pOrType === 'object') {
      isAcc = isAccessoryProduct(pOrType);
    }
    if (isAcc) {
      return l === 'uz' ? 'dona' : l === 'en' ? 'pcs' : 'шт.';
    }
    return l === 'uz' ? 'juft' : l === 'en' ? 'pairs' : 'пар';
  }

  function getMixedUnitLabel(items, lang) {
    const l = lang || state.lang || 'ru';
    const arr = Array.isArray(items) ? items : [];
    if (!arr.length) return getUnitLabel('shoes', l);
    let hasShoes = false;
    let hasAcc = false;
    arr.forEach(it => {
      const p = it.product || (state.allProducts || []).find(x => x.id === it.productId) || getSourceProducts().find(x => x.id === it.productId);
      const isAcc = it.productType ? it.productType !== 'shoes' : (p ? isAccessoryProduct(p) : isNoSizeToken(it.size));
      if (isAcc) hasAcc = true;
      else hasShoes = true;
    });
    if (hasAcc && !hasShoes) return getUnitLabel('accessory', l);
    if (hasShoes && !hasAcc) return getUnitLabel('shoes', l);
    return l === 'uz' ? 'dona' : l === 'en' ? 'pcs' : 'шт.';
  }

  function formatSizeDisplay(sz, p) {
    if (isNoSizeToken(sz)) return '';
    if (p && isUnsizedAccessory(p)) return '';
    return String(sz || '').trim();
  }

  function getAccessoryColorStock(p, colorId) {
    if (!p) return null;
    const vars = getVariantsFor(p.id, colorId);
    if (vars.length > 0) {
      return vars.reduce((sum, v) => sum + Math.max(0, (Number(v.physical_qty) || 0) - (Number(v.reserved_qty) || 0)), 0);
    }
    const cols = getProductColorsFor(p);
    const activeCol = (colorId ? cols.find(c => c.id === colorId) : cols[0]) || null;
    if (activeCol && Array.isArray(activeCol.sizes) && activeCol.sizes.length > 0) {
      return activeCol.sizes.reduce((sum, s) => sum + Math.max(0, Number(s.qty ?? s.physical_qty ?? 0)), 0);
    }
    return activeCol && activeCol.in_stock === false ? 0 : null;
  }

  function revealBoxSafe(el) {
    if (!el) return;
    el.classList.add('show');
    el.style.display = '';
    if (getComputedStyle(el).display === 'none') {
      el.style.display = 'block';
    }
  }

  function hideBoxSafe(el) {
    if (!el) return;
    el.classList.remove('show');
    el.style.display = 'none';
  }

  // ================= 2. CATALOG CARD & SHARE OVERRIDES =================
  window.renderProductCard = function (p) {
    const title = getLoc(p, 'name');
    const isSaved = state.savedIds.includes(p.id);
    const hasDisc = p.old_price && Number(p.old_price) > Number(p.price);
    const mode = state.discountDisplayMode[p.id] || 'percent';
    const discText = getDiscountBadgeText(p, mode);
    const showNew = isNewProduct(p);
    const cols = getProductColorsFor(p);
    const meta = getProductMeta(p);
    const unsized = meta.product_type === 'accessory';
    const dimTxt = getProductDimText(p);

    const firstColGallery = (cols.length > 0 && Array.isArray(cols[0].gallery) && cols[0].gallery.length > 0)
      ? cols[0].gallery.map(x => (typeof x === 'string' ? { type: 'image', url: x } : x))
      : null;
    const media = (Array.isArray(p.media) && p.media.length > 0)
      ? p.media
      : (firstColGallery || [{ type: 'image', url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80' }]);

    const slidesHtml = media.map(m => m.type === 'video'
      ? `<div class="card-slide"><div class="card-video-thumb"><span>▶</span></div></div>`
      : `<div class="card-slide"><img src="${escapeHtml(m.url)}" loading="lazy" alt="${escapeHtml(title)}" /></div>`
    ).join('');

    const dotsHtml = media.length > 1
      ? `<div class="card-dots">${media.map((_, i) => `<span class="card-dot ${i === 0 ? 'active' : ''}"></span>`).join('')}</div>`
      : '';

    const colorDotsHtml = cols.length > 0
      ? `<div class="card-colors-row">${cols.slice(0, 5).map(c => `<span class="color-dot-sm ${c.in_stock === false ? 'out' : ''}" style="background:${escapeHtml(c.hex)};" title="${escapeHtml(getColorName(c))}"></span>`).join('')}${cols.length > 5 ? `<span style="font-size:10px;color:var(--text-muted);">+${cols.length - 5}</span>` : ''}</div>`
      : '';

    const totalAvail = getProductTotalAvailable(p);
    const lowInfo = getLowStockInfo(p);

    let subMetaHtml = '';
    if (unsized) {
      if (dimTxt) {
        subMetaHtml = `<div class="card-acc-tag">📐 ${escapeHtml(dimTxt)}</div>`;
      } else {
        const l = state.lang || 'ru';
        const accTag = l === 'uz' ? 'Aksessuar' : l === 'en' ? 'Accessory' : 'Аксессуар';
        subMetaHtml = `<div class="card-acc-tag">👜 ${accTag}</div>`;
      }
    } else {
      const pVars = (state.productVariants || []).filter(v => v.product_id === p.id);
      const rawSizes = pVars.length > 0
        ? [...new Set(pVars.filter(v => (Number(v.physical_qty) || 0) > 0).map(v => String(v.size)))]
        : (Array.isArray(p.sizes) ? p.sizes.map(String) : []);
      const cleanSizes = rawSizes.filter(s => !isNoSizeToken(s)).sort((a, b) => Number(a) - Number(b));
      if (cleanSizes.length > 0) {
        subMetaHtml = `<div class="card-sizes">${cleanSizes.slice(0, 6).map(s => `<span class="size-tag">${escapeHtml(s)}</span>`).join('')}</div>`;
      } else if (dimTxt) {
        subMetaHtml = `<div class="card-acc-tag">📐 ${escapeHtml(dimTxt)}</div>`;
      }
    }

    return `
      <article class="product-card ${totalAvail === 0 ? 'sold-out' : ''}" data-id="${p.id}" onclick="openProductDetail('${p.id}')">
        <div class="card-media-box">
          <div class="card-media-track" onscroll="onCardScroll(this)">${slidesHtml}</div>
          ${dotsHtml}
          <div class="card-badges">
            ${showNew ? `<span class="badge-new">NEW</span>` : ''}
            ${hasDisc ? `<span class="badge-discount" onclick="event.stopPropagation(); toggleDiscountDisplay('${p.id}')" title="Click to toggle % / sum">${discText}</span>` : ''}
            ${totalAvail === 0
              ? `<span class="badge-low-stock" style="background:#374151;">${t('outOfStock')}</span>`
              : (lowInfo && lowInfo.show ? `<span class="badge-low-stock">${escapeHtml(lowInfo.text)}</span>` : '')}
          </div>
          <button class="card-save-btn ${isSaved ? 'saved' : ''}" onclick="event.stopPropagation(); toggleSave('${p.id}')" aria-label="Save">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
        </div>
        <div class="card-body">
          <div class="card-cat-label">${escapeHtml(getCategoryLabel(p))}</div>
          <div class="card-title">${escapeHtml(title)}</div>
          ${colorDotsHtml}
          ${subMetaHtml}
          <div class="card-price-row">
            <span class="price-current">${formatPrice(p.price)}</span>
            ${hasDisc ? `<span class="price-old">${formatPrice(p.old_price)}</span>` : ''}
          </div>
        </div>
      </article>`;
  };

  window.shareProduct = async function (p) {
    if (!p) return;
    const title = getLoc(p, 'name');
    const url = `${window.location.origin}${window.location.pathname}?product=${encodeURIComponent(p.id)}`;
    const cols = getProductColorsFor(p);
    const availColors = cols.filter(c => c.in_stock !== false).map(c => getColorName(c)).join(', ');
    const unsized = isUnsizedAccessory(p);
    const dimTxt = getProductDimText(p);
    const sizesList = unsized ? [] : (Array.isArray(p.sizes) ? p.sizes.filter(s => !isNoSizeToken(s)) : []);
    const icon = isAccessoryProduct(p) ? '👜' : '👞';

    const lines = [
      `${icon} ${title}${p.article ? ` (${p.article})` : ''}`,
      `💰 ${formatPrice(p.price)}${p.old_price > p.price ? ` (~${formatPrice(p.old_price)}~)` : ''}`,
      dimTxt ? `📐 ${dimTxt}` : '',
      sizesList.length ? `📏 ${t('chooseSizes')}: ${sizesList.join(', ')}` : '',
      availColors ? `🎨 ${t('colorsLabel')}: ${availColors}` : '',
      `🔗 ${url}`
    ].filter(Boolean).join('\n');

    let firstImgUrl = null;
    if (state.activeDetailProduct && state.activeDetailProduct.id === p.id && state.selectedColorId) {
      const selCol = cols.find(c => c.id === state.selectedColorId);
      if (selCol && Array.isArray(selCol.gallery) && selCol.gallery.length > 0) {
        firstImgUrl = typeof selCol.gallery[0] === 'string' ? selCol.gallery[0] : selCol.gallery[0].url;
      }
    }
    if (!firstImgUrl && Array.isArray(p.media)) {
      const m = p.media.find(x => x.type === 'image' && x.url);
      if (m) firstImgUrl = m.url;
    }
    if (!firstImgUrl) {
      const colWithImg = cols.find(c => Array.isArray(c.gallery) && c.gallery.length > 0);
      if (colWithImg) firstImgUrl = typeof colWithImg.gallery[0] === 'string' ? colWithImg.gallery[0] : colWithImg.gallery[0].url;
    }

    if (navigator.share) {
      try {
        if (firstImgUrl && navigator.canShare) {
          const jpegFile = await convertUrlToJpegFile(firstImgUrl, 'cabani-item.jpg');
          if (jpegFile && navigator.canShare({ files: [jpegFile] })) {
            await navigator.share({ title: 'CABANI SHOES', text: lines, files: [jpegFile] });
            return;
          }
        }
        await navigator.share({ title: 'CABANI SHOES', text: lines, url });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try { await navigator.clipboard.writeText(lines); } catch (_) {}
    showToast(t('copiedShare'));
  };

  // ================= 3. DETAIL MODAL: UNSIZED ACCESSORY QTY (- 1 +) & ACCORDIONS =================
  state.detailAccQty = 1;

  function renderAccessoryDetailQtyBox() {
    const p = state.activeDetailProduct;
    const accBlock = document.getElementById('detailAccessoryQtyBlock');
    if (!p || !accBlock) return;
    const l = state.lang || 'ru';
    const unit = getUnitLabel(p, l);
    const stock = getAccessoryColorStock(p, state.selectedColorId);
    const outOfStock = stock === 0;
    const maxQty = stock !== null ? stock : 20;

    if (outOfStock) {
      state.detailAccQty = 0;
    } else {
      state.detailAccQty = Math.max(1, Math.min(maxQty, Number(state.detailAccQty) || 1));
    }

    const qtyLbl = document.getElementById('detailAccQtyLabel');
    const stockHint = document.getElementById('detailAccStockHint');
    const valEl = document.getElementById('detailAccQtyVal');
    const minusBtn = document.getElementById('detailAccQtyMinus');
    const plusBtn = document.getElementById('detailAccQtyPlus');
    const totalEl = document.getElementById('detailAccLineTotal');

    if (qtyLbl) {
      qtyLbl.textContent = l === 'uz' ? 'Miqdorni tanlang' : l === 'en' ? 'Select Quantity' : 'Выберите количество';
    }
    if (stockHint) {
      if (outOfStock) {
        stockHint.textContent = t('outOfStock');
        stockHint.style.color = 'var(--danger)';
      } else if (stock !== null) {
        stockHint.textContent = l === 'uz'
          ? `Omborda: ${stock} ${unit}`
          : l === 'en'
          ? `In stock: ${stock} ${unit}`
          : `В наличии: ${stock} ${unit}`;
        stockHint.style.color = stock <= 3 ? 'var(--warning)' : 'var(--success)';
      } else {
        stockHint.textContent = l === 'uz' ? 'Mavjud' : l === 'en' ? 'In stock' : 'В наличии';
        stockHint.style.color = 'var(--success)';
      }
    }

    if (valEl) valEl.textContent = outOfStock ? '0' : String(state.detailAccQty);
    if (minusBtn) minusBtn.disabled = outOfStock || state.detailAccQty <= 1;
    if (plusBtn) plusBtn.disabled = outOfStock || state.detailAccQty >= maxQty;

    if (totalEl) {
      const lineSum = (Number(p.price) || 0) * Math.max(1, state.detailAccQty);
      totalEl.textContent = outOfStock
        ? t('outOfStock')
        : `${state.detailAccQty} ${unit} × ${Number(p.price || 0).toLocaleString('ru-RU')} = ${lineSum.toLocaleString('ru-RU')} ${t('currency')}`;
    }
  }

  function stepAccessoryDetailQty(delta) {
    const p = state.activeDetailProduct;
    if (!p || !isUnsizedAccessory(p)) return;
    const stock = getAccessoryColorStock(p, state.selectedColorId);
    if (stock === 0) {
      showToast(t('outOfStock'));
      return;
    }
    const maxQty = stock !== null ? stock : 20;
    const next = (Number(state.detailAccQty) || 1) + Number(delta || 0);
    if (next < 1) {
      state.detailAccQty = 1;
    } else if (next > maxQty) {
      state.detailAccQty = maxQty;
      const l = state.lang || 'ru';
      const u = getUnitLabel(p, l);
      showToast(l === 'uz'
        ? `Omborda ko‘pi bilan ${maxQty} ${u} qolgan`
        : l === 'en'
        ? `Only ${maxQty} ${u} left in stock`
        : `На складе осталось максимум ${maxQty} ${u}`);
    } else {
      state.detailAccQty = next;
    }
    renderAccessoryDetailQtyBox();
  }

  function applyDetailProductTypeUI() {
    const p = state.activeDetailProduct;
    if (!p) return;
    const meta = getProductMeta(p);
    const unsized = meta.product_type === 'accessory';
    const accBlock = document.getElementById('detailAccessoryQtyBlock');
    const sizesGrid = document.getElementById('detailSizesGrid');
    const sizeLabel = document.getElementById('detailSizeLabelText');
    const sizeHint = document.getElementById('selectedSizeHint');
    const sizeChartBtn = document.getElementById('detailSizeChartBtn');
    const combosMount = document.getElementById('detailSelectedCombosMount');
    const stdAlert = document.getElementById('detailSizeStdAlert');
    const dimRow = document.getElementById('detailAccDimensionsRow');

    // Gabaritlar qatori (barcha aksessuarlarda kiritilgan bo'lsa chiqadi)
    const dimTxt = getProductDimText(p);
    if (dimRow) {
      if (dimTxt) {
        const l = state.lang || 'ru';
        const dLbl = l === 'uz' ? 'O‘lchamlari' : l === 'en' ? 'Dimensions' : 'Габариты';
        dimRow.innerHTML = `<span>📐 <strong>${dLbl}:</strong> ${escapeHtml(dimTxt)}</span>`;
        revealBoxSafe(dimRow);
      } else {
        dimRow.innerHTML = '';
        hideBoxSafe(dimRow);
      }
    }

    const sizeHeaderEl = sizeLabel ? sizeLabel.closest('.detail-section-head, .size-header-row, .detail-size-head') : null;
    const sizeBlockEl = sizesGrid ? sizesGrid.closest('.detail-sizes-block, .detail-block') : null;
    const canHideWholeBlock = sizeBlockEl && (!accBlock || !sizeBlockEl.contains(accBlock)) && (!dimRow || !sizeBlockEl.contains(dimRow));

    if (unsized) {
      state.selectedSize = ONE_SIZE_TOKEN;
      if (canHideWholeBlock) {
        sizeBlockEl.style.display = 'none';
      } else {
        if (sizeHeaderEl && (!accBlock || !sizeHeaderEl.contains(accBlock))) sizeHeaderEl.style.display = 'none';
        if (sizeLabel) sizeLabel.style.display = 'none';
        if (sizeHint) sizeHint.style.display = 'none';
        if (sizesGrid) sizesGrid.style.display = 'none';
        if (combosMount) combosMount.style.display = 'none';
      }
      if (sizeChartBtn) sizeChartBtn.style.display = 'none';
      if (stdAlert) stdAlert.style.display = 'none';
      revealBoxSafe(accBlock);
      renderAccessoryDetailQtyBox();
    } else {
      if (canHideWholeBlock) sizeBlockEl.style.display = '';
      if (sizeHeaderEl) sizeHeaderEl.style.display = '';
      if (sizeLabel) {
        sizeLabel.style.display = '';
        sizeLabel.textContent = t('selectSize');
      }
      if (sizeHint) sizeHint.style.display = '';
      if (sizesGrid) sizesGrid.style.display = '';
      if (combosMount) combosMount.style.display = '';
      if (sizeChartBtn) sizeChartBtn.style.display = meta.show_size_chart ? '' : 'none';
      hideBoxSafe(accBlock);
    }
  }

  window.renderDetailAccordionsAndStd = function () {
    const p = state.activeDetailProduct;
    if (!p) return;
    const l = state.lang || 'ru';
    const meta = getProductMeta(p);
    const isAcc = meta.product_type !== 'shoes';
    const unsized = meta.product_type === 'accessory';

    const stdTag = document.getElementById('detailSizeStdAlert');
    const std = (p.size_standard || 'TR').toUpperCase();
    if (stdTag) {
      if (!unsized && meta.show_size_chart && std && std !== 'EU') {
        stdTag.style.display = 'inline-flex';
        stdTag.innerHTML = l === 'uz'
          ? `ℹ️ Razmerlar <b>${escapeHtml(std)}</b> standarti bo‘yicha — oyoq uzunligingizga qarab tekshiring`
          : l === 'en'
          ? `ℹ️ Sized in <b>${escapeHtml(std)}</b> standard — check using foot length calculator`
          : `ℹ️ Размеры по сетке <b>${escapeHtml(std)}</b> — рекомендуем проверить по длине стопы`;
      } else {
        stdTag.style.display = 'none';
      }
    }

    const oldDesc = document.getElementById('detailDescBlock');
    const oldSpecs = document.getElementById('detailSpecsBlock');
    if (oldDesc) oldDesc.style.display = 'none';
    if (oldSpecs) oldSpecs.style.display = 'none';

    const wrap = document.getElementById('cabaniAccordionsWrap');
    if (!wrap) return;

    const extra = p.extra_sections || {};
    const specs = getVisibleProductSpecs(p);
    const specsHtml = specs.length > 0 ? `<div class="detail-specs-grid" style="margin-bottom:8px;">${specs.map(sp => {
      const label = sp[l] || sp.ru || sp.uz || sp.en || '';
      if (!label) return '';
      const iconKey = sp.icon || detectAutoSpecIcon(label);
      return `<div class="spec-badge">${SPEC_SVG_ICONS[iconKey] || SPEC_SVG_ICONS.check}<span>${escapeHtml(label)}</span></div>`;
    }).join('')}</div>` : '';

    const descText = getLoc(p, 'desc') || (isAcc
      ? (l === 'uz' ? 'Original CABANI aksessuari. Yuqori sifatli tabiiy charm va puxta furnitura.' :
         l === 'en' ? 'Original CABANI accessory crafted from premium natural leather.' :
         'Оригинальный аксессуар CABANI. Премиальная натуральная кожа и надёжная фурнитура.')
      : t('noDescription'));

    const matText = p[`material_${l}`] || extra[`material_${l}`] || p.material_ru || extra.material_ru || p.material_uz || extra.material_uz ||
      (isAcc
        ? (l === 'uz' ? '100% tabiiy yuqori sifatli charm va mustahkam metall furnitura.' :
           l === 'en' ? '100% genuine premium leather with durable metal hardware.' :
           '100% натуральная кожа премиум-качества и надёжная фурнитура.')
        : (l === 'uz' ? '100% tabiiy yuqori sifatli charm. Nafas oluvchi yumshoq ichki qism.' :
           l === 'en' ? '100% genuine premium leather. Soft breathable lining.' :
           '100% натуральная кожа премиум-качества. Дышащая мягкая подкладка.'));

    const soleText = p[`sole_${l}`] || extra[`sole_${l}`] || p.sole_ru || extra.sole_ru || p.sole_uz || extra.sole_uz ||
      (l === 'uz' ? 'Yengil, sirpanmaydigan va anatomik qulay taglik. Oyoq charchashini kamaytiradi.' :
        l === 'en' ? 'Lightweight, anti-slip ergonomic sole for all-day walking comfort.' :
        'Лёгкая, нескользящая и гибкая подошва с анатомическим комфортом.');

    const delivText = p[`delivery_${l}`] || extra[`delivery_${l}`] || p.delivery_ru || extra.delivery_ru || p.delivery_uz || extra.delivery_uz ||
      (l === 'uz' ? 'Samarqand bo‘ylab tezkor yetkazib berish yoki do‘konlarimizdan (Abdurahmon Jomiy 66, Gagarina 150) olib ketish.' :
        l === 'en' ? 'Fast delivery in Samarkand or store pickup (Abdurahmon Jomiy 66, Gagarina 150).' :
        'Быстрая доставка по Самарканду или самовывоз из филиалов (Abdurahmon Jomiy 66, Gagarina 150).');

    const storeText = p[`store_info_${l}`] || extra[`store_${l}`] || p.store_info_ru || extra.store_ru || p.store_info_uz || extra.store_uz ||
      (isAcc
        ? (l === 'uz' ? 'Samarqanddagi CABANI filiallarimizda (Abdurahmon Jomiy 66, Gagarina 150) mavjud. Do‘konga kelib sifatini baholashingiz mumkin.' :
           l === 'en' ? 'Available at our Samarkand CABANI stores (Abdurahmon Jomiy 66, Gagarina 150).' :
           'В наличии в наших филиалах Самарканда (Abdurahmon Jomiy 66, Gagarina 150).')
        : (l === 'uz' ? 'CABANI SHOES — original poyabzallar. Filiallarimizda kiyib ko‘rib xarid qilishingiz mumkin.' :
           l === 'en' ? 'CABANI SHOES — 100% original footwear. Try on in our Samarkand stores.' :
           'CABANI SHOES — оригинальная обувь. Примерка доступна в наших магазинах Самарканда.'));

    const storeHeading = isAcc
      ? (l === 'uz' ? 'Filiallarda mavjudligi' : l === 'en' ? 'In-Store Availability' : 'Наличие в магазинах')
      : (l === 'uz' ? 'Do‘konda kiyib ko‘rish' : l === 'en' ? 'In-Store Try-On' : 'Примерка в магазине');

    const titles = l === 'uz'
      ? { mat: 'Material va tavsif', sole: 'Taglik va o‘lcham xususiyatlari', deliv: 'Yetkazib berish va qaytarish', store: storeHeading }
      : l === 'en'
      ? { mat: 'Materials & Description', sole: 'Sole & Sizing Details', deliv: 'Delivery & Returns', store: storeHeading }
      : { mat: 'Материал и описание', sole: 'Подошва и детали посадки', deliv: 'Доставка и возврат', store: storeHeading };

    const items = [];
    if (meta.show_material) {
      items.push({ id: 'accMat', title: titles.mat, body: `${specsHtml}<div style="white-space:pre-line;"><b>${escapeHtml(matText)}</b>\n\n${escapeHtml(descText)}</div>` });
    }
    if (meta.show_sole) {
      items.push({ id: 'accSole', title: titles.sole, body: `<div style="white-space:pre-line;">${escapeHtml(soleText)}</div>` });
    }
    if (meta.show_delivery) {
      items.push({ id: 'accDeliv', title: titles.deliv, body: `<div style="white-space:pre-line;">${escapeHtml(delivText)}</div>` });
    }
    if (meta.show_store) {
      items.push({ id: 'accStore', title: titles.store, body: `<div style="white-space:pre-line;">${escapeHtml(storeText)}</div>` });
    }

    wrap.innerHTML = items.map((it, idx) => `
      <div class="cabani-acc-item ${idx === 0 ? 'open' : ''}" id="${it.id}">
        <button type="button" class="cabani-acc-head" onclick="toggleCabaniAcc('${it.id}')">
          <span>${it.title}</span>
          <span class="acc-ic">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="cabani-acc-body">${it.body}</div>
      </div>`).join('');
  };

  // Hook openProductDetail, selectDetailColor va renderProductDetailContent
  const _origOpenProductDetail = window.openProductDetail;
  window.openProductDetail = function (id) {
    state.detailAccQty = 1;
    _origOpenProductDetail(id);
    if (state.activeDetailProduct && isUnsizedAccessory(state.activeDetailProduct)) {
      state.selectedSize = ONE_SIZE_TOKEN;
      applyDetailProductTypeUI();
    }
  };

  const _origSelectDetailColor = window.selectDetailColor;
  window.selectDetailColor = function (colId, name, isOut) {
    if (isOut) {
      showToast(t('outOfStock'));
      return;
    }
    state.detailAccQty = 1;
    _origSelectDetailColor(colId, name, isOut);
  };

  const _origRenderProductDetailContent = window.renderProductDetailContent;
  window.renderProductDetailContent = function () {
    _origRenderProductDetailContent();
    applyDetailProductTypeUI();
  };

  // Global export (mijoz_v3_2.js va admin_v3 modullari uchun)
  Object.assign(window, {
    ONE_SIZE_TOKEN,
    CABANI_ACC_SPECS_CATALOG,
    isNoSizeToken,
    extractRawProductMeta,
    getVisibleProductSpecs,
    getProductMeta,
    isAccessoryProduct,
    isUnsizedAccessory,
    getProductDimText,
    getUnitLabel,
    getMixedUnitLabel,
    formatSizeDisplay,
    getAccessoryColorStock,
    renderAccessoryDetailQtyBox,
    stepAccessoryDetailQty,
    applyDetailProductTypeUI
  });
})();

// ============================================================================
// CABANI SHOES — mijoz_v3_2.js (3-BOSQICH, 2/2-QISM)
// mijoz_v3_1.js DAN KEYIN ulanadi.
// Savatcha, 1-klik buyurtma, Checkout, Telegram xabari va Chat takliflari (v3).
// ============================================================================

(function () {
  function resolveProductById(pid, fallbackObj) {
    if (fallbackObj && typeof fallbackObj === 'object') return fallbackObj;
    return getSourceProducts().find(x => x.id === pid) || (state.allProducts || []).find(x => x.id === pid) || null;
  }

  function buildUnsizedAccessoryItem(p) {
    if (!p) return null;
    const cols = getProductColorsFor(p);
    const activeCol = cols.find(c => c.id === state.selectedColorId) || cols[0] || null;
    if (cols.length > 0 && !activeCol) {
      showToast(getCartText().pickColorFirst);
      return null;
    }
    const stock = getAccessoryColorStock(p, activeCol ? activeCol.id : null);
    if (stock === 0) {
      showToast(t('outOfStock'));
      return null;
    }
    const maxQty = stock !== null ? stock : 20;
    const qty = Math.max(1, Math.min(maxQty, Number(state.detailAccQty) || 1));

    let colPhoto = '';
    if (activeCol && Array.isArray(activeCol.gallery) && activeCol.gallery.length > 0) {
      colPhoto = typeof activeCol.gallery[0] === 'string' ? activeCol.gallery[0] : (activeCol.gallery[0]?.url || '');
    }
    if (!colPhoto && Array.isArray(p.media)) {
      const m = p.media.find(x => x.type === 'image' && x.url);
      if (m) colPhoto = m.url;
    }

    const colId = activeCol ? activeCol.id : null;
    const colName = activeCol ? getColorName(activeCol) : (state.selectedColor || '');
    const colHex = activeCol ? (activeCol.hex || '#111111') : '#111111';

    return {
      key: `${p.id}__${colId || 'default'}__${ONE_SIZE_TOKEN}`,
      productId: p.id,
      product: p,
      productType: 'accessory',
      title: getLoc(p, 'name'),
      article: p.article || '',
      price: Number(p.price) || 0,
      image: colPhoto,
      colorId: colId,
      colorName: colName,
      colorHex: colHex,
      size: ONE_SIZE_TOKEN,
      qty,
      maxQty
    };
  }

  // ================= 1. DETAIL COMBOS, ADD TO CART & 1-CLICK ORDER =================
  const _origRenderDetailSelectedCombosUI = window.renderDetailSelectedCombosUI;
  window.renderDetailSelectedCombosUI = function () {
    const p = state.activeDetailProduct;
    const mount = document.getElementById('detailSelectedCombosMount');
    if (p && isUnsizedAccessory(p)) {
      if (mount) mount.innerHTML = '';
      return;
    }
    _origRenderDetailSelectedCombosUI();
    if (!p || !mount || !state.detailCombos || !state.detailCombos.length) return;
    if (isAccessoryProduct(p)) {
      const l = state.lang || 'ru';
      const u = getUnitLabel(p, l);
      const totalQty = state.detailCombos.reduce((s, x) => s + x.qty, 0);
      const sumSpan = mount.querySelector('.detail-combos-box > div:last-child > span:first-child');
      if (sumSpan) {
        sumSpan.textContent = l === 'uz'
          ? `Tanlandi: ${state.detailCombos.length} xil (${totalQty} ${u})`
          : l === 'en'
          ? `Selected: ${state.detailCombos.length} items (${totalQty} ${u})`
          : `Выбрано: ${state.detailCombos.length} поз. (${totalQty} ${u})`;
      }
    }
  };

  const _origAddSelectedCombosToCart = window.addSelectedCombosToCart;
  window.addSelectedCombosToCart = function () {
    const p = state.activeDetailProduct;
    if (!p) return;

    if (isUnsizedAccessory(p)) {
      const item = buildUnsizedAccessoryItem(p);
      if (!item) return;
      const now = Date.now();
      const existing = state.cart.find(c => c.key === item.key);
      if (existing) {
        const nextQty = (Number(existing.qty) || 1) + item.qty;
        existing.qty = item.maxQty ? Math.min(item.maxQty, nextQty) : nextQty;
        existing.maxQty = item.maxQty;
        existing.checked = true;
        existing.addedAt = now;
        existing.productType = 'accessory';
      } else {
        const { product, ...cleanItem } = item;
        state.cart.unshift({ ...cleanItem, checked: true, addedAt: now });
      }
      state.detailAccQty = 1;
      saveCartToStorage();
      renderAccessoryDetailQtyBox();
      showToast(getCartText().addedToCart);
      return;
    }

    const pt = getProductMeta(p).product_type;
    if (Array.isArray(state.detailCombos)) {
      state.detailCombos.forEach(c => { c.productType = pt; });
    }
    _origAddSelectedCombosToCart();
    if (Array.isArray(state.cart)) {
      state.cart.forEach(c => { if (c.productId === p.id && !c.productType) c.productType = pt; });
      saveCartToStorage();
    }
  };

  const _origSubmitTelegramOrder = window.submitTelegramOrder;
  window.submitTelegramOrder = function () {
    const p = state.activeDetailProduct;
    if (!p) return;
    if (isUnsizedAccessory(p)) {
      const item = buildUnsizedAccessoryItem(p);
      if (!item) return;
      openCheckoutForItems([item], false);
      return;
    }
    const pt = getProductMeta(p).product_type;
    if (Array.isArray(state.detailCombos)) {
      state.detailCombos.forEach(c => { c.productType = pt; });
    }
    _origSubmitTelegramOrder();
  };

  const _origMoveSavedItemToCart = window.moveSavedItemToCart;
  window.moveSavedItemToCart = function (pid) {
    const p = getSourceProducts().find(x => x.id === pid);
    if (p && isUnsizedAccessory(p)) {
      const cols = getProductColorsFor(p);
      if (cols.length > 1) {
        closeCabaniCartModal();
        openProductDetail(pid);
        showToast(getCartText().pickColorFirst);
        return;
      }
      const c0 = cols[0] || null;
      const stock = getAccessoryColorStock(p, c0 ? c0.id : null);
      if (stock === 0) {
        showToast(t('outOfStock'));
        return;
      }
      const img = (c0 && Array.isArray(c0.gallery) && c0.gallery[0])
        ? (typeof c0.gallery[0] === 'string' ? c0.gallery[0] : (c0.gallery[0]?.url || ''))
        : ((Array.isArray(p.media) && p.media.find(m => m.type === 'image')?.url) || '');
      const key = `${p.id}__${c0 ? c0.id : 'default'}__${ONE_SIZE_TOKEN}`;
      const existing = state.cart.find(c => c.key === key);
      if (existing) {
        existing.qty = Math.min(stock !== null ? stock : 20, (Number(existing.qty) || 1) + 1);
        existing.checked = true;
        existing.addedAt = Date.now();
      } else {
        state.cart.unshift({
          key, productId: p.id, productType: 'accessory',
          title: getLoc(p, 'name'), article: p.article || '',
          price: Number(p.price) || 0, image: img,
          colorId: c0 ? c0.id : null, colorName: c0 ? getColorName(c0) : '',
          colorHex: c0 ? (c0.hex || '#111') : '#111',
          size: ONE_SIZE_TOKEN, qty: 1, maxQty: stock !== null ? stock : 20,
          checked: true, addedAt: Date.now()
        });
      }
      saveCartToStorage();
      switchCabaniCartTab('cart');
      showToast(getCartText().addedToCart);
      return;
    }
    _origMoveSavedItemToCart(pid);
  };

  // ================= 2. CART MODAL & CHECKOUT SUMMARY OVERRIDES =================
  window.renderCabaniCartModal = function () {
    const L = getCartText();
    const l = state.lang || 'ru';
    const cur = t('currency');
    const titleEl = document.getElementById('uzumCartModalTitle');
    const tabCartTxt = document.getElementById('uzumTabCartTxt');
    const tabSavedTxt = document.getElementById('uzumTabSavedTxt');
    const topClrBtn = document.getElementById('uzumTopClearBtn');
    if (titleEl) titleEl.textContent = L.cartTitle;
    if (tabCartTxt) tabCartTxt.textContent = L.tabCart;
    if (tabSavedTxt) tabSavedTxt.textContent = L.tabSaved;
    if (topClrBtn) topClrBtn.textContent = `🗑 ${L.clearCart}`;

    const totalCartQty = (state.cart || []).reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
    const tabCartCnt = document.getElementById('uzumTabCartCnt');
    const tabSavedCnt = document.getElementById('uzumTabSavedCnt');
    if (tabCartCnt) tabCartCnt.textContent = totalCartQty;
    if (tabSavedCnt) tabSavedCnt.textContent = (state.savedIds || []).length;

    document.getElementById('uzumTabCartBtn')?.classList.toggle('active', state.activeCartTab === 'cart');
    document.getElementById('uzumTabSavedBtn')?.classList.toggle('active', state.activeCartTab === 'saved');

    const body = document.getElementById('uzumCartModalBody');
    const bar = document.getElementById('uzumCartCheckoutBar');
    if (!body || !bar) return;

    if (state.activeCartTab === 'saved') {
      bar.innerHTML = '';
      const src = getSourceProducts();
      const savedProds = (state.savedIds || []).map(id => src.find(x => x.id === id)).filter(Boolean);
      if (!savedProds.length) {
        body.innerHTML = `<div style="text-align:center;padding:34px 14px;color:var(--text-muted);">${L.emptySaved}</div>`;
        return;
      }
      body.innerHTML = savedProds.map(p => {
        const cols = getProductColorsFor(p);
        const colImg = (cols.length > 0 && Array.isArray(cols[0].gallery) && cols[0].gallery.length > 0)
          ? (typeof cols[0].gallery[0] === 'string' ? cols[0].gallery[0] : cols[0].gallery[0].url) : '';
        const img = (Array.isArray(p.media) && p.media.find(m => m.type === 'image'))?.url || colImg || '';
        const title = getLoc(p, 'name');
        return `
          <div class="uzum-item-card">
            ${img ? `<img class="uzum-item-img" src="${escapeHtml(img)}" onclick="closeCabaniCartModal();openProductDetail('${p.id}')" style="cursor:pointer;" />` : ''}
            <div class="uzum-item-body">
              <div class="uzum-item-title" onclick="closeCabaniCartModal();openProductDetail('${p.id}')" style="cursor:pointer;">${escapeHtml(title)}</div>
              <div style="font-size:13.5px;font-weight:800;color:var(--accent-gold);">${formatPrice(p.price)}</div>
              <div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap;">
                <button type="button" class="btn-primary" style="padding:6px 12px;font-size:12px;" onclick="moveSavedItemToCart('${p.id}')">${L.moveToCart}</button>
                <button type="button" class="btn-mini danger" onclick="toggleSave('${p.id}');renderCabaniCartModal();">✕ ${L.remove}</button>
              </div>
            </div>
          </div>`;
      }).join('');
      return;
    }

    if (!state.cart || !state.cart.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:34px 14px;color:var(--text-muted);display:flex;flex-direction:column;gap:12px;align-items:center;">
          <div>${L.emptyCart}</div>
          ${state.savedIds.length > 0 ? `<button type="button" class="btn-outline" onclick="switchCabaniCartTab('saved')">${L.goToSavedBtn} (${state.savedIds.length})</button>` : ''}
        </div>`;
      bar.innerHTML = '';
      return;
    }

    const allChecked = state.cart.every(x => x.checked !== false);
    const checkedItems = state.cart.filter(x => x.checked !== false);
    const selQty = checkedItems.reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
    const selSum = checkedItems.reduce((s, x) => s + ((Number(x.price) || 0) * Math.max(1, Number(x.qty) || 1)), 0);
    const unitSel = getMixedUnitLabel(checkedItems, l);

    const askLbl = l === 'uz' ? '💬 So‘rash' : l === 'en' ? '💬 Ask' : '💬 Спросить';
    const stMap = {
      new: { txt: l === 'uz' ? '🟡 Tekshirilmoqda' : l === 'en' ? '🟡 Pending review' : '🟡 Ожидает ответа', cls: 'st-new' },
      contacted: { txt: l === 'uz' ? '🔵 Ko‘rib chiqilmoqda' : l === 'en' ? '🔵 In progress' : '🔵 В обработке', cls: 'st-contacted' },
      shipping: { txt: l === 'uz' ? '🚚 Yo‘lda!' : l === 'en' ? '🚚 On the way!' : '🚚 В пути!', cls: 'st-shipping' },
      cancelled: { txt: l === 'uz' ? '🔴 Rad etildi / Mavjud emas' : l === 'en' ? '🔴 Declined / Out of stock' : '🔴 Отклонено / Нет в наличии', cls: 'st-cancelled' }
    };

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:6px;border-bottom:1px solid var(--border-color);">
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;cursor:pointer;">
          <input type="checkbox" style="width:17px;height:17px;accent-color:var(--accent-gold);" ${allChecked ? 'checked' : ''} onchange="toggleCartSelectAll(this.checked)" />
          <span>${L.selectAll} (${state.cart.length})</span>
        </label>
        <button type="button" class="btn-mini danger" onclick="clearCabaniCart()">🗑 ${L.clearCart}</button>
      </div>` +
      state.cart.map((item, idx) => {
        const p = resolveProductById(item.productId);
        const dispTitle = p ? getLoc(p, 'name') : item.title;
        const itemImg = item.image || (p && Array.isArray(p.media) && p.media.find(m => m.type === 'image')?.url) || '';
        const lineSum = (Number(item.price) || 0) * Math.max(1, Number(item.qty) || 1);
        const stInfo = item.orderStatus && stMap[item.orderStatus] ? stMap[item.orderStatus] : null;
        const cleanSz = formatSizeDisplay(item.size, p);
        const itemUnit = getUnitLabel(p || item.productType, l);

        const metaParts = [];
        if (item.colorName) {
          metaParts.push(`<span style="display:inline-flex;align-items:center;gap:4px;"><span class="combo-color-dot" style="background:${escapeHtml(item.colorHex || '#111')};"></span>${escapeHtml(item.colorName)}</span>`);
        }
        if (cleanSz) {
          metaParts.push(`${L.sizeWord}: <b>${escapeHtml(cleanSz)}</b>`);
        } else {
          metaParts.push(`${L.qtyWord}: <b>${item.qty} ${itemUnit}</b>`);
        }

        return `
          <div class="uzum-item-card">
            <input type="checkbox" class="uzum-check" ${item.checked !== false ? 'checked' : ''} onchange="toggleCartItemCheck(${idx}, this.checked)" />
            ${itemImg ? `<img class="uzum-item-img" src="${escapeHtml(itemImg)}" onclick="closeCabaniCartModal();openProductDetail('${item.productId}')" style="cursor:pointer;" />` : ''}
            <div class="uzum-item-body">
              <div style="display:flex;justify-content:space-between;gap:6px;align-items:flex-start;">
                <div class="uzum-item-title">${escapeHtml(dispTitle)}</div>
                <button type="button" class="btn-mini danger" onclick="removeCartItem(${idx})">🗑</button>
              </div>
              <div class="uzum-item-meta">${metaParts.join(' • ')}</div>
              ${stInfo ? `<div style="margin-top:4px;"><span class="cart-order-pill ${stInfo.cls}">${stInfo.txt}</span>${item.adminNote ? `<div class="cart-admin-note">💬 ${escapeHtml(item.adminNote)}</div>` : ''}</div>` : ''}
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;gap:6px;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:6px;">
                  <div class="qty-stepper">
                    <button type="button" onclick="stepCartItemQty(${idx}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button type="button" onclick="stepCartItemQty(${idx}, 1)">+</button>
                  </div>
                  ${p ? `<button type="button" class="btn-mini" onclick="askProductInTelegram(getSourceProducts().find(x=>x.id==='${escapeHtml(item.productId)}'), '${escapeHtml((item.colorName || '').replace(/'/g, "\\'"))}', '${escapeHtml(cleanSz)}')">${askLbl}</button>` : ''}
                </div>
                <div style="font-size:13.5px;font-weight:800;color:var(--accent-gold);">${lineSum.toLocaleString('ru-RU')} ${cur}</div>
              </div>
            </div>
          </div>`;
      }).join('');

    const sumTxt = l === 'uz'
      ? `Tanlandi: ${checkedItems.length} xil (${selQty} ${unitSel})`
      : l === 'en'
      ? `Selected: ${checkedItems.length} items (${selQty} ${unitSel})`
      : `Выбрано: ${checkedItems.length} поз. (${selQty} ${unitSel})`;

    const btnTxt = l === 'uz'
      ? `✈️ Telegramda buyurtma berish (${selQty} ${unitSel})`
      : l === 'en'
      ? `✈️ Order in Telegram (${selQty} ${unitSel})`
      : `✈️ Заказать в Telegram (${selQty} ${unitSel})`;

    bar.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:13.5px;">
        <span style="color:var(--text-secondary);font-weight:600;">${sumTxt}</span>
        <span style="font-size:16px;font-weight:800;color:var(--accent-gold);">${selSum.toLocaleString('ru-RU')} ${cur}</span>
      </div>
      <button type="button" class="btn-telegram-order" style="width:100%;" ${checkedItems.length === 0 ? 'disabled' : ''} onclick="checkoutCheckedCartItems()">
        ${btnTxt}
      </button>`;
  };

  const _origRenderCheckoutModalBody = window.renderCheckoutModalBody;
  window.renderCheckoutModalBody = function () {
    _origRenderCheckoutModalBody();
    const items = state.pendingCheckoutItems || [];
    const l = state.lang || 'ru';
    const cur = t('currency');
    const unit = getMixedUnitLabel(items, l);
    const totalQty = items.reduce((s, x) => s + Math.max(1, Number(x.qty) || 1), 0);
    const totalSum = items.reduce((s, x) => s + (Number(x.price) || 0) * Math.max(1, Number(x.qty) || 1), 0);
    const sumBox = document.querySelector('#chkModalBody > div:first-child');
    if (sumBox) {
      sumBox.textContent = l === 'uz'
        ? `🛍 Jami: ${totalQty} ${unit} • Summa: ${totalSum.toLocaleString('ru-RU')} ${cur}`
        : l === 'en'
        ? `🛍 Total: ${totalQty} ${unit} • Sum: ${totalSum.toLocaleString('ru-RU')} ${cur}`
        : `🛍 Товаров: ${totalQty} ${unit} • Итого: ${totalSum.toLocaleString('ru-RU')} ${cur}`;
    }
  };
  window.renderCheckoutModalV19 = window.renderCheckoutModalBody;

  // ================= 3. FINALIZE ORDER (UNIFIED DB + CLEAN TELEGRAM FOR ACCESSORIES) =================
  window.finalizeCheckoutOrder = async function () {
    const l = state.lang || 'ru';
    const prof = { ...state.customerProfile };
    const nameInp = document.getElementById('chkNameInp');
    const phoneInp = document.getElementById('chkPhoneInp');
    const addrInp = document.getElementById('chkAddrInp');
    const noteInp = document.getElementById('chkNoteInp');

    if (nameInp) prof.name = nameInp.value.trim();
    if (phoneInp) prof.phone = phoneInp.value.trim();
    if (addrInp) prof.address = addrInp.value.trim();
    const custNote = noteInp ? noteInp.value.trim() : '';

    const isDeliv = (prof.delivery || 'delivery') !== 'pickup';
    const selectedBranch = SAMARKAND_BRANCHES.find(b => b.id === prof.branchId) || SAMARKAND_BRANCHES[0];
    const finalAddr = isDeliv ? prof.address : `Филиал: ${selectedBranch.name}`;
    const delivMethodRu = isDeliv ? 'Доставка' : `Самовывоз (${selectedBranch.name})`;

    const errEl = document.getElementById('chkErrMsg');
    if (!prof.name || (prof.phone || '').replace(/\D/g, '').length < 9) {
      if (errEl) {
        errEl.style.display = 'block';
        errEl.textContent = l === 'uz'
          ? 'Ism familiya va to‘liq telefon raqamini (+998...) kiriting!'
          : l === 'en' ? 'Enter full name and phone (+998...)!' : 'Введите имя, фамилию и телефон (+998...)!';
      }
      return;
    }
    if (isDeliv && !prof.address) {
      if (errEl) {
        errEl.style.display = 'block';
        errEl.textContent = l === 'uz'
          ? 'Yetkazib berish manzilini kiriting!'
          : l === 'en' ? 'Enter delivery address!' : 'Укажите адрес доставки!';
      }
      return;
    }
    if (errEl) errEl.style.display = 'none';
    saveCustomerProfile(prof);

    const items = state.pendingCheckoutItems || [];
    const fromCart = state.pendingCheckoutFromCart;
    if (!items.length) return;

    const isDemo = items.every(it => String(it.productId).startsWith('demo-'));
    const btn = document.getElementById('chkSubmitBtn');
    if (btn) btn.disabled = true;

    try {
      if (!isDemo) {
        syncVariantsFromProductsJson();
        const orderRows = items.filter(it => !String(it.productId).startsWith('demo-')).map(it => {
          const p = resolveProductById(it.productId, it.product);
          const ruTitle = p ? (p.name_ru || p.name_uz || p.name_en || 'CABANI') : 'CABANI';
          const ruColor = getRussianColorName(p, it.colorId, it.colorName);
          const unsized = p ? isUnsizedAccessory(p) : isNoSizeToken(it.size);
          const vars = getVariantsFor(it.productId, it.colorId);
          const mv = unsized
            ? (vars.find(v => isNoSizeToken(v.size)) || vars[0] || null)
            : (vars.find(v => String(v.size) === String(it.size)) || null);
          const sizeToken = unsized ? ONE_SIZE_TOKEN : String(it.size || '');
          return {
            product_id: String(it.productId || ''),
            product_name: ruTitle,
            article: it.article || p?.article || '',
            selected_size: ruColor ? `${sizeToken} | ${ruColor}` : sizeToken,
            color_id: String(it.colorId || ''),
            variant_id: String(mv?.id || ''),
            color_name: ruColor || '',
            qty: Math.max(1, Number(it.qty) || 1),
            price: Number(it.price) || 0,
            source: 'online',
            device_id: DEVICE_TOKEN,
            customer_name: prof.name,
            customer_phone: prof.phone,
            customer_address: finalAddr,
            delivery_method: isDeliv ? 'delivery' : 'pickup',
            customer_note: custNote || ''
          };
        });

        const rpcRes = await db.rpc('create_customer_order', { p_orders: orderRows });
        if (rpcRes.error || !rpcRes.data || !rpcRes.data.ok) {
          const errDetail = rpcRes.error?.message || rpcRes.data?.error || 'DB error';
          if (errEl) {
            errEl.style.display = 'block';
            errEl.textContent = l === 'uz'
              ? `❌ Buyurtmani bazaga saqlab bo‘lmadi (${errDetail}). Qayta urinib ko‘ring!`
              : l === 'en' ? `❌ Failed to save order (${errDetail}). Try again!` : `❌ Не удалось сохранить заказ (${errDetail}). Повторите!`;
          }
          return;
        }

        const ids = rpcRes.data.ids || [];
        if (Array.isArray(state.cart)) {
          items.forEach((it, idx) => {
            const cartItem = it.key ? state.cart.find(c => c.key === it.key) : null;
            if (cartItem) {
              if (ids[idx]) cartItem.lastOrderId = ids[idx];
              cartItem.orderStatus = 'new';
              cartItem.adminNote = '';
            }
          });
          persistCartAndSaved90d();
        }
      }

      const groupMap = new Map();
      let grandTotalQty = 0;
      let grandTotalSum = 0;
      items.forEach(it => {
        const p = resolveProductById(it.productId, it.product);
        const ruTitle = p ? (p.name_ru || p.name_uz || p.name_en || 'CABANI SHOES') : 'CABANI SHOES';
        const ruColor = getRussianColorName(p, it.colorId, it.colorName);
        const photoUrl = getExactColorPhotoUrl(p, it.colorId, it.colorName) || it.image || '';
        const unitPrice = Number(it.price) || 0;
        const qty = Math.max(1, Number(it.qty) || 1);
        const unsized = p ? isUnsizedAccessory(p) : isNoSizeToken(it.size);
        const ruUnit = getUnitLabel(p || it.productType, 'ru');
        const gk = `${it.productId}__${(it.colorId || ruColor || 'def').toLowerCase()}`;
        if (!groupMap.has(gk)) {
          groupMap.set(gk, {
            ruTitle, article: it.article || p?.article || '', ruColor, photoUrl,
            unitPrice, isUnsized: unsized, ruUnit, sizes: {}, groupQty: 0, groupSum: 0
          });
        }
        const g = groupMap.get(gk);
        if (!unsized) g.sizes[String(it.size)] = (g.sizes[String(it.size)] || 0) + qty;
        g.groupQty += qty;
        g.groupSum += unitPrice * qty;
        grandTotalQty += qty;
        grandTotalSum += unitPrice * qty;
      });

      const groups = Array.from(groupMap.values()).map((g, idx) => {
        g.index = idx + 1;
        g.specLine = g.isUnsized
          ? `Кол-во: ${g.groupQty} ${g.ruUnit}`
          : `Разм: ${Object.entries(g.sizes).sort((a, b) => Number(a[0]) - Number(b[0])).map(([s, q]) => `${s} (${q}x)`).join(', ')}`;
        return g;
      });

      const grandRuUnit = getMixedUnitLabel(items, 'ru');
      const clientLang = l === 'uz' ? "O'zbekcha (UZ)" : l === 'en' ? 'English (EN)' : 'Русский (RU)';
      const personalFooter = [
        `Язык клиента: ${clientLang}`,
        `Клиент: ${prof.name}`,
        `Тел: ${prof.phone}`,
        `Получение: ${delivMethodRu}`,
        `Адрес: ${finalAddr}`,
        custNote ? `Комментарий: ${custNote}` : '',
        `ИТОГО К ОПЛАТЕ: ${grandTotalQty} ${grandRuUnit} = ${grandTotalSum.toLocaleString('ru-RU')} сум`
      ].filter(Boolean).join('\n');

      if (!isDemo) {
        const photosArr = groups.map(g => g.photoUrl).filter(Boolean);
        const botHtml = `<b>Заказ CABANI SHOES:</b>\n\n` + groups.map(g =>
          `<b>${g.index}) ${escapeHtml(g.ruTitle)}</b>${g.article ? ` (${escapeHtml(g.article)})` : ''}\n` +
          `${g.ruColor ? `Цвет: <b>${escapeHtml(g.ruColor)}</b>\n` : ''}<b>${escapeHtml(g.specLine)}</b>\n` +
          `Цена: ${g.unitPrice.toLocaleString('ru-RU')} x ${g.groupQty} = <b>${g.groupSum.toLocaleString('ru-RU')} сум</b>`
        ).join('\n\n') + `\n\n` + escapeHtml(personalFooter);
        db.rpc('send_telegram_order_album', { p_photos: photosArr, p_caption: botHtml }).then(() => {}, () => {});
      }

      const buildMsg = (maxLen) => `Заказ CABANI SHOES:\n\n` + groups.map(g => [
        `${g.index}) ${maxLen && g.ruTitle.length > maxLen ? g.ruTitle.slice(0, maxLen) + '..' : g.ruTitle}${g.article ? ` (${g.article})` : ''}`,
        g.photoUrl ? `Фото: ${g.photoUrl}` : '',
        g.ruColor ? `Цвет: ${g.ruColor}` : '',
        g.specLine,
        `Цена: ${g.unitPrice.toLocaleString('ru-RU')} x ${g.groupQty} = ${g.groupSum.toLocaleString('ru-RU')} сум`
      ].filter(Boolean).join('\n')).join('\n\n') + `\n\n${personalFooter}`;

      let msg = buildMsg(40);
      if (encodeURIComponent(msg).length > 1880) msg = buildMsg(18);
      if (encodeURIComponent(msg).length > 1900) {
        msg = `Заказ CABANI:\n` + groups.map(g =>
          `${g.index}) ${g.article || g.ruTitle.slice(0, 14)} | ${g.ruColor || '-'} | ${g.specLine} = ${g.groupSum.toLocaleString('ru-RU')}` +
          (g.photoUrl ? `\n${g.photoUrl}` : '')
        ).join('\n') + `\n\n${personalFooter}`;
      }

      closeCheckoutModal();
      if (fromCart) closeCabaniCartModal();
      showToast(l === 'uz' ? '✅ Buyurtma bazaga saqlandi! Telegram ochilmoqda...' : l === 'en' ? '✅ Order saved! Opening Telegram...' : '✅ Заказ сохранён! Открываем Telegram...');

      const adminUsername = (state.settings.admin_telegram || 'cabanishoesuz').replace(/^@+/, '').trim() || 'cabanishoesuz';
      const tgUrl = `https://t.me/${adminUsername}?text=${encodeURIComponent(msg)}`;
      const w = window.open(tgUrl, '_blank');
      if (!w) window.location.href = tgUrl;
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  // ================= 4. CHAT INQUIRY & PURCHASE OFFER OVERRIDES =================
  window.askProductInTelegram = function (product, colorName, sizeVal) {
    if (!product) {
      openCustomerChatModal(null);
      return;
    }
    const unsized = isUnsizedAccessory(product);
    const photoUrl = getExactColorPhotoUrl(product, null, colorName);
    const activeCombo = (state.detailCombos && state.detailCombos[0]) || null;
    const chosenColor = colorName || activeCombo?.colorName || state.selectedColor || '';
    const chosenColorId = activeCombo?.colorId || state.selectedColorId || null;
    const rawSz = sizeVal || activeCombo?.size || state.selectedSize || ((product.sizes && product.sizes[0]) ? String(product.sizes[0]) : '');
    const cleanSz = unsized ? '' : formatSizeDisplay(rawSz, product);
    const chosenQty = unsized ? (Number(state.detailAccQty) || 1) : (activeCombo?.qty || 1);

    openCustomerChatModal({
      type: 'product_inquiry',
      productType: getProductMeta(product).product_type,
      id: product.id,
      productId: product.id,
      title: product.name_ru || product.name_uz || 'CABANI',
      title_uz: product.name_uz || product.name_ru || 'CABANI',
      article: product.article || '',
      color: chosenColor,
      colorId: chosenColorId,
      size: cleanSz,
      qty: chosenQty,
      price: Number(product.price) || 0,
      photo: photoUrl
    });
  };

  window.buildOfferCardHtml = function (m, isAdm) {
    const pc = m.product_card;
    if (!pc || pc.type !== 'purchase_offer') return '';
    const L = getV31LocaleText();
    const l = state.lang || 'ru';
    const title = l === 'uz' ? (pc.title_uz || pc.title) : pc.title;
    const qty = Math.max(1, Number(pc.qty) || 1);
    const totalPrice = (Number(pc.price) || 0) * qty;
    const status = pc.status || 'pending';
    const p = resolveProductById(pc.productId || pc.id);
    const cleanSz = formatSizeDisplay(pc.size, p);
    const unit = getUnitLabel(p || pc.productType || (cleanSz ? 'shoes' : 'accessory'), l);

    let actionArea = '';
    if (status === 'pending' && !isAdm) {
      actionArea = `
        <div class="chat-offer-btns">
          <button type="button" class="btn-offer-yes" onclick="respondToPurchaseOffer('${m.id}', 'yes')">${L.yesBuyBtn}</button>
          <button type="button" class="btn-offer-later" onclick="respondToPurchaseOffer('${m.id}', 'later')">${L.noLaterBtn}</button>
        </div>`;
    } else if (status === 'pending' && isAdm) {
      actionArea = `<div class="offer-status-tag later">⏳ ${l === 'uz' ? 'Mijoz javobi kutilmoqda...' : l === 'en' ? 'Waiting for customer...' : 'Ожидаем ответа клиента...'}</div>`;
    } else if (status === 'accepted') {
      actionArea = `<div class="offer-status-tag accepted">${L.statusAccepted}</div>`;
    } else if (status === 'later') {
      actionArea = `<div class="offer-status-tag later">${L.statusLater}</div>`;
    }

    return `
      <div class="chat-offer-box" data-v31-offer="${m.id}" data-offer-status="${escapeHtml(status)}">
        <div class="chat-offer-head"><span>${L.offerBadge}</span>${pc.article ? `<span>${escapeHtml(pc.article)}</span>` : ''}</div>
        <div class="chat-offer-prod">
          ${pc.photo ? `<img src="${escapeHtml(pc.photo)}" alt="" />` : ''}
          <div style="min-width:0;flex:1;font-size:12.5px;">
            <div style="font-weight:800;font-size:13.5px;">${escapeHtml(title)}</div>
            <div style="color:var(--text-secondary);margin-top:2px;">
              ${pc.color ? `🎨 <strong>${escapeHtml(pc.color)}</strong> • ` : ''}${cleanSz ? `📏 <strong>${escapeHtml(cleanSz)}</strong> • ` : ''}🔢 <strong>${qty} ${unit}</strong>
            </div>
            <div style="font-weight:800;color:var(--accent-gold);margin-top:3px;">${totalPrice.toLocaleString('ru-RU')} ${t('currency')}</div>
          </div>
        </div>
        ${actionArea}
      </div>`;
  };

  const _origRespondToPurchaseOffer = window.respondToPurchaseOffer;
  window.respondToPurchaseOffer = async function (msgId, decision) {
    const msg = (state.chatMessages || []).find(m => String(m.id) === String(msgId));
    if (msg && msg.product_card) {
      const pc = msg.product_card;
      const p = resolveProductById(pc.productId || pc.id);
      if ((p && isUnsizedAccessory(p)) || isNoSizeToken(pc.size)) {
        pc.size = ONE_SIZE_TOKEN;
        pc.productType = 'accessory';
      }
    }
    return _origRespondToPurchaseOffer(msgId, decision);
  };
})();
