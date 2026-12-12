# Kalia product enquiry website

Open index.html directly in a browser. No build or installation is required.

Customers browse a product and choose WhatsApp or email. Each product link includes its name, item code and AED price in the message. No customer order form, quantity selector or downloadable request remains.
Each product has a distinct category-based SKU. Product cards also offer WhatsApp links for customisation and pre-orders, with the matching SKU and prompts for custom details or a preferred date.
The Gallery section shows one preview photo. “Show more photos” opens a minimizable gallery pop-up, where eight photos are shown at a time; use “Load more photos” to reveal more. Add further gallery image records to `galleryPhotos` in `app.js` and place their local files under `assets/gallery/`.

- WhatsApp: 0568908747, linked internationally as +971568908747.
- Email: kaliapresent@gmail.com.
- Address: Shop 1 Al Sakhil St. Ras Al Khaima UAE.
- Main palette: gold and warm ivory, with dark brown text.
- Currency: UAE dirhams, displayed as AED. Existing numeric price amounts are retained; no exchange conversion was applied.

The product catalogue is managed in the site files; new products and photographs must be added to the catalogue data and deployed with the site.

Stock photography is still temporary; see credits.html. The page's Google Fonts have system fallbacks. Optional motion loads over HTTP, while direct file opening remains usable without it.

The previous version is preserved in backups/before-uae-contact/. Run `node --test tests/order.test.cjs` for link, AED and page-content checks. Serve tests/browser-smoke.html over local HTTP for browser checks; these inspect links without opening WhatsApp or sending any messages.
