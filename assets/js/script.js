(() => {
  "use strict";

  const ready = (callback) => {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", callback, { once: true });
    else callback();
  };

  ready(() => {
    const year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());

    const heroVideo = document.getElementById("heroVideo");
    const videoToggle = document.getElementById("heroVideoToggle");
    const videoStatus = document.getElementById("videoStatus");
    const reelsLink = document.getElementById("heroReelsCta");
    if (heroVideo && videoToggle) {
      // Native controls remain available when scripts fail; the custom control
      // takes over once this handler is installed.
      heroVideo.controls = false;
      const setVideoState = (error = false) => {
        const langKey = document.documentElement.lang === "ta" ? "Ta" : "En";
        const playing = !heroVideo.paused && !heroVideo.ended;
        const label = error
          ? (document.documentElement.lang === "ta" ? "காணொளி கிடைக்கவில்லை" : "Video unavailable")
          : heroVideo.ended
            ? videoToggle.dataset[`replayLabel${langKey}`]
            : playing
              ? videoToggle.dataset[`pauseLabel${langKey}`]
              : videoToggle.dataset[`playLabel${langKey}`];
        videoToggle.setAttribute("aria-label", label || "Play showroom video");
        videoToggle.textContent = playing ? "Ⅱ" : "▶";
        videoToggle.disabled = error;
        if (videoStatus) {
          const message = error
            ? (document.documentElement.lang === "ta" ? "காணொளியை இயக்க முடியவில்லை. கீழே உள்ள கடைப் புகைப்படங்களைப் பாருங்கள்." : "The video could not be played. Browse the showroom photographs below.")
            : (document.documentElement.lang === "ta" ? "கடை காணொளி இயக்கத் தயாராக உள்ளது." : "Store video is ready to play.");
          videoStatus.textContent = message;
          videoStatus.hidden = !error;
        }
        const videoLabel = heroVideo.dataset[`videoLabel${langKey}`];
        if (videoLabel) heroVideo.setAttribute("aria-label", videoLabel);
      };
      videoToggle.addEventListener("click", () => {
        if (heroVideo.paused || heroVideo.ended) {
          if (heroVideo.ended) heroVideo.currentTime = 0;
          heroVideo.play().catch(() => setVideoState(true));
        } else heroVideo.pause();
      });
      heroVideo.addEventListener("play", () => setVideoState());
      heroVideo.addEventListener("pause", () => setVideoState());
      heroVideo.addEventListener("ended", () => {
        setVideoState();
        if (reelsLink) reelsLink.hidden = false;
      });
      heroVideo.addEventListener("error", () => setVideoState(true));
      window.addEventListener("ar:languagechange", () => setVideoState());
      setVideoState();
    }

    const instagramEmbeds = document.getElementById("instagram-embeds");
    const instagramStatus = document.getElementById("instagramStatus");
    if (instagramEmbeds) {
      let embedScriptRequested = false;
      const processEmbeds = () => window.instgrm?.Embeds?.process?.();
      const loadInstagramEmbeds = () => {
        if (window.instgrm?.Embeds) {
          processEmbeds();
          return;
        }
        if (embedScriptRequested) return;
        embedScriptRequested = true;
        const script = document.createElement("script");
        script.id = "instagram-embed-script";
        script.src = "https://www.instagram.com/embed.js";
        script.async = true;
        script.onload = processEmbeds;
        script.onerror = () => {
          if (instagramStatus) instagramStatus.hidden = false;
          instagramEmbeds.classList.add("embed-fallback");
        };
        document.body.append(script);
      };
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            loadInstagramEmbeds();
          }
        }, { rootMargin: "400px 0px" });
        observer.observe(instagramEmbeds);
      } else {
        loadInstagramEmbeds();
      }
    }

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.getElementById("primary-nav");
    const mobile = window.matchMedia("(max-width: 760px)");
    if (menuButton && nav) {
      const closeMenu = (returnFocus = false) => {
        menuButton.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        const language = document.documentElement.lang === "ta" ? "ta" : "en";
        menuButton.setAttribute("aria-label", language === "ta" ? "வழிசெலுத்தலைத் திறக்கவும்" : "Open navigation");
        if (returnFocus) menuButton.focus();
      };
      menuButton.addEventListener("click", () => {
        const open = menuButton.getAttribute("aria-expanded") !== "true";
        menuButton.setAttribute("aria-expanded", String(open));
        nav.classList.toggle("is-open", open);
        const language = document.documentElement.lang === "ta" ? "ta" : "en";
        menuButton.setAttribute("aria-label", open
          ? (language === "ta" ? "வழிசெலுத்தலை மூடவும்" : "Close navigation")
          : (language === "ta" ? "வழிசெலுத்தலைத் திறக்கவும்" : "Open navigation"));
        if (open) nav.querySelector("a")?.focus();
      });
      nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu()));
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") closeMenu(true);
      });
      document.addEventListener("click", (event) => {
        if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
      });
      mobile.addEventListener?.("change", () => closeMenu());
    }

    const business = window.AR_BUSINESS || {};
    const tamil = document.documentElement.lang === "ta";
    const details = document.getElementById("verified-details");
    const actions = document.getElementById("contact-actions");
    const addLine = (parent, label, value, href) => {
      if (!value) return;
      const row = document.createElement("p");
      const heading = document.createElement("strong");
      heading.textContent = `${label}: `;
      row.append(heading);
      if (href) {
        const link = document.createElement("a");
        link.textContent = value;
        link.href = href;
        row.append(link);
      } else row.append(document.createTextNode(value));
      parent.append(row);
    };
    if (details) {
      addLine(details, tamil ? "முகவரி" : "Address", business.address);
      addLine(details, tamil ? "நேரம்" : "Hours", business.openingHours);
      if (business.mapUrl && /^https:\/\/(maps\.google\.com|www\.google\.com\/maps)/.test(business.mapUrl)) {
        const link = document.createElement("a");
        link.className = "text-link";
        link.href = business.mapUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = tamil ? "வழியைக் காண்க ↗" : "Get directions ↗";
        details.append(link);
        const mapComing = document.querySelector(".map-coming");
        if (mapComing) mapComing.hidden = true;
      }
      details.hidden = details.childElementCount === 0;
      const storeNote = document.getElementById("store-note");
      if (storeNote && details.childElementCount > 0) storeNote.hidden = true;
    }
    if (actions) {
      if (business.phone && /^\+?[0-9]{8,15}$/.test(business.phone)) {
        const call = document.createElement("a");
        call.className = "button button-dark";
        call.href = `tel:${business.phone}`;
        call.textContent = tamil ? "கடைக்குத் தொலைபேசி" : "Call the store";
        actions.append(call);
      }
      if (business.whatsapp && /^[0-9]{8,15}$/.test(business.whatsapp)) {
        const chat = document.createElement("a");
        chat.className = "button button-light";
        chat.href = `https://wa.me/${business.whatsapp}`;
        chat.target = "_blank";
        chat.rel = "noopener noreferrer";
        chat.textContent = tamil ? "வாட்ஸ்அப்" : "WhatsApp";
        actions.append(chat);
      }
      if (business.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(business.email)) {
        const email = document.createElement("a");
        email.className = "text-link";
        email.href = `mailto:${business.email}`;
        email.textContent = business.email;
        actions.append(email);
      }
      actions.hidden = actions.childElementCount === 0;
    }

    const brandList = document.getElementById("brand-list");
    if (brandList && Array.isArray(business.brands)) {
      business.brands.filter((brand) => typeof brand === "string" && brand.trim()).forEach((brand) => {
        const item = document.createElement("span");
        item.className = "brand-chip";
        item.textContent = brand;
        brandList.append(item);
      });
      brandList.hidden = brandList.childElementCount === 0;
      const brandNote = document.getElementById("brand-note");
      if (brandNote && brandList.childElementCount > 0) brandNote.hidden = true;
    }
  });
})();
