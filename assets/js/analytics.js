// Google Analytics 4 for AR Chennai Mobiles.
// Turned on only when GA4_MEASUREMENT_ID is set in config.js.
//
// Events sent:
//   whatsapp_click  { product_model, intent, link_location }
//   call_click      { link_location }
//   contact_submit  {}            (no names or phone numbers are ever sent)
// (product_model / intent are filled in by buttons that set data-model /
//  data-intent, e.g. a future price board.)
//
// Other scripts call window.arTrack(name, params). It is safe to call even
// when analytics is off.

(function () {
  "use strict";

  const id = String((window.AR_CONFIG || {}).GA4_MEASUREMENT_ID || "").trim();
  const enabled = /^G-[A-Z0-9]+$/i.test(id);

  window.arTrack = function (name, params) {
    if (!enabled || typeof window.gtag !== "function") return;
    window.gtag("event", name, params || {});
  };

  if (!enabled) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);

  // Where on the page a link was clicked (for reports).
  function linkLocation(a) {
    if (a.dataset.trackLocation) return a.dataset.trackLocation;
    if (a.closest(".fab-stack")) return "floating_button";
    if (a.closest(".mobile-cta-bar, .mobile-bar")) return "mobile_bar";
    if (a.closest(".prices")) return "price_board";
    if (a.closest(".hero")) return "hero";
    if (a.closest(".services")) return "services";
    if (a.closest(".brands")) return "brands";
    if (a.closest(".store-locator")) return "store_locator";
    if (a.closest(".contact")) return "contact_section";
    if (a.closest(".faq")) return "faq";
    if (a.closest("footer")) return "footer";
    // New (Astryx) page: sections carry ids such as "visit" or "brands".
    const section = a.closest("section[id]");
    if (section) return section.id === "visit" ? "store_locator" : section.id;
    return "other";
  }

  // One listener for every WhatsApp and phone link on the page,
  // including price cards that are added later.
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.indexOf("https://wa.me/") === 0) {
        window.arTrack("whatsapp_click", {
          product_model: a.dataset.model || "",
          intent: a.dataset.intent || "enquiry",
          link_location: linkLocation(a),
        });
      } else if (href.indexOf("tel:") === 0) {
        window.arTrack("call_click", { link_location: linkLocation(a) });
      }
    },
    true
  );
})();
