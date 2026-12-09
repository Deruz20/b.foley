# Bishop Foley Catholic Reference Baseline Queue (Phase 1)

**Workspace:** `/mnt/backup/jiddah_islamic_schools/Jiddah Islamic Schools Website`
**Reference Sources:** `../bishop_foley/` (12 HTML snapshots + asset directories) & live `https://www.bishopfoley.org/`
**Baseline Rule:** 100% faithful structural, visual, typographic, interactive, and route parity with zero `404`s, zero broken assets, zero console errors, and zero horizontal overflow at Desktop (`1440x900`) and Mobile (`390x844`).

---

## Pre-Flight & Audit
- [x] Git checkpoint commit created (`f3b935a`)
- [x] Audited existing Astro scaffold (`package.json`, `astro.config.mjs`, `tsconfig.json`, empty `src/`)
- [x] Parsed all 12 HTML snapshots + 12 `_files` folders in `../bishop_foley`
- [x] Inspected live `https://www.bishopfoley.org/` computed styles, fonts, assets, mega-menu hover, sticky header, and full-page screenshots (`1440x900` & `390x844`)

---

## Asset Localization Queue
- [x] Localize core logos & UI graphics into `public/images/` (`logo.svg`, `logoFooter.svg`, `NCEA_logo2.png`, `home_placeholder.png`, `subfooter.png`, `subfooter_general.png`, `calltoactionBackground.png`, `Academics.png`, `Athletics.png`, `Extracurricular.png`, `play-button.png`, `play-button-large.png`, `quoteOpen.png`, `quoteEnd.png`, `studentArrow.png`, `calendarSearch.png`, `calendarThreeSearch.png`, `favicon.ico`, static SVGs)
- [x] Localize all 7 Mega-Menu `247x247` / `271x271` feature thumbnails into `public/images/megamenu/`
- [x] Localize homepage photography & portraits (`9fddc407ceb11c26f2a043d998d51b9e.png`, Ask Charlie/Olivia/Brian GIFs & posters, 6 student testimonial portraits)
- [x] Localize sub-page photography & graphics from `../bishop_foley` & live site into `public/images/pages/`
- [x] Localize hero video & modal media (`HomeVid2026.webm`, Ask Charlie/Olivia/Brian / Spring26 video clips or local stream fallback) into `public/videos/`
- [x] Localize `ITC Leawood W03` fonts, `Museo Sans` / `Work Sans` / `Roboto` fonts, and `Font Awesome 5.15.4` webfonts into `public/fonts/` & `public/webfonts/`

---

## T0 — Global Layout, Top Utility Bar, Mega-Menus & Footer
- [x] `src/layouts/BaseLayout.astro` (HTML shell, meta, favicon, localized fonts/CSS, AOS/scroll/countUp/interactive scripts, accessibility & thank-you modal)
- [x] `src/components/Header.astro` — Top Utility Bar (`Current Families` 15-link dropdown, `Home`, `FACTS Login`, `Calendar`, `Online Store`, `Contact Us`)
- [x] `src/components/Header.astro` — Primary Navbar (`logo.svg`, sticky `.header.stuck` white transition on scroll >= 45px, 7 Mega-Menu triggers, Search drawer toggle, `Apply Now`, `Events & Support Us`)
- [x] `src/components/MegaMenu.astro` — All 7 Mega-Menu panels (`About BFC`, `Admissions`, `Academics`, `Student Life`, `Athletics`, `Faith`, `Alumni`) with exact sub-links, color theming (gold/blue/brown), summary blurbs, `Learn More` CTAs, and thumbnails
- [x] `src/components/MobileMenu.astro` — Full-screen/slide-out `Menu`/`Close` drawer with all 8 accordions (7 categories + `Current Families`), utility links, and CTA buttons
- [x] `src/components/AccessibilityToolbar.astro` — Floating toolbar (`Increase Font`, `Decrease Font`, `Highlight Links`, `Regular Font`, `Reset`)
- [x] `src/components/Subfooter.astro` — Pre-footer CTA banner (`Your future is bright with Bishop Foley Catholic`, 3 CTAs, `subfooter.png` / `subfooter_general.png`)
- [x] `src/components/Footer.astro` — Accredited Footer (`logoFooter.svg`, mission statement, address/phone/fax, `An Accredited School` + `NCEA_logo2.png`, 6 quick links, `Newsletter Sign-up` form + thank-you modal, social links, copyright bar)

---

## T1 — Complete Homepage (`/`)
- [x] `src/pages/index.astro`
- [x] Hero video/banner stage (`Ready to start your next` + `Adventure?` + vertical gold line + `Play Full Video` modal trigger)
- [x] `Where will you venture to?` 4-column overlap cards (`Academics`, `Athletics`, `Extracurricular` with `+` indicators & links)
- [x] `.animated-bars` scroll-triggered 3-bar gold accent
- [x] Welcome section (`9fddc407ceb11c26f2a043d998d51b9e.png`, `Welcome to`, `Bishop Foley Catholic High School`, copy, `About Us` + `Apply to BFC`)
- [x] Interactive `Stats that set us apart` 3-tab switcher (`Academics`: `99%`, `17:1`, `110+`; `Athletics`: `21`, `12`, `27+`; `Extracurricular`: `90%`, `18`, `6000+`)
- [x] `Experience Bishop Foley Catholic` (`homeCTAWrap`, `Plan a Visit`, `Virtual Tour`, gold divider line)
- [x] Interactive `Student Perspectives` (`Ask Charlie`, `Ask Olivia`, `Ask Brian` with hover preview + all 6 sub-topic video/answer modal selectors each)
- [x] Student Testimonial Carousel (`Maddy Kubacki`, `Michael Drozdowicz`, `Violet Potempski`, `Gabriella Irvin`, `Eleanor Takach`, `Rosalyn Lass` with prev/next arrows, dots, autoplay & quote graphics)
- [x] `— OUR MISSION —` gold banner
- [x] Dual `School` & `Athletics` Calendar preview (with interactive controls & `View Full Calendar` CTA)
- [x] `STAY UPDATED` gold newsletter signup block with social icons and submission modal

---

## T2 — About BFC Mega-Menu Routes
- [ ] `/about-bfc` (faithful rebuild of `About BFC.html` — The Foley Difference, Our History timeline, Bishop John Samuel Foley, sidebar)
- [ ] `/the-foley-family` (with `#academically`, `#catholic`, `#classroom`, `#co-ed` anchor sections)
- [ ] `/calendar` (faithful rebuild of `School Calendar.html` — School & Athletics calendar tabs)
- [ ] `/mission-belief`
- [ ] `/fundraising-and-events`
- [ ] `/board-of-directors`
- [ ] `/news`
- [ ] `/staff-directory`
- [ ] `/visual-guidelines`

---

## T3 — Admissions Mega-Menu Routes
- [ ] `/why-bfc` (faithful rebuild of `Why BFC.html` — alternating color bands, student stats, co-ed, Becky Ardrey contact)
- [ ] `/visit-bfc`
- [ ] `/future-ventures`
- [ ] `/affording-bfc`
- [ ] `/international-students`
- [ ] `/transfer-students`
- [ ] `/hspt`
- [ ] `/events-documents`
- [ ] `/support` (faithful rebuild of `Bishop Foley Catholic High School _ Support.html` — 3-panel interactive Launchpad)
- [ ] `/admissions-portal` (FACTS SIS Admissions Parent info/redirect page)

---

## T4 — Academics Mega-Menu Routes
- [ ] `/academics-departments` (faithful rebuild of `Academic Departments.html` — carousel + all 10 department cards)
- [ ] Department sub-pages (`english`, `mathematics`, `science`, `social-studies`, `theology`, `world-language`, `business-and-computers`, `engineering`, `health-physical-education`, `visual-performing-arts`)
- [ ] `/graduation-and-grading`
- [ ] `/technology`
- [ ] `/counseling`
- [ ] `/the-bfc-media-center` & `/media-center`
- [ ] `/pass`
- [ ] `/camps`

---

## T5 — Student Life Mega-Menu Routes
- [ ] `/extracurricular-activities` (faithful rebuild of `Extracurricular Activities.html` — carousel + all 22+ clubs/activities)
- [ ] Club sub-pages (`art-club`, `broadcast-club`, `catholic-athletes-for-christ`, `concert-band`, `concert-choir`, `craft-club`, `culinary-club`, `dance-company`, `drama`, `esports`, `finance-club`, `forensics`, `key-club`, `medical-science-club`, `mental-health-club`, `music-ministry`, `national-honor-society`, `robotics`, `rosary-club`, `ski-club`, `student-ambassadors`, `student-council`, `showcase`)
- [ ] `/student-parent-handbook`
- [ ] `/honor-code`
- [ ] `/performing-visual-arts`
- [ ] `/venturenation`
- [ ] `/spirit-shop`
- [ ] `/photo-albums`

---

## T6 — Athletics Mega-Menu Routes
- [ ] `/athletics` (and `/apps/pages/athletics`)
- [ ] `/athletics-calendar`
- [ ] `/alumni-athletes`
- [ ] `/facility-rentals`
- [ ] `/spirit-wear`
- [ ] `/championships-and-honors`

---

## T7 — Faith Mega-Menu Routes
- [ ] `/foley-faith` (faithful rebuild of `Foley Faith.html` — alternating sections, carousel, chapel history)
- [ ] `/christian-service`
- [ ] `/prayer-and-event-opportunities`
- [ ] `/catholic-corner`

---

## T8 — Alumni, Current Families & Utility Routes
- [ ] `/alumni` & `/alumni-actions` (faithful rebuild of `Alumni Actions.html`)
- [ ] `/alumni-board`
- [ ] `/alumni-spotlights`
- [ ] `/reunion-and-events`
- [ ] `/alumni-podcast`
- [ ] `/voice-of-the-ventures`
- [ ] `/request-a-transcript`
- [ ] `/update-information-form`
- [ ] `/donate` & `/60-years-renewal-fund`
- [ ] `/daily-announcements`
- [ ] `/menu`
- [ ] `/parent-portal`
- [ ] `/attendance` (faithful rebuild of `Attendance.html` — Bell Schedule + Attendance policies)
- [ ] `/school-year-calendar`
- [ ] `/emergency-preparedness`
- [ ] `/parentsclub` & `/parent-groups-and-involvement`
- [ ] `/grandparents-club`
- [ ] `/graduation-requirements`
- [ ] `/athletic-forms`
- [ ] `/all-school-raffle`
- [ ] `/contact-us` (faithful rebuild of `Contact Us.html` — Main Office, map, inquiry form)
- [ ] `/search` (working site search results page for header SearchBar)

---

## Verification Gate (Playwright + Build)
- [ ] `npm run check` (`astro check`) passes with `0` errors
- [ ] `npm run build` (`astro build`) passes with `0` errors
- [ ] Desktop (`1440x900`) & Mobile (`390x844`) side-by-side visual comparison against `bishopfoley.org` / `../bishop_foley`
- [ ] Every Mega-Menu hover state (all 7), Search Bar toggle, Mobile Drawer toggle + all 8 accordions verified
- [ ] Accessibility Toolbar (`Increase Font`, `Decrease Font`, `Highlight Links`, `Regular Font`, `Reset`) verified
- [ ] Homepage `Stats` tabs (`Academics`/`Athletics`/`Extracurricular`), `Ask Charlie/Olivia/Brian` modal selectors (all 18 topic triggers), Testimonial Carousel navigation, and Newsletter forms verified
- [ ] All internal routes crawled with `0` `404`s, `0` broken `<img>` tags, `0` console errors, `0` horizontal overflow
- [ ] `./artifacts/PHASE1_COMPLETE_REPORT.md` written and final Git commit created
