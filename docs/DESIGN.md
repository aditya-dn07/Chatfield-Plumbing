# Design System and UI/UX Specification

Latest footer bottom shows only copyright and Digital Neighbour credit: two columns on desktop/tablet, stacked on mobile. Enquiry privacy and Photography credits are removed from the footer. The existing image-source disclosure is now in Contact's privacy area, using readable blue controls on white; authors/licences/source links are unchanged. Prior footer-credit placements below are historical.

Latest refinement removes the footer-brand “Request a quote” button, leaving its white logo and short description. Main/footer navigation, contact details, credits and header/page quote actions are retained. No replacement CTA or extra spacer is introduced.

Latest footer preference removes the “Explore all services” expandable row and directory entirely. The five main columns now lead directly into the existing copyright/privacy/marketing area, retaining equal vertical padding, responsive layout, white logo, blue accents and credits. Header dropdowns retain the full service list. This supersedes the directory description below.

Current footer reuses the approved blue surface, white SVG logo, subtle water/pipe/bubble accents and equal vertical padding. Desktop has five balanced columns: brand, Explore, Services, Useful links, Get in touch. The four service categories match the header; Useful links mirrors More. A native collapsed “Explore all services” row reveals the complete grouped subject list without making the default footer excessively long. Tablet uses three columns; mobile stacks brand/contact and places Useful links across the full width in two columns. Link hover remains bold white, without underline/background fill; white keyboard focus outlines ensure contrast on blue. Quote arrow removed. Existing 18px footer headings, contact details, privacy, photography attribution and arrow-free Digital Neighbour credit remain.

Latest requested menu refinement: text-link hover and active use identical brand blue (#025abb), with transparent backgrounds and no underlines. Horizontal arrows are removed from all submenu entries, mobile overview links and the panel quote action; disclosure chevrons remain. Desktop panel maximum is reduced from 70rem/1120px to 55rem/880px, with 1.75rem padding, 1rem lower corners and a restrained shadow. Main-nav gap increases from .65rem to clamp(1rem,1.45vw,1.5rem), measuring 20.88px at 1440px. Keyboard focus outlines and existing filled quote/call button treatment remain. All 37 entries, enquiry hints and destinations are unchanged.

Latest header follows the extracted reference hierarchy using the existing logo, white/blue foundation and button/type tokens. Grouped desktop overlay panels have blue group labels, text-only links and a quote footer; no photo/icon library is added. Primary categories keep independent overview links and labelled disclosure controls. Mobile has exclusive grouped disclosures, Contact and quote actions. Menus stay within viewport bounds, scroll internally and preserve the hero's document position. The wider navigation switches to mobile below 1280px. Other page designs and footer composition are retained.

Latest speed tuning retains the current composition, typeface, spacing, curved hero/photo crops, preferred header logo, white footer logo and subtle element positions/brightness. Static repeated decorations now load from identical SVG files; responsive photographs keep their dimensions/crops and quality setting, with browser-negotiated AVIF/WebP delivery. Off-screen rendering is deferred without removing content. Visible section viewport captures and paired format comparison are under `.cache/qa/performance/`; full-page captures may show deferred off-screen placeholders. No new visual system or creative asset revision was introduced.

Latest media optimisation preserves the approved visual design: seven photographs keep their original pixel dimensions, aspect ratios, alt text, object positions and crops, with high-quality WebP source encoding selected by luminance-error checks and before/after visual review. Lossy photos are visually equivalent at reviewed display sizes, not claimed byte/pixel-identical. The blue-backed header logo keeps its original composition/colour; it is downsampled proportionally from 1860 × 846 to 620 × 282 (above 3× the maximum 196px CSS width) and losslessly WebP-encoded. Its decoded pixels match the resized reference exactly. Header CSS size and aspect ratio remain unchanged. White footer logo and all water/pipe/bubble icons remain vector. Original images are archived under `references/original-media/`; earlier PNG/JPG display references below are historical.

## Current matching inner-page system, 27 November 2026

The latest instruction applies the current homepage design to all ten established inner pages, superseding previous homepage-only decoration limits and older card-heavy inner styling. Every page now shares the homepage header proportions, native blue-backed logo, 10px label gap, blue line icons, pale-blue introduction, rounded photography where relevant, and a light water separator. The header remains current-route aware with the same hover/keyboard/mobile navigation. Visible H1 copy and all retained paths are unchanged.

Services has six pale directory cards with subtle water rims, consistent action treatment and retained system anchors. Residential, commercial, bathrooms, maintenance and new builds place their existing relevant photographs in split introductions; content follows in open two-column detail rows with restrained rules rather than repeated boxed cards. Gas uses its flame motif and open hot-water/appliance details. About has a pipe-accent introduction, static image/story split and the existing credited Wellington photograph. Gallery retains its honest empty state in an open editorial layout; no fabricated project imagery. Contact uses the same compact local-only quote panel as Home and preserves its privacy content. Related-service controls and final CTAs reuse homepage buttons, pale backgrounds, icons and subtle bubbles. A pale wave/tap boundary joins the shared footer without the earlier blue trough patch.

Photo captions under these illustrations are removed to follow the clean homepage treatment; existing alt text/provenance and footer attribution remain. Existing low-resolution fixture imagery is retained rather than invented/upscaled into a claimed project; replacement rights/quality remain a pre-launch media decision. Mobile stacks split layouts and detail rows, simplifies edge decoration and retains readable actions. Original source content and homepage composition are preserved.

## Current document-based homepage, 27 November 2026

Latest homepage detail: the straight diagonal between hero copy and photography is now a gentle cubic curve, with the existing thin pale inset edge retained. Normalized SVG clip paths scale with the image at tablet/desktop widths; mobile retains its unclipped stacked photograph. No copy, image source, controls, wave or inner-page layout changed.

Latest preference restores the original supplied high-resolution blue-background header logo; footer retains the white filled transparent variant. Footer column headings increase from 14 to 18px at all breakpoints. Remove the homepage's specialist/repair explanatory image captions and the standalone Wellington caption for a cleaner layout, preserving useful alt text. Wellington title, author, licence links and crop notice move to footer Photography credits. Images remain illustrations/location context; no staff/project claim is introduced. This supersedes earlier header-outline and beside-image credit notes.

Latest explicit logo instruction replaces the blue-backed image in visible header/footer placements with transparent SVG variants. Header: original emblem contours outlined in brand blue, blue filled wordmark for readability at navigation size, no coloured rectangle behind it. Footer: original white filled emblem and wordmark with transparent negative space, so no blue image panel appears against the footer. Both retain the supplied source's exact lettering, emblem composition, viewBox and intrinsic ratio. Older unmodified-display notes are historical; original assets remain retained.

Latest clarification makes footer padding equal: desktop/tablet 40px top and bottom with a matching 40px main-grid-to-divider gap; mobile 32px top/bottom and divider gap. Footer separator SVG now ends above the blue footer surface instead of extending into it, removing the dark-blue patch visible through the wave trough. Pale wave artwork, footer background accents and bold non-underlined link states remain unchanged. This supersedes the unequal padding values below.

Latest footer refinement reduces desktop top/bottom padding to 40/28px and mobile to 32/24px; the lower divider uses a 32px upper gap and 20px inner padding. All footer links and photography disclosure use bold white text with no underline on hover or keyboard focus; focus outlines remain. Existing content, backgrounds and destinations are unchanged.

Latest edge refinements: Why Choose Us ribbon now fades into the background at its inward end rather than stopping at a hard rectangular SVG edge. The Service Areas photo returns to an ordinary 24px rounded rectangle with no polygon clip, while retaining its shorter height and water overlay. This supersedes the diagonal-crop notes below. The marketing credit loses its visible arrow but retains its accessible new-tab notice and actual new-tab behaviour. Shared footer now has quiet water, bubble and pipe background accents, clipped within an inert background layer behind all content; their low opacity preserves the approved subtle intensity. Footer wave extends beyond both sides so it has no visible interior cut-off.

Latest user clarification supersedes the increased brightness described below: keep the current reference placements, circular Process arrangement, diagonal area crop and footer tap, but reduce water/pipe/bubble intensity to the earlier subtle appearance. Specialist pipe opacity is .4; service rims .6, reasons wave .45 and FAQ wave .4, with quieter mobile values. Process rail/collars return to pale blue while retaining the approved branch geometry.

Footer is now one complete shared component on all existing pages: four desktop columns for brand/quote, Explore, services and contacts; two columns at tablet sizes; brand/contact span the mobile grid with navigation/service lists side by side. A divided lower row carries copyright, enquiry privacy and the user-requested “Digital Marketing By Digital Neighbour” external credit. Photography attribution remains an accessible native disclosure beneath. White text and visible focus stay readable against brand blue. The supplied logo and business contact values are preserved.

Reference correction after user feedback: the initial faint/flat details were insufficient. Current ribbons have stronger cyan edges, layered white highlights and translucent fill; pipes have visible collars and material highlights; bubbles have glossy radial edges. The specialist boundary, service-card rims, top-right reasons sweep and bottom-left FAQ sweep are larger and placed closer to the supplied composition. Process now uses circular chat/clipboard/tools nodes fed by a side-branch pipe rather than inline square water/flame nodes. Area photography has a diagonal lower-right crop with a water edge. A separate tap-shaped footer illustration spills across the water boundary, replacing the cropped elbow pipe. Responsive reductions still protect text; none of the business copy or interactions changed. Current images are `reference-closer-*` under `.cache/qa/`; earlier captures are historical.

The latest visual reference is retained at `references/homepage-section-elements.png`. Its decorative language is now applied to Home: nine blue line icons beside section labels; a pipe at the specialist section edge and a low water boundary; water rims on four service cards; bubbles beside the repair, reasons and FAQ sections; a restrained wave along the area photograph with pin markers in the location chips; a fine Wellington underline; and a footer-boundary pipe. Existing hero/footer waves and Process pipe illustration remain. No reference business wording replaces the selected DOCX copy. These code-native SVG accents are static, aria-hidden, unfocusable and pointer-transparent, isolated behind content and clipped at section boundaries. Mobile hides the specialist pipe and secondary left FAQ bubbles, reduces other edge accents and keeps label sizes consistent. Forced-colour mode suppresses purely decorative backgrounds.

Latest superseding request: use the exact supplied high-resolution logo (`/brand/chatfield-logo-supplied.png`, 1860 × 846), retaining its blue background, emblem and wordmark without tracing or recolouring. Header/footer use its native aspect ratio. The earlier SVG recovery is retained but no longer displayed. Our Process now uses an asymmetric two-column layout: left heading and a small static faucet/valve illustration with water/gas details; right three editorial steps joined by a restrained vertical pipe with collar details and water/flame/tools nodes. Mobile stacks the introduction above the steps. Decoration is hidden from accessibility APIs, with no movement or new service claims; all process copy remains unchanged. This supersedes the horizontal-circle timeline described below.

Latest user refinements supersede the initial boxed Process steps: an open horizontal timeline with blue numbered circles becomes a vertical timeline on mobile. FAQ details share the `homepage-common-questions` name so opening one closes the previous answer without added JavaScript. All start closed. Service Areas uses a 1.8 landscape crop capped at 21rem desktop and 17rem mobile, instead of the previous near-square photo. At 1440px the measured photo height is 336px; at 390px it is 186px.

The user explicitly approved recreating the blurred logo. A local SVG recovers/simplifies the retained white emblem and recreates the wordmark as crisp vector text on the same blue foundation, keeping the original composition. Shared header/footer now use this asset; the original 196 × 98 PNG and reference remain byte-identical. This is a recovery from the small original, not a newly verified master logo. No new photography was needed: the fixture hero supports plumbing, fitting/repair details support service copy, and the credited Wellington harbour supports the coverage section.

The user's attached Word content supersedes earlier homepage section compositions below. Current flow: Hero → Local Specialists → Our Services → Common Problems → Our Process → Why Choose Us → Service Areas → Common Questions → Get Started. Four service cards replace the six-item home directory; three numbered process steps, four open editorial reasons and five native FAQ disclosures give the longer copy clear reading structure. Previous photo-topic and expandable capability sections no longer render on Home; detailed service content remains on existing inner pages.

Retain the same original logo, Manrope, blue/white tokens, tap hero/water boundary, 10px label-to-heading gap, heading/description spacing and filled/outlined 50px buttons without hover underlines. Alternate split photographs, restrained cards and open text rather than boxing every section. FAQ answers expand in normal flow. Existing fitting/repair photographs are service illustrations, not staff portraits or project evidence; the harbour credit stays visible. Mobile puts copy before split images and stacks service/process/reason layouts. All ten inner pages retain their current design and content.

Status: Phases 2–4 shared system, homepage and all ten inner pages implemented and locally reviewed, 26 November 2026. Primary direction: [supplied homepage](../references/homepage-design.png). Original identity: [live logo](../references/logo.png). Business content and asset provenance must follow [CONTENT-MIGRATION](CONTENT-MIGRATION.md); functional requirements follow [PRD](PRD.md).

## Phase 2 implementation record

The incoming checkout contained Phase 1 only. The user explicitly authorised completing all Phase 2 work here, testing it, and then continuing automatically to Phase 3. The existing proposed system below was implemented without changing the Next.js architecture or adding runtime dependencies.

- Original unmodified 196 × 98 logo, matching blue brand zone, all palette tokens, rem spacing scale, container/reading widths, 12/8/4-column grid utilities, breakpoints and self-hosted Manrope Latin variable font (24,836 bytes; OFL licence retained).
- Shared primary/secondary links and native buttons including disabled/pending states; text links; semantic section headings; breadcrumbs; persistent form labels, controls, validation errors and pending/success/error/notice feedback.
- Header with independent Services overview/disclosure, native mobile navigation and service disclosure, outside-click/Escape dismissal and focus return. Footer contains sourced contacts, approved-path links and restrained photography credits. No unverified mobile, 24/7 promise, staff portrait or qualification badge.
- Shared static SVG water boundary, six custom service icons, drainage pattern and labelled hot/cold markers. Only appropriate elements are used on the homepage; the full set is visible in the development-only `/design-preview/` review route.
- Responsive controls and layouts, visible focus, forced-colour fallback, reduced-motion CSS disabling movement/transitions, explicit image dimensions and native no-JavaScript disclosures. The preview form stays disabled before hydration and does not send/store enquiries.

Executed Phase 2 checks: lint, strict TypeScript, eight validation tests and production build passed. Browser review at 320/390/768/1280 found no horizontal overflow; fields and original logo fitted. Desktop/nested-mobile disclosure, Escape/focus return, required-field feedback, error summary focus and valid local-only notice passed. Browser logs had no errors/warnings in that flow. Pending/success/error visual examples are clearly labelled examples in the development preview; no production submission is claimed. Full screen-reader certification and OS-level reduced-motion emulation remain later/manual QA limits. Production exclusion of the preview is checked separately during the final build smoke test.

## Phase 3 implemented homepage

**Current homepage revision:** the later user instruction authorises closer visual alignment with the supplied reference. The revision record below supersedes the original Phase 3 composition where noted, while preserving the Phase 2 recovery history and all Phase 4 inner pages.

The following is the local implementation record, not final owner approval of business claims or media rights. The approved concept remains the primary direction; source-specific changes preserve truthful content.

| Section | Implemented composition and reference interpretation |
| --- | --- |
| Header | Original white-on-blue logo at its native proportions, white navigation area, independent Services overview/disclosure and sourced office call action. The mockup's recoloured logo and conflicting mobile are not used |
| Hero | Navy H1, two clear actions, pale-blue split field and large chrome-tap photograph with asymmetric curved boundary. Static SVG flow joins the white service section without overlapping copy/buttons. A licensed real photograph replaces the generated concept |
| Services | Open six-icon row, fine desktop separators and clear underlines; New Builds/Light Commercial secondary links preserve breadth. Six columns desktop, three tablet/375px+, two at 320px |
| About and trust | Existing-site installation detail on the left and two short sourced story paragraphs on the right; three plain-text differentiators beneath. Mobile copy precedes the photograph. The pictured hands are not identified as Richard |
| Workmanship detail | Pale editorial band with three concise topics and a small chrome-fixture portrait. This preserves appliance, hot-water and drainage details from the old homepage; it is not extra filler or a repeated card grid |
| Recent Work | Component and typed data are implemented; only explicitly approved `verified-project` entries render. Empty current data removes the entire section and closes spacing. No stock/generated photo is labelled company work |
| Wellington | Licensed Ulrich Lange panorama with visible attribution, date, licence and crop notice; regional text alongside a curved photo edge. No invented towns, map pins or office address |
| Quote | Contact/copy and pale form panel split on desktop; intentionally stacked at tablet, with two-column field rows, then single-column fields on mobile. Persistent labels and local-only notices are readable |
| Footer | Original logo, solid sampled brand blue, concise navigation/services/contact groups and collapsible photo credits. Future privacy content belongs to Contact in Phase 4/7; no unapproved legal copy/link was fabricated |

Typography uses local Manrope, navy headings and 16–17px body copy. Industry detail is limited to the lower water boundary, six service line icons, restrained fixture ripple and fluid image boundaries. No animation library, scroll reveal, particle effect, gradient hero or repeating card shell was added. Static water is intentional; the page remains complete with motion off. Hover transitions are short and CSS-only, with equivalent focus states.

Second visual review followed the ripple-overflow correction and tablet quote-layout refinement. The final production build was reviewed at all eight requested widths; desktop 1440, tablet 768 and mobile 390 full-page captures are linked in ROADMAP. At 320px the actions and two-column service grid remain usable. Mobile keeps content before imagery, removes separators and simplifies image shapes. No horizontal overflow remained.

Asset limitations: the 196px original logo and existing service imagery have finite resolution; owner portrait and genuine projects remain missing. Existing-site photo rights still require evidence before production. These are explicit review/launch limits, not fabricated replacements or claims of final design approval.

## Direction and reference interpretation

### Purposeful imagery and contextual icons

Following the user's instruction to use images/icons where needed, Services now has a split introduction using the existing licensed illustrative tap photograph. About's regional band reuses the licensed Wellington panorama, with visible source/date/licence/crop attribution. These complement the existing service imagery without creating a team or project claim.

The shared SVG family now includes building, plan and roof/drainage details. Commercial and New Builds directory cards have distinct meaningful icons; Services' four system topics and the Gasfitting hot-water/appliance topics use small contextual line icons. Clock and location icons clarify hours/coverage in the shared quote area. Icons remain decorative to assistive technology and accompany visible text. Other sections retain their existing photos rather than accumulating unrelated decoration; Gallery remains a truthful empty state. No new raster asset, package or visual system was needed.

### Homepage system extended to all ten inner pages

The latest user request authorises the visual update of Services, Residential, Commercial, Bathroom Renovations, Maintenance, New Builds, Gasfitting, Gallery, About and Contact. This supersedes the earlier homepage-only styling boundary while retaining the phase and production restrictions.

Shared root tokens now own section-heading size, pale card surface and restrained shadow; Home aliases the same values without changing its design. Inner pages use the same 13px labels with 10px heading gap, navy/blue display hierarchy, 16px/1.6 descriptions, rounded photos and 50px filled/outlined CTA system. Header dimensions, logo treatment and desktop/mobile navigation are aligned with Home. Footer keeps its original blue branding and all service/contact links rather than losing useful navigation to match a shorter visual footprint.

| Page | Updated composition |
| --- | --- |
| Services | Pale introductory band with primary/secondary actions; six linked icon cards; system jump controls; retained Plumbing/Drainage/Hot Water/Spouting editorial bands |
| Residential | Split fixture introduction; readable two-column topic cards; exterior-water topic spans the row; hot/cold markers retained |
| Commercial | Pale introduction; wide rounded installation image; four detailed capability cards and related actions |
| Bathroom Renovations | Split fixture introduction; full-width rounded topic panels with heading/copy columns, stacking on mobile |
| Maintenance | Sourced call/hours-first introduction; rounded repair image; four detail cards; no emergency claim |
| New Builds | Pale introduction; rounded installation image; two detail cards and a wider planning/coordination panel |
| Gasfitting | Blue-accent heading with the existing flame outline; three broad topic panels; no new gas photograph or certification claim |
| Gallery | Introductory quote/services actions and a rounded truthful no-project-photographs state; no fabricated gallery |
| About | Blue-accent introduction and story anchor; rounded workmanship image beside the existing story; regional band and related services |
| Contact | Call/email actions; same compact local-only quote panel as Home; all optional fields and privacy content retained |

All topic bodies, meaningful lists, image captions and source records remain available. Both typed content files are unchanged. Card headings use a smaller content level than full section headings to preserve hierarchy and readable wrapping. No extra client component, visual framework or runtime dependency was introduced.

### Consistent action buttons and hover treatment

Homepage primary/secondary CTAs now share 50px minimum height, 12.8px × 25.6px padding, 10px radius, 15px/750 text and 1.3 leading. About and Wellington actions use the actual shared ButtonLink variants rather than custom button-like text-link overrides. The desktop call action matches; its mobile icon-only control retains the existing 44px target. Responsive hero padding may compact for narrow screens. Button hover/active/focus-visible states never underline; hover uses the existing colour/background treatments, and keyboard focus outlines remain. Capability text actions keep their lower-emphasis appearance and use colour without hover underlining.

### Typography consistency and hover navigation polish

All homepage section H2s now share a single responsive size (`clamp(1.875rem, 2.65vw, 2.5rem)`), 750 weight, 1.15 line height and consistent tracking. Section labels use 13px/1.4 with .625rem (10px) bottom spacing after the latest spacing refinement; section descriptions use 16px/1.6. About, Wellington, Quote and overview sections no longer use competing section-title sizes or description line heights. Hero H1 retains its distinct hierarchy; photo/capability card titles share the 18px/1.35 level. Copy, section composition and inner-page typography remain unchanged.

Shared desktop navbar links now use colour/underline feedback without a hover border or background box. Keyboard focus outlines remain. Services opens on mouse entry for fine hover pointers, closes on departure unless keyboard focus is inside, and closes when focus leaves the group. An invisible half-rem bridge joins the trigger and menu so the pointer can cross the visual gap. Native click/Enter, Escape with focus return, outside dismissal, separate Services overview navigation and touch/mobile disclosures remain available. No additional dependency is introduced.

### Homepage action buttons and expanded service layout correction

The latest targeted request makes New Builds a filled primary button and Light Commercial an outlined secondary button beneath Our Services. “Explore all services” beside the photographic section is now an outlined button. Destinations and copy are unchanged.

Capability cards now use wrapping flex rows with equal-height collapsed cards and bottom-aligned detail controls. An opened service occupies the full row, providing readable paragraph/list width; remaining cards share their row without an empty fourth-column gap. Two-column lists simplify to one column on mobile. Maintenance's opened native disclosure spans its complete card instead of staying trapped in the right-hand grid column. A separator and blue border identify the expanded state; closing restores the compact layout. Summaries now include service-specific accessible names. All content, native keyboard/no-JavaScript behaviour and inner pages are retained.

### Latest attached card-based UI reference — current implementation

The user's subsequent “create a same type ui” request supplies a new composition with centred service cards, rounded About photography, pale blue surfaces and restrained card shadows. This explicit visual direction supersedes the earlier homepage preference for open, unboxed rows and the two-column full-description layout. Existing inner pages and the original brand system remain unchanged.

Home now uses blue Wellington emphasis within the H1, three source-backed facts below the hero actions, six service cards with visible descriptions and circular directional link cues, a rounded workmanship photograph beside the About story, three linked photo cards with descriptions, the Wellington band, four capability cards and a separate maintenance row. There are no nonfunctional carousel controls: all three images are visible and their links navigate directly to the appropriate retained service routes. The original logo and existing illustrative photographs are retained; the reference's branded worker is not recreated as a business fact.

All five capability groups and complete meaningful lists remain server-rendered on Home within keyboard-operable native `details` elements, labelled “View full service details”. Summaries repeat the existing typed overview descriptions. This compact presentation supersedes the preceding decision to keep all service paragraphs permanently expanded. It requires no new client component or dependency and remains operable without JavaScript. Four/two/one capability columns and six/three/two overview columns adapt across desktop/tablet/mobile. The mobile hero stacks text/facts before the image, with the inherited image margin explicitly removed to prevent overflow.

The compact quote form keeps persistent labels, optional phone/address/service fields and honest local-validation wording. It does not adopt the mockup's submission wording because email delivery remains unauthorised and unimplemented. Homepage copy data is byte-identical to the preceding version. Final screenshots and observed checks are recorded in ROADMAP.

### Subsequent same-content visual redesign, 27 November

This refinement supersedes the follow-up's five full-width service rows, without changing any typed homepage copy. Desktop now follows the reference sequence of header, diagonal fixture hero/water boundary, six-service overview, asymmetric About, three service photographs, and Wellington panorama. Full capability copy follows the panorama in an open two-column editorial grid before the quote panel. Plumbing spans the height of Drainage/Gasfitting; Maintenance and Hot Water finish the grid. Mobile returns to the original linear reading order with all content visible. No disclosure hides service descriptions.

Homepage navigation now has a plain active underline rather than a bordered selected tab. The original 196 × 98 logo displays at native desktop size within a 120px header. Hero type uses a tighter line height; the image begins on a blue diagonal at approximately the reference's split. About photography has a sloped outer edge and aligns with the copy at the top. Service and photo-strip spacing is tighter; the Wellington image/text ratio is 62/38. Header and text/photo changes are scoped to Home, retaining the established system and inner pages. Photos remain illustrative; the concept's person, van branding and project claims are not copied.

### 27 November homepage content follow-up

The supplied reference continues to govern the diagonal tap hero, water transition, open six-service row, asymmetric About, illustrative three-photo service row, Wellington strip and compact quote panel. Homepage text links are now visually underlined links; inner-page controls are unchanged. Eyebrow rules and service underlines reinforce the reference rhythm. Original white-on-blue logo and factual imagery exceptions remain intact.

At the user's explicit request, the live homepage was rechecked and five visible, open editorial rows were added between the service photographs and Wellington strip: Plumbing, Drainage, Gasfitting, Repairs and Maintenance, and Hot Water Systems. Each has source-based descriptive copy, the complete meaningful source capability list where present, and a retained inner-page link. Desktop uses a narrow heading/link column and wider text/list column; mobile stacks both. This intentionally makes Home longer than the conceptual reference to retain content on the homepage itself. No accordion hides this content. Founder/owner story and the free-quote invitation were also restored from the source, with the existing review exclusions documented in CONTENT-MIGRATION.

Retain the reference's confident navy headings, blue/white balance, split tap-image hero, gentle water transition, open service row, asymmetric about composition, restrained work imagery, Wellington panorama and clear enquiry area. Improve the reading rhythm and give long service content proper inner-page space. Use roughly 80% clean composition and 20% industry detail as a judgement guide, not a decoration quota.

Do not copy the generated owner, van branding, project names, contact email or photography as business evidence. The mockup's logo rendering is not the recovered original. Its arrows, thin labels and compact fields are optional design ideas, not requirements. CTAs need clear labels without decorative arrow icons. Avoid a sequence of identical cards, ornamental pipe systems, glossy 3D water assets, heavy gradients or repeated shadows.

## Brand assets and proposed tokens

### Original versus proposed values

Verified original: a 196 × 98 PNG containing a white house/tool/tap symbol and white wordmark on blue. The sampled corner pixel is **#025ABB**. No official brand manual, font, vector logo or alternative lockup was supplied. The wordmark must stay intact, in its original proportions and colours. Place the original on matching blue so its rectangle feels intentional; never fake a blue-on-white mark with filters or tracing. Request an approved vector/high-resolution version, including a white-background variant if available.

All other values below are **proposed UI tokens**, not historical brand facts.

| Token | Value | Use |
| --- | --- | --- |
| `brand` | `#025ABB` | Main actions, brand panel, links, footer foundation |
| `brand-hover` | `#034B9A` | Hover/pressed action state |
| `ink` | `#071B3D` | Headings and strong text |
| `text` | `#34445C` | Body copy on white/pale backgrounds |
| `muted` | `#526079` | Supporting copy; never faint critical text |
| `white` | `#FFFFFF` | Main canvas and text on brand blue |
| `water-wash` | `#F1F7FD` | Limited section backgrounds and form area |
| `water-detail` | `#87C7EF` | Decorative ripples/lines only, not body text |
| `line` | `#CFDCEC` | Quiet separators; not the sole input boundary |
| `control-border` | `#74849B` | Form boundaries where needed for contrast |
| `error` | `#B42318` | Errors with text/icon explanation |
| `success` | `#166534` | Confirmations with explicit status text |
| `heat` | `#BD481E` | Tiny hot-water cue only; never recolour the brand |

White on brand blue and ink on white are intended high-contrast pairings. Verify computed contrast in implementation: at least 4.5:1 body text, 3:1 large text and essential UI boundaries. Colour never carries meaning alone. Distinguish hot/cold with words or symbols as well as hue. Do not add an automatic dark theme in this scope.

### Typography and hierarchy

Proposed family: self-hosted **Manrope** variable, weights 400–750, with system sans fallback; validate licence and font loading before implementation. It approximates the reference's rounded but professional character without modifying the logo. One family is sufficient. Use `next/font` or equivalent local hosting, Latin subset and swap/fallback metrics; no runtime Google Fonts request is needed.

| Role | Desktop / mobile | Rhythm |
| --- | --- | --- |
| Hero H1 | 56–64 / 36–40 px, responsive clamp | 1.05–1.12 line height; 3–4 purposeful lines, no forced desktop breaks on mobile |
| Inner H1 | 44–52 / 32–36 px | 1.12; page-specific wording |
| H2 | 32–40 / 27–30 px | 1.15–1.25; section topic |
| H3 | 22–26 / 21–24 px | 1.25–1.35; subsections |
| Body/lead | 17–18 / 16–18 px | 1.55–1.7; 60–72 characters maximum per line |
| Label/button/nav | 14–16 px | Medium/semibold; clear at zoom |
| Eyebrow | 12–13 px | Secondary only; moderate tracking, no critical information |

One H1 per page. Follow H1 → H2 → H3 without using levels to change font size. Style non-heading labels separately. Avoid all-caps paragraphs, tiny service names and light grey body text.

### Grid, spacing and responsive tokens

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120 px; express in rem. Desktop section padding 80–112 px, tablet 64–80, mobile 48–64; don't compress to match the tall reference image exactly.
- Main maximum container 1200 px; wide photography 1440 px or full bleed. Reading column 680–720 px. Side gutters: 16 px below 640, 24 px from 640, 32 px from 1024, 48 px on wide screens.
- Twelve-column desktop grid, eight-column tablet and four-column mobile; gaps 24–32 / 24 / 16 px. Layout content order must match DOM order where possible.
- Breakpoints: small 640, medium 768, large 1024, wide 1280, extra-wide 1536 px. These are proposed content breakpoints, not device detection. Move the header to mobile navigation below 1024 or earlier if labels/logo collide.
- Validate at 320, 390, 768, 1024, 1280 and 1440 px, plus 200% text zoom and 400% reflow. No fixed-height text containers.

### Shared controls and imagery

| Element | Specification |
| --- | --- |
| Logo/header | Desktop original approximately 196 × 98 within an intentional blue brand zone and 112–120 px header. Mobile approximately 156–176 × 78–88 with accessible brand link; final size depends on readable approved master. No distortion/upscaled low-resolution raster |
| Buttons | Solid brand primary, blue outline/text secondary; minimum 44 px height, typically 48–52; 16–24 px horizontal padding; radius 8–12; 16 px semibold. Avoid pill shapes everywhere |
| Links | Underline within prose; navigation active state adds underline and `aria-current`; hover colour alone is insufficient |
| Forms | Visible persistent label, 48 px input height, textarea at least 128 px; radius 6–8, 1 px contrast-tested boundary; helper/error below field. Never use placeholders as the only labels |
| Focus | Visible 3 px ring with offset; choose a contrasting inner/outer treatment on white and blue; never remove native focus without replacement |
| Icons | Small consistent 1.5–2 px stroke SVG family, usually 20–24 px; service illustrations at 36–44 px only if they improve recognition. Avoid icon badges for every paragraph |
| Photos | Authentic company work/team preferred. Natural light, honest materials, fixture details and tidy workmanship. No fake uniform/logo overlays, fabricated before/after or stock person presented as Richard |
| Crops | Hero 4:3/landscape subject crop; service 4:3 or 3:2; work tiles 4:3; owner portrait 4:5; area panorama about 3:1. Store focal points and render responsive `sizes` |
| Radius/shadow | Normal photo corners 12–20 px. One large curved/asymmetric boundary may identify a hero/about composition. No shadow on ordinary sections; at most a subtle overlay-menu shadow |
| Separators | Whitespace first; fine line only to clarify navigation/group boundaries. Avoid enclosing every block |

## Industry-specific creative direction

| Motif | Purpose and placement | Limits/fallback |
| --- | --- | --- |
| Water flow/ripple | One static shallow SVG wave beneath homepage hero; optional quieter curve before footer | Keep outside text/actions, maximum two significant water transitions per page; no video or continuous undulation |
| Curved image boundary | Flow-shaped hero/photo edge and one about/area crop | Preserve subject and stable layout; use simple rectangle on narrow screens or unsupported masks |
| Plumbing fixtures/materials | Real taps, cylinders, clean pipe connections and workmanship details | Photography must clarify actual service; no ornate pipe-network page background |
| Drainage pattern | Small low-contrast perforation/parallel-line detail near drainage hub section | Decorative, `aria-hidden`, limited area; avoid moiré, text overlap and animated grids |
| Gas flame | A single simple blue line illustration on gasfitting introduction | No fire animation, safety implication, fake certification icon or red/orange hero palette |
| Hot/cold markers | Small labelled paired cues next to hot-water service details | Use only when explaining an actual system; not as unexplained coloured dots |
| Technical illustration | Optional simple labelled drain/cylinder schematic if it helps approved content | Client-reviewed accuracy; no invented compliance diagram or decorative engineering complexity |

Static CSS/SVG is sufficient. Default hover/focus transitions 150–200 ms; optional one-time reveal 200–350 ms, opacity and no more than 8 px translation. No scroll-jacking, parallax, looping bubbles or animation dependency for visibility. `prefers-reduced-motion` removes movement/smooth scrolling; all information is immediately available. Motion/GSAP needs a documented purpose and budget approval.

## Homepage specification

### 1. Header and navigation

White navigation band with intentional matching-blue logo zone; visible phone button and balanced spacing. Navigation order follows PRD. Services has a real overview link and independent disclosure control; focus/keyboard and click open it, Escape closes it, focus returns to trigger. On mobile a full-width panel opens below header, contains all page links and does not trap content behind a fixed overlay. If implemented as a modal, use proper focus trap/inert background. No booking/emergency claim in the header without approval.

### 2. Hero

Desktop approximately 48/52 text/photo split, text vertically centred with an upper regional/history eyebrow only after fact approval. Proposed H1: plumbing, drainage and gasfitting in Wellington; lead describes residential/light-commercial scope. Two actions: Request a quote and Explore services. Use a real fixture/work image in a broad curved or diagonal crop echoing the reference. One quiet water transition connects to the service section. Hero height follows content, roughly 520–640 px excluding header.

Mobile: text, actions, then image; H1 readable in 3–5 lines, image about 240–320 px tall without pushing phone access away. Remove diagonal edge if it compromises crop; shallow static wave only. No carousel, text burned into images or generated project attribution. Without approved hero photography, use a restrained brand/fixture illustration expressly treated as illustration; do not fake a company installation.

### 3. Services overview

An open two-column heading/introduction above six text-led destinations: plumbing → Residential, drainage → service-hub anchor, gasfitting → Gasfitting, hot water → hub anchor, maintenance → Maintenance, bathrooms → Bathrooms. Selective line drawings may reflect the reference, with no boxed icon cards. Add a clear secondary line linking New Builds and Commercial so existing pages remain prominent.

Desktop six columns only if labels and hit areas fit; tablet three-by-two; mobile two columns or a clean one-column list. Fine separators optional at desktop, removed on mobile. Service names and destinations are real links, with visible hover/focus underline. Hub contains the longer capability content.

### 4. About Chatfield

Asymmetric real owner/team/work photograph around 45% width, editorial copy around 55%, with one fluid photo boundary. Explain the 2016 foundation and owner involvement only after approval. Keep two short paragraphs plus About link; move detailed team biography to About. No generated portrait or invented van logo. If no cleared portrait, use an approved workmanship detail and explicitly avoid identifying it as Richard.

On mobile, heading/copy first and photo next; generous 24–32 px internal gaps. No four crowded icon cards around a portrait.

### 5. Trust and business differentiators

A quiet text band with up to three supported statements, such as owner involvement, residential/light-commercial experience and regional service. Every statement must trace to confirmed copy. No fake star rating, client logos, “100% satisfaction”, job totals or licence badge. Desktop use open columns; mobile use a short stacked list. Omit unapproved claims, not replace them with invented proof.

### 6. Recent work or project gallery

When at least one genuine approved entry exists, show 1–3 carefully cropped images with factual caption/service/location if approved. Unequal editorial sizes are preferred over repeating generic service cards. Link to `/gallery/`; a selected image may open the accessible gallery viewer, not a nonexistent project URL. The mockup's bathroom/cylinder/kitchen titles are placeholders.

**Current asset state:** no work entries verified. Reserve this section in the design; omit it from the public homepage until approved work exists, with adjacent spacing closing cleanly. On Gallery use the honest empty state below. No stock photography labelled Recent Work.

### 7. Service areas

Wide Wellington photograph next to a simple regional copy column, with a calm curved boundary inspired by the reference. Main claim is Wellington-region service; specific towns/coverage only after owner confirmation. Use an approved/licensed panorama, or a clean typographic area band if unavailable. No invented service pins, office address or town SEO links. Mobile stack image and text, retain useful area information without an embedded map.

### 8. Request a quote

Two columns: contact explanation/phone/email on left, spacious shared form on pale wash on right. Use PRD fields, including optional address/service and a new required message; do not shrink the form to the conceptual reference's four fields. Desktop name/email may share a row, phone/address next, service/message full width. Mobile all fields stack. Field ordering and labels are identical to Contact Us. `id="quote"` scroll target clears any sticky header. Privacy explanation and alternative contacts remain visible. Form states are specified below and in TRD.

### 9. Footer

Solid brand blue, original white logo on matching blue, purposeful navigation/service lists and one contact block. Include hours, confirmed service area, Facebook and link to `/contact-us/#privacy`. Organise in three/four open columns on desktop and stacked groups on mobile. No low-contrast tiny legal text; no decorative wave over links. Avoid permanently loading the legacy map when a regional text description is sufficient.

## Local homepage reference revision

Image-quality follow-up: small existing service JPEGs are served as their original files, avoiding another lossy compression and undersized responsive candidates in cropped panels. Hero, kitchen illustration and Wellington panorama use the explicitly allowed quality 90 with corrected hero/area sizing. The 384px basin thumbnail is capped at 384 CSS pixels; other inner service images also retain original bytes. Original 196px logo is unchanged. These changes preserve available detail, but cannot restore missing source detail or guarantee crispness on every high-density display. Higher-resolution basin, service originals and logo master remain needed for that.

Latest clarification supersedes previous broad button treatments: remove the decorative rule after every eyebrow, keep service names/headings borderless, and retain plain footer text links/disclosures. Actual paired actions use one blue-filled primary and one blue-outline secondary, including New Builds/Light Commercial. Service names remain real links with focus rings, without button-shaped borders. Decorative section separators are independent of headings.

Latest button refinement: primary actions use solid brand blue, secondary actions use blue text/borders, with the shared radius and padding. Homepage primary gradients and the separate call-button radius are removed. Footer secondary controls use a white surface so the blue border/text remain visible. Headings and photo captions remain plain text with no border or button-like background; the earlier bordered photo-caption treatment is superseded.

Subsequent user preference: actions use filled or bordered buttons instead of underlined text. Shared secondary action links now use the existing outlined button variant; service labels, photographic service captions and optional-field/privacy/credit controls use borders, and navigation indicates the current page with a bordered pale fill. Focus rings remain visible. This preference supersedes the earlier underlined-action guidance. User-facing copy, hours, validation messages and accessible labels avoid em and en dashes, using sentences, commas, colons or “to” instead.

Implemented on 26 November 2026, within the explicit local-only homepage scope. This is a visual revision of the existing system, not a new architecture or Phase 5 authorisation.

- The desktop hero uses an angled blue-edged fixture photograph treatment, navy three-line heading, pale wash, two actions and layered static water. The already-present generated `hero-fixture-concept.png` is treated as an illustrative scene, with descriptive alt text and a footer credit; it is never company-project evidence. On mobile, natural heading wrapping and text/actions before a 304px image preserve readability.
- The original white-on-blue PNG remains unchanged. Homepage-only header sizing, six open service icons, finer section spacing, a two-column/four-fact About layout and the angled Wellington band bring the composition closer to the reference. Source-backed office/email values and Gallery wording remain intact.
- Since approved work entries remain empty, three linked **service illustrations** occupy the photographic row. They link to Bathrooms, New Builds and Residential, have short scope summaries and an explicit illustration note. They are not labelled Recent Work. Detailed appliance, hot-water, drainage and spouting coverage remains on the retained service pages.
- The homepage quote panel places persistent visible labels inside the input boundary, keeps Name/Email/Message required and Phone optional, and exposes Address/Service in a native optional disclosure. The full Contact form remains unchanged. Validation/error summary, retained values, optional fields, no-JavaScript disabled fieldset and explicit unsent notice remain in the shared component.
- Homepage footer styling uses a compact logo/navigation/contact row and fine separators, with privacy and photo credits accessible. Other pages keep their full shared footer. A modest primary-button blue transition follows the reference; its lightest endpoint was darkened for readable white labels. There is no animation library.
- The root document now declares `data-scroll-behavior="smooth"` to match the existing CSS and Next's route-transition handling. The reduced-motion override remains effective.

The original Phase 3 measurements/composition above describe that milestone. Current verification and limitations are recorded in ROADMAP; full media/business sign-off and Phase 9 device/accessibility/performance work remain open.

## Inner-page specifications

Shared foundation: original header/footer, breadcrumb, one page-specific H1, 1–2 sentence lead, meaningful related links and final quote CTA. The following specifications vary composition instead of reusing a universal card grid. Mobile uses semantic reading order, not alternating visual order created with CSS.

| Page / purpose | Sections and content hierarchy | Composition, photography and industry detail | CTA, interaction and responsive behaviour |
| --- | --- | --- | --- |
| **Services** — orient customers | H1 services; audience introduction; six linked service-page topics; H2 general plumbing, drainage, hot water, spouting; each has concise scope/list and relevant links | Text-led index then alternating wide editorial bands; small drainage pattern near drainage only. Authentic drain/fixture/cylinder image where cleared. Stable anchors `plumbing`, `drainage`, `hot-water`, `spouting` | Overview links never depend on hover. Anchor jump list wraps/verticalises on mobile. CTA to quote; no carousel |
| **Residential** — household scope | H1 residential plumbing; H2 repairs/fixtures/appliances; kitchens/bathrooms; drainage; spouting/roof-related work; hot water; related gas/new-build links | Photo-led split introduction; two readable detail columns on desktop, single reading column on mobile. Real domestic fittings; one hot/cold labelled detail in hot-water section | Relevant service links plus residential quote CTA; expandable detail only if summary remains useful and all copy indexable; full capability list retained |
| **Commercial** — suitability for business premises | H1 light-commercial plumbing; scope/property types after approval; H2 installations/renovations; drainage/gas coordination; maintenance/spouting; enquiry | Broader landscape workmanship photo and structured text/list composition; no domestic stock portrait. Sparse technical alignment lines, no wave required | Commercial quote links carry selected service context safely. Tablet/mobile stack scope before image; no invented clients or sectors beyond confirmed copy |
| **Bathrooms** — plan renovation | H1 bathroom renovations; introduction; H2 full/partial work; fixtures and trade coordination; practical planning considerations; relevant maintenance/gas links | Large bathroom image followed by asymmetrical text/photo pair; actual project photography only if attributed, otherwise cleared illustrative fixture photo with no project claim. One soft curved edge | Quote CTA; accessible image viewer only for genuine work; benefits are explanatory, not outcome guarantees. Mobile images inline, no side-by-side tiny lists |
| **Maintenance** — help with repairs | H1 plumbing maintenance/repairs; confirmed hours and call option; H2 leaks/fixtures/blockages/cylinder problems; planned upkeep; coverage; quote | Text-first opening with conspicuous telephone link; one workmanship image. Strong hierarchy without red alarm banners. No decorative emergency flame | Call and enquiry, no unsupported 24/7 wording. Mobile call action remains easy to reach without covering form/content. No diagnostic wizard or invented advice |
| **New Builds** — installation collaboration | H1 new-build plumbing; lead; H2 installations/fixtures; drainage/gas links; coordination with builder/architect/owner; enquiry information to supply | Wide site/workmanship image, then spacious editorial columns; optional small simple schematic only if accurate and useful. No invented numbered company process | Project quote CTA and related services; mobile content order lead → scope → coordination → links → CTA; no project timelines asserted |
| **Gasfitting** — installation and servicing | H1 gasfitting; H2 gas hot water/Rinnai; cooktops/heaters/connections from source; selection/install/test scope; approved certification/safety wording; related work | Calm blue/navy page with one minimal flame line beside heading, real cleared cylinder/connection photo. Do not reuse editorial-only stock by default; no green efficiency badge | Gas enquiry/call. Avoid pricing/safety/compliance guarantees. On mobile no decoration beside narrow paragraphs; related bathroom/new-build links remain visible |
| **Gallery** — genuine evidence | H1 gallery; short factual intro; approved entries only, grouped by verified service if enough entries; contact CTA | Editorial grid with 1–3 columns according to available images; captions outside images. No empty card shells, fabricated locations or detail pages | Current empty state: a factual note that no project photographs are published here yet, plus contact CTA; do not promise upcoming photographs without owner confirmation. With content, optional lightbox supports keyboard, Escape, focus restore, caption and previous/next; no autoplay. Mobile single column |
| **About** — business story | H1 About Chatfield; 2016/Richard story after confirmation; owner involvement; capabilities/approach; current team only if verified; quote | Large real portrait/work image plus narrow story column; team as simple portrait/name/role rows, not invented profiles. One fluid photo crop, no statistics wall | Contact CTA; no staff profile routes. Mobile story leads, image follows and team stacks. Missing portrait uses approved work photo without false identity |
| **Contact** — make enquiry | H1 contact; approved phones/email/hours/coverage; H2 quote form at `quote`; H2 privacy at `privacy` | Contact details/region text column and full form column. Small authentic detail optional; no invented street map. Privacy covers purpose, provider handling, access/contact and retention after owner review | `tel:` and `mailto:` match labels. Form contract shared with Home. Mobile contact first, form second; confirmation stays in context. No new thank-you page required |

## Responsive and interaction states

- Desktop: allow generous lateral whitespace; avoid stretching paragraphs across the full container. Tablet: simplify asymmetry, reduce service columns and use mobile navigation if needed. Mobile: prioritise heading, scope and action before large photography; no desktop-only content deletion.
- Hover: underline/colour or subtle image affordance; never reveal essential copy exclusively. Touch has equivalent click controls. Focus: visible and unobscured, including beneath headers and modal edges.
- Loading: reserve image dimensions; keep text/navigation server-rendered; form pending uses text plus spinner with disabled duplicate submission. Loading skeletons only for genuine delays, not static decorative placeholders.
- Validation: specific field errors with `aria-invalid`/`aria-describedby`; error summary links to fields. On failure retain entries and focus summary. Pending/success status uses a polite live region; critical submission failure is clearly announced.
- Success: show accepted enquiry confirmation and next-step wording approved by owner, never guaranteed response time. Clear fields only after provider acceptance. Failure/rate limit: explain retry/contact option; do not imply success.
- Gallery/menu overlays: visible close button, Escape, focus return and body scroll handling. No hover-only captions. Native browser zoom and text resizing remain usable.
- Images: descriptive alt when meaningful, empty alt for decoration; original logo accessible name identifies Chatfield and the home destination. SVG decoration is hidden from assistive technology.

## Design acceptance

Compare homepage and all ten inner pages at the roadmap widths. Confirm preserved logo proportions, no generated business evidence, consistent tokens, readable text, generous spacing, distinct page compositions, no clipped focus/content, correct anchors and all interaction states. Review long CMS copy and absent images, not only ideal short text. Final photography and high-resolution logo approval are recorded in [ROADMAP](ROADMAP.md), not assumed from this specification.

## Phase 4 implemented inner-page compositions

All ten pages retain the same original blue logo, Manrope type, spacing/container tokens, navigation/footer, breadcrumbs, controls and semantic reading order. Implemented compositions are deliberately varied without a new theme or component library:

| Page | Local composition and selective visual detail |
| --- | --- |
| Services | Pale type-led introduction, open two-column six-service directory, four real topic anchors, spacious editorial topic bands; drainage pattern and hot/cold markers appear only with their subjects |
| Residential | White split introduction with native-size basin detail, open capability columns and a final exterior-water topic. Hot/cold markers accompany hot-water content; mobile uses one reading column |
| Commercial | Broad introduction and full-width installation photograph followed by structured plumbing/drainage/maintenance/gas content; no invented property types or clients |
| Bathrooms | Pale split fixture introduction and three asymmetric heading/body rows for scope, trade coordination and planning; no fabricated renovation outcome or stock case study |
| Maintenance | Call-first introduction with sourced office hours, illustrative repair photograph, leak/blockage/cylinder/upkeep sections and quote alternative; no emergency badge or 24/7 claim |
| New Builds | Large new-build heading and wide installation image, two capability columns and a separate plans/coordination row; no invented company process or programme |
| Gasfitting | Calm pale introduction with one shared flame outline, readable service details and related links. No uncleared editorial-use photo, environmental promise or qualification badge |
| About | Founder/year introduction, existing installation detail and narrow story column, regional typographic band and service links; mobile story precedes the image. No portrait is misidentified as Richard |
| Gallery | Intentional unboxed empty state, services/contact options, no logo-only project grid or invented captions. Approved real records can render in the prepared editorial image grid |
| Contact | Clear contact introduction, shared desktop split quote/contact layout, stacked tablet/mobile composition and a real privacy anchor explaining current local-only handling. Final delivery/privacy wording remains Phase 7 |

All service pages have a direct quote action and related destinations. The shared final CTA and footer are consistent, with generous section rhythm. Existing service photos are explicitly illustrative and await rights clearance. Final owner photography and a high-resolution logo remain preferable to inventing content. Desktop, tablet and mobile review findings/captures are recorded in ROADMAP; this implementation record is not final client approval.
