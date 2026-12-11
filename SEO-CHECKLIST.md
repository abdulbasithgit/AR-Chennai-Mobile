# SEO & Tracking Checklist – AR Chennai Mobiles

The website code is ready for Google. These are the **manual steps** only you can do
(they need your Google account, domain or shop). Tick them off in order.

> This file is not published on the website (it is excluded in `_config.yml`).

---

## 0. Finish the TODOs in the code (15 minutes)

- [ ] **Business name.** Open your Google Business Profile and check the exact name.
      The site uses **AR Chennai Mobiles**. If your profile spells it differently,
      change it to match exactly, everywhere: `index.html` (title, `og:site_name`, both
      JSON-LD blocks, footer) and the alt texts. Search the files for `AR Chennai Mobiles`.
- [ ] **Map coordinates.** In `index.html`, search for `TODO (owner): add your shop's map
      coordinates` and follow the steps (long-press the pin in Google Maps → copy the numbers).
- [ ] **Street address.** If the shop has a door number, add it to `"streetAddress"` in the
      same JSON-LD block. Use exactly the address shown on your Google Business Profile.
- [ ] **Share image.** Replace `assets/images/og-share.jpg` with a real photo of the shop front
      or a designed banner: **1200 × 630 px, JPG, under 300 KB**. Keep the same file name.
      This is the preview people see when the link is shared on WhatsApp/Facebook.
- [ ] **FAQ answers.** Read the 5 FAQ answers on the site (EMI, exchange, warranty, timings,
      location). If anything is not exactly true for your shop, change it in **three places**:
      the FAQ section in `index.html`, the `FAQPage` JSON-LD in `<head>`, and `assets/js/i18n.js`
      (English + Tamil).
- [ ] **Shop photos with GPS stamps.** Slider photos 1 and 2 show a "GPS Map Camera"
      label (address and coordinates) at the bottom. It's your public shop address, but a
      clean photo looks more professional. Replace `store-slide-1.jpg` / `store-slide-2.jpg`
      (1100 × 825 px, under 250 KB each).
- [ ] After any CSS/JS edit, bump `AR_ASSET_VERSION` in `index.html`.
- [ ] **Our Story / Store Locator wording.** Please check these against the facts, because
      Google compares the website with your Business Profile:
      - "Based in **Ramanathapuram**" while the shop, map and address are in **Karaikudi**.
        If Ramanathapuram is the head office, say so ("started in Ramanathapuram, now in Karaikudi").
      - "multiple locations across the country" and "Visit Our Showrooms / any of our stores"
        but only the Karaikudi branch is listed. List the other branches, or make it singular.
      - "Chennai Mobiles" vs "AR Chennai Mobiles": use one name.
      - "we present the story … in a thousand words" (left over from a draft; can be removed).
      - "1M+ Happy Customers" and "25+ Brand Partners": keep only if you can stand behind them.
      - `"foundingDate": "2003"` in the JSON-LD: correct only if 2003 is the founding year of this business.
- [ ] **Footer "Device Repair" link.** It now goes to the Contact section. If you do not repair
      phones, remove that line (in `index.html` and `footer_repair` in `i18n.js`).

---

## 0b. Hosting: HTTPS and www (10 minutes, needs GitHub + domain login)

Checked on the live site on 11 Dec 2026:

| Address | Result | Fix |
|---|---|---|
| `http://archennaimobiles.in/` | Opens without moving to https | GitHub repo → **Settings → Pages** → tick **Enforce HTTPS** |
| `https://www.archennaimobiles.in/` | Fails (no certificate for www) | At your domain provider, change the **www** CNAME record to point to **`abdulbasithgit.github.io`** (not to `archennaimobiles.in`). GitHub then issues the certificate and redirects www to the main address. |
| `/robots.txt`, `/sitemap.xml` | 404 on the live site | They exist in the code; they go live when this branch is merged into `main`. |

---

## 1. Google Search Console: get the site indexed (Day 1)

1. Go to **https://search.google.com/search-console** and sign in with the shop's Google account.
2. Click **Add property**. Choose **one** option:
   - **Domain** (recommended): type `archennaimobiles.in`. Google shows a **TXT record**.
     Log in where you bought the domain (GoDaddy, Hostinger, etc.) → DNS settings → add the
     TXT record → back in Search Console click **Verify**. (DNS can take up to a few hours.)
   - **URL prefix**: type `https://archennaimobiles.in/` → choose **HTML tag** → copy the
     `content="..."` code → in `index.html` search for `google-site-verification`, paste the
     code, remove the `<!--` and `-->` around that line, commit, wait 2 minutes → **Verify**.
3. **Submit the sitemap:** left menu **Sitemaps** → enter `sitemap.xml` → **Submit**.
   Status should become "Success".
4. **Ask Google to index the home page now:** top search bar (**URL inspection**) →
   paste `https://archennaimobiles.in/` → **Request indexing**.
5. Check `https://archennaimobiles.in/robots.txt` opens and shows the sitemap line.
6. Test the structured data:
   - **https://search.google.com/test/rich-results** → enter the site URL → you should see
     **Local business** and **FAQ** detected with no errors.
   - **https://validator.schema.org** → same URL → check MobilePhoneStore and FAQPage.

> Note: since 2023 Google shows FAQ rich results mainly for government and health sites,
> so the FAQ may not appear as drop-downs in search results. The markup still helps Google
> understand the page, and the visible FAQ helps customers.

---

## 2. Google Analytics 4: see who clicks WhatsApp and Call (Day 1)

1. Go to **https://analytics.google.com** → **Admin → Create → Property** →
   name "AR Chennai Mobiles", time zone **India**, currency **INR**.
2. **Data streams → Add stream → Web** → URL `https://archennaimobiles.in` → **Create**.
3. Copy the **Measurement ID** (looks like `G-XXXXXXXXXX`).
4. Paste it into `assets/js/config.js`:
   ```js
   GA4_MEASUREMENT_ID: "G-XXXXXXXXXX",
   ```
   Commit. Analytics is off while this is empty.
5. Open the site on your phone, tap WhatsApp, then in GA4 check **Reports → Realtime**.
   You should see `whatsapp_click` within a minute.
6. **Admin → Events** (after 24 h): mark **whatsapp_click**, **call_click** and
   **contact_submit** as **Key events** (these are your "leads").
7. **Admin → Custom definitions → Create custom dimension** (Event scope) for each of:
   `link_location`.
   Without this, those details don't show in reports.

Events the website sends:

| Event | When | Details sent |
|---|---|---|
| `whatsapp_click` | Any WhatsApp button | `link_location` (floating button, mobile bar, contact, FAQ…) |
| `call_click` | Any Call / phone link | `link_location` |
| `contact_submit` | Contact form sent | none (names/phone numbers are never sent) |

> Privacy: GA4 uses cookies. If you later need a cookie banner (India's DPDP Act rules are
> rolling out), ask your developer to add consent mode.

---

## 3. Google Business Profile: the most important step for "mobile shop near me" (Week 1)

Open **https://business.google.com** (or search "AR Chennai Mobiles" on Google while
signed in → "Edit profile").

- [ ] **Name:** exactly the shop name on the signboard. No extra keywords (Google can suspend it).
- [ ] **Primary category:** *Mobile phone store*. **Secondary:** *Cell phone accessory store*.
      Add *Mobile phone repair shop* only if you really repair phones.
- [ ] **Address and pin:** same as the website (Sekkalai Road, Karaikudi 630001). Drag the
      pin onto the shop door.
- [ ] **Hours:** Monday–Sunday 9:00 AM – 9:00 PM. Add **special hours** for festivals/holidays.
- [ ] **Phone:** +91 97916 77623 (same as the website). Add +91 94866 77623 as additional phone.
- [ ] **Website:** `https://archennaimobiles.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
      (the extra part lets GA4 show visits coming from your profile).
- [ ] **Description (750 characters):** mention Karaikudi, Sekkalai Road, the brands
      (iPhone, Samsung, Vivo, Oppo, OnePlus, Redmi, Realme), EMI, exchange, genuine with
      warranty, open all days 9–9. Write it in English and add one Tamil line.
- [ ] **Products:** add your 10 best-selling phones with photo and price. Update when prices change.
- [ ] **Services:** EMI / finance, Exchange old phone, Accessories, (Repair if offered).
- [ ] **Photos:** logo, shop front (day + night), inside the shop, counter, team. Add
      **2–3 new photos every week** (new arrivals, happy customers with permission).
- [ ] **Posts:** 1 post per week (today's offer, new launch, festival sale) with a "Call" or
      "Learn more" button.
- [ ] **Messaging / WhatsApp:** turn on chat if offered in your profile settings.
- [ ] **Reply to every review**, good or bad, within 2 days, politely and by name.

### Same details everywhere (citations)

Use the **same name, address and phone** (copy-paste) on:
Facebook page, Instagram bio, JustDial, Sulekha, IndiaMART, Apple Maps
(**businessconnect.apple.com**) and Bing Places (**bingplaces.com**, can import from Google).

---

## 4. Review QR code at the counter (Week 1)

Reviews are the #1 local ranking factor you control.

1. In your Business Profile, click **Ask for reviews** (or "Get more reviews").
   Copy the short review link (looks like `https://g.page/r/XXXX/review`).
   Newer profiles also offer a **QR code** download right there.
2. If no QR is offered, make one from the link with any free QR generator (Canva also has one).
3. Print it (A5 stand at the billing counter + small sticker on the bill / box):
   **"Happy with your new phone? Scan & review us on Google ⭐ / உங்கள் கருத்தை Google-இல் பகிருங்கள்"**
4. After every sale, send the link on WhatsApp:
   > Thank you for buying from AR Chennai Mobiles, Karaikudi! 🙏 Please share your experience
   > here, it takes 30 seconds: https://g.page/r/XXXX/review
5. **Don't** offer discounts or gifts for reviews, and don't write reviews yourself.
   Google removes them and can penalise the profile.

Goal: **5–10 new reviews per month**, steadily (not 50 in one day).

---

## 5. Check results after 2–4 weeks

| Where | What to look at | Good sign |
|---|---|---|
| Google search | Search `site:archennaimobiles.in` | The home page appears (= indexed) |
| Search Console → **Pages** | "Indexed" count | Home page indexed, no errors |
| Search Console → **Performance** | Queries, impressions, clicks, position | Queries like "mobile shop karaikudi", "ar chennai mobiles", "iphone price karaikudi" start appearing |
| Search Console → **Enhancements** | Structured data | No errors |
| Business Profile → **Performance** | Searches, calls, direction requests, website clicks | Going up month on month |
| GA4 → **Reports → Engagement → Events** | `whatsapp_click`, `call_click` | Leads per week; which buttons (floating, mobile bar, contact) get the most clicks |
| GA4 → **Acquisition → Traffic acquisition** | Source | `google / organic` growing |
| **https://pagespeed.web.dev** | Mobile scores | Performance 85+, SEO/Accessibility 95+ |

What to do with the results:
- Many `whatsapp_click`s from the mobile bar → most customers are on phones; reply fast on WhatsApp.
- Searches with impressions but few clicks → improve the title/description wording.
- Many "direction requests" but few calls → make sure the phone is answered during shop hours.

New sites usually take **2–8 weeks** to rank. Keep photos, posts and reviews fresh.
Google rewards active businesses.

---

## 6. Tamil and language notes

- English and Tamil share one URL (the Tamil button switches text with JavaScript), so
  there is **no hreflang**. That's correct, because hreflang needs a separate URL per language.
- Google mainly reads the English text. To help with Tamil searches, a short **always-Tamil
  paragraph** with key phrases (காரைக்குடி மொபைல் ஷோரூம், செக்காலை சாலை, இன்றைய மொபைல் விலை…)
  is in the footer as normal HTML.
- If Tamil search traffic becomes important later, the next step is a separate Tamil page
  (e.g. `/ta/`) with its own title/description, then hreflang tags between the two.

---

## 7. Media files: compress / clean up

Current status (sizes rounded):

| File | Size | Status | Suggestion |
|---|---|---|---|
| `Sample4.MP4` (hero video, 478×850, 40 s, H.264 + audio) | **4.4 MB** | Used. Now loads only after the page has loaded. | Re-encode to **≤ 1.2 MB**: remove the audio (it plays muted), width 360 px, trim to 15–20 s. With HandBrake: preset "Fast 480p30", Video quality RF 28, Audio: none, "Web Optimized" ✓. Or ffmpeg: `ffmpeg -i Sample4.MP4 -an -t 20 -vf scale=360:-2 -c:v libx264 -crf 28 -preset slow -movflags +faststart hero-video.mp4`. Then update `data-src` in `index.html`. |
| `store-slide-1/2/3.jpg` | 170–215 KB each | Used (made from the PNGs) | Fine. Could be ~40% smaller as WebP. |
| `logo-ar-chennai-mobiles.png` | 86 KB | Used (header + footer) | Fine. Cropping the empty transparent border would make it smaller and sharper. |
| `og-share.jpg` | 153 KB | Used (share preview) | Placeholder. Replace (see step 0). |
| `Sample1.png`, `Sample2.png`, `Sample3.png` | 2.0–2.4 MB each | **Unused now** | Safe to delete (replaced by `store-slide-*.jpg`). |
| `logoImg.png` | 2.3 MB | **Unused now** | Safe to delete (replaced by `logo-ar-chennai-mobiles.png`). |
| `Sample1.jpeg`, `Sample2.jpeg`, `Sample3.JPEG`, `logoImg-2.png` | 0.2–0.3 MB each | Unused | Safe to delete. |
| `hero-phone-new.svg` (empty), `logo.svg`, `slide1-3.svg` | tiny | Unused | Safe to delete. |
