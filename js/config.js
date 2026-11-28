/* ===================================================================
   EVERSTAY_CONFIG: the only file you edit to go live.
   =================================================================== */
const EVERSTAY_CONFIG = {
  // WhatsApp number: digits only, international format (Zambia = 260...). No plus sign, spaces or zero.
  // While it equals placeholderNumber, WhatsApp buttons show a preview instead of opening WhatsApp.
  whatsappNumber: "260763300905",
  placeholderNumber: "260970000000",
  whatsappDisplay: "+260763300905",   // shown on the site, matches the number above

  // Phone for calls (Google listing) and the email the owner wants shown.
  phoneDisplay: "+260972917768",
  phoneTel: "+260972917768",
  email: "mwibamwenda@gmail.com",

  // Per unit price text. Keys must match UNITS below.
  unitPrices: {
    bedsitter: "K2,000/month",
    twoRoom: "K3,500/month",
    threeRoom: "K5,500/month"
  },

  // Visitors must not see availability. Keep showAvailability false so no per-unit status appears.
  // Set true later only if the owner wants live "Available Soon" / "Available Now" badges.
  // Status values: "enquire" (neutral, default) | "soon" | "now"
  showAvailability: false,
  enquiryLabel: "Now taking enquiries",
  unitStatuses: { bedsitter: "enquire", twoRoom: "enquire", threeRoom: "enquire" },
  statusLabels: {
    enquire: "Now taking enquiries",
    soon: "Available Soon",
    now: "Available Now"
  },
  headlinePriceRange: "K2,000 – K5,500/mo",

  // Terms shown on the Units page.
  terms: {
    upfront: "1 month rent + 1 month deposit",
    included: ["Water", "Security and dogs", "Yard cleaning"],
    electricity: "Each unit has its own prepaid ZESCO meter",
    viewing: "15:00 to 17:00, message first to book"
  },

  // "Get directions" button: the Google Maps share link.
  directionsUrl: "https://maps.app.goo.gl/FfkXdFco8gQMXpTW7",

  // Embedded map on the Location page: a pin at the Everstay coordinates (-15.289058, 28.284476).
  // No Google embed code needed. A share link (maps.app.goo.gl) cannot go here, Google blocks it in a frame.
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=-15.289058,28.284476&z=17&output=embed",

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
  { key: "bedsitter", name: "Bedsitter", count: "4 units", layout: "One room", bath: "Self-contained", max: "2 people",
    features: ["Unfurnished", "Tiled floor", "Ceiling board", "Kitchen sink"] },
  { key: "twoRoom", name: "2-Roomed Apartment", count: "3 units", layout: "Living room and 1 bedroom", bath: "Toilet inside the unit", max: "4 people",
    features: ["Unfurnished", "Tiled interior", "Ceiling board", "Bedroom shelves", "Kitchen sink"] },
  { key: "threeRoom", name: "3-Roomed Apartment", count: "2 units", layout: "Living room and 2 bedrooms", bath: "1 self-contained master room plus a normal bathroom", max: "7 people",
    features: ["Unfurnished", "Tiled interior", "Ceiling board", "Bedroom shelves", "Kitchen sink"] }
];
