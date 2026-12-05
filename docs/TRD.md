# Technical Requirements Document

## Requested form/navigation/directory refinements — 5 December 2026

`QuoteForm` no longer renders the two introductory paragraphs or their `aria-describedby` reference; its callers drop the unused notice prop. The original notice data stays archived in the content modules. The Contact-only copy renderer omits action tokens inside its form section. `PointItem.href` optionally makes a `PointCards` item a full `Link` with prefetch disabled and an accessible title; only All Services supplies this prop. Other card markup remains unchanged. A private linked-card class provides hover/focus surfaces.

All Services omits the retained Spouting presentation and shortcut, preserving its legacy fragment as a zero-height target before the unchanged enquiry. Scoped mobile-header rules correct call-icon sizing/padding and hide menu photos without reserving a photo column. Popup behaviour, field IDs/options/validation, navigation data, content JSON, source assets, metadata, footer/map and other page renderers remain unchanged. DESIGN records validation and local evidence.

## Shared quote-dialog behaviour — 5 December 2026

The server Website layout appends one `QuotePopup` client boundary after the unchanged map/footer, passing the server-configured `ContactQuoteForm` as children. Contact also uses that same wrapper, preserving its notice, compact layout, six labels, field ordering, options and validation. `QuoteForm.idPrefix` defaults to the original `quote` IDs; the popup uses `quote-popup` for unique controls, hints, errors and service-checkbox IDs. Existing inline form markup remains unchanged.

One cleaned-up capture listener recognises same-origin quote anchors before Next's link handler, preserving original hrefs, modified clicks and other destinations. On Contact it updates the quote hash with the supported History API and explicitly scrolls/focuses the existing section; other pages call native `dialog.showModal()` without navigation. The dialog provides focus boundaries, reversible scroll locking, safe focus restoration and route-change cleanup. The sticky link uses the same logic and the popup adds dialog-control attributes only to relevant enhanced links. Presentation is confined to a new CSS Module. No endpoint, delivery, dependency, source-content, image, URL or SEO change; existing local-only form semantics remain. Verification is recorded in DESIGN and `.cache/qa/quote-popup/`.

## Shared mega-menu presentation — 5 December 2026

The server-rendered `NavigationPanel` resolves the existing destination page image from its unchanged menu URL and renders it with `ResponsiveImage`, lazy loading and the existing quality-90 optimiser. Responsive sizes account for the portrait desktop/tablet crop. Navigation-scoped rules in the existing global stylesheet provide compact panel/grid/footer geometry, phone photo banners and weight-800 hover/focus links; touch links retain 44px targets. Navigation data, `SiteHeader` client behaviour, page renderers, original assets, footer/map, content, favicon and metadata remain unchanged. Verification is recorded in DESIGN and `.cache/qa/mega-menu/`.

## All Services directory presentation — 5 December 2026

All Services' explicit `sectionsWithoutImage` plan lists its four directory section IDs, reusing the existing image-free topic path. `FullDocumentInnerPage` renders a service-only native anchor navigation from the original section labels/IDs plus retained Spouting. A keyed Spouting element moves into the details sequence immediately before the final enquiry; other pages return their existing section elements unchanged. Private general CSS supplies shortcut styling and the exact Maintenance directory ID's four-column desktop override. Existing nth-child surfaces provide white/pale alternation and the final contrasting panel. No shared primitive, global CSS, stored content, image file, client boundary, dependency, metadata or route changes. All old links/IDs remain; the five added fragment links are local native navigation.

## Gallery topic composition — 5 December 2026

One exact Gallery page/section branch in `InnerContentSection` reuses `PointCards`, `CopyBlocks` and `InnerImageBox` for the original four topics and bathroom image. It renders the original heading first, followed by cards/photo in source reading order. Private general CSS controls the 1200px side-by-side layout, smaller stacking and the exact Small Fit-Outs alignment. No shared primitive, general page plan, global style, source record, image file/placement, dependency, client boundary, metadata or route changes. The conceptual-image notice and final enquiry remain byte-equivalent.

## Pricing and New Builds selected split headers — 5 December 2026

Pricing's existing `GeneralPageDesign.splitHeadingSections` lists only `when-we-price-the-work-separately`. Service `Checklist` and `Options` opt into the unchanged `InnerPointsSection.splitHeading` prop only for the exact New Builds Before Building/Build Stages section IDs. No other renderer paths, CSS, shared helper, source record, image, dependency, client boundary, metadata or route changes. Verification is recorded in DESIGN.

## Service Areas directory and enquiry layout — 5 December 2026

The Service Areas plan opts its coverage section into `sectionsWithoutImage`. `InnerContentSection` now respects that existing opt-in for topic sections as well as point sections, omitting the media-grid wrapper/photo when no image is selected; existing About/Contact omissions and every other page render unchanged. Only Service Areas' `GeneralEnquiry` extracts its existing list blocks into a full-span slot rendered by the unchanged `CopyBlocks` helper. Scoped CSS places desktop actions in the header's right column and restores source-order stacking below 1024px. No shared primitive, global style, hero, source data, client boundary, dependency, route or metadata changes. The original photo file/mapping remain; no new image or coverage claim.

## Plumbing Maintenance overview plan opt-in — 5 December 2026

The `plumbing-maintenance` plan now selects `hero:"split"`, `enquiry:"inset"` and the existing `maintenanceDropdown` presentation flag. This explicitly extends that opt-in from the three protected submenu plans to the newly authorised overview without renaming the flag or changing any other plan. Existing server sections/CSS supply intro columns, three-column services, alternating surfaces and inset enquiry. No renderer, helper, CSS, source JSON, asset, client boundary, dependency, metadata, route or integration changes; substantive content and native interactions remain. Verification is recorded in DESIGN and ROADMAP.

## Gasfitting introduction heading opt-in — 5 December 2026

`OversightBrief` additionally selects `gasfitting` for its existing `InnerPointsSection.splitHeading` prop. The previously selected Gas Safety/Space Heaters pages and all other call paths remain unchanged. No CSS, shared primitive, source record, image, dependency, client boundary or metadata/route changes. Verification is recorded in DESIGN.

## Hot Water overview presentation reuse — 5 December 2026

`EquipmentHero` now returns its existing showcase for the overview as well as the unchanged five detail pages; the former overview-only top-heading/equipment-stage markup is removed. `HotWaterDocumentPage` adds a private overview intro-row class only for `hot-water`, and the scoped desktop card rule reuses Storage's established four-column setting. `Enquiry`'s existing framed-layout condition additionally selects only the overview. No source plan/data, image file/placement, shared helper, global style, Home/shared chrome/map, client boundary, dependency, metadata or route changes. Overview source/facts/highlights/native actions remain; the other five Hot Water mains match exactly in local verification.

## Contact row and compact credits — 5 December 2026

Contact's `sectionsWithoutImage` plan lists only Talk to the Team; its private CSS overrides that section's grid to four desktop columns while retaining native two/one tablet/phone rules. Remove the legacy full Privacy section from `FullDocumentInnerPage`. `ContactForm` adds only a compact server-rendered `PhotoCredits` container beneath its existing grid, retaining `id="privacy"`; quote/form markup, source client implementation and notice remain unchanged. The obsolete Privacy background selector is removed. No shared primitive, Home branch, global CSS, content JSON, metadata, route, image bytes, client boundary or dependency changes.

## About section-specific layout — 5 December 2026

`GeneralPageDesign.splitHeadingSections` optionally lists source section IDs; only About's Trade Credentials ID opts in. The existing `InnerContentSection` adapter passes that explicit match to `InnerPointsSection.splitHeading`; the latest Contact correction removes its former implicit first-introduction condition. `sectionsWithoutImage` now selects only that About point section, omitting its supporting photo through the existing optional image prop. The unchanged native point grid supplies three/two/one responsive columns. Private general CSS centres Aftercare's text and retains horizontal icon/text credential cards with 16px padding; the obsolete single-column override is removed. No shared primitive, global CSS, client boundary, source data, asset, dependency, route or integration changes. Other sections/pages remain unchanged; verification is recorded in DESIGN and ROADMAP.

## About, Contact and More presentation plans — 5 December 2026

`general-page-design.ts` explicitly selects the six general destinations and their existing final-enquiry section IDs; its introduction classification preserves editorial/directory compositions while enabling Contact's first card-heading split. `FullDocumentInnerPage` and `InnerContentSection` apply only those plans, reuse server-rendered headings/copy/cards/actions, and consolidate redundant action rows. The private `general-page.module.css` controls alternating direct content-section surfaces, inherited Process/FAQ backgrounds, Contact's white form panel and responsive inset enquiries. Existing Services spouting, Gallery disclosure and Contact privacy markup/order remain. `ServiceDesign.moreDropdown` opts only Commercial and New Builds into the existing introduction split, three-column features and private alternating surfaces; New Builds selects the existing inset enquiry. No shared primitive, Home branch, content JSON, client/form implementation, route, metadata, global style, shared chrome/map, dependency or asset changes. Other 30 rendered pages retain exact markup/geometry. Validation and media-placement evidence are recorded in DESIGN, ROADMAP and CONTENT-MIGRATION; work remains local before Phase 5.

## Maintenance dropdown presentation opt-in — 5 December 2026

The existing `ServiceDesign` has an optional `maintenanceDropdown` flag, enabled only for Home Plumbing Maintenance, Landlords/Property Managers and Light Commercial Maintenance. It selects three feature-card columns, a private alternating-background root class and, after the explicit intro-only follow-up, the existing `InnerPointsSection.splitHeading` in `Introduction` only. Booking Signs, Work Options and Why Choose Us retain their original heading/description presentation; `InnerReasons` remains its original implementation. Existing six-service-card heading columns and the Landlords split hero stay unchanged. Maintenance overview and all other plans remain unmodified. The latest change is one existing server-renderer condition; no CSS, shared helper, source data, image, dependency, client boundary, route or integration change.

The private CSS still alternates direct `#details` children white/pale blue, with wrapped Process/FAQ children inheriting the visible surface. Existing tokens and responsive card breakpoints remain. Original snapshots are retained under `.cache/qa/maintenance-dropdown/`; corrected 52-case comparison and five additional hero checks are under `.cache/qa/maintenance-correction/`.

## Unified inner section spacing — 4 December 2026

Four inner-only CSS Modules now use the existing `--inner-section-space` token for outer content-section padding: `service-page.module.css`, `hot-water-page.module.css`, `gas-page.module.css` and `inner-presentation.module.css`. Category aliases and card aliases resolve to Home's existing 40–56px responsive rule; obsolete mobile values and unequal enquiry top padding are removed. No TSX, global CSS, Home/shared/form code, source content, asset, dependency or integration changes. Hero geometry and internal component spacing remain separate and unchanged.

## Shared inner-page presentation — 4 December 2026 follow-up

All 37 inner mains receive the scoped `inner-presentation.module.css` surface. `inner-presentation.tsx` exposes server-rendered point/topic cards, framed images, benefit cards, pricing cards and adapters to the unchanged Home `DocumentProcess`/`DocumentFAQ`. The three category renderers reuse those primitives while retaining their category-specific hero/image and enquiry logic. `FullDocumentInnerPage` uses them for general-page facts, lists, directories and FAQs. Its shared `CopyBlocks` helper opts into cards with an explicit `inner` flag; the default Home branch remains byte-for-byte equivalent at render time.

No client boundary, state, dependency, global CSS, stored content, SEO-generation, shared chrome or form-code changes. Native FAQ disclosures remain single-open and keyboard accessible. Existing contact telephone/email links, service-directory destinations, all source/legacy IDs and duplicate-ID prevention remain required. Hero photographs retain preload; supporting images remain lazy quality-90 responsive WebP/AVIF assets. Reusing Home's FAQ composition removes the Pricing FAQ's supporting photo but changes no asset bytes.

Before/after evidence: `.cache/qa/inner-cards/`. Use `node scripts/verify-service-pages.mjs --baseline --directory=.cache/qa/inner-cards --image-format=webp` before changes, then `--all-inner` instead of `--baseline` after building. The latter checks 37 inner pages at 320/390/768/1024/1440px plus protected Home at 390/768/1440px (188 cases). The full inventory checks both source paths and SHA256 file identity. External requests are blocked and the owned local server/browser are closed after checks.

## Dedicated Gas category — 4 December 2026 follow-up

The existing inner route selects `GasDocumentPage` for the seven `gas` records, after the unchanged six-page Hot Water branch. Plumbing/Maintenance (18), unrelated inner pages (6) and Home retain their existing renderers. The new files are `components/document/gas-page.tsx`, its CSS Module and `lib/content/gas-page-design.ts`. Category server sections cover installation briefs, oversight, technical schedules, preparation, work options, process sequences, quoted scope, assurances, native FAQs and enquiry. Explicit page plans vary hero composition, schedule, preparation, options, process, FAQ and enquiry layout without duplicating page components.

Source H1/H2/H3 text, substantive blocks, facts, original/legacy IDs, metadata generation and quote/tel targets remain. Technical schedules use heading-led articles, preserving valid heading semantics. Existing UI components/tokens and optimised responsive images are reused. No global/shared/Hot Water source, image file, dependency, client state, integration or deployment change. The optional hero override promotes the existing cooking-planning image and omits its duplicate context placement. Native exclusive FAQ names/behaviour are preserved.

Fresh verification lives under `.cache/qa/gas-design/`. The page harness supports `--directory`, `--category=gas` and an optional `--image-format=webp` for controlled screenshot comparisons. Each viewport uses an isolated browser context and fully decoded images, preventing responsive-image cache history from affecting visual comparisons. Normal application AVIF/WebP negotiation remains unchanged.

## Dedicated Hot Water category — 4 December 2026 follow-up

The existing inner-page route now selects `HotWaterDocumentPage` for the six `hot-water` pages; the other 25 services continue through `ServiceDocumentPage`, and the six unrelated inner pages/Home retain their existing renderers. Only that route dispatch changes among pre-existing app source files. New category files are `components/document/hot-water-page.tsx`, its CSS Module and `lib/content/hot-water-design.ts`. Reusable category sections handle equipment presentation, assessment briefs, system matrices, symptoms, source-based choices, timelines, pricing scope, assurances, FAQs and enquiry. Page plans constrain overview/equipment/fault variants and select hero highlights directly from stored source headings.

Global CSS, Home/shared components, other-category renderer/styles/plans, document JSON, metadata generation, dependencies and all image files remain unchanged. There is no client boundary, state, animation, extra request or new external integration. Existing responsive Image/SectionHeading/Breadcrumbs/ContactActions components and brand tokens are reused. Native exclusive FAQs retain IDs and group names; all original Hot Water fragments and quote/tel targets remain. Fresh baseline/protection evidence uses `.cache/qa/hot-water-design/` with `node scripts/verify-service-pages.mjs --directory=.cache/qa/hot-water-design --baseline`, then `--hot-water-only` in place of `--baseline` after building. The latter tests Hot Water at six widths and enforces identical markup/geometry on the other 32 pages at three widths.

## Service-specific rendering — 4 December 2026

The existing `[slug]` route chooses `ServiceDocumentPage` only for the 31 explicitly mapped service slugs; all six unrelated inner pages retain `FullDocumentInnerPage`, and Home retains its original renderer/imports. `service-page.tsx` composes reusable Hero, Introduction, Features, Checklist, Options, Process, Information, FAQ and Enquiry server components. `service-page-design.ts` constrains category/page layouts and supporting-image subjects independently of business copy. `service-page.module.css` scopes all presentation; global CSS, shared components, architecture, dependency versions and client code are unchanged.

Native FAQ `details` keep exclusive opening and keyboard support with page-specific group names. Semantic ordered process lists, source headings/copy, original/legacy anchors, breadcrumbs, contact targets and optimised native responsive images remain. Hero photos load eagerly; supporting photos retain lazy loading, WebP/AVIF negotiation and quality 90. Metadata, structured data and local-stage noindex policy are unchanged. The shared map remains outside the service renderer and is preserved exactly.

The repeatable browser check is `node scripts/verify-service-pages.mjs --baseline` before editing and the same command without the flag after building. It uses the project's existing local Chrome/Puppeteer tooling, keeps browser profiles/output inside `.cache/qa/service-design/`, never submits live enquiries and closes its owned server/browser. It compares source text, metadata, shared markup, anchors, responsive overflow, FAQ keyboard behaviour, CTA placement, loaded photos, unique heroes, and whole-site image reuse by both URL and file hash. Homepage main markup and PNG captures at 390/768/1440px are compared with the initial baseline; isolated translucent-SVG raster noise is recorded separately if encountered.

**Current implementation — rollback (30 November 2026):** restored original cached WaterFlow/WaterRibbon/Bubbles/EdgePipe/FooterTap output and selectors, original Process SVG/connectors and hero curve. Removed the newly introduced SectionBreaker/TechnicalAccent files and all imports/styles. Retained the prior CTA/typography/footer-hours CSS, number labels and exact Google map. The two technical-decoration implementations below are reversed history, not active components. No client logic, business copy, image assets, route or integration changes.

**Latest decorative implementation (30 November 2026):** `components/visuals/section-breaker.tsx` is a server presentation component using layered non-scaling strokes for a 3.5px metal pipe and a separate fixed 64×24px SVG brass coupling/valve. Top/bottom/on-dark placements retain the prior 24px absolute footprint. Gas/hot-water intros and footer use valves; other boundaries use simple couplings. `technical-accent.tsx` supplies low-opacity pipe elbows, flame/valve and threaded-union studies with muted brass details. No gradients/IDs, animation, image requests, client boundary, dependency, data, route or SEO changes. Before/after signatures and content geometry cover all 38 pages; see DESIGN. This supersedes abstract-rule and wave implementations below.

**Latest correction (30 November 2026):** restored the prior WaterFlow/WaterRibbon/Bubbles component outputs and removed the last trade/common-section CSS/classes. ServiceAreaMap now uses the user's exact supplied pb embed URL, width 100%, height 450, fullscreen, lazy loading and strict-origin-when-cross-origin. Header's outline tel button and existing service/CTA/form behavior remain. Build/type/lint and responsive map checks pass; no dependency or remote account mutation.


**Latest section/map integration (30 November 2026):** WebsiteLayout renders the server-side ServiceAreaMap once between page content and SiteFooter. Its fixed regional Google Maps iframe is lazy-loaded and full-width; it receives no enquiry fields or browser geolocation. Larger-map link uses protected new-tab attributes. The explicit map request authorises this public third-party embed only, not CMS/email/deployment work. Decorative compatibility exports now return code-native trade rules/no bubble markup. Inner common sections receive semantic presentation-role classes for pricing/reasons/enquiry styling; FAQs use an inner wrapper. Header phone uses the existing secondary button/office tel link. Stored source data, URLs and metadata are unchanged.


**Latest CTA/presentation implementation (30 November 2026):** ContactActions supplies one quote/tel pair with existing destinations. ButtonLink adds decorative quote/phone SVGs for those actions; header links carry equivalent icons. CopyBlocks combines consecutive action blocks into one pair while preserving body content, and inner hero/related actions follow the same pattern. Shared display-only CSS applies uppercase navigation/capitalised headings and content-driven desktop photo heights. Get Started's social link is removed; the shared footer hours include ContactIcon(clock). Current explicit scope permits the requested Home changes and supersedes the earlier frozen-Home baseline for these refinements.


**Inner section media (30 November 2026):** `inner-section-images.json` explicitly maps 303 inner section IDs across 37 pages to typed ContentImage records, including semantic subject/role metadata. `innerSectionImage` fails on missing mappings. Inner-only rendering supplies the mapped image to normal sections, Contact form/privacy, retained spouting and optional ReactNode visual slots in DocumentProcess/DocumentFAQ. Omitting visual preserves Home's exact DOM/output. All photos retain responsive lazy loading, dimensions/alt/provenance and current quality. Manifest/file-hash and rendered DOM audits verify one photo per section and no repeated hero/section source within a page. No client bundle, dependency, source-copy or routing change.


**Latest inner-only presentation refresh (30 November 2026):** StandardSection now dispatches nonempty-slug pages to the server-side InnerContentSection layout; Home keeps its existing rendering path. The helper separates leading copy, H3 topic groups and trailing actions without mutating imported blocks, preserves legacy anchors and reuses existing Photo/CopyBlocks. Topic groups use semantic articles with contextual SVG icons; introductory sections reuse archived concept photos. Inner Process opts into existing distinct icons and uses inner-scoped horizontal desktop CSS. Contact and retained spouting copy get inner-specific wrappers. All added styling is `.inner-page` scoped. Data, route/metadata generation, shared chrome and form behavior remain unchanged. Home's HTML/full PNG are identical at two widths; 114 full-page checks plus ten intermediate layout cases and inner control tests pass.


**Latest dropdown interaction refinement (30 November 2026):** removed Done; option labels have explicit checkbox IDs. Text/row pointer-down focuses the associated checkbox before native label activation, preventing the focusable main element from dismissing the panel during a text click. Keyboard native toggles, trigger/outside/Escape dismissal, optional multi-value validation and local no-send semantics remain. Home/Contact text-toggle checks pass at four widths.


**30 November multiple service selection:** QuoteForm now uses the small client `ServiceMultiSelect` disclosure with native named checkboxes instead of a single native select. Each selected value uses `name="service"`; `validateEnquiry` validates every `FormData.getAll("service")` entry against existing serviceOptions, retaining optional empty/single-choice compatibility. An unknown additional choice is rejected. The existing local-only review and no-send behavior remain. The FormField label gets a stable ID for the disclosure trigger/group accessible names. Ten unit tests and eight Home/Contact responsive interaction cases pass.


**30 November hero reference:** replaced the client carousel with the server-rendered `HeroServiceCollage`. Four native service links/images render together, using typed small `hero-services.ts` data and existing responsive image delivery. Hero's optional media now occupies a grid column beside copy/facts. No new dependencies, client state or timers. Archived the replaced carousel under `references/retired-components/`. Main copy, routing, metadata and noindex policy remain. Seven responsive cases and keyboard navigation pass.


**30 November main-nav refinement:** WebsiteLayout derives small active-path lists from canonical document page groups. SiteHeader uses those lists with usePathname for one current main category on desktop/mobile, independent of shared submenu links; exact routes retain aria-current="page", related categories use "location". No full content data is imported by the client header. Dropdown appearance/destinations and route/indexing policies remain. Verified all 38 routes at two widths plus client navigation and hover.


## Current 38-page document implementation

`scripts/import-full-document.py` uses standard-library OOXML parsing and `references/full-page-plan.json` to split the archived full DOCX at Heading1 boundaries and retain paragraphs, lists, H2/H3, action labels and source indices. Output: `document-pages.json`, accessed through typed `document-pages.ts`. The constrained renderer remains server-side, reuses existing section/components and renders lists, native single-open FAQs, five-step Process, all detailed content and local-only form semantics. `QuoteForm` accepts optional source field labels without altering validation or enabling delivery. No dependency was added.

The existing allowlisted `[slug]` route now pre-renders 37 inner pages alongside Home; `dynamicParams=false` and real unknown-path 404s remain. Eleven legacy paths and useful fragment aliases are retained. Category and submenu destinations now point to document pages rather than enquiry fallbacks; shared subjects intentionally reuse one relevant destination. All source text stays server-side; no source-document blob is passed to a Client Component. Shared metadata, production-basis canonicals, JSON-LD, noindex/robots and error handling are preserved.

Thirty-eight page concepts use 1536 × 1024 WebP at source quality 90 and existing negotiated responsive image delivery. Thirty-one concepts were generated in this pass; seven relevant generated assets were reused. Originals, prompts and provenance manifest are under `references/full-page-images/`. Header/footer logos and existing decorative SVG assets remain. Gallery is a conceptual service illustration with an explicit no-verified-project-photos notice. Contact retains privacy/attribution disclosure. No remote CMS/API/email/publishing work.

## DOCX coverage and service illustrations, 28 November 2026

The supplied file is archived under its original name in `references/` with extracted text in `chatfield-content-extracted.json`. It matches the prior homepage DOCX hash and contains no separate inner-page drafts. All ten H1 values now use direct subject wording following the user's approval to use existing verified copy; detailed copy, topic IDs, metadata, route allowlist and navigation data are retained. `service-illustrations.ts` supplies conceptual provenance, dimensions, source archive and alt text for six new 1536 × 1024 WebP service visuals. Original generated PNGs and prompt set are under `references/generated-service-images/`. Existing responsive image delivery/quality 90 remains. Gas reuses the split introduction; its former decorative flame is suppressed when a photo exists and split padding is corrected. Contact's existing disclosure identifies the generated concepts. No new client component, package, integration or customer route.

Latest footer-label removal moves unchanged image attribution into the server-rendered `PhotoCredits` component, used only by ContactBody within existing privacy content. Footer no longer imports photo metadata or renders privacy/credit items. Its bottom grid now has two items, stacking below 768px. Native disclosure needs no new client code/dependency. Existing `/contact-us/#privacy`, all routes and metadata remain.

Latest footer refinement removes the directory markup, Footer Chevron import and directory-only CSS. Main navigation, contact/quote actions, legal/photo attribution and marketing-link attributes remain unchanged. Full service-submenu records continue to render in the header; no page, route or data removal accompanies this presentation change. Prior directory implementation notes below are historical.

## Current footer and retired development route

Footer category/subject links derive from `navigationMenus`; `footerExploreLinks` owns Home/About/Contact. Server-rendered native link lists and a native `details` directory expose all 31 service-submenu entries, with six More/useful links above. Existing enquiry hints are reused. Quote/logo/privacy Next links have prefetch disabled; no new client component or dependency. The shared footer retains legal/photography credits and the protected new-tab marketing link.

All eleven customer route records remain in `inner-pages.ts`. Current menu-path audit confirms each is used. Deleted only `src/app/(website)/design-preview/page.tsx` and its exclusive preview selectors; the exact source is archived as `.tsx.txt` under `references/retired-pages/`, outside compilation/routing. Archive SHA256: `5CB3FD0F64495A0B74A8A2AF531341DED6FD67713622336D37F9FBE5847375A6`. The retired path returns real 404 through the existing route handling. Framework error/not-found/robots files are required and retained. No dynamic route, metadata/noindex or CMS configuration change.

## Latest reference navigation

Typed `lib/content/navigation.ts` owns category/group/link records: Plumbing 13, Hot Water 5, Gas 10, Maintenance 3 and More 6. `NavigationPanel` server-renders grouped native links and enquiry hints, passed as ReactNode slots to the existing client header. Closed submenu entries avoid dozens of client Link hooks and automatic prefetch requests. Primary links/quote CTAs retain Next Link. Footer/service-directory data, dependencies, source copy and the route allowlist are unchanged.

Desktop panels overlay the hero at the header boundary, centred within viewport limits with bounded internal scrolling. Mobile layout starts below 1280px and uses exclusive native disclosures with an onToggle fallback. Fine-pointer hover, Enter/Escape, outside dismissal, active-route indication and navigation dismissal are retained/adapted. Existing panel content is reused for desktop/mobile with unique desktop wrapper IDs. `InternalHref` now explicitly permits homepage-root fragments.

The previous artificial Suspense wrappers around header/footer and below-hero content were removed so native navigation and new homepage anchor destinations render directly. All eleven raw responses contain header before main and no hidden streaming-reveal containers. Quote validation remains explicitly local/JavaScript-dependent. Final menu-build local mobile median is 95, LCP 2851.12ms, TBT 88.5ms, CLS 0; historical 96/2783.69ms figures describe the prior build. No image-quality setting reduction, CMS/API, new customer route or architecture replacement.

## Latest mobile rendering and delivery tuning, 27 November 2026

The homepage registers its responsive hero request during server rendering with React DOM preload and high fetch priority; its native image eagerly loads with async decoding. Below-fold photographs remain lazy with the first detail photo marked low priority. `ResponsiveImage` uses the installed Next version's documented `getImageProps`, preserving generated responsive URLs, quality, sizes, dimensions/styles and SVG handling without image loading state. Header image props still render in the existing client header; the layout, photo sections and footer remain server components. No blur placeholders or image callbacks depend on the removed Image state.

Existing WebP source files are unchanged. Next negotiates `image/avif` first, with `image/webp` fallback, at the existing quality setting 90 (Next applies its documented codec-specific quality mapping). Output dimensions and displayed crop are unchanged. AVIF is not byte/pixel-identical to WebP; four paired delivery samples were visually reviewed at display size with no apparent quality regression. First uncached AVIF encoding can cost more server time; measured final runs use warm image cache and do not establish cold-hosting performance. Preserve Accept forwarding/Vary behaviour when a future proxy is introduced.

WaterFlow, WaterRibbon, Bubbles, EdgePipe and FooterTap reuse five local SVG files under `public/decorations/`, extracted from the original server output with paths, fills, gradients and preserveAspectRatio unchanged. Empty alt/aria-hidden keep them decorative. Native image sizing uses the same classes. SectionEmblem, service icons and Process illustration remain inline. `content-visibility:auto` with remembered intrinsic block size defers off-screen homepage sections/quote and shared-footer layout. Native scrolling reveals the original content; quote-anchor landing, single-open FAQ, keyboard menus and local validation were checked. Full-page screenshots may show off-screen placeholders; visible viewport captures are the appropriate visual evidence for those sections.

Server-rendered Suspense boundaries separate below-hero, header and footer hydration without removing SSR copy. Same-page hash/tel/mailto button actions use native anchors; cross-page Next links retain client navigation with automatic prefetch disabled for header/button links. The native shared-navigation experiment and CSS-inlining/font-preload experiments were not retained. No application dependency, route, CMS/API or architecture replacement was added. Three-run mobile median: 96, LCP 2783.69ms, FCP 918.54ms, TBT 41.5ms, CLS 0; desktop median 100/LCP 651.68ms. LCP below 2500ms remains unachieved locally.

## Current image delivery and local measurement, 27 November 2026

Photo sources in `homepage.ts`, `homepage-document.ts` and `inner-pages.ts` now use WebP extensions only; all other source copy/provenance is preserved. `business.logo` and `headerLogo` use the compressed 620 × 282 blue-backed WebP; `footerLogo` remains SVG. Next config explicitly allows WebP output and quality 75/90. Raster `unoptimized` bypasses are removed, header declares eager loading/accurate responsive sizes at quality 90, and inner introductory photos preload with accurate half-container/mobile sizes. Below-fold photos retain normal lazy behaviour. Only the SVG footer logo bypasses optimisation. No application dependency or architecture change.

Lighthouse 13.6.0 is an isolated ignored tool under `.tools/performance/`, not an application dependency. Official npm metadata confirmed Node >=22.19 compatibility with the installed Node 24.22.3; lockfile resolution and install audit reported zero vulnerabilities. Chrome 158.0.8127.88 headless profiles/temp, npm cache and reports remain workspace-local. Runs use the official CLI against loopback production build with simulated throttling, fresh browser profiles and warm application image cache; no production field INP/Core Web Vitals claim. Reproducible commands/results are under `.cache/qa/performance/` and summarised in ROADMAP.

Latest inner-page presentation revision keeps the existing allowlisted single-segment route and typed `inner-pages.ts` content unchanged. Server components in `components/inner/inner-page.tsx` reuse WaterFlow, SectionEmblem, ServiceIcon, WaterRibbon, Bubbles, EdgePipe, FooterTap and SectionHeading. Service photos move into introductions rather than duplicate bands; detail topics keep IDs/semantics in open responsive rows. The existing header styling variant is now shared across all customer pages while pathname still controls active links. Unique per-route SVG IDs/useId avoid collisions. No new runtime package, route, CMS/API, form logic or client component was introduced; existing native menu/form interactions remain.

## Current homepage replacement, 27 November 2026

Logo display variants use `business.headerLogo` and `business.footerLogo`; existing `business.logo` remains the original SEO/social source. Header layout passes the outline asset through the existing Image props; footer uses the white asset. SVGs have the original 1860 × 846 viewBox, geometric paths only, no external font/script/background. Existing image sizing/breakpoints remain; header link background is transparent. No runtime library/client logic added.

Latest visual fixes use a CSS mask on the reasons ribbon and remove the area's clip-path; source photography is unchanged. Shared footer background reuses server-rendered WaterRibbon/Bubbles/EdgePipe in an aria-hidden, pointer-transparent, clipped layer behind the content. Its SVG gradient IDs remain unique. The visible marketing arrow is removed, preserving href/target/rel and accessible new-tab text. No dependency or interaction logic added.

Latest footer uses the existing server component with a `site-footer--complete` class to override older compact-home styling consistently. No client logic/dependency added. Native external marketing link has `target="_blank"`, `rel="noopener noreferrer"` and an accessible new-tab indication. Accent changes affect only intensity, preserving layout geometry. Existing page content and URLs remain unchanged.

Latest section decorations are server-rendered by `components/visuals/section-accents.tsx`: SectionEmblem, WaterRibbon, Bubbles, EdgePipe and FooterTap. SectionHeading accepts an optional ReactNode icon while retaining existing output for other pages. Document sections pass their label icons; Home's hero/quote add their icons only for the document composition. Homepage-scoped CSS controls placement, clipping, pointer transparency, mobile suppression and forced-colour fallback. React useId supplies unique static SVG gradient identifiers for the stronger water/pipe/bubble highlights; no client state, scripts, runtime animation or dependency was added. Stroke-only ribbon paths explicitly inherit fill none. Existing typed copy and all routes remain unchanged.

Current refinement replaces the logo source with the user's unmodified 1860 × 846 PNG, including accurate shared footer dimensions. Process is a server-rendered split layout with a static inline SVG illustration and CSS pipe connectors; existing ServiceIcon water/flame/tools components are reused. No dependency, animation, client state or route was added. This supersedes the earlier SVG-logo and horizontal timeline notes below.

Latest refinements keep Server Components: native FAQ `details` share a unique `name` for browser-enforced exclusive opening; no client accordion/state package is needed. Process layout is CSS grid with decorative connectors and a semantic ordered list. Area-photo height is constrained by aspect ratio/caps. Shared business logo now points to the user-authorised local SVG recovery; original PNG remains available. No dependency or route change.

`src/lib/content/homepage-document.ts` contains constrained, typed document-derived copy separate from presentation. The existing `homepage.ts` remains shared asset/legacy content data for inner-page compatibility. `components/home/document-home-sections.tsx` supplies server components for seven middle sections; Home reuses Hero and compact QuoteSection. Hero accepts optional typed facts and telephone secondary links. Five native details/summary FAQs require no added client bundle or dependency. Styles are scoped under `.document-home`/`.document-*`, reusing established tokens/components and Next Image. Metadata uses the selected document copy. Inner-page data and route architecture are unchanged; installed versions in the implemented baseline still apply. No CMS/schema, upload, API or email integration was added.

Status: architecture researched on 26 November 2026, with **Phases 1–4 implemented and verified locally within the recorded QA limits**. CMS and remote integrations remain proposals. The application must satisfy [PRD](PRD.md), render [DESIGN](DESIGN.md), migrate [CONTENT-MIGRATION](CONTENT-MIGRATION.md) and follow [SEO](SEO.md). Operational gates are in [ROADMAP](ROADMAP.md).

## Technology baseline and compatibility

The following table records the **historical Phase 0 research candidates**, obtained from npm `latest` metadata without installation at that stage. The implemented table below governs the current foundation; Sanity rows remain uninstalled proposals. Recheck patches and peers before future additions, especially Phase 5, and retain one lockfile.

| Technology | Researched recommendation | Evidence / compatibility |
| --- | --- | --- |
| Node.js | 24 LTS; observed patch **24.22.3** | [Official release index](https://nodejs.org/dist/index.json); [Vercel runtime support](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions). Supported LTS choice, not a claim it is the newest Node major |
| Next.js App Router | **16.4.6** | [npm metadata](https://registry.npmjs.org/next/latest), [official installation](https://nextjs.org/docs/app/getting-started/installation); Node ≥20.9; React 19 range accepted |
| React / React DOM | **19.3.1 / 19.3.1** | [React](https://registry.npmjs.org/react/latest), [React DOM](https://registry.npmjs.org/react-dom/latest); DOM requires React ^19.3.1; keep exact versions aligned |
| TypeScript | **7.0.2**, subject to compiler/build gate | [npm](https://registry.npmjs.org/typescript/latest), [official docs](https://www.typescriptlang.org/docs/); registry engine compatibility alone does not establish Next/Sanity tooling compatibility |
| React types | **19.3.3 / 19.3.0** | [@types/react](https://registry.npmjs.org/@types%2freact/latest), [@types/react-dom](https://registry.npmjs.org/@types%2freact-dom/latest); DOM types accept React types ^19.3.0 |
| Tailwind CSS / PostCSS adapter | **4.3.5 / 4.3.5** | [Tailwind](https://registry.npmjs.org/tailwindcss/latest), [adapter](https://registry.npmjs.org/@tailwindcss%2fpostcss/latest); no Sass needed |
| Sanity Studio | **6.25.0** | [npm](https://registry.npmjs.org/sanity/latest); Node ≥22.12, React/DOM ^19.2.2, styled-components ^6.1.15 |
| next-sanity | **13.5.1** | [npm](https://registry.npmjs.org/next-sanity/latest), [official overview](https://www.sanity.io/docs/nextjs/introduction); Next ^16, React/DOM ^19.2.3, Sanity ^5.29 or ^6, client ^7.28 or ^8.11 |
| Sanity client / image URL builder | **8.17.0 / 2.2.0** | [client](https://registry.npmjs.org/@sanity%2fclient/latest), [image builder](https://registry.npmjs.org/@sanity%2fimage-url/latest); client Node ≥22.12; builder ≥20.19 |
| styled-components | **6.7.0**, Studio peer only | [npm](https://registry.npmjs.org/styled-components/latest); public website continues to use Tailwind/CSS |
| GROQ | Sanity query language via selected client | No independent runtime framework; use typed query definitions/TypeGen |
| Validation | Native server checks initially; shared schema library only if justified | Name/email/message/enum/length checks do not require a form framework |
| Motion | CSS/SVG initially | Add Motion or GSAP only for an approved interaction that CSS cannot reasonably handle |
| Hosting/source | GitHub + Vercel, Node runtime | No repository/project created; no Edge runtime requirement |

The Phase 0 Node/React/Next/Sanity/client candidates satisfied their reported engine/peer ranges; that did not establish full tooling compatibility. Phase 1 identified the TypeScript ESLint upper bound and selected TypeScript 6.0.3 as documented below. Sanity resolution, generated CMS types and Studio bundling remain unverified until Phase 5 is authorised. Optional `react-native` peers are irrelevant to this web app.

### Phase 1 implemented foundation

Verified on 26 November 2026. Direct dependencies are exact-pinned in `package.json`; `package-lock.json` is the sole lockfile. Installation uses strict peer/engine validation with no force, legacy-peer bypass or suppressed application type errors.

| Installed tool | Exact version / role |
| --- | --- |
| Node / npm | **24.22.3 / 11.19.1**, official portable Windows runtime inside ignored `.tools/`; system Node unchanged |
| Next.js | **16.4.6**, App Router, Turbopack, conventional cache model (`cacheComponents: false`) |
| React / React DOM | **19.3.1 / 19.3.1** |
| TypeScript | **6.0.3**, strict project checking; `@/*` resolves to `src/*` |
| Tailwind / PostCSS adapter | **4.3.5 / 4.3.5** |
| PostCSS | **8.5.33** |
| Node / React / React DOM types | **24.19.4 / 19.3.3 / 19.3.0**, matching runtime major families |
| ESLint / JS rules | **10.15.0 / @eslint/js 10.0.1** |
| TypeScript lint integration | **typescript-eslint 8.74.0** |
| Next / Hooks rules / globals | **@next/eslint-plugin-next 16.4.6 / eslint-plugin-react-hooks 7.1.1 / globals 17.14.0** |

Compatibility decision: [typescript-eslint 8.74.0](https://registry.npmjs.org/typescript-eslint/8.74.0) reports TypeScript `>=4.8.4 <6.1.0`, so the Phase 0 TypeScript 7 candidate is not adopted. Next itself supports the TypeScript 7 CLI, but the complete selected toolchain must agree. The installed stable 6.0.3 compiler passes route type generation, strict type checking and the production build.

Lint decision: the bundled React lint plugin in `eslint-config-next` still omits ESLint 10 from its peer range; ESLint 9.39.5 is deprecated. Use the official direct Next plugin, TypeScript recommended rules, JS recommended rules and Hooks recommended rules with supported ESLint 10, all with satisfied peers. Do not force the bundled config's old React peer range. No `eslint-config-next` or deprecated ESLint 9 remains in the active dependency tree. Version-matched Next documentation under `node_modules/next/dist/docs/` was read before application code was written.

Security evidence: reviewed [Node November 2026 security release](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases) and [Next maintainer advisories](https://github.com/vercel/next.js/security/advisories). Node 24.22.3 is the listed patched release; Next 16.4.6 exceeds the inspected October SVG fix (16.4.1) and November response-forwarding fix (16.4.5). npm's full active dependency audit reported zero known vulnerabilities at installation/prune. This records the checks performed, not a guarantee against unknown issues. Official Node ZIP SHA-256 was verified against its published SHASUMS256: `e612af99f626ab415ea225af6bce5c971feb448cb5cae250bb1c3fa50c5f7d9f`.

Implemented scope: a root Server Component foundation page, `en-NZ` root layout, compiled Tailwind stylesheet, minimal safe error boundary/404, validated optional public HTTPS origin, and local-stage noindex metadata/header/robots protections. The error boundary is the only authored Client Component. Scripts cover dev, start, lint, route-aware typecheck, build and combined check. No design tokens/shared product UI, business pages, fonts, Sanity packages/schema/connection, API forms, email, analytics, Git initialisation, remote repository or deployment exists.

The environment validator accepts the documented default/valid HTTPS origin and rejects malformed, HTTP, credential-bearing, path, query and fragment values without echoing input. `.env.example` contains no secrets or Sanity/email credentials. npm cache and temporary files stay in `.cache/`; telemetry was disabled during checks. All test servers bind loopback and are stopped after verification. See [ROADMAP](ROADMAP.md#phase-1-verification-record) for observed results and limitations.

Browser floor follows the intersection of Next and [Tailwind v4 compatibility](https://tailwindcss.com/docs/compatibility): Chrome/Edge 111+, Safari 16.4+, Firefox 128+. QA targets current and previous major desktop browsers plus current iOS Safari/Android Chrome; older support is a separate scope decision.

## Phase 2–3 implemented local architecture

- Existing App Router and exact Phase 1 dependencies are retained; no package installation or lockfile dependency change was needed. CSS uses the existing Tailwind pipeline and shared semantic token classes. Local Manrope uses `next/font/local`; OFL licence is retained beside the 24,836-byte font, with no Google font request.
- `src/lib/content/types.ts` defines serializable homepage sections, links, image provenance/credit/alt and approved work records. `business.ts` is the single contact/navigation source, including unresolved-source notes. `homepage.ts` is the typed editable local content source. A future Sanity adapter can supply the same `HomeContent` without changing layouts; these are not connected CMS schemas or GROQ reads.
- `components/home/home-sections.tsx` renders sections as Server Components. Shared layout/UI/visual modules render on the server except the small header disclosure enhancement and quotation form client boundaries. Header props contain only required public navigation/business values. No content-fetch waterfalls, global mutable request state or additional runtime service exists.
- Native `details/summary` navigation works without client JavaScript; the enhancement handles outside-pointer/Escape dismissal and focus return. `usePathname` controls current-page indication. Skip link targets a focusable main landmark. Breadcrumbs and the full shared palette/grid/control/feedback/motif set are exercised in `/design-preview/`, available only in development; a production request returns genuine 404.
- All photos are local, served through Next Image with responsive `sizes`, reserved dimensions and lazy loading below the fold. Only the hero uses preload. Original small logos are unoptimised byte-identical PNGs at or below native dimensions. The gallery renders only approved work with verified-project provenance.
- `QuoteForm` is explicitly a local demonstration. SSR/no-JavaScript fieldset is disabled, contact alternatives remain visible, and hydration enables in-memory validation. Submit prevents navigation, uses `FormData`, applies bounded field/service checks and focuses a linked error summary. Valid input produces a neutral “nothing has been sent” notice and retains entries. There is no fetch, Server Action, API handler, storage, secret, email provider or analytics event. Phase 7 must implement server validation and delivery before changing the notice/button to submission semantics.
- `tests/enquiry.test.ts` uses built-in Node tests with TypeScript support; no test package added. `allowImportingTsExtensions` supports this no-emit test import. Eight tests cover valid optional data, required fields, Unicode/phone formatting, malformed email/header injection, punctuation-only phone, unknown service, limits and safe error text. `npm run check` includes tests between typecheck and build.
- `next.config.ts` disables the development indicator for visual review and retains all local noindex protections. Production SEO, API security, remote caching and revalidation below remain later-phase requirements.

Measured local production artifacts: modern initial script files total **150,144 bytes gzip (146.6 KiB)**, excluding the 39,373-byte `nomodule` compatibility file not downloaded by the reviewed modern browser; all emitted script alternatives together total 189,517 bytes. CSS is 7,929 bytes gzip; font is 24,836 bytes. Responsive hero WebP is 13,980 bytes at 640px and 99,946 bytes at 1920px. These artifact checks meet the applicable JS/CSS/font/hero budgets; they do not establish Lighthouse scores, initial mobile aggregate transfer or field LCP/INP/CLS. Full device/browser/screen-reader and lab performance work remains Phase 9. See ROADMAP for actual executions and limits.

## Application architecture

The latest local ten-page styling update reuses `InnerPage` and the existing homepage control/icon/form components. CSS root tokens now share the section-heading size and card surface/shadow with Home. Contact selects the compact QuoteSection presentation, retaining the same in-memory validation and all optional fields. Content structures, allowlisted routes, metadata contracts, framework versions and integration boundaries are unchanged; no dependency was installed.

One Next.js application, one repository, one embedded Sanity Studio at `/studio`. Use Node runtime for form and webhook handlers. No microservices, monorepo orchestrator, separate public API service, database for enquiries, client-side CMS fetching or custom authentication system is necessary.

### Proposed future folder structure

This is the full future plan, not the current tree. The current local implementation includes the homepage and ten inner routes. CMS/integration modules remain for their assigned phases.

```text
src/
  app/
    (website)/
      layout.tsx
      page.tsx
      [slug]/page.tsx       # Implemented exact ten-route allowlist; no arbitrary nested pages
    (studio)/studio/[[...tool]]/page.tsx
    api/contact/route.ts
    api/revalidate/route.ts
    api/draft/route.ts
    api/disable-draft/route.ts
    robots.ts
    sitemap.ts
    layout.tsx
    error.tsx
    not-found.tsx
    globals.css
  components/
    layout/        # Header, navigation, footer, breadcrumbs
    sections/      # Purpose-built editorial/photography/service sections
    forms/         # Shared enquiry and feedback UI
    ui/            # Small accessible controls
  lib/
    content/       # Typed data access and route resolution
    forms/         # Server validation, email adapter, spam checks
    seo/           # Metadata, JSON-LD, URL normalisation
  sanity/
    schemaTypes/
    structure.ts
    lib/           # Client, queries, image builder and query result types
public/brand/      # Approved production brand assets copied later
```

Keep the existing documentation/references. Choose the lockfile/package manager in Phase 1; npm is adequate and does not require a new package-manager dependency. Scaffolding must not overwrite the permanent AGENTS instructions.

### Routing, rendering and components

- Preserve the 11 public paths from PRD; configure trailing slashes consistently. Home renders its singleton. Phase 4 uses a single `[slug]` segment for the ten existing root-level paths, with exact typed lookup and `dynamicParams=false`; unknown/nested/reserved routes return real 404s. Future CMS reads resolve only allowlisted standard/service records; reviewed redirect resolution belongs to Phase 8. Reserved `/api`, `/studio`, framework and metadata paths cannot be CMS routes or redirect destinations.
- Pre-render known published pages with `generateStaticParams`; retain controlled on-demand rendering for approved path changes. Do not turn arbitrary CMS strings into routes. Six service paths and four standard-page paths are initially locked; changing them requires a documented migration.
- Server Components by default for layout, copy, services, gallery listing, images, metadata and JSON-LD. Client islands only for navigation disclosure, enquiry feedback and optional accessible lightbox/draft tooling. Separate Studio bundle/layout from public navigation and fonts wherever possible.
- Shared components follow semantic roles, not a generic drag-and-drop page builder. Use constrained variants for split editorial, service list, photo band, related services and CTA. The eleven compositions follow DESIGN; avoid a universal repeated card template.
- Public data access uses typed GROQ through a server-only module, explicit published perspective and narrow field projections. Never query/render draft-only approval notes or credentials. Parameterise slugs/IDs; no interpolated GROQ from visitor input. Coalesce fallbacks only for harmless UI labels, never unverified business facts.
- Use generated query result types in Phase 5; schema validation plus runtime checks for required settings protect against malformed content. De-duplicate page/metadata reads within a request. Metadata and visible content use the same content version and approval state.

### Caching and automatic publishing updates

Proposed simple mode: conventional Next fetch cache with explicit tags and a 3,600-second safety revalidation interval. Do not enable Cache Components merely because a scaffolder defaults to it; do not mix caching models without updating this plan. Use the Sanity origin (`useCdn: false`) for regeneration so a content webhook does not repopulate Next's cache with stale CDN results. Eleven small pages do not require a persistent public Live Content connection.

| Content dependency | Cache tags / invalidation scope |
| --- | --- |
| Global settings, contacts, nav/footer | `site-settings`; invalidate website layout and sitemap as needed |
| Home | `home`, `page:home`; home path |
| Standard/service page | `page:<documentId>`, `route:<path>`; own path plus overview/home/related-page references |
| Project/work entry | `project:<id>`, `projects`; Gallery and featured Home |
| Redirect registry | `redirects`; normalized source routes affected by before/after values |
| Route inventory/SEO | `routes`, `sitemap`; sitemap and affected metadata |

Publishing flow, to implement in Phase 5:

1. Sanity publish/update/unpublish/delete events for relevant **published** documents trigger a signed POST webhook. Draft autosaves do not invalidate public content. Include minimal validated document type/ID plus before/after paths and references; exclude form/customer data. Use before/after filters to handle deletions/unpublishing, not a filter that loses deleted documents.
2. `/api/revalidate` verifies the raw body with the selected next-sanity webhook verifier and `SANITY_REVALIDATE_SECRET`, bounds payload size, validates allowed types/IDs and ignores unsupported events. Bad signatures get 401; invalid payloads 400; no public GET invalidation endpoint.
3. Map dependencies server-side. Invalidate the content tags and appropriate paths, including both old/new slugs and sitemap; a service change also invalidates referenced overview/related pages, and global settings invalidate the shared website layout. Start with broad safe website invalidation for this small site if dependency resolution is uncertain; measure before introducing complex dependency graphs.
4. For webhook-driven freshness use the supported two-argument `revalidateTag(tag, { expire: 0 })`, plus `revalidatePath` where appropriate. The first subsequent request regenerates from the origin. Do not use the deprecated one-argument form. [Next revalidation reference](https://nextjs.org/docs/app/api-reference/functions/revalidateTag).
5. Return success only once invalidation succeeds; return retriable 5xx on failures, logging event ID/type and timing without secrets. Duplicate/reordered webhook events are safe because handlers invalidate and refetch current state, never write CMS content. Review provider retries and alert on failed deliveries; use the timed interval as a fallback.

Acceptance target: a successful publish/unpublish is reflected on the next fresh request within **60 seconds** under normal operation; verify pages, navigation, metadata, Gallery and sitemap. Invalidation does not proactively open every page or magically refresh an already-open browser tab. No redeployment should be required for ordinary copy/photo changes. CMS-driven redirect changes are handled in runtime route resolution, not exclusively build-time Next configuration.

Draft preview uses authenticated, expiring enable/disable routes, safe same-site return paths, a separate read token, `no-store` fetching and noindex headers. No draft output enters the public cache. Studio requires Sanity login; a hidden route and `noindex` are not access controls. Public Live Content/visual editing can be added later only if editorial workflow warrants it. [Sanity integration guidance](https://www.sanity.io/docs/nextjs).

### Error handling and images

Missing published route → 404; content-source outage → useful error response/503 when no safe cached page exists, never a soft-404 “successful” empty page. Keep a previously valid cached public page when the framework safely permits, and log regeneration failure. Required settings/content absence fails readiness/build validation; no invented fallback phone. User-facing errors avoid infrastructure details. Forms/webhooks are uncached.

Use stable `next/image` with the stable Sanity URL builder; avoid the currently alpha `next-sanity/image` API for this project. Choose one resizing/format pipeline: proposed Sanity image transformations via a controlled loader, explicit crop/focal point, `auto=format`, bounded widths and accurate `sizes`; do not stack unnecessary re-encoding. Allow only the configured Sanity image origin or approved local assets. Supply width/height/aspect ratio and responsive candidates. Preload only the true LCP image; lazy-load below-fold imagery. Preserve the original logo without destructive conversion/cropping; new master approval precedes any production derivative. SVG decoration must be small, static and safe; arbitrary uploaded SVG/scripts are not allowed.

## Sanity CMS architecture

One approved Sanity project in future, with separate **private** development and production datasets proposed. All public rendering reads server-side through dedicated Viewer tokens and `perspective: published`; Studio users authenticate to edit. No customer enquiries belong in Sanity. No dataset is created/connected in Phase 0. Costs, ownership and plan capabilities require approval before provisioning.

### Shared objects and validation contract

`R` below means required before publication. Drafts may remain incomplete; validation must block unsafe publishing. Every routable type has `approval` and `seo`; settings, work and redirects also require approval. Resolve referenced documents through the same published/approved filter, dropping unpublished work from Home/Gallery immediately rather than exposing stale draft material. Dataset-level uniqueness and reference checks supplement Studio validation during migrations/build readiness; field validation alone cannot prevent every race/collision.

| Object | Fields/types | Validation/reference rules |
| --- | --- | --- |
| `approval` | `state` enum draft/review/approved (R), `sourceUrls` URL[], `sourceNote` text, `reviewedBy` string, `reviewedAt` datetime | Approved public documents require reviewer/date and source/owner-approval note; editorial-only projection. Approval is an editorial gate, not a CMS access boundary |
| `imageWithAlt` | Sanity image asset reference + hotspot/crop; `alt` string; `decorative` boolean; `caption` string; `credit` string; `rightsStatus` enum pending/cleared; `rightsNote` text | R asset, cleared rights for public use; alt R unless decorative; decorative cannot suppress important content. Alt 1–200 chars, caption ≤240; rights notes never public |
| `internalLink` | `label` string R; `target` reference to home/page/service; optional `anchor` string | Target must be published/approved; known anchor only; resolve path centrally; reject broken/missing references |
| `link` | `kind` enum internal/external/phone/email; one corresponding target | Internal uses above; external HTTPS allowlist for approved business links; phone/email derive from business settings rather than free duplication. Reject `javascript:`/unsafe schemes; explicit new-tab indication if used |
| `seo` | `title` string R, `description` text R, `socialImage` imageWithAlt optional, `noIndex` boolean default false | Title nonempty, warn around 30–65 characters; description nonempty, warn around 120–165. These are editorial guides, not search-engine limits. Canonical computed from production origin/path; exceptional overrides are developer-reviewed, not arbitrary fields. Environment noindex overrides editor setting |
| `textSection` | stable `anchor` slug R, `heading` string R, `body` restricted Portable Text R, optional imageWithAlt | Unique anchor per page; body permits paragraphs/lists/emphasis/H2–H3/approved links, no arbitrary HTML/embed/scripts. No CMS-selected CSS classes, spacing or colours |
| `cta` | `heading`, `body`, `buttonLabel` strings; `target` internalLink | Constrained quote/contact/service destinations; safe shared default in settings; no duplicated hardcoded phone |
| `teamMember` | `name` string R, `role` string R, short `bio`, optional imageWithAlt, approval object | About-only embedded array; approved current identity and photo permission required; no auto-generated staff profiles |
| `openingHours` | `days` weekday enum[], `opens`/`closes` HH:mm strings | R days/times; close after open; no overlaps; business timezone fixed to `Pacific/Auckland`. Holiday exceptions optional dated objects with explanatory text |

### Documents and field ownership

| Schema | Fields, types and validation | References / editor purpose |
| --- | --- | --- |
| **siteSettings** singleton `siteSettings` | R displayName/legalName strings and top-level approval; original `logo` imageWithAlt; `business` object with R approved primary phone display + E.164, optional office equivalents, R email, R region summary/approved area-name array, R hours, afterHoursPolicy text and approval; foundedYear integer if approved; founderName if approved; public address optional only if verified; approved qualification text list. `headerLinks` link[] R, `footerLinks` link[] R; Facebook HTTPS URL optional; defaultSeo seo object R, quoteCta cta object R; defaultSocialImage optional | One source for contacts/hours/branding/header/footer; no duplicate settings documents. Phone display normalisation must agree with E.164; valid email; no invented address. Limit nav to approved pages; approval required for credentials/history/coverage |
| **homePage** singleton `homePage` | R H1/lead; optional approved heroImage; R serviceIntro; `serviceLinks` internalLink[]; R aboutIntro + optional image; `differentiators` approved short text[] max3; `featuredProjects` project refs max3; regionIntro + optional image; quoteIntro; seo/approval R | Fixed DESIGN section order; no free-form page builder. Empty featured array omits Recent Work. Area/contact details reuse siteSettings. Service links include anchors and paths specified in PRD |
| **standardPage** four fixed entries | R `kind` enum about/services/gallery/contact, locked R `path` mapped to `/about/`, `/services/`, `/gallery/`, `/contact-us/`; R title/H1/lead; optional heroImage; `sections` textSection[] constrained by kind; seo/approval R. About: teamMember[] optional; Services: overviewLinks internalLink[] plus required plumbing/drainage/hot-water/spouting anchors; Gallery: project refs ordered; Contact: privacyBody R and quoteIntro | One schema for four page roles, one entry per kind; conditional fields, not four redundant schema types. Contact renders settings/form rather than copied contact fields. Gallery has no fake empty entries. Required page sections checked against PRD |
| **servicePage** six entries | R `path` from six approved paths; R title/H1/lead; optional image; R scope textSection[]; optional `relatedPages` page/service refs max4; quoteCta override optional; seo/approval R | Services are existing Residential, Commercial, Bathrooms, Maintenance, New Builds, Gasfitting pages. R unique path, meaningful copy, unique anchors, approved related links. No arbitrary new slug without scope/SEO review |
| **project** non-routable work entry | R factual title, short description, 1–12 imageWithAlt entries, topic enum[] (plumbing/drainage/gas/hot-water/maintenance/bathrooms/new-builds/commercial/spouting), optional related servicePage refs, optional approved broad location/completion date; approval R | No slug or public detail page. Home/Gallery reference entries; zero entries valid now. Do not publish client names/precise addresses without permission. All images/details must be real and cleared |
| **redirect** | R `sourcePath` normalized full path, R `destinationPath` internal published route, `status` fixed 308 permanent (307 only for approved temporary case), `reason` text R, `enabled` boolean, approval R | Unique source; cannot shadow an active content/reserved route, equal target, cycle or chain. Source must match evidence; destinations internal and relevant. Do not allow editor-controlled external open redirects |

Use fixed IDs and Studio Structure groups: **Site settings → Home → Pages (About/Services/Gallery/Contact) → Service pages → Work gallery → Redirects**. Disable duplicate singleton creation/deletion and hide raw asset/schema lists from everyday navigation. Editors can reorder gallery/service links within constraints, update copy/images and SEO, and preview. Studio permissions, publish validations and editorial review must all cooperate; hiding controls alone is insufficient protection.

Schema coverage: Home maps to homePage; four standard pages map to standardPage; six existing service pages map to servicePage; shared contact/navigation/brand maps to siteSettings; future authentic work maps to project. Team data is embedded only where needed. No blog/review/customer/location schema is proposed.

## Contact architecture and integrations

### Enquiry contract

One shared accessible form posts to `/api/contact` over HTTPS. Prefer progressively enhanced native form submission with an HTML fallback/303 back to the quote anchor carrying only a status code, plus a small client enhancement for inline status. Do not place personal data in URLs or cache HTML form responses. Final exact progressive-enhancement mechanism is a Phase 7 implementation choice, with the same server contract.

| Field | Server validation |
| --- | --- |
| name | Required trimmed Unicode text, 1–100 characters; reject control characters, not legitimate names |
| email | Required valid email syntax ≤254 characters; no CR/LF; never used as sender identity |
| phone | Optional; 7–25 characters allowing international prefixes, spaces, parentheses/hyphens; don't assume every customer has an NZ mobile |
| address/suburb | Optional text ≤200; no request for full address when suburb suffices |
| service | Optional approved service enum plus Other; reject unknown enum values |
| message | Required trimmed text 10–4,000 characters; plain text, escaped in HTML email |
| system context | Server derives page/service context from allowlisted value; ignore arbitrary recipient/subject/from in visitor input. Body ≤16 KiB; no attachments |

Server sequence: reject oversized/unsupported requests → validate same-origin/allowed Origin (CSRF defence for browser requests, not bot protection) → honeypot/timing checks → durable rate limiting → parse/validate fields → construct safe email → send to configured recipient → return accepted/error status. Do not log message/email/phone/address. Client validation mirrors limits but cannot replace server validation.

JSON enhancement responses: 200 accepted by email provider; 422 field errors; 413 oversized; 415 unsupported content type; 429 with retry guidance; 502/503 temporary delivery/configuration failure. Use safe generic copy; server logs contain request correlation ID and provider outcome, not submitted PII/secrets. Cache-Control `no-store`. Client disables repeat submits; stable submission ID and provider idempotency prevent duplicate delivery after an ambiguous timeout where supported. If acceptance is unknown, offer safe retry/contact guidance rather than claiming delivered.

### Email, abuse protection and data handling

Use an approved transactional email service with HTTPS API, verified sender domain, delivery logs, bounce visibility and a documented retention policy. Provider choice, costs, region and data handling remain open; no account is provisioned. Use native server fetch if adequate rather than adding a large SDK. Sender and recipient are server environment configuration; Reply-To may be the validated visitor email. Escape content, forbid CR/LF header injection, never allow visitor-controlled destination or from-address. Configure SPF/DKIM and review DMARC with the domain owner before launch. A 200 API response means accepted, not proven inbox delivery; validate inbox receipt in an authorised test.

Spam prevention: hidden accessible-to-bots honeypot excluded from keyboard/assistive flow; signed form-issued timestamp with reasonable expiry (no brittle speed-only rejection); maximum body/field limits; route-specific durable rate limit proposed at 5 attempts per 10 minutes per trusted client IP plus a global abuse cap, tuned in testing. Prefer Vercel's persistent platform rate limiting when the selected plan can enforce this reliably; otherwise approve a minimal durable store-backed limiter before launch. **In-memory counters are inadequate across serverless instances.** Use only trusted platform client-IP headers; never retain raw IP beyond necessary enforcement. CAPTCHA is a later escalation if measured abuse warrants it, with accessible fallback. Availability/cost of the limiter is a release decision, not an assumed free capability.

No enquiry persistence in Sanity and no new business database by default. The email provider/inbox will retain data, so the owner must approve retention/access/deletion practices and privacy wording. No enquiry-to-marketing subscription. No auto-response by default to avoid spam amplification. Customer acknowledgement/retry behaviour must be tested on mobile and without client JavaScript.

### Analytics, consent and external resources

Audit identifies two GA4 IDs and GTM, but current ownership/accuracy is unknown. Proposed minimal measurement: one approved reporting path, page views plus `click_phone`, `click_email` and `enquiry_accepted`. Acceptance event fires only after server success, once per submission; no message/contact data in analytics, event labels or URLs. Confirm whether existing GA4 property/container should be retained; do not silently create accounts or duplicate tags.

Default to no optional analytics, marketing tags or embedded map until owner/privacy review confirms their use. If selected tracking requires consent, block loading until the appropriate choice, support withdrawal and test both choices; no claim that a particular legal consent rule applies without review. A clear privacy notice is required for the enquiry regardless. Prefer regional text/link to eagerly loaded third-party Maps. No review widget, CRM, booking or other integration is added by default.

### Environment contract

Names only; never put real secrets in documentation, public CMS fields or committed files.

| Variable | Visibility / purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public, canonical production origin; same production canonical basis on previews |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Public identifiers needed by embedded Studio; different approved environment datasets |
| `SANITY_API_VERSION` | Fixed tested date string, initially proposed `2026-11-26`; do not compute from current date automatically |
| `SANITY_API_READ_TOKEN` | Server-only Viewer token for published reads in private dataset |
| `SANITY_API_PREVIEW_TOKEN` | Server-only separate draft-read token; never browser-exposed |
| `SANITY_REVALIDATE_SECRET`, `SANITY_PREVIEW_SECRET` | Server-only signature/preview protection; separate per environment |
| `EMAIL_PROVIDER_API_KEY`, `EMAIL_FROM`, `EMAIL_TO` | Server-only email credentials and approved routing; previews use test inbox/disabled delivery |
| `FORM_SIGNING_SECRET` | Server-only timestamp/idempotency signing |
| `RATE_LIMIT_*` | Only if selected durable limiter needs credentials; document exact names at selection |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional approved single measurement ID; unset until tracking decision |
| `VERCEL_ENV` | Platform environment signal; production indexing also checks canonical host, not this flag alone |

Validate environment configuration at startup/build with clear server-only errors. Store secrets in approved local untracked env configuration and Vercel environment scopes only after authorisation. Protect previews from production email, write credentials and accidental dataset mutation. No CMS write token is needed by the website runtime; migration tokens, if later authorised, are short-lived and separately scoped.

## Security, performance and quality budgets

- Sanity: least-privilege editor roles, limited administrators, explicit CORS origins for Studio/approved preview, authenticated dataset access, no wildcard credentialed CORS. Take exports before migration; never bulk-delete or auto-publish production records. Approval notes do not contain unnecessary personal data.
- API: enforce body/method/type/Origin/field limits, safe text rendering, rate limiting, signature checks and timeouts. Forms/webhooks never return stack traces/secrets. Redirect sources/targets validated against loops/open redirects. Draft return URLs must be same-origin allowlisted paths.
- Headers: HTTPS/HSTS on production after confirming domain/subdomain readiness; `X-Content-Type-Options: nosniff`, appropriate Referrer-Policy and restrictive Permissions-Policy. Develop CSP in report-only, then enforce nonce/hash-based script policy with narrowly approved Sanity/image/email/analytics origins. No blanket `unsafe-eval`. Separate Studio needs and authorised draft iframe `frame-ancestors`; public pages normally forbid framing. Test rather than copying headers that break Next/Studio.
- Sanitise JSON-LD output safely (`<` escaping), external URLs and Portable Text; prohibit arbitrary HTML/embed/script fields. Do not display secret/environment details in errors or send them to analytics.

| Measure | Proposed release budget / verification |
| --- | --- |
| Field Core Web Vitals | 75th percentile LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 when sufficient field data exists; no current scores claimed |
| Lab readiness | Median of three representative mobile Lighthouse runs ≥90 Performance, no major CLS/LCP regression; lab results do not establish field INP |
| Public initial JS | ≤180 KiB gzip first-party on representative pages; Studio excluded and route-isolated |
| Initial CSS/fonts | CSS ≤40 KiB gzip; font subset ≤100 KiB transferred; one family |
| Images/page weight | Hero target ≤250 KiB mobile / ≤350 KiB desktop; initial mobile transfer ≤1 MiB excluding user-triggered gallery/media; responsive sizes mandatory |
| Decoration/motion | Combined decorative SVG ≤12 KiB gzip per page; no animation library/video by default; reduced-motion equivalent |
| Accessibility | WCAG 2.2 AA target, zero known serious/critical automated violations plus manual keyboard/screen-reader/contrast/zoom checks |
| Publishing | Approved content appears on next fresh request within 60 seconds under normal webhook operation; fallback and failure handling tested |
| Reliability | Every public route returns correct 200/redirect/404; failures don't send false enquiry success or expose drafts |

Test rich content, long names, missing photos, source outages, invalid requests, wrong/replayed webhook signatures, duplicate submissions and unpublish events when those features exist. Detailed cross-browser, deployment and rollback checks are maintained in [ROADMAP](ROADMAP.md). Phase 0 had no application to test; Phase 1 foundation checks are recorded separately, with full product checks still pending.

## Phase 4 implemented architecture

The subsequent authorised local homepage revision retains this architecture and all installed versions. `HomeContent` now includes structured images for the three service-detail topics and source-backed fact-icon names. The fixture image provenance allows `conceptual-service-image`, which never passes the `verified-project` filter. `QuoteForm` has a homepage-only compact variant with optional fields in native disclosure; Contact keeps the full layout. Homepage styles are scoped to `.home-page`, `.site-header--home` and the adjacent footer. No dependency, API, CMS connection or delivery integration was added. Root smooth-scroll metadata matches the existing CSS for Next route transitions.

`src/app/(website)/[slug]/page.tsx` statically generates the ten exact documented slugs using `generateStaticParams`. It awaits the Next 16 params promise, rejects unknown content with `notFound`, generates metadata from the same record and emits safely escaped WebPage/BreadcrumbList JSON-LD. A single segment is sufficient because every preserved URL is at the root; no catch-all path exposure or ten duplicate route wrappers are needed. Future nested paths or changed slugs require a documented migration, not an unchecked CMS fallback.

`src/lib/content/inner-pages.ts` owns typed page introductions, SEO, source URLs, capability topics/anchors, images/provenance/captions, related links and CTA copy. `components/inner/inner-page.tsx` composes semantic server-rendered roles with constrained page-specific arrangements: service index, split domestic/bathroom introduction, broad workmanship band, gas editorial detail, About story, conditional Gallery and Contact. Editors will manage structured content rather than arbitrary layout/CSS. No remote read, schema, GROQ or Sanity package is present.

All shared tokens/font/header/footer/breadcrumbs/buttons/form controls are reused. The header now marks the current service in its disclosure; the footer links to Contact’s real privacy anchor. Contact reuses the homepage quotation UI, with unchanged server-disabled/no-JavaScript fallback and explicitly unsent local validation. Editing after a valid check removes stale feedback while retaining values. Service-specific action labels reach the shared `/contact-us/#quote`; service selection is manual in this preview. Any contextual preselection and final submission contract can be resolved with Phase 7 rather than introducing query-driven server rendering now.

Two already inventoried website photographs were inspected and copied locally for repair/installation illustration; licence ownership still requires evidence before production. No editorial-only gas photo, cartoon staff image or fabricated project was added. Gas uses the shared flame SVG; About uses a labelled installation detail; Gallery renders only approved verified-project records and currently shows the documented empty state. No lightbox or extra client dependency is justified while there are no work photographs.

All original local noindex protections remain. Per-page social tags use the original logo with a summary card, avoiding an unverified work photograph; the small original is not a final landscape social-image design. Phase 8 and owner media approval must resolve production social preview quality, sitemap/indexing, aliases and legacy redirects. Executed Phase 4 checks and limits are in ROADMAP.
