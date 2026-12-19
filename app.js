/* Pebble (Golf Course Villa) · Digital Guidebook · Sand and Stay */
(function () {
  "use strict";
  const D = window.PEBBLE;
  const CATS = Object.fromEntries(D.categories.map(c => [c.id, c]));
  const SPOTS = Object.fromEntries(D.spots.map(s => [s.id, s]));

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const telHref = p => "tel:" + String(p).replace(/[^\d+]/g, "");
  const dest = s => encodeURIComponent((s.name ? s.name + ", " : "") + s.address).replace(/%20/g, "+");
  const ORIGIN = "3322 Pebble Beach Dr, Lake Worth, FL 33467";
  const gmaps = s => "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(ORIGIN).replace(/%20/g, "+") + "&destination=" + encodeURIComponent(s.address);
  const amaps = s => "https://maps.apple.com/?daddr=" + encodeURIComponent(s.address);

  const I = {
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    car: '<svg viewBox="0 0 24 24"><path d="M5 16V12l1.6-4.2A2 2 0 0 1 8.5 6.5h7a2 2 0 0 1 1.9 1.3L19 12v4"/><path d="M3.5 12h17V17h-17z"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/></svg>',
    nav: '<svg viewBox="0 0 24 24"><path d="M3 11 21 3l-8 18-2-8z"/></svg>',
    key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="14" r="4"/><path d="M11 11.5 20 3M16 7l3 3M14 9l2 2"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    wifi: '<svg viewBox="0 0 24 24"><path d="M3 9.5a13 13 0 0 1 18 0M6 12.8a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r=".8"/></svg>',
    pool: '<svg viewBox="0 0 24 24"><path d="M3 17c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0"/><path d="M3 20.5c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0"/><path d="M8 15V5.5A1.5 1.5 0 0 1 9.5 4M16 15V5.5A1.5 1.5 0 0 0 14.5 4M8 8h8M8 11.5h8"/></svg>',
    grill: '<svg viewBox="0 0 24 24"><path d="M4 8h16a8 8 0 0 1-16 0z"/><path d="M8 15.5 6 21M16 15.5 18 21M12 3v2.5"/></svg>',
    kitchen: '<svg viewBox="0 0 24 24"><path d="M6 3v7a2 2 0 0 0 4 0V3M8 10v11"/><path d="M16 3c-1.5 1.5-2 3.5-2 6 0 1.5.8 2.5 2 2.5V21"/></svg>',
    tv: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',
    rules: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8"/><circle cx="12" cy="17" r=".6"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M4 6.5 9 4.5l6 2 5-2v13l-5 2-6-2-5 2z"/><path d="M9 4.5v13M15 6.5v13"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></svg>',
    flag: '<svg viewBox="0 0 24 24"><path d="M6 21V4"/><path d="M6 4h11l-2.5 4L17 12H6"/></svg>',
    cross: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>'
  };
  document.querySelectorAll("[data-ico]").forEach(el => { const k = el.getAttribute("data-ico"); if (I[k]) el.innerHTML = I[k]; });

  /* ---------------- Map ---------------- */
  const map = L.map("leaflet", { zoomControl: false, attributionControl: true, scrollWheelZoom: false, tap: true });
  const esri = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
    attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, USGS', maxZoom: 19
  });
  const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom: 19
  });
  esri.addTo(map);
  L.control.zoom({ position: "bottomleft" }).addTo(map);
  let tileErr = 0;
  esri.on("tileerror", () => { if (++tileErr > 3 && map.hasLayer(esri)) { map.removeLayer(esri); osm.addTo(map); } });

  const homeIcon = L.divIcon({
    className: "", iconSize: [40, 40], iconAnchor: [20, 20], popupAnchor: [0, -22],
    html: '<div class="home-pin" title="Golf Course Villa"><svg viewBox="0 0 24 24"><path d="M12 3 3 10.5h2.2V20h5.3v-5.5h3V20h5.3v-9.5H21z"/></svg></div>'
  });
  const homeMarker = L.marker([D.home.lat, D.home.lng], { icon: homeIcon, zIndexOffset: -500, title: "Golf Course Villa" }).addTo(map);
  homeMarker.bindPopup('<div class="pop-cat">Your home</div><div class="pop-name">Golf Course Villa</div><div class="pop-sub">' + esc(D.home.address) + '</div>');

  const CAT_GLYPH = {
    golf: I.flag, emergency: I.cross
  };
  function pinIcon(s, selected) {
    const c = CATS[s.cat];
    let inner;
    if (s.cat === "groceries") inner = "<span>" + s.order + "</span>";
    else if (CAT_GLYPH[s.cat]) inner = CAT_GLYPH[s.cat];
    else inner = "<span></span>";
    return L.divIcon({
      className: "", iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -30],
      html: '<div class="pin' + (selected ? " sel" : "") + '" style="--c:' + c.color + '">' + inner + "</div>"
    });
  }
  const markers = {};
  const layer = L.layerGroup().addTo(map);
  D.spots.forEach(s => {
    const m = L.marker([s.lat, s.lng], { icon: pinIcon(s, false), title: s.name });
    m.bindPopup(() => '<div style="--c:' + CATS[s.cat].color + '"><div class="pop-cat">' + esc(CATS[s.cat].label) + '</div><div class="pop-name">' + esc(s.name) + (s.price ? ' <small>' + esc(s.price) + "</small>" : "") + '</div><div class="pop-sub">' + esc(s.drive ? "Drive: " + s.drive : s.address) + '</div>' + (s.feesShort ? '<div class="pop-fees">' + esc(s.feesShort) + "</div>" : "") + '<div class="pop-actions"><a class="pop-btn" href="#spot-' + s.id + '" data-goto="' + s.id + '">View details</a><a class="pop-btn pop-dir" href="' + gmaps(s) + '" target="_blank" rel="noopener">Google Maps Directions</a></div></div>', { autoPanPaddingTopLeft: [8, 8], autoPanPaddingBottomRight: [8, 8] });
    m.on("click", () => highlightCard(s.id, false));
    markers[s.id] = m;
  });

  /* ---------------- Filters + list ---------------- */
  const filtersEl = document.getElementById("filters");
  const listEl = document.getElementById("spotList");
  const countEl = document.getElementById("listCount");
  const emgPanel = document.getElementById("emergencyPanel");
  let current = "all";

  const allPill = [{ id: "all", label: "All", color: "#A68952" }].concat(D.categories);
  filtersEl.innerHTML = allPill.map(c => '<button class="pill' + (c.id === "all" ? " active" : "") + '" role="tab" type="button" data-cat="' + c.id + '" aria-selected="' + (c.id === "all") + '" style="--c:' + c.color + '"><i></i>' + esc(c.label) + "</button>").join("");

  function visibleSpots(cat) {
    let arr = cat === "all" ? D.spots.slice() : D.spots.filter(s => s.cat === cat);
    return arr;
  }

  function cardHTML(s, showCat) {
    const c = CATS[s.cat];
    const badges = [];
    if (s.badge) badges.push('<span class="badge gold">' + esc(s.badge) + "</span>");
    if (s.tag) badges.push('<span class="badge sage">' + esc(s.tag) + "</span>");
    if (showCat) badges.push('<span class="badge cat" style="--c:' + c.color + '">' + esc(c.short) + "</span>");
    return '<article class="spot' + (s.badge ? " closest" : "") + '" id="spot-' + s.id + '" data-id="' + s.id + '" style="--c:' + c.color + '">' +
      '<div class="spot-top">' +
        (s.cat === "groceries" ? '<span class="spot-num" aria-hidden="true">' + s.order + "</span>" : "") +
        '<div class="spot-title"><h3>' + esc(s.name) + (s.price ? '<span class="price">' + esc(s.price) + "</span>" : "") + "</h3>" +
        (badges.length ? '<div class="badges">' + badges.join("") + "</div>" : "") + "</div>" +
      "</div>" +
      (s.desc ? '<p class="spot-desc">' + esc(s.desc) + "</p>" : "") +
      (s.fees ? '<div class="spot-fees"><div class="fees-title">' + esc(s.fees.title) + "</div>" + s.fees.lines.map(l => "<p>" + esc(l) + "</p>").join("") + (s.fees.note ? '<p class="fees-note">' + esc(s.fees.note) + (s.fees.link ? ' <a href="' + esc(s.fees.link) + '" target="_blank" rel="noopener">' + esc(s.fees.linkLabel || "Booking") + "</a>" : "") + "</p>" : "") + "</div>" : "") +
      '<div class="spot-meta">' +
        '<div class="row">' + I.pin + "<span>" + esc(s.address) + "</span></div>" +
        (s.phone ? '<div class="row">' + I.phone + '<span>' + (s.phoneLabel ? '<span class="lbl">' + esc(s.phoneLabel) + ": </span>" : "") + '<a href="' + telHref(s.phone) + '">' + esc(s.phone) + "</a></span></div>" : "") +
        (s.drive ? '<div class="row">' + I.car + '<span><span class="lbl">Drive: </span>' + esc(s.drive) + "</span></div>" : "") +
      "</div>" +
      '<div class="spot-actions">' +
        (s.phone ? '<a class="primary" href="' + telHref(s.phone) + '">' + I.phone + "Call " + esc(s.phone) + "</a>" : "") +
        '<a href="' + amaps(s) + '" target="_blank" rel="noopener">' + I.nav + "Apple Maps</a>" +
        '<a href="' + gmaps(s) + '" target="_blank" rel="noopener">' + I.nav + "Google Maps Directions</a>" +
      "</div>" +
    "</article>";
  }

  function renderList(cat) {
    const spots = visibleSpots(cat);
    let html = "";
    if (cat === "all") {
      D.categories.forEach(c => {
        const group = spots.filter(s => s.cat === c.id);
        if (!group.length) return;
        html += '<h3 class="group-label">' + esc(c.label) + "</h3>";
        let lastGroup = null;
        group.forEach(s => {
          if (s.group && s.group !== lastGroup && c.id !== "groceries") { html += '<div class="subgroup" style="font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#66707C;font-weight:700;margin:12px 4px 8px">' + esc(s.group) + "</div>"; lastGroup = s.group; }
          html += cardHTML(s, false);
        });
      });
    } else {
      let lastGroup = null;
      spots.forEach(s => {
        if (s.group && s.group !== lastGroup) { html += '<h3 class="group-label">' + esc(s.group) + "</h3>"; lastGroup = s.group; }
        html += cardHTML(s, false);
      });
    }
    if (cat === "coffee") {
      html += '<p class="spot-desc" style="margin:4px 4px 12px;font-style:italic">Also lovely for coffee and pastries: Anna Bakes &amp; Cumbres Coffee Roasters and Delicias Cuban Bakery, listed under Dining &amp; Breakfast.</p>';
    }
    listEl.innerHTML = html;
    const label = cat === "all" ? "All places" : CATS[cat].label;
    countEl.textContent = spots.length + " places · " + label;
    emgPanel.hidden = cat !== "emergency";
  }

  function fitVisible() {
    const pts = [[D.home.lat, D.home.lng]].concat(visibleSpots(current).map(s => [s.lat, s.lng]));
    map.fitBounds(L.latLngBounds(pts), { padding: [34, 34], maxZoom: 15, animate: false });
  }

  function showMarkers() {
    layer.clearLayers();
    visibleSpots(current).forEach(s => layer.addLayer(markers[s.id]));
  }

  function setFilter(cat, opts) {
    opts = opts || {};
    current = cat;
    filtersEl.querySelectorAll(".pill").forEach(p => {
      const on = p.dataset.cat === cat;
      p.classList.toggle("active", on);
      p.setAttribute("aria-selected", String(on));
      if (on && opts.scrollPill !== false) p.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    });
    renderList(cat);
    showMarkers();
    map.invalidateSize();
    fitVisible();
  }

  filtersEl.addEventListener("click", e => {
    const b = e.target.closest(".pill");
    if (b) setFilter(b.dataset.cat);
  });
  document.getElementById("mapReset").addEventListener("click", fitVisible);

  function highlightCard(id, scroll) {
    document.querySelectorAll(".spot.highlight").forEach(el => el.classList.remove("highlight"));
    const card = document.getElementById("spot-" + id);
    if (card) {
      card.classList.add("highlight");
      if (scroll) card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function focusSpot(id) {
    const s = SPOTS[id];
    if (!s) return;
    if (current !== "all" && current !== s.cat) setFilter(s.cat);
    else if (!document.getElementById("spot-" + id)) setFilter(current);
    scrollToEl(document.getElementById("map"));
    setTimeout(() => {
      map.setView([s.lat, s.lng], 15, { animate: true });
      markers[s.id].openPopup();
      highlightCard(id, true);
    }, 350);
  }

  document.addEventListener("click", e => {
    const g = e.target.closest("[data-goto]");
    if (g) { e.preventDefault(); highlightCard(g.getAttribute("data-goto"), true); map.closePopup(); return; }
    const f = e.target.closest("[data-focus]");
    if (f) { e.preventDefault(); focusSpot(f.getAttribute("data-focus")); }
  });

  /* ---------------- Plan My Day ---------------- */
  const planList = document.getElementById("planList");
  planList.innerHTML = D.plans.map(p =>
    '<article class="plan ' + p.tone + '" id="plan-' + p.id + '">' +
      '<div class="plan-head"><div class="plan-kicker">' + esc(p.kicker) + "</div><h3>" + esc(p.title) + '</h3><p class="plan-blurb">' + esc(p.blurb) + "</p></div>" +
      '<ol class="plan-stops">' + p.stops.map(st => {
        const s = st.spot ? SPOTS[st.spot] : null;
        return '<li class="stop"><span class="stop-dot' + (st.home ? " home" : "") + '"></span><div>' +
          '<div class="stop-time">' + esc(st.time) + "</div>" +
          '<div class="stop-text">' + esc(st.text) + "</div>" +
          (s ? '<a class="stop-link" href="#map" data-focus="' + s.id + '">' + I.pin.replace("<svg", '<svg style="width:13px;height:13px;fill:none;stroke:#A68952;stroke-width:1.8"') + esc(s.name) + (s.drive ? " · " + esc(s.drive) : "") + "</a>" : (st.home ? '<span class="stop-link">Golf Course Villa</span>' : "")) +
        "</div></li>";
      }).join("") + "</ol>" +
      (p.note ? '<p class="plan-note">' + esc(p.note) + "</p>" : "") +
    "</article>"
  ).join("");

  /* ---------------- Navigation ---------------- */
  function topOffset() {
    const tb = document.getElementById("topbar");
    return tb.getBoundingClientRect().height + 4;
  }
  function scrollToEl(el) {
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - topOffset();
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }
  document.querySelectorAll("[data-jump]").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      const target = a.getAttribute("data-jump");
      const filter = a.getAttribute("data-filter");
      if (target === "map") {
        setFilter(filter || (a.closest(".bottomnav") ? current : "all"), { scrollPill: true });
        if (filter) scrollToEl(document.getElementById("map"));
        else scrollToEl(document.getElementById("map"));
      } else if (target === "contact") {
        scrollToEl(document.getElementById("contact"));
      } else {
        scrollToEl(document.getElementById(target));
      }
    });
  });

  // Active state highlighting on scroll
  const sections = [
    { id: "map", key: "map" }, { id: "house", key: "house" }, { id: "plans", key: "plans" }, { id: "contact", key: "contact" }
  ];
  function updateActive() {
    const y = window.scrollY + topOffset() + 40;
    let active = null, best = -1;
    sections.forEach(s => { const el = document.getElementById(s.id); if (!el) return; const t = el.getBoundingClientRect().top + window.scrollY; if (t <= y && t >= best) { best = t; active = s.key; } });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = "plans";
    document.querySelectorAll(".bottomnav a").forEach(a => a.classList.toggle("active", a.getAttribute("data-jump") === active));
    const jumpKey = active === "contact" ? "house" : active;
    document.querySelectorAll(".jump a").forEach(a => a.classList.toggle("active", !a.hasAttribute("data-filter") && a.getAttribute("data-jump") === jumpKey));
  }
  window.addEventListener("scroll", updateActive, { passive: true });

  // Measure topbar for sticky offsets
  function measure() {
    const h = document.getElementById("topbar").getBoundingClientRect().height - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat")) || 0);
    document.documentElement.style.setProperty("--topbar-h", Math.round(h) + "px");
  }
  window.addEventListener("resize", () => { measure(); map.invalidateSize(); });

  measure();
  setFilter("all", { scrollPill: false });
  updateActive();
  window.PEBBLE_APP = { map, markers, setFilter, getFilter: () => current };
})();
