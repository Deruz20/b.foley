<!-- markdownlint-disable MD036 MD047 -->

# Bishop Foley Blueprint Analysis

## Scope and authority

The local `bishop_foley/` capture is the primary structural and UX reference. The two Jiddah Figma attempts are secondary references for school-specific ideas and prior content. This document records transferable patterns, not Bishop Foley identity, copy, media, or branding.

Labels used below:

- **BLUEPRINT REQUIREMENT**: supported by the Bishop Foley capture and intended as a structural baseline.
- **JIDDAH-SPECIFIC CONTENT**: content or ideas found in the Jiddah attempts that require verification before publication.
- **NEW IMPROVEMENT**: an intentional change that improves maintainability, accessibility, SEO, or content integrity.

## Reference decision hierarchy

1. Current Jiddah requirements and approved school decisions.
2. Bishop Foley structural and UX evidence.
3. Verified Jiddah-specific requirements and content.
4. Jiddah Figma attempts as secondary, non-authoritative references.
5. Modern engineering and UX improvements.

The Figma attempts are useful for candidate Jiddah content and ideas, but they must not determine the final layout merely because they already contain a page. Any idea carried forward must be evaluated against the Bishop Foley blueprint and marked as useful, conflicting, flawed, requiring review, Jiddah-specific, or a new improvement.

## 1. Global site structure

**BLUEPRINT REQUIREMENT**

The capture is a multi-page school site with a shared shell: utility/header area, primary navigation and mega-menu, mobile navigation drawer, page or hero banner, content regions, calls to action, and a substantial footer. The homepage is a narrative entry point; internal pages are focused destinations rather than one long page.

**NEW IMPROVEMENT**

Keep each public destination as a real route with a meaningful URL, title, metadata, and canonical content. Use Astro for server-rendered/static HTML and add client behavior only where the interaction requires it.

## 2. Proposed sitemap

**BLUEPRINT REQUIREMENT**

The Bishop navigation evidence covers About, Admissions, Academics, Student Life/Activities, Faith, Calendar/Events, News, Alumni, parent resources, Contact, and external service links.

**JIDDAH-SPECIFIC CONTENT**

Proposed Jiddah routes, subject to school approval:

- `/` Home
- `/about/` School story, vision and mission, values, leadership, campus
- `/admissions/` Why Jiddah, how to apply, fees and scholarships, term dates
- `/academics/` Curriculum overview, nursery, primary, PLE, Islamic studies, Arabic/Quran/Fiqh
- `/student-life/` Boarding/day life, activities, sports, wellbeing, transport
- `/faith-community/` Islamic formation, service, community life
- `/calendar/` School calendar and faith/community calendar
- `/news/` News index and `/news/[slug]/` article pages
- `/gallery/` Approved photo/video gallery
- `/parent-resources/` Forms, notices, policies, and verified portal links
- `/contact/` Contact details, map, enquiry form, visit request

Potential later routes: staff directory, downloads, safeguarding/policies, and alumni. These should not be published until owners and content exist.

## 3. Shared page anatomy

**BLUEPRINT REQUIREMENT**

Internal pages use a compact page banner/title region, breadcrumbs or equivalent orientation, a constrained content wrapper, modular sections, media/content pairings, galleries or cards where useful, and a shared CTA/footer. The capture uses reusable CMS blocks for content, galleries, embeds, contact forms, and spacing.

**NEW IMPROVEMENT**

Represent those modules as a small set of typed Astro components and content schemas rather than duplicating page markup. Every page should define one clear H1 and a logical heading outline.

## 4. Header/navigation architecture

**BLUEPRINT REQUIREMENT**

The header includes utility links, brand mark, primary navigation, prominent action buttons, search/accessibility affordances, and a mega-menu with grouped links, descriptive text, and an image panel. It becomes a `stuck`/compact state after scrolling. Desktop navigation uses hover/focus behavior; mobile uses a full menu with accordion groups.

**JIDDAH-SPECIFIC CONTENT**

Use Jiddah categories such as About, Admissions, Learning, Student Life, Faith & Community, News & Events, and Parent Resources. Use approved logo and contact details only.

**NEW IMPROVEMENT**

Make menu groups keyboard-operable, expose expanded state with ARIA, close on Escape and outside click, lock background scroll while open, and support reduced motion. Do not use placeholder `#` links.

## 5. Footer architecture

**BLUEPRINT REQUIREMENT**

The footer combines school identity/description, grouped navigation columns, newsletter or contact capture, social links, secondary utility links, and copyright. A prominent mission/purpose band appears before the main footer content on the homepage pattern.

**JIDDAH-SPECIFIC CONTENT**

Use approved Jiddah mission/purpose statement, address, phone, email, social accounts, parent portal, and legal/policy links.

**NEW IMPROVEMENT**

Newsletter and enquiry forms need a real endpoint, validation, consent language, error state, and success state before launch.

## 6. Homepage section sequence

**BLUEPRINT REQUIREMENT**

The captured homepage progresses from a media-led hero and primary calls to action into quick pathways/statistics, an introduction, tabbed or segmented content, program/feature cards, testimony or story media, a calendar/events area, newsletter/contact capture, a final CTA, and footer.

**JIDDAH-SPECIFIC CONTENT**

Recommended sequence: hero with approved campus/pupil media; pathway tiles for About, Admissions, Academics, and Student Life; verified school snapshot; welcome/story section; dual curriculum section; values and student life; approved student/family perspectives; news and events; school versus faith/community calendar preview; admissions CTA; contact/newsletter; footer.

**NEW IMPROVEMENT**

Keep the first viewport identity-led and useful, but avoid publishing unverified statistics or invented testimonials. Use content placeholders in implementation until the school supplies approvals.

## 7. Internal page patterns

**BLUEPRINT REQUIREMENT**

Use focused landing pages with a page banner, intro, alternating content/media sections, cards or grids for related links, galleries where evidence supports them, and contextual CTAs. Academic departments and activities show a repeatable listing/detail pattern; Contact and Calendar are functional destinations.

**JIDDAH-SPECIFIC CONTENT**

Admissions should become a guided workflow; Academics should explain the Uganda National Curriculum and Islamic programme; Student Life should separate day/boarding claims; Faith & Community should carry approved religious positioning.

## 8. Responsive behavior

**BLUEPRINT REQUIREMENT**

The capture has desktop/tablet/mobile breakpoints around 767px, 991px, and 1365px, with additional fine-grained widths. Floating CMS columns collapse to a single flow on small screens. Desktop navigation is replaced by a mobile menu drawer and accordion.

**NEW IMPROVEMENT**

Design mobile-first with content-driven breakpoints, stable media aspect ratios, tap-sized controls, no horizontal overflow, and a visible focus treatment. Test 320px, 375px, 768px, 1024px, and wide desktop layouts.

## 9. Animation and motion patterns

**BLUEPRINT REQUIREMENT**

Evidence includes sticky-header transitions, AOS `fade-up`/`fade-left`/`fade-right` entrances, ScrollMagic/GSAP hooks, Slick carousel transitions, Magnific video popups, and a hero video/banner interaction.

**NEW IMPROVEMENT**

Use a restrained motion budget: staged hero entrance, section reveal, compact sticky-header transition, and purposeful carousel/gallery transitions. Provide `prefers-reduced-motion` behavior that removes parallax, autoplay, and nonessential movement.

## 10. Reusable component candidates

**BLUEPRINT REQUIREMENT**

`SiteHeader`, `UtilityBar`, `MegaMenu`, `MobileMenu`, `Breadcrumbs`, `PageBanner`, `SectionIntro`, `FeatureCard`, `StatsPanel`, `Tabs`, `Carousel`, `Gallery`, `VideoModal`, `CalendarPreview`, `NewsCard`, `CTASection`, `ContactForm`, `NewsletterForm`, `SocialLinks`, `SiteFooter`, `EmbedFrame`, and `AccessibleDisclosure`.

**NEW IMPROVEMENT**

Keep components presentational where possible; keep route data/content separate; use islands only for stateful interactions. Build accessibility into primitives rather than retrofitting it page by page.

## 11. Content requirements

**JIDDAH-SPECIFIC CONTENT**

The attempts identify Nursery through P.7, mixed day and boarding, Uganda National Curriculum/PLE, Islamic curriculum, Quran, Arabic, Fiqh, IPLE, values, Wakiso/Nsaggu location, and admissions/fee concepts.

**REQUIRES REVIEW**

Confirm official school name, motto, mission, age/grade range, boarding availability, curriculum terminology, accreditation/exam claims, fees, scholarships, term dates, transport, uniforms, safeguarding, medical requirements, admissions deadlines, and all contact details. Every claim needs a named content owner and approval status.

## 12. Image and media requirements

**BLUEPRINT REQUIREMENT**

Media is used for hero storytelling, mega-menu support, section pairings, department/activity cards, galleries, video, and map/calendar embeds. Alt text and responsive variants are required.

**JIDDAH-SPECIFIC CONTENT**

The attempts contain a crest and local image candidates, plus external Unsplash imagery. Treat local assets as candidates pending ownership/quality confirmation; do not carry Unsplash imagery or placeholder media into production without a license and editorial approval.

**NEW IMPROVEMENT**

Create an asset register with source, license/permission, subject consent, crop, focal point, dimensions, alt text, and publication status. Prefer optimized local AVIF/WebP with meaningful filenames.

## 13. Forms and interactions

**BLUEPRINT REQUIREMENT**

The capture demonstrates contact forms, newsletter signup, embedded maps, calendar tabs/iframes, accessibility controls, accordions, sliders, video popups, and external parent/admissions services.

**JIDDAH-SPECIFIC CONTENT**

The previous specification describes admissions data, parent/guardian contacts, medical information, attachments, interview, declaration, and administrative approval.

**NEW IMPROVEMENT**

Treat admissions as a privacy-sensitive workflow. Decide hosting, retention, file limits, consent, notification, spam protection, and staff access before implementation. Never place sensitive student data in static client code.

## 14. Mobile-specific behaviors

**BLUEPRINT REQUIREMENT**

Use a full-screen or drawer navigation with backdrop, close control, accordion subnavigation, and preserved access to primary actions. Collapse multi-column content into a readable sequence.

**NEW IMPROVEMENT**

Return focus to the menu trigger, prevent background interaction while open, respect safe areas, and ensure embedded calendars/maps have a usable fallback link.

## 15. SEO-relevant structural observations

**BLUEPRINT REQUIREMENT**

The capture provides page titles and Open Graph basics, but one calendar page is marked `noindex`. Shared templates and route-specific content are essential for crawlable pages.

**NEW IMPROVEMENT**

Generate unique title/description/canonical/Open Graph metadata, semantic HTML, sitemap and robots policy, schema.org `School`/`EducationalOrganization` data, breadcrumbs, descriptive URLs, and indexable news/event detail pages. Apply `noindex` only to private, duplicate, or temporary destinations after a deliberate decision.

## 16. Do not copy

**BLUEPRINT REQUIREMENT**

Copy structure and interaction lessons only. Do not copy Bishop Foley logos, colors, typography choices, Catholic/religious identity, school names, claims, contact data, proprietary copy, photography, videos, icons, or downloaded assets.

## 17. Make Jiddah-specific

**JIDDAH-SPECIFIC CONTENT**

The final product should express Jiddah Islamic Schools through approved identity, local context, dual academic/Islamic curriculum, day/boarding experience, community relationships, age-appropriate student life, real admissions guidance, and locally owned media. The previous green/gold/orange direction is a hypothesis, not a finalized brand system.

**NEW IMPROVEMENT**

Keep the visual identity decision separate from the structural blueprint. Run a small brand/content approval step before implementing the final design tokens.

## 18. Missing information requiring real school content

No final implementation should invent the following: official logo files and usage rules; brand colors and fonts; approved mission/motto; leadership and staff; exact address/map pin; phone and email; school hours; grade/age eligibility; tuition and scholarship tables; term calendar; boarding policy; transport routes; admissions workflow owner; privacy/consent and safeguarding policies; accessibility requirements; approved testimonials; image/video permissions; social URLs; parent portal URL; newsletter provider; analytics/consent policy; and hosting/domain details.

## Evidence reviewed

Top-level Bishop Foley captures reviewed: `Home.html`, `About BFC.html`, `Why BFC.html`, `Academic Departments.html`, `Extracurricular Activities.html`, `Foley Faith.html`, `Alumni Actions.html`, `Attendance.html`, `Contact Us.html`, `School Calendar.html`, `FACTS SIS_ Admissions Parent.html`, and the support page. Shared evidence came from repeated header/mobile/footer markup and the captured CSS/JS asset references, especially `global.css`, `front.css`, `aos`, `slick`, `ScrollMagic`, `GSAP`, and contact/calendar embeds.

Secondary Jiddah review covered both `src/` trees, especially Header, Hero, Welcome, Stats, Curriculum, News, CalendarPreview, StudentVoice, Footer, routes, and the pasted school specification data.