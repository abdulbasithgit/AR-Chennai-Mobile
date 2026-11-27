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

    document.querySelectorAll(".nav-menu a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const heroVideo = document.getElementById("heroVideo");
  const heroReelsCta = document.getElementById("heroReelsCta");
  if (heroVideo && heroReelsCta) {
    heroVideo.addEventListener("ended", () => {
      heroReelsCta.classList.add("show");
    });
  }

  // ---------- Call / WhatsApp links (numbers come from config.js) ----------
  const cfg = window.AR_CONFIG || {};
  const callHref = "tel:" + String(cfg.CALL_NUMBER || "").replace(/[^\d+]/g, "");

  const updateContactLinks = () => {
    document.querySelectorAll("[data-call-link]").forEach((a) => {
      a.href = callHref;
    });
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      a.href = arWhatsAppUrl(arT("wa_general_msg"));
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