/* Shared header, footer, scroll reveal and the demo request store. */
(function () {
  const S = window.SITE;
  const page = document.body.dataset.page || "";

  const logoSvg =
    '<svg class="logo-mark" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="none" stroke="#d8b98f" stroke-width="2"/><path d="M24.5 6.5l3 6.5-7 .5" fill="none" stroke="#d8b98f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const links = [
    ["experiments", "experiments.html", "Experiments"],
    ["samples", "samples.html", "Gear Library"],
    ["how", "how-it-works.html", "How It Works"],
    ["requests", "my-requests.html", "My Requests"],
    ["about", "about.html", "About"],
  ];

  const header = document.createElement("header");
  header.className = "nav";
  header.innerHTML =
    '<div class="container nav-inner">' +
    '<a class="logo" href="index.html">' + logoSvg + "<span>" + S.brand + "</span></a>" +
    '<nav class="nav-links" aria-label="Main">' +
    links.map(([k, h, t]) => '<a href="' + h + '"' + (k === page ? ' aria-current="page"' : "") + ">" + t + "</a>").join("") +
    "</nav>" +
    '<a class="btn btn-primary" href="request.html">Start a request</a>' +
    '<button class="nav-toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>' +
    "</div>";
  document.body.prepend(header);
  const toggle = header.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML =
    '<div class="container">' +
    '<div class="footer-grid">' +
    "<div><h4>" + S.brand + "</h4><p>" + S.tagline + "</p></div>" +
    '<div><h4>Explore</h4><a href="experiments.html">Experiments</a><a href="samples.html">Gear Library</a><a href="how-it-works.html">How It Works</a></div>' +
    '<div><h4>Your requests</h4><a href="request.html">Start a request</a><a href="my-requests.html">My Requests</a><a href="staff.html">Staff view</a></div>' +
    '<div><h4>Company</h4><a href="about.html">About</a><a href="mailto:' + S.email + '">Contact</a><a href="credits.html">Photo credits</a></div>' +
    "</div>" +
    '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " " + S.brand + ". A student project for demonstration.</span><span>Requests on this site are simulated and stored only in your browser.</span></div>" +
    "</div>";
  document.body.append(footer);

  // Floating quick actions on the right edge
  const dock = document.createElement("div");
  dock.className = "dock";
  dock.innerHTML =
    (page === "request" ? "" :
    '<a href="request.html" aria-label="Start a request"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg><span>Request</span></a>') +
    '<a href="mailto:' + S.email + '" aria-label="Email us"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3.5 6l8.5 7 8.5-7"/></svg><span>Contact</span></a>';
  document.body.append(dock);

  // Background glows (decoration only)
  const glow = document.createElement("div");
  glow.className = "bg-glow";
  glow.setAttribute("aria-hidden", "true");
  glow.innerHTML = "<span></span><span></span><span></span>";
  document.body.prepend(glow);

  // Cursor spotlight on cards
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest && e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });

  // Count-up numbers: <span data-count="12" data-suffix="%">
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const counters = "IntersectionObserver" in window && !reduce
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          counters.unobserve(e.target);
          const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
          const t0 = performance.now(), dur = 1200;
          const step = (t) => {
            const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
            el.textContent = v + suf;
            if (p < 1) requestAnimationFrame(step);
          };
          el.textContent = "0" + suf;
          requestAnimationFrame(step);
        });
      }, { threshold: 0.6 })
    : null;
  if (counters) document.querySelectorAll("[data-count]").forEach((el) => counters.observe(el));

  document.querySelectorAll("[data-brand]").forEach((el) => (el.textContent = S.brand));
  document.title = document.title.replace("{brand}", S.brand);

  // Scroll reveal
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : null;
  window.observeReveal = function (root) {
    (root || document).querySelectorAll(".reveal:not(.is-visible)").forEach((el, i) => {
      el.style.transitionDelay = (el.dataset.delay || 0) + "ms";
      if (io) io.observe(el); else el.classList.add("is-visible");
    });
  };
  window.observeReveal();

  // Toast
  window.toast = function (msg) {
    let t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      t.setAttribute("role", "status");
      document.body.append(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2600);
  };

  window.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  };
})();

/* Demo store: requests live in localStorage so the site works with no server. */
window.Store = (function () {
  const KEY = "demo-requests-v3";
  const seed = [
    {
      id: "REQ-1027",
      type: "borrow",
      gearId: "black-box",
      title: "Black Box (BX-01)",
      qty: 1,
      course: "photosynthesis",
      name: "Demo Team A",
      school: "Demo High School",
      email: "team-a@example.com",
      details: "Floating leaf disk experiment. Need the box with a lamp opening in the lid.",
      needBy: "2026-12-20",
      returnBy: "2027-01-17",
      status: "in-use",
      created: "2026-12-01",
      demo: true,
    },
    {
      id: "REQ-1029",
      type: "borrow",
      gearId: "beaker",
      title: "Glass Beaker, 100 mL (GL-01)",
      qty: 6,
      course: "bubbles",
      name: "Demo Team C",
      school: "Demo High School",
      email: "team-c@example.com",
      details: "Mixing three bubble solution recipes, two beakers each.",
      needBy: "2026-12-18",
      returnBy: "2027-01-15",
      status: "ready",
      created: "2026-12-08",
      demo: true,
    },
    {
      id: "REQ-1031",
      type: "custom",
      gearId: "",
      title: "Custom: Pendulum release clamp",
      qty: 1,
      course: "other",
      name: "Demo Team B",
      school: "Demo High School",
      email: "team-b@example.com",
      details: "We need a clamp that releases a pendulum at exactly the same angle every time.",
      needBy: "2027-01-05",
      returnBy: "2027-02-02",
      status: "building",
      created: "2026-12-10",
      demo: true,
    },
  ];
  function all() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    save(seed);
    return seed.slice();
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  function add(req) {
    const list = all();
    const max = list.reduce((m, r) => Math.max(m, parseInt(r.id.split("-")[1], 10) || 0), 1040);
    req.id = "REQ-" + (max + 1);
    req.status = "submitted";
    req.created = new Date().toISOString().slice(0, 10);
    list.unshift(req);
    save(list);
    return req;
  }
  function update(id, patch) {
    const list = all().map((r) => (r.id === id ? Object.assign({}, r, patch) : r));
    save(list);
  }
  function reset() {
    localStorage.removeItem(KEY);
    return all();
  }
  return { all, add, update, reset };
})();

/* Gear helpers: prices, stock and availability (stock minus items reserved or out on loan). */
window.Gear = (function () {
  const OUT = ["ready", "in-use"];
  const all = () => SAMPLES.map((g) => Object.assign({ kind: "custom" }, g)).concat(LAB.map((g) => Object.assign({ kind: "lab", status: "Available" }, g)));
  const find = (id) => all().find((g) => g.id === id);
  function onLoan(id) {
    return Store.all().filter((r) => r.gearId === id && OUT.includes(r.status)).reduce((n, r) => n + (+r.qty || 1), 0);
  }
  function available(id) {
    const g = find(id);
    return g ? Math.max(0, g.stock - onLoan(id)) : 0;
  }
  const price = (n) => SITE.currency + n;
  const perUnit = (g) => price(g.price) + " / " + SITE.priceUnit;
  function weeks(from, to) {
    if (!from || !to) return 0;
    return Math.max(1, Math.ceil((new Date(to) - new Date(from)) / 864e5 / 7));
  }
  function cost(r) {
    const g = find(r.gearId);
    if (!g) return null;
    return g.price * (+r.qty || 1) * weeks(r.needBy, r.returnBy);
  }
  function stockLabel(g) {
    if (g.stock === 0) return { text: "Not yet available", cls: "proto" };
    const a = available(g.id);
    if (a === 0) return { text: "Out of stock", cls: "out" };
    return { text: a + " of " + g.stock + " available", cls: a <= Math.max(1, Math.floor(g.stock * 0.2)) ? "low" : "ok" };
  }
  return { all, find, onLoan, available, price, perUnit, weeks, cost, stockLabel };
})();
