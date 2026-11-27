# AR Chennai Mobiles Website Audit

**Audit scope:** repository source review on 7 November 2026. Production page comparison was attempted but not available: the web reader could not access `https://archennaimobiles.in/`, and the browser bridge reported unavailable. Findings below describe the checked-in source and should be compared with the live deployment before implementation.

**Stage 2 implementation update:** source findings below record the initial pre-implementation baseline. The current local implementation is a redesigned static page. The previous claims, contact form, broad map embed, placeholder links, autoplay video and third-party social embeds have been removed from the page. Verified contact, brand, product and location values remain unpublished until owner confirmation. See [TESTING_REPORT.md](TESTING_REPORT.md) for checks and limitations.

## Existing architecture

- One static, single-page site: `index.html`, with anchored sections and no client-side router.
- Vanilla JavaScript in `assets/js/script.js` and a separate English/Tamil dictionary in `assets/js/i18n.js`.
- One hand-authored stylesheet, `assets/css/style.css`; no framework, package manifest, build configuration, test suite, or backend is present in the repository.
- The current page uses local HTML/CSS/JavaScript and no framework, backend or external runtime UI library. `CNAME` names `archennaimobiles.in`; Git remote points to GitHub.
- Older PNG/JPEG/video variants remain in the repository but are no longer referenced by the redesigned page. The current page uses the existing SVG logo and CSS illustration. A zero-byte `hero-phone-new.svg` remains unused.
- `assets/js/business-config.js` centralizes nullable owner-confirmed values and starts empty; values are intentionally not rendered until supplied.

## Stage 2 implementation status

- Replaced the old one-page content with a mobile-first premium layout, accessible skip link, responsive navigation, current catalogue/brand update states, Karaikudi store section, and professional footer.
- Preserved English/Tamil switching and added translated page title and description.
- Added canonical and Open Graph/Twitter metadata, `robots.txt`, and a single-URL sitemap. No LocalBusiness schema was added because required business facts are not confirmed.
- Removed unverified story, customer/partner statistics, quality/price claims, specific hours, address, phone/email/GSTIN, brand list, services, and social account links from the visible site. Added configuration slots so confirmed data can be introduced centrally.
- Removed dead `#` destinations, nonfunctional form, broad-location map iframe, Instagram embed, autoplay video, carousel and external library/font dependencies. The site does not claim to receive or send contact messages.
- Added keyboard-operable mobile menu, Escape dismissal, visible focus styles, semantic headings, descriptive logo alt text, reduced-motion support, and `rel="noopener noreferrer"` for future configured external links.
- Residual: product search/filter/detail, featured/latest product rows, offers and service panels are not active because no verified catalogue, current offers or services were supplied. The catalogue area is a truthful empty state. Live visual/browser checks remain outstanding.

## Findings by priority

### Initial baseline findings before Stage 2 / owner verification still required

1. **Several public-facing claims need owner verification.** The story states Chennai Mobiles was founded in 2003 by Mohamed Azik, is based in Ramanathapuram, operates multiple locations across the country, and has 1M+ customers, 25+ brand partners, and 23+ years of experience. Other copy asserts authorized sourcing, genuine products, offers/discounts, guarantees, best prices and assured after-sales service. The page identifies a Karaikudi branch, so the relationship between the Chennai Mobiles brand and this specific store is unclear. These claims appear in both English and Tamil copy.
2. **Contact/location details need confirmation.** Source lists phone numbers `9791677623` and `9486677623`, `archennaimobiles@gmail.com`, Sekkalai Road, Karaikudi 630001, hours 9 AM–9 PM every day, and GSTIN `33GXAPS1266K1Z8`. The map embed targets broad Karaikudi coordinates and has no descriptive title; its exact store pin/address match is unverified. These details are repository evidence, not independently verified business facts.
3. **The contact form has no delivery integration.** It has required fields but no `action`, backend, or client-side submit handler. A submit can reload/navigate without sending the message; copy promises a reply within 24 hours. Do not represent it as a working enquiry channel until an actual delivery mechanism is configured.

### High / P1 — customer journeys, accessibility, and discoverability

- There is no product catalogue, product listing/detail view, search, filtering, prices, availability data, or product enquiry CTA. Brand cards are static non-links; `#brands` is the closest current browse action.
- There is no WhatsApp link/button or directions link. Phone links exist and point to the displayed numbers. Email is plain text rather than `mailto:`.
- Footer social icons for LinkedIn and Twitter and service links for repair, trade-in, financing, and support all use `href="#"`; these look actionable but do not lead to real destinations. Header/footer logo `href="#"` jumps to the document top. Footer social icon links lack accessible names; contact social anchors have no labels. Some external links opened in a new tab omit `rel="noopener"`.
- Contact form fields use placeholders without associated visible `<label>` elements, and have no `name` attributes. Map iframe lacks `title`. No skip link is present. Keyboard focus styling and contrast have not been browser-tested; there is no explicit reduced-motion handling despite animated background, smooth scrolling, AOS reveals and autoplay carousel.
- `AOS.init()` and Swiper initialization are unconditional. If either CDN script fails, the first missing global can throw during startup and prevent later code in the same handler (including mobile-menu setup) from running. Menu has `aria-expanded`, but no `aria-controls`, Escape handling, or focus management.
- Instagram embeds and the 4.57 MB autoplay hero video add third-party/runtime and bandwidth cost. Video has no poster or fallback text/source message. The carousel images have no explicit dimensions or lazy-loading hints.

### Medium / P2 — SEO, performance, maintainability

- Only a generic title and description are present. No canonical URL, Open Graph/Twitter metadata, robots.txt, XML sitemap, or LocalBusiness structured data was found. The page has one H1 and section H2s, but the current content and claims need review before local SEO copy is expanded.
- Static assets include both PNG and JPEG versions of similarly named samples; the carousel uses PNGs (about 2.1–2.5 MB each). `logoImg.png` is about 2.35 MB and used in the header; footer `logo-img.png` is about 807 KB. MP4 is about 4.57 MB. Image formats, intrinsic dimensions, and compression should be reviewed. The zero-byte `hero-phone-new.svg` is a broken asset if referenced later; it is not referenced by the checked-in HTML.
- External styles/scripts have no Subresource Integrity attributes or local fallback. Multiple third-party assets are render-critical or startup-critical. There is no build pipeline for minification, bundling, image transforms, or cache headers; hosting-side caching and security headers cannot be assessed from this repository.
- The language toggle updates `<html lang>` and persists to localStorage, but document title/description remain English and unsupported stored values are not normalized before setting `lang`. Tamil strings are present, but future translation completeness is not validated.
- `script.js` assumes AOS and Swiper globals exist; there are no explicit error/empty states. No centralized business configuration exists.

### Live functionality and external destinations

- Internally, navigation anchors resolve to existing sections (`home`, `story`, `brands`, `vision`, `store-locator`, `contact`, `instagram`). The mobile menu open/close logic and language toggle are present in source.
- No actual contact-form submission behavior, product browsing flow, WhatsApp CTA, directions CTA, or store-locator search exists in source.
- Instagram reel, Instagram profile, Facebook, Google Maps, font/CDN destinations were not reachable/verified in this audit. Broken-link status for third-party destinations is therefore unknown.

## SEO and performance status

Source inspection confirms missing technical metadata and sitemap/robots/schema files. No Lighthouse, Core Web Vitals, live HTTP, mobile rendering, or responsive browser measurements were possible because the production URL/browser bridge was unavailable and the repo has no served browser environment. File-size findings above are exact repository sizes, not page-transfer measurements (cache, compression, and runtime requests are unknown).

## Security status

- No API keys, credentials, or environment files were present in the inspected tracked project files. A repository-only scan cannot establish whether secrets exist in untracked history or hosting settings.
- No form backend exists in the checked-in code; server-side validation, spam prevention, transport security, and data retention cannot be assessed.
- External dependencies load from public CDNs without integrity pinning/fallback. This is a supply-chain and availability consideration, not evidence of compromise.
- Public-page claims include a GST registration number. Confirm it is intended for publication and accurate. Hosting security headers, TLS configuration, DNS, and deployment settings were not inspected or changed.

## Claims requiring owner review

See [BUSINESS_INFORMATION_REQUIRED.md](BUSINESS_INFORMATION_REQUIRED.md) for the full verification checklist. Highest-risk items are the story/expansion claims, customer and partner counts, quality/authorization/guarantee statements, available brands/services, pricing/offers, contact data, address, map pin and opening hours.
