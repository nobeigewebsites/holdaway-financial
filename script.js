
 // ================================
 // MOBILE MENU
 // ================================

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

  // Close menu after clicking a link
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ================================
// FOOTER YEAR
// ================================

const year = document.getElementById("current-year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// ================================
// TIME-LIMITED BLACK FRIDAY OFFER
// ================================
// Visible 27–30 November 2026 only.
// Dates are calculated using UK local time.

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

  document.querySelectorAll("[data-offer-until]").forEach(offer => {
    const expires = Number(
      offer.dataset.offerUntil.replaceAll("-", "")
    );

    offer.hidden = !(
      today >= 20261127 &&
      today <= expires
    );
  });
} catch (error) {
  // Keep promotion hidden if date checking fails.
}
