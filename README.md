# Everstay Apartments website

Static site: plain HTML, CSS and JavaScript. No build step, no dependencies.

## Files
- `index.html`: page structure and the four views (Home, Units, Location, Waitlist)
- `css/styles.css`: theme and layout (colours are in `:root` at the top)
- `js/config.js`: **the only file to edit to go live** (WhatsApp number, prices, statuses, map, photos)
- `js/app.js`: logic, no settings inside
- `assets/img/`: put real photos here, then reference them in `mediaAssets` in `config.js`

## Preview locally
Open `index.html` in a browser, or run `npx serve` in this folder.

## Still needed from the owner
- Real WhatsApp number (`whatsappNumber`)
- Prices for the 2-roomed (and confirm the others), deposit terms
- Google Maps embed link and exact listing link (`googleMapsEmbedUrl`, `directionsUrl`)
- Photos and short videos
- Confirm `097 2917768` is the number to show for calls

## Marking a unit available
In `js/config.js`, change a status in `unitStatuses` to `"soon"` or `"now"`.

## Deploy (free)
Netlify, Vercel or Cloudflare Pages: connect this repo, no build command, publish directory `/`.
