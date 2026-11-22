/* ===================================================================
   EVERSTAY_CONFIG: the only file you edit to go live.
   =================================================================== */
const EVERSTAY_CONFIG = {
  // WhatsApp number: digits only, international format (Zambia = 260...).
  // While it equals placeholderNumber, WhatsApp buttons show a preview instead of opening WhatsApp.
  whatsappNumber: "260970000000",
  placeholderNumber: "260970000000",

  // Phone shown for calls (from the Google listing). Confirm with the owner.
  phoneDisplay: "097 2917768",
  phoneTel: "+260972917768",

  // Per unit price text. Edit freely. Keys must match UNITS below.
  unitPrices: {
    bedsitter: "From K1,200/month",
    twoRoom: "[K2,200 – K2,800/month]",   // placeholder: replace with the real price
    threeRoom: "Up to K4,000/month"
  },

  // Status per unit: "occupied" | "soon" | "now"
  unitStatuses: { bedsitter: "occupied", twoRoom: "occupied", threeRoom: "occupied" },
  statusLabels: {
    occupied: "Occupied — Join Waitlist",
    soon: "Available Soon",
    now: "Available Now"
  },
  headlinePriceRange: "K1,200 – K4,000/mo",

  // Google rating line on the Home page. Set show:false to hide it.
  googleRating: { show: true, score: "5.0", count: 2 },

  // "Get directions" button. Replace with the exact listing link when the owner shares it.
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Everstay+Apartments+9+Miles+Lusaka",

  // Paste the src from Google Maps > Share > Embed a map. Empty keeps the placeholder box.
  googleMapsEmbedUrl: "",

  // Photo slots. Put an image path (e.g. "assets/img/hero.jpg") in src to replace a placeholder.
  mediaAssets: {
    hero:      { src: "", label: "Photo: front of building and gate" },
    bedsitter: { src: "", label: "Photo: bedsitter interior" },
    twoRoom:   { src: "", label: "Photo: 2-roomed living room" },
    threeRoom: { src: "", label: "Photo: 3-roomed and master room" },
    compound:  { src: "", label: "Photo: compound, fence and parking" }
  }
};

/* Unit content. Prices and statuses above are merged in automatically. */
const UNITS = [
  { key: "bedsitter", name: "Bedsitter", count: "",
    features: ["Unfurnished", "Self-contained", "Tiled floor", "Ceiling board", "Bedroom shelves", "Kitchen sink"] },
  { key: "twoRoom", name: "2-Roomed Apartment", count: "3 units",
    features: ["Living room and 1 bedroom", "Toilet inside the unit", "Tiled interior", "Ceiling board", "Bedroom shelves", "Kitchen sink"] },
  { key: "threeRoom", name: "3-Roomed Apartment", count: "2 units",
    features: ["Living room and 2 bedrooms", "1 self-contained master room", "Plus a normal bathroom", "Tiled interior", "Ceiling board", "Bedroom shelves", "Kitchen sink"] }
];
