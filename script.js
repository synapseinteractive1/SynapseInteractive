/* ============================================================
   SYNAPSE INTERACTIVE — script.js
   ============================================================ */
(() => {
  "use strict";

  /* ---------- THEME LIGHT/DARK ---------- */
  const root = document.documentElement;
  const THEME_KEY = "synapse-theme";

  function applyTheme(theme) {
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme) applyTheme(savedTheme);

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isLight = root.getAttribute("data-theme") === "light";
      const next = isLight ? "dark" : "light";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  });

  /* ---------- NAVBAR SCROLL ---------- */
  const navbar = document.querySelector(".navbar");
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- MENU MÓVIL ---------- */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  /* ---------- FILTRO DE PORTAFOLIO ---------- */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const pfCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length && pfCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");

        pfCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.classList.toggle("pf-hidden", !show);
        });
      });
    });
  }

  /* ---------- SELECTOR TIPO DE PROYECTO (radio glitch) ---------- */
  document.querySelectorAll(".type-opt input").forEach((input) => {
    input.addEventListener("change", () => {
      const label = input.closest(".type-opt");
      if (!label) return;
      label.animate(
        [{ filter: "hue-rotate(0deg)" }, { filter: "hue-rotate(40deg)" }, { filter: "hue-rotate(0deg)" }],
        { duration: 300 }
      );
    });
  });

  /* ---------- FORMULARIO DE CONTACTO ---------- */
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    const submitBtn = contactForm.querySelector(".submit-btn .data-text");
    const status = contactForm.querySelector(".submit-status");

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector(".submit-btn");
      if (btn.disabled) return;
      btn.disabled = true;

      const original = submitBtn.textContent;
      submitBtn.textContent = "CONNECTING...";
      submitBtn.setAttribute("data-text", "CONNECTING...");
      status.textContent = "> estableciendo enlace seguro...";

      setTimeout(() => {
        submitBtn.textContent = "CONNECTION ESTABLISHED ✓";
        submitBtn.setAttribute("data-text", "CONNECTION ESTABLISHED ✓");
        status.textContent = "> mensaje transmitido. te responderemos pronto.";

        setTimeout(() => {
          submitBtn.textContent = original;
          submitBtn.setAttribute("data-text", original);
          status.textContent = "";
          btn.disabled = false;
          contactForm.reset();
          document.querySelectorAll(".type-opt input")[0]?.click();
        }, 3200);
      }, 1600);
    });
  }

  /* ---------- REVEAL ON SCROLL ---------- */
  const revealEls = document.querySelectorAll(".hud-card, .pf-card, .project-card, .value-node, .timeline-item");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.animation = "fade-up .7s cubic-bezier(.16,.8,.28,1) both";
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  const styleTag = document.createElement("style");
  styleTag.textContent = `@keyframes fade-up{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}`;
  document.head.appendChild(styleTag);
})();
