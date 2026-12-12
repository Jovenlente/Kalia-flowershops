# Kalia Refresh Implementation Plan

> Implement inline in this session. This is an existing standalone folder, not a Git checkout.

**Goal:** Refresh Kalia with the selected ivory, green and gold direction and restore the product/order interface.

**Architecture:** Keep index.html as the entry point; separate styles.css and app.js. Use local image assets, browser storage for custom products and a downloadable order summary when a delivery account is not configured.

**Tech Stack:** HTML, CSS, JavaScript, Node built-in test runner.

**Spec:** ../specs/2026-12-12-kalia-design.md

## Global constraints

- Preserve supplied logo, four SKU codes, prices and local upload storage key.
- Direct file opening must work; use classic scripts for app logic.
- No invented proof or successful-delivery messages.
- Ivory, botanical green and gold; responsive to 320px.

## Review focus

- Invalid or fractional quantities normalize safely.
- Malformed browser storage does not prevent default products loading.
- Uploaded text is rendered as text, never executable HTML.
- Downloaded order is described as prepared, not submitted.
- Storage quota errors leave the editor open with an actionable message.

## Tasks

- [x] Add Node regression checks that expose the existing JavaScript parse failure and cover order calculations and stored data.
- [x] Back up index.html; acquire and inspect local flower photographs.
- [x] Implement the responsive page, accessible controls, preserved product editor, safe rendering, quantity totals and downloadable request.
- [x] Run regression checks, browser screenshots, layout and skill checks; inspect results and correct material issues.
- [x] Open the refreshed page and report remaining setup needs.
