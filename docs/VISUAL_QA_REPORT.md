# Stage F–G — Browser-Based Visual and Functional QA

**Date:** 7 November 2026  
**Environment:** Google Chrome 156.0.8078.80 (headless, isolated temporary profile), using the built-in DevTools protocol. The site was served from the repository root using Python's static server at `http://127.0.0.1:8765/`.

## Tested viewports

| Viewport | Render | Horizontal overflow | Navigation |
|---|---|---|---|
| Desktop — 1440 × 900 | Passed | None | Full navigation visible |
| Tablet — 768 × 1024 | Passed | None | Full navigation visible |
| Mobile — 390 × 844 | Passed | None | Menu button; nav collapsed until opened |

## Screenshots

- [1440 × 900 desktop](visual-qa/desktop-1440x900.png)
- [768 × 1024 tablet](visual-qa/tablet-768x1024.png)
- [390 × 844 mobile](visual-qa/mobile-390x844.png)
- [Desktop full-page capture](visual-qa/desktop-full-page.png)
- [Mobile full-page capture](visual-qa/mobile-full-page.png)

## Functional results

- Header navigation and internal anchors resolve to existing sections.
- Mobile navigation opens, moves focus to its first link, closes after selection, and closes on Escape with focus returned to the toggle.
- English/Tamil toggle changes translated copy and metadata; Tamil selection persists after reload.
- Hero, About, and footer CTAs navigate to the intended sections.
- Phone/email links and the contact form are absent by design until contact details and a working delivery path are verified. No fake success state is shown.
- No browser JavaScript exceptions or console errors were observed.

## Accessibility findings

- Skip link receives visible keyboard focus (3px outline) when tabbing into the document.
- Mobile menu state is exposed using `aria-expanded`; first menu item receives focus on open, and Escape returns focus to the menu toggle.
- Reduced-motion preference disables smooth scroll and minimizes transitions.
- Images have alt attributes. Chrome's accessibility tree exposes landmark roles, headings, navigation and links.
- Sampled text contrast ratios meet 4.5:1 after the map helper-text correction (4.76:1). Body, muted and footer text samples were also above 4.5:1.
- VoiceOver/screen-reader testing and a complete automated accessibility audit were not performed.

## Lighthouse

Lighthouse is not installed or otherwise available in this environment. No Lighthouse category scores or Core Web Vitals are reported. No package was installed.

## Defects found and fixed

| Severity | Component | Reproduction | Expected | Actual | Resolution |
|---|---|---|---|---|---|
| Low | Hero illustration caption | Open at 768 × 1024 or 390 × 844 | Decorative caption stays clear of the device artwork | Caption was partially covered by the device illustration | Hide the decorative caption at viewport widths up to 900px; verified in Chrome after cache-disabled reload |
| Medium | Store map helper text | Read “Exact location coming soon” in the store section | Normal-sized text contrast is at least 4.5:1 | Original colors gave about 3.49:1 | Changed text color to `#626066`; measured about 4.76:1 against the existing panel background |

## Remaining issues and limitations

- The page was tested locally; production parity and external integrations remain unverified.
- Contact details, products, prices, brands, stock, services and offers remain unpublished until confirmed by the owner.
- Lighthouse, Core Web Vitals and assistive-technology testing remain outstanding.

Detailed browser run evidence is available in [browser-results.json](visual-qa/browser-results.json). The complete checklist and test limits are in [TESTING_REPORT.md](TESTING_REPORT.md).

No dependencies were installed. No source changes were made beyond the two CSS fixes above. No commit, push, or deployment was made.

## Stage G — Restored content verification (7 November 2026)

After restoring the original showroom imagery, hero video, and Instagram content, Chrome 156.0.8078.80 was used again with the same local Python static server and DevTools protocol. The browser run used fresh captures at all three requested viewports. This is local rendered-site QA; the live production page was not changed.

### Stage G screenshots

- [Desktop — 1440 × 900](visual-qa/restored-desktop-1440x900.png)
- [Tablet — 768 × 1024](visual-qa/restored-tablet-768x1024.png)
- [Mobile — 390 × 844](visual-qa/restored-mobile-390x844.png)
- [Desktop full page](visual-qa/restored-desktop-full.png)
- [Mobile full page](visual-qa/restored-mobile-full.png)
- [Machine-readable Stage G results](visual-qa/asset-restoration-browser-results.json)

### Results

- All three viewport sizes loaded without horizontal overflow or overlapping content.
- All three restored showroom JPEGs loaded at their expected 1600×1200 / 1600×1287 source dimensions. In the responsive gallery, two are cropped from the top to keep the embedded camera overlay out of the presented content; source files remain unchanged.
- The original MP4 and poster loaded. The video did not autoplay; its source remained unloaded until the user activated playback. User-initiated playback and pause worked at desktop, tablet, and mobile sizes.
- All four Instagram Reel iframes rendered after the section approached the viewport. The official profile link appears in the section and footer. Embeds retain direct-link fallback content.
- No JavaScript exceptions or browser console errors were recorded. No broken restored local image/video assets were observed.
- Stage G did not change business information.

### Accessibility and limitations

Showroom image alternatives are provided and localized. Video playback is user initiated and has an accessible control/status; embeds use linked fallback content. Reduced motion is respected by the no-autoplay behavior. Keyboard, skip-link, mobile-menu, language-persistence, contrast, and accessibility-tree findings from Stage F remain as recorded above. A full screen-reader audit was not conducted. Lighthouse was unavailable and no scores were run.

### Defects and outstanding content

No new blocking defect was found in the restored content during the browser run. Git history contains no Instagram Story or Highlight URLs; none were fabricated. If that content is wanted, the owner needs to supply a currently public Story or Highlight URL. Historical Facebook share link was found but not restored as an official profile link. See [ASSET_RESTORATION_REPORT.md](ASSET_RESTORATION_REPORT.md) for the complete asset inventory and provenance.

The automated screenshots and results are local evidence only; external Reel access may change over time. No dependencies were installed, and no commit, push, or deployment was made.
