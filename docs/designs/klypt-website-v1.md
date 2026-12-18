# klypt website v1

*   **Author:** Ming Ming
*   **Status:** Proposed
*   **Date:** 2026-12-18
*   **Predecessor:** [concepts_brief.md](../../concepts_brief.md) (2026-12-12, last changed 2026-12-18)
*   **Scope:** both sites (the klypt page in `MaosterM/klypt`, and the sample-site template in a new private repo) plus the operational tools that feed them, measure them and judge round one.
*   **Source of truth:** once this document is approved, it wins over the brief for anything it covers. The brief stays as the record of how each decision was reached. A change to a decision is made here, not in the brief.

--------------------------------------------------------------------------------

## Overview

klypt is a one-person web design and development studio in the Klang Valley, run by Ming Ming. It has no website, no clients and no paid work yet.

What klypt sells is a fast, mobile-first one-page site for an appointment-based local business: services, packages or prices, opening hours, a map and a WhatsApp button. The price is "from RM X for a one-page site, larger sites quoted".

v1 is three things, launched together on **Monday 22 February 2027**, when the first outreach messages go out:

1.  **The klypt page.** One English page on klypt's own domain, for owners of gyms, salons and tuition centres who arrive from a cold WhatsApp message or a walk-in. Its one job is to get the owner to reply on WhatsApp or by email. It is written in the "I" voice and introduces the founder.
2.  **The gym sample.** One page for a made-up gym at `sample.<klypt-domain>`. It is built as a real client site with one `isConcept` switch turned on. That makes it two things at once: the proof prospects see, and the template every paid client site is copied from.
3.  **The operations.** One unshared Google Sheet (build log, prospect and reply log), a measurement record, a price worksheet, a one-page quote and terms template, a cost table, and the WhatsApp Business setup on Ming Ming's number.

Both sites are Next.js static exports (`output: 'export'`) served from Cloudflare Workers static assets on the free plan. The work is done solo at about 14 hours a week, against dated checkpoints.

## The Problem

Owners of gyms, salons and tuition centres in Subang Jaya, Petaling Jaya and KL often have only a Google listing or an Instagram account. Prices sit in story highlights, hours are missing, and nothing answers the questions people ask before booking. klypt wants to sell these owners a small site, and faces these problems:

*   **No track record.** With no client work, nothing shows that klypt can build what it sells.
*   **Every contact is cold.** The owner has no reason to trust an unknown number, and WhatsApp scams are common in Malaysia.
*   **The first thing a prospect sees is a link preview,** built on the sender's phone when the message is sent. It can't be fixed after sending.
*   **Owners can't judge technical proof.** A Lighthouse score or "LCP" means nothing to a salon owner.
*   **A round of outreach can't judge itself.** Without a written pass rule and a log that can score it, a poor result can't be traced to the page, the message or the price.
*   **The price can't go up once it's public,** and klypt has no delivery history to base it on.
*   **The sample would leak into client sites.** The things that keep the sample honest (`noindex`, the "sample site" bar, buttons that go to klypt's WhatsApp) are exactly what a paid client site must not ship. Each one fails silently if a client copy keeps it. A leftover `noindex` hides a paid site from Google without the owner noticing.
*   **The repo describes a different business.** `AGENTS.md` and the metadata in `app/layout.tsx` describe a studio selling "websites and web applications for businesses and teams" in the "we" voice. Coding agents follow those lines.
*   **The current config can't produce a static export.** `next.config.ts` turns on `cacheComponents` and `partialPrefetching`, which Next.js 16.5.1 doesn't support with `output: 'export'`.
*   **There's very little time.** One person at about 14 hours a week has roughly 110 to 120 hours before the 17 February freeze, and the holidays come first.

**The proposed solution, in short.** Build the gym sample first, as a client site with one switch, and have the build refuse any copy where the switch and the built output disagree. Measure the sample with one fixed method, and price the package from a timed private rerun of a client job. The klypt page then quotes the sample's dated lab results in plain words, states the price and what it includes, and sends every reply through WhatsApp or email with text that names the site it came from. Round one contacts 30 cold prospects, and a written rule table plus a log with fixed columns scores it.

## Goals

These are the criteria for success. Dates are 2027.

### The sites

*   **G1. Sample live first.** The gym sample is live in light theme on `sample.<klypt-domain>` and measured once with the fixed method by **Sunday 17 January**.
*   **G2. klypt page live.** The klypt page is live in light theme on klypt's domain by **Sunday 31 January**.
*   **G3. Complete, then frozen.** Both sites are feature-complete by **Friday 5 February** (dark themes included only if still in scope after 17 January). Copy is final, previews are checked and both sites are frozen by **Wednesday 17 February**. From then until round one closes, only logged fixes are deployed.
*   **G4. Every published number is traceable.** Each figure on the klypt page matches a line in the measurement record, names the test type (mobile lab test) and its date, and was measured on the sample's commit that is live. A figure that isn't in the record isn't on the page. A checklist that the sample's deploy script prints enforces this, not code (accepted risk: a forgotten step goes unnoticed).
*   **G5. A client copy can't ship sample behaviour.** The build fails when `isConcept` is off and the built output still contains the sample label, a `noindex` tag or klypt's WhatsApp number. It also fails when `isConcept` is on and the label or `noindex` is missing.
*   **G6. Definition of done in every theme that ships.** Both sites pass the `AGENTS.md` definition of done in each theme they ship: 375px and 1440px, keyboard only, reduced motion, no new axe issues, no console errors and no lint warnings. They also reflow at 320px and survive 200% zoom, and the sample bar never covers a focused element (WCAG 2.2, 2.4.11).
*   **G7. Link previews work.** Each site's built `out/index.html` has an absolute `https` preview image on its own domain. Before the freeze, both previews are checked on one Android phone and one iPhone, inside WhatsApp and Instagram.
*   **G8. Contact always works.** Every contact link works when tapped inside WhatsApp's and Instagram's own browsers on one Android phone and one iPhone. The WhatsApp number and email address also show as text that can be copied.

### The operations

*   **G9. The price isn't below cost.** The starting price is fixed between **1 and 7 February**, worked out as (rerun hours + 8) × RM 100 and checked against 5 to 10 public "from RM" prices from Klang Valley freelancers and studios. The founding rate is at or above that floor, or is a trade rather than a discount.
*   **G10. Round one can be scored.** 30 cold prospects, 10 per business type, are each logged with the decided columns and outcome codes, each on their own 14-day clock. The rule table gives pass, in between or fail when the round closes, about **Wednesday 24 March**.
*   **G11. Every reply has a known route.** Each reply is logged as one of: a reply in the outreach chat, the klypt page's pre-filled text, the sample's pre-filled text, an email with the klypt page subject, an email with the sample subject, or an email with no subject.
*   **G12. Ready to turn "interested" into "paid".** Before 22 February: the quote and terms template, the cost table, and WhatsApp Business set up (greeting and away messages for non-contacts only, a plan if the number is restricted, and the "I've moved" message written in advance).
*   **G13. The plan fits the hours.** The build is planned against 110 to 120 hours. Hours are logged weekly in fixed buckets from the first hour. A missed checkpoint fires the next cut on the cut order that same day.

## Non-Goals

*   **Deferred until after round one:** a blog, a separate pricing page, other languages on the site, a CMS, a second concept site, Lighthouse CI, uptime monitoring and Search Console. The lack of uptime monitoring is an accepted risk: a broken deploy during the freeze would look like a failed round.
*   **No contact form.** It would need a server, spam protection, PDPA handling and an email-sending service.
*   **No analytics or tracking of any kind,** including cookie-free Cloudflare Web Analytics, `?ref=` codes and batch codes. Cloudflare's dashboard traffic counts are read as a rough signal only and never published.
*   **No JavaScript animation.** No Motion library, no signature interaction (cut 1, applied up front), no smooth scrolling, scroll-linked animation, WebGL or page transitions. Motion is CSS transitions only.
*   **No published result for any named business.** A prospect's own measured result appears only in that prospect's private message.
*   **No field-data or compliance claims.** Only mobile lab results are published, and accessibility is described as what was checked and when, never as "WCAG compliant".
*   **No GitHub projects, showcase apps or hackathon entries presented as client work.**
*   **No clinics as a target** until Malaysia's healthcare advertising rules are checked.
*   **No Instagram DMs in round one.** To be reopened at the 31 January checkpoint if many prospects can only be reached on Instagram.
*   **No monthly care plan.** Changes after launch are paid per change.
*   **No priced offer for sites of 2 to 5 pages.** They are quoted per project.
*   **No template generator.** Making a client copy is a manual checklist plus the build check, not a script or a CLI. Fixes to the template don't flow back to existing client copies.
*   **No email hosting for clients.** Clients keep the email they already use.
*   **No legal review.** The PDPA rules are checked against the official guidance, which isn't legal advice.

## Open Questions

*   **Public name.** The site uses "Ming Ming" as a working name. Confirm the name shown on the site before the copy is final on 17 February.
*   **Founder photo.** A real photo for the about section, supplied by the founder. Confirm before 17 February.
*   **Reply window.** The default is "within one working day", stated in the contact section and the WhatsApp away message. Confirm it.
*   **Client hours a week.** The delivery formula N needs the hours a week Ming Ming can give one client job. Set it alongside the price, between 1 and 7 February.
*   **Map image for client sites.** Google's static map service needs an API key and a billing account, and screenshots of Google Maps come with Google's own attribution rules. Choose a source (for example an OpenStreetMap export with its attribution) before the first client copy. This doesn't block v1, because the sample uses an illustrated map.
*   **Domain.** Not bought yet. A `.com.my` needs SSM registration (week 1 decision). Every site address and `metadataBase` value waits on this.
*   **Cloudflare free plan.** Two checks are still to do: whether its terms allow a commercial site, and whether a client's account can add klypt as a member.
*   **Sample gym name.** Not picked yet. It has to be checked against Google Maps and the SSM register before 17 January.

## Critical User Journeys (CUJs)

### CUJ 1: A prospect with a website replies through the sample

*   **Given**: A salon owner has a slow website. Ming Ming ran the 5-run check on it 1 to 2 days ago and sends the "has-site v1" message from the WhatsApp Business number, with the owner's own dated result and a link to the gym sample.
*   **When**: The owner sees the link preview, opens the sample inside WhatsApp's own browser, reads the bar ("Sample site by klypt. <Name> is a made-up gym…") and taps any button.
*   **Then**: WhatsApp opens a chat with klypt's number and the text "Hi klypt, I saw the gym sample" already typed. The log row records the reply route as "sample pre-filled text".

### CUJ 2: A prospect with no website replies through the klypt page

*   **Given**: A tuition centre has only a Google listing with no prices. Ming Ming sends the "no-site v1" message, which names one checkable gap in the listing and links the klypt page.
*   **When**: The owner opens the klypt page, reads the price and the "Why not just my Google listing?" answer, and taps the WhatsApp button.
*   **Then**: WhatsApp opens with the klypt page's own pre-filled text. The log records "klypt page pre-filled text".

### CUJ 3: A prospect replies in the outreach chat

*   **Given**: Any outreach message has been sent.
*   **When**: The owner replies in the same chat, whether or not they opened a link.
*   **Then**: Ming Ming asks whether they saw the site, and logs the route as "reply in chat" with "says they saw the site" set to yes, no or not asked. A prospect who opened the page but replied in the chat looks the same as one who didn't open it. This blind spot is accepted.

### CUJ 4: An email from inside an in-app browser

*   **Given**: A prospect opens a site inside Instagram's or WhatsApp's own browser, where `mailto:` links often do nothing.
*   **When**: They tap the email link and nothing happens, so they copy the address shown as text and send an email from their mail app.
*   **Then**: The email arrives with no fixed subject. The log records "email, no subject". The fixed subjects ("Website enquiry (klypt page)" and "Website enquiry (gym sample)") only identify the site when the link itself works.

### CUJ 5: A walk-in

*   **Given**: Ming Ming visits a nearby business (never in the hours before iftar during Ramadan) and leaves a QR card.
*   **When**: The owner scans the card.
*   **Then**: WhatsApp opens with "Hi klypt, we met at your shop" pre-filled. The log records channel "walk-in".

### CUJ 6: Making a paid client site

*   **Given**: A client has paid the 50% deposit and sent their content (service list, prices, hours, photos and a transparent logo).
*   **When**: Ming Ming copies the private template repo, replaces the content object, sets `isConcept` to off, swaps the design tokens and runs the build.
*   **Then**: The build fails if the built output still contains the sample label, a `noindex` tag or klypt's WhatsApp number, and names what it found. Once it passes, the site deploys to the client's own Cloudflare account, where klypt is a member.

### CUJ 7: A logged fix to the sample during the freeze

*   **Given**: Both sites are frozen and a bug is found on the sample.
*   **When**: Ming Ming fixes it, logs the fix and deploys the sample.
*   **Then**: The same day, the sample is re-measured with the fixed method, a new line goes into the measurement record, the klypt page's figure is updated if it changed, and both link previews are checked again.

### CUJ 8: Judging one prospect

*   **Given**: A prospect's first message went out on day 0. Public holidays don't count as days.
*   **When**: Day 5 to 7 arrives with no reply, then day 14.
*   **Then**: One polite follow-up goes out on day 5 to 7. On day 14 the prospect gets one outcome code: none, refused, asked who, deferred (with a date), interested, quote or meeting, or paid. When the last prospect's 14 days end (about 24 March), the rule table is applied to all 30 together.

### CUJ 9: A keyboard user on a small screen

*   **Given**: A visitor uses only a keyboard on a 320px-wide screen at 200% zoom, on the gym sample.
*   **When**: They press Tab through the page.
*   **Then**: The skip link comes first, every focused element is fully visible and never covered by the sample bar, the focus ring reaches 3:1 contrast in the theme being shown, and nothing scrolls sideways.

## Technical Plan (Architecture)

### The shape of the system

There are two repos, three kinds of deployed site, and one unshared Google Sheet. Nothing runs on a server: every site is a folder of static files (`out/`) served by a Cloudflare Worker with static assets. Every link between the Sheet and the sites is a manual copy, by decision (figure sync option A).

```text
          Google Sheet "klypt round one" (unshared, outside every repo)
 ┌────────────┬─────────────────┬──────────────┬─────────────┬────────────┐
 │ Build log  │ Prospect &      │ Measurement  │ Price       │ Cost table │
 │ (hours by  │ reply log       │ record       │ worksheet   │            │
 │  bucket)   │                 │              │             │            │
 └─────┬──────┴────────▲────────┴──────┬───────┴──────┬──────┴────────────┘
       │ rerun hours   │ one row per   │ figure, date,│ price, founding rate,
       └──────────────►│ reply         │ commit, link │ N weeks (1–7 Feb)
                       │               ▼              ▼
                       │     ┌───────────────────────────────┐
                       │     │ MaosterM/klypt (public)        │
                       │     │ content/site.ts ← copied by    │
                       │     │ hand after each sample deploy  │
                       │     │ npm run deploy (laptop)        │
                       │     └──────────────┬────────────────┘
                       │                    ▼
                       │     Worker "klypt"  →  https://<klypt-domain>
                       │
                       │     ┌───────────────────────────────┐
                       │     │ <studio-org>/klypt-sample      │
                       │     │ (private, GitHub template)     │
                       │     │ content/business.json          │
                       │     │ KLYPT_CONCEPT=1 only in        │
                       │     │ npm run deploy:sample          │
                       │     │ postbuild: check out/          │
                       │     └───────┬───────────────┬───────┘
                       │             ▼               ▼  "Use this template"
                       │   Worker "klypt-sample"   client copy (concept off)
                       │   sample.<klypt-domain>   → Worker in the client's
                       │                             own Cloudflare account
                       │
   WhatsApp Business ◄─┴── wa.me/60…?text=… and mailto:…?subject=… links
   (Ming Ming's number)     on the klypt page and the sample
```

### 1. The static-export base (both repos)

Both repos share the same build setup. The sample repo is created from this repo *after* week 1's rules fix and static-export change land, so it inherits them.

*   **Next.js config.** `output: 'export'`. `cacheComponents` and `partialPrefetching` are removed (Next.js 16.5.1 doesn't support them with a static export). The Tailwind Turbopack loader stays. No `images` setting: the sites never use `next/image`, so an accidental `next/image` import fails the build instead of shipping unoptimised images.
*   **Images.** A small `Picture` server component renders `<picture>` with AVIF and WebP `<source>` elements at two or three widths, and an `<img>` with `width`, `height`, `alt`, and either `loading="lazy"` or `fetchpriority="high"` for the first image. The files are exported by hand with Squoosh into `public/images/`. An `<img>` inside `<picture>` passes the `no-img-element` lint rule.
*   **No client components.** Every component is a server component, so neither site ships any JavaScript of its own. Next.js still ships its framework runtime, and the measured figures include it. A "copyable" number or address is plain text with `user-select: all`, so one tap selects all of it. There's no copy button, because a copy button needs client JavaScript and the Clipboard API, which in-app browsers sometimes block.
*   **Contact links.** Each repo has its own two helpers: `whatsappHref(number, text)` gives `https://wa.me/<digits>?text=<URL-encoded text>`, with no "+" and no leading 0, and `mailtoHref(address, subject)`. The two repos copy this code instead of sharing a package: it's a few lines, and a shared package would tie client copies to klypt's repo.
*   **Icons.** `lucide-react` (ISC licence), imported one icon at a time so only the icons used are bundled. The WhatsApp button pairs a Lucide message icon with the word "WhatsApp".
*   **Fonts.** `next/font` downloads the chosen pair at build time and serves it from the site itself, with `font-display: swap`. Geist is replaced in the design step.
*   **Themes.** All colours are CSS custom properties in `app/globals.css`, with `color-scheme: light dark` on `:root` and one `@media (prefers-color-scheme: dark)` block that swaps the values. Components never contain theme logic. The file also holds every token `AGENTS.md` asks for: a `clamp()` type scale, 4px spacing, radii, shadows, a z-index scale, easing curves and durations, plus one `prefers-reduced-motion: reduce` rule that shortens or removes transitions.
*   **Metadata.** `app/layout.tsx` builds the metadata from the content file: `metadataBase` from the site address, the title, the description, and `openGraph` with an explicit 1200×630 PNG from `public/`. Both repos use an explicit image path, not the `opengraph-image` file convention, because the sample has to choose between two images.
*   **404 page.** `app/not-found.tsx` exports as `out/404.html` and repeats the contact links. Cloudflare serves it through `not_found_handling: "404-page"`.
*   **Cloudflare settings.** Each repo has a `wrangler.jsonc` that names the Worker, sets `assets.directory` to `./out`, sets `not_found_handling`, attaches the custom domain, and turns off the `*.workers.dev` address and preview addresses (`workers_dev: false`, `preview_urls: false`; check both on the first deploy). `public/_headers` sets security headers and long cache lifetimes for `/_next/static/*`.
*   **Commands.** `npm run dev` stays `next dev`, for fast editing only: no figure is ever measured from it. `npm run build` is `next build`, which writes `out/`. `npm run preview` builds, then runs `wrangler dev`, which serves `out/` the way production does, including `_headers` and the 404 page. `.claude/launch.json` points at `npm run preview`.
*   **Deploys.** `npm run deploy` runs `scripts/deploy.mjs` from the laptop (deploy option A). The script:
    1.  refuses to run if `git status --porcelain` shows uncommitted changes, so the live site always matches a commit;
    2.  runs `npm run build` (which includes the sample's postbuild check);
    3.  runs `wrangler deploy`;
    4.  prints the deployed commit and the checklist for that site. For the sample, the checklist is: re-measure today, add the record line, update the figure in klypt's `content/site.ts`, deploy klypt, and check both link previews.

    The script is Node, not an inline npm-script, so it behaves the same in PowerShell, and so it can set environment variables for the build without shell-specific syntax.
*   **Rollback.** `wrangler rollback` restores an earlier Worker version. A rolled-back sample version keeps its existing measurement record line, so no new measurement is needed. Klypt's figure must name that version's commit.

### 2. The klypt page (this repo)

*   **One content file, `content/site.ts`,** typed with `satisfies` so a missing field fails type-checking. The page, the metadata, the preview image's alt text and the 404 page all read from it. It holds:
    *   identity: public name, positioning line, audience ("gyms, salons and tuition centres"), area, SSM number (or `null` unless registered)
    *   contact: WhatsApp digits, the number as displayed, the page's pre-filled text, email address and subject "Website enquiry (klypt page)", reply window
    *   offer: starting price, founding rate and its end date, what's included, what's extra, what recurs yearly, per-change fee, "about N weeks" value, FAQ entries
    *   proof: the sample's address and `sampleResult` (load time in seconds, test type, measured date, sample commit, theme, report link), copied from the measurement record
    *   site: address (`metadataBase`), footer year
*   **Values that aren't known yet are `null`,** not placeholders. A section whose required values are `null` isn't rendered. So the page can go live on 31 January before the price is fixed, and "RM X" can never ship. The freeze checklist confirms nothing is `null` on 17 February.
*   **Sections,** in the decided order, each its own server component: skip link, hero (with WhatsApp button), the labelled gym sample (a screenshot of the sample's first screen labelled "Sample site", the plain-words result, the measured date and a link to the report), price with what's included and the three-question FAQ, how it works, who I am (photo, role, area), contact (who replies and when, WhatsApp button again, "Or just reply to the message I sent you", number and email as copyable text), footer.
*   **Indexing.** The klypt page is indexable. `app/robots.ts` allows everything and `app/sitemap.ts` lists the one address.

### 3. The gym sample template (new private repo)

*   **Repo.** `<studio-org>/klypt-sample`, private, marked as a GitHub template repository so "Use this template" makes a client copy with no shared history. Its `AGENTS.md` facts are rewritten before the first agent session: gym sample and client starter, CSS only, Cloudflare static export, no effect libraries.
*   **Business content, `content/business.json`,** with its type and comments in `content/business.ts`, which imports the JSON and checks it with `satisfies BusinessContent`. It holds: name, tagline, services, packages with prices, opening hours, area, map, photos, the client's WhatsApp digits and pre-filled text, an optional email, the site address and the footer year.
    *   **Why JSON:** making a client copy becomes "replace one data file", and the real-build test can plant values by editing JSON instead of TypeScript source.
    *   **The template's WhatsApp digits are an empty string.** The sample never uses them.
*   **klypt's own details, `content/klypt.json`:** klypt's WhatsApp digits (current and any earlier numbers), klypt's email, the sample's address and the label wording. It's JSON so both the site and the plain-Node check script can read the same file. In this repo, it's the one place klypt's number lives.
*   **The switch.** `isConcept` is `true` only when the build runs with `KLYPT_CONCEPT=1`. It's off by default, so a fresh client copy starts off. Only `npm run deploy:sample` and `npm run preview:sample` set it. One module, `lib/concept.ts`, turns the switch into everything concept-only:

    | Behaviour | Concept on (the sample) | Concept off (a client) |
    |---|---|---|
    | Label bar | shown on every screen | absent |
    | `<meta name="robots">` | `noindex, nofollow` | absent |
    | Sitemap | empty | the one site address |
    | WhatsApp target and text | klypt's number, "Hi klypt, I saw the gym sample" | the client's number and text |
    | Email link | klypt's address, "Website enquiry (gym sample)" | the client's address, or none |
    | Preview image | `og-sample.png` (labelled) | `og.png` |

    `app/robots.ts` allows crawling in both modes. A `Disallow` would stop search engines from reading the `noindex` tag.
*   **The label bar** is sticky at the top. `scroll-padding-top` matches its height, so a focused element scrolled into view is never hidden behind it. On short viewports (such as 200% zoom on a phone) a height media query makes it static, so it scrolls away instead of covering the screen.
*   **The build check, `scripts/check-concept.mjs`,** runs as `postbuild`, so every `npm run build` (and every deploy) runs it. It scans what actually ships: every `.html`, `.txt`, `.xml` and `.js` file in `out/`, including the `.txt` page data that Next.js writes next to each page. It fails the build, listing each file and match, when:
    *   **concept off:** any of klypt's numbers or its email, the label wording, `og-sample.png` or a `noindex` appears anywhere in `out/`, or `out/index.html` has no `wa.me/` link.
    *   **concept on:** `out/index.html` lacks the label or `noindex`, or the site address in the built page isn't the sample's address. That last rule stops a client copy from being built in concept mode by mistake.

    *   **In both modes,** the check also refuses to run while a `.check-test-in-progress/` folder exists, unless the test runner started it.
    *   **Its top comment** says it's an abstraction ahead of a second use, and that the first client copy is that second use (`AGENTS.md`).
*   **Testing the check, `scripts/test-concept-check.mjs`** (`npm run test:check`, template repo only). It runs six real `next build`s with values planted in `content/business.json`. For each case it checks both the exit code and the reason the check printed. Before planting, it copies the original files into the lock folder `.check-test-in-progress/`. It restores them when it finishes, when it's interrupted, and the next time it starts if a crash left the lock behind. While the lock exists, normal builds and deploys refuse to run, so a planted leak can't ship.
*   **Sections:** label bar (concept only), skip link, hero, services, packages, opening hours, map, contact (WhatsApp button and copyable details), footer (in concept mode, "Sample site by klypt" links to the klypt page).
*   **Map.** The sample uses an illustrated area map as an inline SVG, with no pin. A client site uses a static map image that links to Google Maps. The content type allows both.
*   **Photos** show the space and the equipment, never a person captioned as staff. Each photo's source and licence goes in `docs/image-licences.md`.
*   **Making a client copy** follows `docs/new-client-copy.md`: use the template, rewrite the `AGENTS.md` facts, replace `content/business.json`, the tokens, the photos and `og.png`, set the site address, point `wrangler.jsonc` at the client's account and domain, run `npm run build` (concept off, check passes), deploy, then measure with the fixed method.

### 4. The operations

*   **The Sheet "klypt round one"** is owned by Ming Ming and shared with no one. It has five tabs:
    *   **Build log:** date, hours, bucket (one-off starter / design per site / build per site / checks and measuring / deploy), site (klypt, sample or rerun), note. A weekly total sits next to the 14-hour target and the next checkpoint.
    *   **Prospect & reply log:** the columns decided in the brief, plus "screened since the last qualified prospect" (which gives the 1-in-3 count without storing businesses that didn't qualify), the quick-check result, the 5-run date, the reply language and a "do not contact" flag. Reply route uses the six values in G11.
    *   **Measurement record:** date, target (sample or prospect ID, never a business name), address, commit (sample only), Lighthouse version, theme, the five runs, the medians, report link, and whether it's published.
    *   **Price worksheet:** rerun hours (summed from build-log rows marked "rerun"), the 8-hour overhead, the RM 100 rate and the floor; 5 to 10 public prices with source and date; the founding rate; the per-change fee; and N = ⌈(rerun hours + 8) ÷ client hours a week⌉ + 1.
    *   **Cost table:** item, one-off cost, yearly cost, who pays, whose card, auto-renew.
*   **Documents (unshared Google Docs):** message templates (has-site v1, no-site v1, the follow-up, "I've moved"), the plan for a restricted number, and the one-page quote and terms template.
*   **WhatsApp Business on Ming Ming's number:** business profile (klypt, area, website, email), greeting and away messages sent only to people not in contacts, and the reply window stated in the away message.
*   **QR card:** a printed QR code for the walk-in link (`wa.me` with "Hi klypt, we met at your shop"). Printing goes in the cost table.
*   **The manual links,** each with a trigger:
    *   sample deployed → re-measure the same day → record line → klypt's `sampleResult` → deploy klypt (printed by the sample's deploy script)
    *   price fixed (1 to 7 February) → klypt's offer fields → deploy klypt
    *   any reply → one log row the same day

### 5. Hours budget

These are planning estimates written during drafting, not measurements. After week 2, compare the build log with this table.

| Work | Low (h) | High (h) | Needed by |
|---|---|---|---|
| Accounts: SSM decision, domain, DNS, GitHub organisation, Cloudflare, terms check, domain email with SPF, DKIM and DMARC | 5 | 8 | week 1 |
| This repo: rules fix, static-export change, Wrangler, deploy script | 4 | 6 | week 1 |
| Create the sample repo and rewrite its rules | 1 | 2 | week 1 |
| Sample: design direction, light theme | 4 | 8 | 17 Jan |
| Sample: content, switch, build check and its real-build test, sections, metadata, 404 | 16 | 25 | 17 Jan |
| Sample: photos and licences, image export, illustrated map | 4 | 7 | 17 Jan |
| Sample: first measurement and record line | 1 | 2 | 17 Jan |
| klypt page: design direction, light theme | 4 | 8 | 31 Jan |
| klypt page: content file, sections, FAQ, metadata, preview image, 404 | 12 | 18 | 31 Jan |
| Private rerun, timed and unpublished | 4 | 8 | 31 Jan |
| Dark themes on both sites (cuts 2 and 3) | 6 | 10 | 5 Feb |
| Copy for both sites, the `pstack:unslop` pass, bar wording tested on 2 or 3 people | 6 | 10 | 17 Feb |
| Checks per site and theme, preview checks, tap tests | 6 | 10 | 17 Feb |
| Prospect research: 30 qualified from about 90 screened, with quick runs | 12 | 18 | 17 Feb |
| Operations: price worksheet and public prices, quote and terms, cost table, message templates, WhatsApp Business, PDPA check | 6 | 10 | 17 Feb |
| **Total** | **91** | **150** | |

*   **Against 110 to 120 hours,** the low end fits with 19 to 29 hours to spare, the middle (about 120) uses all of it, and the high end doesn't fit.
*   **Before 17 January,** the week 1 rows and the sample rows add up to 35 to 58 hours. There are about 45 to 55 working hours in that window after the holidays.
*   **The 5-run checks on prospects** (about 5 hours) happen 1 to 2 days before each message, mostly after the freeze, so they're outside this budget.
*   **The cut rule stays as decided:** missing the 17 January checkpoint cuts dark mode on both sites that day.

### 6. What each cut changes in code

*   **Cut 2 (klypt page dark mode):** delete the dark block from this repo's `app/globals.css` and set `color-scheme: light`.
*   **Cut 3 (sample dark mode):** the same in the sample repo. On the same day: change "light and dark theme" to "light theme" in klypt's `content/site.ts`, remove "both colour schemes" from both `AGENTS.md` definitions of done, and stop asking clients for a light-coloured logo.

## Alternatives Considered

Each entry keeps the attribution it had in the brief. Entries marked **drafting** were settled in this document on 2026-12-18:

*   **Rejected by author (drafting)** means the author chose at a decision point.
*   **Not chosen in drafting** means the drafting session made a mechanical choice, and the author then approved the Technical Plan that records it.

Where the brainstorm recorded no pros or cons, the entry says so instead of inventing them.

### Market and offer

#### Independent cafés and local F&B as the target

*   **Pros**: Not recorded.
*   **Cons**: Tighter budgets and busier owners.
*   **Reason for Rejection**: Rejected by author in favour of appointment-based local businesses.

#### B2B SMEs, consultants and professional groups as the target

*   **Pros and cons**: Not recorded in the brainstorm.
*   **Reason for Rejection**: Rejected by author in favour of appointment-based local businesses.

#### A physio clinic as the sample business

*   **Pros**: A clinic is an appointment-based business, like the target market.
*   **Cons**: Healthcare advertising rules in Malaysia may limit testimonials and before-and-after photos.
*   **Reason for Rejection**: Set aside in discussion in favour of a gym. Clinics also stay off the target list until those rules are checked.

#### A separate pricing page

*   **Pros**: Room for a full package table.
*   **Cons**: A second page to build, and it invites comparison on a table rather than a conversation.
*   **Reason for Rejection**: Rejected by author for v1. The main page shows "from RM X for a one-page site, larger sites quoted".

#### Several languages on the site

*   **Pros and cons**: Not recorded in the brainstorm.
*   **Reason for Rejection**: Rejected by author for v1. The site is English only, and the language each owner replies in is logged for round two.

### Proof

#### Two concept sites in v1

*   **Pros**: Salon and tuition owners would see a sample that matches their own business.
*   **Cons**: Roughly doubles the sample work on a solo schedule.
*   **Reason for Rejection**: Rejected by author. Cut to one, so that outreach starts sooner. The "no-site v1" message and the content swap cover the gap for now.

#### Unrequested redesigns of real local businesses as public portfolio pieces

*   **Pros**: Speaks directly to each prospect's own business.
*   **Cons**: Uses another business's name and brand without permission.
*   **Reason for Rejection**: Set aside in discussion. `AGENTS.md` says never to reproduce another site's brand.

#### Screenshots of the sample instead of a live site

*   **Pros**: No hosting or measuring needed.
*   **Cons**: The proof becomes a claim nobody can check.
*   **Reason for Rejection**: Set aside in discussion.

#### A thin v0 within days, with outreach starting early

*   **Pros**: Earlier feedback from the market. Proposed by the zoom-out, comprehension, design and structural reviewers.
*   **Cons**: The 30 prospects would see two different sites.
*   **Reason for Rejection**: Rejected by author. With prospects seeing different sites, the success test couldn't say whether v1 works. The build weeks go to prospect research instead.

#### A WhatsApp catalogue, Instagram grid and PDF one-pager instead of a site

*   **Pros**: Ready in days.
*   **Cons**: A web studio with no website loses anyone who checks.
*   **Reason for Rejection**: Rejected by the zoom-out reviewer as an end state. Usable only as a 1 to 2 week stopgap.

#### Building on Carrd or Framer instead of Next.js

*   **Pros**: Faster to build.
*   **Cons**: Contradicts "the site itself is the proof" for a web studio.
*   **Reason for Rejection**: Rejected by the zoom-out reviewer.

### Sample-site structure

#### A concept stripped down by hand for each client

*   **Pros**: No switch and no build check to write.
*   **Cons**: Every client copy means removing each concept-only piece by hand.
*   **Reason for Rejection**: Rejected by author in favour of a client site with a concept switch. Removing pieces by hand fails silently the first time one is missed.

#### The sample as a route group inside this repo

*   **Pros**: One repo and one deploy. Proposed by the implementation readiness reviewer and the catalyst.
*   **Cons**:
    *   It needs an exception to the one-font-pairing rule.
    *   The two sites' measurements get mixed.
    *   It would have to be pulled out later to reuse for clients.
*   **Reason for Rejection**: Rejected by author in favour of a separate repo.

#### `isConcept` as a value committed in a file (drafting)

*   **Pros**: Visible in the code and in review.
*   **Cons**: The sample deploys from the template repo, so the committed value would have to be "on". Every client copy would then start in concept mode, which contradicts "off by default".
*   **Reason for Rejection**: Not chosen in drafting. The switch is a build-time variable that only `deploy:sample` and `preview:sample` set.

#### A build check that scans the source code (drafting)

*   **Pros**: Fast, and runs before a build.
*   **Cons**:
    *   It misses strings put together during the build.
    *   It flags files that never ship, such as `content/klypt.json` and the check script itself.
*   **Reason for Rejection**: Not chosen in drafting. The check scans `out/`, which is what actually ships.

### Hosting and deploys

#### Vercel Pro hosting

*   **Pros**: Next.js's own host, with no static-export limits.
*   **Cons**: No student plan, a recurring cost per member, and the free Hobby plan doesn't allow commercial use.
*   **Reason for Rejection**: Rejected by author.

#### Cloudflare Pages

*   **Pros**: Reads `_headers` and `_redirects`, like Workers static assets.
*   **Cons**: Cloudflare recommends Workers static assets for new projects.
*   **Reason for Rejection**: Set aside in discussion.

#### Full Next.js on Cloudflare through a server adapter (OpenNext)

*   **Pros**: Keeps every Next.js feature.
*   **Cons**: A one-page site needs no server, and a server would stop client sites being plain files.
*   **Reason for Rejection**: Set aside in discussion.

#### A custom `next/image` loader with an outside image service

*   **Pros**: Automatic image sizes.
*   **Cons**: Adds an account, a cost line and a dependency to every client site.
*   **Reason for Rejection**: Rejected by author. Pre-sized images in `<picture>` keep the sites as plain files.

#### Cloudflare's Git integration for the klypt page and the sample (drafting)

*   **Pros**:
    *   Every live version maps to a commit automatically.
    *   Each branch gets a preview address.
*   **Cons**:
    *   A merge to `main` during the freeze deploys without a re-measure.
    *   There would be two deploy paths, because client copies deploy from the laptop.
    *   Preview addresses need `noindex`.
*   **Reason for Rejection**: Rejected by author (drafting) in favour of deploying every site from the laptop through `npm run deploy`.

#### A manually triggered GitHub Actions deploy (drafting)

*   **Pros**: Each deploy is deliberate, and runs from a clean checkout.
*   **Cons**:
    *   Each Cloudflare account needs an API token stored as a GitHub secret, so klypt's GitHub would hold every client's credentials.
    *   It would be the first CI setup in the repos.
*   **Reason for Rejection**: Rejected by author (drafting).

#### `serve` as the local preview server (drafting)

*   **Pros**: Small (26 KB unpacked) and MIT licensed.
*   **Cons**:
    *   It ignores `_headers` and Cloudflare's 404 handling, so a local preview would differ from production.
    *   Wrangler is installed anyway for client deploys.
*   **Reason for Rejection**: Not chosen in drafting. `npm run preview` runs `wrangler dev`.

#### Both repos private

*   **Pros**: The founder's number and old prices never sit in a public history.
*   **Cons**: Proposed in discussion; no cons recorded.
*   **Reason for Rejection**: Rejected by author. The klypt repo stays public; the sample repo is private.

### Tracking and measurement

#### `?ref=` codes in links, plus a batch code per outreach batch

*   **Pros**: Each click could name its batch. Proposed in round one.
*   **Cons**: Adds a click handler and a way to fail.
*   **Reason for Rejection**: Rejected by author. The sender's number and the pre-filled text already identify the prospect and the site, and the "message version" column does the batch code's job.

#### Cloudflare Web Analytics

*   **Pros**: Cookie-free page-view counts. Raised in round two.
*   **Cons**: It's still a script on the page.
*   **Reason for Rejection**: Rejected by author. It breaks the no-tracking-scripts rule and adds weight to the measured page.

#### The klypt build checks the sample's commit (drafting)

*   **Pros**: Catches a stale figure whenever klypt builds.
*   **Cons**:
    *   Misses a sample redeploy if klypt is never rebuilt.
    *   Makes klypt's build depend on the network and on the sample being up.
    *   Can't catch a figure typed wrong.
*   **Reason for Rejection**: Rejected by author (drafting) in favour of the checklist printed by the sample's deploy script.

#### A daily scheduled check of the sample's commit (drafting)

*   **Pros**: Catches a stale figure within a day, even if klypt isn't rebuilt.
*   **Cons**:
    *   It's the first CI setup.
    *   The failure email can be ignored.
    *   It's partly the monitoring the brief put off until after round one.
*   **Reason for Rejection**: Rejected by author (drafting).

#### Showing the measured figure on the sample itself (drafting)

*   **Pros**: The figure would sit next to the site it describes.
*   **Cons**: A site can never show a measurement of its own live version: typing the new figure in creates a new, unmeasured deploy.
*   **Reason for Rejection**: Not chosen in drafting. The figure lives on the klypt page, which is a different site.

### Outreach and contact

#### Gyms only in round one, topped up with close matches

*   **Pros**: A cleaner test, because every prospect sees a sample from their own trade. Proposed in discussion.
*   **Cons**: Learns nothing about salons and tuition centres.
*   **Reason for Rejection**: Rejected by author. All three types are contacted, and replies are read per type.

#### Instagram DMs as a round-one channel

*   **Pros**: Reaches businesses that list no WhatsApp number.
*   **Cons**:
    *   DMs from an unknown account land in message requests.
    *   They need a real-looking klypt account.
    *   Replies can't be matched to the log by number.
*   **Reason for Rejection**: Rejected by author, to be reopened at the 31 January checkpoint if many prospects can only be reached on Instagram.

#### A dedicated klypt SIM on WhatsApp Business from the start

*   **Pros**: A restricted number wouldn't take out the founder's personal WhatsApp. Recommended by the design, implementation readiness and codebase details reviewers.
*   **Cons**: A second phone, or one that takes two SIMs, before round one shows any result.
*   **Reason for Rejection**: Deferred by author. Round one uses the founder's existing number, and the move happens before any second batch.

#### A copy button for the number and email (drafting)

*   **Pros**: One tap copies the value.
*   **Cons**:
    *   It needs a client component and the Clipboard API, which in-app browsers sometimes block.
    *   It would be the only JavaScript of klypt's own on either site.
*   **Reason for Rejection**: Not chosen in drafting. The values are plain text with `user-select: all`.

### Copy and design

#### Copy in "we", with two founders named

*   **Pros**: Reads as a studio.
*   **Cons**: A second founder isn't confirmed.
*   **Reason for Rejection**: Chosen at first, then reversed by author on 2026-12-18. The copy uses "I", and switches back to "we" only if a second founder confirms before 17 January.

#### "Concept site" as the visitor-facing word, and "X is not a real gym" as the label

*   **Pros**: Says plainly that the gym isn't real.
*   **Cons**: "Concept site" is studio jargon, and from an unknown number "not a real gym" can read like a scam warning.
*   **Reason for Rejection**: Rejected by author. Visitors see "sample site".

#### A `LazyMotion` signature interaction on the klypt page

*   **Pros**: One memorable detail.
*   **Cons**: Solo capacity can't carry it and still make 22 February.
*   **Reason for Rejection**: Chosen on 2026-12-15, then dropped by author on 2026-12-18 by applying cut 1 up front. v1 is CSS only.

#### One theme only

*   **Pros**: Halves the contrast checks and the published results. Proposed in discussion.
*   **Cons**: Ignores visitors' dark-mode setting.
*   **Reason for Rejection**: Rejected by author. Both sites follow the visitor's light or dark setting, subject to cuts 2 and 3.

#### The `opengraph-image` file convention (drafting)

*   **Pros**: Next.js adds the image's size and type tags automatically.
*   **Cons**:
    *   The sample has to choose between two images based on the switch, and a file convention can't do that.
    *   Using it only on the klypt page would give the two repos different methods.
*   **Reason for Rejection**: Not chosen in drafting. Both repos set the preview image path explicitly.

--------------------------------------------------------------------------------

## Non-Functional Requirements

*   **Security and privacy.**
    *   Neither repo holds secrets: Wrangler signs in with a browser login on the laptop, and `account_id` isn't a secret.
    *   `public/_headers` sets `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` and a minimal `Permissions-Policy`.
    *   A Content Security Policy is left out of v1. The static export puts inline scripts in every page, so a strict policy would need hashes regenerated on every build.
    *   The klypt repo is public, so the WhatsApp number and every past price stay in its history (accepted).
    *   Prospect data lives only in the unshared Sheet, and is deleted by 30 June 2027 under the PDPA rules.
*   **Performance.**
    *   The `AGENTS.md` budget applies, and the figures published are mobile lab results from PageSpeed Insights (5 runs, median, live custom domain).
    *   Neither site ships JavaScript of its own.
    *   No animation touches the headline or the first image.
    *   Fonts are self-hosted at build time.
    *   Images are pre-sized AVIF and WebP files.
*   **Rollout and rollback.**
    *   Deploys go only through `npm run deploy` from a clean working tree.
    *   `wrangler rollback` restores the previous version.
    *   From 17 February until round one closes, only logged fixes are deployed, each followed by a preview check and, for the sample, a re-measure.

--------------------------------------------------------------------------------

### Additional Resources

*   [concepts_brief.md](../../concepts_brief.md): the brainstorm, with both Goldfish review rounds (2026-12-12 and 2026-12-15) and the solo change (2026-12-18).
*   `node_modules/next/dist/docs/app/guides/static-exports.md`: the Next.js 16.5.1 static export guide, including its "Unsupported Features" list.
*   [AGENTS.md](../../AGENTS.md) and `.github/instructions/`: the project rules both sites follow.

### Where this document differs from the brief

The author reviewed these on 2026-12-18 and kept this document's version of each:

1.  **Preview script.** `npm run start` is removed. `npm run preview` builds and serves `out/` with `wrangler dev`, instead of `start` pointing at a separate static server.
2.  **Starting commit.** The sample repo starts from the commit that lands slice 1 (rules fix and static export), not the original scaffold commit.
3.  **Client checklist.** It starts with "Use this template", not "remove noindex". `noindex` is off by default and the build check rejects it.
4.  **Sheet layout.** One unshared Sheet with five tabs (build log, prospect and reply log, measurement record, price worksheet, cost table), instead of two tabs plus a separate measurement sheet.
5.  **Rollbacks.** A rollback to an already-measured sample version needs no new measurement.
6.  **Reply routes.** Six values, including "email, no subject", instead of three.

### Future Improvements

*   **Image export script.** Replace hand export in Squoosh with a `sharp` script once client jobs make image export repetitive.
*   **Business details for search engines.** `LocalBusiness` structured data on client sites, behind the switch so the made-up gym never declares itself to search engines.
*   **A `www` address.** Point `www.<klypt-domain>` at the main address. v1 uses only the main address in every link and on the QR card.
*   **After round one:** Lighthouse CI, uptime monitoring, Search Console, and a second sample made by swapping `content/business.json`.

--------------------------------------------------------------------------------

## Detailed Implementation Plan

Two repos change, plus a set of operational deliverables outside both. The work runs in slices. Each slice leaves every live site working, and each slice ends with a git commands block for Ming Ming to run (`AGENTS.md`, Git).

### Slices and checkpoints

| Slice | Repo | What lands | Needed by |
|---|---|---|---|
| 0 | none | Accounts, domain, DNS, email, Cloudflare terms check, PDPA check, measuring method, sample gym name | week 1 |
| 1 | klypt | Rules fix, static-export change, Wrangler, deploy script. The placeholder page deploys to the real domain. | week 1 |
| 2 | sample | Repo created from slice 1's commit; rules rewritten; content, switch, check, test, sections, light theme; deployed and measured | Sun 17 Jan |
| 3 | klypt | The klypt page, light theme, figures from the record | Sun 31 Jan |
| 4 | private copy | The timed rerun: a made-up salon or tuition centre, concept off, deployed to a preview Worker, measured, never published | Sun 31 Jan |
| 5 | both | Dark themes, unless cuts 2 and 3 have fired | Fri 5 Feb |
| 6 | klypt | Price, founding rate, N weeks and final copy; previews and tap tests; freeze | Wed 17 Feb |

The sample repo is created from the commit that lands slice 1, so it inherits the static-export setup and the corrected rules, and none of the klypt page's code (slice 3 comes later).

Values not known yet are written as placeholders in this plan and filled in when known: `<klypt-domain>` (after the SSM decision), `<studio-org>` (the GitHub organisation made in week 1), `<Name>` (the sample gym), and the WhatsApp digits.

### Target files: this repo (`MaosterM/klypt`)

#### 1. `AGENTS.md` (Modify, slice 1)

*   **Type / Scope**: Project rules for every agent.
*   **Proposed Changes**:
    *   **"What this site is":** klypt's own site, one page for owners of gyms, salons and tuition centres in the Klang Valley, from a one-person web studio. Copy speaks as "I", and switches to "we" only if a second founder joins.
    *   **"Animation library":** none. CSS transitions only in v1.
    *   **New fact, "v1 motion budget":** CSS transitions only. No signature interaction. No smooth scrolling, scroll-linked animation, WebGL or page transitions. Nothing animates the headline or the first image.
    *   **New fact, "Preview":** `npm run preview` builds and serves `out/` with Wrangler on port 8787. Figures are measured only on the live custom domain.
    *   **"Deploy target":** Cloudflare Workers static assets (a static export in `out/`), deployed with `npm run deploy` from a clean working tree.
    *   **Definition of done, new item:** checked in both colour schemes (light and dark) while dark mode is in scope.
*   **Why**: Agents follow these lines, not the brief. Today they describe a different business, voice, animation library and host.

#### 2. `app/layout.tsx` (Modify, slices 1 and 3)

*   **Type / Scope**: Root layout and metadata.
*   **Proposed Changes**:
    *   **Slice 1:** replace the description with one that matches the new positioning.
    *   **Slice 3:** build all metadata from `content/site.ts`: `metadataBase` from `siteUrl`, title, description, and `openGraph` (type `website`, locale `en_MY`, site name, and image `/og.png` at 1200×630 with alt text). Replace Geist with the font pair chosen in the design step (`next/font`). Render the skip link as the first element in `<body>`.
*   **Why**: The preview card and search snippet must describe the real offer and use absolute addresses on klypt's domain.

#### 3. `next.config.ts` (Modify, slice 1)

*   **Type / Scope**: Build configuration.
*   **Proposed Changes**: Add `output: 'export'`. Remove `cacheComponents` and `partialPrefetching`, with their comments. Keep `experimental.agentUpgrade: false` and the Turbopack Tailwind rule. Add no `images` setting.
*   **Why**: A static export is the hosting decision, and those two settings aren't supported with it.

#### 4. `package.json` (Modify, slices 1 and 3)

*   **Type / Scope**: Scripts and dependencies.
*   **Proposed Changes**:
    *   Scripts: `start` is removed; `preview` is `npm run build && wrangler dev` (through `npm run build`, so the sample repo's `postbuild` check also runs on every preview); `deploy` is `node scripts/deploy.mjs`. `dev`, `build` and `lint` stay as they are.
    *   `engines.node` is `>=20.9.0`.
    *   Slice 1: devDependency `wrangler` pinned to `4.176.0`. MIT OR Apache-2.0, 9.3 MB unpacked plus a 111 MB Windows runtime, dev only, nothing reaches the browser.
    *   Slice 3: dependency `lucide-react` pinned exactly (ISC; per-icon imports).
*   **Why**: `next start` throws under a static export, and deploys must go through the script.

#### 5. `package-lock.json` (Modify through `npm install` only)

*   **Type / Scope**: Lockfile.
*   **Proposed Changes**: Updated by `npm install wrangler@4.176.0 --save-dev --save-exact` and `npm install lucide-react --save-exact`. The protect-files hook blocks hand edits.
*   **Why**: Records the exact dependency tree.

#### 6. `.claude/launch.json` (Modify, slice 1)

*   **Type / Scope**: Preview configuration for agents.
*   **Proposed Changes**: Rename the configuration to `klypt-preview`, run `npm run preview`, port `8787`.
*   **Why**: Agents preview the built `out/` the way production serves it, never `next dev`.

#### 7. `.github/instructions/react-next.instructions.md` (Modify, slice 1)

*   **Type / Scope**: Copilot and agent rules for React and Next.js.
*   **Proposed Changes**:
    *   Line 35: replace the `next/image` advice. Under a static export, images use the project's `Picture` component (`<picture>` with pre-sized AVIF and WebP sources, an `<img>` with `width`, `height` and `alt`, and `fetchpriority="high"` on the first image). `next/font` and `next/link` stay.
    *   Line 43: replace the `motion` components rule with "CSS transitions only in v1 (see `AGENTS.md`). If Motion is added later, use `LazyMotion` with `m` components and respect `useReducedMotion()`."
*   **Why**: These lines contradict the static export and the CSS-only decision, and Copilot reviews against them.

#### 8. `.github/instructions/motion.instructions.md` (Modify, slice 1)

*   **Type / Scope**: Motion rules.
*   **Proposed Changes**: One line under the title: this project uses CSS transitions only in v1, and the GSAP and Motion sections apply only if a library is added later.
*   **Why**: Stops reviews from asking for a library the project has ruled out.

#### 9. `.gitignore` (Modify, slice 1)

*   **Type / Scope**: Ignore rules.
*   **Proposed Changes**: Add `.wrangler/` (Wrangler's local state) and `.check-test-in-progress/`.
*   **Why**: Neither folder belongs in git. The second is added here so the sample repo inherits it.

#### 10. `wrangler.jsonc` (Create, slice 1)

*   **Type / Scope**: Cloudflare Worker configuration.
*   **Proposed Changes** (schema):

    ```text
    name: "klypt"
    compatibility_date: <date of first deploy>
    assets: { directory: "./out", not_found_handling: "404-page" }
    workers_dev: false        // no *.workers.dev duplicate
    preview_urls: false       // no indexable preview addresses
    routes: [ { pattern: "<klypt-domain>", custom_domain: true } ]
    ```

*   **Why**: Serves `out/` on the custom domain only, with the 404 page. Confirm on the first deploy that the `*.workers.dev` address returns nothing.

#### 11. `public/_headers` (Create, slice 1)

*   **Type / Scope**: Cloudflare response headers.
*   **Proposed Changes**: For `/*`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. For `/_next/static/*`: `Cache-Control: public, max-age=31536000, immutable`.
*   **Why**: Security headers and long caching for hashed files, set without a server.

#### 12. `scripts/deploy.mjs` (Create, slice 1)

*   **Type / Scope**: Node deploy script (plain JavaScript, no dependencies).
*   **Proposed Changes** (steps):
    1.  Stop if `.check-test-in-progress/` exists.
    2.  Stop if `git status --porcelain` prints anything ("commit first").
    3.  Read the short commit with `git rev-parse --short HEAD`.
    4.  Build the environment from the current one. Set `KLYPT_CONCEPT=1` only with `--sample`. Otherwise delete it, so a variable left in the shell can't switch concept mode on.
    5.  Run `npm run build`, then `npx wrangler deploy`. Stop on the first failure.
    6.  Print "Deployed <site> at <commit> on <date>" and that site's checklist. For the klypt page: check the link preview in WhatsApp. For the sample: re-measure today, add the record line with this commit, update `proof.result` in klypt's `content/site.ts`, deploy klypt, and check both previews.
*   **Why**: Every deploy matches a commit and passes the check, and the figure-sync checklist appears where the deploy happens (figure sync option A, deploy option A).

#### 13. `content/site.ts` (Create, slice 3)

*   **Type / Scope**: Typed content for the klypt page.
*   **Proposed Changes** (schema; `satisfies SiteContent`):

    ```text
    siteUrl: "https://<klypt-domain>"
    footerYear: 2027
    identity: { publicName, role, area, ssmNumber: string | null, photo: PictureSpec | null }
    positioning: { headline, intro, audience: ["gyms", "salons", "tuition centres"] }
    contact: { whatsappDigits: "60…" (no "+", no leading 0), whatsappDisplay,
               whatsappText (klypt page's own), email,
               emailSubject: "Website enquiry (klypt page)", replyWindow }
    offer: { fromPriceRM: number | null,
             foundingRate: { priceRM, until: "2027-04-30", clients: 3 } | null,
             includes: string[], extras: string[], yearly: string[],
             perChangeFeeRM: number | null, deliveryWeeks: number | null,
             faq: three entries (change prices or hours; who owns the domain;
                  why not just my Google listing) }
    howItWorks: { step, detail }[]
    proof: { sampleUrl: "https://sample.<klypt-domain>", screenshot: PictureSpec,
             result: { lcpSeconds, measuredOn, sampleCommit, theme: "light",
                       reportUrl } | null,
             accessibility: { checkedOn, what: "automated checks plus a manual
                              keyboard and screen-reader check" } | null }
    ```

    *   **The published figure is the median Largest Contentful Paint** from the five PageSpeed Insights mobile runs, written as "the main content appeared in X seconds in a mobile lab test on <date>".
    *   **A section whose required value is `null` isn't rendered.**
*   **Why**: One source for the page, the metadata and the 404 page. `null` stops placeholder prices or figures from shipping.

#### 14. `lib/links.ts` (Create, slice 3)

*   **Type / Scope**: Two pure helper functions.
*   **Proposed Changes**: `whatsappHref(digits, text)` returns `https://wa.me/<digits>?text=<encodeURIComponent(text)>`. `mailtoHref(address, subject)` returns `mailto:<address>?subject=<encodeURIComponent(subject)>`.
*   **Why**: Used by the hero, the contact section and the 404 page. That's more than one use, so a helper is allowed (`AGENTS.md`).

#### 15. `components/` (Create, slice 3)

*   **Type / Scope**: Server components, each with a top comment.
*   **Proposed Changes**:
    *   **`SkipLink.tsx`:** jumps to `#main`.
    *   **`Hero.tsx`:** what klypt does, who it's for, the Klang Valley, and a WhatsApp button.
    *   **`SampleProof.tsx`:** the sample screenshot labelled "Sample site", the plain-words result, the measured date and the report link.
    *   **`Pricing.tsx`:** the price, what's included, what's extra, what recurs yearly, the founding rate and the three-question FAQ (native `<details>` elements).
    *   **`HowItWorks.tsx`:** the steps, what the owner supplies, and "about N weeks after I have your content".
    *   **`About.tsx`:** photo, role, area, and the SSM number only if it isn't `null`.
    *   **`Contact.tsx`:** who replies and when, the WhatsApp button, "Or just reply to the message I sent you", and the number and email as copyable text (`user-select: all`).
    *   **`Footer.tsx`:** the footer year from content.
    *   **`WhatsAppButton.tsx`:** a Lucide message icon plus the word "WhatsApp". The link's accessible name includes "WhatsApp".
    *   **`Picture.tsx`:** props `{ base, widths, alt, width, height, priority }`. Renders `<picture>` with AVIF and WebP sources and the `<img>` fallback.
*   **Why**: One component per section in the decided order, with no client components.

#### 16. `app/page.tsx` (Modify, slice 3)

*   **Type / Scope**: Home page.
*   **Proposed Changes**: Replace the placeholder with `<main id="main">` holding the sections in order: hero, sample proof, pricing, how it works, about, contact. The footer follows `<main>`.
*   **Why**: The decided section order.

#### 17. `app/not-found.tsx` (Create, slice 3)

*   **Type / Scope**: 404 page, exported as `out/404.html`.
*   **Proposed Changes**: A short heading, a link to the home page, the WhatsApp button and the email as copyable text.
*   **Why**: A mistyped link from a message still reaches klypt.

#### 18. `app/robots.ts` and `app/sitemap.ts` (Create, slice 3)

*   **Type / Scope**: Static metadata routes.
*   **Proposed Changes**: `robots.ts` allows all crawlers and names the sitemap. `sitemap.ts` lists `siteUrl` only.
*   **Why**: The klypt page should be found in search.

#### 19. `app/globals.css` (Modify, slices 3 and 5)

*   **Type / Scope**: Design tokens and base styles.
*   **Proposed Changes**:
    *   **Slice 3:** tokens for colour (light), a `clamp()` type scale, 4px spacing, radii, shadows, a z-index scale, easing curves and durations; `color-scheme: light`; a `prefers-reduced-motion: reduce` rule; a focus ring with 3:1 contrast; `@theme inline` exposing the tokens to Tailwind.
    *   **Slice 5:** add the dark block and change to `color-scheme: light dark`. If cut 2 fires, slice 5 doesn't happen here.
*   **Why**: `AGENTS.md` asks for these tokens. Shipping light first means a half-checked dark theme never goes live.

#### 20. `public/og.png`, `public/images/`, `app/favicon.ico` (Create or Replace, slice 3)

*   **Type / Scope**: Static assets.
*   **Proposed Changes**:
    *   **`og.png`:** 1200×630, the klypt name and the one-line offer.
    *   **`public/images/`:** the founder photo and the sample screenshot, as AVIF and WebP at two or three widths each.
    *   **`favicon.ico`:** a klypt mark from the design step.
*   **Why**: The preview card, the about section and the proof section need them, and the scaffold's favicon is the Next.js default.

#### 21. `docs/designs/klypt-website-v1.md` (Create, at the end of this drafting session)

*   **Type / Scope**: This design document.
*   **Proposed Changes**: The approved contents of `design_draft.md`.
*   **Why**: The source of truth from approval onwards.
*   **Exposure risk**: this repo is public. The document contains the hourly rate, the price floor method, the PDPA handling and the outreach rules. Where it's saved is decided at the save step.

### Target files: the sample repo (`<studio-org>/klypt-sample`, private)

The repo is created from slice 1's commit with every dot-folder, made private, and marked as a template repository. Files inherited unchanged aren't listed.

#### 22. `AGENTS.md` (Modify, slice 2, before the first agent session)

*   **Type / Scope**: Project rules.
*   **Proposed Changes**:
    *   **Facts:** the gym sample and the client starter, CSS only, Cloudflare static export, no effect libraries, "Tests: `npm run test:check` (six real builds, about 3 to 6 minutes)".
    *   **New fact:** on a client copy, rewrite this facts block first.
    *   **The "Online libraries" section** says effect libraries aren't used in this repo.
    *   **Licence rule:** nothing licensed MIT plus Commons Clause, such as React Bits, goes into the template, because the template is resold inside client sites.
*   **Why**: Agents in this repo build client sites, not klypt's page.

#### 23. `package.json` (Modify, slice 2)

*   **Type / Scope**: Scripts.
*   **Proposed Changes**: `name` is `klypt-sample`. `postbuild` is `node scripts/check-concept.mjs`. `preview:sample` is `node scripts/with-concept.mjs npm run preview`. `deploy:sample` is `node scripts/deploy.mjs --sample`. `test:check` is `node scripts/test-concept-check.mjs`. `deploy` and `preview` stay as inherited, with concept off.
*   **Why**: Only the `:sample` scripts can switch concept mode on.

#### 24. `wrangler.jsonc` (Modify, slice 2)

*   **Type / Scope**: Worker configuration.
*   **Proposed Changes**: `name: "klypt-sample"`, route `sample.<klypt-domain>` as a custom domain. Everything else as in file 10.
*   **Why**: Its own Worker and subdomain.

#### 25. `content/business.json` and `content/business.ts` (Create, slice 2)

*   **Type / Scope**: Business content (data) and its type (code).
*   **Proposed Changes** (schema in `business.ts`, with comments; checked with `satisfies BusinessContent`):

    ```text
    siteUrl: string                // template: "https://sample.<klypt-domain>"
    footerYear: number
    name, tagline, kind: string, area: string   // sample: area name only, no street
    hero: PictureSpec, photos: PictureSpec[]    // space and equipment, no people as staff
    services: { name, description }[]
    packages: { name, priceRM, period, includes: string[] }[]
    hours: { days, opens: "HH:MM", closes: "HH:MM" }[]
    map: { kind: "illustration" }
       | { kind: "image", picture: PictureSpec, href, attribution }
    contact: { whatsappDigits: string (template: ""), whatsappDisplay,
               whatsappText, email: string | null, emailSubject: string | null }
    ```

*   **Why**: Replacing this one file is how a client copy changes business. JSON lets the real-build test plant values.

#### 26. `content/klypt.json` (Create, slice 2)

*   **Type / Scope**: klypt's own details, read by the site and by the check.
*   **Proposed Changes** (schema):

    ```text
    whatsappDigits: ["60…"]        // first = current; earlier numbers stay listed
    whatsappDisplay, email: "…@<klypt-domain>"
    klyptUrl: "https://<klypt-domain>", sampleUrl: "https://sample.<klypt-domain>"
    label: "Sample site by klypt. <Name> is a made-up gym, built to show what a klypt site looks like."
    labelMarker: "Sample site by klypt"
    whatsappText: "Hi klypt, I saw the gym sample"
    emailSubject: "Website enquiry (gym sample)"
    ```

*   **Why**: The one place klypt's number lives in this repo. Moving to the dedicated SIM adds the new number at the front and keeps the old one, so the check still catches the old number in a client copy.

#### 27. `lib/concept.ts` (Create, slice 2)

*   **Type / Scope**: The switch and everything derived from it.
*   **Proposed Changes** (API):

    ```text
    isConcept: boolean = process.env.KLYPT_CONCEPT === "1"
    contactTarget(): { digits, display, text, email, subject }   // klypt.json when on, business.json when off
    robots(): { index: false, follow: false } | undefined
    ogImage(): "/og-sample.png" | "/og.png"
    showBar: boolean
    sitemapEntries(): [] | [{ url: business.siteUrl }]
    ```

*   **Why**: Every concept-only behaviour comes from one boolean, read in one place.

#### 28. `lib/links.ts` (Create, slice 2)

*   **Type / Scope**: The same two helpers as file 14.
*   **Proposed Changes**: Copied from the klypt repo, not shared.
*   **Why**: Client copies mustn't depend on klypt's repo.

#### 29. `scripts/check-concept.mjs` (Create, slice 2)

*   **Type / Scope**: Plain-Node build check, run as `postbuild`.
*   **Proposed Changes** (pseudocode):

    ```text
    if .check-test-in-progress/ exists and KLYPT_CHECK_TEST != "1": fail "restore the files first"
    mode = KLYPT_CONCEPT == "1" ? on : off
    klypt = read content/klypt.json
    for each .html .txt .xml .js .json file under out/:
      if mode off:
        any klypt.whatsappDigits, klypt.email, klypt.labelMarker or "og-sample.png" → problem
        an .html file with <meta name="robots" … noindex> → problem
    index = out/index.html
    mode off: no wa.me/<8+ digits> link in index → problem "no client WhatsApp link"
    mode on:  labelMarker missing → problem; noindex meta missing → problem;
              og:image address doesn't start with klypt.sampleUrl → problem "site address is not the sample's"
    print every problem with its file; exit 1 if any, else print "concept check passed (mode)"
    ```

*   **Why**: G5. It scans what ships, in both directions.

#### 30. `scripts/test-concept-check.mjs` (Create, slice 2)

*   **Type / Scope**: Real-build test of file 29.
*   **Proposed Changes**:
    *   **Preconditions:** the working tree is clean, and `business.json`'s `siteUrl` equals `klypt.sampleUrl`. Otherwise stop with "template repo only".
    *   **Before planting:** copy `content/business.json` into `.check-test-in-progress/`. Restore it when finished, on interruption (SIGINT), and at the next start if the lock remains.
    *   **Environment:** each build runs with `KLYPT_CHECK_TEST=1`.

    | # | Mode | Plant | Expect |
    |---|---|---|---|
    | 1 | on | none | pass |
    | 2 | on | `siteUrl` = `https://client.invalid` | fail: "site address is not the sample's" |
    | 3 | off | none (template as-is) | fail: "no client WhatsApp link" |
    | 4 | off | client digits `60100000000`, `siteUrl` = `https://client.invalid` | pass |
    | 5 | off | as 4, plus klypt's digits in a service description | fail: klypt's WhatsApp number found |
    | 6 | off | as 4, plus the label marker in the tagline | fail: label found |

    A missing `noindex` in concept mode can't be planted through content, so no case covers it. Code review of `lib/concept.ts` covers it instead.
*   **Why**: The check is G5's only guard, so it's tested against real Next.js output (check-test option C).

#### 31. `scripts/with-concept.mjs` (Create, slice 2)

*   **Type / Scope**: About 10 lines of Node.
*   **Proposed Changes**: Runs the rest of its arguments as a command with `KLYPT_CONCEPT=1` added to the environment.
*   **Why**: Setting a variable inline in an npm script doesn't work in PowerShell.

#### 32. `scripts/deploy.mjs` (Inherited; behaviour from file 12)

*   **Type / Scope**: Deploy script.
*   **Proposed Changes**: No edit. The `--sample` branch and the sample checklist are already in file 12, so the two repos keep the same script. In a client copy, `deploy:sample` fails at the build check, because the site address isn't the sample's.
*   **Why**: One script to maintain.

#### 33. `app/layout.tsx`, `app/page.tsx`, `app/not-found.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/globals.css` (Modify or Create, slices 2 and 5)

*   **Type / Scope**: The sample's routes and styles.
*   **Proposed Changes**:
    *   **`layout.tsx`:** metadata from `business.json` plus `robots()` and `ogImage()`, and the label bar above the skip link when `showBar` is true.
    *   **`page.tsx`:** hero, services, packages, hours, map, contact.
    *   **`not-found.tsx`:** the contact target's button.
    *   **`robots.ts`:** allows all crawlers in both modes.
    *   **`sitemap.ts`:** returns `sitemapEntries()`.
    *   **`globals.css`:** the sample's own tokens (the client's identity layer), `scroll-padding-top` equal to the bar's height, and the bar made static under a short-viewport media query. Dark mode arrives in slice 5 unless cut 3 fires.
*   **Why**: The sample's page, honesty rules and focus safety.

#### 34. `components/` (Create, slice 2)

*   **Type / Scope**: Server components.
*   **Proposed Changes**:
    *   **`SampleBar.tsx`:** sticky; the label text with a link to the klypt page.
    *   **`SkipLink.tsx`, `WhatsAppButton.tsx`, `Picture.tsx`:** as in the klypt repo.
    *   **`Hero.tsx`, `Services.tsx`, `Packages.tsx`, `Hours.tsx`:** hours use `<time>` elements.
    *   **`AreaMap.tsx`:** the inline SVG illustration, or the image linking to Google Maps.
    *   **`Contact.tsx`:** uses `contactTarget()`.
    *   **`Footer.tsx`:** "Sample site by klypt" with a link in concept mode.
*   **Why**: The one-page package layout.

#### 35. `public/og.png`, `public/og-sample.png`, `public/images/` (Create, slice 2)

*   **Type / Scope**: Static assets.
*   **Proposed Changes**:
    *   **`og-sample.png`:** shows the gym with the words "Sample site by klypt".
    *   **`og.png`:** a neutral placeholder that every client copy replaces.
    *   **`public/images/`:** photos as AVIF and WebP.
*   **Why**: Preview images for each mode.

#### 36. `docs/new-client-copy.md` and `docs/image-licences.md` (Create, slice 2)

*   **Type / Scope**: Checklists and records.
*   **Proposed Changes**:
    *   **`new-client-copy.md`, in order:**
        1.  Use this template (private repo under `<studio-org>`).
        2.  Rewrite the `AGENTS.md` facts.
        3.  Replace `business.json`, the tokens, the photos and `og.png`.
        4.  Set `wrangler.jsonc` `name`, `account_id` (the client's) and route.
        5.  Run `npm run build` and read "concept check passed (off)".
        6.  Check at 375px and 1440px, keyboard only and reduced motion.
        7.  `npm run deploy` into the client's account.
        8.  Measure with the fixed method.
        9.  Never run `test:check` or `deploy:sample` in a client copy.
    *   **`image-licences.md`:** one row per photo: file, source, licence, date.
*   **Why**: Making a client copy follows a written process, and photo licences are recorded where the photos live.

#### 37. `.claude/launch.json` (Modify, slice 2)

*   **Type / Scope**: Agent preview configuration.
*   **Proposed Changes**: The configuration `klypt-sample-preview` runs `npm run preview:sample` on port 8787.
*   **Why**: Agents in the template see the sample as visitors do, with concept mode on.

#### 38. The rerun copy (slice 4, not kept)

*   **Type / Scope**: A private throwaway copy made with "Use this template".
*   **Proposed Changes**: `business.json` for a made-up salon or tuition centre, concept off, deployed to a Worker with a temporary name and no custom domain, measured, then deleted. Every hour is logged as "rerun" in the build log.
*   **Why**: The rerun hours set the price floor (G9).

### Operational deliverables (outside both repos)

#### 39. Accounts (slice 0)

*   **Proposed Changes**:
    *   **SSM decision first,** then the domain (auto-renew on) and DNS on Cloudflare.
    *   **Accounts:** the `<studio-org>` GitHub organisation, and a Cloudflare account with two Workers. Both have two-factor login, with backup codes stored offline.
    *   **Domain email** with SPF, DKIM and DMARC records.
    *   **Two checks:** read Cloudflare's Free plan terms, and confirm a client account can add klypt as a member.

#### 40. Google Sheet "klypt round one" (slice 0, filled throughout)

*   **Proposed Changes**: Five tabs, with the columns listed in Technical Plan §4. Unshared, owned by Ming Ming. Prospect rows are deleted by 30 June 2027 under the PDPA rules.

#### 41. Google Docs (before 17 February)

*   **Proposed Changes**:
    *   **Message templates:** has-site v1, no-site v1, follow-up, "I've moved".
    *   **The restricted-number plan.**
    *   **The one-page quote and terms template:** package, what the client supplies, two rounds of changes then the per-change fee, 50% deposit and 50% on launch, "about N weeks after I have your content", one client at a time with a waitlist message, hosting and handover terms.

#### 42. WhatsApp Business and the QR card (before 17 February)

*   **Proposed Changes**:
    *   **WhatsApp Business:** profile (klypt, area, website, email); greeting and away messages for non-contacts only; the reply window in the away message.
    *   **QR card:** a printed QR code that opens WhatsApp with "Hi klypt, we met at your shop". Its cost goes in the cost table.

### Verification Plan

*   **Build**:
    *   `npm run build` in both repos with no warnings.
    *   In `out/index.html`, the `og:image` is an absolute `https` address on that site's domain, and `localhost` appears nowhere.
*   **Static analysis and linting**: `npm run lint` with no warnings, in both repos (the lint-on-edit hook runs with `--max-warnings 0`).
*   **Tests**: `npm run test:check` in the sample repo, all six cases. Run it after any change to `check-concept.mjs`, `lib/concept.ts`, `content/klypt.json` or the Next.js version.
*   **Deploy script**:
    *   With an uncommitted change, `npm run deploy` refuses.
    *   With `KLYPT_CONCEPT=1` set in the shell, `npm run deploy` still builds with concept off.
*   **Cloudflare**:
    *   The `*.workers.dev` address doesn't serve either site.
    *   `/missing` returns the 404 page with a 404 status.
    *   `_headers` values appear in the responses.
*   **Each site, in each theme it ships**: 375px and 1440px; keyboard only; reduced motion on; Lighthouse accessibility with no new issues; no console errors; reflow at 320px; 200% zoom; one screen-reader pass (TalkBack or VoiceOver). On the sample, also check that the bar never covers a focused element (CUJ 9).
*   **Contact and previews** (G7, G8; CUJs 1, 2 and 4):
    *   Send both links to yourself and check the previews on one Android phone and one iPhone, inside WhatsApp and Instagram.
    *   Tap every WhatsApp and email link inside both apps' own browsers, and confirm the pre-filled text and subject arrive.
    *   Confirm the number and email can be selected and copied.
*   **Figure sync** (G4, CUJ 7): after the first measured sample deploy, the klypt page's figure, date and commit match the record line, and the record's commit matches the one the deploy script printed.
*   **Client copy** (CUJ 6): the rerun copy (file 38) builds with concept off, passes the check, deploys, and shows no label, no `noindex` and none of klypt's numbers.
*   **Operations** (G10 to G12): a test row in the reply log can be scored with the rule table, and the price worksheet's floor formula matches (rerun hours + 8) × 100.

--------------------------------------------------------------------------------

<!-- Provenance: Indicates initial structural drafting via EGM. -->

*Drafted with EGM*
