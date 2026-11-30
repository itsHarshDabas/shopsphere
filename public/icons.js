// Line icons (24px grid, stroke-based) used for UI and product artwork.
window.ICONS = {
  bag: '<path d="M6 7h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 16V11"/><path d="M12 16V7"/><path d="M17 16v-4"/>',
  rupee: '<path d="M6 3h12"/><path d="M6 8h12"/><path d="m6 13 8.5 8"/><path d="M6 13h3"/><path d="M9 13c6.67 0 6.67-10 0-10"/>',
  box: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  sparkle: '<path d="M9.94 14.06 4 20"/><path d="m12 2 1.9 5.8L20 10l-6.1 2.2L12 18l-1.9-5.8L4 10l6.1-2.2Z"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  // Product artwork
  headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  watch: '<circle cx="12" cy="12" r="6"/><polyline points="12 10 12 12 13 13"/><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05"/><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  speaker: '<rect width="16" height="20" x="4" y="2" rx="2"/><circle cx="12" cy="14" r="4"/><path d="M12 6h.01"/>',
  battery: '<rect width="16" height="10" x="2" y="7" rx="2"/><line x1="22" x2="22" y1="11" y2="13"/><line x1="6" x2="6" y1="11" y2="13"/><line x1="10" x2="10" y1="11" y2="13"/>',
  laptop: '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
  keyboard: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>',
  mouse: '<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  hub: '<path d="M12 2v14"/><path d="m8 6 4-4 4 4"/><path d="M8 12H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2"/><path d="M9 18h.01M12 18h.01M15 18h.01"/>',
  shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  shoe: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',
  backpack: '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M8 10h8"/><path d="M8 18h8"/><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  glasses: '<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M14 15a2 2 0 0 0-2-1 2 2 0 0 0-2 1"/><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2"/><path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2"/>',
  coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>',
  pot: '<path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="m4 8 16-4"/><path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  lamp: '<path d="M8 2h8l4 10H4L8 2Z"/><path d="M12 12v6"/><path d="M8 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H8Z"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  dumbbell: '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
  bottle: '<path d="M8 2h8"/><path d="M9 2v2.79a4 4 0 0 1-.67 2.22l-.66 1A4 4 0 0 0 7 10.24V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.76a4 4 0 0 0-.67-2.22l-.66-1A4 4 0 0 1 15 4.79V2"/>',
  bike: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
};

window.icon = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${window.ICONS[name] || window.ICONS.box}</svg>`;

// Picks artwork from keywords in the product name, falling back to the category.
window.productIcon = (p) => {
  const n = (p.name || '').toLowerCase();
  const rules = [
    [/headphone|buds|earbud/, 'headphones'], [/smartwatch|watch/, 'watch'], [/camera/, 'camera'], [/speaker/, 'speaker'],
    [/power bank|battery/, 'battery'], [/ultrabook|laptop/, 'laptop'], [/keyboard/, 'keyboard'], [/mouse/, 'mouse'],
    [/monitor/, 'monitor'], [/hub|dock/, 'hub'], [/shirt|jacket|tee/, 'shirt'], [/shoe|sneaker/, 'shoe'],
    [/backpack|bag/, 'backpack'], [/sunglass|glasses/, 'glasses'], [/coffee|pour|brew/, 'coffee'], [/skillet|pan|pot/, 'pot'],
    [/dinner|plate|cutlery/, 'utensils'], [/lamp|diffuser|light/, 'lamp'], [/dumbbell|weight/, 'dumbbell'], [/bottle/, 'bottle'],
    [/helmet|cycl|bike/, 'bike'], [/yoga|band|mat/, 'activity'], [/book|code|habit|pattern|applications/, 'book'],
  ];
  for (const [rx, ic] of rules) if (rx.test(n)) return ic;
  const cat = (p.category && p.category.slug) || '';
  return { electronics: 'zap', computers: 'laptop', fashion: 'shirt', 'home-kitchen': 'lamp', books: 'book', 'sports-fitness': 'activity' }[cat] || 'box';
};

// Brand mark: an orange block with a quarter-circle cut and a sky dot.
window.BRAND_MARK = '<svg viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="4" fill="#f2511b"/><path d="M0 34V17a17 17 0 0 1 17 17Z" fill="#26282e"/><circle cx="24" cy="10" r="5.5" fill="#9cc6e3"/></svg>';

// Product photos live in /images/products. Seeded products carry them in `images`;
// order snapshots only keep the name, so fall back to a name lookup.
const PHOTO_BY_NAME = [
  [/headphone/i, 'aura-anc-headphones'], [/smartwatch/i, 'pulse-smartwatch'], [/buds/i, 'echo-buds-pro'], [/camera/i, 'lumen-action-camera'],
  [/speaker/i, 'orbit-speaker'], [/power bank/i, 'volt-power-bank'], [/ultrabook|laptop/i, 'nimbus-ultrabook'], [/keyboard/i, 'strata-keyboard'],
  [/mouse/i, 'glide-mouse'], [/monitor/i, 'vista-monitor'], [/hub|dock/i, 'dock-pro-hub'], [/oxford|shirt/i, 'oxford-shirt'],
  [/denim|jacket/i, 'denim-jacket'], [/shoe|sneaker/i, 'stride-shoes'], [/leather watch|heritage/i, 'heritage-watch'], [/backpack/i, 'voyager-backpack'],
  [/sunglass/i, 'aviator-sunglasses'], [/pour-over|brew/i, 'pour-over-kit'], [/skillet|pan\b/i, 'cast-iron-skillet'], [/dinner/i, 'dinner-set'],
  [/diffuser/i, 'diffuser-lamp'], [/clean code/i, 'book-clean-code'], [/data-intensive/i, 'book-ddia'], [/design patterns/i, 'book-node-patterns'],
  [/habits/i, 'book-atomic-habits'], [/yoga/i, 'yoga-mat'], [/dumbbell/i, 'dumbbells'], [/bottle/i, 'hydration-bottle'],
  [/helmet|cycl/i, 'cycling-helmet'], [/resistance|band set/i, 'resistance-bands'],
];
window.productPhoto = (p) => {
  if (p && Array.isArray(p.images) && p.images[0]) return p.images[0];
  const n = (p && p.name) || '';
  const hit = PHOTO_BY_NAME.find(([rx]) => rx.test(n));
  return hit ? `/images/products/${hit[1]}.jpg` : null;
};

// Each category is drawn as a tiny poster: a flat colour and one geometric motif.
const INK = '#26282e'; const OR = '#f2511b'; const SKY = '#9cc6e3'; const PAPER = '#ecebe5';
const motif = (body) => `<svg class="motif" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
window.CATEGORY_STYLE = {
  all: { c: PAPER, motif: motif(`<rect x="1" y="1" width="98" height="123" fill="none" stroke="${INK}" stroke-width="1.5"/><circle cx="66" cy="58" r="17" fill="${OR}"/><rect x="24" y="50" width="24" height="24" fill="${SKY}"/><path d="M34 102 52 76 70 102Z" fill="${INK}"/>`) },
  electronics: { c: SKY, motif: motif(`${[40, 31, 22, 13].map((r) => `<circle cx="66" cy="82" r="${r}" fill="none" stroke="${INK}" stroke-width="1.4"/>`).join('')}<circle cx="66" cy="82" r="6" fill="${OR}"/>`) },
  computers: { c: INK, dark: true, motif: motif(`<path d="M100 44H76v18H52v18H28v18H0v27h100Z" fill="${OR}"/><path d="M100 44H76v18H52v18H28v18H0" fill="none" stroke="${PAPER}" stroke-width="1.2" transform="translate(0 -7)"/>`) },
  fashion: { c: '#ef7fb4', motif: motif(`<path d="M10 125a40 40 0 0 1 80 0Z" fill="${OR}"/><circle cx="74" cy="56" r="12" fill="${INK}"/>`) },
  'home-kitchen': { c: '#f4b63a', motif: motif(`<path d="M100 40v46a46 46 0 0 1-46-46Z" fill="${INK}"/><path d="M0 125V75a50 50 0 0 1 50 50Z" fill="${PAPER}"/>`) },
  books: { c: '#1e9a63', dark: true, motif: motif(`${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${48 + i * 9}" y="38" width="4.5" height="62" fill="${PAPER}" opacity="${0.95 - i * 0.12}"/>`).join('')}`) },
  'sports-fitness': { c: OR, motif: motif(`<path d="M0 98 25 70 50 98 75 70 100 98" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="76" cy="50" r="13" fill="${SKY}"/>`) },
};
window.categoryStyle = (slug) => window.CATEGORY_STYLE[slug] || window.CATEGORY_STYLE.all;

// Shapes behind the hero photo and product stage (an orange or sky field with stepped blocks).
window.posterShapes = (variant = 'hero') => variant === 'auth'
  ? `<svg class="shapes" viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M400 520H150V430h90V340h160Z" fill="#ecebe5"/>
      <path d="M150 430h90V340h160" fill="none" stroke="#26282e" stroke-width="1.5" transform="translate(-12 -12)"/>
      <circle cx="78" cy="400" r="44" fill="#9cc6e3"/>
      <rect x="290" y="210" width="70" height="70" fill="none" stroke="#26282e" stroke-width="1.5"/>
      <path d="M325 210v70M290 245h70" stroke="#26282e" stroke-width="1.5"/>
    </svg>`
  : variant === 'hero'
  ? `<svg class="shapes" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 330h120v-70h110v-70h170v330H0Z" fill="#ecebe5"/>
      <path d="M0 330h120v-70h110v-70h170" fill="none" stroke="#26282e" stroke-width="1.5" transform="translate(-14 -14)"/>
      <rect x="300" y="40" width="70" height="70" fill="none" stroke="#26282e" stroke-width="1.5"/>
      <path d="M330 40v70M300 75h70" stroke="#26282e" stroke-width="1.5"/>
      <circle cx="58" cy="78" r="30" fill="#9cc6e3"/>
    </svg>`
  : `<svg class="shapes" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 400V250a150 150 0 0 1 150 150Z" fill="#f2511b"/>
      <rect x="300" y="24" width="76" height="76" fill="#ecebe5"/>
      <path d="M24 24h60M24 36h40" stroke="#26282e" stroke-width="3"/>
    </svg>`;

// Flat poster colour per product, used only when a product has no photo.
window.productGradient = (p) => {
  const palette = ['#f2511b', '#9cc6e3', '#26282e', '#1e9a63', '#ef7fb4', '#f4b63a'];
  let h = 0;
  for (const ch of String(p._id || p.name)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return palette[h % palette.length];
};
