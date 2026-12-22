/* Shared header, footer, scroll reveal and the demo request store. */
(function () {
  const S = window.SITE;
  const page = document.body.dataset.page || "";

  // The styled company name, shared by the header and footer. One unbroken word: no spaces between the parts.
  // A logo can go inside .logo, before brandName(); .logo already sets the gap.
  const brandName = () => '<span class="brand-name" translate="no">' + S.brand.replace("tri", "<i>tri</i>") + "</span>";

  const links = [
    ["experiments", "experiments.html", "Experiments"],
    ["samples", "samples.html", "Gear Library"],
    ["loop", "loop.html", "Our Loop"],
    ["how", "how-it-works.html", "How It Works"],
    ["about", "about.html", "About"],
  ];

  // My Requests sits beside the List button; on phones it moves into the menu
  const reqLink = (cls) => '<a class="' + cls + '" href="my-requests.html"' + (page === "requests" ? ' aria-current="page"' : "") + ">My Requests</a>";

  const header = document.createElement("header");
  header.className = "nav";
  header.innerHTML =
    '<div class="container nav-inner">' +
    '<a class="logo" href="index.html" aria-label="' + S.brand + '">' + brandName() + "</a>" +
    '<nav class="nav-links" aria-label="Main">' +
    links.map(([k, h, t]) => '<a href="' + h + '"' + (k === page ? ' aria-current="page"' : "") + ">" + t + "</a>").join("") +
    reqLink("in-menu") +
    "</nav>" +
    reqLink("nav-req") +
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
    '<div><h4 class="footer-brand" aria-label="' + S.brand + '">' + brandName() + "</h4><p>" + S.tagline + "</p></div>" +
    '<div><h4>Explore</h4><a href="experiments.html">Experiments</a><a href="samples.html">Gear Library</a><a href="loop.html">Our Loop</a><a href="how-it-works.html">How It Works</a></div>' +
    '<div><h4>Your requests</h4><a href="request.html">Start a request</a><a href="my-requests.html">My Requests</a><a href="staff.html">Staff view</a></div>' +
    '<div><h4>Company</h4><a href="about.html">About</a><a href="mailto:' + S.email + '">Contact</a><a href="credits.html">Photo credits</a></div>' +
    "</div>" +
    '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " " + S.brand + ". A student project for demonstration.</span><span>Requests on this site are simulated and stored only in your browser.</span></div>" +
    "</div>";
  document.body.append(footer);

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
            const p = Math.min(1, (t - t0) / dur), dec = +el.dataset.decimals || 0, raw = end * (1 - Math.pow(1 - p, 3));
            const v = dec ? raw.toFixed(dec) : Math.round(raw).toLocaleString("en-US");
            el.textContent = (el.dataset.prefix || "") + v + suf;
            if (p < 1) requestAnimationFrame(step);
          };
          el.textContent = (el.dataset.prefix || "") + "0" + suf;
          requestAnimationFrame(step);
        });
      }, { threshold: 0.6 })
    : null;
  if (counters) document.querySelectorAll("[data-count]").forEach((el) => counters.observe(el));

  document.querySelectorAll("[data-brand]").forEach((el) => (el.textContent = S.brand));
  document.title = document.title.replace("{brand}", S.brand);

  // The three ideas behind the name: words live in data.js
  document.querySelectorAll("[data-name-words]").forEach((el) => (el.textContent = S.nameWords.map((w) => w.word + ".").join(" ")));
  // Three cards, one per idea: data-idea-cards="text" (About) or "teams" (home)
  document.querySelectorAll("[data-idea-cards]").forEach((el) => {
    el.innerHTML = S.nameWords
      .map((w, i) => '<div class="card reveal" data-delay="' + i * 80 + '"><div class="step-num">' + w.steps.join(" → ") + "</div><h3>" + w.word + "</h3><p>" + w[el.dataset.ideaCards] + "</p>" + (i < 2 ? '<span class="loop-arrow" aria-hidden="true">→</span>' : "") + "</div>")
      .join("");
  });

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
  const KEY = "demo-requests-v4";
  const seed = [
    {
      id: "REQ-1027",
      type: "borrow",
      gearId: "balance",
      title: "Electronic Balance, 0.01 g (MS-02)",
      items: [{ id: "balance", qty: 1 }],
      qty: 1,
      course: "photosynthesis",
      name: "Demo Team A",
      school: "Demo High School",
      email: "team-a@example.com",
      details: "Floating leaf disk experiment. Weighing baking soda for the bicarbonate solution.",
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
      title: "Glass Beaker, 100 mL + 2 more",
      items: [{ id: "beaker", qty: 6 }, { id: "cylinder", qty: 1 }, { id: "rod", qty: 2 }],
      qty: 9,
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
  // Browsers that saved the older sample request for the Black Box get the current sample, with its status kept
  const refresh = (r) => (r.demo && r.id === "REQ-1027" && r.gearId === "black-box" ? Object.assign({}, seed[0], { status: r.status }) : r);
  function all() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw).map(refresh);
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
  const pass = (g) => (window.PASSPORT || {})[g.id] || { lent: 0, repairs: 0, newPrice: 0, kg: 0 };
  const all = () => SAMPLES.map((g) => Object.assign({ kind: "custom", passport: pass(g) }, g)).concat(LAB.map((g) => Object.assign({ kind: "lab", status: "Available", passport: pass(g) }, g)));
  const find = (id) => all().find((g) => g.id === id);
  // Items in a request. Older requests stored one gearId + qty instead of an items list.
  function items(r) {
    if (Array.isArray(r.items)) return r.items;
    return r.type === "borrow" && r.gearId ? [{ id: r.gearId, qty: +r.qty || 1 }] : [];
  }
  const pieces = (r) => (r.type === "borrow" ? items(r).reduce((n, i) => n + (+i.qty || 0), 0) : +r.qty || 1);
  function onLoan(id) {
    return Store.all().filter((r) => OUT.includes(r.status)).reduce((n, r) => n + items(r).filter((i) => i.id === id).reduce((m, i) => m + (+i.qty || 0), 0), 0);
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
  // Weekly price of a list of {id, qty}
  const perWeek = (list) => list.reduce((n, i) => n + ((find(i.id) || {}).price || 0) * (+i.qty || 0), 0);
  function cost(r) {
    const list = items(r);
    if (!list.length) return null;
    return perWeek(list) * weeks(r.needBy, r.returnBy);
  }
  const summary = (list) => list.map((i) => (find(i.id) || {}).name + " ×" + i.qty).join(", ");
  function stockLabel(g) {
    if (g.stock === 0) return { text: "Not yet available", cls: "proto" };
    const a = available(g.id);
    if (a === 0) return { text: "Out of stock", cls: "out" };
    return { text: a + " of " + g.stock + " available", cls: a < g.stock && a <= Math.max(1, Math.floor(g.stock * 0.2)) ? "low" : "ok" };
  }
  return { all, find, items, pieces, onLoan, available, price, perUnit, weeks, perWeek, cost, summary, stockLabel };
})();

/* Borrow list: gear a team plans to borrow, kept in localStorage until they send a request. */
window.List = (function () {
  const KEY = "borrow-list-v1";
  const read = () => {
    // Drop unknown items and cap saved quantities at the current stock
    try { return (JSON.parse(localStorage.getItem(KEY)) || []).filter((i) => Gear.find(i.id)).map((i) => ({ id: i.id, qty: Math.min(max(i.id), i.qty) })); } catch (e) { return []; }
  };
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
    document.dispatchEvent(new CustomEvent("list:change"));
  }
  const max = (id) => Math.max(1, Gear.find(id).stock || 10);
  function add(id, qty) {
    const list = read(), it = list.find((i) => i.id === id);
    if (it) it.qty = Math.min(max(id), it.qty + (qty || 1));
    else list.push({ id, qty: Math.min(max(id), qty || 1) });
    write(list);
  }
  function set(id, qty) {
    write(read().map((i) => (i.id === id ? { id, qty: Math.max(1, Math.min(max(id), qty)) } : i)));
  }
  const remove = (id) => write(read().filter((i) => i.id !== id));
  const clear = () => write([]);
  const has = (id) => read().some((i) => i.id === id);
  const count = () => read().reduce((n, i) => n + i.qty, 0);
  return { get: read, add, set, remove, clear, has, count, max };
})();

/* Borrow list button in the header and the slide-out panel. */
(function () {
  const nav = document.querySelector(".nav-inner");
  if (!nav) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "list-btn";
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h7M8.5 18h4"/></svg><span class="list-label">List</span><span class="list-count" hidden></span>';
  nav.insertBefore(btn, nav.querySelector(".btn-primary"));

  const drawer = document.createElement("div");
  drawer.className = "drawer";
  drawer.hidden = true;
  drawer.innerHTML =
    '<div class="drawer-backdrop" data-close></div>' +
    '<aside class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drawer-title">' +
    '<div class="drawer-head"><div><p class="eyebrow" style="margin:0 0 6px">Your borrow list</p><h2 id="drawer-title" class="h-md">Gear to borrow</h2></div>' +
    '<button type="button" class="drawer-close" data-close aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<div class="drawer-body"></div>' +
    '<div class="drawer-foot"></div>' +
    "</aside>";
  document.body.append(drawer);
  const body = drawer.querySelector(".drawer-body"), foot = drawer.querySelector(".drawer-foot");

  // Editable rows, shared with the request form
  window.listRows = function (list) {
    return list.map((i) => {
      const g = Gear.find(i.id), a = Gear.available(g.id);
      const note = g.stock === 0 ? '<span class="tag proto">Waitlist</span>' : i.qty > a ? '<span class="tag low">' + a + " free now</span>" : "";
      const thumb = g.image ? '<img src="' + g.image + '" alt="">' : '<span class="li-ph"></span>';
      return '<div class="li" data-id="' + g.id + '">' +
        '<div class="li-img ' + (g.kind === "lab" && g.fit !== "cover" ? "tile" : "") + '">' + thumb + "</div>" +
        '<div class="li-main"><strong>' + g.name + "</strong>" +
        '<span class="muted">' + Gear.perUnit(g) + "</span>" + note + "</div>" +
        '<div class="qty" role="group" aria-label="Quantity of ' + g.name + '">' +
        '<button type="button" data-step="-1" aria-label="One fewer"' + (i.qty <= 1 ? " disabled" : "") + ">−</button>" +
        "<span>" + i.qty + "</span>" +
        '<button type="button" data-step="1" aria-label="One more"' + (i.qty >= List.max(g.id) ? " disabled" : "") + ">+</button></div>" +
        '<button type="button" class="li-remove" aria-label="Remove ' + g.name + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
        "</div>";
    }).join("");
  };
  // Clicks on +, − and remove inside any list of rows
  window.bindListRows = function (root) {
    root.addEventListener("click", (e) => {
      const row = e.target.closest(".li");
      if (!row) return;
      const id = row.dataset.id, it = List.get().find((i) => i.id === id);
      const step = e.target.closest("[data-step]");
      if (step && it) {
        List.set(id, it.qty + +step.dataset.step);
        // Rows are redrawn, so put focus back on the same button
        const again = root.querySelector('.li[data-id="' + id + '"] [data-step="' + step.dataset.step + '"]');
        if (again && !again.disabled) again.focus();
        else if (again) again.parentNode.querySelector("button:not([disabled])").focus();
      }
      if (e.target.closest(".li-remove")) {
        List.remove(id);
        const next = root.querySelector(".li-remove");
        if (next) next.focus();
      }
    });
  };
  bindListRows(body);

  function render() {
    const list = List.get(), n = List.count();
    const c = btn.querySelector(".list-count");
    c.hidden = !n;
    c.textContent = n;
    btn.setAttribute("aria-label", "Borrow list, " + n + " item" + (n === 1 ? "" : "s"));
    if (!list.length) {
      body.innerHTML = '<div class="drawer-empty"><p>Your list is empty.</p><p class="muted">Add gear from the library, or add a whole kit from an experiment page.</p></div>';
      foot.innerHTML = '<a class="btn btn-primary" href="samples.html">Browse the Gear Library</a><a class="btn btn-ghost" href="experiments.html">See experiment kits</a>';
      return;
    }
    body.innerHTML = listRows(list);
    foot.innerHTML =
      '<div class="drawer-total"><span>' + n + " item" + (n === 1 ? "" : "s") + " · per week</span><strong>" + Gear.price(Gear.perWeek(list)) + "</strong></div>" +
      '<a class="btn btn-primary" href="request.html?from=list">Continue to request</a>' +
      '<button type="button" class="btn btn-ghost" data-clear>Clear list</button>';
  }
  document.addEventListener("list:change", render);
  window.addEventListener("storage", (e) => { if (e.key === "borrow-list-v1") render(); });
  render();

  let last = null;
  window.openList = function () {
    last = document.activeElement;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => drawer.classList.add("open"));
    drawer.querySelector(".drawer-close").focus();
  };
  function close() {
    drawer.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => (drawer.hidden = true), 250);
    if (last) last.focus();
  }
  btn.addEventListener("click", openList);
  drawer.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) close();
    if (e.target.closest("[data-clear]")) { List.clear(); toast("List cleared."); }
  });
  document.addEventListener("keydown", (e) => {
    if (drawer.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      const f = [...drawer.querySelectorAll("button:not([disabled]), a[href]")];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  // Small "added" bump on the header button
  window.bumpList = function () {
    btn.classList.remove("bump");
    void btn.offsetWidth;
    btn.classList.add("bump");
  };
})();

/* Circular impact: passports plus live requests. Only the Black Box history is real, so the totals are estimates.
   A piece counts as lent once its request is out on loan, returned or back in the library. */
window.Impact = (function () {
  const LENT = ["in-use", "returned", "reused"];
  const LOAN_WEEKS = 4;
  // Pieces of each item lent through requests on this site
  function live() {
    const out = {};
    Store.all().filter((r) => LENT.includes(r.status)).forEach((r) => {
      Gear.items(r).forEach((i) => (out[i.id] = (out[i.id] || 0) + (+i.qty || 0)));
    });
    return out;
  }
  // One item's passport with live loans added
  function item(x) {
    const g = Gear.find(typeof x === "string" ? x : x.id), p = g.passport, lent = p.lent + (live()[g.id] || 0);
    return {
      real: !!p.real, lent, repairs: p.repairs, material: p.material, end: p.end, story: p.story || [],
      perPiece: g.stock ? lent / g.stock : 0,
      notMade: Math.max(0, lent - g.stock), // every loan beyond our own stock is one new piece nobody had to buy
    };
  }
  function totals() {
    const add = live();
    let lent = 0, stock = 0, kg = 0, saved = 0, repairs = 0;
    Gear.all().forEach((g) => {
      const p = g.passport, n = p.lent + (add[g.id] || 0);
      lent += n;
      repairs += p.repairs;
      if (g.stock) stock += g.stock;
      kg += Math.max(0, n - g.stock) * p.kg;
      saved += n * Math.max(0, p.newPrice - g.price * LOAN_WEEKS);
    });
    return { lent, repairs, perPiece: stock ? lent / stock : 0, kg, saved, completed: Store.all().filter((r) => ["returned", "reused"].includes(r.status)).length };
  }
  return { item, totals, LOAN_WEEKS };
})();

/* Fill an impact block: elements with data-impact="lent|perPiece|kg|saved". */
window.renderImpact = function (root) {
  const t = Impact.totals();
  const val = { lent: [t.lent, 0], perPiece: [t.perPiece, 1], kg: [t.kg, 0], saved: [t.saved, 0] };
  (root || document).querySelectorAll("[data-impact]").forEach((el) => {
    const [v, dec] = val[el.dataset.impact];
    el.dataset.count = dec ? v.toFixed(dec) : Math.round(v);
    if (dec) el.dataset.decimals = dec;
    const txt = dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US");
    el.textContent = (el.dataset.prefix || "") + txt + (el.dataset.suffix || "");
  });
};
