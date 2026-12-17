/* Renders content.js into the page. You normally never need to edit this file. */
(function () {
  "use strict";
  var S = window.SITE;
  var doc = document.documentElement;
  doc.classList.add("js");
  if (!S) { console.error("content.js did not load"); return; }

  /* ---------- tiny helpers ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var ICON = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  };
  var chips = function (arr) {
    return '<div class="chips">' + (arr || []).map(function (t) { return '<span class="chip">' + t + "</span>"; }).join("") + "</div>";
  };
  var ext = function (url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""; };

  /* ---------- hero ---------- */
  $("availability").textContent = S.availability;
  $("heroName").textContent = S.name;
  $("headline").textContent = S.headline;
  $("intro").innerHTML = S.intro.map(function (p) { return "<p>" + p + "</p>"; }).join("");
  $("photo").src = S.photo;
  $("photo").alt = "Portrait of " + S.name;
  $("photoCaption").textContent = "📍 " + S.location;

  var contactButtons =
    '<a class="btn btn--primary" href="mailto:' + S.email + '">' + ICON.mail + "Email me</a>" +
    '<a class="btn" href="' + S.resume + '" target="_blank" rel="noopener">' + ICON.file + "Resume</a>" +
    '<a class="btn" href="' + S.links.linkedin + '" target="_blank" rel="noopener">' + ICON.linkedin + "LinkedIn</a>" +
    '<a class="btn" href="' + S.links.github + '" target="_blank" rel="noopener">' + ICON.github + "GitHub</a>";
  $("heroCta").innerHTML = contactButtons;
  $("navResume").href = S.resume;
  $("brand").textContent = S.name;

  var metrics = S.metrics || [];
  if (!metrics.length) $("metrics").parentNode.hidden = true;
  $("metrics").innerHTML = metrics.map(function (m) {
    return "<li><strong>" + m.value + "</strong><span>" + m.label + "</span></li>";
  }).join("");

  /* ---------- selected work ---------- */
  $("workGrid").innerHTML = S.work.map(function (w) {
    var media = w.image ? '<figure class="card__media"><img src="' + w.image + '" alt="' + w.title + '" /></figure>' : "";
    return '<article class="card reveal' + (w.featured ? " card--featured" : "") + (w.image ? " card--media" : "") + '">' + media +
      '<div class="card__body">' +
      '<span class="card__tag">' + w.tag + "</span>" +
      "<h3>" + w.title + "</h3>" +
      "<dl>" +
        "<div><dt>Context</dt><dd>" + w.context + "</dd></div>" +
        "<div><dt>What I built</dt><dd>" + w.built + "</dd></div>" +
        '<div><dt>Outcome</dt><dd class="outcome">' + [].concat(w.outcome).map(function (o) { return "<span>" + o + "</span>"; }).join("") + "</dd></div>" +
      "</dl>" +
      (w.link ? '<a class="card__link" href="' + w.link.url + '"' + ext(w.link.url) + ">" + w.link.label + ICON.ext + "</a>" : "") +
      chips(w.stack) +
    "</div></article>";
  }).join("");

  /* ---------- experience ---------- */
  var li = function (b) { return "<li>" + b + "</li>"; };
  $("timeline").innerHTML = S.experience.map(function (e) {
    var show = e.show || e.bullets.length;
    var first = e.bullets.slice(0, show), rest = e.bullets.slice(show);
    var company = e.url ? '<a href="' + e.url + '"' + ext(e.url) + ">" + e.company + "</a>" : e.company;
    return '<li class="tl reveal">' +
      '<div class="tl__head"><span class="tl__company">' + company + '</span><span class="tl__loc">' + e.location + "</span></div>" +
      '<div class="tl__roles">' + e.roles.map(function (r) {
        return '<div class="tl__role"><b>' + r.title + "</b><span>" + r.dates + "</span></div>";
      }).join("") + "</div>" +
      '<ul class="bullets">' + first.map(li).join("") + "</ul>" +
      (rest.length ? '<details class="more"><summary><span class="lbl-more">' + rest.length + ' more</span><span class="lbl-less">Show less</span></summary><ul class="bullets">' + rest.map(li).join("") + "</ul></details>" : "") +
    "</li>";
  }).join("");

  /* ---------- projects + filters ---------- */
  $("projGrid").innerHTML = S.projects.map(function (p) {
    var links = "";
    if (p.github) links += '<a href="' + p.github + '" target="_blank" rel="noopener" aria-label="' + p.title + ' on GitHub">' + ICON.github + "</a>";
    if (p.url) links += '<a href="' + p.url + '" target="_blank" rel="noopener" aria-label="' + p.title + ' live page">' + ICON.ext + "</a>";
    var thumb = p.image ? '<div class="proj__thumb"><img src="' + p.image + '" alt="' + p.title + '"' + (p.imagePosition ? ' style="object-position:' + p.imagePosition + '"' : "") + " /></div>" : "";
    var textLink = p.url && p.linkLabel ? '<a class="card__link" href="' + p.url + '" target="_blank" rel="noopener">' + p.linkLabel + ICON.ext + "</a>" : "";
    if (p.wide) {
      return '<article class="proj proj--wide reveal" data-type="' + p.type.join("|") + '">' +
        '<div class="proj__side">' + thumb + textLink + chips(p.stack) + "</div>" +
        '<div class="proj__body">' +
        '<div class="proj__top"><span>' + p.year + " · " + p.type.join(" · ") + '</span><span class="proj__links">' + links + "</span></div>" +
        "<h3>" + p.title + "</h3><p>" + p.desc + "</p>" +
      "</div></article>";
    }
    return '<article class="proj reveal' + (p.image ? " proj--image" : "") + '" data-type="' + p.type.join("|") + '">' + thumb +
      '<div class="proj__body">' +
      '<div class="proj__top"><span>' + p.year + " · " + p.type.join(" · ") + '</span><span class="proj__links">' + links + "</span></div>" +
      "<h3>" + p.title + "</h3><p>" + p.desc + "</p>" + textLink + chips(p.stack) +
    "</div></article>";
  }).join("");

  var types = ["All"];
  S.projects.forEach(function (p) { p.type.forEach(function (t) { if (types.indexOf(t) < 0) types.push(t); }); });
  $("filters").innerHTML = types.map(function (t, i) {
    return '<button class="filter" type="button" data-filter="' + t + '" aria-pressed="' + (i === 0) + '">' + t + "</button>";
  }).join("");
  $("filters").addEventListener("click", function (ev) {
    var btn = ev.target.closest(".filter"); if (!btn) return;
    var f = btn.dataset.filter;
    document.querySelectorAll(".filter").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
    document.querySelectorAll(".proj").forEach(function (card) {
      card.hidden = !(f === "All" || card.dataset.type.split("|").indexOf(f) > -1);
      if (!card.hidden) card.classList.add("is-in");
    });
  });

  /* ---------- research ---------- */
  $("pubs").innerHTML = S.publications.map(function (p) {
    return '<li><a href="' + p.url + '" target="_blank" rel="noopener">' + p.title + ICON.ext + "</a><small>" + p.venue + " · " + p.date + "</small></li>";
  }).join("");
  $("edu").innerHTML = S.education.map(function (e) {
    return '<li><div class="edu__top"><b>' + e.school + '</b><span class="dates">' + e.dates + '</span></div><span class="edu__deg">' + e.degree + "</span><small>" + e.detail + "</small></li>";
  }).join("");
  $("creds").innerHTML = S.credentials.map(function (c) {
    if (typeof c === "string") return li(c);
    return c.url ? '<li><a href="' + c.url + '" target="_blank" rel="noopener">' + c.text + ICON.ext + "</a></li>" : li(c.text);
  }).join("");
  $("skills").innerHTML = S.skills.map(function (g) {
    return "<div><dt>" + g.group + "</dt><dd>" + chips(g.items) + "</dd></div>";
  }).join("");

  /* ---------- contact + footer ---------- */
  $("contactBlurb").textContent = S.contactBlurb;
  $("contactActions").innerHTML = contactButtons;
  $("footerText").textContent = "© " + new Date().getFullYear() + " " + S.name;

  /* ---------- email buttons: also copy the address ----------
   * mailto: only works if the visitor has a mail app set up. Copying the
   * address and showing a note makes the button useful either way.
   */
  var toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  var toastTimer;
  var showToast = function (html) {
    toast.innerHTML = html; toast.classList.add("is-on");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 6000);
  };
  var copyText = function (text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  };
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest('a[href^="mailto:"]'); if (!a) return;
    var gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(S.email);
    var note = ' · <a href="' + gmail + '" target="_blank" rel="noopener">Open in Gmail</a>';
    copyText(S.email).then(function () {
      showToast("Copied <b>" + S.email + "</b>" + note);
    }, function () {
      showToast("<b>" + S.email + "</b>" + note);
    });
  });

  /* ---------- theme toggle ---------- */
  var themeBtn = $("themeToggle");
  var paintTheme = function () {
    var dark = doc.dataset.theme !== "light";
    themeBtn.innerHTML = dark ? ICON.sun : ICON.moon;
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  paintTheme();
  themeBtn.addEventListener("click", function () {
    doc.dataset.theme = doc.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", doc.dataset.theme); } catch (e) {}
    paintTheme();
  });

  /* ---------- mobile menu ---------- */
  var nav = document.querySelector(".nav"), menuBtn = $("menuToggle");
  var setMenu = function (open) {
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.innerHTML = open ? ICON.close : ICON.menu;
  };
  setMenu(false);
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  $("navLinks").addEventListener("click", function (ev) { if (ev.target.closest("a")) setMenu(false); });

  /* ---------- nav shadow + active link ---------- */
  window.addEventListener("scroll", function () { nav.classList.toggle("is-scrolled", window.scrollY > 8); }, { passive: true });
  var links = {};
  document.querySelectorAll(".nav__links a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.toggle("is-active", k === en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var el = $(id); if (el) spy.observe(el); });

    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); rev.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { rev.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
})();
