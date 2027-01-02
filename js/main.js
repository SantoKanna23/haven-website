/* Haven Counselling Centre — site script (shared by English and Tamil pages) */

/* =====================================================================
   CONTACT DETAILS — edit ONLY this block. Both language pages use it.
   ===================================================================== */
const HAVEN_CONTACT = {
  email: "havenmentalhealth2027@gmail.com",
  instagram: "haven_mental_health",                 // without @
  bookingForm: "https://forms.gle/X9Hq9an4twRq2QpeA" // Google Form for registration
};
/* ===================================================================== */

(function () {
  "use strict";

  // ---- Fill contact details wherever data-contact is used ----
  const links = {
    email: { href: "mailto:" + HAVEN_CONTACT.email, text: HAVEN_CONTACT.email },
    instagram: {
      href: "https://www.instagram.com/" + HAVEN_CONTACT.instagram + "/",
      text: "@" + HAVEN_CONTACT.instagram
    },
    form: { href: HAVEN_CONTACT.bookingForm, text: HAVEN_CONTACT.bookingForm.replace(/^https?:\/\//, "") }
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

  // ---- Service details pop-up ----
  // Each service card keeps its full text inside <details class="more">. With JavaScript on,
  // "Learn more" (or a click anywhere on the card) opens that text in a pop-up instead of
  // stretching the card. Without JavaScript, or in very old browsers, the card expands as before.
  const cards = document.querySelectorAll(".service-card");
  if (!cards.length || typeof HTMLDialogElement !== "function") return;

  document.documentElement.classList.add("js");

  const lang = (document.documentElement.lang || "en").slice(0, 2);
  const text = {
    en: { close: "Close", book: "Book this service" },
    ta: { close: "மூடு", book: "இந்தச் சேவைக்கு முன்பதிவு" }
  }[lang] || { close: "Close", book: "Book this service" };

  // Build the pop-up once
  const dialog = document.createElement("dialog");
  dialog.className = "service-dialog";
  dialog.setAttribute("aria-labelledby", "sd-title");

  const closeX = document.createElement("button");
  closeX.type = "button";
  closeX.className = "sd-close";
  closeX.setAttribute("aria-label", text.close);
  closeX.textContent = "×";

  const scroll = document.createElement("div");
  scroll.className = "sd-scroll";
  const img = document.createElement("img");
  img.className = "sd-img";
  img.alt = "";
  const body = document.createElement("div");
  body.className = "sd-body";
  scroll.append(img, body);

  const actions = document.createElement("div");
  actions.className = "sd-actions";
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn btn-outline";
  closeBtn.textContent = text.close;
  const bookBtn = document.createElement("a");
  bookBtn.className = "btn btn-primary";
  bookBtn.href = HAVEN_CONTACT.bookingForm;
  bookBtn.target = "_blank";
  bookBtn.rel = "noopener";
  bookBtn.textContent = text.book;
  actions.append(closeBtn, bookBtn);

  dialog.append(closeX, scroll, actions);
  document.body.appendChild(dialog);

  let lastFocus = null;

  function openFor(card, trigger) {
    const title = card.querySelector("h3");
    const ticks = card.querySelector(".ticks");
    const paras = card.querySelectorAll(".more p");
    const cardImg = card.querySelector("img");

    img.src = cardImg ? cardImg.src : "";
    img.hidden = !cardImg;

    body.replaceChildren();
    const h = document.createElement("h3");
    h.id = "sd-title";
    h.textContent = title ? title.textContent : "";
    body.appendChild(h);
    if (ticks) body.appendChild(ticks.cloneNode(true));
    paras.forEach(function (p) {
      const copy = document.createElement("p");
      copy.textContent = p.textContent;
      body.appendChild(copy);
    });

    lastFocus = trigger || document.activeElement;
    document.body.classList.add("dialog-open");
    scroll.scrollTop = 0;
    dialog.showModal();
    closeX.focus();
  }

  dialog.addEventListener("close", function () {
    document.body.classList.remove("dialog-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  });
  closeX.addEventListener("click", function () { dialog.close(); });
  closeBtn.addEventListener("click", function () { dialog.close(); });
  // Click on the dark area outside the pop-up closes it
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) dialog.close();
  });

  cards.forEach(function (card) {
    const details = card.querySelector(".more");
    const summary = details && details.querySelector("summary");
    if (!summary) return;
    summary.setAttribute("aria-haspopup", "dialog");

    summary.addEventListener("click", function (e) {
      e.preventDefault();               // don't expand inside the card
      e.stopPropagation();
      openFor(card, summary);
    });
    // The whole card is clickable too (mouse/touch); keyboard users use "Learn more"
    card.addEventListener("click", function (e) {
      if (e.target.closest("a, button, summary")) return;
      openFor(card, summary);
    });
  });
})();
