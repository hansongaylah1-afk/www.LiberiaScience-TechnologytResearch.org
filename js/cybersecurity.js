"use strict";

document.addEventListener("DOMContentLoaded", () => {
  /*
   * =========================================================
   * CYBER RESEARCH — CORE JAVASCRIPT
   * =========================================================
   */


  /* ---------------------------------------------------------
     1. CURRENT YEAR
  --------------------------------------------------------- */

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });


  /* ---------------------------------------------------------
     2. MOBILE NAVIGATION
  --------------------------------------------------------- */

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const opened = navigation.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(opened)
      );

      menuButton.setAttribute(
        "aria-label",
        opened
          ? "Close navigation"
          : "Open navigation"
      );
    });


    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );

        menuButton.setAttribute(
          "aria-label",
          "Open navigation"
        );
      });
    });
  }


  /* ---------------------------------------------------------
     3. ACTIVE NAVIGATION
  --------------------------------------------------------- */

  const currentPage =
    window.location.pathname.split("/").pop() ||
    "cyber-research.html";

  document.querySelectorAll(".nav-links a").forEach((link) => {
    const target =
      link.getAttribute("href")?.split("/").pop();

    if (target === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });


  /* ---------------------------------------------------------
     4. RESEARCH SEARCH
  --------------------------------------------------------- */

  const searchInput =
    document.querySelector("#research-search");

  const researchCards =
    document.querySelectorAll(
      "[data-research-card]"
    );

  if (searchInput && researchCards.length) {

    searchInput.addEventListener("input", () => {

      const query =
        searchInput.value
          .trim()
          .toLowerCase();

      researchCards.forEach((card) => {

        const searchableText =
          card.textContent.toLowerCase();

        const match =
          searchableText.includes(query);

        card.hidden = !match;

      });

      updateResearchCount();

    });
  }


  /* ---------------------------------------------------------
     5. RESEARCH CATEGORY FILTER
  --------------------------------------------------------- */

  const filterButtons =
    document.querySelectorAll(
      "[data-research-filter]"
    );

  if (filterButtons.length) {

    filterButtons.forEach((button) => {

      button.addEventListener("click", () => {

        const filter =
          button.dataset.researchFilter;

        filterButtons.forEach((item) => {
          item.classList.remove("active");
          item.setAttribute(
            "aria-pressed",
            "false"
          );
        });

        button.classList.add("active");

        button.setAttribute(
          "aria-pressed",
          "true"
        );


        researchCards.forEach((card) => {

          const category =
            card.dataset.category;

          const matches =
            filter === "all" ||
            category === filter;

          card.hidden = !matches;

        });

        updateResearchCount();

      });

    });
  }


  /* ---------------------------------------------------------
     6. RESEARCH COUNT
  --------------------------------------------------------- */

  function updateResearchCount() {

    const visibleCards =
      document.querySelectorAll(
        "[data-research-card]:not([hidden])"
      );

    const countElement =
      document.querySelector(
        "[data-research-count]"
      );

    if (countElement) {
      countElement.textContent =
        visibleCards.length;
    }
  }


  /* ---------------------------------------------------------
     7. EXPANDABLE RESEARCH SECTIONS
  --------------------------------------------------------- */

  document
    .querySelectorAll("[data-expand]")
    .forEach((button) => {

      button.addEventListener("click", () => {

        const targetId =
          button.getAttribute("aria-controls");

        const target =
          document.getElementById(targetId);

        if (!target) return;

        const expanded =
          button.getAttribute("aria-expanded") === "true";

        button.setAttribute(
          "aria-expanded",
          String(!expanded)
        );

        target.hidden = expanded;

        button.querySelector(
          "[data-expand-label]"
        )?.replaceChildren(
          document.createTextNode(
            expanded
              ? "Read more"
              : "Show less"
          )
        );

      });

    });


  /* ---------------------------------------------------------
     8. COPY RESEARCH IDENTIFIER
  --------------------------------------------------------- */

  document
    .querySelectorAll("[data-copy]")
    .forEach((button) => {

      button.addEventListener("click", async () => {

        const value =
          button.dataset.copy;

        if (!value) return;

        try {

          await navigator.clipboard.writeText(value);

          const original =
            button.textContent;

          button.textContent =
            "Copied";

          button.classList.add("copied");

          setTimeout(() => {
            button.textContent = original;
            button.classList.remove("copied");
          }, 1500);

        } catch (error) {

          console.error(
            "Unable to copy value:",
            error
          );

        }

      });

    });


  /* ---------------------------------------------------------
     9. SECURITY SEVERITY LABELS
  --------------------------------------------------------- */

  document
    .querySelectorAll("[data-severity]")
    .forEach((element) => {

      const severity =
        element.dataset.severity
          ?.toLowerCase();

      const allowedLevels = [
        "critical",
        "high",
        "medium",
        "low",
        "informational"
      ];

      if (!allowedLevels.includes(severity)) {
        return;
      }

      element.classList.add(
        `severity-${severity}`
      );

      element.setAttribute(
        "aria-label",
        `Severity: ${severity}`
      );

    });


  /* ---------------------------------------------------------
     10. RESEARCH STATUS
  --------------------------------------------------------- */

  document
    .querySelectorAll("[data-status]")
    .forEach((element) => {

      const status =
        element.dataset.status
          ?.toLowerCase();

      const statuses = {
        active: "Active",
        reviewed: "Reviewed",
        archived: "Archived",
        draft: "Draft",
        monitoring: "Monitoring"
      };

      if (!statuses[status]) return;

      element.textContent =
        statuses[status];

      element.classList.add(
        `status-${status}`
      );

    });


  /* ---------------------------------------------------------
     11. TERMINAL CURSOR
  --------------------------------------------------------- */

  const terminalCursor =
    document.querySelector(
      "[data-terminal-cursor]"
    );

  if (terminalCursor) {

    setInterval(() => {

      const visible =
        terminalCursor.style.opacity !== "0";

      terminalCursor.style.opacity =
        visible ? "0" : "1";

    }, 600);

  }


  /* ---------------------------------------------------------
     12. SCROLL REVEAL
  --------------------------------------------------------- */

  const revealElements =
    document.querySelectorAll(
      "[data-reveal]"
    );

  if (
    revealElements.length &&
    "IntersectionObserver" in window
  ) {

    const observer =
      new IntersectionObserver(
        (entries, observerInstance) => {

          entries.forEach((entry) => {

            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add(
              "is-visible"
            );

            observerInstance.unobserve(
              entry.target
            );

          });

        },
        {
          threshold: 0.12
        }
      );


    revealElements.forEach((element) => {
      observer.observe(element);
    });

  } else {

    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });

  }


  /* ---------------------------------------------------------
     13. BACK TO TOP
  --------------------------------------------------------- */

  const backToTop =
    document.querySelector(
      "[data-back-to-top]"
    );

  if (backToTop) {

    window.addEventListener(
      "scroll",
      () => {

        const visible =
          window.scrollY > 500;

        backToTop.classList.toggle(
          "visible",
          visible
        );

      },
      { passive: true }
    );


    backToTop.addEventListener(
      "click",
      () => {

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

      }
    );

  }


  /* ---------------------------------------------------------
     14. ESCAPE KEY HANDLING
  --------------------------------------------------------- */

  document.addEventListener(
    "keydown",
    (event) => {

      if (event.key !== "Escape") {
        return;
      }

      if (navigation) {
        navigation.classList.remove("open");
      }

      if (menuButton) {
        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );
      }

    }
  );


  /* ---------------------------------------------------------
     15. INITIAL RESEARCH COUNT
  --------------------------------------------------------- */

  updateResearchCount();

});