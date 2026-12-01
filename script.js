
/* ==========================================
   HOLDAWAY FINANCIAL SERVICES
   WEBSITE JAVASCRIPT
========================================== */

(() => {
  "use strict";


  /* ===================================
     ADDITIONAL NAVIGATION LINKS
  =================================== */

  const additionalLinks = [
    {
      href: "life-planning.html",
      label: "Life Planning",
      header: true,
      footer: true
    },
    {
      href: "overseas-property.html",
      label: "Overseas Property",
      header: true,
      footer: true
    },
    {
      href: "professional-partners.html",
      label: "Connections",
      header: false,
      footer: true
    }
  ];

  const currentPage = window.location.pathname
    .split("/")
    .pop()
    .toLowerCase();


  document.querySelectorAll(
    ".main-nav, .footer-main-links"
  ).forEach(nav => {

    const isHeader = nav.classList.contains("main-nav");

    let insertAfter = nav.querySelector(
      'a[href="services.html"]'
    );


    additionalLinks.forEach(({ href, label, header, footer }) => {

      if (isHeader && !header) {
        return;
      }

      if (!isHeader && !footer) {
        return;
      }


      /* Prevent duplicate navigation links */

      let link = nav.querySelector(
        `a[href="${href}"]`
      );


      if (!link) {

        link = document.createElement("a");

        link.href = href;
        link.textContent = label;


        /* Insert links after Services */

        if (insertAfter) {

          insertAfter.insertAdjacentElement(
            "afterend",
            link
          );

        } else {

          nav.appendChild(link);

        }

      }


      /* Highlight the current page */

      if (currentPage === href) {

        link.setAttribute(
          "aria-current",
          "page"
        );

        if (isHeader) {
          link.classList.add("active");
        }

      }


      /* Keep additional links in order */

      insertAfter = link;

    });

  });



  /* ===================================
     MOBILE NAVIGATION
  =================================== */

  const menuToggle = document.querySelector(
    ".menu-toggle"
  );

  const mainNav = document.querySelector(
    ".main-nav"
  );


  if (menuToggle && mainNav) {


    /* Open or close the menu */

    const setMenuOpen = (open) => {

      mainNav.classList.toggle(
        "open",
        open
      );

      menuToggle.setAttribute(
        "aria-expanded",
        String(open)
      );

      menuToggle.setAttribute(
        "aria-label",
        open
          ? "Close navigation"
          : "Open navigation"
      );

    };


    /* Toggle the menu */

    menuToggle.addEventListener(
      "click",
      () => {

        const isOpen = mainNav.classList.contains(
          "open"
        );

        setMenuOpen(!isOpen);

      }
    );


    /* Close menu when any navigation link is clicked */

    mainNav.addEventListener(
      "click",
      (event) => {

        if (event.target.closest("a")) {
          setMenuOpen(false);
        }

      }
    );


    /* Close menu using the Escape key */

    document.addEventListener(
      "keydown",
      (event) => {

        if (
          event.key === "Escape" &&
          mainNav.classList.contains("open")
        ) {

          setMenuOpen(false);

          menuToggle.focus();

        }

      }
    );

  }



  /* ===================================
     AUTOMATIC COPYRIGHT YEAR
  =================================== */

  const yearElement = document.getElementById(
    "current-year"
  );

  if (yearElement) {

    yearElement.textContent =
      new Date().getFullYear();

  }

})();
