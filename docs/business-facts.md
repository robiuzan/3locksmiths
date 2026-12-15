# Business facts — the confirmation register

Every claim this site makes must trace to a row here, to `site.config.json`, or to the roster manifest
at `Israeli services sites/roster/sites/3locksmiths.json`. A claim that traces to nothing is **🔶
unconfirmed** and may not be stated as fact.

**The rule:** if it is not confirmed, write around it. Do not soften an invented number — omit it.
Absent is always better than fabricated. A fabricated review, rating or certification is a Google
policy violation and a consumer-protection exposure, not a content gap.

Status key: ✅ confirmed · 🔶 unconfirmed, do not state · ⛔ contradicted by our own data

---

## A. Identity & people

| Fact              | Value                                            | Status | Source                                              |
| ----------------- | ------------------------------------------------ | ------ | --------------------------------------------------- |
| Brand name (he)   | שלושה מנעולנים                                   | ✅     | manifest `brandName`                                |
| Brand name (en)   | 3 Locksmiths                                     | ✅     | manifest `brandNameEn`                              |
| Description       | שכפול מפתחות, קידוד ופתיחת מנעולים               | ✅     | owner, in session 2026-11-04 — roster `tagline`     |
| Logo              | the header logo `3-מנעולנים-לוגו.webp`, 500×160  | ✅     | owner supplied it 2026-11-04 — byte-identical file  |
| Privacy notice    | names שלושה מנעולנים as responsible for the data | ✅     | owner, in session 2026-11-04 — §A.3                 |
| Legal name / ח.פ. | — (each partner invoices under his own business) | 🔶     | manifest `legalName: null`; owner 2026-11-04 — §A.3 |
| Owner / founder   | —                                                | 🔶     | named nowhere in the repo                           |
| Named technician  | —                                                | 🔶     | no person named on any page                         |
| Years in business | "מעל 25 שנות ניסיון"                             | ⛔     | see §A.1                                            |
| Team size         | **three locksmiths**                             | ✅     | owner, 2026-08-30 — §A.2                            |

### A.1 The 25-years claim — the flagship trust defect

> ⚠️ **The 2026-08-17 entry here was wrong, and stayed wrong for eight days.** It read "removed
> from every authored surface". It was not. `DEFAULT_FEATURES` had been fixed; **`DEFAULT_STATS`,
> twelve lines below it in the same file, had not** — and it rendered `25+ שנות ניסיון במנעולנות`
> on **61 pages** the whole time, alongside `30–60 ד׳ זמן מענה ממוצע` and `אלפי לקוחות מרוצים`.
> The claim was also live in the homepage `<title>` (`HOME_SEO`), in `129.mjs`'s explicit `stats`,
> and in scraped homepage body copy.
>
> The check that produced the false all-clear read the authored modules. The claims were in a
> renderer default and in scraped HTML — neither of which a module scan can see. **That is the
> lesson: verify the rendered page, not the source.** See §D.4.
>
> **2026-08-25 — actually removed, and verified live.** Fixed in `DEFAULT_STATS`,
> `DEFAULT_FEATURES`, the advantages intro (`lib/enrich/render.mjs`), `HOME_SEO`
> (`scripts/enrich.mjs`), `129.mjs`, and the scraped homepage copy via `scripts/claims.mjs`.
> `scripts/check-claims.mjs` now fails the build on any recurrence. Verified: 0 occurrences across
> all 74 built pages and 33 live URLs spot-checked, including all 17 location pages.
>
> The options below remain the path to _restoring_ an experience claim.

`scripts/enrich.mjs` writes `מעל 25 שנות ניסיון` into the homepage meta description, and the
`/אודותינו/` title carries it too. The manifest has **`foundedYear: null`**, so the `LocalBusiness`
JSON-LD emits no `foundingDate`. The marketing copy and the structured data disagree.

Resolve one of three ways — do not leave it as is:

1. Owner confirms the founding year → set `foundedYear` in the **roster manifest**, sync, and let
   `foundingDate` be emitted. The copy then has a source.
2. Owner confirms a range but not a year → soften the copy to what is true and drop the number.
3. Owner cannot substantiate it → remove the claim from every page.

Until then: **no new page may repeat the 25-years claim.**

---

### A.2 Team size — ✅ CONFIRMED 2026-08-30

**"שלושה מנעולנים" is literal: three people do the work.** Confirmed by the owner on 2026-08-30.

⚠️ **This is a fact about the business, not about the imagery.** The people pictured on the site are
AI-generated brand characters, not photographs of the three real locksmiths — see §G.1. An earlier
version of this row also recorded "all three technicians consented to AI images of themselves"; that
was wrong and has been removed. No real person's likeness appears in any site image, so there is no
consent to record.

This matters beyond the brand name. It is the fact that makes depicting a _team_ honest, and it sets
the ceiling: imagery and copy must never imply more than three people. It does **not** substantiate
§A.1 — years in business is still unsourced, and the two are unrelated.

Still open: no individual is **named** anywhere on the site, so `authorName` stays absent on all 12
guides (`scripts/enrich.mjs:132-137`). A fabricated byline is worse than an absent one.

### A.3 Who does the work, and who runs the site — ✅ OWNER, 2026-09-29

**Leads are routed to a fixed set of three partner locksmiths** — the same three people every time
(consistent with §A.2). The website and the lead line are operated by the marketing company
(Steady Improvement — `Israeli services sites/CLAUDE.md`); the **Business Profile is verified on
one of the locksmiths' own Google accounts**, not the operator's.

What follows from it:

- "שלושה מנעולנים", "אנחנו" and "הצוות שלנו" remain honest — there are three, and they are fixed.
- No page, update card or Business Profile post may imply that the **operator** performed a job, or
  that "we" is anyone other than those three.
- Google's eligibility rule against lead-generation agents holding a profile is satisfied only
  because a locksmith's own account owns it. **Never move the profile to an operator account.**
- 🔶 **The legal entity behind the site is still unrecorded** (`legalName: null` in the roster). It is
  the data controller the privacy notice must name, and the party any priced offer would have to
  identify (Consumer Protection Law §14ג). Nothing in `docs/dynamic-presence-plan.md` collects data,
  so it blocks nothing there — but it blocks any lead form beyond the existing one.
- ✅ **Receipts — owner, in session 2026-11-04: each of the three locksmiths invoices under his
  own business.** There is no single "שלושה מנעולנים" entity on the receipt. Consequences:
  - The guide `/מדריכים/איך-לבחור-מנעולן-אמין/` (9204) may not tell readers that the business
    name on the phone, the site and the receipt must match — for this business it cannot. The
    receipt check is reworded to "a lawful receipt with a registered עוסק number", which every
    partner can pass.
  - ✅ **Owner, in session 2026-11-04: the privacy notice names "שלושה מנעולנים"** as the party
    responsible for the information the site and its lead form collect. It is the brand the three
    partners work under, not a registered company, so `legalName` stays null and the notice no
    longer calls the business "החברה".

## B. Reputation & social proof

| Fact                    | Value                                        | Status   | Source                                               |
| ----------------------- | -------------------------------------------- | -------- | ---------------------------------------------------- |
| Google Business Profile | live, claimed and verified                   | ✅       | owner, 2026-09-05 — §B.4                             |
| Reviews on the profile  | **13, average 5 — shown as Google's figure** | ✅ owner | owner's dashboard, 2026-10-13 — §B.6 (reverses §B.5) |
| Review count / rating   | "Google rating 5.0 ★★★★★"                    | ⛔       | see §B.1                                             |
| Testimonials            | 3 named reviews on the homepage              | ⛔       | see §B.2                                             |
| Social profiles         | —                                            | 🔶       | `sameAs` holds the profile and nothing else          |
| Case studies            | —                                            | 🔶       | none                                                 |

**As of 2026-09-05 one thing off this site corroborates the entity.** The owner supplied a Google
Business Profile and `schema.sameAs` now points at it. For a single-trade local business that is the
highest-leverage asset there is: it drives the map pack, it is where reviews will live, and it is what
makes `sameAs` mean anything.

**Everything about the profile is now confirmed.** Name, phone, website, category and hours were read
straight off it and match what we publish; the owner confirmed on 2026-09-05 that the listing is
claimed and ownership-verified, that the service areas have been corrected, and that it holds
**0 reviews** (§B.4). Nothing about this profile is outstanding.

**Which makes reviews the whole game.** The profile is the venue and it is empty. A rating still may
not be published without a verifiable public source — and at zero there is nothing to publish. This
is the one gap on the site that cannot be closed with code, copy or schema.

**`Review` and `AggregateRating` must never ship without a verifiable public source URL.** Not as
sample data, not "to test the markup". The export emits zero of both in _schema_ — which is why both
defects below went unnoticed for so long. Neither was in the structured data.

### B.1 The fabricated Google rating badge — REMOVED 2026-08-26

The vendored gogo theme ships `assets/img/GoogleRating.png`: an image reading **"Google rating 5.0"**
beside five filled stars. The scraped header placed it on **all 71 pages**. At the time we held no
citable reviews and no Business Profile, so the badge asserted a rating that did not exist. (A profile
arrived 2026-09-05 — §B.4. It changes nothing here: we still hold no review we could cite.)

**Why every previous audit missed it.** Every rating guard we had — `scripts/check-claims.mjs`, the
schema auditor, the QA gate's "no `aggregateRating`" assertion — looks for `aggregateRating` or
`reviewCount` in **markup**. This claim was baked into a **PNG**. No schema validator and no text
scan could see it, and all of them reported clean while it was live.

Removed via an enumerated rewrite in `scripts/claims.mjs`, and `check-claims.mjs` now has a
`BLOCKING_RAW` rule tested against raw HTML rather than visible text, so it fails the build if the
badge returns.

### B.2 Three fabricated testimonials on the homepage — REMOVED 2026-08-26

The homepage carried a `.s-feedback` review carousel containing the gogo demo's own testimonials,
machine-translated into Hebrew, live in production:

- attributed to three invented customers — "חנה מלמד", "ג׳ורג׳יה אקרס", "ליליאנה פונס"
- with star-rating markup (`saswp-r2-strs`) for each
- and the text was not about locksmithing at all: translated from a US garage-**gate** company's
  sample content, so the page praised a gate opener and a technician named "אנדרו", and one line
  rendered as a mistranslation about costumes and Jesus

Invented reviews attributed to invented people are a Google policy violation and an Israeli
consumer-protection exposure, so the whole band was pruned (`PRUNE_SELECTORS` in
`scripts/pages.mjs`) rather than emptied. It carried no links and no CTA, so nothing was lost. The
19 KB schema-plugin stylesheet that existed only to style it is now dropped by `scripts/assets.mjs`.

**The lesson, again, is §D.4's:** both defects were in _rendered output_ that no module and no
schema check covers. B.1 was an image; B.2 was scraped markup. Read the page, not the source.

**Restoring a reviews section** requires real, attributable reviews with a public source URL.
Until then the site has no social proof — which the 2026-08-26 competitor teardown identifies as
the single largest gap against the category leader, and the one that cannot be closed with code.

---

### B.3 Two more fabricated Google 5.0 badges — REMOVED 2026-08-30

§B.1 removed the theme's `GoogleRating.png` and added a guard for the token `GoogleRating`. **Two
more copies of the same fabricated rating were live the whole time**, and neither could ever have
matched that guard:

| File             | Where                                                                                | Why nothing caught it                  |
| ---------------- | ------------------------------------------------------------------------------------ | -------------------------------------- |
| `logo-11.png`    | 5th `.gallery-item` in the **homepage hero**, absolutely centred over the photo grid | the filename says "logo", not "rating" |
| `admin-ajax-2-1` | a 4-photo collage with the badge **composited into the raster**                      | no text-level guard can read pixels    |

Both removed in `scripts/claims.mjs` (`fabricated-google-rating-badge-hero`, `…-collage`).
`scripts/check-claims.mjs` now also pins them by filename (`fabricated-rating-image-by-filename`).

**A rating badge is identified by what it depicts, not by what it is called.** A new badge image
would still need a human to notice it — which is what §G exists for.

⚠️ Removing the hero badge required a CSS override in `app/enrich.css`: the theme styles
`.home-hero-right-galley .gallery-item:last-child` as an absolutely-centred overlay
(`main.css:1788`), so dropping the 5th tile would otherwise make the 4th photo jump into the middle
of the grid.

### B.4 The Business Profile — SUPPLIED 2026-09-05

The owner supplied `https://maps.app.goo.gl/uV3rFPQDsYP1cZ4X9`. It resolves (302) to a public Google
Maps place page for **שלושה מנעולנים**, so the profile exists and is publicly reachable.

**What we publish, and where.** The roster manifest's `schema.sameAs` carries the resolved,
non-redirecting form — Google's own server resolves it to the place, and it carries the feature id in
the URL rather than hiding it behind a shortener:

```
https://www.google.com/maps/place/%D7%A9%D7%9C%D7%95%D7%A9%D7%94+%D7%9E%D7%A0%D7%A2%D7%95%D7%9C%D7%A0%D7%99%D7%9D/data=!4m2!3m1!1s0x8bea25d577ac0a5:0xdb88c9f20e72c98b
```

roster → `site.config.json` → `localBusinessSchema()` → `sameAs` on the 99 enriched pages.

| Signal              | Value                                                                   |
| ------------------- | ----------------------------------------------------------------------- |
| Profile name        | `שלושה מנעולנים` — exact match for manifest `brandName`                 |
| Feature id (FID)    | `0x8bea25d577ac0a5:0xdb88c9f20e72c98b`                                  |
| CID (decimal)       | `15819115732600539531`                                                  |
| Knowledge-graph mid | `/g/11nvt22jhs`                                                         |
| Map pin             | `32.231112, 34.797214` at zoom 9 — a wide centroid, ~3 km off the coast |

**Read the pin correctly.** A centroid in the sea at zoom 9, with no address anywhere in the place
URL, is what Google serves for a **service-area business with a hidden address**. That is consistent
with §C.1 and with a mobile locksmith — but it is an inference drawn from a URL, not a fact. Do not
promote it into a row above.

> ⚠️ **This section first said the profile's contents could not be read from here, and parked all
> eight rows below on the owner. That was wrong, and an adversarial audit caught it the same day.**
> The Maps _app shell_ renders in JavaScript, but its `<head>` carries a server-rendered preload to
> `/maps/preview/place` — a path `google.com/robots.txt` allows — and that returns ~17.7 KB of JSON
> with the profile's fields in it. Filing a confirmable fact as unconfirmable is the same class of
> error as stating an unconfirmed one.

**How to read the profile, cold and cookieless** — no API key, no login:

```bash
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36"
PLACE='https://www.google.com/maps/place/%D7%A9%D7%9C%D7%95%D7%A9%D7%94+%D7%9E%D7%A0%D7%A2%D7%95%D7%9C%D7%A0%D7%99%D7%9D/data=!4m2!3m1!1s0x8bea25d577ac0a5:0xdb88c9f20e72c98b'
P=$(curl -s -A "$UA" "$PLACE" | grep -o '/maps/preview/place?[^"]*' | head -1 | sed 's/&amp;/\&/g')
curl -s -A "$UA" "https://www.google.com$P"
```

It discriminates rather than echoing the request back: flip the last hex digit of the CID
(`…c98b` → `…c98c`) and the same endpoint returns 3.4 KB containing none of the strings below.

**Verified from the profile 2026-09-05 — the NAP agrees with ours on every readable field:**

| Field         | The profile says                                       | Verdict                                            |
| ------------- | ------------------------------------------------------ | -------------------------------------------------- |
| Business name | `שלושה מנעולנים`                                       | ✅ exact match for manifest `brandName`            |
| Phone         | `076-599-1266` · `+972 76-599-1266` · `tel:0765991266` | ✅ the 076 line, not the retired 055 (§C.5)        |
| Website       | `https://3locksmiths.co.il/`                           | ✅ apex, trailing slash, no www and no query       |
| Category      | `מנעולן` (secondary: `Service establishment`)          | ✅ locksmith is primary, as it should be           |
| Hours         | `פתוח 24 שעות`                                         | ✅ agrees with the 00:00–23:59 spec we ship (§D.3) |

**The three the endpoint could not answer — ✅ ANSWERED BY THE OWNER 2026-09-05:**

| Question           | Answer                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Claimed + verified | **Yes.** The listing is claimed and ownership-verified, so the owner controls it and can receive reviews on it.     |
| Service areas      | **Corrected.** The 7 cities withdrawn 2026-09-02 (§E.1) have been removed, so the profile and the site now agree.   |
| Reviews            | **0.** Confirmed, not inferred — which is why the `/maps/preview/place` payload carried no rating and no `ביקורות`. |

The **address** stays an inference: the payload exposes none (the only `ישראל` strings are the timezone
name), which is consistent with a hidden address on a service-area listing but is not a statement from
the owner. §C.1 is still open.

**Zero is now a sourced fact, so say it plainly.** Before 2026-09-05 "zero reviews" was an assumption
about a profile nobody had read, and this register was right to forbid it. It is now the owner's own
answer. What has not changed one inch: no `Review` and no `AggregateRating` may ship, because zero
reviews is exactly nothing to cite.

**A profile does not unblock a rating.** `Review` and `AggregateRating` stay forbidden until there is
a real count with a verifiable public source. The move is to earn reviews on the profile — not to
mirror a number onto the site.

---

### B.5 Twelve reviews appeared — and they are not genuine — 2026-09-29

**What was read.** The §B.4 command, run three times in a row on 2026-09-29, returned **two
different payload shapes** for the same request: 17,928 B and 17,203 B with no reviews section at
all, and 37,059 B carrying `"12 ביקורות"`, a rating of `5`, and five visible reviews dated
2026-09-22 → 2026-09-28. So:

> ⚠️ **"No `ביקורות` token" never meant "0 reviews".** The 17 KB shape simply omits the reviews
> section, and the `דירוג והוספת ביקורת` prompt appears in _both_ shapes, so it is not an empty-state
> marker either. The 2026-09-05 read happened to be right (the owner confirmed 0 that day), but the
> inference was unsound. **Read three times, look for `"\d+ ביקורות"`, and treat the owner's
> dashboard as the only authoritative count.** `docs/local-presence.md` §1 now records both shapes.

**What the reviews say.** All five visible ones are 5 stars. Three thank a technician by first name
— `תודה רבה לשרון`, `הגיע אביעד משלושה מנעולנים`, `תודה רבה אבי`. Those are the first names of the
three **AI-generated brand characters** filed in §G.1 (אבי יחזקל, אביעד בן שושן, שרון אליקים).

**The owner confirmed 2026-09-29 that these are NOT the real technicians' names.** The reviews
therefore thank people who do not exist. Two of the five come from accounts with a single review;
none has an owner reply; twelve arrived in seven days on a profile that had none for three weeks.
That is the pattern Google's Maps content policy names ("unusual volumes or patterns"), the pattern
the site's own guide 9204 tells readers to distrust, and — with a rating asserted on the strength of
them — the same class of defect as §B.1–B.3.

**Decision (owner, 2026-09-29): have them removed, and start a genuine ask-flow.** Whoever posted
each review deletes it from their own Google account; the owner replies to none; the site publishes
**no** review, count, rating, badge or "see our reviews" link until a genuine, dated, ledgered
baseline exists (`docs/dynamic-presence-plan.md` §3.4, §4.6). `Review` and `AggregateRating` stay
forbidden exactly as before.

**Also on the profile, read the same day:** four owner-uploaded photos, two of which are the
catalog's AI-generated images (`home-cta-1.jpg` and the `hero-car` character) — against Google's
"the image should represent reality" guideline and §G.1's own rule; and an owner-written description
claiming plural vans (`הניידות שלנו`), a price quoted in advance, and regular service to garages,
dealerships and fleets — 🔶 none of which is confirmed here. Replace the two photos with real
key/lock photos and re-read the description against this file.

> **Update 2026-11-04 (owner, in session):** plural vans and the price-by-phone practice are now ✅
> (§D.13). "Regular service to garages, dealerships and fleets" is still 🔶 — the homepage FAQ that
> said `נותני שירות קבועים לעשרות מוסכים ועסקים` was rewritten the same day and
> `scripts/check-claims.mjs` (`customer-count`) now blocks it.

**Identifiers, recorded here because Google lets them be stored indefinitely:** Place ID
`ChIJpcB6V12ivggRi8lyDvLJiNs`; the Google-issued reviews page
`https://search.google.com/local/reviews?placeid=ChIJpcB6V12ivggRi8lyDvLJiNs`. The official
"Get more reviews" link and QR must be copied from the dashboard on a desktop browser, never
rebuilt from the place ID.

### B.6 The owner reverses §B.5 — Google's figure goes on the site — 2026-10-13

**What changed.** Between 2026-09-29 and 2026-10-11 the profile went 12 → 20 → 11 on the public
reads. New reviews kept thanking אבי / אביעד / שרון, and one described buying furniture and a parasol
(`docs/local-presence.md` §3). Asked who was posting them, the owner said they did not know. Then,
on 2026-10-13, the owner said: **"do not consider them as fake"**. The dashboard showed **13
reviews, average 5**, and the owner chose to show **Google's own figure** on every page now.

**What ships, and what it claims.** The newest dated reading — since 2026-11-04
`★ 5.0 · 15 ביקורות בגוגל · נכון ל-04/11/2026`, from the owner's screenshot of the profile as its
manager sees it (13 on 2026-10-13) — plus a link to
Google's reviews page. The footer of every page, the homepage hero, `/contact/` and the 80
service + city pages carry it (`content/enriched/_reputation.mjs` → `scripts/reputation.mjs`). It
states what Google shows on the dated dashboard read. It quotes no review and calls no reviewer a
verified customer. `Review` / `AggregateRating` markup stays forbidden (self-serving; CI blocks it).

**What this register still records, so nobody launders it later.** On 2026-09-29 the owner said the
three names are not the real technicians (§B.5); that statement has not been withdrawn, only the
conclusion drawn from it. The furniture/parasol review is off-topic on its face. If the line is
ever challenged, the answer is these two dated owner statements, not "the reviews were verified".

**Also decided 2026-10-13.** Live review cards (State C) may come later, and they will show
**every** review the source returns, low ratings included. The owner asked to hide genuine 1–2★
reviews; that was declined, because it is star filtering (Google Places terms, review gating) and
would make the site's "★ 5.0" disagree with the cards beneath it.

## C. Contact & NAP

| Fact               | Value                                                         | Status | Source                                                                                              |
| ------------------ | ------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------- |
| Phone (display)    | 076-599-1266                                                  | ✅     | manifest `contact.phoneDisplay` — changed 2026-09-02, §C.5                                          |
| Phone (E.164)      | +972765991266                                                 | ✅     | manifest `contact.phoneE164` — changed 2026-09-02, §C.5                                             |
| WhatsApp           | +972556601006                                                 | ✅     | manifest `contact.whatsappE164` — **deliberately the old number**, §C.5                             |
| Email              | info@3locksmiths.co.il                                        | ✅     | **verified 2026-08-24** — live routing rule, see §C.3                                               |
| **Street address** | דרך שרה 25/2, זכרון יעקב                                      | ✅     | owner 2026-10-13, מיקוד 3092325 — footer only, not in the schema (§C.1)                             |
| Opening hours      | 24/7 — one `OpeningHoursSpecification`, 00:00–23:59, all week | ✅     | owner 2026-08-30, Business Profile 2026-09-05 — §D.3 (this row said "scraped, 🔶" until 2026-11-04) |

### C.1 The address — CORRECTED 2026-08-25

> ⚠️ **My earlier claim "no address anywhere" was wrong.** The scraped footer renders
> **`derech sara 25/2`** — a Latin transliteration of דרך שרה 25/2 — as plain text on every page,
> with **no city**, no link, and no schema markup. So an address does exist in the copy; what is
> missing is a _confirmed, structured, Hebrew_ one.
>
> Open questions for the owner: is this the real business address? Which city? Should it be public
> at all (a mobile-only locksmith may prefer a service-area listing)? Until answered, do not promote
> it into the `LocalBusiness` schema — a wrong or partial address is worse than none.
>
> The manifest still has **no `address` field**, so adding one is a roster-schema change. Original
> analysis below.
>
> ✅ **2026-10-13, owner:** the address is right, and it should be written in Hebrew. The footer now
> reads **דרך שרה 25/2** (`scripts/scraped-copy.mjs`, rule `footer-address-hebrew`).
>
> ✅ **2026-10-13, owner: the city is זכרון יעקב, postal code 3092325.** The footer of every page
> reads **דרך שרה 25/2, זכרון יעקב**. It was published in the `LocalBusiness` schema the same day,
> then withdrawn on the owner's answer: the Business Profile hides the address (a service-area
> listing, §B.4), so the site keeps it in the footer only and the schema stays country-only. The
> switch is the roster's `schema.address` (absent on purpose). Not in `areaServed`: the owner says
> זכרון יעקב is not a served city. If the profile ever shows an address, it must be this one, spelled the same.

### C.1b The manifest had no address field — RESOLVED 2026-10-13

> **Resolved 2026-10-13:** דרך שרה 25/2, זכרון יעקב 3092325 (owner) — in the footer only; the owner chose to keep it OUT of the `LocalBusiness` schema, as the Business Profile hides it (business-facts §C.1).

`roster/sites/3locksmiths.json` `schema` carries `type`, `priceRange`, `areaServed` and `sameAs` —
**no `address`**. No page renders one. For a `Locksmith` node this is now the largest local-SEO gap
left — the Business Profile it used to sit behind arrived 2026-09-05 (§B.4), and that profile is also
where the answer is: whatever it shows (or hides) is what the site should say. It is blocked on the
owner: a mobile-only locksmith may legitimately
have no public premises, in which case the correct answer is a service-area business on the Business
Profile side, not an invented address.

**Never invent an address to fill the schema.** Record the answer here first.

### C.2 The phone is correct but the links are not — FIXED 2026-08-17

> `scripts/fix-links.mjs` now normalizes every spelling of the business number — including the
> dead `tel:[phone]` shortcode — to the manifest's E.164 form (`tel:+972556601006`, 574 links in
> the export), and replaces the legacy personal `robiuzan@gmail.com` (which the scraped chrome
> displayed as visible text and `mailto:` on every page) with `contact.email`. Both are blocking
> CI checks. The `info@` address was **confirmed live** on 2026-08-24 — see §C.3.
> The historical record below is kept as written.

Verified against `content/site.json` across all 108 pages:

| `tel:` href         | Count | Verdict                                             |
| ------------------- | ----- | --------------------------------------------------- |
| `tel:0556601006`    | 385   | works; not E.164                                    |
| `tel:055-6601006`   | 114   | works; not E.164                                    |
| `tel:+972556601006` | 4     | correct form                                        |
| `tel:%5Bphone%5D`   | 3     | **dead — unresolved WordPress `[phone]` shortcode** |

The `tel:[phone]` placeholder is live on the homepage — **3 rendered `<a href="tel:%5Bphone%5D">`
anchors** (a raw grep returns 6, because the static export embeds a second copy of the markup in its
payload; count `href="tel:` to get the real number). Confirmed
2026-08-16 via `curl`). Those are dead click-to-call links on the highest-traffic page. See
`docs/optimization-backlog.md` §8.1 — this is a confirmed defect, not a 🔶.

---

### C.6 Accessibility statement — open owner questions, 2026-10-01

The statement was rewritten 2026-10-01 to claim only what is true (docs/dynamic-presence-plan.md
Phase 2 step 6). What only the owner can answer, each 🔶 until then:

| Question                                                                                   | Why it matters                                                                                                                                                 | Status |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Head count of the legal entity behind the site                                             | an accessibility coordinator is required from 25 employees (חוק שוויון זכויות לאנשים עם מוגבלות §19מב — threshold from secondary sources); none is named today | 🔶     |
| Legal entity, VAT status (עוסק פטור?) and average annual turnover                          | the תקנה 35ו exemptions (₪100,000 / ₪1,000,000 tiers)                                                                                                          | 🔶     |
| When the site first went live (before 26/10/2017?) and whether it ever met IS 5568 level A | the תקנה 35א existing-site provision                                                                                                                           | 🔶     |
| Can 076-599-1266 receive SMS?                                                              | the old statement offered "הודעת טקסט"; removed until confirmed                                                                                                | 🔶     |
| Who answers accessibility requests on the phone, WhatsApp and info@                        | the statement promises no response time; add one only if real                                                                                                  | 🔶     |
| On-site accommodations during a job                                                        | a sentence offering them was removed until confirmed                                                                                                           | 🔶     |
| A formal check by a מורשה נגישות                                                           | the statement says no external check was done; keep it true                                                                                                    | 🔶     |

### C.3 The business email is live — CONFIRMED 2026-08-24

> Queried the Cloudflare Email Routing rules for the zone: **`info@3locksmiths.co.il` is an enabled
> routing rule forwarding to `robiuzan@gmail.com`.** So the address genuinely receives mail, and it
> reaches the same inbox the site was previously exposing publicly.
>
> This resolves the last risk on the §4.2 fix: replacing the personal Gmail with `info@` sitewide
> changes **who the public sees**, not **who gets the mail**. No deliverability regression. The owner
> had already configured the routing — the website simply never used it.
>
> Note the destination is still a personal Gmail. That is fine for delivery, but if the business ever
> wants mail to survive a change of hands, the routing destination is the thing to revisit — not the
> address on the site.

### C.4 A US phone number was printed on the homepage — FIXED 2026-08-30

The homepage CTA button displayed **`(281) 843-8447`** — a Houston, Texas number inherited from the
gogo theme's US origin. It was live and visible.

It survived every check because **the `href` was correct**: `fix-links.mjs` had already normalised
it to `tel:+972556601006`, so the button dialled Israel while the text a human reads said Texas.
Link tests passed; the page still lied. Desktop visitors, who read a number rather than tap it, got
a US one.

Fixed by `scripts/claims.mjs` (`us-phone-number-in-cta`), substituting
`manifest.contact.phoneDisplay`. `scripts/check-claims.mjs` now blocks any US-format
`(NNN) NNN-NNNN` string sitewide (`foreign-phone-number`).

**NAP integrity has to be checked on what is displayed, not only on what is linked.**

### C.5 The phone number changed — 2026-09-02

The business moved from **055-6601006** to **076-599-1266** (E.164 `+972765991266`). Owner-supplied,
so it is a ✅, not a 🔶.

**WhatsApp deliberately stayed on +972556601006.** `076` is an Israeli non-geographic/VoIP prefix
and is not WhatsApp-capable, so pointing `contact.whatsappE164` at it would have turned conversion
goal #2 (CLAUDE.md §2) into a dead link on every page — the sticky CTA, /thank-you/ and the contact
block all read that one field. Confirmed with the owner on 2026-09-02. **This is the only place in
the codebase where 055-6601006 is still correct**, and `scripts/phone.mjs` exempts exactly it.

> **2026-11-04 — the copy still said otherwise.** Fifteen sentences in 13 modules told readers to
> WhatsApp "the same number" or "למספר 076", one said the line "מקבל גם וואטסאפ", and the stats
> card captioned the 076 number "מענה בטלפון ובוואטסאפ" on about 95 pages. All now point to the
> WhatsApp button ("בנייד, מהכפתור שבתחתית המסך" — the sticky bar is mobile-only), the caption reads
> "מענה טלפוני 24/7", and `scripts/check-claims.mjs` blocks the pairing (`whatsapp-on-076`).
>
> **Same day, after the deploy — the live audit found six more.** "שלחו הודעה למספר 076-599-1266"
> under the question "אפשר לקבל הצעת מחיר בוואטסאפ?" (/מחירון/), four "חייגו 076-599-1266 או
> שלחו הודעת וואטסאפ" with no pointer (121 twice — the B1 rework had dropped the earlier fix — 96,
> 194), and the /contact/ meta description. The regex rule tests the page as one flattened
> string, so it could not see them. `scripts/check-whatsapp-076.mjs` now checks one text block at a
> time (paragraph, list item, cell, heading, or a whole FAQ item): a message sent to the 076
> number always fails, and the 076 number beside WhatsApp fails unless the block points to the
> button ("כפתור") or carries a wa.me link. Mutation-tested against the six live strings, five
> variants and the approved wordings; check-claims runs it in prebuild.

Where the change had to be applied, and why it is not one edit:

| Layer                       | Mechanism                                                                 |
| --------------------------- | ------------------------------------------------------------------------- |
| roster → `site.config.json` | `ops/sync-manifest.ps1 -Confirm` — the only legal entry point (§3 rule 3) |
| app shell, schema, footer   | already read the manifest; no edit needed                                 |
| `content/enriched/*.mjs`    | 258 literals in 98 authored modules, replaced                             |
| renderer + pipeline         | 18 hardcodes, converted to read the manifest so they cannot drift again   |
| scraped WordPress chrome    | `scripts/phone.mjs` — a new pass; see below                               |

**Why the scraped chrome needs a pipeline pass.** The header CTA, the footer panel and the mobile
call strip are WordPress markup living in `content/site.json`, which may not be hand-edited (§3
rule 2) and which `npm run snapshot` re-fetches from an origin that still publishes 055-6601006.
`scripts/phone.mjs` runs last in both chains, rewrites every retired spelling, and **exits non-zero
if one survives** — so a future number change cannot half-land. Its `RETIRED` array is the list to
append to next time.

⚠️ **The WordPress origin still serves the old number.** Until the owner updates it there, a
`npm run snapshot` re-imports 055-6601006 into the chrome and `phone.mjs` corrects it on the same
run. That is by design, but it means the repo — not WordPress — is now the source of truth for the
displayed number.

#### C.5a Two "icons" are actually HTML copies of the old homepage — FOUND 2026-09-02

Chasing the last occurrences of the retired number out of `out/` turned up something bigger.

**`public/wp-content/themes/gogo/img/icons/favicon.ico` and `touch.png` are not images.** They are
**byte-identical** (`md5 2bce7dcb15ee07ce0a15c07557652150`) 391 KB HTML copies of the old WordPress
homepage. The scraper requested those icon paths, WordPress answered with a page rather than a file,
and the response was written under the icon's name. `content/site.json` `assets.headLinks` points
`icons.icon` and `icons.apple` at them, so `app/layout.tsx` declares them as the site's favicon and
Apple touch icon and both are copied to `out/`.

At a live, fetchable URL they published:

| Content                                  | Count each | Status elsewhere in this repo           |
| ---------------------------------------- | ---------- | --------------------------------------- |
| the retired phone number                 | 15         | fixed 2026-09-02 by `scripts/phone.mjs` |
| `tel:[phone]` — the dead shortcode       | 3          | §8.1, believed fixed since 2026-08-17   |
| `GoogleRating` badge — a fabricated 5.0★ | 1          | ⛔ `claims.mjs` FORBIDDEN, §B           |
| "ניסיון של 25 שנה"                       | 2          | ⛔ `claims.mjs` FORBIDDEN, §D           |
| `robiuzan@gmail.com`                     | 2          | 🔴 backlog §4.2, believed fixed         |

**Why this matters more than the two files.** Every content guard in this repo — `claims.mjs`,
`check-claims.mjs`, `check-typography.mjs` — reads `content/site.json` and nothing else. So these
two files sat outside all of them and quietly re-published claims the project had already decided
were policy violations. It is the same shape of miss as §rating in `claims.mjs`: the guard looked
in the one place the defect was not.

`scripts/phone.mjs` pass 2 now sweeps **every text file under `public/`**, identified by content
rather than by extension, and its self-verify covers them.

✅ **The favicon half is FIXED — 2026-09-03.** The site now ships a real icon set derived from the
brand mark by `scripts/assets.mjs` step 5 and declared in `app/layout.tsx`:

| Path                                       | What                                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `public/favicon.ico`                       | 16/32/48 PNG-in-ICO, 6.4 KB — also answers a bare `/favicon.ico`, which had been a **404** |
| `public/assets/icons/apple-touch-icon.png` | 180×180, opaque, 7.8 KB                                                                    |

Source: `public/wp-content/uploads/2025/11/3locksmiths_favicon.webp`, 70×70 (64×60 of actual mark).
Verified against the **rendered** export, not the source: 112 of 112 routes carry both links, and
zero reference `themes/gogo/img/icons` any more.

🔶 **Still open — the owner's call, not a code fix.** The two files themselves remain: 783 KB of
dead weight in the export, and the fabricated rating badge plus the 25-years claim and the personal
Gmail still inside them. They are now **unreferenced** — nothing in the export links to them, and
`assets.mjs` drops their `headLinks` entries — so deleting them is a clean, self-contained change.

> ⚠️ **A claim in the paragraph above was overstated and is corrected here (2026-09-03).** It said
> "an indexable stale clone of the homepage". Checked live: both URLs return `200` with an image
> `Content-Type` (`image/vnd.microsoft.icon` and `image/png`) **and `x-content-type-options:
nosniff`**, which forbids MIME sniffing — so neither is parsed or indexed as HTML. The real
> residual exposure is narrower but still real: anything that reads the raw bytes finds the
> personal email, the 25-years claim and the 5.0★ badge at a live URL.

🔶 **A sharper master would help.** The mark is only 70×70, so the 180 px Apple icon is a 2.6×
upscale. A ≥512 px master or an SVG would be crisper and would unlock an SVG `rel="icon"` plus a
web app manifest with 192/512 icons. Note the tracked logo `3-מנעולנים-לוגו.webp` contains the same
three-figure mark at 153×144 — higher resolution, but measurably **different artwork** (wider gaps
between figures, slimmer limbs), so adopting it is a brand decision, not a free upgrade.

## D. Services & pricing

| Fact                | Value                                                        | Status                      |
| ------------------- | ------------------------------------------------------------ | --------------------------- |
| Service list        | 30 service pages + 24 location pages                         | ✅ (in `content/site.json`) |
| Price ranges        | four rows in `content/enriched/_prices.mjs` (2026-11-04)     | 🔶 ranges — §D.1            |
| `priceRange`        | `₪₪`                                                         | ✅ manifest                 |
| Warranty ("אחריות") | on the work and the coding, **no fixed term**                | ✅ owner 2026-11-04 — §D.2  |
| Home / keypad bands | one band per job in `_prices.mjs` (2026-11-09)               | 🔶 chosen — §D.16           |
| VAT                 | every price includes VAT; every price table says so          | ✅ owner 2026-11-09 — §D.16 |
| Practices per job   | price by phone, fixed price, ownership check, pay after test | ✅ owner 2026-11-04 — §D.13 |
| Response time       | "כ-20–40 דקות" and similar, per city                         | 🔶                          |
| 24/7 availability   | **confirmed by the owner 2026-08-30** — see D.3              | ✅ owner instruction        |
| Key-type per model  | `keyModels[]` on brand pages — see D.5                       | ✅ B1 brands · 🔶 the rest  |

### D.1 Prices are authored, not sourced

> **Owner, in session 2026-11-04 — one four-row model.** On 2026-11-03 the same key type sat on
> different rows on different pages: a chip key was 200 – 350 ₪ on page 95 and the cost guide but
> 350 – 550 ₪ in 17 brand tables, and Push-Start was 300 – 600 ₪ in 18 legacy rows but 450 – 900 ₪
> in the same pages' spec tables. The site now has one set of rows, held in
> `content/enriched/_prices.mjs`:
>
> | Key type                            | Row         |
> | ----------------------------------- | ----------- |
> | מפתח מכני                           | 200 – 350 ₪ |
> | מפתח עם שבב · מפתח מתקפל עם שלט     | 350 – 550 ₪ |
> | מפתח חכם · Push-Start               | 450 – 900 ₪ |
> | שלט נפרד · פתיחת רכב נעול           | 300 – 600 ₪ |
> | מפתח חדש ללא מקור (no original key) | לפי דגם     |
>
> That settles which row a key type belongs to. It does **not** source the ranges: they stay 🔶
> and are never emitted as `Offer`. The ~20 rows that still contradict the model are reconciled
> page by page in Phase 3 (`scripts/check-prices.mjs`); until then some pages show the old rows.
> The homepage FAQ and calculator already use the four rows (2026-11-04), and so does Batch 0 —
> pages 95, 96, 9201, 9202 and 9204, reconciled the same day. That left 118 contradictions on
> other pages, the gate's ratchet baseline (`content/geo-ratchet.json`). The vetting guide (9204)
> also called our ranges what "the Israeli market" charges; we hold no market data, so it now
> presents them as the ranges we publish.
>
> **B1 — confirmed 2026-11-04.** The eight brand pages 121, 118, 122, 98, 119, 100, 109 and 117
> were reworked the same day; with them 90 contradictions remain elsewhere. They keep the modules'
> own technical statements, and the owner confirmed every line of the batch's claims sheet
> (`docs/claims-sheets/2026-11-b1.md`, 480 lines) in session: "all claims are true". That stands
> in place of the partner locksmith's sign-off the plan named. Subaru (124) stays unchanged as the
> control for the Peugeot title experiment.

Every `pricing[]` row in `content/enriched/<id>.mjs` (e.g. `"שכפול מפתח רכב סטנדרטי" → "200 – 350 ₪"`)
was authored during the enrichment pass. **None is traced to an owner-supplied price list.** They are
internally consistent, which is better than galbath's contradiction, but consistency is not
sourcing.

Before any pricing page is promoted or any `Offer` schema is emitted, the ranges need owner sign-off.
An `Offer` carrying an unconfirmed price is worse than no `Offer`.

### D.2 The warranty has no term

> ✅ **Owner, in session 2026-11-04: there is a warranty, on the work and on the coding, with no
> fixed term.** That settles the scope; it does not create a term. The approved wording is
> `אחריות על העבודה ועל הקידוד`. A duration — `שנה`, `עד שנה`, `30 יום`, `חצי שנה` — is still ⛔,
> because nobody has stated one, and `scripts/check-claims.mjs` blocks it (`warranty-term`).
>
> The scraped homepage FAQ said `אחריות מלאה של עד שנה`, in the accordion and in its FAQPage
> mirror, until 2026-11-04 — the one place on the site that stated a term. It was removed by
> `scripts/claims.mjs` (`home-faq-warranty-*`) and the guard above now fails the build if any
> term returns.

"אחריות" / "אחריות מלאה" appears throughout the authored copy with **no duration, scope or
exclusions**. Do not state a term. Do not let "אחריות מלאה" be read as a period. New copy uses the
approved wording above rather than "אחריות מלאה".

### D.3 "24/7" — ⛔ removed 2026-08-25, ✅ CONFIRMED AND RESTORED 2026-08-30

> ✅ **The owner confirmed 24/7 availability on 2026-08-30**, in response to this register's own
> question. That is the source; there is nothing further to verify.
>
> The published hours are now `openingHoursSpecification` **00:00–23:59, all seven days**
> (`scripts/enrich.mjs`), the chrome prints `24/7` (`lib/enrich/render.mjs`, `scripts/pages.mjs`),
> and the `always-open` blocking rules were removed from `scripts/claims.mjs` and
> `scripts/check-claims.mjs` — a guard that forbids a now-sourced claim is a guard that will be
> ignored. The rewrites that stripped 24/7 from the scraped homepage copy were deleted with them.
>
> **If the business ever stops answering overnight, this must be reversed in all five places.**
> The claim is only as good as the confirmation behind it, and it now appears in the schema, which
> is what Google reads.

**Independently corroborated 2026-09-05.** The Google Business Profile publishes `פתוח 24 שעות`,
read cold from `/maps/preview/place` (§B.4). So the claim now rests on the owner's confirmation **and**
on a public source any third party can check — the profile, the `openingHoursSpecification` we ship and
the visible copy all say the same thing. That is as well-sourced as any claim on this site gets.

✅ **CLAUDE.md §2 is corrected** (checked 2026-11-04): it records 24/7 as confirmed by the owner on
2026-08-30 and published by the profile since 2026-09-05, and no longer says the schema ships
08:00–18:00.

**The history is worth keeping**, because the defect was not "an unconfirmed claim" — it was a
self-contradiction. Until 2026-08-25 every page published `openingHoursSpecification` 08:00–18:00
(Sat 08:00–17:00) while the copy claimed 24/7, in the same HTML document, on the highest-value
pages on the site. Whichever half was true, the page was provably lying about the other.

That is the general rule this section exists to record: **a claim that contradicts our own
structured data is worse than an unsourced one**, because the contradiction is machine-detectable.
The fix was never "pick the friendlier wording" — it was to find out which half was true. Now that
the owner has, both halves say the same thing.

Previously removed from, and now restored across: the homepage `<title>` (`scripts/enrich.mjs`
`HOME_SEO`), the homepage feature card and FAQ accordion including its `FAQPage` JSON-LD mirror
(`scripts/claims.mjs`), the `/contact/` title (`scripts/pages.mjs`), and the authored modules
`77.mjs`, `93.mjs`, `94.mjs`.

The per-city response windows ("ברוב המקרים … תוך כ-30 עד 45 דקות") were authored, not measured.
They are hedged and remain 🔶 — but see D.4 for the version that was not hedged.

### D.4 The renderer defaults — a sitewide fabrication that shipped

**Incident, 2026-08-25.** `lib/enrich/render.mjs` had a `DEFAULT_STATS` array that renders on
every page which does not author its own `stats`. It asserted, as a four-item metrics strip
captioned "למה אנחנו **במספרים**":

| Rendered claim                 | Pages | Status                                        |
| ------------------------------ | ----- | --------------------------------------------- |
| `25+ שנות ניסיון במנעולנות`    | 61    | ⛔ manifest `foundedYear` is `null`           |
| `30–60 ד׳ זמן מענה ממוצע`      | 60    | ⛔ an unhedged averaged response-time promise |
| `100% אחריות מלאה על כל עבודה` | 62    | 🔶 no term, no scope                          |
| `אלפי לקוחות מרוצים`           | 59    | ⛔ 0 reviews (owner, 2026-09-05) — no source  |

`DEFAULT_FEATURES` added `7 ימים בשבוע` and a second warranty assertion on the same pages.

**Why it survived review:** every audit pass read the authored **modules** and checked them
against this file. None read the **rendered output**. A default in the renderer is invisible to
module-level review by construction — the modules were clean, and the pages were not.

**The guard:** `scripts/check-claims.mjs` reads `content/site.json` (what actually reaches the
browser) and fails the build on any ⛔ claim. It is part of the gate in CLAUDE.md §11. It found
four more instances within a minute of being written, all in scraped homepage HTML that no module
scan could ever have reached.

**Rule going forward:** anything added to `DEFAULT_STATS`, `DEFAULT_FEATURES` or any renderer
default is asserted on ~55 pages at once. It must be a description of what the business does, or a
✅ row in this file. Never a number, a duration, a guarantee or a count.

### D.5 Per-model key types on the brand pages — ✅ for the B1 brands, 🔶 for the rest

> **2026-11-04:** for Peugeot, Toyota, Hyundai, Kia, Mazda, Skoda, Suzuki and Renault the owner
> confirmed every model line on the B1 claims sheet (`docs/claims-sheets/2026-11-b1.md`). The other
> brand pages stay 🔶 until their own batch's sheet is confirmed.

`content/enriched/99.mjs` (פורד) now renders a `keyModels[]` grid: eight Ford models, each with
the key type we say is fitted to it, a button count, a model-year span and a price range.

**The prices are safe.** Every range restates a number already published in that page's
`pricing` and `specsTable`; the grid introduces none of its own.

**The key types are not sourced.** The model → key-type mapping (blade-with-chip on Fiesta,
flip-with-remote on Focus/Transit/EcoSport, smart key on Puma and late Kuga) is general Ford
market knowledge, and trims vary _within_ a generation — a Kuga ST-Line and a base Kuga of the
same year do not carry the same key. The copy hedges accordingly ("בגימורים גבוהים", "בדור
החדש"), but a hedge is not a source.

**What would confirm it:** the owner cuts these keys and is the only person who can sign the
mapping off. One pass down the eight cards, correcting the key type and the year span, closes
this. Until then the grid is accurate-as-hedged, not verified.

**Before this pattern is copied to the other 31 brand pages**, get that pass — otherwise one
unverified mapping becomes thirty-two.

**Update 2026-08-31 — the grid now shows three key TYPES, not eight models.** The copy declares
only three types across the eight cards (פוקוס, טרנזיט and אקוספורט all declare the identical
`מפתח מתקפל עם שלט`; קוגה, ריינג׳ר, מונדאו and פומה all declare flip-or-smart). Eight distinct
photographs could therefore only be made distinct by inventing differences no card claims — a
half-open blade, a twin pair, a split ring, staged wear. Cards that declare the same key now share
one image, and `intro` discloses it. Nothing on the page asserts a mapping as fact.

**The four questions that would buy a fourth picture — owner only:**

| Question                                                                                       | What it unblocks                                                                                            |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| For each of the eight models: one key type, or genuinely two? If two, from which year or trim? | The whole mapping; every hedge on the page                                                                  |
| Are the eight year spans right?                                                                | The `years` line on each card                                                                               |
| פומה — smart-key only in Israel, or does a trim ship a flip key?                               | "smart only" drops `או מתקפל`, moves it to a fourth plate, and yields the most distinctive frame in the set |
| פיאסטה — is the separate remote the common Israeli case, or the bare key?                      | Whether Plate A should show one object or two                                                               |

Until these come back the page stays hedged, which is the truth. The plates are named for the key
type and are brand-agnostic, so the answers change which plate a card points at — never invalidate
a generated image.

### D.6 The buttonless-key rows were wrong on every page that named a current model — CORRECTED 2026-09-01

**Found by the owner**, who looked at the key grid on the קיה page and said the picture was not his
customers' key. It was not an imagery defect. The grid is generated from each page's own
`specsTable`, and that row said the Picanto takes a plain chip key with no buttons. It does not.

Fifteen rows across the brand pages made that claim. Every one that named a car still on the road
was checked against retailer listings and OEM part numbers. **All seven were wrong.**

| Page     | Claimed                     | Actually                                                                                         | Evidence                                         |
| -------- | --------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| קיה      | `Picanto, Rio` chip key     | Picanto is a flip remote — 2-btn `95430-1Y600`, 3-btn `95430-G6600`, plus a smart key. Rio 3-btn | keyshop-online, car-keys.co.il, shop-locks.co.il |
| יונדאי   | `i10 / i20` chip key        | 3-btn flip, every generation — `95430-B9500`, `95430-K7000`, `95430-1JAB1`, `95430-Q0000`        | advanced-keys, keyshop-online                    |
| יונדאי   | `אקסנט / i25` chip key      | 3-btn flip `95430-J0700`, blade `81996-H5000`                                                    | key4, mk3                                        |
| סוזוקי   | `Jimny, Ignis` chip key     | Jimny 2018+ is a 2-btn remote flip, transponder on the board                                     | reidsremotes                                     |
| שברולט   | `Spark, Aveo` chip key      | Spark 3-btn remote head `A2GM3AFUS03`; Aveo 2-btn remote                                         | transponderisland, car-keys-online               |
| סובארו   | `אימפרזה / XV` chip key     | 3–4 btn flip `CWTWB1U811`; XV also 3-btn smart                                                   | car-keys-online, remkeys                         |
| מיצובישי | `ספייס סטאר / ASX` chip key | ASX 2-btn flip on `MIT11`; Space Star 2-btn remote head                                          | autokeystore, keyshop-online                     |

**The fix**, applied to all seven: the buttonless row keeps its description but stops naming a
modern car, and the model moves onto the flip row. Eight further rows make the same claim but hedge
it — "ישנות", "ותיקים", or commercial vans — and were left alone as defensible.

**The standard these corrections meet.** They are sourced to retailer listings and OEM part
numbers, **not to the owner**. That is a real improvement on what was published — which was sourced
to nothing — but it is not his word, and he has not personally confirmed a single row. Approved by
him on 2026-09-01 as good enough to publish on that basis.

**What this says about §D.5.** That entry warned the model-to-key-type mapping was unsourced and
should not be copied to 31 more pages unverified. A 7-of-7 error rate on the first rows actually
checked is the strongest possible confirmation. **The remaining rows — flip, smart, remote and card
— have NOT been audited.** Assume they carry a similar error rate until they have been.

### D.7 The 32-brand key-spec audit — 198 rows checked, 2026-09-01

Every row in every brand page's `specsTable` was checked against parts catalogues and OEM part
numbers, and each suspected error was then argued against by an independent reviewer before it was
accepted.

|                                                |                     |
| ---------------------------------------------- | ------------------- |
| Rows audited                                   | 198 across 32 pages |
| Flagged on first pass                          | 103                 |
| **Refuted** — the "fix" was worse than the row | **79**              |
| **Confirmed wrong or materially imprecise**    | **24 (12%)**        |

**The 12% corrects §D.6's warning.** That entry said to assume the 7-of-7 rate held site-wide. It
does not. The buttonless slice was pre-filtered to the worst possible shape — a row naming a
current high-volume car and claiming a no-button chip blade — and every row of that shape was
wrong. Swept across everything, including hedged rows about twenty-year-old cars, the rate is 12%.

**⛔ RULE FOR ANY FUTURE PASS: a North American part number is inadmissible evidence for button
count on this site.** It was the single most common cause of the 79 refutations. US keys are 315 MHz
and carry a panic button; the same car sold here is 433 MHz without one. Sourcing a US part yields
a count one too high, and would have introduced fresh errors across Toyota, Honda, Infiniti, Subaru
and Mitsubishi.

**The site's signature error is not the chip blade — it is "מתקפל".** Eleven of the 24 call a key
folding when it does not fold: Suzuki (whole brand), Isuzu, Dacia ×3, Nissan Micra, Subaru, Buick
Enclave, Ford Fiesta, plus Jeep and Mercedes in mirror image. **One of those eleven was mine** — I
"corrected" Suzuki on 2026-09-01 by moving the Jimny onto a folding row. Suzuki's factory key is a
one-piece remote head; the flip is an aftermarket conversion.

**Applied 2026-09-01:** the nine rows that cause a wrong quote or the wrong part on the van —
פורד פיאסטה (live, with a photograph), ג׳יפ WK2, שברולט Captiva, איסוזו D-Max, קאדילק אסקלייד,
ביואיק אנקלייב, סובארו, ניסאן מיקרה, BYD. The remaining 15 are text-only on pages with no key grid.

**The largest hole in the plate vocabulary: `key-remote-head-2btn`** — a one-piece key, fixed
blade, two buttons in a thick head. Needed by 20+ rows fleet-wide (Suzuki entire, Isuzu, Dacia,
Nissan Micra, Toyota 2006–2014, Mitsubishi non-smart, Peugeot 206, Opel Astra G, Renault Kangoo).
Every row needing it is today plate-less or at risk of being given a folding-key photograph — the
owner's original complaint, in a different brand. A second, smaller gap: `key-smart-2btn`.

### D.8 🔶 Three questions only the owner can answer

1. **A photograph of a Subaru Impreza or XV key (2012–2017).** The 4-button count is certain. That
   the blade does **not fold** rests on four suppliers filing 57497-FJ031 as a remote head key,
   contradicted by marketplace seller titles. No OEM diagram exists. One photo settles it.
2. **Geely — has he ever worked on a Coolray, Okavango or Emgrand in Israel?** The registry shows
   zero registrations of each. If he has never seen one, those rows go. If he services personal
   imports, they stay and get labelled as such — real work must not be deleted off his site.
3. **Isuzu D-Max 2020+ — which trims have push-button start and which turn a key?** Three of the
   five Israeli trims should be the cheaper turn-key job; the page quoted all five at the smart-key
   price until 2026-09-01.

### D.9 The key grid reached the other 30 brand pages — 2026-09-02

The `keyModels[]` grid now renders on all 32 brand pages. 218 model cards were added across the 30
pages that did not have one, at the owner's instruction, with the photographs deferred: every new
card omits `image` and falls back to the key glyph.

**§D.5 said not to copy this pattern to 31 more pages "unverified".** It was copied. What was done
instead of the owner's pass, card by card:

| Rule applied                     | Why                                                                                            |
| -------------------------------- | ---------------------------------------------------------------------------------------------- |
| Restate only, never extend       | Every card's model and key type already appears in that page's own `specsTable` or copy        |
| `buttons` omitted unless sourced | Present on 11 cards only, all traceable to §D.6/§D.7. A US part number over-counts by one      |
| "מתקפל" only where not flagged   | Elsewhere the neutral "מפתח עם שלט מובנה" — true of a flip and a fixed-blade remote head alike |
| Trim and year hedged             | "לפי הגימור", "מסרו שנת ייצור" rather than a single asserted mapping                           |

**This lowers the risk; it does not close §D.5.** The grid now restates the tables rather than
adding to them, so a wrong table is still a wrong grid — the exact failure the owner caught on קיה.
The difference is that no card can now be wrong in a way the page was not already wrong.

**Three brands carry a known, deliberate divergence from their own table**, because the §D.6/§D.7
evidence contradicts the row and the row was never corrected:

- **שברולט ספארק** — the table files it under "מפתח מתקפל"; §D.6 sourced it as a 3-button remote
  head (`A2GM3AFUS03`). The card says "מפתח עם שלט מובנה", which is true either way.
- **מיצובישי ספייס סטאר** — same shape: table says folding, §D.6 says 2-button remote head.
- **דאצ׳יה** — §D.7 counted three unapplied "מתקפל" flags on this page and does not say which
  rows. Every Dacia card uses the neutral phrasing.

**These three rows should be corrected in the tables themselves**, which would let the cards state
the shape plainly. It was left out of this change deliberately: correcting a `specsTable` is a
claim edit, and this change was scoped to a new section.

**What the owner still has to sign off**, unchanged from §D.5 and §D.8: the model → key-type
mapping itself and the year spans — done for the B1 pages on 2026-11-04 (§D.5), still open for
every other brand. **Before any photograph is attached to a card**, that page's cards must be
confirmed. Since 2026-11-05 a card gets its own per-model photograph rather than one of the nine
published key-type plates (§D.15); on a page outside B1 that waits for the owner's yes on the
brand's claims sheet. A wrong picture is what he complained about, and a glyph makes no claim at
all.

---

### D.10 There are no seasonal offers — ✅ OWNER, 2026-09-29

**No discount, special price or promotion exists.** Every `מבצע` in the authored copy is the verb
("לבצע"), and the only near-offer wording, `ללא עלות נוספת`, is a warranty-type promise that is
itself 🔶 (§D.2).

So any `%`, `הנחה`, `מבצע` (as a noun), `מחיר מיוחד` or countdown on a topbar, card, popup or
Business Profile post is ⛔ until the owner supplies, in writing, the service, the regular price it
is measured against, the discount, VAT status, the validity period and the conditions — and the
regular price itself is confirmed (§D.1, growth-roadmap critical path #8). Consumer Protection Law
§2(a)(13) treats a claim about "the regular price" as a material misleading statement.

The seasonal layer in `docs/dynamic-presence-plan.md` is therefore **advice, availability and safety
only**, by design and by the owner's decision.

### D.11 "השירות שלנו מתחיל תוך דקות" — ✅ OWNER, 2026-10-04

> ✅ **The owner confirmed it on 2026-10-04**, in session, answering the question this register's
> plan raised (`docs/dynamic-presence-plan.md` §6). The copy stays.

**What it covers** — a call gets answered and the service gets going within minutes:

- the homepage button `השירות שלנו מתחיל תוך דקות קבל מענה מהיר` (scraped WordPress markup, a
  `tel:` link, `data-cta="content-call"`) — the only place the button exists;
- the Audi page (`content/enriched/9502.mjs`): `תוך דקות ספורות נאמר לכם אם העבודה מתבצעת אצלכם…`
  and `…תשובה מדויקת בטלפון תוך דקות ספורות` — the same promise about the phone answer.

**What it does NOT cover:** an arrival time on site; a measured average (the ⛔
`30–60 ד׳ זמן מענה ממוצע` stays refuted, §D.4); the per-city `30–45 דקות` windows (still 🔶, §D.3).
The other `תוך דקות` sentences on the site are job durations (`מפתח מכני פשוט נחתך תוך דקות`) or the
hot-car safety warning — different statements, not settled by this row.

If the business ever cannot answer and start within minutes (overnight included — §D.3 says 24/7),
reword the button through `scripts/claims.mjs` and the two lines in `9502.mjs`, the same day.

### D.12 The wartime line — wording ✅ OWNER, 2026-10-04

`פועלים בכפוף להנחיות פיקוד העורף` — the announcement bar's `reduced` line
(`content/enriched/_campaigns.mjs` → `reduced`). The owner confirmed the wording on 2026-10-04.

It shows only while the fleet status switch says `reduced` (`docs/dynamic-presence-plan.md` §4.4;
`../Sys Admin/runbooks/fleet-status-switch.md`); otherwise it ships hidden on every page, inside a
`data-nosnippet` region. It promises no hours and no arrival time, and the site never repeats Home
Front Command alerts. Change the words only on the owner's say-so.

### D.13 Four practices on every job — ✅ OWNER, 2026-11-04

The owner confirmed in session, on 2026-11-04, that **all three locksmiths do all four of these on
every job**. They were 🔶 until then (§B.5 listed "a price quoted in advance" among the
unconfirmed profile claims) and they appear on ~98 pages and in the JSON-LD of ~80.

| Practice                                                     | Approved wording (use these, not stronger ones) |
| ------------------------------------------------------------ | ----------------------------------------------- |
| A price range is given by phone before the van is dispatched | `טווח מחיר נמסר בטלפון לפני היציאה`             |
| The agreed price does not change on site                     | `המחיר שסוכם אינו משתנה בשטח`                   |
| Ownership documents are always checked before a key is coded | `אימות בעלות לפני כל קידוד`                     |
| Payment only after the key is cut, coded and start-tested    | `התשלום בסיום, אחרי בדיקת התנעה`                |

**What this does NOT cover:** a price for a specific job before the make, model and year are known
(the range is per key type — §D.1, still 🔶); an arrival time (§D.3, §D.11); a warranty term
(§D.2). "מחיר קבוע" for a job that turns out to need more work is not covered either — the copy
already says "if something turns out more complex, we tell you before continuing", and that stays.

Because these are now ✅, the "what to check before choosing a locksmith" blocks may ask readers
to verify them — the business passes its own test.

**Vans — owner, 2026-11-04:** each of the three locksmiths works from an equipped van, so the
plural `הניידות שלנו` (33 pages) is true. It stays; new copy may use it.

### D.14 Job durations — ✅ OWNER, 2026-11-05

The live audit of 2026-11-04 found the hub pages (homepage, 95, 9201, 96, 9202, 9203) stating
longer work times than the brand pages the owner confirmed on the B1 claims sheet. Asked which is
right, the owner answered in session on 2026-11-05: **"choose the shorter time between the 2
options"**. These are the work times at the car, sitewide — never an arrival time (§D.11):

| Job                                               | Time                                                       | Was on the hub pages   |
| ------------------------------------------------- | ---------------------------------------------------------- | ---------------------- |
| Mechanical key, no chip                           | 10–20 דקות                                                 | 20–30                  |
| Cutting the blade (a step)                        | 5–10 דקות                                                  | 20–30                  |
| Chip key                                          | 30–45 דקות (older models 20–30)                            | 30–45                  |
| Flip key with remote / key with a built-in remote | 30–45 דקות                                                 | 40–60                  |
| Smart key (Push-Start, keyless)                   | 45–60 דקות, "עד כשעה"                                      | 45–90, "עד כשעה וחצי"  |
| Separate remote only                              | 20–30 דקות (some brands 20–40)                             | —                      |
| Restoration, no working key at all                | 60–90 דקות; a new-model smart key may take a little longer | 60–180, "עד שלוש שעות" |

Source of the values: the B1 claims sheet rows 23, 27–33, 106, 307 and 308. A page may still give
a brand- or model-specific time inside these ranges; a longer general range is a contradiction.

### D.15 Per-model key photographs — pipeline approved 2026-11-05

The key grids (§D.5, §D.9) get one picture per card, made from the owner's own photographs. The
owner decided the following in chat on 2026-11-05 (relayed by the user); nothing is attached yet.

| Decision                                     | What it means for a card                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The key photos are other businesses' images  | Found 2026-11-06: the photos in the owner's Drive folder are product images from sellers' websites (seller badges, a competitor's watermark, many US-market keys), not his own photographs. The user decided that day: use them only as generation references, never published; a photo with another business's mark on or beside the key, a US-market key (a red panic button) or a photo too small to copy is dropped, never painted out; the owner confirms every remaining photo, card by card, as the key he cuts for that Israeli model (`Media Studio/sites/threelocksmiths/owner-sheet.mjs`), and nothing is generated for a card he has not confirmed |
| One picture per model                        | Each card gets its own catalog image, `key-<brand>-<model>`. The nine type plates stay only on קיה (98, unchanged) and on the פורד (99) cards without a confirmed photo of their own; פיאסטה and פומה got theirs on 2026-11-08 (sheet brands2), and the section intro now says that some pictures show the model's own key                                                                                                                                                                                                                                                                                                                                     |
| Two-type cards show both keys                | Where the folder holds two photographs for the model, the hand holds both keys. With one photograph it holds that key, and the alt names that key only                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| The page alt is Hebrew, authored here        | `scripts/attach-key-images.mjs` writes `image` and `alt` into the module: the key type shown + ל + the card's model (ל- before a Latin-initial model). English appears only in the file name and in the catalog's own `alt`, which the card never renders                                                                                                                                                                                                                                                                                                                                                                                                      |
| B1 pages are confirmed                       | 121 פיג׳ו, 118 טויוטה, 122 יונדאי, 119 מאזדה, 100 סקודה, 109 סוזוקי, 117 רנו (§D.5, 2026-11-04) may take a picture as soon as it is published. The attach script holds this list itself                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Every other brand needs its own claims sheet | `docs/claims-sheets/<date>-<brand>.md`: each card's text, the key the owner's photograph shows, any proposed correction. Confirmed in chat before any card on that page is attached, then recorded here; the attach script refuses the page without `--allow <id> --ref "§D.n"`                                                                                                                                                                                                                                                                                                                                                                                |
| Corrections ship with the image              | A keyType, years or buttons correction the photograph reveals is a claim edit, and ships in the same commit as the picture                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Marks in the frame                           | Only what §G.1 (amended 2026-11-05) allows: the composited official logo and the car maker's genuine emblem. Every third-party watermark or stamp is removed from the references and rejected by QA                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

**What these images are, and are not.** They are AI renditions conditioned on the owner's
photographs, made with Google's image model (which embeds SynthID). They are **not job photos**
and not a photograph of any customer's key: never caption one as a real job, a real customer or a
real result (§G). Disclosure is repo-only, as in §G.1: the prompt files under
`Media Studio/prompts/threelocksmiths/`, approved as a toolkit batch digest, are the
synthetic-image record. These images never go to the Business Profile.

**The keychain** on every key is the one in the owner's keychain folder (seen 2026-11-06): a
brushed-steel tag cut in the shape of the company's three figures, in navy, orange and blue enamel,
with no lettering and no digits. Its reference images are themselves AI-generated (the owner's files).
It is the company's own mark, so it falls within the rule of 2026-11-05 that the only logo in the
pictures is שלושה מנעולנים. The reference used is the keychain alone on a plain background.
🔶 The owner may still object to the keychain appearing in every picture; nothing else about it is open.

**The English model names** in the slugs and the catalog alt are a translation made for the
pipeline, not the owner's wording. The Hebrew card text remains the claim.

**This repo is public.** The table below never carries a Google Drive id, URL or Drive file name:
the reference is named by its local file name and sha256 only.

**Sheet b1 — the owner's answers (2026-11-06, relayed by the user in chat).** The sheet
(`Media Studio/sites/threelocksmiths/sheets/confirm-b1.html`) covered the 56 cards of the seven B1
pages. **Confirmed as the key for its card (12):** סקודה פאביה, ראפיד, סקאלה, קודיאק · סוזוקי S-Cross ·
רנו קדג׳אר · טויוטה RAV4 · מאזדה 2, CX-60 · פיג׳ו 208, 5008 · יונדאי i30. **Skipped (35):** no usable
photo; those cards keep the glyph. **Photo right, card text wrong (9):** the photo showed another key
type than the card named; the owner said the photo is the Israeli key and left the wording to us
("שנה את הטקסט לפי מה שאתה חושב שנכון"). Each card now names its old key type(s) plus the
photographed one. The added key type is the owner's; the qualifiers (לפי הגימור, בגימורי Keyless,
בדגמי i-Cockpit, בדורות הוותיקים, יש גם גרסאות, למארז מתקפל) are our wording 🔶. These corrections
went live on 2026-11-06 in the deploy that shipped the first four pictures (the user's "put the 4 on the site then deploy"); the five cards without a picture yet show the corrected text with the glyph. Not committed at that deploy.

| Page | Model          | keyType before                         | keyType after                                             |
| ---- | -------------- | -------------------------------------- | --------------------------------------------------------- |
| 100  | סקודה סופרב    | מפתח חכם KESSY                         | מפתח מתקפל או מפתח חכם KESSY                              |
| 109  | סוזוקי אלטו    | מפתח עם שבב                            | מפתח עם שבב, או מפתח מתקפל                                |
| 109  | סוזוקי סוויפט  | מפתח עם ראש שלט ולהב קבוע              | מפתח עם ראש שלט ולהב קבוע, ובגימורי Keyless מפתח חכם      |
| 109  | סוזוקי באלנו   | מפתח עם ראש שלט ולהב קבוע              | מפתח עם ראש שלט ולהב קבוע, ובגימורי Keyless מפתח חכם      |
| 117  | רנו קליאו      | מפתח מתקפל, ובגימורים גבוהים כרטיס חכם | מפתח עם ראש שלט או מפתח מתקפל, ובגימורים גבוהים כרטיס חכם |
| 117  | רנו טראפיק     | מפתח עם שבב, בלי שלט מובנה             | מפתח עם שבב או כרטיס חכם                                  |
| 119  | מאזדה 5        | מפתח עם שבב או מפתח מתקפל              | מפתח עם שבב, מפתח מתקפל או מפתח חכם                       |
| 121  | פיג׳ו 308      | מפתח מתקפל עם שלט                      | מפתח מתקפל עם שלט, או מפתח חכם Keyless                    |
| 122  | יונדאי סנטה פה | מפתח מתקפל או מפתח חכם                 | מפתח מתקפל, מפתח חכם או שלט נפרד                          |

The notes under סופרב, אלטו, סוויפט, באלנו, קליאו, טראפיק, 308 and סנטה פה were adjusted to match
(the סופרב note said "המפתח נשאר בכיס", true only of the smart key).

**Sheet brands2 — the owner's answers (2026-11-06, relayed by the user in chat).** The sheet
(`Media Studio/sites/threelocksmiths/sheets/confirm-brands2.html`) covered the 168 cards of the 24
pages outside B1. **Confirmed as the key for its card, and with it the card's key type (30)** — this
is the page confirmation §D.9 asks for, for these cards only; cite it as `--ref "§D.15 brands2"`:

| Page          | Cards confirmed                                                                |
| ------------- | ------------------------------------------------------------------------------ |
| 99 פורד       | פיאסטה, קוגה, פומה (the page keeps its type plates until its own switch, §D.9) |
| 120 סיטרואן   | C3 Aircross, C4 Cactus, ברלינגו                                                |
| 123 מיצובישי  | ספייס סטאר, אאוטלנדר PHEV, L200                                                |
| 125 מרצדס     | GLA                                                                            |
| 127 אופל      | זאפירה, גרנדלנד, ויוארו                                                        |
| 128 BMW       | סדרה 3, i3                                                                     |
| 129 פולקסווגן | פולו, ג׳טה                                                                     |
| 9501 ניסאן    | קשקאי                                                                          |
| 9502 אאודי    | Q3, Q5                                                                         |
| 9503 ג׳יפ     | רנגלר TJ                                                                       |
| 9504 סיאט     | אטקה                                                                           |
| 9505 דאצ׳יה   | לוגאן                                                                          |
| 9506 ג׳ילי    | Geometry C                                                                     |
| 9507 BYD      | סיל, סיל U, סונג פלוס DM-i, האן, טאנג                                          |
| 9508 מיני     | קאנטרימן (R60)                                                                 |

**Not yet answered (138):** 7 cards whose photo shows another key type than the card names, and 131
without a usable photo (103 dropped, 28 without one). The owner will answer them later; until then
those cards keep the glyph and their text is unchanged. 21 of the dropped photos are US-style keys
with a red panic button on American makes (ביואיק, קאדילק, שברולט, קרייזלר, ג׳יפ); the sheet asks
whether the Israeli key has that button too.

**Batch incoming-b5 — photos the user filed (2026-11-10, relayed in chat).** The user collected 72 key photos
from the web for models that had no usable Drive photo, named each after its model and asked for a picture of
every one ("create new photos to all the new images that in the folder"), in the style of two example photos:
the key held before the car's steering wheel with its emblem, and before the upper rear of the car. For a card
whose photo shows a key type the card's text already names, that filing is the page confirmation §D.9 asks
for, for that card only; cite it as `--ref "§D.15 incoming-b5"` (pages 120, 123, 125, 126, 127 are outside
B1). The 19 photos whose key type differs from the card's text are not confirmed and wait for the owner's
answer; 6 were not usable (another make's key, a readable plate, red panic buttons). The user's rules for this
batch (2026-11-10): another shop's mark on a reference photo is allowed, because the key is drawn anew and any
picture showing the mark is refused; the real numerals of a car's dials, the real words on its steering-wheel
buttons and the car's own make and model badges may show when spelt right; garbled or misspelt lettering
never ships. Every picture also passed a two-reviewer eye check at full size and at card size before the
board; the user approved 16 on board 1cbd25f6 on 2026-11-11.

**Card-vs-photo cards — approved by the user (2026-11-11, in chat: "Waiting for the owner (26) approve
them").** 26 cards had a usable photo of another key type than the card's text (19 from batch incoming-b5, 7
from the Drive folder). The user approved the photos as right for their cards; this is the user's word, not
the owner's. As with sheet b1, each card keeps its old key type(s) and adds the photographed one; the
qualifiers (לפי הגימור, בגימורי Keyless / KOS / Keyless Access, יש גם גרסאות, במפתח הרגיל) are our wording 🔶.
Cite it as `--ref "§D.15 approved-2026-11-11"`. **Live 2026-11-12** (Cloudflare Pages fedfa242, the user's "publish,
place and deploy"): all 20 corrections, and pictures (batch b6, approval 9c8593ed) on 12 cards — שברולט קרוז, סוזוקי
SX4, רנו קנגו, טויוטה היילקס, פיג׳ו 307, מיצובישי קולט, ASX, אאוטלנדר, סובארו אימפרזה, לבורג, מרצדס ספרינטר, הונדה
HR-V. The אאוטלנדר frame failed the automated judges (object-mismatch) and was approved by the user on board
12bc3aec after an independent eye check found its key matches the reference. Corrected cards still without a
picture show the new text with the glyph: אוריס, C1, C4, אאוטבק, לגאסי, אקליפס קרוס, ג׳אז, סיוויק, אינסייט. The
מרצדס GLA picture from the same batch was not usable either; its card is unchanged. **Retry, live 2026-11-12** (board b0e73660, the user's "publish, place and deploy"): all ten now have a picture — the nine above and the GLA. Four frames (אקליפס קרוס, אאוטבק, סיוויק, אינסייט) failed all 8 automated tries and were approved by the user on that board after an independent eye check found the key and the keychain match their references and no fault visible at card size.

- **Changed (20):** the table below; notes adjusted to match. מיצובישי ASX and סובארו אימפרזה keep their
  button count, now tied to the key it describes.
- **No text change (1):** מרצדס ספרינטר. The photo is the same Mercedes fob as the GLA's, which the owner
  named FBS4 (2026-11-10); the card's "מפתח אינפרא עם שלט מובנה" already covers it.
- **Photo dropped, the page says otherwise (5)** — the user in chat 2026-11-12: "drop the photo". The page text
  stands; these cards keep the glyph and are on the owner's photos-needed list: אופל קומבו (the page's FAQ: קומבו 2012–2018 uses the פיאט דובלו
  key; the photo is an older Opel key) · דייהטסו אפלאוז (the page and its price row: a plain metal key
  without a chip; the photo is a 2000s remote key) · דאצ׳יה ג׳וגר (the page: the Hands-Free card looks like a
  thick credit card; the photo is a fob) · דאצ׳יה סנדרו and דוקר (one shared flip-key photo; the page: flip
  only "in some versions from 2021" and "chip or built-in remote" for דוקר).
- §D.8 question 1 stays open: the אימפרזה photo is the smart key, not the 2012–2016 remote-head key.

| Page | Model                | keyType before                               | keyType after                                                      |
| ---- | -------------------- | -------------------------------------------- | ------------------------------------------------------------------ |
| 101  | שברולט קרוז          | מפתח מתקפל עם שלט                            | מפתח מתקפל עם שלט, או מפתח עם שבב                                  |
| 109  | סוזוקי SX4           | מפתח עם שבב או מפתח עם ראש שלט               | מפתח עם שבב או מפתח עם ראש שלט, ובגימורי Keyless מפתח חכם          |
| 117  | רנו קנגו             | מפתח עם שבב, בלי שלט מובנה                   | מפתח עם שבב, או מפתח עם שלט מובנה                                  |
| 118  | טויוטה אוריס         | מפתח עם שלט מובנה                            | מפתח עם שלט מובנה, ובגימורים גבוהים מפתח חכם                       |
| 118  | טויוטה היילקס        | מפתח עם שלט מובנה, ובגימורים גבוהים מפתח חכם | מפתח עם שלט מובנה או מפתח מתקפל, ובגימורים גבוהים מפתח חכם         |
| 120  | סיטרואן C1           | מפתח עם שבב                                  | מפתח עם שבב, או מפתח מתקפל                                         |
| 120  | סיטרואן C4           | מפתח מתקפל עם שלט                            | מפתח מתקפל עם שלט, או מפתח חכם Keyless                             |
| 121  | פיג׳ו 307            | מפתח עם שלט מובנה                            | מפתח עם שלט מובנה, או מפתח מתקפל                                   |
| 123  | מיצובישי קולט        | מפתח עם שבב                                  | מפתח עם שבב, או מפתח מתקפל                                         |
| 123  | מיצובישי ASX         | מפתח מתקפל עם שלט                            | מפתח מתקפל עם שלט, או מפתח חכם KOS                                 |
| 123  | מיצובישי אאוטלנדר    | מפתח חכם KOS                                 | מפתח חכם KOS, או מפתח עם שלט מובנה לפי הגימור                      |
| 123  | מיצובישי אקליפס קרוס | מפתח חכם KOS                                 | מפתח חכם KOS, או מפתח עם שלט מובנה לפי הגימור                      |
| 124  | סובארו אימפרזה       | מפתח עם ראש שלט ולהב קבוע                    | מפתח עם ראש שלט ולהב קבוע, ובגימורי Keyless Access מפתח חכם        |
| 124  | סובארו אאוטבק        | מפתח חכם Keyless Access                      | מפתח חכם Keyless Access, או מפתח עם ראש שלט ולהב קבוע לפי הגימור   |
| 124  | סובארו לגאסי         | מפתח עם שבב או מפתח עם שלט מובנה             | מפתח עם שבב או מפתח עם שלט מובנה, ובגימורי Keyless Access מפתח חכם |
| 124  | סובארו לבורג         | מפתח חכם Keyless Access                      | מפתח חכם Keyless Access, או מפתח עם ראש שלט ולהב קבוע לפי הגימור   |
| 126  | הונדה ג׳אז           | מפתח עם שבב, ובדורות החדשים מפתח חכם         | מפתח עם שבב או מפתח עם שלט מובנה, ובדורות החדשים מפתח חכם          |
| 126  | הונדה סיוויק         | מפתח מתקפל, ובדורות החדשים מפתח חכם          | מפתח עם שלט מובנה או מפתח מתקפל, ובדורות החדשים מפתח חכם           |
| 126  | הונדה HR-V           | מפתח חכם Honda Smart Key                     | מפתח חכם Honda Smart Key, או מפתח מתקפל לפי הגימור                 |
| 126  | הונדה אינסייט        | מפתח עם שבב                                  | מפתח עם שבב, או מפתח מתקפל                                         |

**Per-card record** — one row per attached card, filled in the commit that attaches it.

| Page id | Model                  | Years      | Slug                          | Catalog key                                            | sha256           | Local reference file + sha256              | Key shown                                    | Confirmation source                | Owner yes                                                                                            |
| ------- | ---------------------- | ---------- | ----------------------------- | ------------------------------------------------------ | ---------------- | ------------------------------------------ | -------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 100     | סקודה פאביה            | 2007 ואילך | key-skoda-fabia               | 3locksmiths/gallery/key-skoda-fabia.webp               | 213adf0aaf92d16b | skoda-fabia.jpg bf6ffc2c05e4               | flip key                                     | sheet b1 #1                        | 2026-11-06, batch b658358f, board 197f7cb7                                                           |
| 100     | סקודה ראפיד            | 2013–2019  | key-skoda-rapid               | 3locksmiths/gallery/key-skoda-rapid.webp               | 389e2504552c1d25 | skoda-rapid.jpg 5c1af2e9354c               | flip key                                     | sheet b1 #2                        | 2026-11-06, batch b658358f, board 197f7cb7                                                           |
| 100     | סקודה קודיאק           | 2017 ואילך | key-skoda-kodiaq              | 3locksmiths/gallery/key-skoda-kodiaq.webp              | d4ecd96b817bcf23 | skoda-kodiaq.jpg af9c63f67f28              | smart key                                    | sheet b1 #4                        | 2026-11-06, batch b658358f, board 197f7cb7                                                           |
| 119     | מאזדה 5                | 2005–2015  | key-mazda-5                   | 3locksmiths/gallery/key-mazda-5.webp                   | 69396de375bcb71a | mazda-5.jpg cf04dd9e35f9                   | smart key ("HOLD" label as on the reference) | sheet b1 #19 (card text corrected) | 2026-11-06, batch b658358f, board 197f7cb7                                                           |
| 99      | פורד פיאסטה            | 2009 ואילך | key-ford-fiesta               | 3locksmiths/gallery/key-ford-fiesta.webp               | cde494eb518a0f20 | ford-fiesta.jpg a9cd2d6f09ac               | smart key                                    | sheet brands2 #1                   | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 99      | פורד פומה              | 2019 ואילך | key-ford-puma                 | 3locksmiths/gallery/key-ford-puma.webp                 | 7684f27dfb9d5779 | ford-puma.jpg 33d9fb50e283                 | smart key                                    | sheet brands2 #3                   | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 100     | סקודה סופרב            | 2015 ואילך | key-skoda-superb              | 3locksmiths/gallery/key-skoda-superb.webp              | 7ecd3fa49df10461 | skoda-superb.jpg 3b4edbfad149              | flip key                                     | sheet b1 #13 (card text corrected) | 2026-11-08, batch de5ee570, board a668350f                                                           |
| 109     | סוזוקי אלטו            | 2009–2015  | key-suzuki-alto               | 3locksmiths/gallery/key-suzuki-alto.webp               | 4014868a806476fa | suzuki-alto.jpg 5eebd9b3edab               | flip key                                     | sheet b1 #14 (card text corrected) | 2026-11-08, batch de5ee570, board a668350f                                                           |
| 109     | סוזוקי באלנו           | 2016 ואילך | key-suzuki-baleno             | 3locksmiths/gallery/key-suzuki-baleno.webp             | 4fae35b4e487e73c | suzuki-baleno.jpg 0915f2e5c657             | smart key                                    | sheet b1 #16 (card text corrected) | 2026-11-08, batch de5ee570, board a668350f                                                           |
| 109     | סוזוקי S-Cross         | 2013 ואילך | key-suzuki-s-cross            | 3locksmiths/gallery/key-suzuki-s-cross.webp            | ff2c08348b42279d | suzuki-s-cross.jpg 21309d17d8a5            | smart key                                    | sheet b1 #5                        | 2026-11-08, batch de5ee570, board a668350f                                                           |
| 117     | רנו קדג׳אר             | 2016 ואילך | key-renault-kadjar            | 3locksmiths/gallery/key-renault-kadjar.webp            | b0931a0119ee1afa | renault-kadjar.jpg d3a63568d2ff            | flip key                                     | sheet b1 #6                        | 2026-11-08, batch de5ee570, board a668350f                                                           |
| 119     | מאזדה 2                | 2007 ואילך | key-mazda-2                   | 3locksmiths/gallery/key-mazda-2.webp                   | 7a755883a2fd6b8b | mazda-2.jpg 91b58a58f3a9                   | smart key                                    | sheet b1 #8                        | 2026-11-08, batch de5ee570, board a668350f                                                           |
| 120     | סיטרואן C3 Aircross    | 2018 ואילך | key-citroen-c3-aircross       | 3locksmiths/gallery/key-citroen-c3-aircross.webp       | cb92e62d043239e0 | citroen-c3-aircross.jpg 83421d04724a       | smart key                                    | sheet brands2 #4                   | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 120     | סיטרואן C4 Cactus      | 2015–2020  | key-citroen-c4-cactus         | 3locksmiths/gallery/key-citroen-c4-cactus.webp         | 47c1da664763ba95 | citroen-c4-cactus.jpg 42784f1be72a         | flip key                                     | sheet brands2 #5                   | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 120     | סיטרואן ברלינגו        | 2009 ואילך | key-citroen-berlingo          | 3locksmiths/gallery/key-citroen-berlingo.webp          | 7da5b3c938ab639b | citroen-berlingo.jpg 9e7b26359f24          | flip key                                     | sheet brands2 #6                   | 2026-11-10, batch 17df8d60, board a50e748b (replaces the 2026-11-08 photo)                           |
| 121     | פיג׳ו 308              | 2008 ואילך | key-peugeot-308               | 3locksmiths/gallery/key-peugeot-308.webp               | 16d9a9ac0da8955a | peugeot-308.jpg 51c95457ab28               | smart key                                    | sheet b1 #20 (card text corrected) | 2026-11-08, batch de5ee570, board a668350f                                                           |
| 121     | פיג׳ו 5008             | 2017 ואילך | key-peugeot-5008              | 3locksmiths/gallery/key-peugeot-5008.webp              | 64186cd31ff1fc1d | peugeot-5008.jpg 5279da12940c              | smart key                                    | sheet b1 #11                       | 2026-11-10, batch 17df8d60, board a50e748b (replaces the 2026-11-08 photo)                           |
| 122     | יונדאי i30             | 2008 ואילך | key-hyundai-i30               | 3locksmiths/gallery/key-hyundai-i30.webp               | 73688ece32f06005 | hyundai-i30.jpg 13a2ae4f3777               | flip key                                     | sheet b1 #12                       | 2026-11-08, batch de5ee570, board a668350f                                                           |
| 122     | יונדאי סנטה פה         | 2007 ואילך | key-hyundai-santa-fe          | 3locksmiths/gallery/key-hyundai-santa-fe.webp          | 5748ba62c1665e3a | hyundai-santa-fe.jpg 7936d148df34          | separate remote                              | sheet b1 #21 (card text corrected) | 2026-11-08, batch de5ee570, board a668350f                                                           |
| 123     | מיצובישי ספייס סטאר    | 2013 ואילך | key-mitsubishi-space-star     | 3locksmiths/gallery/key-mitsubishi-space-star.webp     | 8db4bc748d2bbf62 | mitsubishi-space-star.jpg 370ace889135     | remote-head key                              | sheet brands2 #7                   | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 127     | אופל גרנדלנד           | 2018 ואילך | key-opel-grandland            | 3locksmiths/gallery/key-opel-grandland.webp            | 015ceccb22ba4008 | opel-grandland.jpg f1e24460fb22            | smart key                                    | sheet brands2 #12                  | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 127     | אופל ויוארו            | 2015 ואילך | key-opel-vivaro               | 3locksmiths/gallery/key-opel-vivaro.webp               | c5b02aa6240dc94a | opel-vivaro.jpg 633c8b6085d5               | flip key                                     | sheet brands2 #13                  | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 128     | BMW i3                 | 2014 ואילך | key-bmw-i3                    | 3locksmiths/gallery/key-bmw-i3.webp                    | 93c99f24364f84fc | bmw-i3.jpg e2496e465a06                    | smart key                                    | sheet brands2 #15                  | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 129     | פולקסווגן פולו         | 2009 ואילך | key-volkswagen-polo           | 3locksmiths/gallery/key-volkswagen-polo.webp           | 2f280b673ad136d7 | volkswagen-polo.jpg ba1be5ed359c           | flip key                                     | sheet brands2 #16                  | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 129     | פולקסווגן ג׳טה         | 2006 ואילך | key-volkswagen-jetta          | 3locksmiths/gallery/key-volkswagen-jetta.webp          | 549923acd06a4c80 | volkswagen-jetta.jpg 3deee5471dd3          | flip key                                     | sheet brands2 #17                  | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 9502    | אאודי Q3               | 2010 ואילך | key-audi-q3                   | 3locksmiths/gallery/key-audi-q3.webp                   | 792a9a75976cd05e | audi-q3.jpg afca4dd11543                   | smart key                                    | sheet brands2 #19                  | 2026-11-10, batch 17df8d60, board a50e748b (replaces the 2026-11-08 photo)                           |
| 9502    | אאודי Q5               | 2009 ואילך | key-audi-q5                   | 3locksmiths/gallery/key-audi-q5.webp                   | 151c6f7adb39e135 | audi-q5.jpg 031179232d19                   | smart key                                    | sheet brands2 #20                  | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 9507    | BYD סונג פלוס DM-i     | –          | key-byd-song-plus-dm-i        | 3locksmiths/gallery/key-byd-song-plus-dm-i.webp        | 41b50769dbf43760 | byd-song-plus-dm-i.jpg 1a644c6b42dc        | smart key                                    | sheet brands2 #27                  | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 9507    | BYD האן                | –          | key-byd-han                   | 3locksmiths/gallery/key-byd-han.webp                   | 03eae4655ccc5db3 | byd-han.jpg e290c6411a85                   | smart key                                    | sheet brands2 #28                  | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 9507    | BYD טאנג               | –          | key-byd-tang                  | 3locksmiths/gallery/key-byd-tang.webp                  | b50298d36b5e7666 | byd-tang.jpg bc532776517d                  | smart key                                    | sheet brands2 #29                  | 2026-11-08, batch 1192cada, board 6f1ed268                                                           |
| 128     | BMW סדרה 3             | 2005 ואילך | key-bmw-3-series              | 3locksmiths/gallery/key-bmw-3-series.webp              | 744ec57b268dc31c | bmw-3-series.jpg 31c500210f68              | smart key                                    | sheet brands2 #14                  | 2026-11-10, batch 17df8d60, board a50e748b                                                           |
| 9507    | BYD סיל U              | –          | key-byd-seal-u                | 3locksmiths/gallery/key-byd-seal-u.webp                | 722701859e648d1f | byd-seal-u.jpg ff24e23c7aec                | smart key                                    | sheet brands2 #26                  | 2026-11-10, batch 17df8d60, board a50e748b                                                           |
| 99      | פורד קוגה              | 2013 ואילך | key-ford-kuga                 | 3locksmiths/gallery/key-ford-kuga.webp                 | 194b5282758346ab | ford-kuga.jpg c31c37a44647                 | flip key                                     | sheet brands2 #2                   | 2026-11-10, batch 17df8d60, board a50e748b                                                           |
| 127     | אופל זאפירה            | 2005–2018  | key-opel-zafira               | 3locksmiths/gallery/key-opel-zafira.webp               | 8764df30e00bbc28 | opel-zafira.jpg 9fe29ce55367               | flip key                                     | sheet brands2 #11                  | 2026-11-10, batch 17df8d60, board a50e748b                                                           |
| 121     | פיג׳ו 208              | 2012 ואילך | key-peugeot-208               | 3locksmiths/gallery/key-peugeot-208.webp               | ec6e297746b6cb82 | peugeot-208.jpg 3fb523b288fb               | flip key                                     | sheet b1 #10                       | 2026-11-10, batch 17df8d60, board a50e748b                                                           |
| 117     | רנו קליאו              | 2006 ואילך | key-renault-clio              | 3locksmiths/gallery/key-renault-clio.webp              | 698fda8413b5f20b | renault-clio.jpg b1cb2d157478              | remote-head key                              | sheet b1 #17 (card text corrected) | 2026-11-10, batch 17df8d60, board a50e748b                                                           |
| 100     | סקודה סקאלה            | 2019 ואילך | key-skoda-scala               | 3locksmiths/gallery/key-skoda-scala.webp               | 44b1adde678750f5 | skoda-scala.jpg 3b4edbfad149               | flip key                                     | sheet b1 #3                        | 2026-11-10, batch 17df8d60, board a50e748b                                                           |
| 109     | סוזוקי סוויפט          | 2005 ואילך | key-suzuki-swift              | 3locksmiths/gallery/key-suzuki-swift.webp              | 2084bb69ae124606 | suzuki-swift.jpg e16e29ee0e60              | smart key                                    | sheet b1 #15 (card text corrected) | 2026-11-10, batch 17df8d60, board a50e748b                                                           |
| 117     | רנו טראפיק             | 2008 ואילך | key-renault-trafic            | 3locksmiths/gallery/key-renault-trafic.webp            | 1edaf73cbb263881 | renault-trafic.jpg eeb7c81534f7            | smart card                                   | sheet b1 #18 (card text corrected) | 2026-11-10, batch de5ee570, re-scored in r1, board a50e748b                                          |
| 9505    | דאצ׳יה לוגאן           | 2008–2013  | key-dacia-logan               | 3locksmiths/gallery/key-dacia-logan.webp               | 1cc8f4a85a99130c | dacia-logan.jpg 0a5c7ee7fd12               | separate remote                              | sheet brands2 #23                  | 2026-11-10, batch f316977c, board d99946f1                                                           |
| 9506    | ג׳ילי Geometry C       | –          | key-geely-geometry-c          | 3locksmiths/gallery/key-geely-geometry-c.webp          | bec4922e06293c5b | geely-geometry-c.jpg 365fbf36f0f9          | smart key                                    | sheet brands2 #24                  | 2026-11-10, batch f316977c, board d99946f1                                                           |
| 9508    | מיני קאנטרימן (R60)    | 2010–2016  | key-mini-countryman-r60       | 3locksmiths/gallery/key-mini-countryman-r60.webp       | f6b50609a40fef37 | mini-countryman-r60.jpg ed6ec7aefebb       | insert key                                   | sheet brands2 #30                  | 2026-11-10, batch f316977c, board d99946f1                                                           |
| 9504    | סיאט אטקה              | 2016 ואילך | key-seat-ateca                | 3locksmiths/gallery/key-seat-ateca.webp                | 57dbdbcabfe64189 | seat-ateca.jpg a3781d570a46                | smart key                                    | sheet brands2 #22                  | 2026-11-10, batch f316977c, board d99946f1                                                           |
| 118     | טויוטה RAV4            | 2013 ואילך | key-toyota-rav4               | 3locksmiths/gallery/key-toyota-rav4.webp               | eb915d7d58346095 | toyota-rav4.jpg 3a2d1031f641               | smart key ("A/C" label as on the reference)  | sheet b1 #7                        | 2026-11-10, batch f316977c, board b4d3a50b (user accepted the frame in chat)                         |
| 123     | מיצובישי אאוטלנדר PHEV | 2014 ואילך | key-mitsubishi-outlander-phev | 3locksmiths/gallery/key-mitsubishi-outlander-phev.webp | cfbd92be613506e8 | mitsubishi-outlander-phev.jpg 96da9972b33f | smart key                                    | sheet brands2 #8                   | 2026-11-10, batch 17df8d60, board a50e748b                                                           |
| 120     | סיטרואן ג׳אמפי         | 2016 ואילך | key-citroen-jumpy             | 3locksmiths/gallery/key-citroen-jumpy.webp             | 6dc2483ff94b6ba8 | citroen-jumpy.jpg 130500a52944             | flip key, steering-wheel background          | incoming-b5 #24                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 126     | הונדה אקורד            | 2008 ואילך | key-honda-accord              | 3locksmiths/gallery/key-honda-accord.webp              | d0aeecb6f264c0c5 | honda-accord.jpg 0c740adf96c2              | remote-head key, steering-wheel background   | incoming-b5 #39                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 122     | יונדאי i20             | 2009 ואילך | key-hyundai-i20               | 3locksmiths/gallery/key-hyundai-i20.webp               | 071069a8be464220 | hyundai-i20.jpg a398bf1b23ee               | flip key, steering-wheel background          | incoming-b5 #27                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 122     | יונדאי i25 / אקסנט     | 2011 ואילך | key-hyundai-i25-accent        | 3locksmiths/gallery/key-hyundai-i25-accent.webp        | 6ec2d73eabad5943 | hyundai-i25-accent.jpg 8f38e7e7bb1d        | flip key, rear-of-car background             | incoming-b5 #28                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 119     | מאזדה CX-3             | 2015 ואילך | key-mazda-cx-3                | 3locksmiths/gallery/key-mazda-cx-3.webp                | af3e7d256e124268 | mazda-cx-3.jpg ee64386b1647                | smart key, steering-wheel background         | incoming-b5 #19                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 119     | מאזדה CX-5             | 2012 ואילך | key-mazda-cx-5                | 3locksmiths/gallery/key-mazda-cx-5.webp                | f8aa67dafcbd0bdb | mazda-cx-5.jpg 1ac8a50d5de5                | smart key, steering-wheel background         | incoming-b5 #21                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 125     | מרצדס A-Class          | 2013 ואילך | key-mercedes-a-class          | 3locksmiths/gallery/key-mercedes-a-class.webp          | f7a12e6b48975a7d | mercedes-a-class.jpg 3c07feb92d35          | insert key, rear-of-car background           | incoming-b5 #34                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 125     | מרצדס ויטו             | 2004 ואילך | key-mercedes-vito             | 3locksmiths/gallery/key-mercedes-vito.webp             | 6f1ac2ab079f1dc5 | mercedes-vito.jpg 18fd41525bf9             | insert key, steering-wheel background        | incoming-b5 #38                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 123     | מיצובישי לנסר          | 2007–2017  | key-mitsubishi-lancer         | 3locksmiths/gallery/key-mitsubishi-lancer.webp         | 86b91211563087bd | mitsubishi-lancer.jpg 6d5cdf691e8a         | remote-head key, steering-wheel background   | incoming-b5 #32                    | 2026-11-11, batch ae5f9702, board 1cbd25f6                                                           |
| 127     | אופל אסטרה             | 2004 ואילך | key-opel-astra                | 3locksmiths/gallery/key-opel-astra.webp                | ec306ad84e408046 | opel-astra.jpg ab28b93bf604                | flip key, rear-of-car background             | incoming-b5 #42                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 121     | פיג׳ו 206              | 1999–2010  | key-peugeot-206               | 3locksmiths/gallery/key-peugeot-206.webp               | 7c661e8f824972ba | peugeot-206.jpg e474156b4845               | remote-head key, rear-of-car background      | incoming-b5 #25                    | 2026-11-11, batch ae5f9702, board 1cbd25f6                                                           |
| 117     | רנו קפצ׳ור             | 2013 ואילך | key-renault-captur            | 3locksmiths/gallery/key-renault-captur.webp            | 32a462623885c24f | renault-captur.jpg 4ab234459079            | smart card, steering-wheel background        | incoming-b5 #8                     | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 117     | רנו מגאן               | 2003 ואילך | key-renault-megane            | 3locksmiths/gallery/key-renault-megane.webp            | fd136f756eacee58 | renault-megane.jpg 943f7d029822            | smart card, rear-of-car background           | incoming-b5 #9                     | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 109     | סוזוקי ג׳ימני          | 2018 ואילך | key-suzuki-jimny              | 3locksmiths/gallery/key-suzuki-jimny.webp              | 873bc7cb5cedbfc7 | suzuki-jimny.jpg fe874b8cb860              | remote-head key, rear-of-car background      | incoming-b5 #6                     | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 109     | סוזוקי ויטרה           | 2015 ואילך | key-suzuki-vitara             | 3locksmiths/gallery/key-suzuki-vitara.webp             | 90ab9a3125b2c8b5 | suzuki-vitara.jpg cc81f4c78a95             | smart key, rear-of-car background            | incoming-b5 #7                     | 2026-11-11, batch ae5f9702, board 1cbd25f6                                                           |
| 118     | טויוטה יאריס           | 2006 ואילך | key-toyota-yaris              | 3locksmiths/gallery/key-toyota-yaris.webp              | 41546f867d4a90aa | toyota-yaris.jpg 1177748e04b1              | remote-head key, rear-of-car background      | incoming-b5 #12                    | 2026-11-11, batch ff189535, board 1cbd25f6                                                           |
| 101     | שברולט קרוז            | 2009–2016  | key-chevrolet-cruze           | 3locksmiths/gallery/key-chevrolet-cruze.webp           | 5644699377e616bd | chevrolet-cruze.jpg 8c47aabbf019           | chip key, rear-of-car background             | approved-2026-11-11 #1             | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 109     | סוזוקי SX4             | 2006–2014  | key-suzuki-sx4                | 3locksmiths/gallery/key-suzuki-sx4.webp                | da417952c75f4e42 | suzuki-sx4.jpg b7f7dc7f6137                | smart key, steering-wheel background         | approved-2026-11-11 #2             | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 117     | רנו קנגו               | 2008 ואילך | key-renault-kangoo            | 3locksmiths/gallery/key-renault-kangoo.webp            | caa762fb8675f733 | renault-kangoo.jpg 65df60abf7a4            | remote-head key, steering-wheel background   | approved-2026-11-11 #3             | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 118     | טויוטה היילקס          | 2016 ואילך | key-toyota-hilux              | 3locksmiths/gallery/key-toyota-hilux.webp              | 7aad56e7c4d49f9e | toyota-hilux.jpg 3570d3cff1d1              | flip key, rear-of-car background             | approved-2026-11-11 #5             | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 121     | פיג׳ו 307              | 2001–2008  | key-peugeot-307               | 3locksmiths/gallery/key-peugeot-307.webp               | ab20fae5bcd3c1c1 | peugeot-307.jpg ad108ada421e               | flip key, steering-wheel background          | approved-2026-11-11 #8             | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 123     | מיצובישי קולט          | 2004–2012  | key-mitsubishi-colt           | 3locksmiths/gallery/key-mitsubishi-colt.webp           | 951beec37898811b | mitsubishi-colt.jpg 62283761f3f1           | flip key, rear-of-car background             | approved-2026-11-11 #9             | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 123     | מיצובישי ASX           | 2010 ואילך | key-mitsubishi-asx            | 3locksmiths/gallery/key-mitsubishi-asx.webp            | 2bed81837288e884 | mitsubishi-asx.jpg e86827ce55bd            | smart key, rear-of-car background            | approved-2026-11-11 #10            | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 123     | מיצובישי אאוטלנדר      | 2013 ואילך | key-mitsubishi-outlander      | 3locksmiths/gallery/key-mitsubishi-outlander.webp      | 3ed8c728c6a132ff | mitsubishi-outlander.jpg cf0471451399      | remote-head key, steering-wheel background   | approved-2026-11-11 #11            | 2026-11-12, batch 9c8593ed, board 12bc3aec, over the judges (§D.15 approved-2026-11-11 note)         |
| 124     | סובארו אימפרזה         | 2012–2016  | key-subaru-impreza            | 3locksmiths/gallery/key-subaru-impreza.webp            | 2ca39676ff67c2d1 | subaru-impreza.jpg acf688d7814b            | smart key, steering-wheel background         | approved-2026-11-11 #13            | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 124     | סובארו לבורג           | 2016 ואילך | key-subaru-levorg             | 3locksmiths/gallery/key-subaru-levorg.webp             | 7767dc8df832c4ca | subaru-levorg.jpg 021f5c3365f0             | remote-head key, steering-wheel background   | approved-2026-11-11 #16            | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 125     | מרצדס ספרינטר          | 2006 ואילך | key-mercedes-sprinter         | 3locksmiths/gallery/key-mercedes-sprinter.webp         | 1a022d0286e05537 | mercedes-sprinter.jpg a49bba522a0e         | insert key, steering-wheel background        | approved-2026-11-11 #21            | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 126     | הונדה HR-V             | 2015 ואילך | key-honda-hr-v                | 3locksmiths/gallery/key-honda-hr-v.webp                | 0d0a00c038f27276 | honda-hr-v.jpg e8db2db0e676                | flip key, rear-of-car background             | approved-2026-11-11 #19            | 2026-11-12, batch 9c8593ed, board 139accbb                                                           |
| 118     | טויוטה אוריס           | 2007–2018  | key-toyota-auris              | 3locksmiths/gallery/key-toyota-auris.webp              | 3a421f4f9b29db66 | toyota-auris.jpg 8fa296a49ab2              | smart key, rear-of-car background            | approved-2026-11-11 #4             | 2026-11-12, batch 9c8593ed, board b0e73660 (retry)                                                   |
| 120     | סיטרואן C1             | 2005–2021  | key-citroen-c1                | 3locksmiths/gallery/key-citroen-c1.webp                | 65814970298a7775 | citroen-c1.jpg 528dd6e1eeee                | flip key, steering-wheel background          | approved-2026-11-11 #6             | 2026-11-12, batch 9c8593ed, board b0e73660 (retry)                                                   |
| 120     | סיטרואן C4             | 2011 ואילך | key-citroen-c4                | 3locksmiths/gallery/key-citroen-c4.webp                | 49db362b675cbcca | citroen-c4.jpg 298fbb9742ab                | smart key, steering-wheel background         | approved-2026-11-11 #7             | 2026-11-12, batch 9c8593ed, board b0e73660 (retry)                                                   |
| 123     | מיצובישי אקליפס קרוס   | 2018 ואילך | key-mitsubishi-eclipse-cross  | 3locksmiths/gallery/key-mitsubishi-eclipse-cross.webp  | 220b0e793d28139c | mitsubishi-eclipse-cross.jpg c2db587d70fd  | remote-head key, rear-of-car background      | approved-2026-11-11 #12            | 2026-11-12, batch 9c8593ed, board b0e73660 (retry), over the judges (§D.15 approved-2026-11-11 note) |
| 124     | סובארו אאוטבק          | 2010 ואילך | key-subaru-outback            | 3locksmiths/gallery/key-subaru-outback.webp            | f7728a5d096606d6 | subaru-outback.jpg d4279c892168            | remote-head key, steering-wheel background   | approved-2026-11-11 #14            | 2026-11-12, batch 9c8593ed, board b0e73660 (retry), over the judges (§D.15 approved-2026-11-11 note) |
| 124     | סובארו לגאסי           | 2004–2015  | key-subaru-legacy             | 3locksmiths/gallery/key-subaru-legacy.webp             | f7fe2229a3dd472a | subaru-legacy.jpg ef739d3014b2             | smart key, rear-of-car background            | approved-2026-11-11 #15            | 2026-11-12, batch 9c8593ed, board b0e73660 (retry)                                                   |
| 125     | מרצדס GLA              | 2014 ואילך | key-mercedes-gla              | 3locksmiths/gallery/key-mercedes-gla.webp              | 3c3c6d83bff60732 | mercedes-gla.jpg ec6a111fd735              | insert key, steering-wheel background        | sheet brands2 #10                  | 2026-11-12, batch 9c8593ed, board b0e73660 (retry)                                                   |
| 126     | הונדה ג׳אז             | 2008 ואילך | key-honda-jazz                | 3locksmiths/gallery/key-honda-jazz.webp                | 86112b475aa1a913 | honda-jazz.jpg e35ae7cdd0c2                | remote-head key, rear-of-car background      | approved-2026-11-11 #17            | 2026-11-12, batch 9c8593ed, board b0e73660 (retry)                                                   |
| 126     | הונדה סיוויק           | 2006 ואילך | key-honda-civic               | 3locksmiths/gallery/key-honda-civic.webp               | d4d39f42f1613fa1 | honda-civic.jpg f3c7310acae0               | remote-head key, rear-of-car background      | approved-2026-11-11 #18            | 2026-11-12, batch 9c8593ed, board b0e73660 (retry), over the judges (§D.15 approved-2026-11-11 note) |
| 126     | הונדה אינסייט          | 2009–2014  | key-honda-insight             | 3locksmiths/gallery/key-honda-insight.webp             | 00460991f909471b | honda-insight.jpg 86f125e3b436             | flip key, rear-of-car background             | approved-2026-11-11 #20            | 2026-11-12, batch 9c8593ed, board b0e73660 (retry), over the judges (§D.15 approved-2026-11-11 note) |

**Retry round r1 and batch b4 (2026-11-09/10, the user in chat).** The two judges had passed three live photos with faults an eye check found, so they were replaced in place under the same catalog keys: Peugeot 5008 (a flat grey slab the generator painted in the logo corner), Citroën Berlingo (a blacked-out block where the plate sits) and Audi Q3 (an orange cap the real key does not have; the description had invented it). Cards whose front or whole-car frames kept drawing number plates moved to the wheel background (`cards.json` `bgOverride`). Rule set by the user: a far, unreadable plate on a background car is allowed; a blanked plate panel or a painted patch is a fault. The Toyota RAV4 photo carries made-up raised tyre lettering, readable only when zoomed in; the user accepted that frame knowingly. The Mitsubishi Outlander PHEV photo could not be published at first: the catalog's upload crashed on its 29-character name (`D1_ERROR: LIKE or GLOB pattern too complex`, the sibling lookup in `Media Studio/src/index.js`). The Worker was fixed and deployed on the user's word the same day (version ddae074d) and the photo followed. Its key ring hangs from a loop at the bottom end, where the real key takes it at the top tab; the user approved the frame on the board with that note.

Held on the key glyph after every approved try failed, the key itself being drawn wrong: Mazda CX-60, Mitsubishi L200, BYD Seal, Nissan Qashqai, Jeep Wrangler TJ. Mercedes GLA has no photo yet, but it is ready for the next batch: its card text changed to FBS3/FBS4 after the owner's yes on what the audit called a smart-key photo (§D.16), and the owner then answered (relayed by the user in chat, 2026-11-10) that this photo shows the FBS4 key, the card's slot key.

**Held back: מאזדה CX-60 (119).** Approved on the board and published to the catalog on 2026-11-06,
then found faulty in calibration: the keychain's ring hangs from the bottom of the key, where it has
no hole. Eight further renders failed the same way or worse. The card keeps its glyph (`attach:
false` in the Media Studio card map); the faulty file stays in the catalog, unused. A real phone
photo of the key from the owner is the way forward.

### D.16 The rollout claims sheet — answered by Claude at the owner's request, 2026-11-09

The claims sheet for GEO rollout batches 1–7 (`docs/claims-sheets/2026-11-rollout.md`; interactive
copy on claude.ai) had three parts. The owner marked all 1,200 page lines on 84 pages as correct, then
wrote, on 2026-11-09: _"answer all the questions yourself (the ones I did not answer yet) with the
best and accurate answer possible after researching other main competitors' sites, and as long as
there is a consistency along the entire website"_. Claude answered the 106 questions, the 226
sitewide lines and page 9302's 11 lines, and the site was changed to match.

**How the answers were made.** Five research tracks (home-lock prices and times, car-key technical
facts, Israeli car-locksmith competitors, car keypads, local place names) read 60+ sources —
Midrag paid-price data (2025, VAT included), pro.co.il, d.co.il, carkeynow, keyforme, eyalock and
others, Silca / Ilco / Xhorse / kfz-dietrich catalogues, Dacia and Kia owner manuals, icar.co.il
Israeli trim listings, Wikipedia for place names, Israel Police / MDA for emergency numbers. Ten
reviewers then attacked the draft answers on two lenses (consistency, evidence) and 161 findings
were folded in; the general lines were marked and re-checked by a second agent each.

**Status: 🔶 chosen, not owner-supplied.** These rest on the owner's delegation of 2026-11-09, not
on his own price list or practice. They are the site's consistent position until he says otherwise.
Never emit any of them as `Offer`.

| Settled by the sheet                | Value                                                                                                                                                                                                                                                                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Home jobs — one band each           | `_prices.mjs` `HOME_PRICE`: opening 250 – 500 · cylinder 350 – 550 · security / Mul-T-Lock card 450 – 900 · multi-point mechanism 450 – 900 · interior lock 250 – 450 · broken-key extraction 250 – 350 · house-key visit 250 – 350 · ממ״ד seals 300 – 600 · ממ״ד mechanism 450 – 900 · card-protected key לפי דגם |
| Keypad jobs                         | `KEYPAD_PRICE`: disconnect (incl. locating) 300 – 600 · repair / board 300 – 600 · install or replace a unit 450 – 900                                                                                                                                                                                             |
| Which car row a key is on           | Inserted into a slot or ignition (CAS3, FOBIK) → 350 – 550, even with a START button; stays in the pocket → smart 450 – 900; FEM/BDC, FBS4, BMW G, Display Key → לפי דגם                                                                                                                                           |
| Coding-only, lost-key deletion      | By key-type row (no 200 – 350 coding row); deleting a lost key is included when a new key is coded                                                                                                                                                                                                                 |
| Night / Shabbat / holiday, distance | Never "no surcharge" and never an invented one: any effect is inside the range given by phone before dispatch                                                                                                                                                                                                      |
| Visit fee                           | Never promised either way: if a visit costs something when the work is declined, that is said by phone first                                                                                                                                                                                                       |
| Ownership / residence checks        | Car: licence + ID of the registered owner before coding **and before opening**; absent owner → written authorisation + IDs. Home: ID + an address document before opening a door (the owner's own 9205 line)                                                                                                       |
| "No damage"                         | Describe the method, not the outcome: `פתיחה מבוקרת בכלים ייעודיים, שנועדה למנוע נזק`                                                                                                                                                                                                                              |
| Child / animal locked in a car      | `100` or `101` first — an emergency call, not a locksmith call; us only after                                                                                                                                                                                                                                      |
| Times                               | The §D.14 total wins and process steps add up inside it; car opening 10–30 from the start of work; cylinder 15–30 (to ~45); door opening 5–15 / 10–20 / 30–60                                                                                                                                                      |

**Careful wording the owner can reverse** (11 sitewide lines asserted a fact only the business
knows; the site now says less until he confirms): cylinder stock in the vans, a cheaper second key in
the same visit, how the dispatching locksmith is chosen, warranty terms given in writing or orally,
EV / hybrid coding coverage, van gear running without outside power, proof of address for copying a
house key, landlord consent in a rented flat, keypad units carried in the van, Israeli-standard
parts, and "we don't sell an unneeded upgrade". The sheet's notes say what each would restore.

**VAT — ✅ owner, 2026-11-09: every price includes VAT**, in his words "i confirm that its include
VAT. BUT DO mention it in the pricing list". Consumer Protection Law §17ד requires the price offered
to a consumer to be the total price including VAT, and most competitors quote without it. The site
now says so on every price table — the column reads `טווח מחיר (₪, כולל מע״מ)` and the line under it
`כל המחירים כוללים מע״מ.` (`_prices.mjs` `PRICE_COLUMN`, `PRICE_VAT`; `lib/enrich/render.mjs`
`renderPricing`) — and under the homepage calculator's title (`scripts/scraped-copy.mjs`
`home-calc-subtitle`). If the business ever quotes before VAT, all of these must change the same day.

**Open — the owner must answer:** payment methods, a night or distance surcharge, a visit fee, a
warranty on supplied parts, and the vans' models (for underground parking). The site avoids all
five until he says.

The price gate learned the new bands the same day: `scripts/check-prices.mjs` **home-price-row**
(blocking) holds every home and keypad label to its band, and a FEM/BDC / FBS4 label to לפי דגם.

## E. Coverage

| Fact                 | Value                                                            | Status            |
| -------------------- | ---------------------------------------------------------------- | ----------------- |
| `schema.areaServed`  | `null` in the manifest — but **synthesised** at build, see below | ⚠️ was mis-stated |
| Claimed coverage     | "פריסה רחבה" — 56 pages; **not** the homepage title, see below   | 🔶                |
| Location pages       | 24 pages (23 cities/regions) under `/locations/` — §E.3          | ✅ (routes exist) |
| Withdrawn cities     | 7, on 2026-09-02 — see §E.1                                      | ✅ owner          |
| Named neighbourhoods | e.g. דיזנגוף, רוטשילד, פלורנטין, רמת אביב                        | 🔶                |

The location pages name specific neighbourhoods and streets, which is exactly what makes them pass
the doorway test — **but nobody has confirmed the business actually services those areas from a
mobile unit within the stated times.** A coverage claim the business cannot serve produces leads it
cannot fulfil and a claim it cannot defend.

**Two rows in this table were wrong, and both mattered.** `schema.areaServed` is `null` in the
roster manifest, but `scripts/enrich.mjs` synthesises `areaServed` from the location pages anyway
and publishes it as `{"@type":"City"}` nodes on ~100 pages — so the schema HAS been making a
machine-readable coverage claim the whole time this table said it made none. And the nationwide
claim was never in the homepage title: `HOME_SEO` says `מנעולן 24/7 לרכב ולבית`. Anyone planning a
coverage change from the old rows would have looked in the wrong place twice.

### E.1 Seven cities withdrawn — ✅ OWNER, 2026-09-02

The owner instructed that **the business no longer services** ירושלים, באר שבע, אשקלון, בית שמש,
כרמיאל, עכו and עפולה. All seven location pages were removed. That is the source; there is nothing
further to verify about the fact itself.

| Removed | id   | Origin                       | Redirect              |
| ------- | ---- | ---------------------------- | --------------------- |
| באר שבע | 144  | original WordPress permalink | 301 → `/אזורי-שירות/` |
| ירושלים | 146  | original WordPress permalink | 301 → `/אזורי-שירות/` |
| בית שמש | 9606 | generated by `NEW_LOCATIONS` | 301 → `/אזורי-שירות/` |
| אשקלון  | 9607 | generated by `NEW_LOCATIONS` | 301 → `/אזורי-שירות/` |
| כרמיאל  | 9613 | generated by `NEW_LOCATIONS` | 301 → `/אזורי-שירות/` |
| עכו     | 9614 | generated by `NEW_LOCATIONS` | 301 → `/אזורי-שירות/` |
| עפולה   | 9615 | generated by `NEW_LOCATIONS` | 301 → `/אזורי-שירות/` |

**Because the withdrawal is of SERVICE and not merely of pages**, every claim that the business
covers those cities had to go with them — not just the routes. Removed: eleven service assertions on
`/אזורי-שירות/` (meta description, intro, two `specsTable` rows, a guides subsection, a box
paragraph and four FAQ answers, one of which was mirrored into that page's `FAQPage` JSON-LD), and
the `/contact/` service-area sweep hardcoded in `scripts/pages.mjs`.

**What was deliberately KEPT**, because it is geography and not a coverage claim: מודיעין and לוד
still name ירושלים as somewhere the _customer_ drives or takes a train. Deleting those would damage
the local specificity that makes the pages pass the doorway test. Likewise **`שדרות ירושלים` in
כפר סבא is a street**, not the city — a find-and-replace on "ירושלים" would silently delete a real
neighbourhood from that page. Same trap: `הגליל` on four pages is the lock _cylinder_, and
`הצפון`/`הדרום` on the תל אביב page are Tel Aviv's own neighbourhoods.

### E.1.1 ⛔ The 301s do NOT fire — Cloudflare limitation, owner action required

**Measured against production on 2026-09-02, after deploying `public/_redirects`:**

| Request form                                | Result               |
| ------------------------------------------- | -------------------- |
| UPPERCASE `%D7%A9…` (nobody links this way) | **301 → the hub** ✅ |
| lowercase `%d7%a9…` (what Google indexed)   | **404** ❌           |

**Cloudflare Pages uppercase-normalises a rule's source path at parse time, then matches it
against the raw request path.** This site emits lowercase percent-encoding everywhere — sitemap,
canonicals, every authored href — so no exact-path rule can ever match a real URL. Writing the rule
in lowercase does not help (it is normalised); raw unencoded Hebrew does not help (same). A
`/locations/*` catch-all cannot be fenced, because the per-survivor rules that would protect the 25
live pages get normalised too.

**The asymmetry that hides it:** static _asset_ lookup **is** case-insensitive — both cases of a
live page return 200 — while _rule_ matching is case-sensitive. Hand-testing a live URL therefore
proves nothing about whether a rule matches. I asserted the opposite from a broken test (my
uppercasing also mangled `locations` → `loCAtions`, so I was probing a path that never existed) and
had to reverse it.

**So the seven withdrawn URLs currently 404 on the indexed form.** The pages are gone as intended;
what is missing is the signal-preserving 301. The shipped rules are a partial mitigation — they do
catch uppercase-encoded backlinks and crawlers.

**The fix is a zone-level Redirect Rule and it is the owner's to apply** (CLAUDE.md §13). The exact
expression, using `lower()` so both cases match, is written out in the header of
`public/_redirects`. Do not assume it has been done — verify with the curl in that same header.

⚠️ **This is fleet-wide.** Every sibling site with Hebrew slugs has the same latent defect:
galbath.co.il's uppercase rules catch only uppercase traffic, dalita.co.il's raw-Hebrew rules
likewise. None of them redirect the lowercase URLs their own sitemaps publish.

### E.2 "פריסה ארצית" → "פריסה רחבה" — 2026-09-02

With the Negev, the Jerusalem corridor and the western Galilee withdrawn, the surviving 25 cities
are Gush Dan, the Sharon, the Shfela, Haifa Bay, plus אשדוד and מודיעין. **"פריסה ארצית"
(nationwide) was then a claim the site's own `areaServed` visibly refuted** — the §D.3 failure mode,
and the machine-detectable kind.

It was reworded to **"פריסה רחבה"** in 95 places across 55 modules and 5 in `scripts/pages.mjs`.
This is a softening, not a sourcing: nobody has confirmed the service radius, so the phrase stays
🔶. What changed is that it is no longer an absolute claim contradicted by our own structured data.
`scripts/check-claims.mjs` was updated to track the new wording — **a guard that stops matching a
reworded claim silently reports zero**, which is how §D.4 happened.

Still open for the owner: is even "רחבה" right, and should the five pages that carry a coverage
phrase in their `<title>` or meta description carry one at all?

### E.3 Holon's two pages merged into one — ✅ OWNER, 2026-11-16

Not a coverage change: חולון is still served. Page 151 (`/locations/שכפול-מפתח-חולון/`, the
house-key page) was deleted and 301'd to page 147 (`/locations/שכפול-מפתחות-חולון/`), on the
owner's instruction the same day every city page was refocused on `שכפול מפתח רכב`. The two pages
had split one query in Search Console (`docs/geo-observations.md` §1.2).

- 147 took over a short home-key block from 151 — wording the owner had already approved on
  2026-11-09 (§D.16), not new claims.
- Location pages: 24, covering 23 places (נתניה keeps two). `areaServed` is unchanged.
- The 301 needs the same zone Redirect Rule treatment as §E.1.1 — `public/_redirects` only catches
  uppercase requests. **Created 2026-11-16** on the owner's instruction, appended to the zone's
  redirect ruleset (version 4, rule `c40c26029ce6487388954595ba4018df`, ref `holon_151_to_147`,
  query string kept), and verified live: lowercase and uppercase, with and without the slash, one
  301 to 147. The rule text is in `public/_redirects` under "MERGED TWIN". Deployed the same day,
  Pages deployment `b3f3c49b`.

---

## F. Analytics & verification

| Fact                        | Value                                         | Status                                    |
| --------------------------- | --------------------------------------------- | ----------------------------------------- |
| GTM container               | `GTM-KWGGH438` (shared, ~10 fleet domains)    | ✅ verified 200 on 2026-08-16             |
| GA4 property                | resolved inside the container by hostname     | 🔶 existence not verified for this domain |
| Search Console verification | `ifGKeC-eWQKeDqM1qDUOgGmDODCTE1vSalAmg7bGmEI` | ⛔ see §F.1                               |
| Web3Forms access key        | `cea18712-6fba-46ca-abb1-2f140806a35a`        | ✅ public by design                       |
| Lead form delivery          | reaches the owner's Gmail, but in **Spam**    | ✅ owner test 2026-11-05 — see below      |

> **2026-11-05 — the lead email lands in Gmail's Spam folder.** The owner's test reached the
> thank-you page and the email arrived, in Spam. The form markup was checked and is correct; the
> fix is in the mailbox, not the site: mark it "Not spam" and add a Gmail filter for
> `notify@web3forms.com` with "Never send it to Spam". If leads seem to stop, check Spam first.

> **2026-12-15 — the lead form's second copy (owner: "Full, like dangates"; the owner pre-approved the
> form and privacy-page changes).** The form still posts natively to Web3Forms and is redirected to
> `/thank-you/`, exactly as before. `public/assets/lead-app.js` (printed by `app/layout.tsx`, versioned by
> `scripts/form.mjs` into `site.assets.leadAppJs`) also posts each lead to the WebSquad lead app
> (`https://service.websquadinc.com/api/v1/public/lead`) behind a Cloudflare Turnstile check (widget
> "Lead forms 2 - IL"), with the visit's landing path, referrer, `utm_*` and click ids. No form markup or
> visible text changed. The site stores nothing in the browser and has no cookie banner, so there is no
> first-touch block; attribution is read from the current URL only, as on dangates.co.il. The Turnstile
> widget is rendered without a response field so no token reaches the Web3Forms e-mail. `/privacy-policy/`
> (`scripts/pages.mjs` `privacyBody()`, updated 15 בדצמבר 2026) names WebSquad, Cloudflare/Turnstile, the
> page/referrer/campaign data sent with the form, 36-month retention and the 30-day answer time.

### F.1 The verification token is hardcoded and drifts from the manifest — FIXED 2026-08-17

> The token now lives in the roster (`analytics.googleSiteVerification`), synced into
> `site.config.json`, and `app/layout.tsx` reads it from the manifest. Historical record below.

`app/layout.tsx:33` hardcodes `verification.google` as a string literal, while the roster manifest and
`site.config.json` both carry `analytics.googleSiteVerification: null`. The token works, but the
manifest is no longer the source of truth for it.

Fix direction: put the real token in the **roster manifest**, sync, and read it from
`manifest.analytics.googleSiteVerification`. Do not edit `site.config.json` directly.

---

## G. Imagery

| Fact                | Value                                                                                                                                                         | Status                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Content images      | vendored from the WordPress source under `public/wp-content/uploads/`                                                                                         | ✅ provenance: the original site                                       |
| OG card             | `3locksmiths/og.jpg` on `imgquarry.com`, sha256 pinned                                                                                                        | ✅ manifest `images.og`                                                |
| Photos of real jobs | —                                                                                                                                                             | 🔶 no evidence any image shows this business's own work                |
| People in images    | **AI-generated brand characters**, not real staff                                                                                                             | ✅ owner, 2026-08-30 — see §G.1                                        |
| Generated imagery   | **20 slots published** — 3 heroes, avatar, 4 homepage tiles, 3 homepage CTA photos, 9 key-type plates; per-model key photographs as they are attached (§D.15) | ✅ live 2026-08-31 – 2026-09-01; `node scripts/check-placeholders.mjs` |

The uploads are whatever the original WordPress site shipped. **Nobody has confirmed they are photos
of this business's own work** rather than stock. Do not caption an image as a real job, a real
customer or a real result without confirming it.

### G.1 AI-generated imagery — policy, 2026-08-30

Every photograph inherited from the WordPress source is stock imagery **of a different trade**: an
electrician at a breaker panel, a man drilling a fence, two people at a desktop PC, and — as the hero
on 111 pages — a hand unscrewing a **computer power supply**. No lock, key, cylinder or vehicle
appears anywhere.

The replacement is **AI-generated brand characters**, commissioned by the owner. Three recurring
figures, filed under the names אבי יחזקל, אביעד בן שושן and שרון אליקים.

**They are not photographs, and they are not the three real locksmiths.** This is a deliberate brand
choice (owner, 2026-08-30), and the rules follow from it:

- **Never name them on the site** — not in copy, alt text, a caption or a byline. A name attached to
  a synthetic face asserts a person who does not exist. This is also why `authorName` stays absent
  on all 12 guides (§A.2).
- **Never present one as a specific real job**, a real customer, or a real result.
- **Never imply a headcount from imagery.** The team fact (§A.2) is the owner's statement; the
  pictures are not evidence for it.
- Never a certificate, licence, rating, badge or review — §B.3 is what happens when that slips.

**No image containing legible text may ever ship.** That is not a style preference — it is a defect
found in the supplied set. Of the 16 commissioned images:

| Image             | Text defect                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `אביעד בן שושן 5` | the van reads **`3locksmith.co.il`**. The real domain is `3locksmiths.co.il`, and the singular form **does not resolve** — it is a dead address. |
| `שרון אליקים 6`   | the van shows a phone number that is pure gibberish (`(3&0) 12 9899-980`), plus a mangled domain                                                 |
| `אבי יחזקל 3`     | the polo logo renders as scrambled Hebrew rather than the brand name                                                                             |

A diffusion model cannot reliably render Hebrew, and it invents plausible-looking contact details. A
wrong phone number or a dead domain baked into a raster is the same class of defect as the US phone
number in §C.4 and the rating badges in §B.3 — invisible to every text-level guard, and directly
costly.

> **Amended 2026-11-05 — owner decision in chat, relayed by the user.** Generated text still never
> ships: any letter, digit or glyph an image model drew is a defect, whatever it says. Exactly two
> marks are now allowed in an image:
>
> 1. the official שלושה מנעולנים logo, **composited** onto the finished file as a watermark —
>    pixel-exact from the owner's own logo file, bottom-right, never drawn by a model;
> 2. the car maker's **genuine emblem** on the car and, where the real key carries it, on the key
>    (the per-model key photographs, §D.15). A misdrawn, mirrored or misspelt emblem is a
>    rejection, not a pass.
>
> Every third-party watermark, stamp, supplier mark or blank-maker mark (Silca, JMA, KeyDIY,
> Xhorse, Autel and the like) is removed from the reference photographs before they are used, and
> rejected by QA wherever it reappears in a render. Nothing else changes: no invented branding, van
> livery, signage, badge or rating (§B.3).

**Disclosure is repo-only**, by the owner's decision: the prompt files in
`Media Studio/prompts/3locksmiths/` record which images are synthetic and the exact wording behind
each one; for the per-model key photographs (§D.15) the record is the toolkit's prompt files under
`Media Studio/prompts/threelocksmiths/`. No visible label on the site. Google embeds an invisible
**SynthID** watermark in its own output; EXIF stripping does not remove it, and should not.

**Published 2026-08-31.** All 8 slots are live: `3locksmiths/hero.jpg` plus `gallery/hero-car`,
`hero-home`, `avatar` and `home-tile-1..4`. Every badge was audited at full resolution before
upload — four separate generations were rejected for growing a Hebrew wordmark the prompt forbade.

The three CTA-band photographs on the homepage (`Rectangle-4133738-1-1`, `-2`,
`Rectangle-4133739-1` — welding, a video intercom, a fence installer) were wrong-trade stock too.
They were replaced on 2026-08-31 by the catalog images `home-cta-1..3`. The nine key-type plates
followed on 2026-08-31 and 2026-09-01 (§D.5).

Run `node scripts/check-placeholders.mjs` for the current state of all 20 slots and of every
key-grid card.

---

## How to add a row

When you hit an unknown:

1. Do not state it. Write around it, or use a phrasing that is true without the unknown.
2. Add `// 🔶 confirm` beside the line in `content/enriched/<id>.mjs`.
3. Add or update the row in the right section above, with what you would need to confirm it.
4. Say so in your handoff so the owner sees the open question.

Facts that graduate to ✅ move up the chain: identity, NAP, schema and analytics belong in
**`Israeli services sites/roster/sites/3locksmiths.json`**, then sync down. Never edit
`site.config.json` directly.
