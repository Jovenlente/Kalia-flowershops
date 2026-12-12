const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
function load() {
  const context = vm.createContext({ document: { addEventListener() {} }, console, Intl, URL, localStorage: { getItem() { return null; } } });
  new vm.Script(fs.readFileSync(path.join(root, 'app.js'), 'utf8'), { filename: 'app.js' }).runInContext(context);
  return expression => JSON.parse(JSON.stringify(vm.runInContext(expression, context)));
}
test('catalogue retains product codes and numeric prices', () => {
  const run = load();
  assert.deepEqual(run('defaultProducts.map(p => [p.code, p.price])'), [['KFS-EVT-001',5000],['KFS-GFT-001',1200],['KFS-OFF-001',3500],['KFS-FLR-001',2500]]);
  assert.equal(new Set(run('defaultProducts.map(p => p.code)')).size, 4);
});
test('prices use UAE dirhams, including fractional amounts', () => {
  const run = load();
  assert.match(run('money(1200)'), /AED\s*1,200/);
  assert.match(run('money(125.5)'), /AED\s*125\.50/);
});
test('WhatsApp links use the UAE number and the chosen product', () => {
  const run = load();
  const link = new URL(run('getContactLinks(defaultProducts[0]).whatsapp'));
  assert.equal(link.origin, 'https://wa.me');
  assert.equal(link.pathname, '/971568908747');
  assert.match(link.searchParams.get('text'), /KFS-EVT-001/);
  assert.match(link.searchParams.get('text'), /Corporate event styling/);
  assert.match(link.searchParams.get('text'), /AED\s*5,000/);
});
test('email links address Kalia with product-specific subject and message', () => {
  const run = load();
  const link = new URL(run('getContactLinks(defaultProducts[1]).email'));
  assert.equal(link.protocol, 'mailto:');
  assert.equal(link.pathname, 'kaliapresent@gmail.com');
  assert.match(link.searchParams.get('subject'), /KFS-GFT-001/);
  assert.match(link.searchParams.get('body'), /Executive gift boxes/);
});
test('product text cannot inject extra email headers or URL parameters', () => {
  const run = load();
  const link = new URL(run('getContactLinks({...defaultProducts[0], name: "Rose & Lily #1?\\nBcc:other@example.org"}).email'));
  assert.equal(link.searchParams.size, 2);
  assert.equal(link.searchParams.get('bcc'), null);
  assert.match(link.searchParams.get('body'), /Rose & Lily #1/);
});
test('generic enquiry links work without selecting a product', () => {
  const run = load();
  assert.equal(new URL(run('getContactLinks().whatsapp')).pathname, '/971568908747');
  assert.equal(new URL(run('getContactLinks().email')).pathname, 'kaliapresent@gmail.com');
});
test('customisation and pre-order messages identify the selected product', () => {
  const run = load();
  const customise = new URL(run('getProductRequestLink(defaultProducts[0], "customise")'));
  const preorder = new URL(run('getProductRequestLink(defaultProducts[1], "preorder")'));
  assert.equal(customise.pathname, '/971568908747');
  assert.match(customise.searchParams.get('text'), /KFS-EVT-001/);
  assert.match(customise.searchParams.get('text'), /Customisation details:/);
  assert.equal(preorder.pathname, '/971568908747');
  assert.match(preorder.searchParams.get('text'), /KFS-GFT-001/);
  assert.match(preorder.searchParams.get('text'), /Preferred date:/);
});
test('corrupt saved products do not break the catalogue', () => {
  const run = load();
  assert.deepEqual(run('[parseSavedProducts("broken"), parseSavedProducts("null"), parseSavedProducts("{}"), parseSavedProducts("[null, {}]")]'), [[],[],[],[]]);
});
test('product management controls are not exposed', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /Manage products|editor-toggle|upload-panel|add-product-form/);
});
test('Facebook and Instagram profiles are linked from the footer', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /href="https:\/\/www\.facebook\.com\/profile\.php\?id=61596657900448"[^>]*>Facebook<\/a>/);
  assert.match(html, /href="https:\/\/www\.instagram\.com\/kalia_presents\/"[^>]*>Instagram<\/a>/);
});
test('gallery has unique photo records with local image files', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const run = load();
  const photos = run('galleryPhotos.map(photo => [photo.id, photo.src])');
  assert.match(html, /href="#gallery">Gallery<\/a>/);
  assert.match(html, /<section class="gallery-section" id="gallery">/);
  assert.match(html, /<div class="gallery-preview" id="gallery-preview"><\/div>/);
  assert.match(html, /<dialog class="gallery-dialog" id="gallery-dialog"/);
  assert.match(html, /aria-label="Minimize gallery"/);
  assert.equal(photos.length, 41);
  assert.equal(new Set(photos.map(photo => photo[0])).size, photos.length);
  assert.ok(photos.every(photo => fs.existsSync(path.join(root, photo[1]))));
});
test('customer order form, quantity controls and Philippine references are removed', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /id="order-form"|id="booking"|item-picker-list|estimate-display|₱|Metro Manila|Philippines/);
  assert.match(html, /Shop 1 Al Sakhil St\. Ras Al Khaima UAE/);
  assert.match(html, /kaliapresent@gmail\.com/);
});
