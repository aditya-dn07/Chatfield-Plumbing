# Design System and UI/UX Specification

## Services closing CTA surface swap — 5 December 2026

Only Services' “Tell Us What Needs Fixing Or Installing” enquiry swaps its existing surfaces: white outer section and pale-blue inset card. One exact section-ID rule overrides the shared alternation and panel variable; copy, controls, dimensions and other pages remain unchanged. Production build/TypeScript and rendered colour/overflow checks at 320/390/1440px pass. Evidence: `.cache/qa/services-cta-swap/verification.json` and captures. Local only, before Phase 5.

## Form, mobile navigation and Services cleanup — 5 December 2026

The latest explicit request removes the preview notice and required-fields explanatory line from all quote-form instances, including Home, Contact and the popup. Required stars, field labels, options, validation and feedback remain. Remove the form's obsolete notice description reference and close the resulting top gap. Contact's form-section copy omits its paired quote/phone actions only; its description, image and photography credits remain.

Phone header call controls now have a centred 22px icon inside the existing 44px button. All hamburger-menu layouts hide the supporting photos and use the full available text width; desktop menu photos and typography remain. All Services' 31 cards are complete native links, with pale-blue hover/focus backgrounds and brand borders. Headings are plain text within each card link. The shown Spouting section, photo and shortcut are omitted; its archived source and a zero-height legacy fragment target remain. The existing closing CTA colours are retained.

Lint, production build/TypeScript and ten existing validation tests pass. Browser checks cover 35 menu cases and Services at 320/390/767/768/1024/1280/1440px, every card's hover and clickable padding, actual mouse/keyboard navigation, the phone icon geometry, removed content/actions, exact form parity apart from the requested omissions, required fields, validation, service selection and popup/Contact routing. All 35 unrelated page mains and all 38 footers remain byte-identical; no browser errors or enquiry requests. Desktop/mobile visuals reviewed. Evidence: `.cache/qa/requested-ui-cleanup/verification.json`, source hashes and captures. Local only, before Phase 5.

## Quote popup, sticky action and Contact exception — 5 December 2026

The latest explicit request adds one fixed bottom-right Get a Quote action on every page. Quote actions on all pages except Contact open a centred native dialog containing the existing Contact form. Contact's actions always return to `#quote` and focus its name field, including repeat clicks when the hash already exists. Original quote URLs remain available as the no-JavaScript fallback. Existing page sections, source copy and images remain.

The popup uses the existing blue/white palette, form controls and rounded corners, with an accessible close button and a scrollable form below its header. Phones retain safe-area spacing and reachable controls. Escape, backdrop and close-button dismissal restore focus and page scrolling; a quote opened from a closed menu returns focus to its disclosure. Tab/Shift+Tab stay within the dialog. The existing service multi-select retains its own Escape behaviour. Entered details remain when the popup is closed and reopened; its scroll position resets to the top.

Lint, production build/TypeScript and all ten existing enquiry-validation tests pass. Browser checks cover quote triggers on all 38 pages, the Contact-only scroll behaviour, desktop/mobile menus, exact original-form parity, unique form IDs, error focus, multiple services, keyboard boundaries, dismissal, drafts and client-route changes. Popup/sticky geometry is checked at 320/390/768/1440px. All 38 original page mains and footers remain byte-identical, with no browser errors or enquiry network attempts. Evidence: `.cache/qa/quote-popup/verification.json`, `controls-verification.json`, source hashes and captures. Local only, before Phase 5.

## Mega-menu typography hierarchy — 5 December 2026

Group headings now use 16px, weight 800, brand blue and restrained letter spacing; navigation items remain 13px with weight 500, becoming weight 800 on hover or keyboard focus. An 8px heading gap separates each label from its links. Existing uppercase presentation, photos, compact panel layout and mobile touch targets remain. This supersedes the preceding 12px group-heading/weight-600 item styling only.

Production build/TypeScript and 20 browser cases pass across all five menus at 320/390/1280/1440px. Font hierarchy, hover, wrapping, all 37 destinations and 44px mobile targets pass without overflow; all 38 page mains and footers remain byte-identical. Desktop/mobile visuals reviewed. Evidence: `.cache/qa/menu-type/verification.json` and captures. Local only, before Phase 5.

## Shared mega-menu photos and compact spacing — 5 December 2026

The latest request updates only the five shared dropdowns: Plumbing, Hot Water, Gas, Maintenance and More. Each panel reuses its destination page's existing conceptual image, retaining its alternative text and original asset. Desktop panels use two readable link columns beside a narrow photo; Gas groups its three specialist subjects alongside General Gasfitting. Phones use a short photo above the links, while tablet panels retain a side photo. The shared navigation placements repeat across pages; the existing page-photo placements and files remain unchanged.

Desktop width reduces from 880px to 848px, with 18px outer padding, tighter groups and a smaller CTA footer. At 1440px the five panel heights reduce from approximately 486/354/456/266/310px to 356/260/361/237/237px. Links become weight 800 on hover and keyboard focus, retaining blue text, no hover fill/underline and existing focus indicators. Mobile link targets remain at least 44px high; native disclosure, exclusive opening, scrolling and dismissal behaviour stay intact.

Lint and production build/TypeScript pass. Browser checks cover all five panels at 320/390/768/1024/1280/1440/1920px, with photo loading, unchanged links, bold hover/focus, keyboard opening, Escape, outside dismissal and mobile navigation. All 38 page mains and footers remain byte-identical. Evidence: `.cache/qa/mega-menu/verification.json`, source hashes and desktop/mobile captures in the same directory. No new asset files, dependencies or client code; local only, before Phase 5.

## All Services directory flow — 5 December 2026

Only All Services receives five native category shortcuts, compact full-width category headings and service-card grids. Omit the four supporting category photos to remove empty heading/image rows, retaining every original linked card/title/description. Plumbing's 14, Hot Water's six and Gas's seven cards use three desktop columns; Maintenance's four cards form one desktop row. Tablets/phones retain two/one columns. Existing hero/photo and card styling remain unchanged; shortcuts use existing colour/radius tokens and visible keyboard focus.

Move the unchanged legacy Spouting section/photo before the final enquiry. The six content sections now alternate white/pale blue, ending with the original enquiry copy/actions in a white inset card on pale blue. No extra marketing row or source-copy changes; retained anchors and all old service destinations remain.

Lint and production build/TypeScript pass. Seventeen before/after browser cases cover five target widths, all five other general pages, New Builds/Maintenance/Hot Water/Gasfitting and Home at three widths. Card contents/links, hero markup/geometry, Spouting markup, IDs, SEO, six-section order/backgrounds and fitting CTA actions pass. All five native category links reach their targets at every target width. All 128 protected source/asset hashes match; protected page markup/geometry and Home PNGs at 390/768/1440px are exact. A separate rendered comparison confirms every other 37 main is byte-identical. No overflow, unloaded images, browser errors or POSTs. Desktop/mobile grids, shortcuts and CTA visually reviewed. Evidence: `.cache/qa/services-directory/verification.json`, `static-verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Gallery standalone notice removal — 5 December 2026

Remove only the user-selected illustrative-concepts/no-verified-photographs line beneath the final CTA. The Gallery layout/content/images and all other page content remain. Existing image alternatives/provenance and Contact photography credits are unchanged; no replacement notice or project claim is added. Lint and production build/TypeScript pass. Rendered HTML comparison verifies Gallery's main differs only by the removed notice and the other 37 mains are byte-identical. Evidence: `.cache/qa/gallery-notice-removal/verification.json`. Local only, before Phase 5.

## New Builds description bottom alignment — 5 December 2026

From 768px, only Before Building and Build Stages align their right-hand description to the bottom of the left heading block. Scope `align-self:end` to the two exact section IDs in the existing service CSS Module. Phone stacking, heading positions, card/section spacing and all other pages, including Pricing, remain unchanged.

The subsequent screenshot follow-up additionally selects the Builder’s Programme introduction. Its heading and description share the same bottom baseline, including tablet widths where the paragraph is taller. The other two rules remain unchanged. Lint/build/TypeScript and nine additional comparisons pass: five target widths plus Pricing, Commercial, Maintenance overview and Home. Complete markup, content, section geometry, cards/photo dimensions, links/IDs/SEO/shared chrome and 130 protected source/asset hashes match; mobile remains unchanged. No overflow, missing images or browser errors. Desktop visually reviewed. Evidence: `.cache/qa/new-build-intro-bottom/verification.json` and captures; owned QA processes closed, local only.

Lint and production build/TypeScript pass. Nine focused before/after browser cases verify five New Builds widths plus protected Pricing, Commercial, Maintenance overview and Home at desktop. Both descriptions align at the bottom; complete markup/content, section geometry, cards/photos, hero, links/IDs/SEO and shared chrome remain exact. All 130 protected source/asset hashes match. No overflow, missing images or browser errors; desktop visuals reviewed and mobile geometry is unchanged. Evidence: `.cache/qa/new-build-description-alignment/verification.json`, `source-before.json` and captures. Local only, before Phase 5; owned QA processes closed.

## Gallery card/photo balance — 5 December 2026

Only Project Gallery moves its full-width heading above a balanced card/photo composition, removing the large empty space beside the former heading/image row. Preserve all four original topic cards. From 1200px the two-column card grid sits left of the same bathroom concept image, whose responsive frame matches the grid height. Below 1200px stack cards then a centred landscape photo; phones use one card column and the existing photo ratio. Existing card padding/icons/borders/radii remain.

Small Fit-Outs now vertically centres its original heading/copy beside the unchanged kitchenette photo. The hero, final CTA, white/pale-blue flow, conceptual-image notice, complete source copy and every photo placement remain unchanged. No new project photographs or claims are introduced.

Lint and production build/TypeScript pass. Seventeen before/after browser comparisons cover Gallery at 320/390/768/1024/1440px, all five other general pages, protected New Builds/Maintenance/Hot Water/Gasfitting and Home at three widths. Card columns/order, compact heading gap, matching desktop card/photo heights, responsive stacking and centred fit-out copy pass. Card/header/photo interiors, complete text, hero markup/geometry, remaining markup, CTA/disclosure, links/IDs/SEO and shared chrome/map match. All 129 protected source/asset hashes match; protected mains/geometry and Home PNGs at 390/768/1440px are exact. No overflow, missing images, browser errors or POSTs. Desktop/mobile visuals reviewed. Evidence: `.cache/qa/gallery-layout/verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Pricing Project Quotes columns — 5 December 2026

Only When We Price the Work Separately now places its eyebrow/H2 left and full description right from 768px, stacking on phones. Its four cards, supporting photograph and all other Pricing sections remain unchanged.

## New Builds Before Building columns — 5 December 2026

Only What to Check Before the Slab and Walls Are Closed uses the same existing split header. Preserve its three cards, full source description and white background.

## New Builds Build Stages columns — 5 December 2026

Only Which Plumbing Decisions Need to Be Made at Each Stage uses the same split header, retaining its three cards, source wording and pale-blue background. Existing first-introduction columns and all other New Builds sections remain unchanged.

Lint and production build/TypeScript pass. Nineteen browser comparisons cover both target pages at 320/390/768/1024/1440px, protected Commercial, all four Maintenance pages, Service Areas, Contact, About and Home at desktop. All fifteen selected header instances have correct two-column/phone stacking. Complete heading/paragraph/card contents, photo dimensions, remaining markup, hero markup/geometry, text, backgrounds, links/IDs/SEO and shared chrome/map match. All 129 protected source/asset hashes and protected page markup/geometry match. No overflow, unloaded images or browser errors. All three desktop/mobile headers visually reviewed. Evidence: `.cache/qa/pricing-new-build-headings/verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Service Areas coverage cards — 5 December 2026

Remove the supporting sink-photo placement from Where We Work and place the original three area cards directly under their full-width heading. This removes the empty heading/image gap without adding coverage copy. Reuse the existing three/two/one desktop/tablet/phone columns, card interiors, icons and source order. The hero/photo/geometry remain unchanged.

## Service Areas preparation and enquiry panel — 5 December 2026

Retain the white inset panel on pale blue, original Before Booking heading, complete conditional-availability paragraph and native actions. Move the same three preparation cards out of the narrow left copy column into a full-width row beneath the header. Desktop actions occupy the right header column; tablet/phone preserve source reading order with actions after the cards. Reuse existing cards/padding/radius and scoped grid placement only.

Lint and production build/TypeScript pass. Sixteen browser comparisons cover Service Areas at 320/390/768/1024/1440px, all five other general pages, Maintenance/Hot Water overviews, Gasfitting and Home at three widths. Correct area/preparation grids, wider desktop preparation cards, compact heading-to-card gap, fitting actions and white/pale panel styling pass. Complete source text, card/header/paragraph interiors, hero markup/geometry, remaining markup, contacts/links/IDs/SEO and shared chrome/map match. Only the selected photo placement is omitted; all 128 protected source/asset hashes match. Protected mains/geometry and Home PNGs at 390/768/1440px are exact. No overflow, missing images, browser errors or POSTs. Both sections visually reviewed at desktop/mobile. Evidence: `.cache/qa/service-areas-flow/verification.json`, `source-before.json`, `image-inventory.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Plumbing Maintenance overview flow — 5 December 2026

Only `/plumbing-maintenance/` now uses the existing Maintenance flow: original hero content/facts/actions left and original basin-waste photo right; first introduction's eyebrow/H2 left and complete description right; six services in three desktop columns, two tablet columns and one phone column; alternating white/pale-blue content surfaces; inset pale-blue final enquiry panel on white with stacked desktop actions. All smaller layouts retain native stacking. Booking Signs, Work Options and Why Choose Us keep their existing heading/description arrangement. Source content/prices, cards, supporting photo, process/FAQ wording, anchors and native controls remain.

Only the explicit overview plan changes; no renderer, CSS, source data, asset, dependency or client edits. Lint and production build/TypeScript pass. Fifteen browser comparisons cover five target widths (320/390/768/1024/1440px), all three protected Maintenance submenu pages, Hot Water overview/Gasfitting/About/Contact and Home at three widths. Hero copy/photo markup, complete text/images/card contents, unchanged remaining markup, URLs/IDs/SEO and shared chrome/map match. Correct hero/intro order, service grids, all nine visible alternating backgrounds, white/pale CTA/radius/fitting actions and keyboard-exclusive FAQs pass. All 130 protected source/asset hashes match; protected mains/geometry and Home PNGs at 390/768/1440px are exact. No overflow, missing images, browser errors or POSTs. Desktop and representative mobile sections visually reviewed. Evidence: `.cache/qa/maintenance-overview/verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Gasfitting introduction columns — 5 December 2026

Only Gasfitting's first Gasfitting Team introduction uses eyebrow/H2 left and complete description right from 768px, stacking in reading order on phones. Existing four cards, image, source wording, pale-blue surface and all other sections remain. One server-renderer condition opts into the established split-heading helper; no CSS or shared-helper changes.

Lint and production build/TypeScript pass. Fifteen before/after browser comparisons cover the target at 320/390/768/1024/1440px, all six other Gas pages and protected Home/Hot Water overview/Contact/About at desktop. Column alignment and mobile stacking pass. Complete heading/paragraph/card contents, photo dimensions, hero markup/geometry, remaining markup, backgrounds, text, URLs/IDs/SEO and shared chrome/map match. All 130 protected source/asset hashes and protected page markup/geometry match. No overflow, unloaded images or browser errors; desktop/mobile visually reviewed. Evidence: `.cache/qa/gasfitting-intro/verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Hot Water overview hero — 5 December 2026

Only `/hot-water/` adopts the existing category showcase already used by the five detail pages: brand-blue copy panel with source heading/description/actions left, retained unique cupboard-assessment photo right, three original source highlight cards and original trust facts below. Smaller layouts stack copy/photo/cards in reading order. No source, image file or other-page composition changes.

## Hot Water overview introduction row — 5 December 2026

The first Local Plumbing Team section's four cards form one row from 1024px, two tablet columns and one phone column. Preserve the existing split header, complete source description, card interiors, icons and padding. A private overview root class scopes this alongside the unchanged Storage opt-in.

## Hot Water overview framed enquiry — 5 December 2026

Reuse the existing Continuous Flow/Gas Storage final enquiry treatment: pale-blue outer section, white rounded inset card with brand-blue top border, original content left and quote/phone pair right on desktop, stacked smaller layouts. Preserve heading, paragraph, actions and ID.

Lint and production build/TypeScript pass. Sixteen before/after browser cases cover the overview at 320/390/768/1024/1440px, every other Hot Water page at desktop, protected About/Contact/Gas Space Heaters and Home at three widths. Balanced hero alignment, preserved highlight/fact cards and images, four/two/one intro columns, CTA colours/radius/fitting buttons and native keyboard-exclusive FAQs pass. Complete source text, remaining markup, links, IDs, SEO and shared chrome/map are preserved. All 129 protected source/asset hashes match; protected page mains/geometry and Home PNGs at 390/768/1440px are exact. No overflow, unloaded images, browser errors or POSTs. All three desktop/mobile sections visually reviewed. Evidence: `.cache/qa/hot-water-overview/verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Contact details row — 5 December 2026

Omit only Talk to the Team's supporting photo and arrange its four existing contact cards in one desktop row from 1024px, two tablet columns and one phone column. Keep the original centred desktop header/description, icons, contact wording, card treatment and mobile stack.

## Contact Privacy section removal — 5 December 2026

Remove the separate full-width Privacy and this enquiry form section, including its heading, two paragraphs and photo. Preserve source/history and move its unchanged photography credits into a small native disclosure beneath the existing form, retaining the `privacy` anchor. The form's local-only notice and client behaviour remain unchanged; no extra replacement panel or photo is introduced.

Lint and production build/TypeScript pass. Nine before/after browser cases cover Contact at 320/390/768/1024/1440px, About desktop and Home at three widths. Responsive four/two/one columns, removed section/two photos, unchanged card/header/source/contact contents, remaining markup, form markup, credits, IDs, unique hrefs, SEO and shared chrome pass. All 128 protected source/asset hashes match; About/Home markup/geometry and Home PNGs at 390/768/1440px are exact. Invalid form input focuses the error summary; synthetic valid details show only the existing local-only notice, with zero POSTs. Photography disclosure opens/closes normally. No overflow, unloaded images or browser errors; desktop/mobile details visually reviewed. Evidence: `.cache/qa/contact-details-row/verification.json`, `source-before.json`, `image-inventory.json` and captures. Owned QA processes closed; local only, before Phase 5.

## About credentials without supporting image — 5 December 2026

The latest request removes only the Trade Credentials photo placement and puts the three existing boxes into one full-width desktop row. Reuse the native three/two/one desktop/tablet/phone grid while retaining horizontal icon/text alignment, 16px padding, source wording and the approved split header. All other About content, Aftercare and other pages remain. The photo asset is preserved; no new imagery or client code.

Lint and production build/TypeScript pass. Nine focused before/after cases cover About at 320/390/768/1024/1440px, Contact desktop and Home at three widths. Correct responsive rows and the single image omission pass; card/header/paragraph contents, remaining markup, text, links, IDs, metadata and shared chrome remain. All 128 protected source/asset hashes match. Protected page markup/geometry and Home PNGs at 390/768/1440px are exact. No overflow, missing images, browser errors or POSTs. Desktop/mobile visually reviewed. Evidence: `.cache/qa/about-credentials-row/verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## About credential rows — 5 December 2026

Only the three Trade Credentials cards become one-column stacked horizontal icon/text rows, with original borders, icons, wording and photo. The existing header columns and Aftercare alignment remain. Rows wrap naturally on phones; no source or asset changes. The subsequent spacing correction gives these three rows `1rem` (16px) padding at all widths, matching the existing compact card treatment instead of the larger vertical-card padding.

The padding-only follow-up passes lint, production build/TypeScript and nine focused browser comparisons: five About widths, Contact desktop and Home at 390/768/1440px. Row wrapping/alignment and unchanged source/remaining markup/images/SEO/shared chrome pass, with no overflow, missing images or browser errors. All 130 protected source/asset hashes match; Home screenshots remain exact. Desktop/mobile reviewed. Evidence: `.cache/qa/about-row-padding/verification.json` and captures; local only.

## Contact description restoration — 5 December 2026

Restore Talk to the Team's original description below its heading, centred on desktop and left aligned on phones. Remove the implicit first-card-introduction heading split; explicit section opt-ins retain About's approved header. Contact's four cards, photograph, form/privacy/credits and all other sections remain.

Lint and production build/TypeScript pass. Nineteen before/after browser cases cover both targets at 320/390/768/1024/1440px, six protected About/Contact/More neighbours at desktop and Home at 390/768/1440px. Horizontal row layout, icon/text centring, natural wrapping and restored description order pass. All text/images/links/IDs/SEO/shared chrome, remaining target markup, original card/photo contents and 129 protected source/asset hashes match. Protected page markup/geometry match; Home PNGs are byte-identical at all three widths. No overflow, unloaded images, browser errors or POSTs; both sections visually reviewed at desktop/mobile. Evidence: `.cache/qa/about-contact-rows/verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## About credentials and Aftercare — 5 December 2026

Only About's Trade Credentials header now uses the existing split treatment: eyebrow/H2 left and full description right from 768px, with a single reading-order stack on phones. Preserve its three cards and supporting photo. Aftercare now centres its text column vertically beside the unchanged photo, removing the top-heavy arrangement; mobile retains its text-then-image stack. All other sections/pages, source copy, imagery, links, metadata and shared chrome remain unchanged.

Lint and production build/TypeScript pass. Forty-four before/after browser cases cover About at 320/390/768/1024/1440px, every other page at desktop and Home at two extra widths. Column alignment, vertical centring and mobile stacking pass. About's remaining markup, credential heading/paragraph/card/photo markup, Aftercare markup, complete text, images, links, IDs, SEO and shared header/footer/map match. Other 37 page mains/geometry and all 128 protected source/asset hashes match; Home PNGs are exact at 390/768/1440px. Images load with no overflow, browser errors or POSTs. Desktop/mobile captures visually reviewed. Evidence: `.cache/qa/about-sections/verification.json`, `source-before.json` and section captures. Owned QA processes closed; local only, before Phase 5.

## About, Contact and More page flow — 5 December 2026

The authorised eight destinations are About, Contact, Service Areas, Our Work, Light Commercial, New Builds, Pricing/FAQs and All Services. Reuse the current white/pale-blue alternation, rounded photo-radius token, native point cards and inset final enquiry treatment. Suitable topic groups use three desktop columns, two tablet columns and one mobile column; smaller editorial groups retain their existing composition. Only the first card-based introductions on Contact, Light Commercial and New Builds use left eyebrow/heading and right description. Other informational descriptions, editorial stories and directory headings retain their established layouts. General final enquiries have contrasting inset panels, content left and stacked quote/phone actions right on desktop, with responsive stacking. Consolidate intermediate and pre-map marketing actions while keeping the Contact form's existing fallback pair.

All eight heroes and their geometry, source wording, metadata, IDs, useful destinations and native interactions are preserved. Contact's form/privacy/photography credits and Gallery's conceptual-image notice remain. Six general final-enquiry photo placements are omitted to match the compact CTA; no asset changes. Lint, production build/TypeScript and React review pass. Seventy-two browser cases cover the eight targets at 320/390/768/1024/1440px, the other 30 pages at desktop and Home at two additional widths. Protected page markup/geometry and shared header/footer/map match; Home screenshots are byte-identical at 390/768/1440px. All 125 protected source/asset hashes match. Responsive grids, surfaces, fitting CTAs, loaded images, native keyboard/single-open FAQs and Contact validation/local-only success pass with no overflow, browser errors or POSTs. Desktop and representative mobile compositions were visually reviewed. Evidence: `.cache/qa/secondary-pages/verification.json`, `source-before.json`, `image-inventory.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Maintenance dropdown inset CTAs — 5 December 2026

The final enquiries on the same three Maintenance submenu pages now consistently match the supplied Home Maintenance reference: white full-width outer section, pale-blue padded panel with the existing photo-radius token, left content and vertically stacked quote/phone actions on the right at desktop. Reuse the existing inset layout and tablet/mobile rules. Home Maintenance and Light Commercial already matched; only the Landlords plan's enquiry value changes from split to inset. No renderer, CSS, source copy, icon, asset, dependency, client or remote change. Earlier intro, grid, background and hero refinements remain.

Lint and production build/TypeScript pass. Eighteen browser comparisons cover all three CTAs at 320/390/768/1024/1440px plus protected Home, Maintenance overview and Residential at desktop. Computed panel/outer backgrounds, border/radius, padding, width, grid/gaps and action direction/alignment match the Home Maintenance reference exactly. Heading/paragraph/action markup, normalised text, links, IDs, SEO, non-enquiry markup and shared chrome/map are preserved. Home Maintenance and Light Commercial retain complete original main markup/geometry at every checked width; protected pages also match. Both actions fit without overflow, missing images or browser errors. All 128 source/asset files outside the plan retain their hashes. Desktop CTAs across all three pages and representative mobile panels were visually reviewed. Evidence: `.cache/qa/maintenance-cta/verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Maintenance intro-only split headings — 5 December 2026

The latest explicit screenshot request changes only the first Local Plumbing Team introduction on Home Plumbing Maintenance, Landlords/Property Managers and Light Commercial Maintenance. Reuse the existing two-column heading: eyebrow/H2 left, complete description right from 768px; phones stack in reading order. This supersedes only the intro-restoration decision below. Keep Booking Signs, Work Options and Why Choose Us restored, plus all existing card/photo compositions, six-card service grids, alternating backgrounds, native controls and the fixed Landlords hero.

Only the existing Introduction adapter condition changes. Lint and production build/TypeScript pass. Fresh before/after comparison covers 18 cases: all three targets at 320/390/768/1024/1440px plus Home, Maintenance overview and Residential at desktop. All markup outside the selected intro heading wrapper matches exactly, including every other section and hero. Complete heading/paragraph copy, card interiors, photo dimensions, links, IDs, SEO, background sequence and shared header/footer/map are preserved; protected page geometry is exact. All 128 other source/asset files retain their SHA256 hashes. Two-column alignment, mobile stacking, loaded images and no overflow/browser errors pass. All three desktop/mobile intros were visually reviewed. Evidence: `.cache/qa/maintenance-intro-only/verification.json`, `source-before.json` and captures. Owned QA processes closed; local only, before Phase 5.

## Earlier Maintenance correction and Landlords hero — 5 December 2026

The user's clarification limits split heading/description treatment to the six-service-card sections on the same three Maintenance dropdown pages. Restore Introduction, Booking Signs, Work Options and Why Choose Us descriptions beneath their headings, centred on desktop and stacked/left aligned on mobile as before. Keep the three-column service grids and alternating white/pale-blue section flow. The preceding broad heading treatment below is superseded; no other category's previously approved split layouts change.

Fix `/plumbing-landlords-property-managers/`'s hero through its existing split plan: heading, introduction, three business facts and quote/phone actions together in one column, unchanged photo beside them; phones stack copy then image. Preserve every source statement, photo file/provenance, contact destination, section anchor and metadata. The temporary `InnerReasons.splitHeading` option is removed and its original implementation restored.

Lint, production build/TypeScript and React review pass. A 52-case comparison against the archived pre-Maintenance snapshots verifies all three target pages at 320/390/768/1024/1440px, every other page at desktop, plus Home at 390/768px. All 60 restored informational headers, retained split service headings, responsive six-card grids, 135 alternating section instances, source/card/heading/paragraph contents, links, IDs, SEO, images and shared chrome/map pass. All non-hero markup outside the intentional wrappers/root class/column setting is preserved; protected pages and the other two Maintenance heroes retain exact markup/geometry. Landlords retains its original hero text, facts, actions and image source in the corrected arrangement. All 125 protected source/asset hashes match. Five focused hero checks additionally verify positive photo dimensions, loaded/visible imagery, correct column/mobile order and no overflow. The initial blank desktop image was a Chrome capture repaint artifact; captures now wait for paint after scrolling. Desktop/mobile hero and restored sections were visually reviewed. Evidence: `.cache/qa/maintenance-correction/verification.json`, `hero-verification.json` and section/hero captures. Owned QA processes closed; local only, before Phase 5.

## Earlier Maintenance heading layout — superseded 5 December 2026

Historical implementation, superseded by the correction above: the three submenu destinations initially received split headers in Introduction, Booking Signs, Work Options and Why Choose Us. The original verification below records that earlier state; these header placements have now been restored. The service-grid and background choices below remain current.

## Maintenance dropdown service grids — 5 December 2026

Each selected page's six source service topics form two rows of three from 1024px, two tablet columns and one mobile column. Existing card interiors, icons, borders, spacing, radius and source order remain. No extra topics, imagery, client code or dependencies are introduced.

## Maintenance dropdown background flow — 5 December 2026

After the unchanged pale-blue hero, the nine content sections alternate white/pale blue, beginning and ending white. Wrapped Process/FAQ sections inherit the same surface so the visible flow stays continuous. Photos, cards, decoration, enquiry variants, shared header/footer/map, copy, routes and metadata remain.

Lint, production build/TypeScript and React review pass. A fresh 52-case before/after comparison covers all three targets at 320/390/768/1024/1440px and every other page at desktop, plus protected Home at 390/768px. All 60 matching header instances, 15 responsive service grids and 135 content-section backgrounds pass, with native FAQ keyboard/exclusive behaviour intact. Heading/description markup, complete card interiors, source text, images, links, IDs, SEO, hero HTML/geometry and shared chrome/map are preserved; all remaining markup matches after excluding only the intended heading wrappers/root class/grid column setting. Every protected page's main markup/geometry matches exactly, including the Maintenance overview. SHA256 checks preserve all 125 source/asset files outside the four authorised code files. No overflow, unloaded images or browser errors. Representative desktop/mobile sections across all three pages were visually reviewed. Evidence: `.cache/qa/maintenance-dropdown/verification.json`, `source-before.json` and section captures. Owned QA server/browser closed; local only, before Phase 5.

## Continuous Flow framed enquiry — 5 December 2026

Only `/continuous-flow-hot-water/`'s final enquiry adopts the Gas Space Heaters framed CTA: pale-blue full-width section, padded white inset panel, existing 20px photo-radius token, thin outline and 3px brand-blue top border. Desktop content sits left and the native quote/phone pair right; tablet/mobile stack using the Gas reference's existing breakpoints and padding. Preserve the original Hot Water icon, heading, paragraph, anchors and actions. An explicit page condition in the Hot Water enquiry server section leaves other sections/pages unchanged; no global/shared style, source content, asset, dependency, client or remote change.

Five target-width checks pass within the 22-case CTA comparison. Computed outer/panel backgrounds, borders, radius, padding, width, columns, gaps and action alignment match the Gas reference exactly at 320/390/768/1024/1440px. Heading/paragraph/action markup, normalised text, links, IDs, metadata, non-enquiry markup and shared chrome/map are preserved. Both buttons fit the panel; no overflow, unloaded images or browser errors. Desktop/mobile visually reviewed; lint and production build/TypeScript pass. Evidence: `.cache/qa/gas-hot-water-cta/`. Local only, before Phase 5.

## Gas Storage framed enquiry — 5 December 2026

Only `/gas-storage-water-heaters/`'s final enquiry joins the same Gas-style white panel/pale-blue section and responsive content/action layout. Preserve the original Hot Water icon, complete source wording, quote/tel destinations, four-card introduction row, equipment hero and all other sections. Other Hot Water/Gas pages, Home and shared components remain unchanged.

Five target widths pass in the same 22-case run, alongside five reference-width checks and seven protected desktop pages, including all four other Hot Water pages. Panel styling matches the Gas reference exactly; copy, actions, links, anchors, SEO, non-enquiry markup and shared chrome/map match the baseline. Protected page markup/geometry are identical; photos load without overflow/errors. Desktop/mobile visually reviewed; lint/build/TypeScript pass. Evidence: `.cache/qa/gas-hot-water-cta/`; owned QA server/browser closed. No publishing or Phase 5.

## Gas Space Heater introduction columns — 5 December 2026

Only `/gas-space-heaters/`'s `gas-work-planned-around-the-property` introduction joins the existing split heading: eyebrow/H2 left, full description right from 768px, stacked in reading order on mobile. Its four unchanged cards form one desktop row from 1024px, two tablet columns and one mobile column. Reuse the existing shared heading presentation and the Gas-only four-column rule with a Heater-only root class. Preserve the plain hero points, three-column services grid, card styling, complete source wording and every other section/page.

Five target widths pass within the 19-case Heater/Storage comparison. Actual heading/description columns, left alignment, mobile stacking and four-card rows pass. Heading contents, paragraph markup, card interiors, remaining markup (excluding the new root class/heading wrapper), text, links, IDs, SEO and shared chrome/map remain exact. Protected page markup/geometry are unchanged; images load without overflow/errors. Desktop/mobile visually reviewed; lint, production build/TypeScript and React review pass. Evidence: `.cache/qa/heater-storage-intros/`. Local only, before Phase 5.

## Gas Storage introduction card row — 5 December 2026

Only `/gas-storage-water-heaters/`'s `local-experience-for-residential-plumbing-work` cards form one desktop row from 1024px, with two tablet columns and one mobile column. Keep its existing two-column heading/description wrapper exactly. A Storage-only root class and exact-section Hot Water CSS rule preserve other sections/pages, equipment hero, all copy and existing card styles. No shared/global CSS, source content, asset, dependency, client or remote change.

Five target-width checks and nine protected desktop comparisons pass in the same 19-case run. Header markup, all card interiors, remaining markup/copy, links, anchors, metadata and shared chrome/map match the baseline after excluding the new root class. Correct responsive rows, preserved protected geometry, loaded images and no overflow/errors pass. Desktop/mobile visually reviewed; lint, build/TypeScript and React review pass. Evidence: `.cache/qa/heater-storage-intros/`; owned QA server/browser closed. Local only, before Phase 5.

## Gas Space Heater service grid — 5 December 2026

Only `gas-space-heaters-in-wellington` on `/gas-space-heaters/` opts into the existing three-column service cards. Six source topics form two desktop rows of three, with two tablet columns and one mobile column. Preserve card styling, all wording/order and specialist-servicing referrals, the plain hero points, other sections and earlier Gas refinements. Only its exact page/section condition changes in the Gas server renderer; no CSS, source content, image, dependency, client, shared or remote change.

Five target-width checks (320/390/768/1024/1440px) pass within the 19-case Heater/Continuous Flow browser comparison. Complete card interiors and all markup outside the grid's column setting, source text, links, IDs, SEO and shared chrome/map match exactly. Responsive rows, loaded photos and no overflow/errors pass; desktop/mobile visually reviewed. Lint, production build/TypeScript and React review pass. Evidence: `.cache/qa/heater-flow-grids/`. Owned QA processes closed; local before Phase 5.

## Continuous Flow service grid — 5 December 2026

Only `continuous-flow-hot-water-installation-in-wellington` on `/continuous-flow-hot-water/` opts into the same three-column cards, preserving its six complete topics in two desktop rows, two tablet columns and one mobile column. The existing SystemMatrix server section receives the page record for an explicit page/section guard. Equipment hero, other sections, other Hot Water pages, category card styling and all source/technical wording remain unchanged. No CSS, content, image, client, dependency, shared or remote change.

Five target widths pass in the same 19-case comparison, plus nine protected desktop pages including Home and all five other Hot Water pages. Card interiors, remaining markup/copy, links, anchors, SEO and shared chrome/map match the baseline; protected page markup/geometry remain exact. No overflow, unloaded images or browser errors. Desktop/mobile visually reviewed; lint, build/TypeScript and React review pass. Evidence: `.cache/qa/heater-flow-grids/`. Local only, before Phase 5.

## Gas Space Heater hero points — 5 December 2026

Only `/gas-space-heaters/` joins Gas Safety's existing plain hero-highlight presentation. Move Room and Position Checks, Existing Gas Supply and Appliance Servicing Referrals directly after the description and before the quote/phone actions. Use the same small decorative flame icons, semantic list, spacing and unboxed treatment; omit this page's former separate highlight-card row. Preserve its unique photograph, business-fact cards, complete source wording and other sections/pages. Only the server renderer's existing opt-in condition changes; no CSS, content, image, dependency, client, shared or remote change.

Lint and production build/TypeScript pass. Twelve browser cases cover Space Heaters at 320/390/768/1024/1440px plus Home and all six other dedicated Gas pages at desktop. Three original points, correct description/list/action order and absence of item/icon boxes pass. Non-hero markup, source words, links, IDs, SEO, hero fact cards and shared chrome/map match the baseline; protected page markup/geometry remain exact. No overflow, unloaded photos or browser errors. Desktop/mobile heroes visually reviewed. Evidence: `.cache/qa/gas-space-heater-hero/`; owned QA processes closed. Local only, before Phase 5.

## Cooking introduction desktop row — 5 December 2026

Only `gas-work-planned-around-the-property` on `/gas-cooking-appliances/` places its four existing informational cards in one row from 1024px. Retain two tablet columns and one mobile column so the complete statements remain readable. Reuse existing card dimensions, spacing, icons and corner treatment. A Cooking-only root class and exact-section CSS rule scope the desktop override; the separate six-card Cooking services grid and all other sections/pages retain their layouts. No shared/global style, stored copy, image, dependency, client or remote change.

Lint and production build/TypeScript pass. Eleven browser cases cover Cooking at 320/390/768/1024/1440px and protected Home/Gasfitting/LPG/Gas Safety/Gas Appliance/Fireplace at desktop. Measured card rows are four singles, two pairs and one row of four at the corresponding widths. Card interiors, remaining markup, text, links, IDs, SEO, alternating backgrounds and shared chrome/map match the baseline after excluding the new presentation class; protected page markup/geometry remain exact. No overflow, unloaded images or browser errors. Desktop/mobile sections visually reviewed. Evidence: `.cache/qa/gas-cooking-intro-row/`; owned QA processes closed. Local only, before Phase 5.

## Gas Fireplace service grid — 5 December 2026

Only `gas-fireplace-in-wellington` on `/gas-fireplaces/` joins the established three-column service-card layout. Its six unchanged topics form two desktop rows of three, two tablet columns and one mobile column. Keep the existing card spacing, rounded corners, icons, source wording/order and specialist-servicing referral. Only the exact page/section condition in the Gas server renderer changes; other sections/pages and the preceding Gas refinements remain unchanged. No CSS, content, asset, dependency, client, shared or remote change.

Lint and production build/TypeScript pass. Eleven browser cases cover Fireplace at 320/390/768/1024/1440px and protected Home/Gasfitting/LPG/Gas Safety/Gas Appliance/Cooking at desktop. Card interiors, all markup outside the column setting, text, links, IDs, SEO, alternating surfaces and shared chrome/map match the baseline; protected page markup/geometry remain exact. Responsive rows, loaded images and no overflow/browser errors pass. Desktop/mobile captures visually reviewed. Evidence: `.cache/qa/gas-fireplace-grid/`; owned QA processes closed. Local only, before Phase 5.

## Gas Cooking service grid — 5 December 2026

Only `gas-cooking-appliances-in-wellington` on `/gas-cooking-appliances/` joins the existing three-column service-card presentation. Its six unchanged topics form two desktop rows of three, with two tablet columns and one mobile column. Reuse existing card spacing, icons, borders and corner radii, preserving wording/order, all other sections, the unique cooking-planning hero and the prior page refinements. No additional items are invented. Only the explicit page/section condition in the Gas server renderer changes; no CSS, source content, asset, dependency, client, shared or remote change.

Lint and production build/TypeScript pass. Ten browser cases cover Cooking at 320/390/768/1024/1440px plus protected Home/Gasfitting/LPG/Gas Safety/Gas Appliance at desktop. Measured rows are six single cards, three pairs and two triples at the corresponding widths. Complete card interiors, all markup outside the column setting, copy, links, IDs, SEO, alternating surfaces and shared chrome/map match the baseline; protected page markup/geometry remain exact. Images load without overflow or browser errors. Desktop/mobile captures visually reviewed. Evidence: `.cache/qa/gas-cooking-grid/`; owned QA processes closed. Local only, before Phase 5.

## Matching Gas Safety hero corners — 5 December 2026

The Gas Safety hero content panel uses `--radius-photo`, matching all four 20px corners of its adjacent photograph at every width. Reuse established tokens for matching visual elements in future approved changes; the preference is recorded in AGENTS. Only the existing records-hero CSS rule changes. Nine local browser cases confirm matching corners at 320/390/768/1024/1440px and unchanged protected Home/Gasfitting/Gas Appliance/LPG pages at desktop. Markup, geometry, source wording, links, SEO, plain points and shared chrome/map remain exact; images load without overflow or browser errors. Lint and build/TypeScript pass; desktop visually reviewed. Evidence: `.cache/qa/gas-safety-radius/`. Local only, before Phase 5.

## Gas Safety hero points — 5 December 2026

Only `/gas-safety-certification/` moves its three existing assessment highlights into the hero copy, directly after the description and before the quote/phone actions. Use a semantic plain list with small decorative flame icons; no item boxes, icon enclosures, borders or shadows. Remove this page's former separate highlight-card row. Preserve the pale hero-copy panel, photograph, three business-fact cards, complete source wording and all remaining sections/pages. An explicit slug guard and private Gas CSS classes scope this local presentation exception; no global/shared, content, asset, dependency, client or remote change.

Lint and production build/TypeScript pass. Nine browser cases cover this page at 320/390/768/1024/1440px and protected Home/Gasfitting/Gas Appliance/LPG at 1440px. All three original points are present once, after the description and before both actions, with transparent unbordered list items. Non-hero markup, source words, links, IDs, SEO, hero fact cards and shared header/footer/map match the baseline. Protected pages retain exact markup/geometry, including the previous Gas Appliance grid. No overflow, unloaded images or browser errors; desktop/mobile heroes visually inspected. Evidence: `.cache/qa/gas-safety-hero/`; owned QA processes closed. Local only, before Phase 5.

## Gas Appliance Installation service grid — 5 December 2026

Only `gas-appliance-installation-in-wellington` on `/gas-appliance-installation/` opts into the existing three-column card grid. Its six source topics form two desktop rows of three, with two tablet columns and one mobile column. Keep the existing cards, icons, wording, order and section styling. No additional topics are invented to make nine cards. Other sections/pages, shared chrome/map, source content, SEO and native interactions remain unchanged. Local only, before Phase 5.

Lint and the production build with TypeScript pass. Ten browser cases cover this page at 320/390/768/1024/1440px and protected Home/Gasfitting/LPG/Space Heaters/Cooking at 1440px. Complete card interiors and all page markup outside the selected grid's column setting match the baseline, along with source text, links, anchors, SEO, alternating backgrounds and shared header/footer/map. Protected page geometry is identical; images load without overflow or browser errors. Desktop/mobile section captures were visually inspected. Evidence: `.cache/qa/gas-appliance-grid/`; owned QA processes are closed.

## Residential white enquiry panel — 4 December 2026

The latest screenshot request gives only `/residential-plumbing/`'s final enquiry the same white inset panel treatment as Gas: retain the pale-blue outer section, add a padded white rounded inner container with a thin outline and brand-blue top border. Preserve existing wording, stacked desktop quote/phone actions, responsive wrapping and every other section/page. The existing Residential-only enquiry class scopes the CSS change; no markup, content, image, dependency, client or remote changes. Local before Phase 5. Evidence: `.cache/qa/residential-white-enquiry/`.

Lint/build/TypeScript and focused checks at 320/390/1440px pass. Outer/inner colours, rounded padding, blue top border and both contact actions are correct; panel contents match the existing baseline exactly and there is no horizontal overflow. Desktop output was visually inspected; owned QA processes are closed.

## White Gas enquiry panels — 4 December 2026

The latest screenshot correction keeps the pale-blue outer enquiry section on all seven dedicated Gas pages and makes the inner quote panel white. Reuse the existing padded, rounded panel treatment for the common inner container, preserving the framed two-column and open stacked enquiry variants. Existing framed panels retain their padding/borders; the open variants now have the same white inset surface and comfortable side/bottom padding. Only the Gas CSS Module changes; copy, actions, backgrounds elsewhere, source facts, imagery, other categories and shared chrome/map remain unchanged. Local only, before Phase 5. Evidence: `.cache/qa/gas-white-enquiry/`.

Lint/build/TypeScript and 14 focused checks pass across all seven pages at 390/1440px. Every outer section remains pale blue and every inner panel is white, padded and rounded. Enquiry HTML/copy and both contact actions match their existing baselines exactly; no horizontal overflow. Framed and open desktop panels were visually inspected. Owned QA processes are closed.

## Residential Plumbing three-section refinement — 4 December 2026

The latest three screenshot corrections apply only to `/residential-plumbing/`. Its Trusted Plumbing Experts introduction opts into the existing split heading: eyebrow/H2 left, full description right, stacking on mobile. Plumbing Services uses the established heading/description-with-photo composition above six full-width cards (three desktop columns, two tablet, one mobile); the photograph follows the adjacent copy height from 768px. The final Plumbing Enquiries section receives the existing full-width pale-blue background token.

Keep the hero, remaining sections, other pages, source copy, images/provenance, anchors, URLs, SEO and native quote/phone interactions unchanged. The page slug and exact service-section ID guard the renderer choices; a private enquiry class supplies its background without changing shared/global CSS. No content, asset, dependency, client or remote change; local before Phase 5. Evidence: `.cache/qa/residential-refinement/`.

Lint/build/TypeScript and eight browser cases pass: Residential at 320/390/768/1024/1440px plus protected Home/Bathroom/Water Quality at 1440px. Intro columns and mobile stacking, six-card responsive grid, image/copy height alignment, full-width pale enquiry background, loaded photos and no overflow pass. Main markup outside the three authorised areas, complete text, links, IDs, metadata and shared chrome/map match the baseline; the hero geometry and protected page markup/layouts remain exact. No page errors. All three desktop section captures were visually inspected; owned QA processes are closed.

## Gas Safety hero borders and introduction — 4 December 2026

The latest two screenshot corrections apply only to `/gas-safety-certification/`. Remove the records hero variant's extra left border and the horizontal border above its service highlights, retaining the pale copy panel, source text, photo, facts and actions. Its first content section (`gas-work-planned-around-the-property`, the second page section including the hero) now opts into the existing two-column header: eyebrow/subheading and H2 on the left, full description on the right. Mobile stacks the heading and description.

Only this page uses the Gas records hero variant, and the intro opt-in is explicitly guarded by its slug. Preserve all other pages/sections, cards, source wording and conditional certification claims, images/provenance, metadata, URLs, native controls and alternating section colours. No shared/global CSS, content, asset, dependency, client or remote changes. Local only, before Phase 5. Evidence: `.cache/qa/gas-safety-refinement/`.

Lint/build/TypeScript and eight browser cases pass: Gas Safety at 320/390/768/1024/1440px and protected Gasfitting/LPG/Home at 1440px. The hero's left and highlight-strip borders measure zero; the intro has two aligned columns from 768px and one mobile column. All main markup outside the changed intro heading wrapper, source text, links, IDs, metadata, shared chrome/map and nine alternating colours remain exact. Protected page markup/geometry are identical, including the LPG three-column grid. Images load without overflow or page errors. Both requested desktop sections were visually inspected; owned QA processes are closed.

## LPG service-card grid — 4 December 2026

The latest screenshot request places the six existing cards in `lpg-gas-bottle-installation-in-wellington` on `/lpg-gas-bottle-installation/` into two rows of three on desktop. Tablet retains two columns and mobile one. Only this page's service-card column choice changes; preserve the six complete source topics, all other sections/pages, alternating backgrounds, images, metadata, links and interactions. No additional service item is invented to make nine cards. Local only, before Phase 5. Evidence: `.cache/qa/lpg-service-grid/`.

Lint/build/TypeScript and three focused checks pass at 390/768/1440px. Measured card rows are 1/1/1/1/1/1, 2/2/2 and 3/3 respectively, with no horizontal overflow. All six card interiors and all main markup outside their grid match the existing baseline exactly; source text and the nine alternating section backgrounds are preserved. The desktop grid was visually reviewed; owned QA processes are closed.

## Gas alternating section backgrounds — 4 December 2026

The latest request restores consistent alternating surfaces across all seven dedicated Gas pages. After the existing white hero, the nine content sections alternate pale blue / white, beginning and ending with the existing pale-blue token. Gas-only CSS applies the colour to the direct content section/wrapper by position; wrapped Process/FAQ sections inherit that same surface so shared component defaults cannot interrupt the sequence.

This is a background-colour correction only. Preserve Gas heroes, section geometry, cards, images, decoration, typography, technical/source wording, service boundaries, links, SEO and functionality. Home, the shared Plumbing/Hot Water Gas-menu destinations, other pages, global styles and shared header/footer/map remain unchanged. No renderer, data, asset, dependency, client or remote change; local before Phase 5. Evidence: `.cache/qa/gas-section-backgrounds/`.

Lint/build/TypeScript pass. A fresh 33-case baseline and 22-case final check cover all seven Gas pages plus Home and the three shared menu destinations at 390/1440px. All 126 Gas section instances follow the exact pale-blue/white sequence, including their visible Process/FAQ children, at full viewport width. Every page's main/shared markup, text, links, IDs, SEO, loaded images and measured geometry match the baseline exactly; no overflow or page errors. Representative pale-blue/white sections and the final enquiry were visually inspected. Owned QA processes are closed.

## Hot Water Repairs Booking Signs section — 4 December 2026

The latest follow-up applies only to `when-to-get-the-system-checked` on `/hot-water-repairs-replacements/`. Place the existing cupboard-assessment photograph on the left and the heading, description and three plain points on the right. The subsequent icon correction replaces circle bullets with small 18px blue water, hot-water and tools symbols, without boxes/cards. Decorative SVGs remain hidden from assistive technology, and the native list retains an explicit list role. At 768px and above, image and copy heights align; mobile stacks the image and text. This is an explicit exception to the general informational-card treatment for this section only. Preserve every source point, heading, lead, image/provenance and section anchor; no additional CTA or business claim.

An explicit page/section guard in the Hot Water renderer and private CSS Module classes preserve the other pages and sections, including the new heroes and long-description heading layouts. No shared/global style, source copy, metadata, route, dependency or client-code change. Local only, before Phase 5. Current evidence: `.cache/qa/hot-water-repairs-normal-points/`; the preceding card variant is retained in `.cache/qa/hot-water-repairs-booking/`.

The preceding normal-list layout passed lint/build/TypeScript and seven browser cases, covering Repairs/Replacements at five widths and protected Home/Heat Pump pages at 1440px. The icon follow-up also passes lint/build/TypeScript and two focused checks at 390/1440px: all three icons measure 18px, use a 10px text gap, remain decorative/nonfocusable and replace the disc markers without cards. Source text and all markup outside this section match exactly; the image loads and there is no overflow. The desktop icon layout was visually inspected. Evidence: `icon-verification.json` and `section-1440-icons.png` in the current QA directory. Owned QA processes are closed.

## Hot Water long-description section headings — 4 December 2026

The latest screenshot request changes the six Hot Water pages' long Local Plumbing Team introductions. Place the eyebrow/subheading and H2 in the first column, with the complete introduction in the second, both left aligned. Below 768px, stack the title and description in reading order. Keep the existing cards and supporting image composition below the header. Short descriptions retain their existing presentation.

`InnerPointsSection` has an optional server-only `splitHeading` presentation flag, defaulting to false. Only the Hot Water assessment-brief adapter opts in when its source paragraph text exceeds 240 characters; all six current Local Plumbing Team intros qualify. The new CSS Module classes apply only to those opted-in headers. Preserve all hero designs, other sections/pages, source wording, metadata, anchors, images/provenance and native functionality. Local only, before Phase 5. Evidence: `.cache/qa/hot-water-section-headings/`.

Lint/build/TypeScript and the React component review pass. A fresh 27-case baseline and 39-case final browser check cover the six Hot Water pages at 320/390/768/1024/1440px and protected Home/New Builds/Gasfitting at three widths. Actual title/eyebrow alignment, two desktop/tablet columns, one mobile column, complete descriptions and card spacing pass. Every remaining main element matches exactly when only the changed heading wrapper is excluded; text, IDs, links, SEO, images and shared header/footer/map are preserved. All six hero geometries match at baseline widths, and protected page markup/geometry remain identical. No overflow or page errors. Desktop/mobile section captures were visually inspected; owned QA processes are closed.

## Hot Water equipment showcase heroes — 4 December 2026

The latest request replaces the preceding five dropdown heroes with a more distinctive category design. Use a rounded brand-blue content panel with the existing white heading/eyebrow, source introduction and quote/phone actions beside a larger equipment photograph. Three source-based service highlights overlap the lower edge in compact white cards; the three unchanged business facts form quieter open icon rows below. Tablet/mobile stack the blue panel and photo, retaining readable highlights, photo crops and native actions. The white primary/white-outline secondary treatments are scoped to the blue panel; keyboard focus remains visibly white.

Scope remains the five previously selected Hot Water dropdown destinations. The `/hot-water/` overview, all sections below those five heroes, other pages, shared chrome/map, source copy/plans, image files/provenance, routes, SEO and functionality remain protected. Only the category renderer and its CSS Module change, with responsive image widths adjusted to the larger photo. No client code, dependency, new image, remote mutation, publishing or Phase 5 work. Evidence: `.cache/qa/hot-water-showcase/`.

Lint/build/TypeScript and 39 browser cases pass: all five heroes at 320/390/768/1024/1280/1440px, plus protected Home/Hot Water overview/Gasfitting at 390/768/1440px. Source headings, introductions, all six source points per hero, unique photos, links, IDs, SEO and shared chrome/map are preserved. Non-hero markup and all protected page markup/geometry match exactly. Highlight overlap, minimum text room, photo loading, button fit and white keyboard focus pass without overflow or page errors. Desktop/mobile quote links reach Contact `#quote`; zero POSTs. All five desktop hero compositions and representative mobile output were visually reviewed. Owned QA processes are closed.

## Five Hot Water dropdown heroes — 4 December 2026

The latest screenshot request updates only the heroes on Heat Pump Hot Water, Continuous Flow Hot Water, Electric Hot Water Cylinders, Gas Storage Water Heaters and Hot Water Repairs and Replacements. At desktop widths, the existing unique equipment photograph sits beside the heading, introduction, three source-based highlights and quote/phone actions. Remove the former separate white equipment/highlight enclosure. Highlights follow the description in compact icon cards; retain all three business facts in a full-width row below with matching 32px spacing. Tablet/mobile stack the content and photograph, retaining 28px mobile spacing and readable source points.

The `/hot-water/` overview, every section below each affected hero, other pages, shared navigation/header/footer/map, global CSS, source content, plans, image files/provenance, SEO, URLs and native interactions remain unchanged. The category renderer/CSS Module scope this layout to the five existing dropdown destinations; responsive image sizes match their new display widths. All work is local before Phase 5. Evidence: `.cache/qa/hot-water-heroes/`.

Lint/build/TypeScript pass. A fresh 27-case baseline and 37-case final browser check cover all five updated pages at 320/390/768/1024/1440px plus Home, Hot Water overview, Gasfitting and New Builds at 390/768/1440px. Every source hero heading/introduction, three topic highlights, three business facts, unique hero image, link, anchor and SEO signature is retained. Non-hero main markup matches exactly; all checked protected main markup and geometry, and every shared header/footer/map, remain identical. Photos load, highlights follow descriptions, buttons fit, desktop photo/copy heights align and no overflow or page errors occur. The five desktop hero captures and representative mobile layout were visually inspected. Owned QA processes are closed.

## New Builds hero image padding — 4 December 2026

The latest screenshot request removes the extra gap beneath the full-width hero image on `/new-builds/`. A New Builds-only hero class removes the fact wrapper's additional margin/padding, leaving the same existing gap above and below the photograph: 32px from 768px, 28px on mobile. Preserve image dimensions/crop, all copy, CTA/fact cards, remaining page sections and other pages. Existing Drainlaying/Bathroom spacing remains. Local only, before Phase 5. Evidence: `.cache/qa/new-builds-hero-spacing/`.

Lint/build/TypeScript and seven browser cases pass. Both image gaps measure 28px at 320/390px and 32px at 768/1024/1440px. Photograph geometry is unchanged at all three baseline widths. Remaining New Builds markup, checked Home/Bathroom markup, source text, links, SEO and shared header/footer/map match exactly. Images load with no horizontal overflow. The final desktop hero capture was visually reviewed; owned QA processes are closed.

## Water Filter Installation section — 4 December 2026

The latest screenshot request applies the established balanced composition only to `installing-under-bench-whole-house-and-tank-water-filters` on `/water-filter-installation/`. Place the heading/description beside the existing photo, followed by all six unchanged service cards across the content width. Photo height follows the adjacent copy from 768px; the card grid uses three desktop, two tablet and one mobile column. All source copy, imagery/provenance, URLs, anchors, metadata and functionality remain. Existing Bathroom and Water Quality compositions are retained exactly; other sections/pages are unchanged. Local only, before Phase 5. Evidence: `.cache/qa/filter-installation-layout/`.

Lint/build/TypeScript and seven browser cases pass: Installation at 320/390/768/1024/1440px, plus Home and Water Quality at 1440px. Six cards, full-width grid, responsive columns, photo/content height alignment, loaded images and absence of overflow pass. All remaining Installation main markup matches its baseline; checked protected page markup and geometry, source text, links, SEO and shared chrome/map match exactly. The desktop section capture was visually reviewed; owned QA processes are closed.

## Water Quality & Filters section — 4 December 2026

The latest screenshot correction applies to `water-quality-and-filters-in-wellington` on `/water-quality-filters/`. Reuse the existing balanced Bathroom services composition: heading/description and the existing filtration photo above a full-width six-card grid. The side-by-side photo follows the copy height; cards use three desktop columns, two tablet columns and one mobile column. All source text, image/provenance, links, anchors and interactions remain. Only this explicit page/section joins the existing presentation branch; other sections and pages retain their layouts. Local only, before Phase 5. Evidence: `.cache/qa/water-filter-layout/`.

Lint and the production build including TypeScript pass. Eleven browser cases cover this page at 320/390/768/1024/1440px plus Home and Bathroom Renovations at 390/768/1440px. Six cards, full-width grid, responsive column counts, photo/content height alignment, loaded images and no overflow pass. All other Water Quality & Filters main markup remains identical when the selected section is excluded; protected Home/Bathroom main markup and geometry match exactly. Page text, links, SEO and shared header/footer/map are unchanged. Desktop/mobile captures were visually reviewed; owned QA processes are closed.

## Bathroom Renovations hero image gaps — 4 December 2026

The latest screenshot request makes the gap below this page's full-width hero photograph equal to the existing gap above it. A Bathroom-only hero class removes the facts wrapper's additional top margin/padding, retaining the existing 32px desktop/tablet and 28px mobile grid/flex gaps. Preserve photograph dimensions/crop, copy, CTA/fact cards, all other sections and other pages. The existing Drainlaying rule retains its previous effect. Local only, before Phase 5; evidence: `.cache/qa/bathroom-hero-spacing/`.

Lint/build/TypeScript and eight browser cases pass. Measured gaps match exactly at 320/390px (28px each) and 768/1024/1440px (32px each). Hero photograph geometry is unchanged at the three baseline widths. All remaining page markup, checked Home/Drainlaying/Leaks markup, text and shared chrome/map remain identical; images load and no horizontal overflow occurs. The final desktop hero capture was visually inspected; owned QA processes are closed.

## Bathroom Renovations services section — 4 December 2026

The latest single-page screenshot correction applies only to `plumbing-work-for-wellington-bathroom-renovations` on `/bathroom-renovations/`. Pair its existing heading/description with the existing basin photograph, followed by all six unchanged service cards across the full content width. Use three card columns on desktop, two on tablet and one on mobile. This removes the empty area beneath the former narrow photo column. An explicit page/section branch and private CSS Module classes leave every other section and page unchanged. Source copy, photo/provenance, anchors, links and functionality are retained; local only, before Phase 5. Evidence: `.cache/qa/bathroom-services/`.

The subsequent height correction makes the side-by-side photograph follow the adjacent heading/description height from 768px, removing its larger intrinsic aspect-ratio height. The frame and cover crop remain; mobile retains its natural image ratio. This is scoped to the same section's existing private CSS classes.

Height follow-up verification: lint/build/TypeScript and seven browser cases pass. At 1440px the photo frame and copy both measure 207.92px high; tablet/compact-desktop heights also match their adjacent copy. Five target widths (320/390/768/1024/1440px) retain all six cards, correct column counts, loaded images and no overflow. Mobile frame heights, all other Bathroom Renovations main markup, and checked Home/Leaks markup remain unchanged. Evidence: `height-verification.json` and `section-1440-height-after.png` in the same QA directory.

Lint and the production build including TypeScript pass. Twenty browser cases cover this page at 320/390/768/1024/1440px and Home, Drainlaying, Leaks, Hot Water and Gasfitting at 390/768/1440px. The selected section retains six cards and its photograph; responsive columns, loaded images and absence of overflow pass. All remaining Bathroom Renovations main markup matches the baseline exactly when the selected section is excluded. Protected pages retain exact main markup and measured geometry; text, links, SEO and shared header/footer/map match throughout. No browser page errors. Desktop/mobile section captures were visually reviewed; owned QA processes are closed.

## Split hero points after the description — 4 December 2026

The latest screenshot request moves the three existing hero facts into the content column immediately after its description and before the quote/phone actions. Apply this to the 14 Plumbing/Maintenance service pages using `split` or `leading` heroes. Reuse the existing icon cards in one compact, left-aligned column at every viewport; remove their former full-width row below the hero photograph. Preserve their exact text and order.

The four broad-photo service heroes, dedicated Hot Water/Gas compositions, general-information pages, Home and shared header/footer/map remain unchanged. Only the service renderer and its scoped CSS Module change; source copy, imagery, URLs, SEO and native interactions remain. Local only, before Phase 5. Verification evidence: `.cache/qa/hero-facts/`.

Lint and the production build (including TypeScript) pass. All 14 affected pages pass 42 placement/alignment checks at 320/768/1440px. A separate 43-case baseline comparison covers representative changed and protected pages at 320/390/768/1024/1440px, checking copy, facts, anchors, links, SEO, shared markup, loaded images, compact-card readability and Home-style process/FAQ presence. Home's main HTML and screenshots match exactly at 390/768/1440px. The supplied page's desktop/mobile hero captures were visually inspected. Owned local QA servers/browsers are closed.

## Home section spacing on inner pages — 4 December 2026

The latest request applies Home's responsive section padding across all 37 inner pages. Reuse the existing inner token, which already matches Home: `--inner-section-space:clamp(2.5rem,4vw,3.5rem)` (40px at mobile/tablet reference widths, 40.96px at 1024px and 56px at 1440px). Plumbing/Maintenance, Hot Water, Gas and card sections now alias this same token instead of separate larger ranges; Process/FAQ sections use it directly. Remove category mobile overrides and the shorter 32px enquiry top-padding exceptions so content sections have matching top/bottom padding.

This changes outer section padding only. Preserve category/page layouts, hero padding and the corrected Drainlaying image gaps, internal card/image/enquiry-panel padding, source copy, photos and interactions. Home, global CSS and shared header/footer/map remain unchanged. Local only, before Phase 5. Evidence: `.cache/qa/section-spacing/`.

## Drainlaying hero spacing — 4 December 2026 correction

Latest screenshot correction applies only to `/drainlaying-drainage/`. Remove the fact-row's additional 24px margin and 20px padding so the existing hero gap is equal above and below its photograph: 28px below 768px, 32px from 768px. A page-specific CSS Module class preserves all other service variants and global styles. Content, imagery, SEO, CTAs and shared chrome remain unchanged. Production build/TypeScript and 17 before/after viewport checks pass; six protected pages retain identical markup/geometry and Home's mobile/desktop PNGs match exactly. Evidence: `.cache/qa/drain-hero-spacing/`. Local only, before Phase 5.

## Inner-page card refinement — 4 December 2026 follow-up

The latest five screenshot corrections apply to all 37 inner pages, including Hot Water, Gas and the six general-information pages. This supersedes the preceding category-only freezes for these requested section treatments. Home, shared header/navigation/footer/map and global CSS remain protected. The screenshots identify rejected layouts; they do not supply replacement business copy.

Plain informational points now use bordered white cards with small blue icon boxes. Introductory sections combine a centred heading/lead with a card grid and relevant framed image where one already exists. Warning/preparation and options sections use compact two/three-column card grids instead of bare checkmark lists. Service-topic cards retain all original headings and detail. Why Choose Us uses a distinct four-card benefit composition, with one brand-blue feature card; pricing uses quieter white information cards. Existing category heroes, unique hero photography, equipment presentation, technical-topic emphasis and final enquiry variations remain.

Our Process reuses the unchanged Home process component: faucet illustration, outlined step symbols, number badges and connected steps, arranged in five desktop columns, two tablet columns and one mobile sequence. FAQs reuse Home's centred heading and rounded pale accordion boxes, with its native exclusive keyboard behaviour and restrained existing decoration. These common sections intentionally follow Home rather than retaining the former category-specific rail/FAQ variants. No new section, claim, animation, dependency or customer-facing layout label is added.

`inner-presentation.tsx` and its CSS Module provide reusable cards, image boxes, points, benefits, pricing, process and FAQ sections. The scope class is attached only to the dynamic inner-page main. Supporting service images move into relevant card/image compositions without duplication; the Pricing FAQ's supporting photo is omitted to match Home's FAQ composition. All asset files and source records remain unchanged. Evidence and the five original screenshot references are under `.cache/qa/inner-cards/` and `references/inner-cards/` respectively. Local only, before Phase 5.

## Gas category identity — 4 December 2026 follow-up

The seven dedicated Gas pages receive a technical, safety-focused category renderer and CSS Module. Home, all six Hot Water pages, Plumbing, Maintenance, unrelated pages, shared chrome/map, global CSS and stored business/SEO content are protected. Shared Hot Water/Plumbing destinations in the Gas dropdown retain their existing renderers. Work remains local before Phase 5.

Use Home's Manrope, existing brand blue/ink/white/pale-blue surfaces, effective 80rem width, heading scale, CTA styling and rounded photography. Gas compositions centre on an installation/assessment brief, source-supported oversight and paperwork statements, open technical schedules, preparation/site checks and distinct process/FAQ layouts. Overview, appliance, supply, heating-project and records/checking pages have explicit related variants. No warning-colour system, invented certification seal, regulation/clearance figure, emergency advice or additional safety claim is introduced. Existing service boundaries, including specialist-servicing referrals and conditional paperwork, remain in full.

Existing relevant photography is retained. Cooking uses the existing cooktop-planning photo for a unique hero instead of reusing Home's collage image, removing that photo's duplicate supporting placement. No protected image or asset file changes. Fresh baselines and verification are under `.cache/qa/gas-design/`.

## Hot Water category identity — 4 December 2026 follow-up

The latest request strengthens the six Hot Water pages exclusively. They use a dedicated category renderer/CSS Module while preserving Home, all other categories, shared chrome/map, source copy, metadata and interactions. The reference remains Home's Manrope, blue/white/pale palette, effective 80rem width, heading scale, buttons and rounded imagery. Equipment heroes retain relevant existing files; the overview uses the existing cupboard-assessment photo to avoid reusing the homepage collage image. Its former supporting placement is removed, leaving three relevant supporting photos and preserving the site-wide three-use limit.

The composition centres on a white equipment presentation within the pale hero, three concise highlights taken verbatim from each page's existing service headings, open system/specification matrices, symptoms, three-way decision panels and compact installation timelines. Overview, equipment and fault pages have explicit related variants. Introductory copy becomes an assessment brief rather than another generic heading-left/copy-right band. Supporting photographs appear only in the assessment/symptom context; the comparison and decision sections carry the meaning without repeated split photos. Pricing uses an open scope breakdown and FAQs retain native exclusive disclosure behaviour.

Use the existing system-selection, capacity, location, supply, fault and repair/replacement wording. No efficiency ratings, product specifications, pressure categories or performance claims are inferred. There is no supported mains-versus-low-pressure comparison in the supplied Hot Water copy. Changes remain local before Phase 5. Fresh before/after evidence belongs in `.cache/qa/hot-water-design/`, separate from the preceding service-wide refinement.

## Service-page design plan — 4 December 2026

The latest request protects Home, header/navigation, footer and map. Presentation changes cover the 31 pages in the Plumbing (14), Hot Water (6), Gas (7) and Maintenance (4) navigation categories only. Shared Gas dropdown destinations retain their canonical Plumbing/Hot Water category. Six unrelated inner pages retain their renderer; the user separately authorised only the three image replacements needed to resolve an overused planning photo.

Before implementation, the deployed Home was inspected at 390/1440px and all 38 local pages captured at 390/768/1440px. Evidence is under `.cache/qa/service-design/`, with deployed reference captures in `.cache/qa/deployed-home-reference-*`. Existing source edits to AGENTS, DESIGN, globals and Next's managed file are retained. Homepage tokens: Manrope, brand `#025abb`, ink `#071b3d`, pale `#f1f7fd`, effective 80rem container (75rem base token) and 1.25rem photo radius. Service styles use a dedicated CSS Module; shared/global styles and Home components stay unchanged.

| Category | Layout structure | Variations within category |
| --- | --- | --- |
| Plumbing | Practical open service grids, asymmetric photo compositions on relevant renovation/fixture pages, warning checklists, repair/planning detail, compact horizontal process | Split, image-leading and broad heroes; two/three-column services; list or grid warnings; photo-led or text-only options; rail or milestone process; side/full-width FAQ |
| Hot Water | Equipment-focused heroes, open system/service comparison rows, demand/access checklists, options columns and staged assessment process | Broad overview versus focused equipment split; comparison rows or columns; two-column or horizontal process; FAQ side rail/full-width |
| Gas | Structured technical service rows, source-supported preparation/safety information, installation/planning photos and a clear numbered work sequence | Appliance versus supply/checking hero proportions; specification rows or feature grid; vertical assessment rail or staged process; inset/split enquiry |
| Maintenance | Inspection checklists, practical task grids, priority planning and maintenance sequence | Domestic, rental and workplace hero compositions; checklist versus grouped task rows; timeline versus compact steps; wide/side FAQ |

Each page has an explicit typed presentation plan rather than a duplicated component. Source paragraphs, headings, facts, IDs, metadata and routes remain. Only the hero and final enquiry retain marketing CTA pairs; repeated source action tokens and the pre-map related-action row are presentation omissions authorised by this request. New decorative waves, gradients and animation are excluded from service variants. Every photo is inventoried by path and file hash, with unique service heroes and at most three placements across the entire site. The historical every-section image rule is superseded for service pages. All work stays local before Phase 5.

## Mobile footer alignment — 30 November 2026

Below 768px, the shared footer has a left-aligned logo/description/social block (latest user correction supersedes the initial centred brand), aligned Explore/Services columns, two-column Useful Links, subtle group separators, consistent 40px link rows and left-aligned contact details with correctly wrapped hours. Copyright and credit stack centrally. The decorative edge pipe is hidden on phones and bubbles remain restrained. Content, links, blue/white identity, map and all main-page markup remain; tablet/desktop footer styling is unchanged. Local CSS only.

Initial verification covered 22 Home/Contact cases with the then-centred brand. After the user's left-alignment correction, build and four focused 320/440/768/1440px checks pass: logo/about left aligned on phones, other footer content/main markup preserved, no overflow and exact prior tablet/desktop geometry. Updated 440px preview visually inspected. Current evidence: `.cache/qa/mobile-footer-left-after.json`, `footer-left-440.png`; original broader evidence: `mobile-footer-after.json`.

Latest shared-map refinement (30 November 2026): removed its heading/eyebrow/location band, the Open Larger Map/Regional Coverage Map caption row, and the final wave/tap separator immediately above the map on Home and inner pages. Removed their exclusive styles/imports. The map now sits directly between the page content and footer, retaining the exact full-width Google iframe, accessible labels and provider controls/attribution. Other section/footer waves remain. Local only.

## Home alternating backgrounds — 30 November 2026

Latest Home-only refinement alternates the eight main content sections: Local Team white, Our Services pale blue, Common Problems white, Our Process pale blue, Why Choose Us white, Service Areas pale blue, Common Questions white, Get Started pale blue. The form panel is white for separation. Uses existing white/water-wash tokens and `.document-home` scoped selectors only; restored waves, all copy/images/typography/geometry, inner pages, map and controls remain.

Lint and production build pass. Five Home widths (320/390/768/1280/1440px) verify all eight alternating surfaces, white form panel, retained waves, exact prior container geometry and no overflow. Three representative inner-page layouts remain identical. Quote preview visually inspected; evidence `.cache/qa/home-alternate-backgrounds.json`, `home-alternate-quote.png`. Local only.

## Current UI: restore waves, reverse the last two prompts — 30 November 2026

The latest explicit request reverses both the abstract technical-breaker change and its subsequent metallic-pipe/brass-fitting refinement. Restored the previous cached water waves/ribbons/bubbles, edge pipes/footer tap, Process faucet SVG and pipe-connected outlined circles, curved Wellington underline and hero perimeter. Removed both new decorative components and all of their selectors/imports. The pipe/fitting and technical-design entries below are historical, superseded implementation records.

Preserved all work before those two prompts: number-labelled call buttons and icons, smaller navigation/caption fonts, CTA pairs, trust points, content-matched image heights, footer clock alignment, exact supplied full-width Google map, all content/images/URLs and existing controls. The saved wave-era baseline is `.cache/qa/technical-decor-before.json`; rollback checks/evidence use `.cache/qa/wave-return-*.json` and `wave-return-final-*.png`. Lint/types/build, 123 page/viewport cases, all 38 content/media/metadata/link/control signatures, 53 exact content-layout baseline comparisons and six interaction cases pass. Waves restored and technical breakers absent; loaded-photo transition/footer captures visually inspected. No browser errors or form POSTs. Local only, before Phase 5.

## Site-wide pipe and fitting decoration — 30 November 2026

The latest explicit request supersedes both the wave restoration and abstract angular dividers. Water flows/ribbons/bubbles and faucet/drip graphics remain absent across all 38 pages and compatibility components; original assets are unused history. Reusable `SectionBreaker` now supplies a 3.5px metallic pipe using layered slate/white strokes, with one restrained brass coupling. Gas/hot-water introductions and the shared footer use a small blue/white-handled gas-valve variant. Physical fittings stay within a fixed 64×24px SVG to avoid stretching on phones. There are no headings, text, labels or standalone symbols/icons inside breakers. Existing full-width map/provider controls remain unchanged.

Separate `TechnicalAccent` vectors show pipe elbows/brass connectors, a gas flame above valve pipework and a threaded-union study. Use blue outlines with tiny muted-brass details behind selected sections, not tiled patterns. The footer retains only the faint gas study, keeping the credit area clear. Background accents are omitted on phones; the retained process illustration slot uses the compact threaded fitting. Outlined process circles/thin connectors, straight hero frame marks and Wellington underline remain. Blue/white surfaces, photograph crops, captions, typography, content spacing and image sizes stay intact.

All linework renders on the server as static SVG/CSS without dependencies, image requests, gradients/IDs, animation, listeners or hydration. It is aria-hidden, nonfocusable, pointer-inert and omitted in forced-colours/print. Pipe strokes do not scale with viewport width; fittings retain physical proportions. No SEO, route, copy, media, contact, map or form behavior changes.

Verification: lint, route types/TypeScript and production build pass. Before/after comparison across all 38 pages preserves body text, headings, links, photograph sources/sizes/alt, metadata/structured data, controls and exact map URL. 123 page/viewport cases pass with zero horizontal overflow; all 53 captured content-container layouts match pixel-rounded baseline coordinates/dimensions. Six Home/Contact cases verify menus/Escape, exclusive FAQs, multiple service text toggles, validation/local-only feedback, phone buttons and breaker coverage. No browser errors or form POSTs. Loaded-photo desktop/phone captures were visually inspected. Evidence: `.cache/qa/trade-fittings-before.json`, `trade-fittings-after.json`, `trade-fittings-controls.json`; previews: `trade-fittings-section-transition.png`, `trade-fittings-home-process.png`, `trade-fittings-gas-footer.png`, `trade-fittings-final-home-390.png`. No performance remeasurement or deployment.

## Phone-number call buttons — 30 November 2026

All shared call actions now display **04 979 6576** instead of “Call Now”, including the mobile menu and dropdown contact strips. Existing phone icons, outlined styling and `tel:+6449796576` links remain. The compact mobile header keeps its icon with the accessible phone-number label. This supersedes the earlier Call Now label preference only. Lint, types, production build, all 38 pages/772 rendered phone buttons and 15 responsive cases pass; evidence: `.cache/qa/phone-number-buttons-checks.json`. Local only.

## Wave UI rollback and supplied Google map — 30 November 2026

The user explicitly reverses the preceding wave-related UI changes. Restored the original cached water-flow/ribbon/bubble rendering, footer tap treatment and wave spacing, and removed the trade-rule/boundary replacement, common-section separator classes, neutral/navy surface overrides and related contrast overrides. Previous common-section appearance is restored. The outlined header phone-number button, smaller typography, prior CTA pairs, image mapping and other earlier requested refinements remain.

Replaced the regional map URL with the exact user-supplied Google Maps /maps/embed?pb=... URL. The iframe stays edge-to-edge, uses width 100%, 450px desktop height with a responsive phone height, allowFullScreen, lazy loading and referrerPolicy strict-origin-when-cross-origin. Provider controls/attribution remain visible. The map depicts the supplied Wellington view and is not represented as a verified business street address.

Lint, route types/TypeScript and production build pass. Five 320/390/768/1280/1440px browser cases verify restored wave image elements, absent trade replacements/common band classes, outlined header number, full-width iframe and supplied URL/fullscreen/referrer attributes. The final Google frame rendered map imagery (48 loaded images) and its screenshot was visually inspected. Requests cancelled by navigation during responsive tests are logged separately from final loaded-map validation. Evidence: `.cache/qa/restored-wave-supplied-map-checks.json`, `supplied-google-map-full-width.png`, `restored-enquiry-ui.png`. All work remains local; no deployment or Phase 5.


## Clear section breaks, regional map and outlined phone — 30 November 2026

Latest request replaces the water-supply visual impression with restrained plumbing/trade details. Existing WaterFlow/WaterRibbon export names remain compatible but now render flat rules and small geometric junctions, not wave images. Bubbles render nothing. Footer droplet/tap accent is hidden; original brand logo and approved service photos remain. Archive SVG assets are retained. Home's old wave-specific extra specialist padding is removed.

Repeated final sections now have deliberate breaks: pricing uses a pale neutral surface, Why Choose Us white, FAQs pale blue, and enquiry panels navy with readable white body text and white-outline Call Now action. Thin divider/keyline accents distinguish section transitions. Existing complete headings/copy, photo uniqueness, CTA destinations and FAQ behavior remain. Header's call action now uses an outlined secondary button with the original office number 04 979 6576; mobile retains the compact accessible call control.

Added one shared edge-to-edge regional map before the footer on every page. It displays Wellington/Lower Hutt/Upper Hutt geography, centred on the region, without an unverified business location or service-boundary polygon. The lazy-loaded Google Maps iframe retains provider attribution/controls, has an accessible title and a permanent larger-map link. An initial OpenStreetMap embed displayed controls but no map imagery during verification, so it was replaced with the tested Google regional view. Map content was visually verified with geographic labels and loaded images; it requires an external provider connection. No API keys or account changes were added.

Lint, TypeScript and production build pass. Broad checks cover 38 routes at 320/1440px (76 cases), approved source/body text, 4,944 internal links/fragments, image presence/uniqueness, metadata and four real 404s. Five focused 320/390/768/1280/1440px cases verify the full-width map container, no wave/ribbon/bubble image elements, number/outline header styling, header fitting and common section breaks. The final provider/contrast adjustment was built and rechecked in the focused browser pass. Map and navy enquiry-band screenshots were visually inspected. Evidence: `.cache/qa/trade-map-all-pages.json`, `trade-map-final-checks.json`, `full-width-service-map-final.png`, `common-enquiry-breaker.png`. Provider requests cancelled during test-page navigation are not treated as rendering failures; the final map was checked after loading. No speed claims or deployment.


**Latest footer alignment/type adjustment (30 November 2026):** corrected the higher-specificity footer-hours rule from block to flex so the clock and first text line align with other contact rows, with wrapped hours indented beneath the text. Main desktop menu is now 14px (from 15px), dropdown links 13px (from 14px), mobile category headings 15px (from 16px). Hero image captions are 14px desktop (from 16px), 13px on compact desktop (from 14px), with phone labels retained at 12px. Uppercase/capitalised styling, links and layout remain. Production build and five viewport alignment/overflow/type checks pass; mobile footer capture visually inspected. Evidence: `.cache/qa/footer-type-refinement-checks.json`, `footer-timing-aligned-390.png`. Local only.


## Nine-point presentation refinement — 30 November 2026

The latest explicit request authorises the listed Home/shared refinements, superseding the earlier Home freeze only for this scope. Header main/menu dropdown/mobile navigation text displays in uppercase; body headings, service labels/hero image captions and footer headings display capitalised through CSS, preserving original stored copy and abbreviations. Main-navigation gaps/compact header sizing accommodate the wider capital letters without overlap at desktop widths.

Home's three trust statements below the hero are now balanced bold icon/text rows with pale outline badges and subtle separators, stacking on phones. Existing words/claims are preserved. Added a reusable ContactActions pair: Get a Quote and Call Now, with quote/phone icons. Source action runs collapse to one pair to prevent duplicates; inner hero actions, section actions, related navigation, Home reasons/areas/hero and dropdown contact strip use the pair. Header and mobile menu expose both actions. Home's Our Services quote action is deliberately removed. The form's local validation submit remains a form control, not a marketing quote link. Footer retains its previously removed quote-button state.

Desktop/tablet split photos stretch to their corresponding content-column height, using cover cropping and content-driven grid sizing; natural aspect ratios remain on phones. This includes Home split sections, inner introductions/section headers, Contact and FAQ compositions, plus inner desktop process visuals. Source text stays readable without fixed content heights. Get Started phone/email links now use regular text weight/colour and its Facebook icon is removed; footer retains its white-circle/blue-f icon. Footer opening hours now have a clock icon aligned with the other contact rows.

Lint, types and production build pass. Targeted checks at eight widths (320/390/768/1024/1280/1366/1440/1920px) verify uppercase menu fitting, capitalised hero labels, all three trust points, paired icon actions, absent Home Services quote action/Get Started Facebook, regular contact weight, footer clock and equal split-image heights. Desktop trust/Get Started captures were visually inspected. Broad all-route checks cover copy, unique section images/IDs, metadata, internal links and responsive overflow; call-action source text is treated as the explicit “Call Now” label exception. Evidence: `.cache/qa/presentation-refinements-checks.json`, `presentation-refinements-all-pages.json`, `trust-points-refined-1440.png`, `quote-refined-1440.png`. No new business facts, destinations, images, integrations or deployment; no performance remeasurement.


**Latest footer social preference (30 November 2026):** user explicitly requests a white filled Facebook circle with a blue f in the shared footer. Applied to the existing 44px footer link only, superseding the plain white icon preference. Get Started keeps its blue circle/white f. No other homepage or inner-page presentation changed.


## Relevant image in every inner section — 30 November 2026

The user clarified that image repetition is prohibited within each page; relevant images may be reused across different pages. Added a typed, explicit section-to-image manifest for all 301 inner DOCX sections and the two retained privacy/spouting sections. Each page retains its own hero, followed by unique section images. A source-file SHA-256 audit also catches identical images stored under different filenames; those duplicates were replaced. `inner-section-images.json` records each image, source/provenance, subject and presentation role. All 37 pages have no repeated photo source/file within the page.

Service/detail headers pair complete source copy with a compact rounded topic image, keeping the icon topic rows below. Process headings use a tools/work-planning photograph above the unchanged outlined five-step timeline. FAQs pair a question/enquiry planning visual with the exclusive accordion. Pricing uses quote-planning scenes; enquiry/coverage sections use contact/local-property scenes. Contact's form and privacy section, Gallery's conceptual content and the retained spouting section also have distinct relevant images. Specialised continuous-flow, electric-cylinder, gas-fireplace, heater and LPG pages were manually refined to avoid unrelated appliance types. Gallery's no-verified-project notice and all conceptual-image provenance remain.

Five new images were generated with built-in ImageGen: `spouting`, `enquiry-privacy`, `gas-connection-detail`, `fireplace-detail`, `lpg-connection-detail`. WebP quality-90 assets are in `public/images/pages/`; originals and exact prompts are archived under `references/full-page-images/` (`section-support-prompts.json`). They are conceptual illustrations, not evidence of actual staff, premises, completed work or regulatory compliance. Remaining images reuse relevant existing concepts.

Home remains unchanged: main HTML and full-page PNG hashes match the locked baseline exactly at 390/1440px. All new layout selectors are `.inner-page` scoped; optional Process/FAQ visual slots retain the exact original Home output when omitted. Lint/types and production build pass. Full checks cover 114 page/viewport cases, zero missing source paragraphs, 4,907 internal links/fragments, four true 404s and every inner section's photo presence/uniqueness. Ten intermediate layout cases and FAQ/Contact controls pass with no browser errors or POSTs. After the final specialised image assignments, sixteen affected-page cases passed again, plus the final file-hash audit across all 37 pages and repeated homepage comparison. Desktop service-section and generated assets visually reviewed.

Evidence: `.cache/qa/inner-section-image-verification.json`, `inner-section-image-final-targets.json`, `inner-section-image-controls.json`, `inner-section-image-audit.json`; preview `.cache/qa/section-images-service-preview.png`. No source copy, URL, contact/pricing claim, shared chrome or form behavior changed. No performance remeasurement, integration, remote work, deployment or Phase 5.


## All inner pages aligned with Home; Home locked — 30 November 2026

Updated all 37 inner pages only. Each uses the Home spacing scale (40–56px section padding, 14px label-to-heading gap, 16px introductory-copy gap), existing pale-blue/white surfaces, rounded conceptual photos, blue outline symbols and filled/outline CTAs. Removed the repeated left-heading/right-long-copy layout that left a large empty column. Detail headings and introductions now span the reading area above a two-column grid of open icon/text rows, stacking on phones. Topic icons reflect drainage, hot water, gas, bathroom work, planning, property work, repairs or water systems. Complete source paragraphs/lists/actions remain in order.

Introductory trust/story sections pair source heading/copy with an existing relevant supporting concept image instead of an empty side column. Reused the archived About/workbench, gas safety, hot-water repairs, home-maintenance and services imagery; all remain conceptual, with their original provenance. Short explanatory/pricing/enquiry sections use compact heading/copy layouts rather than stretched columns; lists may share two balanced columns on desktop. The Services directory retains every subject/anchor with icon rows, and Contact retains all form/attribution/privacy content. Gallery remains an explicitly conceptual illustration state, without invented project photos.

Inner Process sections reuse Home's horizontal five-step composition on desktop, distinct symbols and outlined circles; narrower screens retain the readable vertical sequence. FAQs retain native exclusive opening. Contact text/form columns now align and use consistent copy spacing. All new CSS is scoped under `.inner-page`; header/footer, form components, Home sections and assets are untouched by this refresh.

Home protection is verified: main HTML and full-page PNG hashes match exactly before/after at 390px and 1440px (`.cache/qa/home-unchanged-proof.json`). Lint, TypeScript and production build pass. Complete verification covers 38 routes at 320/768/1440px (114 cases), every substantive DOCX paragraph (zero missing), 4,907 internal links/fragments, metadata/JSON-LD/unique IDs and four genuine unknown-route 404s. Ten more 1024/1280px cases verify horizontal process alignment and responsive forms; four FAQ interaction cases, Contact multi-select/no-send validation, attribution disclosure and honest Gallery state pass. No browser errors or form POSTs.

Desktop service details/process and mobile detail captures were visually inspected. Evidence: `.cache/qa/inner-refresh-verification.json`, `inner-refresh-controls.json`, `inner-refresh-desktop-detail.png`, `inner-process-desktop.png` and `full-pages/inner-refresh-*.png`. No new imagery generation, dependency, business claim, URL, integration, deployment or Phase 5 work. Speed was not remeasured.


**Latest selected-service display (30 November 2026):** the dropdown trigger now shows selected service names separated by commas, matching the supplied reference, instead of a numeric count. Long lists stay on one line with an ellipsis, while the full text remains in the accessible value and hover title. Blue theme, native checkbox/text toggling, no-Done behavior and local-only validation remain. Production build and eight Home/Contact responsive interaction cases pass; evidence `.cache/qa/service-selected-names-checks.json`.


## Local Team points and dropdown text toggling — 30 November 2026

Home's three Local Team points now use open icon/text rows with small blue shield, clock and document symbols, consistent heading/body gaps and subtle horizontal dividers. All three titles/descriptions, introduction, photo and quote action remain. No new claims or business copy were added.

Removed the service dropdown's Done action and exclusive CSS. Selecting or deselecting through the option text/row or checkbox keeps the dropdown open; close via its trigger, outside click, focus movement or Escape. Explicit label/checkbox associations preserve native semantics. Label pointer-down focuses its checkbox before native activation, preventing the page's focusable main container from dismissing the panel before the text click completes. Native Tab/Space controls and multi-value form serialization remain.

Lint/types and production build pass. Eight Home/Contact cases at 320/390/768/1440px verify text-based check/uncheck (including the final Other option), no Done action, persistent multiple selections, keyboard operation, Escape/outside dismissal, valid local review and no POSTs/browser errors. Three Local Team rows render at all Home widths. Desktop team/dropdown screenshots visually inspected; evidence `.cache/qa/team-service-text-checks.json`, `local-team-points-1440.png`, `service-text-toggle-desktop.png`. Local only, before Phase 5.


## Multiple services inside the enquiry dropdown — 30 November 2026

The shared Home/Contact service field remains a closed dropdown by default and now offers multiple choices through native checkboxes inside its floating panel. Selecting/deselecting does not close the panel. The field shows the sole selected service or “N services selected”; reopening preserves selections. Done, Escape, moving focus outside and outside clicks close it. Labels remain above the field, and the compact form layout/theme are preserved. The optional default label is now “Services”; Contact keeps its supplied “Service needed” label.

The trigger exposes expanded state, controls/group association, external label, current value and keyboard guidance. Arrow Down opens/focuses the first option; Tab and Space use native checkbox behavior; Escape/Done return focus to the trigger. Panel height is capped with internal scrolling, and a sticky Done action remains visible. No external component library or dependency was added.

Lint/types, ten validation tests and production build pass. Eight browser cases cover Home/Contact at 320/390/768/1440px: multiple serialized values, open-on-selection, persistence, deselection, keyboard operation, outside dismissal, valid local review and clearing stale review state after changes. No form POSTs or browser errors; dropdown stays inside viewport width. Desktop/mobile screenshots visually inspected. Evidence `.cache/qa/service-multi-checks.json`, `service-multi-desktop.png`, `service-multi-mobile.png`. Local only; no delivery/integration/deployment.


**Latest hero-label spacing (30 November 2026):** reduced only the four collage badges’ internal padding and icon/text gap for a more compact appearance, including desktop/tablet/mobile variants. Font sizes, wording, image geometry and link destinations remain. Local only.


## Four-category hero reference — 30 November 2026

The latest supplied hero image supersedes the carousel with a static, responsive four-photo composition. Existing homepage heading, introduction, three complete trust facts and quote/call actions remain on the left; Plumbing and drainage, Hot water systems, Gasfitting and Property maintenance are all visible together on the right. Native service links have white labels, blue outline icons, organic outer photo corners, white gutters and a restrained blue perimeter curve. Existing pale-blue background and water boundary remain. Desktop trust facts sit in three columns with light separators; tablet/mobile stack copy above the complete collage, with vertical facts on phones. The original supplied header logo is unchanged.

Uses existing conceptual assets `services.webp`, `hot-water.webp`, `gas-cooking-appliances.webp`, and `plumbing-maintenance.webp`; no generated person is presented as actual staff and no new raster assets were needed. The four destinations remain `/services/#plumbing`, `/services/#hot-water`, `/gasfitting/`, `/plumbing-maintenance/`. The first panel's preload matches its responsive image sizes; all four visible images load eagerly with only the first assigned high fetch priority. Metadata imagery remains unchanged. Removed unused carousel code/CSS, archiving its exact component under `references/retired-components/hero-carousel.tsx.txt`.

Lint, types and production build pass. Seven viewport widths (320/390/768/1024/1280/1440/1920px) verify four loaded images/labels, correct destinations, no content overlap or horizontal overflow, one H1 and all 82 substantive DOCX paragraphs. Keyboard activation reaches Gasfitting; browser errors are empty. Desktop/mobile hero captures were visually inspected: `.cache/qa/hero-collage-1440.png`, `hero-collage-390.png`; evidence `.cache/qa/hero-collage-checks.json`. Performance was not remeasured. Local only; no Phase 5 or deployment.


## Consistent homepage spacing — 30 November 2026

Applied a shared 40–56px responsive section-padding scale across all eight homepage content sections; the specialist section reserves an additional 24px for its full-width decorative wave. Section labels have a consistent 14px gap before headings, and headings have 16px before introductory copy. Local Team/Common Problems previously had no margin between their heading wrapper and source-copy wrapper; both now follow the same spacing as Services, Service Areas, Why Choose Us and Get Started. Subheadings use consistent paragraph gaps, and list-to-CTA spacing no longer accumulates unnecessary bottom margins.

Removed forced minimum heights from process titles and service labels so short headings do not leave empty space above descriptions. Process descriptions now have a 12px heading gap; heading-to-timeline spacing is 32px and icon-to-copy spacing 20px on wider screens. The horizontal process, outlined circles, distinct icons, supplied copy, current imagery, forms and interactions remain.

Production build and seven viewport checks (320/390/768/1024/1280/1440/1920px) pass. Verified all eight section padding values, label/intro/process gaps, no horizontal overflow/browser errors and all 82 substantive DOCX paragraphs. Desktop Local Team/Process and mobile Common Problems screenshots were visually inspected. Evidence: `.cache/qa/section-spacing-checks.json`, `.cache/qa/spacing-*.png`. Local only; no Phase 5 or deployment.


**Latest Process icon preference (30 November 2026):** retained the round process nodes and distinct blue icons, replacing their solid blue fill with a white centre and subtle blue outline. Horizontal layout, connecting pipe, number labels and all step copy remain. This supersedes the filled-node treatment below. Local only.


## Homepage problem image, quote balance and enhanced process — 30 November 2026

Common Problems now shows a newly generated leaking basin waste-pipe concept with visible droplets/puddle, replacing the completed-maintenance scene in this homepage section only. It retains the existing rounded photo geometry, responsive WebP delivery and conceptual provenance. Original and exact built-in ImageGen prompt are archived in `references/full-page-images/home-common-problems.png` and `home-common-problems-prompt.json`; the delivered image is `public/images/pages/home-common-problems.webp` (1536×1024). No actual project or staff claim is made.

The quote form pairs Email and Service above the full-width Address row, retains all six external labels and mobile stacking, and slightly reduces field gaps. Desktop Home copy is vertically centred beside the shorter form with a 2.5rem column gap. No business copy, form validation or delivery behaviour changed. Home's five horizontal process steps now have unique conversation, inspection, approval, tools and final-check symbols, solid blue nodes with pale rims, compact number labels and a finer connecting pipe. Source step wording/order remains; inner pages retain their existing process treatment.

Lint/types and production build pass. Seven browser widths from 320 to 1920px show no overflow, the full-width wave remains intact, and all five process headings/descriptions remain in their original responsive order. Checks also verify five distinct SVG paths, the new problem-image URL, six form labels and centred desktop quote columns. Desktop screenshots were visually inspected (`.cache/qa/common-problems-new-1440.png`, `quote-balanced-1440.png`, `process-enhanced-1440.png`); evidence is `.cache/qa/problem-quote-process-checks.json`. Local only; no deployment or Phase 5.


**Latest Get Started social refinement (30 November 2026):** user requests a filled circle for the Get Started Facebook link only. It now uses a brand-blue 44px circle with a white f mark and darker-blue hover; the plain white footer icon is retained. Production build and 390px/1440px browser checks pass for the circle, colours and unchanged footer (`.cache/qa/get-started-facebook-circle-checks.json`). Local only.


## Homepage wave and landscape process — 30 November 2026

Fixed the specialist-to-services wave by removing its negative horizontal offset and giving the decorative SVG the full section width with no max-width clamp. This removes the abrupt right-hand ending while preserving subtle colours and geometry. Home's Process heading now sits above five horizontally connected steps at 1024px and wider. At tablet widths the steps use two columns, and below 768px the original readable vertical process remains. Source wording, step order, semantic ordered list, static decorative pipes and inner-page layouts are preserved.

Production build and seven browser sizes (320/390/768/1024/1280/1440/1920px) pass: wave spans both viewport edges, all five original step headings/descriptions remain, desktop steps share one horizontal row, mobile ordering is vertical, and no horizontal overflow or browser errors occurs. Desktop wave/process screenshots were visually inspected. Evidence: `.cache/qa/wave-process-checks.json`, `.cache/qa/wave-fixed-1440.png`, `.cache/qa/process-landscape-1440.png`. Local presentation only, before Phase 5; no remote action or deployment.


**Latest main-menu size adjustment (30 November 2026):** increased desktop main navigation labels from 14px to 15px only. Dropdown labels remain 14px; mobile sizes, current/hover states, menu destinations and dropdown geometry are preserved. Production build passes. Browser checks at 1280/1366/1440/1920px confirm the requested sizes and no header overlap or horizontal overflow (`.cache/qa/menu-font-checks.json`). Local only.


## Main navigation active category — 30 November 2026

Main navigation now identifies the active category from the documented page group, including while mobile disclosures are closed. The server layout passes only small route lists to the existing header; full document content stays server-side. Exact destinations use aria-current="page"; category overview links and mobile summaries use aria-current="location" for related child pages. Home, About and Contact retain their own exact active state. Removed descendant-based category matching so shared submenu destinations cannot activate multiple main categories (for example residential plumbing belongs to Plumbing despite also being linked from Gas, and gas hot-water pages belong to Hot Water). Each page has one active main item. Hover, focus and current states use brand blue without underline/background fill; dropdown design and destinations are retained.

Lint, types and production build pass. Browser verification covers all 38 pages at 390px/1440px (76 cases), eight main-link hover states, and client-side navigation to About in the persistent header; no browser errors. Evidence: `.cache/qa/main-menu-highlight-checks.json`, screenshot `.cache/qa/main-menu-active-desktop.png`. Local only; no publishing or Phase 5.


## Footer/social simplification and dropdown restoration — 30 November 2026

Latest feedback shortens the footer description to 22 words, replaces the circular Facebook artwork/outer border with a plain f icon, and adds the same accessible icon link under Get Started contact details. Both links retain a 44px hit area and the existing verified destination. Restored the previous simple grouped dropdown panels by removing the added category banner/icons, divider accents, pale quote strip and related override CSS; original 880px geometry, labels, destinations and disclosure interactions remain. External form labels and corrected spacing are retained. Lint, TypeScript, production build and desktop/mobile checks pass, including both social links, no circle, and all five dropdowns with exclusive keyboard opening/Escape. Evidence: `.cache/qa/footer-simple-checks.json`. Local only.


## Form labels and footer about refinement — 30 November 2026

All six quote fields now use visible external labels with consistent label/control gaps, input heights and vertical spacing. Removed the compact form’s absolute in-field label rules and extra top padding. Address and service each use a full-width row, avoiding unequal label heights; name/phone remain paired where space allows. Shared footer description now expands the existing owner-led/local scope using supplied homepage facts. Its Facebook link is icon-only, directly after the description, with a 44px target and accessible name. The Contact column no longer contains the social link. Lint, types, production build and eight responsive checks (Home/Contact at 320/390/768/1440px) pass; six labels are associated with their fields and sit above controls without overlap. Desktop form/footer screenshots were visually reviewed. Evidence: `.cache/qa/form-footer-checks.json`. Local only; no Phase 5 or deployment.


## Homepage and shared menu refinement — 30 November 2026

The service carousel preserves the hero's existing copy, curved photo boundary and water details. Four existing conceptual images cover Plumbing and drainage (`services.webp`), Hot water systems (`hot-water.webp`), Gasfitting (`gas-cooking-appliances.webp`) and Property maintenance (`plumbing-maintenance.webp`). Category links use the requested local destinations. Only the first image is high priority; subsequent images use lazy loading. The small client carousel rotates every seven seconds, skips hidden documents, pauses during hover/focus, supports explicit play/pause and manual category/previous/next controls, and suppresses automatic rotation under reduced motion. Manual selection stops automatic rotation. These images remain illustrative concepts, with the existing Contact provenance disclosure.

Shared desktop/mobile menus retain every destination and blue-only text hover/active states, adding category icons, clear headings, fine list dividers and a pale quote strip. The maximum desktop width remains 880px; native disclosures, exclusive opening, Escape dismissal and focus styles remain. The quote form directly renders optional address and service fields; exclusive disclosure CSS was removed. Get Started no longer labels the phone “Office”. Shared hours use uppercase AM/PM, and the footer uses a Facebook SVG icon with text plus the “Useful Links” heading.

QA: rendered copy matches all 82 substantive supplied paragraphs; five widths 320/390/768/1280/1440 have no overflow; all four slide images load; all five dropdowns open exclusively with keyboard and dismiss via Escape at each width; local form validation and no-send notice pass. Desktop/menu/mobile captures were visually inspected. Automatic slide advancement and reduced-motion suppression also passed a separate browser check (`.cache/qa/check-carousel-motion.mjs`). No new design system, dependencies, remote action or deployment.


## Current full-document page system

All 38 DOCX pages reuse the approved homepage identity and composition rules. Inner introductions pair source headings/facts/actions with a rounded 3:2 subject illustration on pale blue and a subtle water boundary. Detail sections use open heading/copy columns, lists and linked service subjects; Process uses the existing pipe-connected five-step treatment; FAQs reuse the existing native exclusive disclosures. Home retains its hero/specialist/services/problems/process/reasons/coverage/FAQ/quote composition with revised source wording. The specialist section now includes all three titled explanations; trust/coverage lines are retained beneath the hero. No testimonial cards are invented for empty placeholders.

The same supplied header logo, white footer logo, menu geometry/interaction, restrained blue/white palette, type scale, buttons, static water/pipe decoration and complete shared footer remain. All pages have relevant conceptual imagery, including purpose-specific About/Contact/coverage/quote-planning scenes rather than invented people or project records. Gallery copy is displayed with an explicit conceptual-image notice. All images/prompts are archived with provenance; the actual licensed Wellington panorama remains credited where reused on Home.

## DOCX/page alignment, 28 November 2026

All ten inner pages now have clear subject-led headings matching the homepage's descriptive wording, using the retained website scope. Six existing service introductions use new natural-light conceptual photographs: home kitchen plumbing, modest bathroom, small-business kitchenette, basin waste repair, timber-framed build pipework and an unlit gas cooktop. They share restrained blue/white details and rounded 3:2 presentation within the existing system. Gas now uses the same split photo layout without the overlapping flame. Home copy/images, About/Services imagery, Contact layout and Gallery empty state remain. Generated concepts do not depict verified work, staff or qualifications; provenance is recorded in data and Contact's existing disclosure. Existing logo, footer, menu, subtle accents and interactions remain.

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
