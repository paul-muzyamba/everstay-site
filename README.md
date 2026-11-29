# Everstay Apartments website

Mobile-first marketing site for Everstay Apartments, 9 Miles, Lusaka. Plain HTML, CSS and JavaScript. No build step, no dependencies, no frameworks.

> A Serene Home Away from Home.

## Contents
1. [Project structure](#project-structure)
2. [Run it locally](#run-it-locally)
3. [Editing content (`js/config.js`)](#editing-content)
4. [Content rules](#content-rules)
5. [Theme (light and dark)](#theme)
6. [Maps](#maps)
7. [Photos and video](#photos-and-video)
8. [Enquiry forms](#enquiry-forms)
9. [Deploying](#deploying)
10. [Git workflow](#git-workflow)
11. [Open items](#open-items)

## Project structure
```
index.html          Page structure: four views (Home, Units, Location, Enquire), header, footer
css/styles.css      Both themes and all layout. Colours are tokens at the top of the file
js/config.js        The only file to edit to change content: contacts, prices, map, photos
js/app.js           Logic only (theme switch, view routing, WhatsApp builder, forms). No settings inside
assets/img/         Real photos go here (see "Photos and video")
brand/              Brand kit: brand-kit.html (visual), BRAND-KIT.md (written record), logo SVGs
CHANGELOG.md        What changed and when
```

The site is a single page with four views switched by the URL hash: `#home`, `#units`, `#location`, `#enquire`.

What lives on each view:

| View | Contents |
|---|---|
| Home | Hero, trust bar, at-a-glance strip, "Our homes", "Why people choose Everstay", "How enquiring works" |
| Units and pricing | Unit cards (with maximum people), terms panel, security and amenities, house rules, "Upgrades planned" note, questions about the units (furnished, move-in cost) |
| Location | Address, directions and call buttons, routes (on foot, by cab, parking), map |
| Enquire | WhatsApp builder, call-back form, common questions about enquiring (availability, cost, viewings) |

Rule of thumb: *where is it and how do I get there* goes on Location. *What am I renting and what are the terms* goes on Units and pricing. *How do I ask* goes on Enquire.

## Run it locally
Open `index.html` in a browser, or serve the folder:

```powershell
cd C:\Users\PaulM\everstay-site
npx serve -l 3000
```

To test on a phone on the same Wi-Fi, use the PC's Wi-Fi IPv4 address (run `ipconfig`, look under "Wireless LAN adapter Wi-Fi"), for example `http://192.168.1.23:3000`. Ignore `172.x` addresses (virtual adapters). If the phone times out, allow the port through Windows Firewall and set the Wi-Fi network profile to Private.

## Editing content
Everything a visitor reads that changes over time lives in `js/config.js`.

| Setting | What it controls |
|---|---|
| `whatsappNumber` | WhatsApp link number. **Digits only**, international format, no `+`, spaces or leading zero (`260763300905`) |
| `whatsappDisplay` | How the WhatsApp number is shown on the page |
| `phoneDisplay`, `phoneTel` | Call number shown, and the `tel:` link value (`+260...`) |
| `email` | Email shown in the footer |
| `unitPrices` | Monthly price text per unit type |
| `headlinePriceRange` | The range shown in the Home hero |
| `terms` | Move-in cost, what rent includes, electricity, viewing hours (Units page) |
| `directionsUrl` | Where the "Get directions" button goes |
| `googleMapsEmbedUrl` | The embedded map (see [Maps](#maps)) |
| `mediaAssets` | Photo slots (see [Photos and video](#photos-and-video)) |
| `showAvailability`, `unitStatuses` | Optional live status badges (see below) |
| `UNITS` (bottom of file) | Unit names, layouts, bathrooms, maximum people, feature chips |

Unit counts in `UNITS` are kept as a private record and are **not shown** to visitors.

### Showing availability (off by default)
The site deliberately never shows whether the property is full. If this ever changes, set `showAvailability: true` and change a unit's value in `unitStatuses` to `"soon"` or `"now"`. Do not add an "occupied" or "full" status.

## Content rules
These are recorded in full in `brand/BRAND-KIT.md`. The short version:

- **Never show that the property is full.** No "occupied", "full", "sold out" or "waitlist". Visitors must enquire. Use "Now taking enquiries" and "Enquire".
- **Speak as "we" and "us".** Never say "the owner" in visible text.
- **Security wording:** "Security and dogs" are included in the rent. Do not state a gate-locking time or "dogs released".
- **Bedsitters have no bedroom shelves.** The 2-roomed and 3-roomed apartments do.
- **Transport:** the access road is described for cabs only. Do not mention motorbikes or bikes.
- **Maximum people per unit** is shown once, on each unit card. Do not repeat it elsewhere.
- **Do not show the total number of homes** or per-type unit counts.
- **No ratings or review counts** on the site.
- **Footer** carries only: "© [year] Everstay Apartments. All rights reserved." The year updates itself.
- **Prices:** written like K2,000/month. Ranges use an en dash: K2,000 – K5,500/mo.
- **Geysers** are planned, not installed. Do not promise solar or geysers as existing features.

## Theme
Light is the default (white page with sand bands). Dark ("Forest Night") is chosen with the sun/moon button in the header and remembered per device. Forest green (`#23443a`) is the primary brand colour. Black appears only as the dark end of green-to-black gradients (trust bar, footer, "Why people choose Everstay" band).

Colours are CSS variables in the two token blocks at the top of `css/styles.css`. Change them there, not in the layout code.

## Maps
- **Embedded map:** `googleMapsEmbedUrl` uses a coordinate-based Google Maps address (`https://maps.google.com/maps?q=LAT,LNG&z=17&output=embed`). Current pin: -15.289058, 28.284476.
- **A Google share link (`maps.app.goo.gl/...`) cannot be used as the embed.** Google blocks it inside a page. Use it only for `directionsUrl`.
- **To use the official embed instead:** on a computer, open the place in Google Maps, choose Share > Embed a map > Copy HTML, and paste only the `src="..."` address into `googleMapsEmbedUrl`. The phone app does not offer this.

## Photos and video
1. Compress before adding. Aim for **under 200 KB per photo** (WebP or compressed JPG), 16:9 for units, 4:3 for the hero.
2. Save files in `assets/img/` with simple names, for example `bedsitter.jpg`.
3. In `js/config.js`, set the matching slot, for example `bedsitter: { src: "assets/img/bedsitter.jpg", label: "Photo: bedsitter interior" }`.
4. Empty `src` shows a placeholder frame.

## Enquiry forms
- **WhatsApp builder:** works now. It opens WhatsApp to the configured number with a prefilled message ("I would like to ask about availability...").
- **Call-back form:** it currently only confirms on screen and **sends nothing**. To receive submissions, connect a form service (Netlify Forms or Formspree) where the comment in `js/app.js` says so.
- While `whatsappNumber` equals `placeholderNumber`, WhatsApp buttons show a "call us" message instead of opening WhatsApp.

## Deploying
Free static hosting from this repository: Netlify, Vercel or Cloudflare Pages. Connect the GitHub repo, leave the build command empty and set the publish directory to `/`. Every push to `main` then redeploys.

After each deploy, check on a real phone over mobile data: both themes, all four views, the WhatsApp button, the map and "Get directions".

## Git workflow
- Work on `main`. Make small, single-purpose commits and push each one.
- Commit message style: short, present tense, saying what changed (for example `Restructure house rules`).
- Do not commit scratch files (`*.old*`, `*.tmp`). Check `git status` before committing.
- Keep `CHANGELOG.md` and `brand/BRAND-KIT.md` in step with content or design changes.

## Open items
- [ ] Real photos and short videos from the owner (promised), then add to `assets/img/` and `mediaAssets`
- [ ] Viewing days (only the hours 15:00 to 17:00 are known)
- [ ] Connect the call-back form to Netlify Forms or Formspree
- [ ] Confirm the map pin matches the property, or replace it with the official embed
- [ ] Confirm the owner is happy for both numbers and the Gmail address to be public
- [ ] Decide on a custom domain (a free host address is fine for now)
- [ ] Optional: analytics (Cloudflare Web Analytics or Plausible) and a Google Business Profile check
