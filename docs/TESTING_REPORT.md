# Testing and Validation Report

**Date:** 7 November 2026  
**Stage:** Stages A–G completed locally; not deployed.
**Branch:** `abdulbasithmu/new-changes` (`new-changes`).

## Browser and serving environment

- Google Chrome 156.0.8078.80, headless with an isolated temporary profile, controlled through Chrome DevTools Protocol. No automation package was installed.
- Served the repository root with Python's built-in static server at `http://127.0.0.1:8765/`. No hosting/deployment configuration was changed.
- Browser cache was disabled for final post-fix screenshot captures.

## Browser QA results

- Rendered at **1440 × 900**, **768 × 1024**, and **390 × 844**. All three reported no horizontal overflow.
- Responsive navigation matched each viewport: full navigation on desktop/tablet; collapsed navigation on mobile.
- Mobile menu opened, moved focus to the first navigation link, followed an in-page link, closed after selection, and closed with Escape while returning focus to the menu button.
- English/Tamil toggle updated page copy and title/description metadata. Tamil preference persisted across reload.
- Hero, About, navigation, and footer links navigated to their intended page sections. All internal hash links resolved to existing IDs.
- No phone/email links or contact form are present while owner-confirmed contact data and a delivery endpoint are unavailable.
- First Tab reached the skip link with a visible 3px focus outline. Reduced-motion preference disabled smooth scrolling and reduced transition duration.
- Images have alternative text. Chrome's accessibility tree exposed banner, main, contentinfo, navigation, headings and links. This was a targeted accessibility check, not a full screen-reader audit.
- Sampled text contrast after correction: map helper text **4.76:1**, body text **16.11:1**, muted text **5.44:1**, footer text **5.10:1**. This does not cover every possible text/background combination.
- No browser JavaScript exceptions or console errors were observed.

## Screenshots

- [Desktop viewport, 1440 × 900](visual-qa/desktop-1440x900.png)
- [Tablet viewport, 768 × 1024](visual-qa/tablet-768x1024.png)
- [Mobile viewport, 390 × 844](visual-qa/mobile-390x844.png)
- [Desktop full page](visual-qa/desktop-full-page.png)
- [Mobile full page](visual-qa/mobile-full-page.png)
- Detailed machine-readable check results: [browser-results.json](visual-qa/browser-results.json)

## Lighthouse and build checks

- Lighthouse was not installed or available as a command/package, and no dependency was installed. Performance, Accessibility, Best Practices, and SEO scores were **not run** and are not estimated.
- No package manifest, build script, test suite, or TypeScript configuration exists in this static site. JavaScript syntax and static structural checks were run during Stages A–E; browser QA was run for this stage.

## QA defects found and fixed

1. **Low — hero art caption overlapped the phone illustration on tablet/mobile.** Reproduce at 768 × 1024 or 390 × 844. Expected: the decorative caption should not collide with the artwork. Actual: it was partly covered by the device illustration. Fix: hide the decorative caption at widths up to 900px. Confirmed hidden after cache-disabled reload; refreshed viewport screenshots are included above.
2. **Medium — map helper text did not meet WCAG AA normal-text contrast.** Reproduce in the store section: “Exact location coming soon” was `#77757b` on `#e5e1d8`, approximately 3.49:1. Expected: at least 4.5:1. Fix: darkened text to `#626066`; computed contrast is approximately 4.76:1.

## Outstanding limitations

- Screen-reader behavior was not tested with VoiceOver or another assistive technology; keyboard and Chrome accessibility-tree checks were limited.
- Lighthouse and Core Web Vitals remain unmeasured.
- Phone, email, WhatsApp, directions, opening hours, product details, prices, brands, services, and offers remain unpublished pending business-owner confirmation.
- This QA covered the local static build only; live website parity and external service behavior were not tested.

No dependencies were installed. No commit, push, deployment, DNS, or hosting changes were made.

## Stage G — Restored asset verification

The original three showroom JPEG photographs, hero phone SVG, and `Sample4.MP4` were restored into the approved responsive layout. Existing source assets were retained; no stock/generated business images were used. The MP4 poster was extracted from that video. The video has no autoplay and does not fetch its source until the user requests playback. Instagram profile link and all four previously embedded Reels were restored; public embed endpoints were verified on 7 November 2026, and the embeds render lazily near the viewport.

Chrome 156.0.8078.80 rendered the updated page at **1440 × 900**, **768 × 1024**, and **390 × 844**. Each viewport had no horizontal overflow. The three photographs loaded, video playback/pause worked when requested, all four Reel iframes rendered, and no console errors or broken restored local media were observed. Responsive screenshots and detailed check data are linked in [VISUAL_QA_REPORT.md](VISUAL_QA_REPORT.md) and [the Stage G browser results](visual-qa/asset-restoration-browser-results.json).

No Instagram Stories or Highlights were found in repository HTML, JavaScript, or Git history. No Story URL was invented; owner-supplied current public content is needed if those are desired. The historical Facebook share URL was not verified as an official profile. Full inventory and Git provenance: [ASSET_RESTORATION_REPORT.md](ASSET_RESTORATION_REPORT.md).

Lighthouse remained unavailable and was not run. Screen-reader testing was not performed. The browser run only establishes behavior in the tested local Chrome environment; external Instagram availability can change. No dependencies were installed, and no commit, push, or deployment was made.
