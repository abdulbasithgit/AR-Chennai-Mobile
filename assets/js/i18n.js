(() => {
  "use strict";

  const translations = {
    en: {
      skip: "Skip to content", nav_brands: "Brands", nav_mobiles: "Mobiles", nav_about: "About", nav_store: "Store",
      hero_eyebrow: "AR CHENNAI MOBILES · KARAIKUDI", hero_title: "A closer look at<br><span>what’s next.</span>",
      hero_intro: "Your local destination for mobile technology. We’re updating our online catalogue and store information.",
      hero_cta: "Explore mobiles", hero_location: "Karaikudi, Tamil Nadu", hero_scroll: "Discover more ↓", hero_reels_cta: "Explore our Instagram reels ↗",
      video_ready: "Store video is ready to play.", video_error: "The video could not be played. Browse the showroom photographs below.",
      showroom_eyebrow: "A LOOK INSIDE", showroom_title: "Inside the showroom", showroom_intro: "A few glimpses of the original AR Chennai Mobiles store.",
      showroom_photo1_alt: "Mobile phone displays inside the showroom", showroom_photo1_caption: "On display in the showroom",
      showroom_photo2_alt: "Rows of mobile phone boxes on showroom shelves", showroom_photo2_caption: "A view across the store",
      showroom_photo3_alt: "Trophies and plaques displayed inside the store", showroom_photo3_caption: "Objects on display inside the showroom",
      showroom_photo_note: "Original store photographs. Their lower edge is cropped in this layout to keep camera date and location overlays out of the page.",
      instagram_eyebrow: "FROM INSTAGRAM", instagram_title: "Reels from the store", instagram_intro: "Previously published videos from @chennaimobileskaraikudi.",
      instagram_follow: "Follow @chennaimobileskaraikudi ↗", instagram_follow_short: "Instagram", instagram_reel_fallback: "Watch this Reel on Instagram",
      instagram_fallback: "If an embed does not load, open the Reel directly on Instagram.",
      brands_eyebrow: "FIND YOUR FIT", brands_title: "Shop by brand", brands_intro: "Our current brand list is being confirmed. Check back soon for an up-to-date selection.",
      brands_note_title: "A considered selection", brands_note: "We’ll publish brand and product information here once the store’s current range has been confirmed.",
      mobiles_eyebrow: "THE CATALOGUE", mobiles_title: "Mobiles, coming into focus.", catalogue_status: "Catalogue update in progress",
      catalogue_empty_title: "Product details are on the way", catalogue_empty: "We’re preparing verified product information. No prices or availability are shown until they’re confirmed.",
      about_eyebrow: "A LOCAL STORE, ONLINE", about_title: "Making your next mobile choice feel simpler.",
      about_copy: "AR Chennai Mobiles is in Karaikudi, Tamil Nadu. We’re building a clearer place to explore the store’s range and find the details you need before you visit.", about_link: "Find the store",
      store_eyebrow: "COME SAY HELLO", store_title: "Karaikudi<br><span>is right here.</span>", store_copy: "AR Chennai Mobiles · Karaikudi, Tamil Nadu",
      store_note: "We’re confirming the precise address and contact details. They’ll appear here as soon as they’re verified.",
      map_label: "KARAIKUDI · TAMIL NADU", map_coming: "Exact location coming soon", contact_prompt: "Need a little more information?",
      contact_wait: "Verified contact options will be published here soon.", footer_line: "AR Chennai Mobiles · Karaikudi, Tamil Nadu", back_top: "Back to top",
      footer_note: "Store and product information is being updated.", title: "AR Chennai Mobiles | Mobile Store in Karaikudi",
      description: "Explore AR Chennai Mobiles in Karaikudi. Product, brand and store information is being updated.",
      open_menu: "Open navigation", close_menu: "Close navigation", switch_language: "Switch language"
    },
    ta: {
      skip: "உள்ளடக்கத்திற்குச் செல்லவும்", nav_brands: "பிராண்டுகள்", nav_mobiles: "மொபைல்கள்", nav_about: "எங்களைப் பற்றி", nav_store: "கடை",
      hero_eyebrow: "AR CHENNAI MOBILES · காரைக்குடி", hero_title: "அடுத்த தொழில்நுட்பத்தை<br><span>அருகில் பாருங்கள்.</span>",
      hero_intro: "மொபைல் தொழில்நுட்பத்திற்கான உங்கள் உள்ளூர் இடம். எங்கள் இணையப் பட்டியலையும் கடைத் தகவல்களையும் புதுப்பித்து வருகிறோம்.",
      hero_cta: "மொபைல்களைப் பாருங்கள்", hero_location: "காரைக்குடி, தமிழ்நாடு", hero_scroll: "மேலும் அறிய ↓", hero_reels_cta: "எங்கள் Instagram ரீல்களைப் பாருங்கள் ↗",
      video_ready: "கடை காணொளி இயக்கத் தயாராக உள்ளது.", video_error: "காணொளியை இயக்க முடியவில்லை. கீழே உள்ள கடைப் புகைப்படங்களைப் பாருங்கள்.",
      showroom_eyebrow: "கடையின் உள்ளே", showroom_title: "ஷோரூமின் ஒரு பார்வை", showroom_intro: "AR Chennai Mobiles கடையின் சில அசல் புகைப்படங்கள்.",
      showroom_photo1_alt: "ஷோரூமில் காட்சிக்கு வைக்கப்பட்டுள்ள மொபைல் போன்கள்", showroom_photo1_caption: "ஷோரூமில் காட்சிக்கு வைக்கப்பட்டவை",
      showroom_photo2_alt: "கடை அலமாரிகளில் அடுக்கி வைக்கப்பட்ட மொபைல் பெட்டிகள்", showroom_photo2_caption: "கடையின் ஒரு பார்வை",
      showroom_photo3_alt: "கடைக்குள் வைக்கப்பட்டுள்ள கோப்பைகள் மற்றும் பாராட்டுப் பலகைகள்", showroom_photo3_caption: "ஷோரூமில் காட்சிக்கு வைக்கப்பட்ட பொருட்கள்",
      showroom_photo_note: "கடையின் அசல் புகைப்படங்கள். கேமரா தேதி மற்றும் இடம் போன்ற மேலெழுத்துகள் தெரியாமல் இருக்க படங்களின் கீழ்ப்பகுதி வெட்டப்பட்டுள்ளது.",
      instagram_eyebrow: "INSTAGRAM-இலிருந்து", instagram_title: "கடையிலிருந்து ரீல்கள்", instagram_intro: "@chennaimobileskaraikudi கணக்கில் முன்பு வெளியிடப்பட்ட காணொளிகள்.",
      instagram_follow: "@chennaimobileskaraikudi ஐப் பின்தொடருங்கள் ↗", instagram_follow_short: "Instagram", instagram_reel_fallback: "இந்த ரீலை Instagram-இல் பாருங்கள்",
      instagram_fallback: "உட்பொதி ஏற்றப்படாவிட்டால், ரீலை Instagram-இல் நேரடியாகத் திறக்கவும்.",
      brands_eyebrow: "உங்களுக்கான தேர்வு", brands_title: "பிராண்டு வாரியாகப் பாருங்கள்", brands_intro: "தற்போதைய பிராண்டுப் பட்டியலை உறுதிப்படுத்தி வருகிறோம். புதுப்பிக்கப்பட்ட தேர்வுக்கு விரைவில் மீண்டும் பாருங்கள்.",
      brands_note_title: "கவனமாகத் தேர்ந்தெடுக்கப்பட்டவை", brands_note: "கடையின் தற்போதைய தயாரிப்பு வரம்பு உறுதிசெய்யப்பட்டதும் பிராண்டு மற்றும் தயாரிப்புத் தகவல்களை இங்கே வெளியிடுவோம்.",
      mobiles_eyebrow: "தயாரிப்புப் பட்டியல்", mobiles_title: "மொபைல்கள் விரைவில் அறிமுகமாகும்.", catalogue_status: "பட்டியல் புதுப்பிக்கப்பட்டு வருகிறது",
      catalogue_empty_title: "தயாரிப்பு விவரங்கள் விரைவில்", catalogue_empty: "உறுதிப்படுத்தப்பட்ட தயாரிப்புத் தகவல்களைத் தயார் செய்கிறோம். உறுதி செய்யப்படும் வரை விலைகளும் இருப்பும் காட்டப்படாது.",
      about_eyebrow: "உள்ளூர் கடை, இணையத்தில்", about_title: "உங்கள் அடுத்த மொபைல் தேர்வை எளிமையாக்குகிறோம்.",
      about_copy: "AR Chennai Mobiles தமிழ்நாட்டின் காரைக்குடியில் உள்ளது. கடையின் தயாரிப்புகளைப் பார்ப்பதற்கும் வருகைக்கு முன் தேவையான விவரங்களை அறியவும் தெளிவான இணைய இடத்தை உருவாக்குகிறோம்.", about_link: "கடையைக் கண்டறியுங்கள்",
      store_eyebrow: "வாருங்கள்", store_title: "காரைக்குடி<br><span>இதோ அருகில்.</span>", store_copy: "AR Chennai Mobiles · காரைக்குடி, தமிழ்நாடு",
      store_note: "சரியான முகவரி மற்றும் தொடர்பு விவரங்களை உறுதிப்படுத்துகிறோம். உறுதி செய்யப்பட்டதும் இங்கே பகிரப்படும்.",
      map_label: "காரைக்குடி · தமிழ்நாடு", map_coming: "சரியான இடம் விரைவில்", contact_prompt: "மேலும் தகவல் தேவையா?",
      contact_wait: "உறுதிப்படுத்தப்பட்ட தொடர்பு வழிகள் விரைவில் இங்கே பகிரப்படும்.", footer_line: "AR Chennai Mobiles · காரைக்குடி, தமிழ்நாடு", back_top: "மேலே செல்லுங்கள்",
      footer_note: "கடை மற்றும் தயாரிப்புத் தகவல்கள் புதுப்பிக்கப்படுகின்றன.", title: "AR Chennai Mobiles | காரைக்குடி மொபைல் கடை",
      description: "காரைக்குடியில் உள்ள AR Chennai Mobiles. தயாரிப்பு, பிராண்டு மற்றும் கடைத் தகவல்கள் புதுப்பிக்கப்படுகின்றன.",
      open_menu: "வழிசெலுத்தலைத் திறக்கவும்", close_menu: "வழிசெலுத்தலை மூடவும்", switch_language: "மொழியை மாற்றவும்"
    }
  };

  const applyLanguage = (language) => {
    const lang = language === "ta" ? "ta" : "en";
    const messages = translations[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = messages[element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const value = messages[element.dataset.i18nAlt];
      if (value !== undefined) element.alt = value;
    });
    document.title = messages.title;
    document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach((meta) => { meta.content = messages.description; });
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach((meta) => { meta.content = messages.title; });
    const toggle = document.querySelector(".language-toggle");
    if (toggle) {
      toggle.setAttribute("aria-label", messages.switch_language);
      const label = toggle.querySelector(".language-name");
      if (label) label.textContent = lang === "en" ? "தமிழ்" : "English";
    }
    const map = document.querySelector(".map-placeholder");
    if (map) map.setAttribute("aria-label", lang === "ta" ? "கடை இருப்பிட விவரங்கள் உறுதிப்படுத்தப்படுகின்றன" : "Store location details are being confirmed");
    document.querySelectorAll(".menu-toggle").forEach((button) => {
      button.setAttribute("aria-label", button.getAttribute("aria-expanded") === "true" ? messages.close_menu : messages.open_menu);
    });
    try { localStorage.setItem("ar-chennai-language", lang); } catch (_) { /* Storage may be disabled. */ }
    window.dispatchEvent(new CustomEvent("ar:languagechange", { detail: { lang } }));
  };

  const init = () => {
    let language = "en";
    try { language = localStorage.getItem("ar-chennai-language") || "en"; } catch (_) { /* Use English when storage is unavailable. */ }
    applyLanguage(language);
    const toggle = document.querySelector(".language-toggle");
    if (toggle) toggle.addEventListener("click", () => applyLanguage(document.documentElement.lang === "ta" ? "en" : "ta"));
    window.arApplyLanguage = applyLanguage;
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
