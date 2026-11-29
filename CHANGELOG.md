# Changelog

All notable changes to the Everstay Apartments site. Newest first. Dates are 2026.

## [Unreleased]: November 2026

### Page restructure and polish
- Moved "Security and amenities" and "House rules" from the Location page to the Units and pricing page, since they describe what is being rented and its terms.
- Split the FAQ. "Are the units furnished?" and "What do I pay to move in?" now sit on Units under "Questions about the units". "How do I find out what is available?", "Does it cost anything to enquire?" and "When can I come and view?" now sit on Enquire under "Common questions".
- Removed the "Maximum people per unit" card row. The figures (2, 4, 7) are already on each unit card.
- Removed the FAQ entries "Is there security?" and "Is there a geyser?", which repeated the amenities list and the "Upgrades planned" note.
- Location page heading changed from "Location and compound" to "Location". It now holds only the address, routes and map.
- Removed the motorbike mention. The "Motorbike or cab" route card is now "By cab".
- Stylesheet cleanup: stronger surface separation and a tuned house drawing and map in dark mode, a single-card stats strip without doubled borders, FAQ items as cards, inset spec boxes and form fields, clearer hover and focus states.

### Added
- Four-view site (Home, Units, Location, Enquire) with sticky header, floating WhatsApp button and a full footer.
- Light theme (white page with sand bands) as the default, plus a dark "Forest Night" theme. The sun/moon button switches and the choice is remembered, applied before first paint so there is no flash.
- Forest green primary brand colour with black blended in as a gradient accent (trust bar, footer, "Why people choose Everstay" band).
- Home page: hero with price range and "Now taking enquiries" badge, trust bar, at-a-glance strip, "Our homes" cards, "Why people choose Everstay" band and a 3-step "How enquiring works" section.
- Units page: layout, bathroom setup and maximum people for each unit type, plus a terms panel (move-in cost, what rent includes, electricity, viewings).
- Location page: address card, directions and call buttons, routes, embedded map. (Security and amenities, house rules and FAQ later moved to Units and Enquire; see above.)
- House rules: a "Rules for all tenants" checklist (the maximum-people card row was later removed as a duplicate).
- Enquire page: 1-tap WhatsApp enquiry builder and a call-back form, side by side on desktop.
- Embedded map using the property's coordinates (-15.289058, 28.284476), and "Get directions" using the shared Google Maps link.
- Footer copyright line: "© [year] Everstay Apartments. All rights reserved." The year updates itself.
- Brand kit in `brand/`: visual page (`brand-kit.html`), written record (`BRAND-KIT.md`, v1.3) and three logo SVGs.
- Documentation: expanded `README.md` and this changelog.

### Changed
- Real business details from the owner's questionnaire: prices (K2,000, K3,500, K5,500), move-in terms (1 month rent + 1 month deposit), inclusions, prepaid ZESCO meters, parking for 15, 10-minute walk to Great North Road, viewings 15:00 to 17:00.
- All wording now speaks as "we" and "us". The word "owner" no longer appears in visible text.
- "Waitlist" became "Enquire" throughout (tab, web address `#enquire`, buttons, WhatsApp message, FAQ).
- Security wording follows the questionnaire: "Security and dogs" are included in the rent. The gate-locking time and "dogs released" wording were removed.
- WhatsApp link number is stored as digits only (`260763300905`).
- Bedsitter feature list no longer includes bedroom shelves. The FAQ states that only the 2-roomed and 3-roomed apartments have them.
- Stats strip: "9 homes on the compound" replaced with "3 home layouts to choose from"; "gate locked, dogs released" replaced with "10 min walk to Great North Road".

### Removed
- Availability and occupancy status: visitors can no longer see whether the property is full. Status badges are off by default.
- Per-type unit counts ("4 units", "3 units", "2 units") from visitor-facing pages, so the total cannot be worked out. Counts remain in `config.js` as a private record.
- Solar charging highlight, amenity line and FAQ.
- Google rating line ("Rated 5.0 on Google") and its setting.
- Footer notes other than the copyright line ("Prices are monthly...", "Photos are examples...").

### Known limitations
- The call-back form only confirms on screen. It sends nothing until connected to a form service.
- Photo slots show placeholders until real images are added.
- The map pin comes from a dropped pin, not the Google Business listing.
- Viewing days are unknown (only hours 15:00 to 17:00).
