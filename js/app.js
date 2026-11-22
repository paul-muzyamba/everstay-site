/* Everstay Apartments: app logic. Settings live in js/config.js, not here. */
(function () {
  "use strict";
  const C = EVERSTAY_CONFIG;
  const $ = (s, e = document) => e.querySelector(s);
  const $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const esc = t => String(t).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const waReady = () => C.whatsappNumber && C.whatsappNumber !== C.placeholderNumber;
  const badge = (s, id) => `<span class="badge"${id ? ` id="${id}"` : ""} data-s="${s}">${esc(C.statusLabels[s])}</span>`;
  const best = () => { const v = Object.values(C.unitStatuses); return v.includes("now") ? "now" : v.includes("soon") ? "soon" : "occupied"; };
  const uName = k => (UNITS.find(u => u.key === k) || { name: "any unit type" }).name;
  const photo = k => {
    const m = C.mediaAssets[k];
    return m.src ? `<img src="${esc(m.src)}" alt="${esc(m.label.replace(/^Photo: /, ""))}" loading="lazy">` : esc(m.label);
  };

  /* ---------- Static fills ---------- */
  $("#heroBadge").outerHTML = badge(best(), "heroBadge");
  $("#priceRange").textContent = C.headlinePriceRange;
  if (C.googleRating.show) {
    $("#rating").innerHTML = `Rated ${esc(C.googleRating.score)} out of 5 on Google (${C.googleRating.count} reviews)`;
  }
  if (C.mediaAssets.hero.src) $("#heroSlot").innerHTML = `<div class="ph" style="aspect-ratio:4/3">${photo("hero")}</div>`;
  $("#dirBtn").href = C.directionsUrl;
  $$("[data-call]").forEach(a => { a.href = "tel:" + C.phoneTel; if (a.tagName === "A" && !a.classList.contains("btn")) a.textContent = C.phoneDisplay; });

  $("#snap").innerHTML = UNITS.map(u =>
    `<a class="row" href="#units"><h3>${u.name}</h3><span class="amt">${esc(C.unitPrices[u.key])}</span>
     <span class="meta">${badge(C.unitStatuses[u.key])}${u.count ? `<span>${u.count}</span>` : ""}</span></a>`).join("");

  $("#unitList").innerHTML = UNITS.map(u =>
    `<article class="unit"><div class="ph">${photo(u.key)}</div><div>
      <h3>${u.name}${u.count ? " (" + u.count + ")" : ""}</h3>
      <p class="amt">${esc(C.unitPrices[u.key])}</p>${badge(C.unitStatuses[u.key])}
      <ul class="chips">${u.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <button class="btn block" data-pick="${u.key}">Join Waitlist for This Unit</button></div></article>`).join("");

  if (C.googleMapsEmbedUrl) {
    $("#mapBox").innerHTML = `<iframe src="${esc(C.googleMapsEmbedUrl)}" title="Map of Everstay Apartments" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  }

  /* ---------- Selects ---------- */
  const uOpts = UNITS.map(u => `<option value="${u.key}">${u.name}</option>`).join("") + `<option value="any">Not sure / any unit</option>`;
  const mOpts = (() => {
    const d = new Date(); d.setDate(1);
    let o = "<option>As soon as possible</option>";
    for (let i = 0; i < 9; i++) { o += `<option>${d.toLocaleString("en-GB", { month: "long", year: "numeric" })}</option>`; d.setMonth(d.getMonth() + 1); }
    return o;
  })();
  ["#waUnit", "#cbUnit"].forEach(s => $(s).innerHTML = uOpts);
  ["#waMonth", "#cbMonth"].forEach(s => $(s).innerHTML = mOpts);

  /* ---------- WhatsApp ---------- */
  const link = t => `https://wa.me/${C.whatsappNumber}?text=${encodeURIComponent(t)}`;
  const waText = () => `Hello, I would like to join the Everstay Apartments priority waiting list.\nUnit: ${uName($("#waUnit").value)}\nMove-in: ${$("#waMonth").value}\nPlease tell me when one is available. Thank you.`;
  function refresh() {
    $("#waPreview").textContent = waText();
    $("#waGo").href = link(waText());
    $$("[data-wa=question]").forEach(a => a.href = link("Hello, I have a question about Everstay Apartments."));
  }
  ["#waUnit", "#waMonth"].forEach(s => $(s).addEventListener("change", refresh));
  $("#waGo").addEventListener("click", e => {
    if (!waReady()) {
      e.preventDefault();
      const w = $("#waWarn");
      w.style.display = "block";
      w.textContent = `WhatsApp is not connected yet. For now, please call ${C.phoneDisplay}. (Owner: set whatsappNumber in js/config.js.)`;
    }
  });
  $$("[data-wa=question]").forEach(a => a.addEventListener("click", e => {
    if (!waReady()) { e.preventDefault(); alert(`WhatsApp is not connected yet. Please call ${C.phoneDisplay}.`); }
  }));
  $("#unitList").addEventListener("click", e => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    $("#waUnit").value = $("#cbUnit").value = b.dataset.pick;
    refresh(); location.hash = "waitlist";
  });

  /* ---------- Callback form ---------- */
  $("#cb").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("#cbName").value.trim(), p = $("#cbPhone").value.trim(), m = $("#cbMsg");
    m.style.display = "block";
    if (n.length < 2 || p.replace(/\D/g, "").length < 9) {
      m.className = "msg err";
      m.textContent = "Please enter your full name and a phone number with at least 9 digits.";
      return;
    }
    m.className = "msg";
    m.textContent = `Thank you, ${n}. You are on the list for a ${uName($("#cbUnit").value)}. The owner will contact you on ${p}.`;
    /* To receive these by email, POST {name, phone, unit, month} to a free form service
       (for example Formspree or Netlify Forms) here. Until then this only confirms on screen. */
    e.target.reset();
  });

  /* ---------- Hash router (4 views) ---------- */
  const V = ["home", "units", "location", "waitlist"];
  function route() {
    const id = V.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
    $$(".view").forEach(v => v.classList.toggle("on", v.id === id));
    $$("nav a").forEach(a => {
      const on = a.hash === "#" + id;
      a.classList.toggle("on", on);
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    scrollTo(0, 0);
    const v = $("#" + id); v.setAttribute("tabindex", "-1"); v.focus({ preventScroll: true });
  }
  addEventListener("hashchange", route);
  refresh(); route();
})();
