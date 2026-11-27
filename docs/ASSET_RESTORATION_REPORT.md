# Stage G — Asset Restoration Report

**Date:** 7 November 2026  
**Branch:** `abdulbasithmu/new-changes` (`new-changes`)  
**Source reviewed:** current working tree, repository history from the initial commit through `1fe5c5e`, and available local/remote branches. No reset, revert, commit, push, or deployment was performed.

## Summary

Restored the three original showroom photographs, the original phone-frame illustration and hero MP4, four previously embedded public Instagram Reels, and the official Instagram profile link. Existing new responsive styling was retained. The MP4 is user initiated, starts unloaded, and uses a poster extracted from the original video. The four Reel embeds load only when near the viewport and retain direct-link fallbacks.

## Image and SVG inventory

Sizes are current file sizes in bytes. “Original use” reflects prior HTML/CSS/Git references; proposals are limited to supported business content.

| Asset | Size | Original use | Current use | Proposed use / status |
|---|---:|---|---|---|
| `assets/images/AR-premium-favicon.ico` | 35,718 | Site favicon | Favicon | Keep; active. |
| `assets/images/Sample1.jpeg` | 328,816 | Original carousel photo | Showroom gallery, lazy-loaded and top-cropped | Keep as active compact source; original photo preserved. |
| `assets/images/Sample1.png` | 2,496,846 | Replaced carousel variant introduced in later history | Unused | Keep original; redundant PNG counterpart (same photo). JPEG is about 87% smaller. |
| `assets/images/Sample2.jpeg` | 305,262 | Original carousel photo | Showroom gallery, lazy-loaded and top-cropped | Keep as active compact source; original photo preserved. |
| `assets/images/Sample2.png` | 2,305,278 | Replaced carousel variant introduced in later history | Unused | Keep original; redundant PNG counterpart (same photo). JPEG is about 87% smaller. |
| `assets/images/Sample3.JPEG` | 259,012 | Original carousel photo | Showroom gallery, lazy-loaded | Keep as active compact source. |
| `assets/images/Sample3.png` | 2,081,499 | Replaced carousel variant introduced in later history | Unused | Keep original; redundant PNG counterpart (same photo). JPEG is about 88% smaller. |
| `assets/images/Sample4-poster.jpg` | 35,613 | Did not exist in source history; generated from a frame of the original video | Hero video poster | Active poster, extracted from the original MP4; 478×850. |
| `assets/images/hero-phone.svg` | 2,795 | Hero phone illustration/frame | Hero video frame | Restored and active, framing the original video. |
| `assets/images/hero-phone-new.svg` | 0 | No valid original usage found | Unused empty file | Leave untouched; unusable/empty asset. |
| `assets/images/logo.svg` | 1,106 | Current site logo asset | Header and footer | Keep; active lightweight logo. |
| `assets/images/logo-img.png` | 806,477 | Prior footer logo | Unused | Keep source; SVG is active. |
| `assets/images/logoImg-2.png` | 180,864 | No historical HTML reference found | Unused | Keep; alternate logo artwork, no supported placement identified. |
| `assets/images/logoImg.png` | 2,346,458 | Prior header logo | Unused | Keep source; SVG is active. |
| `assets/images/slide1.svg` | 2,244 | No HTML/CSS reference found | Unused | Leave unused: generic “Flagship Collection” claim is not confirmed content. |
| `assets/images/slide2.svg` | 2,234 | No HTML/CSS reference found | Unused | Leave unused: generic “Latest Releases” claim is not confirmed content. |
| `assets/images/slide3.svg` | 2,165 | No HTML/CSS reference found | Unused | Leave unused: generic “Premium Accessories” claim is not confirmed content. |

The gallery crops the lower camera overlay on the first two source photographs in presentation; the original files are not altered. This avoids displaying embedded date/location metadata as current business information. No stock or generated business photographs were used. The duplicate PNGs and original logo files were not deleted or recompressed.

## Video inventory and restoration

| Asset | Size | Historical/current usage | Result |
|---|---:|---|---|
| `assets/images/Sample4.MP4` | 4,569,239 | Historical hero video; restored to hero | Preserved unchanged. 40.533 seconds, portrait 478×850. `preload="none"`, `playsinline`, muted, and only starts on user action. |
| `assets/images/Sample4-poster.jpg` | 35,613 | New poster created from the video at about 2 seconds | Loaded before playback; source video remains unchanged. |

Playback errors show a text fallback. Native video controls remain available if page JavaScript does not initialize; with JavaScript, an accessible play/pause control is used. Reduced-motion preference is respected by avoiding autoplay and motion-driven playback. Video and poster were visually checked in Chrome.

## Instagram and social content

The pre-redesign HTML included the profile and four Reel embeds. The public embed endpoints were checked on 7 November 2026; each returned its matching shortcode and owner `chennaimobileskaraikudi`, with `copyright_blocked=false` at check time. Availability can change later.

| Content | URL | Status / restored use |
|---|---|---|
| Instagram profile | [instagram.com/chennaimobileskaraikudi](https://www.instagram.com/chennaimobileskaraikudi/) | Profile URL from original link verified HTTP 200; restored in Instagram section and footer. |
| Reel | [Da9hMcCSByk](https://www.instagram.com/reel/Da9hMcCSByk/) | Public embed resolves; lazy embed restored. |
| Reel | [Da7CRrmS8gr](https://www.instagram.com/reel/Da7CRrmS8gr/) | Public embed resolves; lazy embed restored. |
| Reel | [DannD9iS7mi](https://www.instagram.com/reel/DannD9iS7mi/) | Public embed resolves; lazy embed restored. |
| Reel | [Dahwms8PiGE](https://www.instagram.com/reel/Dahwms8PiGE/) | Public embed resolves; lazy embed restored. |
| Stories / Highlights | None found in reviewed HTML, JS, or Git history | No URL was invented or restored. If older Story content should be shown, owner must provide a currently public Story or Highlight URL. |

The original history also had a Facebook share link (`https://www.facebook.com/share/19EyjKRQPp/`); no confirmed Facebook profile or content was found to restore. Placeholder social links were not treated as official profiles.

## Git history findings

The original carousel referenced `Sample1.jpeg`, `Sample2.jpeg`, and `Sample3.JPEG`; a later historical change switched the same pictures to large PNG counterparts. The original hero used `hero-phone.svg` with `Sample4.MP4`. The logo references were PNG assets before the current SVG. The four Reel URLs and profile link were in the pre-redesign `index.html`. No Story or Highlight URLs were found. The empty `hero-phone-new.svg` and generic slide SVGs are not supported historic live content.

## Verification and remaining items

Chrome 156 browser results, viewport screenshots, image dimensions, video playback, lazy Reel iframe rendering, and console status are recorded in [VISUAL_QA_REPORT.md](VISUAL_QA_REPORT.md) and [the Stage G browser results](visual-qa/asset-restoration-browser-results.json). All retained legacy files are still in place. No expired Story URL could be identified from repository history; a replacement is only needed if the owner wants Story/Highlight content added.
