/* Haven Counselling Centre — site script (shared by English and Tamil pages) */

/* =====================================================================
   CONTACT DETAILS — edit ONLY this block. Both language pages use it.
   ===================================================================== */
const HAVEN_CONTACT = {
  email: "havencounselling@example.com",   // TODO: real email address
  phoneDisplay: "+91 XXXXX XXXXX",          // TODO: number as people should read it
  phoneDial: "+910000000000",               // TODO: same number, digits only with +91
  whatsapp: "910000000000",                 // TODO: WhatsApp number, digits only with 91, no +
  instagram: "haven_mental_health"          // Instagram handle without @
};
/* ===================================================================== */

(function () {
  "use strict";

  // ---- Fill contact details wherever data-contact is used ----
  const links = {
    email: { href: "mailto:" + HAVEN_CONTACT.email, text: HAVEN_CONTACT.email },
    phone: { href: "tel:" + HAVEN_CONTACT.phoneDial, text: HAVEN_CONTACT.phoneDisplay },
    whatsapp: { href: "https://wa.me/" + HAVEN_CONTACT.whatsapp, text: HAVEN_CONTACT.phoneDisplay },
    instagram: {
      href: "https://www.instagram.com/" + HAVEN_CONTACT.instagram + "/",
      text: "@" + HAVEN_CONTACT.instagram
    }
  };

  document.querySelectorAll("[data-contact]").forEach(function (el) {
    const item = links[el.dataset.contact];
    if (!item) return;
    if (el.tagName === "A") el.href = item.href;
    if (!el.hasAttribute("data-keep-text")) el.textContent = item.text;
  });

  // ---- Mobile navigation ----
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---- Footer year ----
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ---- Enquiry form: builds an email in the visitor's own mail app ----
  const form = document.getElementById("enquiry-form");
  if (!form) return;
  const status = document.getElementById("form-status");

  function showStatus(message, kind) {
    status.textContent = message;
    status.className = "form-status show " + kind;
    status.focus();
  }

  function labelFor(field) {
    const label = form.querySelector('label[for="' + field.id + '"]');
    if (!label) return field.name;
    // Use the label text without the hint in brackets
    const clone = label.cloneNode(true);
    clone.querySelectorAll(".hint").forEach(function (h) { h.remove(); });
    return clone.textContent.trim();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const email = form.elements["email"].value.trim();
    const phone = form.elements["phone"].value.trim();
    if (!email && !phone) {
      showStatus(form.dataset.msgNeedContact, "err");
      form.elements["email"].focus();
      return;
    }

    const lines = [];
    ["name", "email", "phone", "service", "language", "time", "message"].forEach(function (name) {
      const field = form.elements[name];
      if (field && field.value.trim()) {
        lines.push(labelFor(field) + ": " + field.value.trim());
      }
    });

    const subject = form.dataset.subject + " - " + form.elements["name"].value.trim();
    const mailto =
      "mailto:" + HAVEN_CONTACT.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));

    window.location.href = mailto;
    showStatus(form.dataset.msgSent, "ok");
  });
})();
