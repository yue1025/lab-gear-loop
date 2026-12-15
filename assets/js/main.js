/* Shared header, footer, scroll reveal and the demo request store. */
(function () {
  const S = window.SITE;
  const page = document.body.dataset.page || "";

  const logoSvg =
    '<svg class="logo-mark" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#2ec4d6"/><stop offset=".5" stop-color="#5ee07a"/><stop offset="1" stop-color="#c86bfa"/></linearGradient></defs><circle cx="16" cy="16" r="11" fill="none" stroke="url(#lg)" stroke-width="4"/><path d="M24.5 6.5l3 6.5-7 .5" fill="none" stroke="#0e7c66" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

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
    '<div><h4>Company</h4><a href="about.html">About</a><a href="mailto:' + S.email + '">Contact</a></div>' +
    "</div>" +
    '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " " + S.brand + ". A student project for demonstration.</span><span>Requests on this site are simulated and stored only in your browser.</span></div>" +
    "</div>";
  document.body.append(footer);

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
  const KEY = "demo-requests-v1";
  const seed = [
    {
      id: "REQ-1027",
      type: "borrow",
      gearId: "black-box",
      title: "Black Box (BX-01)",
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
      id: "REQ-1031",
      type: "custom",
      gearId: "",
      title: "Custom: Pendulum release clamp",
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
