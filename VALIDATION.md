# Current validation: UAE product enquiries

The order form, quantity controls, estimate and download flow have been removed. Customers choose WhatsApp or email directly on each product; messages include the item code, product name and AED price.

Contact details supplied by the owner:
- WhatsApp 0568908747, linked as +971568908747.
- kaliapresent@gmail.com.
- Shop 1 Al Sakhil St. Ras Al Khaima UAE.

Colours now use gold and warm ivory with dark brown text. Product photographs retain their natural colours. All former Philippine location and peso references are removed from the live page and application.

Prices display AED with the existing numeric amounts; no exchange conversion was applied. Product uploads accept up to two decimal places.

Verification: all eight Node tests pass, all 18 browser checks pass, JavaScript syntax passes, and copy lint reports zero failures or warnings. Desktop (1440px) and mobile (390px) screenshots were inspected in shots/contact-1440.png and shots/contact-390.png. The browser report screenshot is shots/contact-checks.png. Contact links were inspected without sending WhatsApp messages or email. Actual account availability and external app handoff were not tested.

Stock images remain temporary references with credits in credits.html. Browser-only product storage remains in place. The design-template/performance reports in .taste-skill/gate/ and shots/performance.json refer to the preceding version; a new full audit was not run for this change.

The preceding live files are saved in backups/before-uae-contact/.
