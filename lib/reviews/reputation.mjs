/**
 * The Google-reviews line — pure rules shared by the pass that renders it
 * (scripts/reputation.mjs) and the gate that checks it (scripts/check-reputation.mjs), so a
 * regression in a rule cannot be hidden by the rule. Plan: docs/dynamic-presence-plan.md §3.4
 * (as built 2026-10-13) and the owner decisions recorded in its §0.
 *
 * Deliberately NOT under lib/live/: fleet/live-kit/sync.mjs copies lib/live/* into the other
 * fleet sites byte-locked, and this surface is 3locksmiths-only.
 *
 * WHAT IT SAYS. "★ 5.0 · 13 ביקורות בגוגל · נכון ל-13/10/2026" plus a link to Google's own
 * reviews page. The rating and count are what the OWNER reads in the Business Profile dashboard on
 * the stated date (owner decision 2026-10-13: show Google's figure). Nothing here fetches, and no
 * review text, author or per-review rating is ever stored (Maps Terms §3.2.3) — only the two
 * numbers the business reads off its own dashboard.
 *
 * WHERE (owner decisions 2026-10-08 and 2026-10-13):
 *   · footer, all 109 pages — the line + "all reviews" link; the "write a review" ask on every
 *     page except the calm ones (a locked-out visitor is not a past customer);
 *   · the homepage hero, under the call button — inside <main>, ordinary content;
 *   · /contact/, after the call button — inside <main>, ordinary content;
 *   · the 80 service + city pages — a band between </main> and <footer> (outside <main>, so it is
 *     a live region and a weekly count change never re-dates their sitemap entries).
 *
 * Pure: no fs, no clock, no network.
 */
import { isCalm } from "../live/pages.mjs";

/**
 * The legal pages — no reviews band (owner decision 2026-12-14: "exclude the trust pages" =
 * the legal pages, the emergency and calculator pages, and the thank-you page). The emergency
 * (93xx) and calculator (/step/) pages are the calm ones; /תודה/ is a native route outside
 * content/site.json, so it never gets a band at all.
 */
export const NO_BAND_IDS = new Set([9002, 9003]); // /privacy-policy/, /accessibility-statement/

/** Every page gets the band except the calm ones and the legal pages (owner, 2026-12-14). */
export function wantsBand(page) {
  if (isCalm(page)) return false;
  return !NO_BAND_IDS.has(page.id);
}

export const HOME_ID = 7;
export const CONTACT_ID = 9001;
export const MIN_REVIEWS = 5;
export const WARN_DAYS = 8; // a weekly check is due
export const STALE_DAYS = 14; // owner decision 2026-10-13: "do what you think is best"

/** The newest read, or null. */
export function latestRead(register) {
  const reads = Array.isArray(register?.reads) ? register.reads : [];
  return reads.length ? reads[reads.length - 1] : null;
}

/** Problems with the register itself; an empty list means it is well-formed. */
export function validate(register) {
  const problems = [];
  if (!register || typeof register !== "object") return ["the register is not an object"];
  const ui = register.ui ?? {};
  for (const k of ["count", "rating", "asOf", "read", "ask", "newTab"]) {
    if (typeof ui[k] !== "string" || !ui[k].trim()) problems.push(`ui.${k} is missing`);
  }
  if (!Array.isArray(register.reads) || !register.reads.length) {
    problems.push("reads[] is empty");
    return problems;
  }
  let prev = "";
  for (const r of register.reads) {
    const at = `read ${r?.date ?? "?"}`;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r?.date ?? ""))
      problems.push(`${at}: date must be YYYY-MM-DD`);
    if (r.date <= prev) problems.push(`${at}: reads must be in ascending date order`);
    prev = r.date;
    const d = r.dashboard;
    if (!d || !Number.isInteger(d.total) || d.total < 0)
      problems.push(`${at}: dashboard.total must be a whole number`);
    if (!d || typeof d.rating !== "number" || d.rating < 1 || d.rating > 5)
      problems.push(`${at}: dashboard.rating must be 1–5`);
    if (typeof r.owner !== "string" || !r.owner.trim())
      problems.push(
        `${at}: owner must quote the owner's confirmation (who said it, when)`,
      );
    if (typeof r.source !== "string" || !r.source.trim())
      problems.push(`${at}: source is empty`);
  }
  const live = register.live;
  if (live != null) {
    if (typeof live.enabled !== "boolean")
      problems.push("live.enabled must be true or false");
    if (live.endpoint !== "/api/reviews")
      problems.push('live.endpoint must be "/api/reviews" (the Worker route)');
    if (!Number.isInteger(live.cap) || live.cap < 1 || live.cap > 20)
      problems.push("live.cap must be 1–20");
    if (!Number.isInteger(live.tolerance) || live.tolerance < 0)
      problems.push("live.tolerance must be a whole number ≥ 0");
    if (
      !Number.isInteger(live.minAgeMonths) ||
      live.minAgeMonths < 0 ||
      live.minAgeMonths > 24
    )
      problems.push("live.minAgeMonths must be a whole number 0–24");
    if (live.enabled) {
      for (const k of [
        "sliderNotice",
        "sliderLabel",
        "prev",
        "next",
        "position",
        "anonymous",
        "cardRating",
        "edited",
        "ratingOnly",
        "bandTitle",
        "askButton",
        "fromGoogle",
        "readMore",
        "readLess",
      ]) {
        if (typeof ui[k] !== "string" || !ui[k].trim())
          problems.push(`ui.${k} is missing (needed in live mode)`);
      }
    }
  }
  return problems;
}

/** The pages with a band: every page but the calm and legal ones (owner, 2026-12-14). */
export function hasBand(register, page) {
  return wantsBand(page);
}

/** Is the line shown? Only from a well-formed register whose newest read clears the floor. */
export function isOpen(register) {
  const r = latestRead(register);
  return Boolean(
    r &&
    validate(register).length === 0 &&
    r.dashboard.total >= MIN_REVIEWS &&
    r.dashboard.rating >= 1,
  );
}

/** Minimal HTML-escape for text we inject as element content or attribute values. */
export const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const ddmmyyyy = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
/** One decimal, the way the dashboard shows it: 5 → "5.0", 4.75 → "4.8". */
export const oneDecimal = (n) => (Math.round(n * 10) / 10).toFixed(1);

// Material Symbols paths (Apache-2.0). Decorative: the rating is real text beside them.
const STAR =
  '<svg class="live-reviews__star" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>';
const EXT =
  '<svg class="live-reviews__ext" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>';

const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);

/** Live mode (State C): the Worker at live.endpoint feeds the slider and refreshes the numbers. */
export const liveOn = (register) => register?.live?.enabled === true;

/**
 * Fills a ui template with HTML-escaped text, wrapping each value in a span that public/assets/
 * reviews.js can update in live mode (`data-k`): numbers only — the words stay in the HTML.
 */
function fillHtml(tpl, vars, wrap) {
  const MARK = (k) => `\u0000${k}\u0001`;
  let out = esc(
    fill(tpl, Object.fromEntries(Object.keys(vars).map((k) => [k, MARK(k)]))),
  );
  for (const [k, v] of Object.entries(vars)) {
    out = out.replace(
      MARK(k),
      wrap ? `<span class="live-reviews__n" data-k="${k}">${v}</span>` : v,
    );
  }
  return out;
}

/** The rating line: star, "5.0" (with a spoken form), count, as-of date. */
function line(register) {
  const r = latestRead(register);
  const ui = register.ui;
  const live = liveOn(register);
  const rating = oneDecimal(r.dashboard.rating);
  const sep = '<span class="live-reviews__sep" aria-hidden="true">·</span>';
  const date = `<time datetime="${r.date}"${live ? ' data-k="date"' : ""}>${ddmmyyyy(r.date)}</time>`;
  return (
    `<span class="live-reviews__line">${STAR}` +
    `<span class="live-reviews__rating" aria-hidden="true"${live ? ' data-k="rating"' : ""}>${rating}</span>` +
    `<span class="live-reviews__sr">${fillHtml(ui.rating, { rating }, live)}</span>${sep}` +
    `<span class="live-reviews__count">${fillHtml(ui.count, { count: String(r.dashboard.total) }, live)}</span>${sep}` +
    `<span class="live-reviews__asof">${fillHtml(ui.asOf, { date }, false)}</span>` +
    `</span>`
  );
}

// ---- the band's look (owner, 2026-12-14: "like the Elfsight Google-reviews widget") -----------

/** A 5-star row. `n` is 1–5 in half steps; the gold row is clipped to n/5 of the width by CSS. */
const STAR_SVG =
  '<svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M12 2.6l2.83 5.73 6.32.92-4.58 4.46 1.08 6.3L12 17.03l-5.65 2.98 1.08-6.3-4.58-4.46 6.32-.92z"/></svg>';
export const starsHtml = (n, extra = "") =>
  `<span class="live-stars${extra}" data-stars="${n}" aria-hidden="true">` +
  `<span class="live-stars__row">${STAR_SVG.repeat(5)}</span>` +
  `<span class="live-stars__row live-stars__fill">${STAR_SVG.repeat(5)}</span></span>`;
/** The average rounded to the nearest half star: 4.7 → "4.5", 4.8 → "5". */
export const halfStars = (avg) =>
  String(Math.min(5, Math.max(1, Math.round(avg * 2) / 2)));

// Google's four-colour "G" — attribution for content that comes from Google. Decorative: the
// words beside it say "Google".
const G_PATHS =
  '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
  '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>' +
  '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>' +
  '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>';
const gIcon = (cls) =>
  `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${G_PATHS}</svg>`;
// Material Symbols "verified" (Apache-2.0): this card is a review on Google.
const TICK =
  '<svg class="live-reviews-card__tick" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="#1a73e8" d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69z"/><path fill="#fff" d="M10.09 16.72l-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z"/></svg>';
// Chevrons drawn explicitly (not ‹ ›, which the bidi algorithm mirrors): prev sits at the start
// (right) and points right; next sits at the end (left) and points left.
const CHEVRON_RIGHT =
  '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>';
const CHEVRON_LEFT =
  '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6z"/></svg>';

/** The band's summary card: G + label, the big rating, the star row, the count, the button. */
function summaryHtml(register, links, { ask }) {
  const ui = register.ui;
  const r = latestRead(register);
  const live = liveOn(register);
  const rating = oneDecimal(r.dashboard.rating);
  const date = `<time datetime="${r.date}"${live ? ' data-k="date"' : ""}>${ddmmyyyy(r.date)}</time>`;
  const sep = '<span class="live-reviews__sep" aria-hidden="true">·</span>';
  const read = link(ui.read, links.read, "band-review-link", ui);
  const askBtn =
    ask && links.write
      ? link(
          ui.askButton ?? ui.ask,
          links.write,
          "band-review-ask",
          ui,
          " live-reviews__link--ask live-reviews__btn",
        )
      : "";
  return (
    `<div class="live-reviews live-reviews--band" data-nosnippet>` +
    `<div class="live-reviews__summary">` +
    `<p class="live-reviews__brand">${gIcon("live-reviews__g")}<span>${esc(ui.bandLabel ?? "ביקורות בגוגל")}</span></p>` +
    `<p class="live-reviews__score">` +
    `<span class="live-reviews__rating" aria-hidden="true"${live ? ' data-k="rating"' : ""}>${rating}</span>` +
    starsHtml(halfStars(r.dashboard.rating), " live-stars--summary") +
    `<span class="live-reviews__sr">${fillHtml(ui.rating, { rating }, live)}</span>` +
    `<span class="live-reviews__count">${fillHtml(ui.bandCount ?? ui.count, { count: String(r.dashboard.total) }, live)}</span></p>` +
    `<p class="live-reviews__meta"><span class="live-reviews__asof">${fillHtml(ui.asOf, { date }, false)}</span>${sep}${read}</p>` +
    `</div>${askBtn}</div>`
  );
}

/**
 * The review slider's static shell (State C). Every word is here, in content/site.json, where
 * check-claims can read it; public/assets/reviews.js carries no copy — it only clones the
 * <template> and sets textContent and a few validated attributes. Hidden until a valid response
 * arrives; with JS off, or while the Worker withholds, the band shows only its summary card.
 * Reviewer photos arrive inside the Worker's JSON as data: URIs — the visitor's browser never
 * contacts Google.
 */
function sliderHtml(register) {
  const ui = register.ui;
  const { endpoint, cap, tolerance } = register.live;
  const r = latestRead(register);
  return (
    `<div class="live-reviews-slider" hidden data-endpoint="${esc(endpoint)}" data-cap="${cap}" data-tolerance="${tolerance}" data-genuine="${r.dashboard.total}" data-asof="${r.date}">` +
    `<div class="live-reviews-slider__viewport">` +
    `<ol class="live-reviews-slider__track" tabindex="0" aria-label="${esc(ui.sliderLabel)}"></ol>` +
    `<button type="button" class="live-reviews-slider__btn live-reviews-slider__btn--prev" aria-label="${esc(ui.prev)}">${CHEVRON_RIGHT}</button>` +
    `<button type="button" class="live-reviews-slider__btn live-reviews-slider__btn--next" aria-label="${esc(ui.next)}">${CHEVRON_LEFT}</button>` +
    `</div>` +
    `<div class="live-reviews-slider__dots" aria-hidden="true"></div>` +
    `<p class="live-reviews-slider__pos live-reviews__sr" aria-live="polite">${fillHtml(ui.position, { n: "", total: "" }, true)}</p>` +
    `<p class="live-reviews-slider__notice">${esc(ui.sliderNotice)}</p>` +
    `<template class="live-reviews-slider__tpl"><li class="live-reviews-card">` +
    `<div class="live-reviews-card__top">` +
    `<span class="live-reviews-card__avatar"><img class="live-reviews-card__photo" alt="" width="40" height="40" decoding="async" hidden>` +
    `<span class="live-reviews-card__initial" aria-hidden="true"></span>${gIcon("live-reviews-card__g")}</span>` +
    `<span class="live-reviews-card__who">` +
    `<span class="live-reviews-card__head"><bdi class="live-reviews-card__name"></bdi><span class="live-reviews-card__anon" hidden>${esc(ui.anonymous)}</span>${TICK}<span class="live-reviews__sr">${esc(ui.fromGoogle)}</span></span>` +
    `<span class="live-reviews-card__meta"><time class="live-reviews-card__date"></time>` +
    `<span class="live-reviews-card__edited" hidden><span aria-hidden="true">· </span>${esc(ui.edited)}</span></span>` +
    `</span></div>` +
    starsHtml(5, " live-stars--card") +
    `<span class="live-reviews__sr">${fillHtml(ui.cardRating, { n: "" }, true)}</span>` +
    `<p class="live-reviews-card__text" dir="rtl"></p>` +
    `<p class="live-reviews-card__only" hidden>${esc(ui.ratingOnly)}</p>` +
    `<button type="button" class="live-reviews-card__more" aria-expanded="false" hidden>` +
    `<span class="live-reviews-card__more-open">${esc(ui.readMore)}</span>` +
    `<span class="live-reviews-card__more-close" hidden>${esc(ui.readLess)}</span></button>` +
    `</li></template></div>`
  );
}

function link(label, href, cta, ui, extraClass = "") {
  return (
    `<a class="live-reviews__link${extraClass}" href="${esc(href)}" target="_blank" rel="noopener" data-cta="${cta}">` +
    `${esc(label)}<span class="live-reviews__sr">${esc(ui.newTab)}</span>${EXT}</a>`
  );
}

/**
 * The markup for one surface. `where` is footer | hero | contact | band.
 * Footer and band are live regions (data-lm-ignore — outside <main>); hero and contact are
 * ordinary content inside <main> and carry data-nosnippet only.
 */
export function blockHtml(register, links, where, { ask = false } = {}) {
  const ui = register.ui;
  const read = link(ui.read, links.read, `${where}-review-link`, ui);
  const askLink =
    ask && links.write
      ? link(ui.ask, links.write, `${where}-review-ask`, ui, " live-reviews__link--ask")
      : "";
  const inner = `${line(register)}<span class="live-reviews__links">${read}${askLink}</span>`;
  if (where === "footer")
    return `<div class="live-reviews live-reviews--footer" data-lm-ignore data-nosnippet>${inner}</div>`;
  if (where === "band") {
    const title = ui.bandTitle
      ? `<h2 class="live-reviews-band__title">${esc(ui.bandTitle)}</h2>`
      : "";
    return (
      `<section class="live-reviews-band" data-lm-ignore data-nosnippet aria-label="${esc(ui.bandLabel ?? "ביקורות בגוגל")}"><div class="container">` +
      `${title}${summaryHtml(register, links, { ask })}${liveOn(register) ? sliderHtml(register) : ""}</div></section>`
    );
  }
  return `<div class="live-reviews live-reviews--${where}" data-nosnippet>${inner}</div>`;
}

/** The footer when the line is closed but the ask is on: just the ask link. */
export function askOnlyHtml(register, links) {
  const ui = register.ui;
  return `<div class="live-reviews live-reviews--footer" data-lm-ignore data-nosnippet><span class="live-reviews__links">${link(ui.ask, links.write, "footer-review-ask", ui, " live-reviews__link--ask")}</span></div>`;
}

/** Every element this surface writes — what the pass strips before re-rendering. */
export const OWN_SELECTOR = ".live-reviews, .live-reviews-band";
