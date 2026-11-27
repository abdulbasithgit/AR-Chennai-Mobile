# Website Improvement Plan

**Status:** Approved Stage 2 implementation completed locally. Application source and SEO files were changed on the existing `abdulbasithmu/new-changes` branch. No dependencies, deployment configuration, hosting, or DNS were changed. Validation and limits are recorded in [TESTING_REPORT.md](TESTING_REPORT.md).

## Product direction

Use the approved marketing direction **“Karaikudi's Trusted Mobile Destination”** as positioning language only, not as a verified superlative. Keep the existing logo and English/Tamil capability. Build around the store's confirmed contact/location information and verified product data. Do not publish unconfirmed products, prices, inventory, services, reviews, ratings, hours, or business claims.

## Proposed work sequence

### Phase 0 — owner facts and production baseline (low complexity)

- Confirm every item in [BUSINESS_INFORMATION_REQUIRED.md](BUSINESS_INFORMATION_REQUIRED.md).
- Obtain access or evidence for the live page, map pin, social profiles, and any existing form delivery service.
- Capture a desktop and mobile baseline, verify external links, and record Lighthouse/accessibility results against production or a local static server.

### Phase 1 — reliability and trust (low–medium complexity)

- Centralize confirmed business details in a small configuration module used by contact, footer, map/directions, and WhatsApp links.
- Repair dead `#` links: remove unsupported destinations or point them to confirmed sections/actions. Add real `mailto:` and directions actions only after verifying destination details.
- Make the form truthful: either connect it to an approved working endpoint with validation, duplicate-submit prevention, loading/success/error states, or remove/replace it with a clearly working contact action. Do not claim successful delivery without confirmation from the endpoint.
- Add semantic form labels, iframe title, accessible names for icon links, focus visibility, keyboard-operable menu behavior, and reduced-motion accommodations.
- Guard optional AOS/Swiper integrations so their failure does not break navigation; add video poster/fallback and avoid unnecessary autoplay/network use.

### Phase 2 — SEO and content integrity (low–medium complexity)

- Rewrite copy from owner-confirmed facts; remove or qualify unsupported claims and remove services/brands that are not confirmed as available.
- Add concise, unique title/description, canonical and social metadata, descriptive image alternatives, and LocalBusiness JSON-LD using verified data only.
- Add `robots.txt` and sitemap for the canonical public URL. Keep this one-page site; do not create repetitive doorway pages.
- Ensure language toggle updates language-sensitive metadata and remains valid if storage is unavailable.

### Phase 3 — product discovery and conversion (medium complexity; data dependent)

- First confirm whether an API, feed, or maintained catalogue exists. If none, do not simulate live inventory; build a typed/static data interface only for products explicitly supplied and maintained by the owner.
- Add responsive listing cards, search and brand/category filtering for verified entries. Enable price sorting only for products with confirmed current prices; show stock only when there is a reliable source and timestamp/process.
- Add product details/specifications only where supplied. Generate WhatsApp enquiry links from the configured verified business number and URL-encoded product names; provide call action as an alternative.
- Add the proposed premium hero, brands, featured products, services, store/contact and footer sections only where supporting facts/assets exist. Add reviews only from verifiable, permissioned sources.

### Phase 4 — asset and delivery optimization (low–medium complexity)

- Inventory referenced assets, replace oversized PNG/JPEG duplicates with correctly sized modern formats where supported, set width/height, lazy-load below-the-fold images, and use a poster for the hero video.
- Reduce third-party startup dependencies where practical; pin/version assets and consider self-hosting or integrity metadata after checking licensing and hosting support.
- Review cache/compression/security headers with the hosting provider; do not modify hosting, DNS, CNAME, or deployment configuration as part of this plan without separate approval.

## Component/page structure

Keep the existing no-framework static architecture unless verified requirements justify a change. Suggested maintainable units (functions/partials if remaining static, or components only if the owner later approves a framework migration): site header/mobile navigation, hero, brand list, product catalogue, product card/detail, contact actions, store location, form state, social section, footer, and shared business config. Preserve existing section anchors and English/Tamil translations where they remain valid.

## Risks and dependencies

- Business facts and product availability must be supplied/verified before claims, structured data, catalogue or conversion links can be finalized.
- A working contact form needs a confirmed endpoint/provider, privacy wording, and error/success semantics. A static frontend alone cannot deliver messages.
- Product sorting/filtering is only useful with a source and owner process to maintain accurate data.
- Live deployment behavior, hosting headers, CDN availability, Google Maps pin, and social embeds remain unverified.
- Avoid adding dependencies unless accessibility, form delivery, catalogue scale, or verified performance evidence demonstrates a need.

## Complexity estimate

| Work area | Estimate | Main dependency |
|---|---:|---|
| Content verification and copy cleanup | Small–medium | Owner responses |
| Accessibility, link repair, startup resilience | Medium | Browser verification |
| SEO metadata, structured data, sitemap | Small | Canonical URL and verified business data |
| Image/video optimization | Medium | Original assets and rendering checks |
| Product discovery UI | Medium | Confirmed catalogue source |
| Working contact form | Small–large | Delivery provider/backend decision |
| Full responsive/Lighthouse validation | Medium | Live/browser access |

## Approval boundary

Stage 2 was explicitly approved and has been implemented. Deployment, DNS, domain, or hosting changes still require separate explicit approval. The product catalogue and verified contact actions remain unpopulated until owner facts/data are supplied.
