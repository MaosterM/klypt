# klypt website v1

*   **Author:** Ming Ming
*   **Status:** Proposed
*   **Date:** 2026-12-18
*   **Predecessor:** `concepts_brief.md` (2026-12-12, last changed 2026-12-18; kept private, not in this repo)
*   **Scope:** both sites: the klypt page in `MaosterM/klypt`, and the sample-site template in a new private repo.
*   **Private operations doc:** pricing, outreach, scoring and working hours are kept in a separate unshared document. It uses the same numbering as this one.
*   **Source of truth:** once this document is approved, it wins over the brief for anything it covers. The brief stays as the record of how each decision was reached. A change to a decision is made here, not in the brief.

--------------------------------------------------------------------------------

## Overview

klypt is a one-person web design and development studio in the Klang Valley, run by Ming Ming. It has no website, no clients and no paid work yet.

What klypt sells is a fast, mobile-first one-page site for an appointment-based local business: services, packages or prices, opening hours, a map and a WhatsApp button. The price is "from RM X for a one-page site, larger sites quoted".

v1 is three things, launched together on **Monday 22 February 2027**, when the first outreach messages go out:

1.  **The klypt page.** One English page on klypt's own domain, for owners of gyms, salons and tuition centres who arrive from a cold WhatsApp message or a walk-in. Its one job is to get the owner to reply on WhatsApp or by email. It is written in the "I" voice and introduces the founder.
2.  **The gym sample.** One page for a made-up gym at `sample.<klypt-domain>`. It is built as a real client site with one `isConcept` switch turned on. That makes it two things at once: the proof prospects see, and the template every paid client site is copied from.
3.  **The operations.** Pricing, outreach and reply tracking, described in the private operations doc.

Both sites are Next.js static exports (`output: 'export'`) served from Cloudflare Workers static assets on the free plan. The work is done solo, against dated checkpoints.

## The Problem

Owners of gyms, salons and tuition centres in Subang Jaya, Petaling Jaya and KL often have only a Google listing or an Instagram account. Prices sit in story highlights, hours are missing, and nothing answers the questions people ask before booking. klypt wants to sell these owners a small site, and faces these problems:

*   **No track record.** With no client work, nothing shows that klypt can build what it sells.
*   **Every contact is cold.** The owner has no reason to trust an unknown number, and WhatsApp scams are common in Malaysia.
*   **The first thing a prospect sees is a link preview,** built on the sender's phone when the message is sent. It can't be fixed after sending.
*   **Owners can't judge technical proof.** A Lighthouse score or "LCP" means nothing to a salon owner.
*   **The sample would leak into client sites.** The things that keep the sample honest (`noindex`, the "sample site" bar, buttons that go to klypt's WhatsApp) are exactly what a paid client site must not ship. Each one fails silently if a client copy keeps it. A leftover `noindex` hides a paid site from Google without the owner noticing.
*   **The repo describes a different business.** `AGENTS.md` and the metadata in `app/layout.tsx` describe a general web studio in the "we" voice; `app/layout.tsx` says "websites and web applications for businesses and teams". `AGENTS.md` also still names Motion and Vercel, and an instruction file still recommends `next/image`. Coding agents follow those lines.
*   **The current config can't produce a static export.** `next.config.ts` turns on `cacheComponents` and `partialPrefetching`, which Next.js 16.5.1 doesn't support with `output: 'export'`.
*   **There's very little time** before the 17 February freeze, for one person.

**The proposed solution, in short.** Build the gym sample first, as a client site with one switch, and have the build refuse any copy where the switch and the built output disagree. Measure the sample with one fixed method, and time a practice client job (the rerun). The klypt page then quotes the sample's dated lab results in plain words, states the price and what it includes, and sends every reply through WhatsApp or email with text that names the site it came from.

## Definitions

*   **Fixed method:** PageSpeed Insights, mobile, five runs on the live custom domain, light theme. The figure is the median Largest Contentful Paint (LCP), the time until the main content appears. The linked report is the run with that median. The record also keeps the Lighthouse version PageSpeed Insights shows.
*   **Rerun:** a timed practice client job for a made-up salon or tuition centre, built from the template with concept off.
*   **Round one:** the first round of outreach after launch.
*   **Week 1:** ends Sunday 3 January 2027.
*   **Slices:** the numbered pieces of build work, listed under "Slices and checkpoints".
*   **SSM:** Malaysia's companies commission, where businesses register.
*   **PDPA:** Malaysia's Personal Data Protection Act.

## Goals

These are the criteria for success. Dates are 2027.

### The sites

*   **G1. Sample live first.** The gym sample is live in light theme on `sample.<klypt-domain>` and measured once with the fixed method by **Sunday 17 January**.
*   **G2. klypt page live.** The klypt page is live in light theme on klypt's domain by **Sunday 31 January**.
*   **G3. Complete, then frozen.** Both sites are feature-complete by **Friday 5 February** (dark themes included only if still in scope after 17 January). A pricing section that's built but hidden until the price is set counts as feature-complete. Copy is final, previews are checked and both sites are frozen by **Wednesday 17 February**. From then until round one closes, only logged fixes are deployed.
*   **G4. Every published number is traceable.** Each figure on the klypt page matches a line in the measurement record, names the test type (mobile lab test) and its date, and was measured on the sample's commit that is live. A figure that isn't in the record isn't on the page. A checklist that the sample's deploy script prints (file 32) enforces this, not code (accepted risk: a forgotten step goes unnoticed). Between the two deploys on the same day, the figure names the previous commit (accepted risk).
*   **G5. The build rejects known sample leftovers.** A client build fails if it contains any marker listed in file 29. A sample build fails if its label, `noindex` or address is missing.
*   **G6. Definition of done in every theme that ships.** Both sites pass the `AGENTS.md` definition of done in each theme they ship: 375px and 1440px, keyboard only, reduced motion, no new axe issues, no console errors and no lint warnings. They also reflow at 320px and survive 200% zoom, and the sample bar never covers a focused element (WCAG 2.2, 2.4.11).
*   **G7. Link previews work.** Each site's built `out/index.html` has an absolute `https` preview image on its own domain. Before the freeze, both previews are checked on one Android phone and one iPhone, inside WhatsApp and Instagram.
*   **G8. Contact always works.** Every contact link works when tapped inside WhatsApp's and Instagram's own browsers on one Android phone and one iPhone. The WhatsApp number and email address also show as text that can be copied.

### The operations

G9 to G13 cover pricing, outreach, scoring and working hours. They're in the private operations doc. A missed checkpoint still triggers its row in the cut table (Technical Plan §6) that same day.

## Non-Goals

*   **Deferred until after round one:** a blog, a separate pricing page, other languages on the site, a CMS, a second concept site, Lighthouse CI, uptime monitoring and Search Console. The lack of uptime monitoring is an accepted risk: a broken deploy during the freeze would look like a failed round.
*   **No contact form.** It would need a server, spam protection, PDPA handling and an email-sending service.
*   **No analytics or tracking of any kind,** including cookie-free Cloudflare Web Analytics, `?ref=` codes and batch codes. Cloudflare's dashboard traffic counts are read as a rough signal only and never published.
*   **No JavaScript animation.** No Motion library, no signature interaction (cut 1, applied up front), no smooth scrolling, scroll-linked animation, WebGL or page transitions. Motion is CSS transitions only.
*   **No published result for any named business.** A prospect's own measured result appears only in that prospect's private message.
*   **No field-data or compliance claims.** Only mobile lab results are published, and accessibility is described as what was checked and when, never as "WCAG compliant".
*   **No GitHub projects, showcase apps or hackathon entries presented as client work.**
*   **No clinics as a target** until Malaysia's healthcare advertising rules are checked.
*   **No monthly care plan.** Changes after launch are paid per change.
*   **No priced offer for sites of 2 to 5 pages.** They are quoted per project.
*   **No template generator.** Making a client copy is a manual checklist plus the build check, not a script or a CLI. Fixes to the template don't flow back to existing client copies.
*   **No email hosting for clients.** Clients keep the email they already use.
*   **No legal review.** The PDPA rules are checked against the official guidance, which isn't legal advice.

## Open Questions

*   **Public name.** The site uses "Ming Ming" as a working name. Confirm the name shown on the site before the copy is final on 17 February.
*   **Founder photo.** A real photo for the about section, supplied by the founder. Confirm before 17 February.
*   **Reply window.** The default is "within one working day", stated in the contact section and the WhatsApp away message. Confirm it.
*   **Map image for client sites.** Google's static map service needs an API key and a billing account, and screenshots of Google Maps come with Google's own attribution rules. Choose a source (for example an OpenStreetMap export with its attribution) before the first client copy. This doesn't block v1, because the sample uses an illustrated map.
*   **Domain.** Not bought yet. A `.com.my` needs SSM registration (week 1 decision). Every site address and `metadataBase` value waits on this.
*   **Cloudflare free plan.** Two checks are still to do: whether its terms allow a commercial site, and whether a client's account can add klypt as a member. Both are due in week 1. The fallback is under Risks & Mitigations.
*   **Sample gym name.** Not picked yet. Pick it in week 1, and check it against Google Maps and the SSM register.

## Critical User Journeys (CUJs)

CUJs 3, 5 and 8 cover outreach and scoring, and are in the private operations doc.

### CUJ 1: A prospect with a website replies through the sample

*   **Given**: A salon owner receives a message from klypt's WhatsApp number with a link to the gym sample.
*   **When**: The owner sees the link preview, opens the sample inside WhatsApp's own browser, reads the bar ("Sample site by klypt. <Name> is a made-up gym…") and taps any button.
*   **Then**: WhatsApp opens a chat with klypt's number and the text "Hi klypt, I saw the gym sample" already typed. The log row records the reply route as "sample pre-filled text".

### CUJ 2: A prospect with no website reaches the klypt page

*   **Given**: A tuition centre has only a Google listing with no prices. It receives a message from klypt with a link to the gym sample.
*   **When**: The owner opens the sample and follows the bar's link to the klypt page. There they read the price and the "Why not just my Google listing?" answer, and tap the WhatsApp button.
*   **Then**: WhatsApp opens with the klypt page's own pre-filled text. The log records "klypt page pre-filled text". If they tap a button on the sample instead, the route is "sample pre-filled text", as in CUJ 1.

### CUJ 4: An email from inside an in-app browser

*   **Given**: A prospect opens a site inside Instagram's or WhatsApp's own browser, where `mailto:` links may do nothing (G8's tap tests check this).
*   **When**: They tap the email link and nothing happens, so they copy the address shown as text and send an email from their mail app.
*   **Then**: The email arrives with no fixed subject. The log records "email, no subject". The fixed subjects ("Website enquiry (klypt page)" and "Website enquiry (gym sample)") only identify the site when the link itself works.

### CUJ 6: Making a paid client site

*   **Given**: A client has paid a deposit and sent their content (service list, prices, hours, photos and a transparent logo).
*   **When**: Ming Ming copies the private template repo, replaces the content object, sets `isConcept` to off, swaps the design tokens and runs the build.
*   **Then**: The build fails if it finds any sample leftover listed in file 29, and names what it found. Once it passes, the site deploys to the client's own Cloudflare account, where klypt is a member.

### CUJ 7: A logged fix to the sample during the freeze

*   **Given**: Both sites are frozen and a bug is found on the sample.
*   **When**: Ming Ming fixes it, logs the fix and deploys the sample.
*   **Then**: The same day, Ming Ming works through the figure-sync checklist the deploy script prints (file 32). It ends with klypt deployed, even if the figure is the same, and both link previews checked.

### CUJ 9: A keyboard user on a small screen

*   **Given**: A visitor uses only a keyboard on a 320px-wide screen at 200% zoom, on the gym sample.
*   **When**: They press Tab through the page.
*   **Then**: The skip link comes first, every focused element is fully visible and never covered by the sample bar, the focus ring reaches 3:1 contrast in the theme being shown, and nothing scrolls sideways.

## Technical Plan (Architecture)

### The shape of the system

There are two repos, three kinds of deployed site, and one unshared Google Sheet. Nothing runs on a server: every site is a folder of static files (`out/`) served by a Cloudflare Worker with static assets. Every link between the Sheet and the sites is a manual copy.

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

Both repos share the same build setup. The sample repo starts as a copy of this repo's files *after* slice 1 (the rules fix and static-export change) lands, so it inherits both.

*   **Next.js config.** `output: 'export'`. `cacheComponents` and `partialPrefetching` are removed (Next.js 16.5.1 doesn't support them with a static export). The Tailwind Turbopack loader stays. No `images` setting, because the sites never use `next/image`. Importing it doesn't fail a static-export build (tested on 16.5.1), so a lint rule blocks it instead (file 9a).
*   **Images.** A small `Picture` server component renders `<picture>` with AVIF and WebP `<source>` elements at two or three widths, and an `<img>` with `width`, `height`, `alt`, and either `loading="lazy"` or `fetchpriority="high"` for the first image. The files are exported by hand with Squoosh into `public/images/`. An `<img>` inside `<picture>` passes the `no-img-element` lint rule.
*   **No client components.** Every component is a server component, so neither site ships any JavaScript of its own. Next.js still ships its framework runtime, and the measured figures include it. The copyable number is plain text with `user-select: all`, and the email address is a `mailto:` link whose visible text is the address, with the same setting, which should select the whole value with one press. This is untested on phones, so G8's tap tests check copying on both. There's no copy button, because a copy button needs client JavaScript and the Clipboard API, which in-app browsers may block.
*   **Contact links.** Each repo has its own two helpers: `whatsappHref(number, text)` gives `https://wa.me/<digits>?text=<URL-encoded text>`, with no "+" and no leading 0, and `mailtoHref(address, subject)`. The two repos copy this code instead of sharing a package: it's a few lines, and a shared package would tie client copies to klypt's repo.
*   **Icons.** `lucide-react` (ISC licence), imported one icon at a time so only the icons used are bundled. The WhatsApp button pairs a Lucide message icon with the word "WhatsApp".
*   **Fonts.** `next/font` downloads the chosen pair at build time and serves it from the site itself, with `font-display: swap`. Geist is replaced in the design step.
*   **Themes.** All colours are CSS custom properties in `app/globals.css`, starting with a light theme and `color-scheme: light`. Slice 5 adds one `@media (prefers-color-scheme: dark)` block that swaps the values, and changes the setting to `light dark`. Components never contain theme logic. The file also holds every token `AGENTS.md` asks for: a `clamp()` type scale, 4px spacing, radii, shadows, a z-index scale, easing curves and durations, plus one `prefers-reduced-motion: reduce` rule that shortens or removes transitions.
*   **Metadata.** `app/layout.tsx` builds the metadata from the content file: `metadataBase` from the site address, the title, the description, and `openGraph` with an explicit 1200×630 PNG from `public/`, kept under 300 KB (a cautious limit, not a documented one). Both repos use an explicit image path, not the `opengraph-image` file convention, because the sample has to choose between two images.
*   **404 page.** `app/not-found.tsx` exports as `out/404.html` and repeats the contact links. Cloudflare serves it through `not_found_handling: "404-page"`.
*   **Cloudflare settings.** Each repo has a `wrangler.jsonc` that names the Worker, sets `assets.directory` to `./out`, sets `not_found_handling`, attaches the custom domain, and turns off the `*.workers.dev` address and preview addresses (`workers_dev: false`, `preview_urls: false`; check both on the first deploy). `public/_headers` sets security headers and long cache lifetimes for `/_next/static/*`.
*   **Commands.** `npm run dev` stays `next dev`, for fast editing only: no figure is ever measured from it. `npm run build` is `next build`, which writes `out/`. `npm run preview` builds, then runs `wrangler dev`, which serves `out/` the way production does, including `_headers` and the 404 page. `.claude/launch.json` points at `npm run preview`.
*   **Deploys.** `npm run deploy` runs `scripts/deploy.mjs` from the laptop, for every site. The script refuses uncommitted changes, builds (which runs the sample's check), deploys, and prints a checklist. The exact steps are in file 12. Only Ming Ming runs deploys and rollbacks; agents are denied both (file 6a). `wrangler deploy` is never run directly, because it uploads whatever is in `out/`.

    The script is Node, not an inline npm-script, so it behaves the same in PowerShell, and so it can set environment variables for the build without shell-specific syntax.
*   **Rollback.** `wrangler rollback` restores an earlier Worker version. A rolled-back sample version keeps its existing measurement record line, so no new measurement is needed.
    *   **After rolling back the sample:** find the version's commit in Cloudflare's version list, copy that commit's record line into klypt's `proof.result`, and deploy klypt.
    *   **After rolling back klypt:** check that its figure still names the live sample commit. If not, fix it and deploy.

### 2. The klypt page (this repo)

*   **One content file, `content/site.ts`,** typed as `SiteContent` so a missing field fails type-checking. The page, the metadata, the preview image's alt text and the 404 page all read from it. It holds:
    *   identity: public name, positioning line, audience ("gyms, salons and tuition centres"), area, SSM number (or `null` unless registered)
    *   contact: WhatsApp digits, the number as displayed, the page's pre-filled text, email address and subject "Website enquiry (klypt page)", reply window
    *   offer: starting price, founding rate and its end date, what's included, what's extra, what recurs yearly, per-change fee, "about N weeks" value, FAQ entries
    *   proof: the sample's address and `proof.result` (median LCP in seconds, measured date, sample commit, theme, saved report) and `proof.accessibility` (what was checked and when), copied from the measurement record
    *   site: address (`metadataBase`), footer year
*   **Values that aren't known yet are `null`,** not placeholders. File 13 lists what each `null` hides. So the page can go live on 31 January before the price is fixed, and "RM X" can never ship. On 17 February, only `ssmNumber` and `photo` may still be `null`.
*   **Sections,** in the decided order, each its own server component: skip link, hero (with WhatsApp button), the labelled gym sample (a screenshot of the sample's first screen labelled "Sample site", the plain-words result, the measured date, a link to the saved report, and the accessibility checks with their date), price with what's included and the three-question FAQ, how it works, who I am (photo, role, area), contact (who replies and when, WhatsApp button again, "Or just reply to the message I sent you", the number as copyable text and the email address as a link), footer.
*   **Indexing.** The klypt page is indexable. There's no robots file and no sitemap: without a robots file crawling is allowed, and a one-page site has nothing to list.

### 3. The gym sample template (new private repo)

*   **Repo.** `<studio-org>/klypt-sample`, private, marked as a GitHub template repository so "Use this template" makes a client copy with no shared history. Its `AGENTS.md` facts are rewritten before the first agent session: gym sample and client starter, CSS only, Cloudflare static export, no effect libraries.
*   **Business content, `content/business.json`,** with its type and comments in `content/business.ts`, which imports the JSON and types it as `BusinessContent`. It holds: name, tagline, services, packages with prices, opening hours, area, map, photos, the client's WhatsApp digits and pre-filled text, an optional email, the site address and the footer year.
    *   **Why JSON:** making a client copy becomes "replace one data file", and the real-build test can plant values by editing JSON instead of TypeScript source.
    *   **The template's WhatsApp digits are an empty string.** The sample never uses them.
*   **klypt's own details, `content/klypt.json`:** klypt's WhatsApp digits (current and any earlier numbers), klypt's email, the sample's address and the label wording. It's JSON so both the site and the plain-Node check script can read the same file. In this repo, it's the one place klypt's number lives.
*   **The switch.** `isConcept` is `true` only when the build runs with `KLYPT_CONCEPT=1`. It's off by default, so a fresh client copy starts off. Only the `:sample` scripts (`build:sample`, `preview:sample` and `deploy:sample`) set it. In the template itself, the plain versions fail the check by design. One module, `lib/concept.ts`, turns the switch into everything concept-only:

    | Behaviour | Concept on (the sample) | Concept off (a client) |
    |---|---|---|
    | Label bar | shown on every screen | absent |
    | `<meta name="robots">` | `noindex, nofollow` | absent |
    | WhatsApp target and text | klypt's number, "Hi klypt, I saw the gym sample" | the client's number and text |
    | Email link | klypt's address, "Website enquiry (gym sample)" | the client's address, or none |
    | Preview image | `og-sample.png` (labelled) | `og.png` |

    Neither mode has a robots file. A `Disallow` rule would stop search engines from reading the `noindex` tag.
*   **The label bar** is sticky at the top. `scroll-padding-top` matches its height (a `--bar-height` token), so a focused element scrolled into view is never hidden behind it. On short viewports (such as 200% zoom on a phone) a height media query makes it static, so it scrolls away instead of covering the screen.
*   **The build check, `scripts/check-concept.mjs`,** runs as `postbuild`, so every `npm run build` (and every deploy) runs it. It scans what actually ships: the files in `out/`, including the `.txt` page data that Next.js writes next to each page. It also reads `wrangler.jsonc`, so a client copy can't deploy over the sample. The full rules are in file 29.
    *   **On failure,** it lists each problem with its file, then deletes `out/` so a bad build can't be uploaded.
    *   **Its top comment** says it's an abstraction ahead of a second use, and that the first client copy is that second use (`AGENTS.md`).
*   **Testing the check, `scripts/test-concept-check.mjs`** (`npm run test:check`, template repo only). It runs seven real `next build`s with values planted in `content/business.json` and `wrangler.jsonc` (the cases are in file 30). For each case it checks both the exit code and the reason the check printed. It puts both files back and deletes `out/` when it ends. If it's killed first, the planted values show up as uncommitted changes, which the deploy script already refuses.
*   **Sections:** skip link, label bar (concept only), hero, services, packages, opening hours, map, contact (WhatsApp button and copyable details), footer (in concept mode, "Sample site by klypt" links to the klypt page).
*   **Map.** The sample uses an illustrated area map as an inline SVG, with no pin. A client site uses a static map image that links to Google Maps. The content type allows both.
*   **Photos** show the space and the equipment, never a person captioned as staff. Each photo's source and licence goes in `docs/image-licences.md`.
*   **Making a client copy** follows `docs/new-client-copy.md`: use the template, rewrite the `AGENTS.md` facts, replace `content/business.json`, the tokens, the photos, `og.png` and the favicon, set the site address, point `wrangler.jsonc` at the client's account and domain, run `npm run build` (concept off, check passes), deploy, then measure with the fixed method.

### 4. The operations

Pricing, outreach, reply logging and scoring are in the private operations doc. The sites depend on two parts of it:

*   **The measurement record** has one line per measured sample deploy: date, commit, Lighthouse version, theme, the five runs, the median LCP, the report link, and whether it's published. For the published result, print the median run's report page to a PDF and save it in klypt's `public/reports/`, with its date in the name. How long PageSpeed Insights keeps its own links isn't known, so the klypt page doesn't depend on them. A separate line records each accessibility check: site, theme, date, and what was checked.
*   **Two manual links:**
    *   sample deployed → the figure-sync checklist, the same day (file 32)
    *   price fixed → klypt's offer fields → deploy klypt

### 5. Hours budget

The hours estimate is in the private operations doc.

### 6. The cut order

| When | What happens that day | Hours saved (estimate) |
|---|---|---|
| Applied up front | Cut 1: no signature interaction | already out of the budget |
| Sun 10 Jan, if the sample won't make 17 January | The build-check test (file 30) waits until before the first paid client copy. Its cases 1, 4 and 5 are checked by hand instead. | 2 to 4 |
| Sun 17 Jan missed | Cuts 2 and 3 together: no dark mode on either site | 6 to 10 |
| Sun 31 Jan missed | Cuts 2 and 3, if not already made. Otherwise the launch and every later date move back one week. | 6 to 10, or 14 more hours |
| Fri 5 Feb or Wed 17 Feb missed | The launch and every later date move back one week | 14 more hours |

Both sites are light-only until slice 5, so cuts 2 (klypt page) and 3 (sample) mean skipping slice 5. On the same day, change "light and dark theme" to "light theme" in klypt's `content/site.ts`, and stop asking clients for a light-coloured logo.

## Alternatives Considered

Each entry keeps the attribution it had in the brief:

*   **Rejected by author** means the author decided against it.
*   **Set aside in discussion** means it was dropped while brainstorming, with no separate author decision.
*   **Deferred by author** means it's planned for later.

Entries with "(drafting)" in the heading were settled in this document on 2026-12-18:

*   **Rejected by author (drafting)** means the author chose at a decision point.
*   **Not chosen in drafting** means the drafting session made a mechanical choice, and the author then approved the Technical Plan that records it.

**Proposed by** names who raised an option, where that's known. Where no pros, cons or reason were recorded, the entry says so instead of inventing them.

### Market and offer

#### Independent cafés and local F&B as the target

*   **Pros**: Not recorded.
*   **Cons**: Tighter budgets and busier owners.
*   **Reason for Rejection**: Rejected by author in favour of appointment-based local businesses.

#### B2B SMEs, consultants and professional groups as the target

*   **Pros**: Not recorded.
*   **Cons**: Not recorded.
*   **Reason for Rejection**: Rejected by author in favour of appointment-based local businesses. No reason was recorded.

#### A physio clinic as the sample business

*   **Pros**: A clinic is an appointment-based business, like the target market.
*   **Cons**: Healthcare advertising rules in Malaysia may limit testimonials and before-and-after photos.
*   **Reason for Rejection**: Set aside in discussion in favour of a gym. Clinics also stay off the target list until those rules are checked.

#### Several languages on the site

*   **Pros**: Not recorded.
*   **Cons**: Not recorded.
*   **Reason for Rejection**: Rejected by author for v1. No reason was recorded. The site is English only.

### Proof

#### Two concept sites in v1

*   **Pros**: Salon and tuition owners would see a sample that matches their own business.
*   **Cons**: Roughly doubles the sample work on a solo schedule.
*   **Reason for Rejection**: Rejected by author. Cut to one, so that v1 launches sooner.

#### Unrequested redesigns of real local businesses as public portfolio pieces

*   **Pros**: Speaks directly to each prospect's own business.
*   **Cons**: Uses another business's name and brand without permission.
*   **Reason for Rejection**: Set aside in discussion. `AGENTS.md` says never to reproduce another site's brand.

#### Screenshots of the sample instead of a live site

*   **Pros**: No hosting or measuring needed.
*   **Cons**: The proof becomes a claim nobody can check.
*   **Reason for Rejection**: Set aside in discussion.

#### A thin v0 within days, with outreach starting early

*   **Proposed by**: four reviewers of the brief.
*   **Pros**: Earlier feedback from the market.
*   **Cons**: Prospects would see two different sites.
*   **Reason for Rejection**: Rejected by author. With prospects seeing different sites, the success test couldn't say whether v1 works.

#### A WhatsApp catalogue, Instagram grid and PDF one-pager instead of a site

*   **Pros**: Ready in days.
*   **Cons**: A web studio with no website loses anyone who checks.
*   **Reason for Rejection**: Advised against in the brief's review, except as a 1 to 2 week stopgap. The author kept a Next.js site.

#### Building on Carrd or Framer instead of Next.js

*   **Pros**: Faster to build.
*   **Cons**: Contradicts "the site itself is the proof" for a web studio.
*   **Reason for Rejection**: Advised against in the brief's review. The author kept a Next.js site.

### Sample-site structure

#### A concept stripped down by hand for each client

*   **Pros**: No switch and no build check to write.
*   **Cons**: Every client copy means removing each concept-only piece by hand.
*   **Reason for Rejection**: Rejected by author in favour of a client site with a concept switch. Removing pieces by hand fails silently the first time one is missed.

#### The sample as a route group inside this repo

*   **Proposed by**: two reviewers of the brief.
*   **Pros**: One repo and one deploy.
*   **Cons**:
    *   It needs an exception to the one-font-pairing rule.
    *   The two sites' measurements get mixed.
    *   It would have to be pulled out later to reuse for clients.
*   **Reason for Rejection**: Rejected by author in favour of a separate repo.

#### `isConcept` as a value committed in a file (drafting)

*   **Pros**: Visible in the code and in review.
*   **Cons**: The sample deploys from the template repo, so the committed value would have to be "on". Every client copy would then start in concept mode, which contradicts "off by default".
*   **Reason for Rejection**: Not chosen in drafting. The switch is a build-time variable that only the `:sample` scripts set.

#### Working out the switch from the site address (review, 2026-12-24)

*   **Proposed by**: reviewers of this document.
*   **Pros**: No variable and no `:sample` scripts. The sample is whatever is built with the sample's address.
*   **Cons**: A client copy with new content but unchanged addresses would count as the sample, so the check would test it against the sample's rules.
*   **Reason for Rejection**: Not chosen. The variable makes a plain `npm run deploy` fail in that case.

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
*   **Cons**: Not recorded.
*   **Reason for Rejection**: Rejected by author. No reason was recorded. The klypt repo stays public; the sample repo is private.

### Tracking and measurement

#### `?ref=` codes in links, plus a batch code per outreach batch

*   **Proposed by**: the brief's first review.
*   **Pros**: Each click could name its batch.
*   **Cons**: One more thing to maintain, for information the log already has.
*   **Reason for Rejection**: Rejected by author. The pre-filled text already identifies the site.

#### Cloudflare Web Analytics

*   **Proposed by**: the brief's second review.
*   **Pros**: Cookie-free page-view counts.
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

### Contact

#### A copy button for the number and email (drafting)

*   **Pros**: One tap copies the value.
*   **Cons**:
    *   It needs a client component and the Clipboard API, which in-app browsers may block.
    *   It would be the only JavaScript of klypt's own on either site.
*   **Reason for Rejection**: Not chosen in drafting. The values are plain text with `user-select: all`, and G8's tap tests check that copying works.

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

*   **Pros**: Halves the contrast checks and the published results.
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
    *   Neither site collects personal data, and no prospect or client data goes in either repo.
*   **Performance.**
    *   The `AGENTS.md` budget applies, and the figures published are mobile lab results from the fixed method (see Definitions).
    *   Neither site ships JavaScript of its own.
    *   No animation touches the headline or the first image.
    *   Fonts are self-hosted at build time.
    *   Images are pre-sized AVIF and WebP files.
*   **Rollout and rollback.**
    *   Deploys go only through `npm run deploy` from a clean working tree.
    *   `wrangler rollback` restores an earlier version. The follow-up steps are in Technical Plan §1.
    *   From 17 February until round one closes, only logged fixes are deployed, each followed by a preview check and, for the sample, a re-measure.

## Risks & Mitigations

| Risk | Mitigation | Accepted |
|---|---|---|
| A week lost to illness or other work | The cut table (Technical Plan §6), then moving the launch | Yes |
| Cloudflare's terms rule out commercial use | Read them in week 1. The sites are plain files, so another static host works; only `_headers` needs rewriting | No |
| The domain is late | If SSM would delay `.com.my`, buy `.com` or `.my` in week 1 | No |
| The laptop or its Cloudflare login is lost | Two-factor login, backup codes offline, code pushed to GitHub | Yes |
| An earlier version of the business sections stays in this repo's public history | None. New details go only in the private doc | Yes |
| A broken deploy goes unnoticed | Check the live page after every deploy | Yes |
| A figure isn't updated after a sample deploy | The printed checklist | Yes |

--------------------------------------------------------------------------------

## Additional Resources

*   `concepts_brief.md` (kept private, not in this repo): the brainstorm, with both reviews of the brief (2026-12-12 and 2026-12-15) and the change from two founders to one (2026-12-18).
*   `node_modules/next/dist/docs/app/guides/static-exports.md`: the Next.js 16.5.1 static export guide, including its "Unsupported Features" list. The public copy is at <https://nextjs.org/docs/app/guides/static-exports>.
*   [AGENTS.md](../../AGENTS.md) and `.github/instructions/`: the project rules both sites follow.

## Where this document differs from the brief

The author reviewed these on 2026-12-18 and kept this document's version of each:

1.  **Preview script.** `npm run start` is removed. `npm run preview` builds and serves `out/` with `wrangler dev`, instead of `start` pointing at a separate static server.
2.  **Starting commit.** The sample repo starts from a copy of the files at slice 1 (rules fix and static export), not the original scaffold commit.
3.  **Client checklist.** It starts with "Use this template", not "remove noindex". `noindex` is off by default and the build check rejects it.
4.  **Rollbacks.** A rollback to an already-measured sample version needs no new measurement.

The review fixes on 2026-12-24 added these:

1.  **Cut order.** The build-check test can be postponed on 10 January, and the launch moves a week once dark mode is already cut.
2.  **Rerun address.** The rerun gets a temporary address on klypt's domain, hidden from search, instead of a preview address.
3.  **Report link.** The klypt page links to a saved PDF of the report, not to PageSpeed Insights.
4.  **No sitemap or robots file** on either site.

## Future Improvements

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
| 0 | none | Everything in file 39: accounts, domain, DNS, email, both Cloudflare checks, PDPA check, sample gym name | week 1 |
| 1 | klypt | Rules fix, static-export change, light theme only, Wrangler, deploy script. The placeholder page deploys to the real domain. | week 1 |
| 2 | sample | Repo created in week 1 from slice 1's files; rules rewritten; content, switch, check, test, sections, light theme; deployed and measured | Sun 17 Jan |
| 3 | klypt | The klypt page, light theme, figures from the record | Sun 31 Jan |
| 4 | private copy | The timed rerun: a made-up salon or tuition centre, concept off, deployed to a temporary address hidden from search, measured, then deleted | Sun 31 Jan |
| 5 | both | Dark themes, unless cuts 2 and 3 have fired | Fri 5 Feb |
| 6 | klypt | Price, founding rate and N weeks, set and deployed between 1 and 7 February. Then final copy, previews, tap tests and the freeze | Wed 17 Feb |

**Slice 1 starts with one step on Ming Ming's laptop:** add `concepts_brief.md`, `design_draft.md` and the review reports to `.git/info/exclude`. Git then ignores them on that laptop only, and their names don't appear in the public repo. Without this, the deploy script refuses to run.

The sample repo is created from a copy of slice 1's files, so it inherits the static-export setup and the corrected rules, and none of the klypt page's code (slice 3 comes later). Code both sites need is written in the sample first and copied to this repo in slice 3.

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
    *   **New rule, deploys:** agents never deploy or roll back. They give Ming Ming the command.
    *   **Definition of done, new item:** checked in each theme the site ships.
    *   **The Next.js block:** run `npm run dev` once in slice 1 and commit the block Next.js adds to this file. Otherwise every later `npm run dev` leaves an uncommitted change, and deploys refuse to run.
*   **Why**: Agents follow these lines, not the brief. Today they describe a different business, voice, animation library and host.

#### 2. `app/layout.tsx` (Modify, slices 1 and 3)

*   **Type / Scope**: Root layout and metadata.
*   **Proposed Changes**:
    *   **Slice 1:** set the description to "One-page websites for gyms, salons and tuition centres in the Klang Valley."
    *   **Slice 3:** build all metadata from `content/site.ts`: `metadataBase` from `siteUrl`, title and description from `meta`, and `openGraph` (type `website`, locale `en_MY`, `meta.siteName`, and image `/og.png` at 1200×630 with `meta.ogAlt`). Replace Geist with the font pair chosen in the design step (`next/font`). Render the skip link as the first element in `<body>`.
*   **Why**: The preview card and search snippet must describe the real offer and use absolute addresses on klypt's domain.

#### 3. `next.config.ts` (Modify, slice 1)

*   **Type / Scope**: Build configuration.
*   **Proposed Changes**: Add `output: 'export'`. Remove `cacheComponents` and `partialPrefetching`, with their comments. Keep `experimental.agentUpgrade: false` and the Turbopack Tailwind rule. Add no `images` setting.
*   **Why**: A static export is the hosting decision, and those two settings aren't supported with it.

#### 4. `package.json` (Modify, slices 1 and 3)

*   **Type / Scope**: Scripts and dependencies.
*   **Proposed Changes**:
    *   Scripts: `start` is removed; `preview` is `npm run build && wrangler dev` (through `npm run build`, so the sample repo's `postbuild` check also runs on every preview); `deploy` is `node scripts/deploy.mjs`. `lint` becomes `eslint --max-warnings 0`, so warnings fail it. `dev` and `build` stay as they are.
    *   `engines.node` is `^22.19.0 || >=24`. Wrangler 4.176.0 needs 22.19 or newer, and ESLint doesn't support 23.
    *   Slice 1: devDependency `wrangler` pinned to `4.176.0`. MIT OR Apache-2.0, 9.3 MB unpacked plus a 111 MB Windows runtime, dev only, nothing reaches the browser.
    *   Slice 3: dependency `lucide-react` pinned to `1.96.0`, the same version as the sample. ISC, 37.6 MB unpacked, per-icon imports so only the icons used should reach the browser.
*   **Why**: `next start` throws under a static export, and deploys must go through the script.

#### 5. `package-lock.json` (Modify through `npm install` only)

*   **Type / Scope**: Lockfile.
*   **Proposed Changes**: Updated by `npm install wrangler@4.176.0 --save-dev --save-exact` and `npm install lucide-react@1.96.0 --save-exact`. The protect-files hook blocks hand edits.
*   **Why**: Records the exact dependency tree.

#### 6. `.claude/launch.json` (Modify, slice 1)

*   **Type / Scope**: Preview configuration for agents.
*   **Proposed Changes**: Rename the configuration to `klypt-preview`, run `npm run preview`, port `8787`.
*   **Why**: Agents preview the built `out/` the way production serves it, never `next dev`.

#### 6a. `.claude/settings.json` (Modify, slice 1)

*   **Type / Scope**: Agent permissions.
*   **Proposed Changes**: Add these to the deny list, each once as `Bash(…)` and once as `PowerShell(…)`: `npm run deploy*`, `node scripts/deploy.mjs*`, `wrangler deploy*`, `wrangler rollback*`, `npx wrangler deploy*`, `npx wrangler rollback*`. Try one of each afterwards to confirm it's blocked. Ming Ming makes this edit, because it changes agent permissions.
*   **Why**: Only Ming Ming changes the live sites, the same way only Ming Ming pushes. A direct `wrangler deploy` also skips the build check.

#### 7. `.github/instructions/react-next.instructions.md` (Modify, slice 1)

*   **Type / Scope**: Copilot and agent rules for React and Next.js.
*   **Proposed Changes**:
    *   Line 35: replace the `next/image` advice. Under a static export, images use the project's `Picture` component (`<picture>` with pre-sized AVIF and WebP sources, an `<img>` with `width`, `height` and `alt`, and React's `fetchPriority="high"` on the first image). `next/font` and `next/link` stay.
    *   Line 43: replace the `motion` components rule with "CSS transitions only in v1 (see `AGENTS.md`). If Motion is added later, use `LazyMotion` with `m` components and respect `useReducedMotion()`."
*   **Why**: These lines contradict the static export and the CSS-only decision, and Copilot reviews against them.

#### 8. `.github/instructions/motion.instructions.md` (Modify, slice 1)

*   **Type / Scope**: Motion rules.
*   **Proposed Changes**: One line under the title: this project uses CSS transitions only in v1, and the GSAP and Motion sections apply only if a library is added later.
*   **Why**: Stops reviews from asking for a library the project has ruled out.

#### 9. `.gitignore` (Modify, slice 1)

*   **Type / Scope**: Ignore rules.
*   **Proposed Changes**: Add `.wrangler/` (Wrangler's local state).
*   **Why**: It doesn't belong in git.

#### 9a. `eslint.config.mjs` (Modify, slice 1)

*   **Type / Scope**: Lint rules.
*   **Proposed Changes**: Add a `no-restricted-imports` rule for `next/image`, with the message "Use the Picture component" (created in slice 2 for the sample and slice 3 here). Add `.wrangler/**` to `globalIgnores`, because ESLint doesn't read `.gitignore`.
*   **Why**: A static-export build doesn't fail on `next/image`, so lint has to catch it. The sample repo inherits the rule.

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
    1.  Stop if `git status --porcelain` prints anything: "Uncommitted files found. Commit them, move them, or list them in `.git/info/exclude`. This repo may be public, so check before committing."
    2.  Read the short commit with `git rev-parse --short HEAD`. Warn if `git branch -r --contains HEAD` prints nothing, because the commit hasn't been pushed.
    3.  Run `npm run lint`, `npm run build`, then `npx wrangler deploy --message "commit <id>"`, so Cloudflare's version list shows the commit. Stop on the first failure.
    4.  Print "Deployed <commit> on <date>" (Wrangler prints the Worker's name itself) and a short checklist that suits any site: open the live page, check the link preview in WhatsApp, and re-measure if a figure is published for this site.
    *   **Starting commands:** run each one as a single string with `execSync(command, { stdio: "inherit", env })`, and exit with that command's exit code. On Windows, `npm` and `npx` don't start from Node without a shell (tested on 2026-12-24). Command strings hold only fixed text and the commit id. Files 30 to 32 use the same method.
*   **Why**: Every deploy matches a commit and passes lint and the build. The sample's extra steps are added in its own repo (file 32).

#### 13. `content/site.ts` (Create, slice 3; Modify, slice 6)

*   **Type / Scope**: Typed content for the klypt page.
*   **Proposed Changes** (schema; `export const site: SiteContent = {…}`, not `satisfies`, which makes fields set to `null` unreadable in the components):

    ```text
    siteUrl: "https://<klypt-domain>"
    meta: { title, description, siteName, ogAlt }
    footerYear: 2027
    identity: { publicName, role, area, ssmNumber: string | null, photo: PictureSpec | null }
    positioning: { headline, intro, audience: ["gyms", "salons", "tuition centres"] }
    contact: { whatsappDigits: "60…" (no "+", no leading 0), whatsappDisplay,
               whatsappText: "Hi klypt, I saw your website", email,
               emailSubject: "Website enquiry (klypt page)", replyWindow }
    offer: { fromPriceRM: number | null,
             foundingRate: { priceRM: number, until: string, clients: number } | null,
             includes: string[], extras: string[], yearly: string[],
             perChangeFeeRM: number | null, deliveryWeeks: number | null,
             faq: three entries (change prices or hours; who owns the domain;
                  why not just my Google listing) }
    howItWorks: { step, detail }[]
    proof: { sampleUrl: "https://sample.<klypt-domain>", screenshot: PictureSpec,
             result: { lcpSeconds, measuredOn, sampleCommit, theme: "light",
                       reportPath: "/reports/sample-<date>.pdf" } | null,
             accessibility: { checkedOn, what: "automated checks plus a manual
                              keyboard and screen-reader check" } | null }
    ```

    *   **The published figure is the median Largest Contentful Paint** from the five PageSpeed Insights mobile runs, written as "the main content appeared in X seconds in a mobile lab test on <date>".
    *   **What each `null` hides:**

    | Field | When it's `null` |
    |---|---|
    | `fromPriceRM` | The whole pricing section is hidden, including the FAQ |
    | `foundingRate`, `perChangeFeeRM` | Only that line is hidden |
    | `deliveryWeeks` | Only the "about N weeks" sentence is hidden |
    | `proof.result` | The result, date and report link are hidden. The labelled screenshot stays |
    | `proof.accessibility` | Only that line is hidden |
    | `photo`, `ssmNumber` | Only that item is hidden |

*   **Why**: One source for the page, the metadata and the 404 page. `null` stops placeholder prices or figures from shipping.

#### 14. `lib/links.ts` (Create, slice 3)

*   **Type / Scope**: Two pure helper functions.
*   **Proposed Changes**: Copied from the sample repo (file 28), not shared. `whatsappHref(digits, text)` returns `https://wa.me/<digits>?text=<encodeURIComponent(text)>`. `mailtoHref(address, subject)` returns `mailto:<address>?subject=<encodeURIComponent(subject)>`.
*   **Why**: Used by the hero, the contact section and the 404 page. That's more than one use, so a helper is allowed (`AGENTS.md`).

#### 15. `components/` (Create, slice 3)

*   **Type / Scope**: Server components, each with a top comment.
*   **Proposed Changes** (`SkipLink`, `WhatsAppButton` and `Picture` are copied from the sample repo, file 34):
    *   **`SkipLink.tsx`:** jumps to `#main`.
    *   **`Hero.tsx`:** what klypt does, who it's for, the Klang Valley, and a WhatsApp button.
    *   **`SampleProof.tsx`:** the sample screenshot labelled "Sample site", the plain-words result, the measured date and a link to the saved PDF report. The result is written as text, so nobody needs the PDF to read it. One line says anyone can test the sample's address on PageSpeed Insights. Below it, `proof.accessibility`: what was checked and when.
    *   **`Pricing.tsx`:** the price, what's included, what's extra, what recurs yearly, the founding rate and the three-question FAQ (native `<details>` elements).
    *   **`HowItWorks.tsx`:** the steps, what the owner supplies, and "about N weeks after I have your content".
    *   **`About.tsx`:** photo, role, area, and the SSM number only if it isn't `null`.
    *   **`Contact.tsx`:** who replies and when, the WhatsApp button, "Or just reply to the message I sent you", the number as copyable text (`user-select: all`), and the email address as a `mailto:` link built with `mailtoHref`, whose visible text is the address. If the tap tests show the address can't be copied, add it as plain text beside the link.
    *   **`Footer.tsx`:** the footer year from content.
    *   **`WhatsAppButton.tsx`:** props `{ digits, text, label }`, with no content imports, so it works in both repos. A Lucide message icon plus the visible label "Message on WhatsApp". It renders even when `digits` is empty, so the sample's build check can catch that.
    *   **`Picture.tsx`:** props `{ picture: PictureSpec, priority?: boolean }`. It exports the type `PictureSpec = { base, widths: number[], sizes: string, alt, width, height }`, which both content files use.
        *   Files are named `<base>-<width>.avif` and `<base>-<width>.webp`.
        *   It renders `<picture>` with AVIF and WebP sources, each with `srcset` and `sizes`. The `<img>` uses the largest WebP.
        *   With `priority`, it sets `fetchPriority="high"`. Otherwise it sets `loading="lazy"`.
*   **Why**: One component per section in the decided order, with no client components.

#### 16. `app/page.tsx` (Modify, slice 3)

*   **Type / Scope**: Home page.
*   **Proposed Changes**: Replace the placeholder with `<main id="main">` holding the sections in order: hero, sample proof, pricing, how it works, about, contact. The footer follows `<main>`.
*   **Why**: The decided section order.

#### 17. `app/not-found.tsx` (Create, slice 3)

*   **Type / Scope**: 404 page, exported as `out/404.html`.
*   **Proposed Changes**: `<main id="main">` with a short heading, a link to the home page, the WhatsApp button and the email link, as in `Contact.tsx`.
*   **Why**: A mistyped link from a message still reaches klypt.

#### 18. `public/reports/` (Create, slice 3)

*   **Type / Scope**: Saved lab reports.
*   **Proposed Changes**: One PDF per published sample result: the median run's PageSpeed Insights page, printed to PDF and named `sample-<date>.pdf`.
*   **Why**: The proof link stays live for as long as the klypt page does.

#### 19. `app/globals.css` (Modify, slices 1, 3 and 5)

*   **Type / Scope**: Design tokens and base styles.
*   **Proposed Changes**:
    *   **Slice 1:** remove the starter's automatic dark block and set `color-scheme: light`. The sample repo inherits this, so neither site can go live with an unchecked dark theme.
    *   **Slice 3:** tokens for colour (light), a `clamp()` type scale, 4px spacing, radii, shadows, a z-index scale, easing curves and durations; `color-scheme: light`; a `prefers-reduced-motion: reduce` rule; a focus ring with 3:1 contrast; `@theme inline` exposing the tokens to Tailwind.
    *   **Slice 5:** add the dark block and change to `color-scheme: light dark`. If cut 2 fires, slice 5 doesn't happen here.
*   **Why**: `AGENTS.md` asks for these tokens. Shipping light first means a half-checked dark theme never goes live.

#### 20. `public/og.png`, `public/images/`, `app/favicon.ico` (Create or Replace, slice 3)

*   **Type / Scope**: Static assets.
*   **Proposed Changes**:
    *   **`og.png`:** 1200×630, under 300 KB, the klypt name and the one-line offer.
    *   **`public/images/`:** the founder photo and the sample screenshot, as AVIF and WebP at two or three widths each. Both formats stay by the author's decision. A `sharp` script can take over the exports later (see Future Improvements).
    *   **`favicon.ico`:** a klypt mark from the design step.
*   **Why**: The preview card, the about section and the proof section need them, and the scaffold's favicon is the Next.js default.

#### 21. `docs/designs/klypt-website-v1.md` (Modify, during review)

*   **Type / Scope**: This design document.
*   **Proposed Changes**: Already saved. Later changes are made here, not in `design_draft.md`.
*   **Why**: The source of truth from approval onwards.
*   **Exposure**: this repo is public. The business sections moved to a private doc on 2026-12-24. An earlier version, pushed on 2026-12-18, stays in the public history.

### Target files: the sample repo (`<studio-org>/klypt-sample`, private)

Ming Ming creates the repo in week 1:

1.  Copy the files committed at slice 1 into a new folder, dot-folders included, but without `.git` or any uncommitted file.
2.  Delete `docs/designs/`, so the business sections never reach the sample or a client copy.
3.  Make the first commit there. The sample repo has none of this repo's history.
4.  Create it on GitHub as private, and mark it as a template repository.

Files inherited unchanged aren't listed.

#### 22. `AGENTS.md` (Modify, slice 2, before the first agent session)

*   **Type / Scope**: Project rules.
*   **Proposed Changes**:
    *   **Facts:** the gym sample and the client starter, CSS only, Cloudflare static export, no effect libraries, "Build: `npm run build:sample`", "Preview: `npm run preview:sample`", "Deploy: `npm run deploy:sample`, run by Ming Ming", "Tests: `npm run test:check` (seven real builds)".
    *   **New fact:** on a client copy, rewrite this facts block first.
    *   **The "Online libraries" section** says effect libraries aren't used in this repo.
    *   **Licence rule:** nothing licensed MIT plus Commons Clause, such as React Bits, goes into the template, because the template is resold inside client sites.
*   **Why**: Agents in this repo build client sites, not klypt's page.

#### 23. `package.json` (Modify, slice 2)

*   **Type / Scope**: Scripts.
*   **Proposed Changes**: Add the dependency `lucide-react`, pinned to `1.96.0` (ISC). `package-lock.json` changes with it, through `npm install` only. `name` is `klypt-sample`. `postbuild` is `node scripts/check-concept.mjs`. `build:sample` is `node scripts/with-concept.mjs npm run build`. `preview:sample` is `node scripts/with-concept.mjs npm run preview`. `deploy:sample` is `node scripts/deploy.mjs --sample`. `test:check` is `node scripts/test-concept-check.mjs`. `build`, `deploy` and `preview` stay as inherited, with concept off, so in the template they fail the check by design.
*   **Why**: The `:sample` scripts are the intended way to switch concept mode on. A `KLYPT_CONCEPT` left in the shell also affects plain `build` and `preview`, but not `deploy`, which clears it.

#### 24. `wrangler.jsonc` (Modify, slice 2)

*   **Type / Scope**: Worker configuration.
*   **Proposed Changes**: `name: "klypt-sample"`, route `sample.<klypt-domain>` as a custom domain. Everything else as in file 10. Don't mention either value in this file's comments, because the check searches its text.
*   **Why**: Its own Worker and subdomain.

#### 25. `content/business.json` and `content/business.ts` (Create, slice 2)

*   **Type / Scope**: Business content (data) and its type (code).
*   **Proposed Changes** (schema in `business.ts`, with comments; `export const business: BusinessContent = data`):

    ```text
    siteUrl: string                // template: "https://sample.<klypt-domain>"
    meta: { title, description, siteName, ogAlt }
    footerYear: number
    name, tagline, kind: string, area: string   // sample: area name only, no street
    hero: PictureSpec, photos: PictureSpec[]    // space and equipment, no people as staff
    services: { name, description }[]
    packages: { name, priceRM, period, includes: string[] }[]
    hours: { days, opens: "HH:MM", closes: "HH:MM" }[]
    map: { picture: PictureSpec | null, href: string | null, attribution: string | null }
                                   // picture null = the illustration
    contact: { whatsappDigits: string (template: ""), whatsappDisplay,
               whatsappText, email: string | null, emailSubject: string | null }
    ```

*   **Why**: Replacing this one file is how a client copy changes business. JSON lets the real-build test plant values.

#### 26. `content/klypt.json` (Create, slice 2)

*   **Type / Scope**: klypt's own details, read by the site and by the check.
*   **Proposed Changes** (schema):

    ```text
    whatsappDigits: ["60…"]        // first = current; earlier numbers stay listed
    whatsappDisplay: ["+60 …"]     // same order as the digits
    email: "…@<klypt-domain>"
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
    ```

*   **Why**: Every concept-only behaviour comes from one boolean, read in one place.

#### 28. `lib/links.ts` (Create, slice 2)

*   **Type / Scope**: Two pure helper functions, `whatsappHref` and `mailtoHref`, as described in file 14.
*   **Proposed Changes**: Written here first, because the sample is built first. Slice 3 copies the file to the klypt repo.
*   **Why**: Client copies mustn't depend on klypt's repo, so the code is copied, not shared.

#### 29. `scripts/check-concept.mjs` (Create, slice 2)

*   **Type / Scope**: Plain-Node build check, run as `postbuild`.
*   **Proposed Changes** (pseudocode):

    ```text
    mode = KLYPT_CONCEPT == "1" ? on : off
    klypt = read content/klypt.json;  sampleHost = host of klypt.sampleUrl
    index = out/index.html;  target = text of wrangler.jsonc

    both modes:
      a wa.me/ link in any .html file has fewer than 8 digits → "WhatsApp link has no number"
      index has no wa.me/ link → "no WhatsApp link"
    mode off:
      first delete out/og-sample.png, which Next.js copies from public/
      any klypt.whatsappDigits, klypt.whatsappDisplay, klypt.email, klypt.klyptUrl,
        klypt.labelMarker or "og-sample.png"
        in any .html .txt .xml .js .json file under out/ → "klypt marker found"
      <meta name="robots" … noindex> in any .html file except 404.html and _not-found.html → "noindex found"
      og:image host in index is sampleHost → "site address is still the sample's"
      target contains "klypt-sample" or sampleHost → "deploy target is still the sample"
    mode on:
      index lacks the full klypt.label sentence → "label missing";  index lacks the noindex tag → "noindex missing"
      a wa.me/ link's digits aren't klypt.whatsappDigits[0] → "not klypt's current number"
      og:image host in index isn't sampleHost → "site address is not the sample's"
      target lacks "klypt-sample" or sampleHost → "deploy target is not the sample"

    any problem: print each one with its file, delete out/, exit 1
    otherwise: print "concept check passed (mode)"
    ```

    With concept on, the check looks for the full label sentence, because the footer also contains the shorter `labelMarker`.

    Next.js always adds a `noindex` tag to `404.html` and `_not-found.html`, and the word also appears in its own `.txt` and `.js` files. A real build on 2026-12-24 confirmed this, which is why the rule looks only at tags in the other `.html` files.

*   **Why**: G5. It scans what ships, in both directions.

#### 30. `scripts/test-concept-check.mjs` (Create, slice 2)

*   **Type / Scope**: Real-build test of file 29.
*   **Proposed Changes**:
    *   **Preconditions, in this order:** the working tree is clean (otherwise stop with "commit first", plus the restore message below if it applies), then `business.json`'s `siteUrl` equals `klypt.sampleUrl` (otherwise stop with "template repo only"). Ming Ming commits before running the test.
    *   **Builds:** `npm run build:sample` for "on", and `npm run build` with `KLYPT_CONCEPT` cleared for "off". The output is captured, so the test can read the printed reasons.
    *   **Restoring:** keep both original files in memory. Put them back and delete `out/` in a `finally` block.
    *   **After a crash or Ctrl+C:** the next run stops because the tree isn't clean. If either planted file has changed, it prints "If these are leftover test values, run `git restore content/business.json wrangler.jsonc`" for Ming Ming to run.
    *   **Passing a case:** the exit code matches, and the expected reason is among those printed.

    | # | Mode | Plant | Expect |
    |---|---|---|---|
    | 1 | on | none | pass |
    | 2 | on | `siteUrl` = `https://client.invalid` | fail: "site address is not the sample's" |
    | 3 | off | none (template as-is) | fail: "WhatsApp link has no number" |
    | 4 | off | client digits `60100000000`, `siteUrl` = `https://client.invalid`, and Worker name `client-test` and route `client.invalid` in `wrangler.jsonc` | pass |
    | 5 | off | as 4, plus klypt's digits in a service description | fail: "klypt marker found" |
    | 6 | off | as 4, plus the label marker in the tagline | fail: "klypt marker found" |
    | 7 | off | as 4, but with `wrangler.jsonc` left unedited | fail: "deploy target is still the sample" |

    A missing `noindex` in concept mode can't be planted through content, so no case covers it. Code review of `lib/concept.ts` covers it instead.
*   **Why**: The check is G5's only guard, so it's tested against real Next.js output.

#### 31. `scripts/with-concept.mjs` (Create, slice 2)

*   **Type / Scope**: About 10 lines of Node.
*   **Proposed Changes**: Joins the rest of its arguments into one command, runs it with `KLYPT_CONCEPT=1` added to the environment (the method in file 12), and exits with that command's exit code.
*   **Why**: npm runs scripts in `cmd.exe` on Windows, where setting a variable inline (`NAME=1 command`) doesn't work.

#### 32. `scripts/deploy.mjs` (Modify, slice 2)

*   **Type / Scope**: Deploy script, inherited from file 12.
*   **Proposed Changes**:
    *   **The switch:** add a `--sample` flag that sets `KLYPT_CONCEPT=1` for the build. Without the flag, delete the variable, so one left in the shell can't switch concept mode on.
    *   **The guard:** with `--sample`, stop unless `git remote get-url origin` ends in `/klypt-sample` or `/klypt-sample.git`.
    *   **The figure-sync checklist,** printed only with `--sample`:
        1.  Open the live sample.
        2.  Re-measure it today with the fixed method.
        3.  Add the record line with this commit, and save the median report as a PDF.
        4.  Retake the klypt page's screenshot if the sample's first screen changed.
        5.  In the klypt repo, add the PDF and update `proof.result`.
        6.  Deploy klypt, even if the figure is the same.
        7.  Check both link previews.

        Steps 4 to 6 start once the klypt page is live (slice 3).
    *   **In a client copy,** `deploy:sample` always stops at the guard, even before the site address has been changed.
*   **Why**: The klypt repo's script stays free of sample logic, and a client copy prints the general checklist. This is the only full copy of the figure-sync steps.

#### 33. `app/layout.tsx`, `app/page.tsx`, `app/not-found.tsx`, `app/globals.css` (Modify, slices 2 and 5; `not-found.tsx` is new)

*   **Type / Scope**: The sample's routes and styles.
*   **Proposed Changes**:
    *   **`layout.tsx`:** metadata from `business.json` (`meta` and `siteUrl`) plus `robots()` and `ogImage()`, and the sample's own fonts through `next/font`. The skip link comes first in `<body>`, then the label bar when `showBar` is true. When focused, the skip link shows above the bar.
    *   **`page.tsx`:** hero, services, packages, hours, map, contact.
    *   **`not-found.tsx`:** `<main id="main">` with the contact target's WhatsApp button and email link.
    *   **`globals.css`:** the sample's own tokens (the client's identity layer), `scroll-padding-top` set to a `--bar-height` token, and the bar made static on viewports under 480px high. The token is set per screen width, measured with the label wrapped, and is 0 with concept off. Dark mode arrives in slice 5 unless cut 3 fires.
*   **Why**: The sample's page, honesty rules and focus safety.

#### 34. `components/` (Create, slice 2)

*   **Type / Scope**: Server components.
*   **Proposed Changes**:
    *   **`SampleBar.tsx`:** sticky. The full label sentence as one unbroken piece of text, followed by a separate link, "See klypt's page".
    *   **`SkipLink.tsx`, `WhatsAppButton.tsx`, `Picture.tsx`:** written here first, as described in file 15. Slice 3 copies them to the klypt repo.
    *   **`Hero.tsx`, `Services.tsx`, `Packages.tsx`, `Hours.tsx`:** hours use `<time>` elements.
    *   **`AreaMap.tsx`:** the inline SVG illustration, or the image linking to Google Maps.
    *   **`Contact.tsx`:** the WhatsApp button, the number as copyable text and the email link, all from `contactTarget()`. If the email is `null`, no email shows.
    *   **`Footer.tsx`:** the business name and year. In concept mode it also shows "Sample site by klypt" with a link.
*   **Why**: The one-page package layout.

#### 35. `public/og.png`, `public/og-sample.png`, `public/images/`, `app/favicon.ico` (Create or Replace, slice 2)

*   **Type / Scope**: Static assets.
*   **Proposed Changes**:
    *   **`og-sample.png`:** shows the gym with the words "Sample site by klypt".
    *   **`og.png`:** a neutral placeholder that every client copy replaces.
    *   **`public/images/`:** photos as AVIF and WebP.
    *   **`favicon.ico`:** a mark for the made-up gym, replacing the Next.js default. Every client copy replaces it.
*   **Why**: Preview images for each mode.

#### 36. `docs/new-client-copy.md` and `docs/image-licences.md` (Create, slice 2)

*   **Type / Scope**: Checklists and records.
*   **Proposed Changes**:
    *   **`new-client-copy.md`, in order:**
        **Never run `test:check` or a `:sample` script in a client copy.**

        1.  Use this template (private repo under `<studio-org>`), then run `npm install`.
        2.  Set the addresses before anything else: `siteUrl` in `business.json`, and `name`, `account_id` (the client's) and route in `wrangler.jsonc`.
        3.  Rewrite the `AGENTS.md` facts, and point `.claude/launch.json` at `npm run preview`.
        4.  Replace the rest of `business.json`, the tokens, the photos, `og.png` and `favicon.ico`.
        5.  Run `npm run build` and read "concept check passed (off)".
        6.  Check at 375px and 1440px, keyboard only and reduced motion.
        7.  Commit and push.
        8.  Ming Ming runs `npm run deploy` into the client's account.
        9.  Measure with the fixed method.
    *   **`image-licences.md`:** one row per photo: file, source, licence, date.
*   **Why**: Making a client copy follows a written process, and photo licences are recorded where the photos live.

#### 37. `.claude/launch.json` (Modify, slice 2)

*   **Type / Scope**: Agent preview configuration.
*   **Proposed Changes**: The configuration `klypt-sample-preview` runs `npm run preview:sample` on port 8787.
*   **Why**: Agents in the template see the sample as visitors do, with concept mode on.

#### 38. The rerun copy (slice 4, not kept)

*   **Type / Scope**: A private throwaway copy made with "Use this template".
*   **Proposed Changes**: `business.json` for a made-up salon or tuition centre, concept off, with the test number `60100000000`, which is never messaged. It's deployed to its own Worker at `rerun.<klypt-domain>`, with `X-Robots-Tag: noindex` added to its `_headers`. It's measured, then the Worker and address are deleted the same day. The link is never shared. Every hour is logged in the build log with "rerun" in the site column. Once the hours and the result are logged, Ming Ming deletes the repo.
*   **Why**: The rerun tests the client-copy process, and its hours go into the private operations doc.

### Operational deliverables (outside both repos)

#### 39. Slice 0 tasks (all due in week 1)

*   **Proposed Changes**:
    *   **PDPA check:** read the official guidance before the first prospect is logged.
    *   **Sample gym name:** pick it, and check it against Google Maps and the SSM register.
    *   **SSM decision first,** then the domain (auto-renew on) and DNS on Cloudflare.
    *   **Accounts:** the `<studio-org>` GitHub organisation, and a Cloudflare account with two Workers. Both have two-factor login, with backup codes stored offline.
    *   **Domain email** with SPF, DKIM and DMARC records.
    *   **Two checks:** read Cloudflare's Free plan terms, and confirm a client account can add klypt as a member.

#### 40 to 42. The operations files

*   **Proposed Changes**: The Google Sheet, the message and quote templates, and the WhatsApp Business setup are described in the private operations doc.

### Verification Plan

*   **Build**:
    *   `npm run build` in this repo and `npm run build:sample` in the sample repo, with no warnings.
    *   In `out/index.html`, the `og:image` is an absolute `https` address on that site's domain, and `localhost` appears nowhere.
*   **Static analysis and linting**: `npm run lint` passes in both repos. It fails on warnings, the same as the lint-on-edit hook.
*   **Tests**: `npm run test:check` in the sample repo, all seven cases. Run it after any change to `check-concept.mjs`, `lib/concept.ts`, `content/klypt.json`, `wrangler.jsonc` or the Next.js version.
*   **Deploy script**:
    *   With an uncommitted change, `npm run deploy` refuses.
    *   In a repo not named `klypt-sample`, `npm run deploy:sample` refuses.
    *   In the sample repo, with `KLYPT_CONCEPT=1` set in the shell, `npm run deploy` still builds with concept off, so the check stops it.
*   **Cloudflare**:
    *   The `*.workers.dev` address doesn't serve either site.
    *   `/missing` returns the 404 page with a 404 status.
    *   `_headers` values appear in the responses.
*   **Each site, in each theme it ships**: 375px and 1440px; keyboard only; reduced motion on; Lighthouse accessibility with no new issues; no console errors; reflow at 320px; 200% zoom; one screen-reader pass (TalkBack or VoiceOver). On the sample, also check that the bar never covers a focused element (CUJ 9).
*   **Contact and previews** (G7, G8; CUJs 1, 2 and 4):
    *   Send both links to yourself and check the previews on one Android phone and one iPhone, inside WhatsApp and Instagram.
    *   Tap every WhatsApp and email link inside both apps' own browsers, and confirm the pre-filled text and subject arrive.
    *   Copy the number and the email on both phones, inside both apps.
*   **Figure sync** (G4, CUJ 7): at the first klypt deploy that shows a figure (slice 3), the klypt page's figure, date and commit match the record line, and the record's commit matches the one the deploy script printed.
*   **Client copy** (CUJ 6): the rerun copy (file 38) builds with concept off, passes the check, deploys, and shows no label, no `noindex` tag in its HTML and none of klypt's numbers.

--------------------------------------------------------------------------------

<!-- Provenance: Indicates initial structural drafting via EGM. -->

*Drafted with EGM*
