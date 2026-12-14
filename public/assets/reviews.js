/*
 * The Google-reviews slider's behaviour in the browser — loaded deferred from app/layout.tsx, and
 * only while content/enriched/_reputation.mjs `live.enabled` is on (docs/dynamic-presence-plan.md
 * §3.4 State C; /dynamic-presence).
 *
 * It carries NO copy. Every visible word — the title, the notice, the button labels, the
 * anonymous, rating-only and read-more labels, the position phrase — is already in the page as
 * the band's shell, rendered by scripts/reputation.mjs into content/site.json where check-claims
 * reads it. The relative dates ("4 months ago") come from the browser's own Intl.RelativeTimeFormat
 * in Hebrew. This file only fills the shell's <template> with what /api/reviews returns, by setting
 * textContent and a short list of validated attributes (scripts/check-reputation.mjs pins that
 * list and fails on a Hebrew letter, any HTML-string injection or a second URL here).
 *
 * THE DATA. One same-origin GET to the slider's data-endpoint ("/api/reviews", the Worker in
 * workers/reviews/), without cookies, 4 s at most, and only when the band comes within 600 px of
 * the viewport. The Worker reads the Business Profile API every 6 h and decides what to show:
 * only reviews whose date is more than 3 months old (owner, 2026-12-14), never filtered by stars.
 * Reviewer photos arrive as small data: URIs inside that JSON — the browser never contacts Google.
 * The whole response is validated or rejected: on anything unexpected the slider stays hidden and
 * the band keeps its summary card — fail closed.
 *
 * WHAT IT SHOWS. Every review the Worker returns, in its order (newest first), up to data-cap.
 * Arrows the visitor controls, no autoplay (WCAG 2.2.2). The rating, star row, count and as-of
 * date in every reviews line on the page are refreshed from the same response (numbers only).
 *
 * Idempotent: a second run on the same document does nothing.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  if (root.getAttribute("data-reviews-init")) return;
  root.setAttribute("data-reviews-init", "1");

  var sliders = document.querySelectorAll(".live-reviews-slider");
  if (!sliders.length) return;
  if (!window.fetch || !window.IntersectionObserver) return;
  if (!("content" in document.createElement("template"))) return;

  var ENDPOINT = "/api/reviews";
  if (sliders[0].getAttribute("data-endpoint") !== ENDPOINT) return;

  var DATE = /^\d{2}\/\d{2}\/\d{4}$/;
  var ISO = /^\d{4}-\d{2}-\d{2}$/;
  // The only image a card may show: a small base64 JPEG/PNG/WebP — never a URL, never SVG.
  var PHOTO = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
  var MAX_PHOTO = 16000;
  var MAX_TEXT = 5000;
  var MAX_NAME = 120;

  function isInt(n, lo, hi) {
    return typeof n === "number" && Math.floor(n) === n && n >= lo && n <= hi;
  }

  /** The whole response, or nothing. */
  function valid(d) {
    if (!d || d.v !== 1 || d.state !== "ok") return false;
    if (!isInt(d.total, 0, 100000)) return false;
    if (typeof d.average !== "number" || d.average < 1 || d.average > 5) return false;
    if (typeof d.asOf !== "string" || !ISO.test(d.asOf)) return false;
    if (typeof d.asOfText !== "string" || !DATE.test(d.asOfText)) return false;
    if (!Array.isArray(d.reviews) || !d.reviews.length || d.reviews.length > 50)
      return false;
    for (var i = 0; i < d.reviews.length; i++) {
      var r = d.reviews[i];
      if (!r || typeof r.anon !== "boolean" || typeof r.edited !== "boolean")
        return false;
      if (!r.anon && (typeof r.name !== "string" || !r.name || r.name.length > MAX_NAME))
        return false;
      if (!isInt(r.stars, 1, 5)) return false;
      if (typeof r.date !== "string" || !DATE.test(r.date)) return false;
      if (typeof r.datetime !== "string" || !ISO.test(r.datetime)) return false;
      if (r.text !== null && (typeof r.text !== "string" || r.text.length > MAX_TEXT))
        return false;
      if (r.dir !== "rtl" && r.dir !== "ltr") return false;
      if (
        r.photo != null &&
        (typeof r.photo !== "string" ||
          r.photo.length > MAX_PHOTO ||
          !PHOTO.test(r.photo))
      )
        return false;
    }
    return true;
  }

  function track(variant) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "surface_view",
        surface: "reviews",
        variant: variant,
      });
    } catch {
      /* measurement never breaks the page */
    }
  }

  /** "4 months ago" in the page's language, from the browser — no copy in this file. */
  var rtf = null;
  try {
    rtf = new Intl.RelativeTimeFormat(root.lang || "he", { numeric: "always" });
  } catch {
    rtf = null;
  }
  function relative(iso) {
    if (!rtf) return null;
    var then = Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
    var days = Math.floor((Date.now() - then) / 86400000);
    if (!(days >= 0)) return null;
    if (days < 7) return rtf.format(-days, "day");
    if (days < 30) return rtf.format(-Math.floor(days / 7), "week");
    if (days < 365) return rtf.format(-Math.max(1, Math.floor(days / 30.44)), "month");
    return rtf.format(-Math.floor(days / 365.25), "year");
  }

  function setNumbers(d) {
    var avg = (Math.round(d.average * 10) / 10).toFixed(1);
    var half = String(Math.min(5, Math.max(1, Math.round(d.average * 2) / 2)));
    var i;
    var ratings = document.querySelectorAll('.live-reviews [data-k="rating"]');
    for (i = 0; i < ratings.length; i++) ratings[i].textContent = avg;
    var stars = document.querySelectorAll(".live-reviews .live-stars--summary");
    for (i = 0; i < stars.length; i++) stars[i].setAttribute("data-stars", half);
    var counts = document.querySelectorAll('.live-reviews [data-k="count"]');
    for (i = 0; i < counts.length; i++) counts[i].textContent = String(d.total);
    var dates = document.querySelectorAll('.live-reviews time[data-k="date"]');
    for (i = 0; i < dates.length; i++) {
      dates[i].setAttribute("datetime", d.asOf);
      dates[i].textContent = d.asOfText;
    }
  }

  function fillCard(tpl, r) {
    var li = tpl.content.firstElementChild.cloneNode(true);
    var name = li.querySelector(".live-reviews-card__name");
    var anon = li.querySelector(".live-reviews-card__anon");
    var initial = li.querySelector(".live-reviews-card__initial");
    if (r.anon) {
      name.hidden = true;
      anon.hidden = false;
    } else {
      name.textContent = r.name;
      initial.textContent = Array.from(r.name.trim())[0] || "";
    }
    if (r.photo) {
      var img = li.querySelector(".live-reviews-card__photo");
      img.setAttribute("src", r.photo);
      img.hidden = false;
      initial.hidden = true;
    }
    li.querySelector(".live-stars--card").setAttribute("data-stars", String(r.stars));
    li.querySelector('[data-k="n"]').textContent = String(r.stars);
    var time = li.querySelector(".live-reviews-card__date");
    time.setAttribute("datetime", r.datetime);
    var rel = relative(r.datetime);
    if (rel) {
      time.textContent = rel;
      time.setAttribute("title", r.date);
    } else {
      time.textContent = r.date;
    }
    li.querySelector(".live-reviews-card__edited").hidden = !r.edited;
    var text = li.querySelector(".live-reviews-card__text");
    if (r.text) {
      text.textContent = r.text;
      text.setAttribute("dir", r.dir);
    } else {
      text.hidden = true;
      li.querySelector(".live-reviews-card__only").hidden = false;
    }
    return li;
  }

  /** "Read more" only under a text the 4-line clamp actually cut. */
  function wireMore(li) {
    var text = li.querySelector(".live-reviews-card__text");
    var btn = li.querySelector(".live-reviews-card__more");
    if (!btn || text.hidden) return;
    var open = btn.querySelector(".live-reviews-card__more-open");
    var close = btn.querySelector(".live-reviews-card__more-close");
    function measure() {
      if (li.classList.contains("is-open")) return;
      btn.hidden = !(text.scrollHeight > text.clientHeight + 2);
    }
    btn.addEventListener("click", function () {
      var on = !li.classList.contains("is-open");
      li.classList.toggle("is-open", on);
      btn.setAttribute("aria-expanded", on ? "true" : "false");
      open.hidden = on;
      close.hidden = !on;
    });
    measure();
    return measure;
  }

  function wire(slider, count) {
    var list = slider.querySelector(".live-reviews-slider__track");
    var prev = slider.querySelector(".live-reviews-slider__btn--prev");
    var next = slider.querySelector(".live-reviews-slider__btn--next");
    var dotsBox = slider.querySelector(".live-reviews-slider__dots");
    var posN = slider.querySelector('.live-reviews-slider__pos [data-k="n"]');
    var posT = slider.querySelector('.live-reviews-slider__pos [data-k="total"]');
    var smooth = !(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    var current = 0;
    var stops = 1; // how many start positions the track has: count - cards per view + 1
    posT.textContent = String(count);

    function perView() {
      var first = list.children[0];
      if (!first) return 1;
      var w = first.getBoundingClientRect().width;
      var gap = parseFloat(window.getComputedStyle(list).columnGap) || 0;
      return Math.max(1, Math.round((list.clientWidth + gap) / (w + gap)));
    }
    function buildDots() {
      stops = Math.max(1, count - perView() + 1);
      while (dotsBox.firstChild) dotsBox.removeChild(dotsBox.firstChild);
      if (stops < 2) return;
      for (var i = 0; i < stops; i++) dotsBox.appendChild(document.createElement("span"));
    }
    // The card nearest the track's inline start (its right edge, in a right-to-left page).
    function nearest() {
      var edge = list.getBoundingClientRect().right;
      var best = 0;
      var bestGap = Infinity;
      for (var i = 0; i < list.children.length; i++) {
        var gap = Math.abs(list.children[i].getBoundingClientRect().right - edge);
        if (gap < bestGap) {
          bestGap = gap;
          best = i;
        }
      }
      return best;
    }
    function show(i) {
      current = Math.min(i, stops - 1);
      posN.textContent = String(current + 1);
      prev.disabled = current <= 0;
      next.disabled = current >= stops - 1;
      for (var d = 0; d < dotsBox.children.length; d++)
        dotsBox.children[d].classList.toggle("is-on", d === current);
    }
    function go(step) {
      var target = Math.max(0, Math.min(stops - 1, current + step));
      var card = list.children[target];
      if (!card) return;
      // Scroll the track only (never the page): the distance between the card's start edge and
      // the track's start edge. Right-to-left, so the start edge is the right one.
      var delta = card.getBoundingClientRect().right - list.getBoundingClientRect().right;
      list.scrollBy({ left: delta, behavior: smooth ? "smooth" : "auto" });
      show(target);
    }
    prev.addEventListener("click", function () {
      go(-1);
    });
    next.addEventListener("click", function () {
      go(1);
    });
    var pending = false;
    list.addEventListener(
      "scroll",
      function () {
        if (pending) return;
        pending = true;
        window.requestAnimationFrame(function () {
          pending = false;
          show(nearest());
        });
      },
      { passive: true },
    );
    var measures = [];
    for (var c = 0; c < list.children.length; c++) {
      var m = wireMore(list.children[c]);
      if (m) measures.push(m);
    }
    var resizing = 0;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizing);
      resizing = window.setTimeout(function () {
        buildDots();
        show(nearest());
        for (var k = 0; k < measures.length; k++) measures[k]();
      }, 150);
    });
    buildDots();
    show(0);
  }

  function render(d) {
    setNumbers(d);
    for (var s = 0; s < sliders.length; s++) {
      var slider = sliders[s];
      var tpl = slider.querySelector("template.live-reviews-slider__tpl");
      var list = slider.querySelector(".live-reviews-slider__track");
      if (!tpl || !list || list.children.length) continue;
      var cap = parseInt(slider.getAttribute("data-cap"), 10) || 0;
      var items = d.reviews.slice(0, Math.max(0, cap));
      if (!items.length) continue;
      for (var i = 0; i < items.length; i++) list.appendChild(fillCard(tpl, items[i]));
      // Shown before wiring: the read-more check and the dot count need real layout.
      slider.hidden = false;
      wire(slider, items.length);
    }
  }

  var started = false;
  function load() {
    if (started) return;
    started = true;
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = window.setTimeout(function () {
      if (ctrl) ctrl.abort();
    }, 4000);
    window
      .fetch(ENDPOINT, {
        credentials: "omit",
        headers: { Accept: "application/json" },
        signal: ctrl ? ctrl.signal : undefined,
      })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (d) {
        window.clearTimeout(timer);
        if (d && d.state === "ok" && valid(d)) {
          render(d);
          track("cards");
        } else {
          track("withheld");
        }
      })
      ["catch"](function () {
        window.clearTimeout(timer);
        track("error");
      });
  }

  // Observe the band (always rendered, unlike the hidden slider) and fetch when it comes near.
  var io = new IntersectionObserver(
    function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          io.disconnect();
          load();
          return;
        }
      }
    },
    { rootMargin: "600px 0px" },
  );
  for (var b = 0; b < sliders.length; b++) {
    var band = sliders[b].closest(".live-reviews-band") || sliders[b].parentNode;
    io.observe(band);
  }
})();
