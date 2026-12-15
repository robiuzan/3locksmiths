/*
 * The lead form's second copy — loaded deferred from app/layout.tsx, versioned by content hash
 * (scripts/form.mjs writes site.assets.leadAppJs). It carries NO visible copy and changes no
 * markup the visitor sees.
 *
 * WHAT IT DOES. The lead form is a native HTML form that POSTs to Web3Forms and is redirected to
 * /thank-you/ (scripts/form.mjs). That path is NOT touched: the browser still submits the form
 * itself, exactly as before, so the e-mail keeps working with or without this script. On top of it
 * this file also posts one copy of each lead to the WebSquad lead app:
 *
 *   POST https://service.websquadinc.com/api/v1/public/lead
 *   JSON body, header X-Idempotency-Key (16-64 chars), a Cloudflare Turnstile token. The lead app
 *   finds the site from the browser's Origin header, never from the body. Any 2xx = saved.
 *
 * HOW. On the first touch of a form (focus or input, never on page load) it loads Cloudflare
 * Turnstile and renders an interaction-only widget in a <div> it adds before the submit button
 * (invisible unless Cloudflare must ask). The widget is rendered with "response-field": false so
 * it adds NO cf-turnstile-response input to the form: that field would otherwise be posted to
 * Web3Forms and show up in the e-mail. On submit (the browser has already validated the form):
 *
 *   - token ready  -> fire the lead-app request (keepalive, so it finishes after the page
 *                     navigates) and let the native submit go on;
 *   - no token yet -> hold the submit, wait for the token for at most TOKEN_WAIT_MS counted from the
 *                     submit, fire the request once it exists, then submit the form natively. No
 *                     token in time: the e-mail alone counts, as before. The response of the
 *                     lead-app request is never awaited and never blocks or fails the e-mail.
 *
 * ATTRIBUTION. Only this visit's own URL: landing path and query, referrer, utm_* and the click ids
 * (gclid, gbraid, wbraid, fbclid, msclkid). Nothing is stored in the browser (no cookie, no
 * storage), so there is no first-touch block. Empty values are left out.
 *
 * Idempotent: a second run on the same document does nothing.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  if (root.getAttribute("data-lead-app-init")) return;
  root.setAttribute("data-lead-app-init", "1");
  if (!window.fetch) return;

  var ENDPOINT = "https://service.websquadinc.com/api/v1/public/lead";
  // Widget "Lead forms 2 - IL" (public site key, shipped in every page that renders the widget).
  var SITE_KEY = "0x4AAAAAAGvjsSNpTPjmuC7c";
  var TURNSTILE_SRC =
    "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  var TOKEN_WAIT_MS = 8000;
  var REQUEST_TIMEOUT_MS = 10000;
  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  var CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid"];

  function newKey() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    var bytes = new Uint8Array(18);
    window.crypto.getRandomValues(bytes);
    var out = "";
    for (var i = 0; i < bytes.length; i++) out += ("0" + bytes[i].toString(16)).slice(-2);
    return out;
  }

  function attribution() {
    var out = { landing_url: window.location.pathname + window.location.search };
    if (document.referrer) out.referrer = document.referrer;
    var params = new URLSearchParams(window.location.search);
    UTM_KEYS.concat(CLICK_ID_KEYS).forEach(function (key) {
      var value = params.get(key);
      if (value) out[key] = value.slice(0, 200);
    });
    return out;
  }

  var turnstileCallbacks = [];
  function whenTurnstileReady(cb) {
    if (window.turnstile) return cb();
    turnstileCallbacks.push(cb);
    if (
      document.querySelector(
        'script[src^="https://challenges.cloudflare.com/turnstile/"]',
      )
    ) {
      return;
    }
    var s = document.createElement("script");
    s.src = TURNSTILE_SRC;
    s.async = true;
    s.addEventListener("load", function () {
      turnstileCallbacks.splice(0).forEach(function (fn) {
        fn();
      });
    });
    document.head.appendChild(s);
  }

  function value(form, name) {
    var el = form.elements[name];
    return el && typeof el.value === "string" ? el.value.trim() : "";
  }

  function emptyToUndefined(v) {
    return v ? v : undefined;
  }

  function send(form, state, token) {
    var controller = new AbortController();
    var timer = setTimeout(function () {
      controller.abort();
    }, REQUEST_TIMEOUT_MS);
    var botcheck = form.elements.botcheck;
    var body = {
      name: emptyToUndefined(value(form, "name")),
      phone: emptyToUndefined(value(form, "phone")),
      email: emptyToUndefined(value(form, "email")),
      message: emptyToUndefined(value(form, "message")),
      form_id: "lead-form",
      botcheck: botcheck && botcheck.checked ? "1" : "",
      turnstile_token: token,
      attribution: attribution(),
      sms_opt_in: false,
    };
    // One key per submission: the same content (a back-button retry) reuses it, so the lead app
    // never stores it twice; changed content gets a fresh key.
    var signature = JSON.stringify([body.name, body.phone, body.email, body.message]);
    if (!state.attempt || state.attempt.signature !== signature) {
      state.attempt = { key: newKey(), signature: signature };
    }
    try {
      window
        .fetch(ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Idempotency-Key": state.attempt.key,
          },
          body: JSON.stringify(body),
          signal: controller.signal,
          keepalive: true,
        })
        .catch(function () {})
        .then(function () {
          clearTimeout(timer);
        });
    } catch {
      clearTimeout(timer);
    }
  }

  function setup(form) {
    var state = {
      host: null,
      widgetId: null,
      token: "",
      waiters: [],
      started: false,
      attempt: null,
    };

    function startCheck() {
      if (state.started) return;
      state.started = true;
      var submit = form.querySelector('button[type="submit"], input[type="submit"]');
      var anchor = submit ? submit.closest("p") || submit : null;
      state.host = document.createElement("div");
      state.host.className = "lead-app-check";
      if (anchor && anchor.parentNode === form) form.insertBefore(state.host, anchor);
      else form.appendChild(state.host);
      whenTurnstileReady(function () {
        if (!window.turnstile || state.widgetId) return;
        state.widgetId = window.turnstile.render(state.host, {
          sitekey: SITE_KEY,
          language: "he",
          theme: "light",
          size: "flexible",
          // Managed mode passes silently for most visitors; the box shows only when it must ask.
          appearance: "interaction-only",
          // No cf-turnstile-response input inside the form: it would be posted to Web3Forms.
          "response-field": false,
          callback: function (t) {
            state.token = t;
            state.waiters.splice(0).forEach(function (resolve) {
              resolve(t);
            });
          },
          "expired-callback": function () {
            state.token = "";
          },
          "error-callback": function () {
            state.token = "";
          },
        });
      });
    }

    function waitForToken(ms) {
      if (state.token) return Promise.resolve(state.token);
      return new Promise(function (resolve) {
        var timer = setTimeout(function () {
          resolve("");
        }, ms);
        state.waiters.push(function (t) {
          clearTimeout(timer);
          resolve(t);
        });
      });
    }

    function resetCheck() {
      state.token = "";
      if (state.widgetId && window.turnstile) {
        try {
          window.turnstile.reset(state.widgetId);
        } catch {
          /* the widget is already gone */
        }
      }
    }

    form.addEventListener("focusin", startCheck);
    form.addEventListener("input", startCheck);

    form.addEventListener("submit", function (event) {
      if (event.defaultPrevented) return;
      startCheck(); // autofill + Enter can submit with no focus event
      if (state.token) {
        var token = state.token;
        state.token = "";
        send(form, state, token);
        resetCheck();
        return; // the native submit goes on, exactly as before
      }
      event.preventDefault();
      waitForToken(TOKEN_WAIT_MS).then(function (token) {
        if (token) {
          state.token = "";
          send(form, state, token);
          resetCheck();
        }
        // The token wait is over. form.submit() fires no submit event (so this handler is not run
        // twice) and skips validation, which already passed before the held submit event.
        HTMLFormElement.prototype.submit.call(form);
      });
    });
  }

  function init() {
    var forms = document.querySelectorAll('form[action*="api.web3forms.com"]');
    for (var i = 0; i < forms.length; i++) setup(forms[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
