/* Everstay Apartments: app logic. Settings live in js/config.js, not here. */
(function () {
  "use strict";
  const C = EVERSTAY_CONFIG;
  const $ = (s, e = document) => e.querySelector(s);
  const $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const esc = t => String(t).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const waReady = () => C.whatsappNumber && C.whatsappNumber !== C.placeholderNumber;
  const badge = (s, id) => C.showAvailability
    ? `<span class="badge"${id ? ` id="${id}"` : ""} data-s="${s}">${esc(C.statusLabels[s])}</span>`
    : (id ? `<span class="badge" id="${id}" data-s="enquire">${esc(C.enquiryLabel)}</span>` : "");
  const best = () => { const v = Object.values(C.unitStatuses); return v.includes("now") ? "now" : v.includes("soon") ? "soon" : "enquire"; };
  const uName = k => (UNITS.find(u => u.key === k) || { name: "any unit type" }).name;
  const icon = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const photo = k => {
    const m = C.mediaAssets[k];
    return m.src ? `<img src="${esc(m.src)}" alt="${esc(m.label.replace(/^Photo: /, ""))}" loading="lazy">` : esc(m.label);
  };

  /* ---------- Theme (light default, saved choice) ---------- */
  const root = document.documentElement, themeBtn = $("#themeBtn");
  function setTheme(t, save) {
    root.dataset.theme = t;
    themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    themeBtn.setAttribute("aria-pressed", String(t === "dark"));
    $("meta[name=theme-color]").setAttribute("content", t === "dark" ? "#0f1d19" : "#ffffff");
    if (save) { try { localStorage.setItem("everstay-theme", t); } catch (e) {} }
  }
  themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));
  setTheme(root.dataset.theme || "light", false);

  /* ---------- Static fills ---------- */
  $("#heroBadge").outerHTML = badge(best(), "heroBadge");
  $("#priceRange").textContent = C.headlinePriceRange;
  if (C.mediaAssets.hero.src) $("#heroSlot").innerHTML = `<div class="ph" style="aspect-ratio:4/3">${photo("hero")}</div>`;
  $("#dirBtn").href = C.directionsUrl;
  $$("[data-email]").forEach(a => { a.href = "mailto:" + C.email; a.textContent = C.email; });
  $$("[data-wadisp]").forEach(a => a.textContent = C.whatsappDisplay);
  $$("[data-call]").forEach(a => { a.href = "tel:" + C.phoneTel; if (!a.classList.contains("btn")) a.textContent = C.phoneDisplay; });

  const T = C.terms;
  $("#terms").innerHTML = [
    ["home", "To move in", T.upfront],
    ["drop", "Included in rent", T.included.join(", ")],
    ["bolt", "Electricity", T.electricity],
    ["clock", "Viewings", T.viewing]
  ].map(([i, h, t]) => `<div>${icon(i)}<p style="margin:0"><b>${esc(h)}</b><span>${esc(t)}</span></p></div>`).join("");

  /* Unit counts are kept in config.js for the record but are not shown to visitors. */
  $("#snap").innerHTML = UNITS.map(u =>
    `<a class="home" href="#units">${badge(C.unitStatuses[u.key])}
      <h3>${u.name}</h3><div class="amt">${esc(C.unitPrices[u.key])}</div>
      <p>${esc(u.layout)}. ${esc(u.bath)}.</p><span class="go">See details</span></a>`).join("");

  $("#unitList").innerHTML = UNITS.map(u =>
    `<article class="unit"><div class="ph">${photo(u.key)}</div><div>
      ${badge(C.unitStatuses[u.key])}
      <h3 style="margin-top:10px">${u.name}</h3>
      <p class="amt">${esc(C.unitPrices[u.key])}</p>
      <div class="specs">
        <div><small>Layout</small>${esc(u.layout)}</div><div><small>Maximum</small>${esc(u.max)}</div>
        <div class="wide"><small>Bathroom</small>${esc(u.bath)}</div>
      </div>
      <ul class="chips">${u.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <button class="btn block" data-pick="${u.key}">Enquire About This Unit</button></div></article>`).join("");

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
  const waText = () => `Hello, I would like to ask about availability at Everstay Apartments.\nUnit: ${uName($("#waUnit").value)}\nMove-in: ${$("#waMonth").value}\nPlease let me know what is available. Thank you.`;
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
      w.textContent = `WhatsApp is not connected yet. For now, please call ${C.phoneDisplay}.`;
    }
  });
  $$("[data-wa=question]").forEach(a => a.addEventListener("click", e => {
    if (!waReady()) { e.preventDefault(); alert(`WhatsApp is not connected yet. Please call ${C.phoneDisplay}.`); }
  }));
  $("#unitList").addEventListener("click", e => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    $("#waUnit").value = $("#cbUnit").value = b.dataset.pick;
    refresh(); location.hash = "enquire";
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
    m.textContent = `Thank you, ${n}. We will contact you on ${p} about a ${uName($("#cbUnit").value)}.`;
    /* To receive these by email, POST {name, phone, unit, month} to a free form service
       (for example Formspree or Netlify Forms) here. Until then this only confirms on screen. */
    e.target.reset();
  });

  /* ---------- Hash router (4 views) ---------- */
  const V = ["home", "units", "location", "enquire"];
  function route() {
    const id = V.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
    $$(".view").forEach(v => v.classList.toggle("on", v.id === id));
    $$(".dnav a, .mnav a").forEach(a => {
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
