// Lets CSS know JavaScript is running (used for reveal animations and the mobile menu).
document.documentElement.classList.add("js");

// Site-wide settings. Fill these in once; every page reads them.
window.SITE_CONFIG = {
  // Formspree form ID, e.g. "xyzabcd" from https://formspree.io/f/xyzabcd
  // Leave empty and the contact form falls back to opening an email.
  formspreeId: "mkjbwaza",

  // GoatCounter site code, e.g. "loganpilcher" for https://loganpilcher.goatcounter.com
  // Leave empty and no analytics are loaded.
  goatcounterCode: "",
};

// Load GoatCounter (privacy-friendly, no cookies) only when a code is set,
// and never when previewing the site locally.
(function () {
  var code = window.SITE_CONFIG.goatcounterCode;
  var local = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (!code || local) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
  document.head.appendChild(s);
})();
