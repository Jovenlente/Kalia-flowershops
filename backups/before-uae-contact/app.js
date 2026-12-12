'use strict';
const STORAGE_KEY = 'kalia_custom_products';
const defaultProducts = [
  { id: 'prod-1', code: 'KFS-101', name: 'Corporate event styling', price: 5000, unit: 'set', category: 'For your occasions', desc: 'Table centrepieces and reception flowers for launches, conferences and company celebrations.', image: 'assets/event-flowers.jpg', alt: 'Small floral centrepieces along a linen-covered reception table', isCustom: false },
  { id: 'prod-2', code: 'KFS-102', name: 'Executive gift boxes', price: 1200, unit: 'box', category: 'For your people', desc: 'Preserved blooms and treats for client gifts, milestones and employee appreciation.', image: 'assets/gift-boxes.jpg', alt: 'Pink gift box tied with a gold ribbon', isCustom: false },
  { id: 'prod-3', code: 'KFS-103', name: 'Weekly office flowers', price: 3500, unit: 'week', category: 'For your workplace', desc: 'Fresh arrangements for your reception, front desk and meeting spaces.', image: 'assets/tribute-arrangement.jpg', alt: 'Pink tulips and fresh green leaves in a glass vase', isCustom: false },
  { id: 'prod-4', code: 'KFS-104', name: 'Opening & sympathy florals', price: 2500, unit: 'standee', category: 'For a meaningful gesture', desc: 'Standing floral arrangements with a personalised ribbon for openings or tributes.', image: 'assets/celebration-flowers.jpg', alt: 'Flowers and greenery arranged for a celebration', isCustom: false }
];
const quantities = Object.create(null);
let products = [];
let toastTimer;
const money = value => new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 }).format(value);
function normalizeQuantity(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(999, Math.max(0, Math.floor(number))) : 0;
}
function summarizeOrder(list, selected) {
  const items = list.flatMap(product => {
    const quantity = normalizeQuantity(selected[product.id]);
    return quantity ? [{ ...product, quantity, subtotal: quantity * product.price }] : [];
  });
  return { items, total: items.reduce((sum, item) => sum + item.subtotal, 0), count: items.reduce((sum, item) => sum + item.quantity, 0) };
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
function notify(message) {
  const toast = document.getElementById('toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3000);
}
function updateTotal() {
  const order = summarizeOrder(products, quantities);
  document.getElementById('estimate-display').textContent = money(order.total);
  document.getElementById('item-count').textContent = order.count ? `${order.count} ${order.count === 1 ? 'item' : 'items'} selected` : 'No items selected';
  document.getElementById('order-receipt').hidden = true;
}
function setQuantity(id, value) {
  quantities[id] = normalizeQuantity(value);
  const input = document.getElementById('qty-' + id);
  if (input) input.value = quantities[id];
  updateTotal();
  document.getElementById('order-error').textContent = '';
}
function renderProducts() {
  products = [...defaultProducts, ...readCustomProducts()];
  const grid = document.getElementById('catalog-grid');
  const picker = document.getElementById('item-picker-list');
  grid.replaceChildren(); picker.replaceChildren();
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
    const add = create('button', 'product-add', 'Add to order'); add.type = 'button'; add.setAttribute('aria-label', 'Add ' + product.name + ' to order');
    const plus = create('span', '', '+'); plus.setAttribute('aria-hidden', 'true'); add.append(plus);
    add.addEventListener('click', () => { setQuantity(product.id, normalizeQuantity(quantities[product.id]) + 1); notify(product.name + ' added to your order'); });
    content.append(meta, add);
    if (product.isCustom) {
      const remove = create('button', 'product-delete', 'Remove product'); remove.type = 'button';
      remove.addEventListener('click', () => deleteCustomProduct(product.id)); content.append(remove);
    }
    card.append(photo, content); grid.append(card);
    const row = create('div', 'item-row');
    const info = create('div', 'item-info');
    const quantityLabel = create('label', '', product.name); quantityLabel.htmlFor = 'qty-' + product.id;
    info.append(quantityLabel, create('small', '', `${product.code} · ${money(product.price)} / ${product.unit}`));
    const control = create('div', 'quantity-control');
    const decrease = create('button', '', '−'); decrease.type = 'button'; decrease.setAttribute('aria-label', 'Decrease ' + product.name + ' quantity');
    const input = create('input'); input.type = 'number'; input.min = '0'; input.max = '999'; input.step = '1'; input.inputMode = 'numeric'; input.id = 'qty-' + product.id; input.value = normalizeQuantity(quantities[product.id]); input.setAttribute('aria-label', product.name + ' quantity');
    input.addEventListener('input', () => { quantities[product.id] = normalizeQuantity(input.value); updateTotal(); document.getElementById('order-error').textContent = ''; });
    input.addEventListener('change', () => setQuantity(product.id, input.value));
    const increase = create('button', '', '+'); increase.type = 'button'; increase.setAttribute('aria-label', 'Increase ' + product.name + ' quantity');
    decrease.addEventListener('click', () => setQuantity(product.id, normalizeQuantity(quantities[product.id]) - 1));
    increase.addEventListener('click', () => setQuantity(product.id, normalizeQuantity(quantities[product.id]) + 1));
    control.append(decrease, input, increase); row.append(info, control); picker.append(row);
  });
  updateTotal();
}
function toggleUploadPanel() {
  const toggle = document.getElementById('editor-toggle');
  const panel = document.getElementById('upload-panel');
  panel.hidden = !panel.hidden; toggle.setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) document.getElementById('new-code').focus();
}
function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = () => reject(new Error('The photograph could not be read. Please choose it again.')); reader.readAsDataURL(file);
  });
}
async function addNewProduct(event) {
  event.preventDefault();
  const error = document.getElementById('upload-error'); error.textContent = '';
  const file = document.getElementById('new-image').files[0];
  if (!file || !['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type) || file.size > 2 * 1024 * 1024) { error.textContent = 'Choose a JPG, PNG, WebP or GIF photograph smaller than 2 MB.'; return; }
  const code = document.getElementById('new-code').value.trim().toUpperCase();
  if (products.some(product => product.code.toUpperCase() === code)) { error.textContent = 'This item code is already in your collection. Choose a different code.'; return; }
  const name = document.getElementById('new-name').value.trim();
  const unit = document.getElementById('new-unit').value.trim();
  const desc = document.getElementById('new-desc').value.trim();
  const price = Number(document.getElementById('new-price').value);
  if (!code || !name || !unit || !desc || !Number.isInteger(price) || price <= 0 || price > 1000000) { error.textContent = 'Complete every field and enter a whole-peso price between ₱1 and ₱1,000,000.'; return; }
  const button = event.currentTarget.querySelector('button[type="submit"]'); button.disabled = true;
  try {
    const image = await readFile(file);
    const custom = readCustomProducts();
    custom.push({ id: 'custom-' + crypto.randomUUID(), code, name, price, unit, desc, image, isCustom: true });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(custom)); } catch { throw new Error('Your browser could not save this product. Try a smaller photograph or remove an older uploaded product.'); }
    document.getElementById('add-product-form').reset(); renderProducts(); toggleUploadPanel(); document.getElementById('editor-toggle').focus(); notify('Product added to this browser');
  } catch (problem) { error.textContent = problem.message; }
  finally { button.disabled = false; }
}
function deleteCustomProduct(id) {
  if (!confirm('Remove this uploaded product from this browser?')) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(readCustomProducts().filter(product => product.id !== id))); delete quantities[id]; renderProducts(); document.getElementById('editor-toggle').focus(); notify('Product removed'); }
  catch { notify('This product could not be removed. Please try again.'); }
}
function submitOrder(event) {
  event.preventDefault();
  const order = summarizeOrder(products, quantities);
  const error = document.getElementById('order-error'); error.textContent = '';
  if (!order.count) { error.textContent = 'Add at least one arrangement before downloading your order details.'; document.querySelector('.quantity-control input')?.focus(); return; }
  const form = document.getElementById('order-form');
  if (!form.reportValidity()) return;
  const company = document.getElementById('company').value.trim();
  const contact = document.getElementById('contact-person').value.trim();
  const reply = document.getElementById('email').value.trim();
  if (!company || !contact || !reply) { error.textContent = 'Enter your company, contact person and email or mobile number.'; return; }
  const lines = ['KALIA FLOWER SHOP & GIFTS', 'Order request — prepared, not yet sent', '', 'Company: ' + company, 'Contact: ' + contact, 'Email / mobile: ' + reply, 'Preferred date: ' + document.getElementById('event-date').value, '', 'ARRANGEMENTS', ...order.items.map(item => `[${item.code}] ${item.name}: ${item.quantity} ${item.unit} × ${money(item.price)} = ${money(item.subtotal)}`), '', 'Estimated total: ' + money(order.total), '', 'NOTES', document.getElementById('notes').value.trim() || 'None', '', 'Please share these details with Kalia to request confirmation.', 'Final arrangements, delivery and availability are subject to confirmation.'];
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
  const link = create('a'); const url = URL.createObjectURL(blob); link.href = url; link.download = 'Kalia-order-request.txt'; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
  const receipt = document.getElementById('order-receipt'); receipt.textContent = 'Your order details are ready to download. Share the file with Kalia to request confirmation. Your request has not been sent.'; receipt.hidden = false;
}
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  document.getElementById('editor-toggle').addEventListener('click', toggleUploadPanel);
  document.getElementById('add-product-form').addEventListener('submit', addNewProduct);
  document.getElementById('order-form').addEventListener('submit', submitOrder);
  const date = new Date(); const localDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  document.getElementById('event-date').min = localDate;
  document.getElementById('copyright-year').textContent = date.getFullYear();
  const toggle = document.querySelector('.menu-toggle'); const nav = document.getElementById('mobile-nav');
  function closeMenu() { nav.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); }
  toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; nav.hidden = open; toggle.setAttribute('aria-expanded', String(!open)); toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation'); });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !nav.hidden) { closeMenu(); toggle.focus(); } });
});
