<!-- markdownlint-disable MD047 -->

# Jules Handoff

## Mission

Implement a premium, production-ready Jiddah Islamic Schools website using the structural lessons in `../bishop_foley/`, while keeping the final identity, copy, media, and operational data original to Jiddah. This handoff is for architecture and discovery; the current repository intentionally contains no final pages.

Authority order: current Jiddah requirements, Bishop Foley structural/UX evidence, verified Jiddah content, the two Jiddah Figma attempts as secondary references, then modern engineering improvements. Do not treat either Figma attempt as authoritative or as a template to reproduce.

## Sitemap and page list

Build these routes first, after content approval: Home, About, Admissions, Academics, Student Life, Faith & Community, Calendar, News index, News detail, Gallery, Parent Resources, and Contact. Keep staff directory, policies/downloads, alumni, and any external portal as explicitly scoped follow-up routes.

## Component map

Shared shell: `SiteHeader`, utility bar, desktop mega-menu, mobile drawer/accordion, breadcrumbs, page banner, `SiteFooter`, CTA section, metadata, and accessibility controls.

Content primitives: section intro, feature/card grid, media-text section, stats panel, tabs/disclosures, carousel/gallery, video modal, news card/list, calendar preview, embed frame, contact/newsletter form.

Feature islands: mobile navigation, tabs, carousel, video modal, calendar filters, form validation/submission, and any count-up effect. Keep static content in Astro-rendered HTML.

## Layout patterns

Follow the Bishop-style shared page shell and dedicated routes. Use a media-led homepage with clear pathways, introduction, curriculum/values, stories, events/news, admissions CTA, and contact/footer. Internal pages use a page banner, breadcrumbs, focused sections, related links, and a contextual CTA. Do not reproduce Bishop brand assets or text.

## Responsive rules

Use mobile-first CSS and content-driven breakpoints. Desktop uses grouped mega-menu navigation; mobile uses a full-screen/drawer menu with accordion groups, backdrop, Escape/outside-click close, focus return, and body scroll lock. Preserve stable media ratios, tap-sized controls, visible focus, and no horizontal overflow. Test 320, 375, 768, 1024, and wide desktop widths.

## Animation requirements

Use only purposeful effects: hero entrance, staggered section reveal, compact sticky-header state, and controlled gallery/carousel transitions. Respect `prefers-reduced-motion`; disable parallax/autoplay and replace movement with immediate state changes. Avoid adding a motion library until native CSS and a small island cannot meet the requirement.

## Asset requirements

Create an approved asset register before implementation. Record source, permission/license, consent, crop/focal point, dimensions, alt text, and status. Use optimized local responsive images. The existing crest and image candidates require confirmation; external Unsplash imagery is not production content by default.

## Content requirements

Obtain approved school name, logo, brand tokens, mission/motto, curriculum description, grades, boarding/day policy, leadership, fees, scholarships, term dates, admissions steps, contact details, map, policies, testimonials, news/events, and parent portal links. Treat PLE/IP​LE, accreditation, statistics, dates, fees, and phone numbers as unverified until signed off.

Admissions must be designed as a privacy-sensitive workflow covering student details, parent/guardian contacts, medical information, attachments, interview, declaration, and administrative approval only after the school confirms storage, retention, access, consent, notification, spam protection, and file limits.

## Technical decisions

- Use Astro + TypeScript as the default stack: static-first HTML, strong SEO, low client runtime, and selective interactive islands.
- Keep the dependency set small. Add a UI or animation package only when a concrete requirement justifies it.
- Use a content collection or maintained CMS/data source for news, events, staff, and approved structured content rather than hardcoded arrays.
- Generate canonical metadata, Open Graph data, sitemap, robots policy, breadcrumbs, and School/EducationalOrganization structured data.
- Keep this project independent from NOVA, Jiddah Smart Report Engine, Smart Schools Hub, and the earlier Figma projects.

Reference captures and previous design attempts remain outside the production source tree and must remain read-only. Only approved production assets and implementation files belong in this repository.

## Important assumptions

- Bishop Foley is a structural/UX reference, not a source of brand or copy.
- Both Jiddah Figma attempts are secondary and contain placeholders, one-page routing, unverified claims, and unfinished interactions.
- No final brand direction is approved yet.
- No real school data should be fabricated during implementation.
- Reference files and previous attempts are read-only.

## Unresolved items

Confirm domain/hosting, deployment pipeline, content owner, CMS versus repository-managed content, form backend, email/newsletter provider, analytics and consent requirements, portal integrations, map provider, accessibility target, image permissions, brand system, exact sitemap, and launch acceptance criteria.

## Recommended implementation order

The sequence below deliberately builds reusable relationships before route-specific work. Jules should use shared templates/components rather than implementing every page independently.

1. Global shell: Astro document layout, metadata boundary, content container, skip link, and global styles.
2. Navigation/header: utility bar, sticky state, desktop mega-menu, search/accessibility affordances, and mobile drawer/accordion.
3. Footer: identity block, navigation groups, newsletter/contact capture, social links, and legal links.
4. Homepage: approved hero, pathway tiles, introduction, curriculum/values, stories, news/events, calendar preview, CTA, and footer.
5. Core internal page template: banner, breadcrumbs, intro, media/content sections, related links, CTA, and metadata.
6. About: school story, vision/mission, values, leadership, and campus content.
7. Academics: curriculum overview, nursery/primary structure, PLE, and Islamic studies content.
8. Admissions: guided enquiry/application workflow, fees, scholarships, term dates, and privacy controls.
9. Student Life / activities: day and boarding content, activities, sports, wellbeing, and transport.
10. Events / calendar: maintained event data and school versus faith/community views.
11. Gallery: approved responsive media, lightbox/video behavior, captions, alt text, and consent checks.
12. Contact: approved details, map fallback, enquiry form, validation, consent, and success/error states.
13. Remaining pages: Faith & Community, News index/detail, Parent Resources, and any approved staff, policy, or alumni routes.
14. Responsive polish: test 320, 375, 768, 1024, and wide desktop layouts, including overflow and touch behavior.
15. Animation/motion polish: entrance reveals, sticky transitions, carousel behavior, and reduced-motion fallbacks.
16. SEO: titles, descriptions, canonicals, Open Graph, sitemap, robots policy, breadcrumbs, and structured data.
17. Accessibility: keyboard/focus behavior, semantics, labels, contrast, announcements, reduced motion, and screen-reader checks.
18. Performance: image optimization, font loading, client-island budget, embed strategy, caching, and Core Web Vitals.
19. Final QA: approved content/assets, links, forms, integrations, responsive states, browser matrix, security/privacy, and deployment rehearsal.

## Ready for Jules

Jules has a separate Astro/TypeScript project scaffold, the authority hierarchy, evidence-based page architecture, proposed sitemap, component inventory, responsive and motion rules, asset/content checklist, technical direction, and unresolved decisions. The next work should be content and brand confirmation followed by the shared shell, not mass page generation.