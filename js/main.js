/**
 * Main Application Entry Point (Native ES Module)
 * Orchestrates i18n, theme, interactive tools, portfolio, audit studio,
 * scroll telemetry, ScrollSpy, focus-trapped mobile drawer, and KPI count-ups.
 */

import { initI18n, getLang, toLocaleDigits } from "./i18n.js";
import { initTheme } from "./theme.js";
import { initVatCalculator, initAiSimulator } from "./calculators.js";
import { initPortfolio } from "./portfolio.js";
import { initAuditStudio } from "./audit.js";

function initNavigation() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("fab-top");
  const menuOpenBtn = document.getElementById("menu-open");
  const menuCloseBtn = document.getElementById("menu-close");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const navLinks = Array.from(
    document.querySelectorAll(".primary-nav__link, .mobile-drawer__links a")
  );

  function setDrawerOpen(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuOpenBtn?.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      menuCloseBtn?.focus();
    } else {
      menuOpenBtn?.focus();
    }
  }

  menuOpenBtn?.addEventListener("click", () => setDrawerOpen(true));
  menuCloseBtn?.addEventListener("click", () => setDrawerOpen(false));
  backdrop?.addEventListener("click", () => setDrawerOpen(false));

  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (!drawer?.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      setDrawerOpen(false);
      return;
    }
    if (e.key === "Tab") {
      const focusables = Array.from(
        drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Scroll Progress, Sticky Shadow & Back-To-Top
  function onScroll() {
    const scrollY = window.scrollY;
    header?.classList.toggle("is-scrolled", scrollY > 12);
    backToTop?.classList.toggle("is-visible", scrollY > 560);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Auto-suppress floating WhatsApp pill when Audit Studio is visible (avoids button overlap)
  const auditSection = document.getElementById("audit");
  const fabWa = document.querySelector(".fab-wa");
  if (auditSection && fabWa && "IntersectionObserver" in window) {
    const waObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          fabWa.classList.toggle("is-suppressed", entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );
    waObserver.observe(auditSection);
  }

  // ScrollSpy Active Navigation Highlight
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0.01 }
    );
    sections.forEach((s) => spy.observe(s));
  }
}

function initMicroInteractions() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Mouse-tracking radial spotlight on interactive cards
  if (!reduced && finePointer) {
    document.querySelectorAll(".card--interactive").forEach((card) => {
      card.addEventListener(
        "mousemove",
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  // Scroll Reveal with Subtle Group Staggering
  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!reduced && "IntersectionObserver" in window) {
    const parentCount = new WeakMap();
    revealNodes.forEach((el) => {
      const p = el.parentElement;
      const idx = parentCount.get(p) || 0;
      parentCount.set(p, idx + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(idx * 65, 260)}ms`);
      el.classList.add("reveal");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    revealNodes.forEach((el) => io.observe(el));
  }

  // Tabular KPI Count-Up Animation
  const counters = Array.from(document.querySelectorAll("[data-count-to]"));
  if (!reduced && "IntersectionObserver" in window && counters.length) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          cio.unobserve(el);

          const target = Number(el.getAttribute("data-count-to"));
          const prefix = el.getAttribute("data-prefix") || "";
          const suffix = el.getAttribute("data-suffix") || "";
          const decimals = Number(el.getAttribute("data-decimals") || "0");
          const dur = 1100;
          const start = performance.now();

          function tick(now) {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            const formatted = decimals
              ? val.toFixed(decimals)
              : Math.round(val).toLocaleString("en-US");
            el.textContent = toLocaleDigits(`${prefix}${formatted}${suffix}`, getLang());
            if (p < 1) {
              requestAnimationFrame(tick);
            } else {
              const finalText = decimals
                ? target.toFixed(decimals)
                : target.toLocaleString("en-US");
              const enFinal = el.getAttribute("data-en") || `${prefix}${finalText}${suffix}`;
              const bnFinal = el.getAttribute("data-bn") || toLocaleDigits(enFinal, "bn");
              el.setAttribute("data-en", enFinal);
              el.setAttribute("data-bn", bnFinal);
              el.textContent = getLang() === "bn" ? bnFinal : enFinal;
            }
          }
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((el) => cio.observe(el));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initI18n();
  const audit = initAuditStudio();
  initVatCalculator((payload) => audit.prefill(payload));
  initAiSimulator();
  initPortfolio();
  initNavigation();
  initMicroInteractions();
});
