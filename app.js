'use strict';
const STORAGE_KEY = 'kalia_custom_products';
const defaultProducts = [
  { id: 'prod-1', code: 'KFS-EVT-001', name: 'Corporate event styling', price: 5000, unit: 'set', category: 'For your occasions', desc: 'Table centrepieces and reception flowers for launches, conferences and company celebrations.', image: 'assets/event-flowers.jpg', alt: 'Small floral centrepieces along a linen-covered reception table', isCustom: false },
  { id: 'prod-2', code: 'KFS-GFT-001', name: 'Executive gift boxes', price: 1200, unit: 'box', category: 'For your people', desc: 'Preserved blooms and treats for client gifts, milestones and employee appreciation.', image: 'assets/gift-boxes.jpg', alt: 'Pink gift box tied with a gold ribbon', isCustom: false },
  { id: 'prod-3', code: 'KFS-OFF-001', name: 'Weekly office flowers', price: 3500, unit: 'week', category: 'For your workplace', desc: 'Fresh arrangements for your reception, front desk and meeting spaces.', image: 'assets/tribute-arrangement.jpg', alt: 'Pink tulips and fresh green leaves in a glass vase', isCustom: false },
  { id: 'prod-4', code: 'KFS-FLR-001', name: 'Opening & sympathy florals', price: 2500, unit: 'standee', category: 'For a meaningful gesture', desc: 'Standing floral arrangements with a personalised ribbon for openings or tributes.', image: 'assets/celebration-flowers.jpg', alt: 'Flowers and greenery arranged for a celebration', isCustom: false }
];
const galleryPhotos = [
  { id: '122102985567555263', src: 'assets/gallery/kalia-bouquet-01.jpg', href: 'https://www.facebook.com/photo?fbid=122102985567555263&set=a.122102986125555263', alt: 'Pink roses and lilac flowers arranged in lavender and blush wrapping.' },
  { id: '122108495127555263', src: 'assets/gallery/kalia-bouquet-02.jpg', href: 'https://www.facebook.com/photo/?fbid=122108495127555263&set=pb.61596657900448.-2207520000', alt: 'White lilies and red, green and white flowers with a UAE-colour ribbon.' },
  ...[
    ['122108494377555263', 'prairie gentian and white lily'],
    ['122108493825555263', 'prairie gentian'],
    ['122107734417555263', 'prairie gentian, scorpion grass and baby\'s-breath'],
    ['122107734231555263', 'prairie gentian and peony'],
    ['122107733991555263', 'peony, baby\'s-breath and prairie gentian'],
    ['122107704729555263', 'prairie gentian, baby\'s-breath and peony'],
    ['122107704609555263', 'baby\'s-breath, prairie gentian and white lily'],
    ['122107704525555263', 'peony, prairie gentian and scorpion grass'],
    ['122105942715555263', 'baby\'s-breath, prairie gentian and white lily'],
    ['122105942385555263', 'prairie gentian and white lily'],
    ['122105940093555263', 'prairie gentian and peony'],
    ['122105938713555263', 'baby\'s-breath, peony and prairie gentian'],
    ['122105937255555263', 'baby\'s-breath, prairie gentian and white lily'],
    ['122103882375555263', 'scorpion grass, baby\'s-breath, prairie gentian and peony'],
    ['122103880731555263', 'baby\'s-breath, white lily, prairie gentian and peony'],
    ['122103880071555263', 'prairie gentian and baby\'s-breath'],
    ['122103878397555263', 'baby\'s-breath, prairie gentian and white lily'],
    ['122103827499555263', 'Vanda orchid, scorpion grass and prairie gentian'],
    ['122103826749555263', 'baby\'s-breath, peony and prairie gentian'],
    ['122103825513555263', ''],
    ['122103824949555263', 'Vanda orchid and prairie gentian'],
    ['122103824415555263', 'prairie gentian and scorpion grass'],
    ['122103823959555263', ''],
    ['122103823179555263', 'globe amaranth, prairie gentian, scorpion grass and peony'],
    ['122103822291555263', 'prairie gentian and baby\'s-breath'],
    ['122103821601555263', ''],
    ['122103820713555263', 'ivy, prairie gentian, baby\'s-breath and peony'],
    ['122103102675555263', 'globe amaranth, prairie gentian and baby\'s-breath'],
    ['122103101439555263', 'prairie gentian and scorpion grass'],
    ['122103100533555263', 'prairie gentian, white lily and baby\'s-breath'],
    ['122103100017555263', 'scorpion grass, baby\'s-breath, prairie gentian and peony'],
    ['122103074421555263', 'prairie gentian and peony'],
    ['122103074043555263', 'prairie gentian, baby\'s-breath and peony'],
    ['122103073647555263', 'baby\'s-breath, peony and prairie gentian'],
    ['122103073053555263', 'white lily, baby\'s-breath and prairie gentian'],
    ['122103071505555263', 'prairie gentian and baby\'s-breath'],
    ['122103071115555263', 'peony, prairie gentian and baby\'s-breath'],
    ['122103070167555263', 'prairie gentian, peony, baby\'s-breath, globe amaranth, white lily and scorpion grass'],
    ['122103068901555263', 'prairie gentian, peony, baby\'s-breath and white lily']
  ].map(([id, flowers]) => ({
    id,
    src: 'assets/gallery/kalia-' + id + '.jpg',
    href: 'https://www.facebook.com/photo/?fbid=' + id + '&set=pb.61596657900448.-2207520000',
    alt: flowers ? 'Floral arrangement featuring ' + flowers + ', by Kalia Presents.' : 'Floral arrangement by Kalia Presents.'
  }))
];
const CONTACT = Object.freeze({ whatsapp: '971568908747', email: 'kaliapresent@gmail.com' });
let products = [];
const money = value => new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', currencyDisplay: 'code', minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 }).format(value);
function getContactLinks(product) {
  const message = product
    ? 'Hello Kalia, I am interested in ' + product.name + ' [' + product.code + '].\nListed price: ' + money(product.price) + ' / ' + product.unit + '.\nPlease share availability and more details.'
    : 'Hello Kalia, I would like to enquire about your flowers and gifts.';
  const subject = (product ? 'Product enquiry: ' + product.code + ' - ' + product.name : 'Flowers & gifts enquiry').replace(/[\r\n]+/g, ' ');
  return {
    whatsapp: 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(message),
    email: 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message)
  };
}
function getProductRequestLink(product, requestType) {
  const isCustomisation = requestType === 'customise';
  const message = isCustomisation
    ? 'Hello Kalia, I would like to customise ' + product.name + ' [' + product.code + '].\nCustomisation details: [Please add your preferred flowers, colours, occasion, card or ribbon message, and any other requests.]\nPlease share availability and pricing.'
    : 'Hello Kalia, I would like to pre-order ' + product.name + ' [' + product.code + '].\nPreferred date: [Please enter your preferred date.]\nPlease confirm availability, delivery or collection options, and pricing.';
  return 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(message);
}
function isSafeImage(source) {
  if (typeof source !== 'string') return false;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=]+$/i.test(source)) return true;
  if (/^assets\/[\w./-]+$/.test(source) && !source.includes('..')) return true;
  try { return new URL(source).protocol === 'https:'; } catch { return false; }
}
function parseSavedProducts(raw) {
  try {
    const parsed = JSON.parse(raw || '[]');
    if (!Array.isArray(parsed)) return [];
    const ids = new Set(defaultProducts.map(product => product.id));
    return parsed.filter(item => {
      if (!item || typeof item !== 'object' || typeof item.id !== 'string' || !item.id.startsWith('custom-') || ids.has(item.id)) return false;
      if (![item.code, item.name, item.unit, item.desc].every(value => typeof value === 'string' && value.trim().length)) return false;
      if (!Number.isFinite(item.price) || item.price <= 0 || item.price > 1000000 || !isSafeImage(item.image)) return false;
      ids.add(item.id);
      return true;
    }).map(item => ({ ...item, isCustom: true }));
  } catch { return []; }
}
function readCustomProducts() {
  try { return parseSavedProducts(localStorage.getItem(STORAGE_KEY)); } catch { return []; }
}
function create(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function renderProducts() {
  products = [...defaultProducts, ...readCustomProducts()];
  const grid = document.getElementById('catalog-grid');
  grid.replaceChildren();
  products.forEach(product => {
    const card = create('article', 'product-card card');
    const photo = create('div', 'product-photo');
    const image = create('img'); image.src = product.image; image.alt = product.alt || product.name; image.width = 800; image.height = 1000; image.loading = 'lazy'; image.decoding = 'async'; image.dataset.source = product.isCustom ? 'client' : 'stand-in'; image.dataset.subject = product.name;
    image.addEventListener('error', () => {
      if (image.dataset.fallback) return;
      image.dataset.fallback = 'true'; image.src = 'assets/kalia-logo.png'; image.alt = 'Kalia Presents'; image.style.objectFit = 'contain';
    });
    photo.append(image, create('span', 'product-code', product.code));
    const content = create('div', 'product-content');
    content.append(create('p', 'product-category', product.category || 'Your collection'), create('h3', '', product.name), create('p', 'product-description', product.desc));
    const meta = create('div', 'product-meta'); meta.append(create('span', 'product-price', money(product.price)), create('span', 'product-unit', '/ ' + product.unit));
    const links = getContactLinks(product);
    const actions = create('div', 'product-contact-actions');
    const whatsapp = create('a', 'btn btn--primary product-whatsapp', 'WhatsApp'); whatsapp.href = links.whatsapp; whatsapp.target = '_blank'; whatsapp.rel = 'noopener noreferrer'; whatsapp.setAttribute('aria-label', 'Enquire about ' + product.name + ' on WhatsApp (opens in a new tab)');
    const email = create('a', 'btn btn--secondary product-email', 'Email'); email.href = links.email; email.setAttribute('aria-label', 'Enquire about ' + product.name + ' by email');
    actions.append(whatsapp, email); content.append(meta, actions);
    const requestActions = create('div', 'product-request-actions');
    [['customise', 'Customise order'], ['preorder', 'Pre-order']].forEach(([type, label]) => {
      const request = create('a', 'product-request-link', label);
      request.href = getProductRequestLink(product, type);
      request.target = '_blank';
      request.rel = 'noopener noreferrer';
      request.setAttribute('aria-label', label + ' ' + product.name + ' [' + product.code + '] on WhatsApp (opens in a new tab)');
      requestActions.append(request);
    });
    content.append(requestActions);
    card.append(photo, content); grid.append(card);
  });
}
function createGalleryCard(photo) {
  const link = create('a', 'gallery-card');
  link.href = photo.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', 'View ' + photo.alt + ' on Facebook (opens in a new tab)');
  const image = create('img');
  image.src = photo.src;
  image.alt = photo.alt;
  image.width = 900;
  image.height = 1200;
  image.loading = 'lazy';
  image.decoding = 'async';
  const label = create('span', 'gallery-card-label', 'View on Facebook ↗');
  label.setAttribute('aria-hidden', 'true');
  link.append(image, label);
  return link;
}
function renderGallery() {
  const preview = document.getElementById('gallery-preview');
  const openButton = document.getElementById('gallery-open');
  const dialog = document.getElementById('gallery-dialog');
  const minimizeButton = document.getElementById('gallery-minimize');
  const grid = document.getElementById('gallery-grid');
  const loadMore = document.getElementById('gallery-load-more');
  let visibleCount = 0;
  preview.append(createGalleryCard(galleryPhotos[0]));
  function showNextBatch() {
    const nextPhotos = galleryPhotos.slice(visibleCount, visibleCount + 8);
    nextPhotos.forEach(photo => grid.append(createGalleryCard(photo)));
    visibleCount += nextPhotos.length;
    loadMore.hidden = visibleCount >= galleryPhotos.length;
  }
  openButton.addEventListener('click', () => {
    if (!visibleCount) showNextBatch();
    dialog.showModal();
  });
  minimizeButton.addEventListener('click', () => dialog.close());
  loadMore.addEventListener('click', showNextBatch);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => openButton.focus());
}
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderGallery();
  document.getElementById('copyright-year').textContent = new Date().getFullYear();
  const links = getContactLinks();
  document.querySelectorAll('[data-contact-whatsapp]').forEach(link => { link.href = links.whatsapp; });
  document.querySelectorAll('[data-contact-email]').forEach(link => { link.href = links.email; });
  const toggle = document.querySelector('.menu-toggle'); const nav = document.getElementById('mobile-nav');
  function closeMenu() { nav.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); }
  toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; nav.hidden = open; toggle.setAttribute('aria-expanded', String(!open)); toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation'); });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !nav.hidden) { closeMenu(); toggle.focus(); } });
  matchMedia('(min-width: 601px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
});
