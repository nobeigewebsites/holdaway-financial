
/* ===================================
   OVERSEAS PROPERTY NAVIGATION
=================================== */

const propertyPage = "overseas-property.html";

document.querySelectorAll(
  ".main-nav, .footer-main-links"
).forEach(nav => {

  if (nav.querySelector(`a[href="${propertyPage}"]`)) {
    return;
  }

  const link = document.createElement("a");

  link.href = propertyPage;
  link.textContent = "Overseas Property";

  if (
    window.location.pathname.endsWith(propertyPage) &&
    nav.classList.contains("main-nav")
  ) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }

  const services = nav.querySelector(
    'a[href="services.html"]'
  );

  if (services) {
    services.insertAdjacentElement("afterend", link);
  } else {
    nav.appendChild(link);
  }

});

/* ===================================
   MOBILE MENU
=================================== */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      isOpen ? "true" : "false"
    );

  });

  mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

}

/* ===================================
   FOOTER YEAR
=================================== */

const year = document.getElementById("current-year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* ===================================
   BLACK FRIDAY PROPERTY OFFER
=================================== */

try {

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const datePart = type =>
    parts.find(part => part.type === type)?.value || "00";

  const today = Number(
    datePart("year") +
    datePart("month") +
    datePart("day")
  );

  document.querySelectorAll(
    "[data-offer-until]"
  ).forEach(offer => {

    const expires = Number(
      offer.dataset.offerUntil.replaceAll("-", "")
    );

    offer.hidden = !(
      today >= 20261127 &&
      today <= expires
    );

  });

} catch (error) {
  // Promotions remain hidden if date checking fails.
}


/* ===================================
   NEW LIFE PLANNING & CONNECTIONS LINKS
=================================== */

[
  {
    href: "life-planning.html",
    label: "Life Planning",
    header: true
  },
  {
    href: "professional-partners.html",
    label: "Connections",
    header: false
  }
].forEach(({ href, label, header }) => {

  const selectors = header
    ? ".main-nav, .footer-main-links"
    : ".footer-main-links";

  document.querySelectorAll(selectors).forEach(nav => {

    if (nav.querySelector(`a[href="${href}"]`)) {
      return;
    }

    const a = document.createElement("a");

    a.href = href;
    a.textContent = label;

    if (
      window.location.pathname.endsWith(href) &&
      nav.classList.contains("main-nav")
    ) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }

    const after = nav.querySelector(
      'a[href="services.html"]'
    );

    if (after) {
      after.insertAdjacentElement("afterend", a);
    } else {
      nav.appendChild(a);
    }

  });

});


