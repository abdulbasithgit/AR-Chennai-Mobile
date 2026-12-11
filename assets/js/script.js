document.addEventListener("DOMContentLoaded", () => {
  AOS.init({
    duration: 900,
    once: true,
    easing: "ease-out-cubic",
  });

  // Set current year dynamically
  const currentYearSpan = document.getElementById("current-year");
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("active");
      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    const closeMenu = () => {
      navMenu.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    document.querySelectorAll(".nav-menu a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Escape closes the mobile menu and returns focus to the menu button.
    document.addEventListener("keydown", (e) => {
      if (e.code === "Escape" && navMenu.classList.contains("active")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  const heroVideo = document.getElementById("heroVideo");
  const heroReelsCta = document.getElementById("heroReelsCta");
  if (heroVideo && heroReelsCta) {
    heroVideo.addEventListener("ended", () => {
      heroReelsCta.classList.add("show");
    });
  }

  // Start downloading the hero video only after the page has loaded, so it
  // doesn't slow down the first view. The poster image shows until then.
  if (heroVideo && heroVideo.dataset.src) {
    const startVideo = () => {
      heroVideo.src = heroVideo.dataset.src;
      const playing = heroVideo.play();
      if (playing && playing.catch) playing.catch(() => {});
    };
    if (document.readyState === "complete") startVideo();
    else window.addEventListener("load", startVideo, { once: true });
  }

  // Load Instagram's embed script only when the reels section is near the
  // screen. This keeps Instagram's large files (and cookies) off the first load.
  const instaGrid = document.querySelector(".insta-grid");
  if (instaGrid) {
    const titleFrames = () => {
      instaGrid.querySelectorAll("iframe:not([title])").forEach((frame) => {
        frame.setAttribute("title", "Instagram reel from AR Chennai Mobiles, Karaikudi");
      });
    };
    new MutationObserver(titleFrames).observe(instaGrid, { childList: true, subtree: true });

    const loadInstagram = () => {
      if (document.querySelector('script[src*="instagram.com/embed.js"]')) return;
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.instagram.com/embed.js";
      document.body.appendChild(s);
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            io.disconnect();
            loadInstagram();
          }
        },
        { rootMargin: "300px 0px" }
      );
      io.observe(instaGrid);
    } else {
      loadInstagram();
    }
  }

  // ---------- Call / WhatsApp links (numbers come from config.js) ----------
  const cfg = window.AR_CONFIG || {};
  const callHref = "tel:" + String(cfg.CALL_NUMBER || "").replace(/[^\d+]/g, "");

  const updateContactLinks = () => {
    document.querySelectorAll("[data-call-link]").forEach((a) => {
      a.href = callHref;
    });
    // Each WhatsApp link can choose its message (data-wa-msg) and fill in a
    // brand name (data-brand); the default is the general enquiry message.
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      const msgKey = a.dataset.waMsg || "wa_general_msg";
      a.href = arWhatsAppUrl(arT(msgKey, { brand: a.dataset.brand || "" }));
    });
  };
  updateContactLinks();
  document.addEventListener("ar:langchange", updateContactLinks);

  // ---------- Contact form -> WhatsApp ----------
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const field = (name) => (contactForm.elements[name]?.value || "").trim();
      const message = arT("wa_contact_msg", {
        name: field("name"),
        phone: field("phone"),
        subject: field("subject"),
        message: field("message"),
      });
      const url = arWhatsAppUrl(message);
      // Only the fact that the form was sent - never the visitor's details.
      if (typeof window.arTrack === "function") window.arTrack("contact_submit", {});
      const win = window.open(url, "_blank");
      if (win) {
        win.opener = null;
      } else {
        // Pop-up blocked: open WhatsApp in this tab instead.
        window.location.href = url;
      }
    });
  }

  new Swiper(".heroSwiper", {
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    speed: 700,
    slidesPerView: 1,
    spaceBetween: 24,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    effect: "coverflow",
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: false,
    },
  });
});