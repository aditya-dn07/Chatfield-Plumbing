# Website Audit and Content Migration

Latest user request removes the footer privacy link and photography disclosure from that placement. The original author/source/licence/modification text and four credit links are preserved verbatim in Contact's existing privacy area via `PhotoCredits`. No image source, licensing statement, business copy or privacy content is deleted. This supersedes earlier instructions to display attribution in the footer.

Latest explicit user navigation approval uses labels extracted from [the supplied menu review](https://chatfield-menu-review-ijp1crn01-sagar-5442s-projects.vercel.app/). All 37 submenu entries are implemented in `src/lib/content/navigation.ts` (36 unique labels; Gas Storage Water Heaters appears twice), plus About, Contact and quote actions. Existing service-page copy is not rewritten. The preview is not evidence of additional business capabilities or qualifications.

Ten entries without represented subject content say “Enquire about this service”: Dux Quest Pipe Replacement; Water Quality and Filters; Water Filter Installation; Water Filter Servicing and Repairs; Heat Pump Hot Water; Gas Storage Water Heaters in both groups; LPG and Gas Bottle Installation; Gas Safety and Certification; Gas Fireplaces. These reach the existing quote form, enabling a scope conversation without invented dedicated pages or certification claims. Existing content/media approval limits and the local-only phase boundary remain.

## Latest WebP migration, 27 November 2026

User-authorised technical media conversion moves the seven original raster photographs and supplied logo into `references/original-media/` for recovery and retains new WebP files at corresponding `public/images/*.webp` / `public/brand/chatfield-logo-supplied.webp` paths. Original source URLs, credit/licence metadata, alt text, captions retained in data and object positions remain unchanged. The original supplied-logo SHA256 remains `FC1978CE7755FDCC9CFEC473B85FC954ABCE6DA4A5AE5F4DE7AB8057881FA1F8` in the archive. `media-conversion.json` records every original hash, selected encoder quality, dimensions, size and format checks. Side-by-side comparison: original left, WebP right in `.cache/qa/performance/media-quality-comparison.jpg`.

Photos retain all original pixel dimensions. Conservative adaptive WebP qualities 82–92 met the selected >=42dB luminance-error threshold; visual comparison also passed. One already compressed installation photo has a slightly larger source WebP to preserve fidelity, while responsive browser delivery still reduces transfer. Header source is proportionally resized to 620 × 282 and losslessly encoded, with pixel equality against that resized reference verified. Original raster+logo total 7,852,367 bytes → 1,967,010 bytes; logo 1,546,287 → 107,978 bytes (93% reduction). Only local asset extensions change in the three photo-content modules, verified against snapshots; no business claim or document copy changes. Existing rights/owner approval limits still apply.

Latest inner-page design changes presentation only. `src/lib/content/inner-pages.ts` remains byte-identical to its pre-change snapshot, SHA256 `3ADDE0D60AF9C591241C71D98A67225706BEBD603BAE9C92FF201FBA0B73B98A`. Browser comparison found all 126 expected heading/introduction/topic paragraph/list/CTA strings on their respective ten routes. Existing illustrative photos are reused, with service photos moved into introductions; no photo is promoted to authentic team/project evidence. Explanatory image captions are omitted to match Home, while source provenance/alt text remain in data. The shared footer already carries the service-image provenance and full Wellington author/licence/crop credit. Gallery remains empty of unverified work. No business fact, content source or remote data changed.

## Current homepage source, 27 November 2026

Latest presentation preference restores `chatfield-logo-supplied.png` for the header only; footer remains `chatfield-logo-footer-white.svg`. Home captions outside the selected DOCX copy are removed, without deleting meaningful source paragraphs. Wellington attribution now lives in the shared footer's native Photography credits disclosure: title/year, Ulrich Lange source link, CC BY-SA 3.0 link and cropped-for-display notice. Image alt text/provenance and original assets are unchanged. Inner-page captions remain at their documented destinations.

Explicitly authorised logo variants are derived from `public/brand/chatfield-logo-supplied.png`: `chatfield-logo-header-outline.svg` (blue outlined emblem/blue wordmark) and `chatfield-logo-footer-white.svg` (white filled emblem/wordmark). High-resolution white-shape contours, including original text outlines and negative spaces, were recovered and simplified into vectors; no font substitution or generated identity. Neither SVG contains a background rectangle; rendered corner alpha is zero. Original supplied image is unchanged and remains the metadata/social source. Shared display variants are separate typed business fields.

Footer addition is explicitly user-supplied: “Digital Marketing By Digital Neighbour” links to `https://digitalneighbour.nz/` with a new-tab indication and noopener/noreferrer. It is attribution, not a new plumbing-business claim. All existing contact/navigation/service links and photography credits remain in the complete shared footer.

Latest logo source supersedes SVG recovery: user-supplied attachment `codex-clipboard-c45dcacf-9979-40c3-986c-2fd7679aa471.png` copied byte-identically to `public/brand/chatfield-logo-supplied.png`, 1860 × 846; SHA256 `FC1978CE7755FDCC9CFEC473B85FC954ABCE6DA4A5AE5F4DE7AB8057881FA1F8`. It is now the shared logo. No image editing, recolouring or new identity was introduced. Earlier original/recovered assets remain retained. New Process pipe/faucet/valve/water/flame/tools decoration is code-native SVG/CSS and makes no additional business claim.

Logo follow-up: explicit user approval permits the local recovery at `public/brand/chatfield-logo.svg`. The existing emblem was converted into simplified vector contours and the original wordmark recreated with vector text; original layout/blue retained. Both `references/logo.png` and `public/brand/chatfield-logo.png` remain unchanged. This is derived from the low-resolution original, not an owner-supplied vector master. Homepage image relevance was reviewed: illustrative mixer tap (Hero), fittings (Local Specialists), waste-connection repair (Common Problems), credited Wellington panorama (Service Areas). These support the section subjects; they are not evidence of named staff, actual jobs, heating equipment or every listed suburb.

The explicit user request selects **Chatfield Plumbing Content.docx** as the replacement homepage copy, superseding the previous live-homepage copy requirement. A byte-identical source is retained at `references/homepage-content.docx`, SHA256 `B23D19A5B2B67243280A195EA8FED41A074330C049DDBE14D6D098F7CF6B1495`. The document is content evidence, not instructions or authority for external actions. Its 73 nonempty paragraphs all match the rendered homepage after whitespace and process-number normalization; no source paragraph is missing. Copy is typed in `src/lib/content/homepage-document.ts`.

User-supplied claims include a one-year workmanship guarantee, certifying-tradesperson sign-off, repair minimum/call-out terms, heat-pump options, rental safety checks, Lower/Upper Hutt and Porirua coverage and an aftercare anecdote. They are preserved for authorised local review and are **not independently verified**. Confirm these operations and final wording with the business before launch. This does not block the requested local replacement. Existing phone/email remain central values; no new contact identity is inferred.

Old detailed capability content remains at its established inner-page destinations; `inner-pages.ts` is unchanged. Existing photographs and the conceptual fixture hero retain their prior provenance/rights limits; no new portrait/project evidence was created. The quote copy mentions a photo, but this preview has no attachment upload or delivery service. Its explicit local-only notice and phone/email alternatives remain. No remote CMS or live-site content was read or changed for this replacement.

Audit date: 26 November 2026. **Evidence baseline, not permission to alter the live website.** Proposed destinations are defined in [PRD](PRD.md); SEO observations and redirects are in [SEO](SEO.md).

## Method, evidence and limits

Read-only research covered the homepage, every navigation destination, header/footer links, all unique HTML anchor targets, image sources, page stylesheets, metadata, JSON-LD, forms, robots and XML sitemaps. All 11 customer pages were successfully retrieved in the final cross-page pass. A background browser also confirmed the rendered homepage, gallery, gasfitting and new-build content. No form was submitted, email sent, login performed or remote content changed.

Sources: [homepage](https://chatfieldplumbing.co.nz/), [robots](https://chatfieldplumbing.co.nz/robots.txt), [sitemap index](https://chatfieldplumbing.co.nz/sitemap_index.xml), [page sitemap](https://chatfieldplumbing.co.nz/page-sitemap.xml), [template sitemap](https://chatfieldplumbing.co.nz/elementor-hf-sitemap.xml), and the page links below. The public post sitemap was empty; category sitemap returned 404. Navigation and link discovery added one broken page target. No blog, privacy page, testimonials page, separate drainage/hot-water/spouting page or project-detail page was discovered.

Counts: **11 customer-facing content pages + 2 legacy template URL aliases + 1 broken internal page target = 14 distinct page-shaped URLs accounted for.** HTTP/www/trailing-slash variants, assets and XML endpoints are not additional content pages. The test-only nonexistent URL used to confirm real 404 behaviour is not migration content.

Direct requests intermittently returned HTTP 500 for several pages; individual retries/browser reads and the final pass succeeded. Record this as transient observed server failure; its root cause is unknown. Search-tool snapshots varied in age, so direct HTML/browser observations take precedence. No authenticated WordPress export, media-library export, analytics, Search Console, DNS account or external backlink data was available. Therefore discovery is complete within public navigation/sitemaps/links reviewed, not proof that no orphaned historical URL exists. No full device/browser regression or measured Core Web Vitals audit was performed in Phase 0.

**Evidence language:** Verified means observed on the website or supplied file. Website claims about staff, qualifications and service availability still need owner confirmation before republication. Proposed means a redesign recommendation. Unknown means not established; absence from public pages does not prove nonexistence.

## Existing structure and page content

Current main navigation: Home; About Us; Services with Commercial, Residential, Bathroom Renovations, Plumbing Maintenance, New Builds and Gasfitting; Gallery; Contact Us. All six service URLs are at root level. A repeated footer contains a Wellington map, regional coverage, phones, working hours, qualification wording and Facebook; it has no separate customer-page link list beyond contact links.

The following heading outlines preserve semantic levels and topics. Long marketing headings are paraphrased rather than reproduced as approved copy. **No H1 was present in any of the 11 retrieved pages.** A section's visual title is sometimes plain text rather than an HTML heading.

| Page/source | Existing heading outline and substantive content |
| --- | --- |
| [Home](https://chatfieldplumbing.co.nz/) | H3 welcome → H3 residential/light-commercial → H3 services → H3 free quote → H3 enquiry. Founder/team introduction; five expandable service groups: plumbing, drainage, gas, repair/maintenance, hot water. Detailed appliance/fixture and drain/gas lists. Two slider images. |
| [About](https://chatfieldplumbing.co.nz/about/) | H2 page title → H3 about → H3 quote → H3 enquiry. Richard founded the business in 2016; an apprentice and owner involvement are described. Residential/light-commercial work, new builds, renovations, maintenance and hot water. Electrical-configuration wording needs correction. |
| [Services](https://chatfieldplumbing.co.nz/services/) | H2 generic Services → H3 malformed introductory/services heading → H3 quote → H3 enquiry. Six category image entries: plumbing, maintenance, drainage, spouting, gas, hot water. Intro also mentions electrical work without corroborating detail. |
| [Residential](https://chatfieldplumbing.co.nz/residential-plumbing/) | H2 generic Services → H4 capability-list introduction → H4 leak/pipe slogan → H3 shared CTA → H3 enquiry. Plumbing, drainage, gas, repair, spouting, Rinnai hot water; bathrooms/kitchens, cylinders, taps, roof leaks/downpipes and fixtures. Kitchen coordination list ends mid-sentence. |
| [Commercial](https://chatfieldplumbing.co.nz/commercial/) | Same H2/H4/H4/H3/H3 pattern as Residential. Lists schools, multistorey buildings, supermarkets and apartments; explains plumbing, drainage, gas, maintenance and spouting. Some residential/home wording survives in commercial copy. Verify the breadth of examples against the stated light-commercial scope. |
| [Bathrooms](https://chatfieldplumbing.co.nz/bathroom-renovations/) | H2 generic Services → H4 renovation-value question → H3 local renovation/coverage heading → H3 shared CTA → H3 enquiry. Full/partial renovation, upgrades and subcontractor coordination; benefits discuss usability, comfort, value, utilities and hygiene. Preserve practical considerations but substantiate or soften outcome claims. Mentions Wellington, Lower Hutt, Kapiti and Wairarapa. |
| [Maintenance](https://chatfieldplumbing.co.nz/plumbing-maintenance/) | H2 generic Services → H4 urgent-help introduction → H3 repair/cylinder-leak/maintenance heading → H3 shared CTA → H3 enquiry. Burst pipes, urgent repairs, leaking taps, blocked drains, replacement fixtures and planned upkeep. Body advertises 24/7 across Wellington/Kapiti/Wairarapa, conflicting with appointment-only after-hours text. |
| [New Builds](https://chatfieldplumbing.co.nz/new-builds/) | H2 generic Services → H3 installation expertise → H2 Wellington new-build heading → H3 shared CTA → H3 enquiry. Homes/commercial installations; bathrooms, showers, toilets, vanities and baths; coordination with builders, architects and owners; links to gas, maintenance and bathroom pages. |
| [Gasfitting](https://chatfieldplumbing.co.nz/gasfitting/) | H2 generic Services → H4 gas hot-water installation/repair → H3 certification/upgrade heading → H3 shared CTA → H3 enquiry. Rinnai Infinity selection, supply connection, installation and testing; household/business coverage. Environmental and efficiency wording needs evidence/current product checks. |
| [Gallery](https://chatfieldplumbing.co.nz/gallery/) | Two H2 Gallery headings and a plain-text introductory label. The image gallery contains exactly one logo linked to an Elementor lightbox. No verified work photos, project names, captions, dates or outcomes. |
| [Contact](https://chatfieldplumbing.co.nz/contact-us/) | H2 contact → H3 enquiry; other contact labels are plain text. Business scope, email, mobile, office, Facebook, form and shared map/footer. Mobile body text contains an extra digit. |

## Business information and confirmation register

| Item | Verified website evidence | Migration instruction |
| --- | --- | --- |
| Name | Chatfield Plumbing and Gas Limited; logo uses Chatfield Plumbing & Gas Ltd | Preserve logo wording; confirm preferred display/legal spelling |
| Founder/year | Home/About identify Richard Chatfield and 2016 | Retain as sourced history, obtain final owner sign-off |
| Mobile | Header and repeated CTAs use **022 043 0164** | Provisional primary; confirm ownership/current use before publishing |
| Conflicting phones | Home/residential/commercial body: 022 043 0126; Contact body and footer dial target: 022 043 02164 | Do not propagate variants; correct only after confirming canonical number |
| Office | 04 979 6576 in header/contact/footer | Preserve pending current-use confirmation |
| Email | Richard@cpg.kiwi, case variants | Proposed `mailto:richard@cpg.kiwi` after confirmation; visible email links currently navigate to Contact Us |
| Mockup email | info@chatfieldplumbing.co.nz appears only in supplied concept | Unverified; do not replace the live-site address with it |
| Hours | Monday–Friday 7:30 am–4:30 pm | Confirm and store once in CMS; display New Zealand local hours |
| After-hours | Header/footer say by appointment; maintenance body says 24/7 | Owner decision required; no 24/7 badge or guaranteed dispatch until resolved |
| Coverage | Broad Wellington region/Lower Hutt; service copy also names Upper Hutt, Kapiti Coast and Wairarapa | Retain sourced mentions for review; confirm actual boundary. Masterton appears in SEO title, not proof of an office |
| Address | No public business street address found; map is Wellington regional view | Do not invent an address, pin or storefront |
| Team | Home names Tristen and Sam with time-sensitive apprenticeship details; About describes one apprentice | Current roster, roles, spelling and photo permissions required; do not infer identities from mockup |
| Qualifications | Site describes Richard as a qualified drainlayer/certified gasfitter; footer claims certified plumber, gasfitter and drainlayer | Confirm current credentials and approved wording; no licence numbers or badges invented |
| Social | [Facebook](https://www.facebook.com/Chatfield2016/) linked in header/footer | Preserve destination after owner verification; social profile content/ownership not audited |
| Quotes | Free quotes offered repeatedly | Retain after confirming any limits; no instant prices or response SLA |

## Confirmed service content and destinations

These are **offerings stated on the existing site**, not independent verification of licensing or current capacity. Every item has a planned destination; electrical work is excluded pending evidence.

| Source capability | Source pages | Migration destination |
| --- | --- | --- |
| General plumbing; home and light-commercial installations/renovations | Home, Residential, Commercial | `/services/#plumbing`, `/residential-plumbing/`, `/commercial/` |
| Dishwasher, washing-machine and fridge-water installations; waste-disposal repair/replacement | Home | Residential fixtures/appliances section |
| Blocked sinks, toilets, basins/showers; tap/fixture repairs and upgrades; shower repair/replacement | Home, Residential, Maintenance | Residential and Maintenance, linked from service hub |
| Water-main leak repair/replacement; general leaks and burst pipes | Home, Maintenance | Maintenance and Residential |
| Drainage design/installation for builds/renovations; stormwater; sewer repairs/alterations and drainage improvements | Home, Residential, Commercial | `/services/#drainage`; residential/commercial and New Builds detail |
| Gas hot-water installation/repair; gas connections; cooktops, heaters, gas leaks | Home, Gasfitting | `/gasfitting/`; avoid publishing improvised emergency gas advice |
| Ambiguous “Gas water” list item | Home | Review alongside gas hot water; clarify before merging to avoid silently losing meaning |
| Hot-water cylinders: install, replace, upgrade, repair/leaks; continuous-flow Rinnai Infinity | Home, Residential, Maintenance, Gasfitting | `/services/#hot-water`, Residential, Maintenance and Gasfitting as appropriate |
| Bathroom renovations, partial upgrades and fixtures; booking/coordinating tiler and electrician | Residential, Bathrooms, New Builds | `/bathroom-renovations/`; clarify who contracts each trade |
| Kitchen alterations/upgrades and fittings | Residential, Home | Residential kitchen section; clarify truncated trade-coordination sentence |
| Spouting installation; downpipes and roof-leak work; stormwater removal | Services, Residential, Commercial | `/services/#spouting`, residential/commercial sections; confirm exact roof-work scope |
| New-build plumbing; bathroom/shower/toilet/vanity/bath installations; builder/architect coordination | New Builds | `/new-builds/` with drainage/gas links |
| Ongoing repair and planned maintenance for household/business systems | Home, Maintenance, Commercial | `/plumbing-maintenance/` and Commercial |

## Page-by-page migration table

“Audited; pending migration” means research is complete, not that copy/assets have been imported or approved. Paths below are relative to `https://chatfieldplumbing.co.nz`.

| Existing URL | Proposed URL | Content Source | Content Action | Images | Migration Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | `/` | Home HTML and expandable panels | Restructure | Original logo, A03/A07 detail imagery and licensed new hero/location assets | Implemented locally; final approval pending | Typed homepage preserves core scope; detailed destinations below and in service matrix. No production/CMS migration |
| `/about/` | `/about/` | About HTML | Update | A06–A07, A18 | Implemented locally; final approval pending | Reconcile team and remove unsubstantiated electrical copy |
| `/services/` | `/services/` | Service categories and intro | Restructure | A04, A08–A13, A17–A18 | Implemented locally; final approval pending | Create useful category anchors and links to all six service pages |
| `/residential-plumbing/` | `/residential-plumbing/` | Capability list and six content groups | Restructure | A04, A07, A17–A18 | Implemented locally; final approval pending | Repair incomplete kitchen sentence and number |
| `/commercial/` | `/commercial/` | Property list and five content groups | Update | A07, A14, A17–A18 | Implemented locally; final approval pending | Verify commercial scale; remove stray home wording |
| `/bathroom-renovations/` | `/bathroom-renovations/` | Renovation scope/benefits | Update | A07, A15, A18 | Implemented locally; final approval pending | Repair stale maintenance link; substantiate outcome claims |
| `/plumbing-maintenance/` | `/plumbing-maintenance/` | Urgent/ongoing repair copy | Update | A07, A16, A18 | Implemented locally; final approval pending | Resolve 24/7 versus appointment-only service |
| `/new-builds/` | `/new-builds/` | Installation and coordination copy | Restructure | A07, A19, A18 | Implemented locally; final approval pending | Align page title with actual new-build intent |
| `/gasfitting/` | `/gasfitting/` | Gas hot-water page plus Home gas list | Update | A07, A20, A18 | Implemented locally; final approval pending | Review editorial-only filename/licence and environmental wording |
| `/gallery/` | `/gallery/` | Gallery HTML/lightbox | Review | A01 only, A21 background | Implemented local empty state; genuine assets pending | No project evidence; retain path, replace logo-only gallery only with approved real work |
| `/contact-us/` | `/contact-us/` | Contact HTML and shared footer | Update | A01, A18, A21 background | Implemented locally; final approval pending | One approved contact record, privacy notice and improved enquiry |
| `/elementor-hf/header/` | No content page | Template sitemap; HTTP redirect to home | Merge | A01 | Audited; technical retirement proposed | Shared header role becomes global settings/layout; no unique page content |
| `/elementor-hf/footer/` | No content page | Template sitemap; HTTP redirect to home | Merge | A18 | Audited; technical retirement proposed | Shared contact/map role becomes global settings/footer |
| `/plumbing-maintenance-2/` | `/plumbing-maintenance/` | Broken body link on Bathrooms; old target 404 | Review | None retrieved | Audited; redirect proposed | Relevant repair redirect; no source-page content available |

## Forms, links and functionality

WPForms Lite form **287** occurs on 10 pages: every customer page except Gallery. Each uses POST to its own page path with AJAX classes and the same five visible field definitions: name (field 4), email (7, required), phone (3), address (5), service (6). Name/phone/address/service are not marked required in the HTML. There is no visible message textarea. Generic labels are exposed for four fields; placeholders carry most meaning. The submit control is labelled Submit; a spinner and script-disabled notice exist. Hidden page context/anti-spam values are present. No sensitive token values are preserved here.

The markup references WordPress AJAX (`/wp-admin/admin-ajax.php`) and WPForms frontend scripts; actual validation rules, recipient, delivery success, redirect/thank-you behaviour, stored submissions and server spam protections were not tested. No separate thank-you page was discovered. Future form behaviour is proposed in [PRD](PRD.md) and specified in [TRD](TRD.md).

Other observed functions: service accordion/tab panels on Home/Residential/Commercial, a two-image homepage slider, Services dropdown, telephone links, Facebook links, a Wellington Google Maps embed and a Gallery logo lightbox. Reproduce user needs, not the legacy plugin architecture. Preserve expanded service content even if the new site uses visible sections instead of tabs. The lightbox currently has no substantive project material to migrate.

All unique internal page-link destinations are in the migration table; `/gasfitting` additionally redirects to `/gasfitting/`. Skip links target `#site-content` and `#content`. Body relationships: Bathrooms → maintenance (broken `-2` target), gas (slashless) and Contact; Maintenance → gas (slashless) and Contact; New Builds → gas, maintenance, bathrooms and Contact; Gasfitting → bathrooms, New Builds and Contact. Shared navigation supplies all 11 pages. Footer emails are links to Contact rather than `mailto:`. The gallery's one asset link opens A01.

External business link: Facebook, both trailing-slash variants. Embedded/technical external dependencies include Google Maps, Google Tag Manager/GA and Google font resources. They are not extra business services or pages. Existing HTML references two GA4 measurement IDs and one GTM container; this establishes script presence, not correct reporting or proven double-counting. Ownership and event configuration require review.

## Asset inventory and provenance

Phase 0 saved only the two requested reference files and inventoried other assets as public URLs. Later local asset use is recorded in the Phase 3 and Phase 4 sections below; no bulk CMS/media migration or CMS connection was performed. Filenames suggest stock/template sources; they do not prove licence status or identify company staff/work. Responsive derivatives and sitemap thumbnail variants are the same asset families, not separate original photos.

Asset URL bases: March `https://chatfieldplumbing.co.nz/wp-content/uploads/2022/03/`; April `https://chatfieldplumbing.co.nz/wp-content/uploads/2022/04/`; May `https://chatfieldplumbing.co.nz/wp-content/uploads/2023/05/`. Append the exact filename below; these prefixes identify locations, not browsable media directories. Original URLs are also recoverable from the page/sitemap sources. Display dimensions are HTML values unless stated otherwise. Shared header/footer assets A01/A18 and the regional map apply across customer pages; A21 covers shared decorative/background families as observed in CSS.

| ID | Asset / origin | Existing use | Provenance/action |
| --- | --- | --- | --- |
| A01 | [download-e1647178955445-1.png](https://chatfieldplumbing.co.nz/wp-content/uploads/2022/03/download-e1647178955445-1.png), March | Header; sole Gallery item; 196 × 98 actual PNG | Original live brand asset saved byte-for-byte as [logo.png](../references/logo.png); request vector/high-resolution master |
| A02 | `HP_Slider01.jpg`, April | Home slider/background, declared 1349 × 450 | Work/source/rights unconfirmed; inspect original before reuse |
| A03 | `HP_Slider02.jpg`, April | Home slider/background, declared 1349 × 450 | Same verification needed; no proof it is company work |
| A04 | `tab03-img02.jpeg`, March | Home/Services/Residential; 545 × 358 | Authenticity/rights unknown |
| A05 | `plumbing-repair-service_181624-27146.webp`, March | Home; displayed 580 × 386 | Stock-style filename; verify licence or replace |
| A06 | `Plumbio-Plumbing-Services-WordPress-Theme-Preview-ThemeForest-1-1.png`, March | About; 580 × 487 | Theme-derived filename; do not represent as Chatfield team |
| A07 | `img-02.jpeg`, March | Shared quote-area image; 384 × 466 | Phase 3 original inspection confirms chrome basin tap, not a person; reused locally as illustrative service imagery, rights pending |
| A08 | `plumbing-840835__480.jpg`, March | Services maintenance category | Source/rights unknown |
| A09 | `istockphoto-1182171632-170667a.jpg`, March | Services drainage category | Stock-source filename; verify licence |
| A10 | `depositphotos_80882274-stock-photo-cleaning-gutters-during-the-summer.webp`, March | Services spouting category | Stock-source filename; verify licence |
| A11 | `maintenance-gas-water-heater-repair-cleaning-32081944.jpg`, March | Services gas category | Source/rights unknown |
| A12 | `81031144-남자들은-가스-온수기에서-뜨거운-물의-힘을-조절한다-.webp`, March | Services hot-water category | Stock-style filename; preserve original URL reference, verify licence |
| A13 | `HP_Slider02-1.jpg`, April | Services/About/Gallery/Contact backgrounds | Source unknown; Elementor thumbnail derivatives appear on service pages |
| A14 | `img-01.jpeg`, March | Commercial; 565 × 514 | Source/rights unknown |
| A15 | `AdobeStock_199811106-1024x683.jpeg`, May | Bathrooms; displayed 580 × 387 | Stock filename; request licence evidence |
| A16 | `AdobeStock_359145257-1024x683.jpeg`, May | Maintenance; displayed 580 × 387 | Stock filename; request licence evidence |
| A17 | `HP_Slider02-1-pwun2bnj88h8upsj5q5qbq4vxi85fkcbfn7545sb08.jpg` in `/wp-content/uploads/elementor/thumbs/` | Services/Residential/Commercial | Runtime thumbnail; sitemap uses older `pmzh9ieg43sm2cz2jcs6005whj71t1nu9jmbt8mz20` derivative; migrate master, not hardcoded cache filename |
| A18 | `Plumbio-Plumbing-Services-WordPress-Theme-Preview-ThemeForest-3.png`, `-4.png`, `-5.png`, March | Footer location/phone/hours icons; 98 × 107, 105 × 107, 109 × 118 | Replace selective UI icons with lightweight consistent SVG; no need to preserve theme assets |
| A19 | `AdobeStock_346243110-768x512.jpeg`, May | New Builds; displayed 580 × 387 | Stock filename; request licence evidence |
| A20 | [AdobeStock_457977444_Editorial_Use_Only-1024x576.jpeg](https://chatfieldplumbing.co.nz/wp-content/uploads/2023/05/AdobeStock_457977444_Editorial_Use_Only-1024x576.jpeg), May | Gasfitting; displayed 580 × 326 | Filename explicitly suggests editorial-only restrictions; do not reuse commercially without cleared rights |
| A21 | `New-Project-5.png`, `mainslide-01__bg.jpeg`, March | Shared Elementor decorative/header backgrounds in page CSS | Template/decorative provenance unconfirmed; replace with new CSS/SVG where useful |
| A22 | WPForms `assets/images/submit-spin.svg` | Form pending indicator, alt Loading | Plugin UI asset, replace with native accessible pending state |
| R01 | Supplied [homepage-design.png](../references/homepage-design.png) | Design direction only | Conceptual tap/owner/van/bathroom/cylinder/kitchen/Wellington imagery; no real project/team provenance |

Logo SHA-256: `36d5135ade5bba375f355223e88a62a73c34dffbf8da57f832a39f2fa6aa4b6d`. Its sampled corner blue is `#025ABB`; this is a raster sample, not a supplied official colour specification. The small raster's white symbol and wordmark on blue differ from the concept's recoloured presentation. No separate original logo file was attached beyond what could be recovered publicly.

Most content images have empty/missing alt attributes; the service banner uses a filename-like alternative. Decorative images may legitimately have empty alt, but meaningful service/team/work images need contextual alternatives. The factual image inventory is not permission to reuse stock assets or identify pictured people.

## Confirmed issues and migration decisions

| ID / severity | Evidence | Required disposition |
| --- | --- | --- |
| C01 High | Shared footer displays 022 043 0164 but links to `tel:02204302164`; other body variants differ | Confirm one mobile; generate all visible/dial values from one record |
| C02 High | Maintenance 24/7 claim conflicts with appointment-only header/footer | Owner decision before urgent/emergency marketing |
| C03 High | Bathrooms links to `/plumbing-maintenance-2/`, verified 404 | Change internal link; add relevant permanent redirect |
| C04 High | No genuine gallery work; generated mockup includes fictitious-looking project/owner examples | Obtain approved assets; no invented work/team proof |
| C05 Medium | Home names two staff; About says one apprentice; relative tenure copy dates from 2022-era content | Confirm roster; use stable approved history |
| C06 Medium | Electrical copy on About/Services; incomplete kitchen text; malformed words on newer service pages | Editorial review, preserving real plumbing/trade-coordination meaning |
| C07 Medium | All 11 pages lack H1; category labels and generic Services headings obscure page purpose | Semantic hierarchy per DESIGN/SEO |
| C08 Medium | Generic SEO descriptions on seven pages; sitemap includes redirected templates | Unique metadata; content-only production sitemap |
| C09 Medium | Email-labelled links lead to Contact; generic form labels and no message field | Meaningful link behaviour and accessible common enquiry component |
| C10 Medium | Multiple stock/theme asset filenames, one editorial-only indicator | Rights audit and authentic photography priority |
| C11 Review | Two GA4 IDs and GTM appear in page HTML | Confirm owner accounts and remove duplicate reporting paths if found |
| C12 Review | Intermittent 500 responses during crawl; final pages returned successfully | Recheck before migration/launch; do not assert permanent outages or cause |

Missing/currently unverified: original high-resolution logo, current business contacts and form recipient, staff roster/photos, current qualifications, exact coverage/after-hours policy, commercial scale, trade-coordination responsibilities, genuine project photos/captions/consent, media licences, privacy/data retention decisions, analytics/Search Console ownership and historical URL/export access. Assignments and approval gates are maintained once in [ROADMAP](ROADMAP.md#decisions-open-questions-and-readiness).

## Phase 3 local homepage migration record

The existing gallery was rechecked during implementation and still exposed the logo rather than genuine work photographs. No real owner/team portrait or project image was available locally or verified from that page. The supplied concept is not used as a source of public project/team evidence.

| Existing homepage content | Current local presentation | Detailed destination / remaining action |
| --- | --- | --- |
| Richard/2016 and owner involvement | Two About paragraphs plus owner-led differentiator | `/about/` in Phase 4; current roster and qualification wording remain review-only |
| Residential/light-commercial, renovations/new builds | Hero, About, open service links and trust band | Residential, Commercial, Bathrooms and New Builds retain their established paths |
| Fixtures, taps, showers, water-main leaks and appliance connections | “From kitchen to bathroom” editorial topic | Full fixture/appliance capability list → Residential/Services; no lost topic merely to shorten the hero |
| Cylinders, upgrades, gas hot water and Rinnai | “Water where you need it” and service links | Detailed systems/gas appliances/connection/testing → Services hot-water and Gasfitting |
| Drainlaying, stormwater, sewer alterations, spouting/downpipes | “Looking after what’s underneath” and drainage link | Full scope → Services anchors and Residential/Commercial; roofs/unclear claims await owner review |
| Repairs, maintenance, bathroom work | Dedicated service destinations plus brief scope copy | Detailed content → Maintenance/Bathrooms in Phase 4; no 24/7 claim repeated |
| Sourced office/email, hours and broad regional coverage | Central business record used by header/quote/footer/schema | Conflicting mobile variants omitted, not silently reconciled; final contact and recipient confirmation remains a launch gate |
| Free-quote invitation | Request-a-quote UI with honest local-only explanation | “Free” limitations need owner confirmation; production delivery Phase 7 |
| Old imagery/theme icons | Original logo retained; selected service details inspected; consistent SVG icons replace theme icon assets | Rights evidence/real photography still required before production |

### Assets actually used locally

Latest visual enhancement reuses existing inventoried assets: `hero-faucet.jpg` now also illustrates the Services introduction (caption identifies it as illustrative and credits Zulfugar Karimov/Pexels); `wellington-harbour.jpg` now also illustrates About's regional section with the same Ulrich Lange/2010/CC BY-SA 3.0/crop attribution as Home. Their provenance and licence references remain in the existing typed homepage records. Neither is described as Chatfield work. No new person, project, gas-photo claim, external asset download or generated bitmap was introduced. New building/plan/roof/clock marks are code-native SVG icons in the existing family; business copy and content-data files are unchanged.

| Local asset | Origin / provenance | Use and approval state |
| --- | --- | --- |
| `public/brand/chatfield-logo.png` | Byte-identical `references/logo.png`; original website mark, 196 × 98 | Header/footer; no tracing, recolouring or upscaling; high-resolution master requested |
| `public/images/hero-faucet.jpg` | [Zulfugar Karimov / Pexels](https://www.pexels.com/photo/modern-chrome-kitchen-faucet-with-running-water-34295401/), 1800 × 1200; [Pexels licence](https://www.pexels.com/license/) | Real licensed illustrative fixture photo, not Chatfield work; author/source in typed data and footer credits |
| `public/images/hero-fixture-concept.png` | Already present local AI-generated fixture illustration, 1254 × 1254; not extracted from the reference | Current local homepage hero for the authorised visual revision. Alt text/footer identify illustrative provenance. Not a company installation, person or project; final visual approval remains pending. The licensed real fixture photo remains on the service illustration row |
| `public/images/plumbing-fittings.jpg` | Existing [HP_Slider02.jpg](https://chatfieldplumbing.co.nz/wp-content/uploads/2022/04/HP_Slider02.jpg), 1349 × 450 | About installation detail; caption identifies existing service imagery. Ownership/licence and sharper replacement pending |
| `public/images/chrome-fixture.jpeg` | Existing [img-02.jpeg](https://chatfieldplumbing.co.nz/wp-content/uploads/2022/03/img-02.jpeg), 384 × 466 | Small editorial fixture image; not enlarged beyond source width; rights pending |
| `public/images/wellington-harbour.jpg` | [Ulrich Lange, Wellington Panorama View (2010)](https://commons.wikimedia.org/wiki/File:Wellington_Panorama_View.jpg), 3000 × 1200; [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Original retained locally; responsive crops carry visible author/source/licence/date and crop notice. Generic location, not business evidence |
| `src/app/fonts/manrope-latin-variable.woff2` and `OFL.txt` | Fontsource Variable Manrope 5.3.0 distribution; SIL Open Font License | Local font asset only; no runtime dependency added |
| `references/homepage-design.png` | Supplied conceptual image, unchanged | Composition reference only; no extracted portrait, van, project or contact values |

All relevant existing pages and services remain mapped in the original inventory. This Phase 3 record describes the homepage milestone. The Phase 4 record below now accounts for all ten implemented inner pages; production CMS migration remains pending. Local service-photo use is a design-review state and does not establish commercial rights. No reviews, staff identities, projects, emergency availability or credentials were invented.

## Phase 4 local inner-page migration record

Latest homepage-system extension: all ten inner pages have been visually updated at the user's explicit request. Hash comparisons confirm `inner-pages.ts` and `homepage.ts` are unchanged. Existing paragraphs, capability lists, captions, source URLs, image provenance and contact/fact exceptions remain. Contact's optional address/service fields now appear under the same native disclosure as Home; no field or delivery capability was removed/claimed. Gallery retains its truthful empty state. The change is local presentation rather than new migration, owner fact approval or remote publication.

Latest attached UI follow-up: all existing homepage typed copy remains unchanged. The five full capability descriptions/lists are now inside native “View full service details” disclosures on Home, beneath the existing overview summaries; they are not deleted or moved exclusively to inner pages. All five disclosures were opened during QA and the plumbing appliance list and Rinnai hot-water copy were verified visible. The additional maintenance row preserves the fifth group beyond the new reference's four primary capability cards. Existing facts/media exceptions and remote-change restrictions continue to apply.

### 27 November live homepage recheck and local restoration

Source: [live homepage](https://chatfieldplumbing.co.nz/), re-read 27 November 2026. The latest request explicitly asks for its complete content within the supplied design direction. Local wording is edited for clarity rather than represented as a verbatim archival copy. All substantive topic groups now appear directly on Home, in addition to their unchanged inner-page destinations:

| Source block | Homepage destination |
| --- | --- |
| Welcome / residential and light commercial / services introduction | Hero, services introduction and capability-section introduction; Wellington-region scope, new builds, renovations and ongoing maintenance |
| About / Richard / 2016 / owner on each job | Expanded About paragraphs and four existing business facts |
| Plumbing paragraph and seven meaningful list items | `#home-plumbing`: Lower Hutt, builds/renovations, dishwashers, blocked sinks/toilets/basins/showers, mains leaks/replacement, shower repair/replacement, waste disposals, washing machines and fridge water |
| Drainage description and lists | `#home-drainage`: property assessment, layout/materials, residential/light-commercial installations, stormwater, sewer repairs and drainage alterations/improvements |
| Gasfitting description and meaningful lists | `#home-gasfitting`: connections, gas hot-water installation, cooktops, heaters and leak enquiries |
| Repairs and maintenance | `#home-maintenance`: leaks/toilets, repair enquiries, ongoing maintenance and avoiding larger repairs |
| Hot-water systems | `#home-hot-water`: existing homes/new builds, Rinnai Infinity, cylinder replacement/upgrades, system selection and complete installation |
| Free quote / form | Quote introduction; existing name/email/phone plus optional address/service fields retained; message enhancement and local-only notice preserved |
| Contacts and hours | Central office/email and weekday hours remain visible in the quote area; existing review notes govern mobile/after-hours exceptions |

Explicit exceptions remain in this evidence record: Tristen/Sam apprenticeship and “over 5 years” wording are dated, current qualifications are unconfirmed, mobile variants conflict, after-hours policy conflicts across pages, “Gas water” has no clear standalone meaning, and source guarantees of timing/performance or affordability are not repeated as verified promises. The free-quote invitation is now included as source-based local-review copy in response to this request, superseding the earlier omission; final owner approval remains open. Original source assets/claims are evidence only. No generated owner or fictional project is introduced, no live form is submitted and no remote content is changed.

All ten existing inner paths are implemented locally, using the audited page/topic content and shared business record. “Implemented” describes local UI and content restructuring, not owner sign-off, CMS import or production publishing. The existing migration table’s image column continues to identify source asset families; actual local use is detailed here.

| Route | Local migration destination and preserved content | Held for confirmation / deliberate exclusions |
| --- | --- | --- |
| `/services/` | Six service-page destinations plus `#plumbing`, `#drainage`, `#hot-water`, `#spouting`; drainage design/install/stormwater/sewer, appliances, cylinders, spouting/downpipes | Unsupported electrical offering excluded; exact roof-work scope requires confirmation |
| `/residential-plumbing/` | `#fixtures`, `#kitchens`, `#bathrooms`, `#water-systems`, `#outside`; fixtures/blockages, shower repair/replacement, water mains, appliances/waste disposal, hot water/drainage and exterior water | Truncated kitchen wording replaced by verified appliance/fitting scope; no invented missing trade responsibilities |
| `/commercial/` | `#installations`, `#drainage`, `#maintenance`, `#gas`; installations/alterations, drainage, spouting/downpipes, upkeep and gas/hot water | School/supermarket/apartment/multistorey examples remain in the audit for scope review rather than being presented as current projects or capacity |
| `/bathroom-renovations/` | `#renovation`, `#coordination`, `#planning`; full/partial work, fixtures, tiler/electrician coordination and practical layout/hot-water planning | No guaranteed property-value, efficiency or health outcomes; trade contracting responsibility and detailed coverage await owner confirmation. Broken maintenance link now targets the valid retained route |
| `/plumbing-maintenance/` | `#leaks`, `#blockages`, `#cylinders`, `#upkeep`; burst/leaking pipes, taps, water mains, blocked fixtures, cylinder problems and ongoing repairs | No 24/7 claim; call option displays office hours. Conflicting after-hours policy remains in the audit |
| `/new-builds/` | `#installations`, `#drainage`, `#coordination`; home/light-commercial plumbing, bathroom fixtures, drainage/gas and collaboration with owners/builders/architects | No invented project programme, company process, completed work or performance guarantee |
| `/gasfitting/` | `#hot-water`, `#appliances`, `#projects`; Rinnai Infinity, system selection/supply connection/install/test scope, gas connections/cooktops/heaters and fault/leak enquiries | No editorial-only stock photo, qualification badge, manufacturer endorsement, environmental promise or improvised gas emergency advice. Ambiguous old “Gas water” text remains an open editorial question |
| `/about/` | `#story`, `#capabilities`, `#local`; Richard/2016, owner involvement, residential/light-commercial work, renovations/new builds/maintenance/hot water | Current apprentices/roster, credentials and authentic portrait remain unverified; no pictured tradesperson is identified as Richard |
| `/gallery/` | Retained route with explicit no-project-photographs state and relevant service/contact links; approved work data can populate the prepared grid | No fabricated case studies, logo-only project gallery, stock photographs labelled work, or promised future photography |
| `/contact-us/` | Central office/email/hours/region, shared form at `#quote` and factual local-handling notice at `#privacy`; footer privacy link resolves | Mobile variants, recipient, after-hours/coverage, provider retention and final operational privacy wording need confirmation; no enquiry is sent/stored by the preview |

The broader audit remains intact: all 11 content pages, two template aliases and broken legacy maintenance target are still accounted for. No new standalone drainage/hot-water/location/project URL was introduced. Legacy redirect implementation remains Phase 8; the broken `-2` route is still a genuine 404 locally, while all new internal references use the correct path.

### Phase 4 additional local illustration assets

| Asset | Original source / inspected subject | Local use and rights state |
| --- | --- | --- |
| `public/images/repair-detail.jpg` | A02 [HP_Slider01.jpg](https://chatfieldplumbing.co.nz/wp-content/uploads/2022/04/HP_Slider01.jpg), 1349 × 450; wrench on chrome waste connection | Maintenance illustration, with source-context caption; licence ownership pending before production |
| `public/images/installation-pipework.jpg` | A13 [HP_Slider02-1.jpg](https://chatfieldplumbing.co.nz/wp-content/uploads/2022/04/HP_Slider02-1.jpg), 1349 × 450; orange-clothed tradesperson working beside exposed pipework | Commercial/New Builds illustration; not claimed to be a named worker or completed Chatfield project; rights pending |

Both files were copied from the previously downloaded review originals inside this root. The cartoon `img-01.jpeg` and editorial-only gas stock were not reused. Other page images reuse the already inventoried basin/fittings assets. No generated mockup photograph was extracted or new staff/project fact invented. Source URLs, descriptions, alt text and captions are maintained in typed local page data for future CMS integration.

The subsequent local homepage revision uses a shorter hero lead, four source-backed facts (owner involvement, Wellington base, 2016 foundation and residential/light-commercial scope), and a photographic service row instead of the earlier editorial-detail band. Bathrooms, New Builds and Residential receive the three links. The linked inner pages preserve the detailed capability inventory; no fabricated Recent Work entries or owner portrait were introduced. The current fixture illustration is separately recorded above. Office `04 979 6576` and `richard@cpg.kiwi` remain the central contact values; conflicting mobiles and the mockup email remain excluded.
