/**
 * Portfolio Experience:
 *  - Category Filtering (All / Meta Ads / Organic Growth / AI Automation / Certificates)
 *  - Interactive Before/After Comparison Slider (Kuwait & Saudi campaign)
 *  - Keyboard-Navigable High-Res Lightbox (<dialog>) with Zoom & Counter
 */

import { getLang, toLocaleDigits } from "./i18n.js";

export function initPortfolio() {
  const filterBtns = Array.from(document.querySelectorAll("[data-pf-filter]"));
  const cards = Array.from(document.querySelectorAll("[data-pf-item]"));
  const statusEl = document.getElementById("pf-status");

  function applyFilter(category) {
    let visibleCount = 0;
    cards.forEach((card) => {
      const cardCat = card.getAttribute("data-pf-item");
      const show = category === "all" || cardCat === category;
      card.hidden = !show;
      if (show) visibleCount++;
    });

    filterBtns.forEach((btn) => {
      const isMatch = btn.getAttribute("data-pf-filter") === category;
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    if (statusEl) {
      const lang = getLang();
      statusEl.textContent =
        lang === "bn"
          ? `${toLocaleDigits(visibleCount, "bn")}টি ভেরিফায়েড প্রমাণ দেখানো হচ্ছে`
          : `Showing ${visibleCount} verified proof items`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-pf-filter") || "all");
    });
  });

  document.addEventListener("app:langchange", () => {
    const active = filterBtns.find((b) => b.getAttribute("aria-pressed") === "true");
    if (active) applyFilter(active.getAttribute("data-pf-filter") || "all");
  });

  // Interactive Before / After Comparison Slider
  const compareRoot = document.getElementById("ba-compare");
  const compareRange = document.getElementById("ba-range");
  if (compareRoot && compareRange) {
    const syncSlider = () => {
      compareRoot.style.setProperty("--pos", `${compareRange.value}%`);
    };
    compareRange.addEventListener("input", syncSlider);
    syncSlider();
  }

  // Accessible Lightbox Dialog
  const dialog = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbCaption = document.getElementById("lb-caption");
  const lbCounter = document.getElementById("lb-counter");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbZoom = document.getElementById("lb-zoom");
  const lbClose = document.getElementById("lb-close");

  if (!dialog || typeof dialog.showModal !== "function") return;

  const zoomables = Array.from(document.querySelectorAll("[data-lightbox-img]"));
  let currentIndex = 0;

  function getVisibleZoomables() {
    return zoomables.filter((el) => !el.closest("[hidden]"));
  }

  function showSlide(index, list) {
    if (!list.length) return;
    currentIndex = (index + list.length) % list.length;
    const img = list[currentIndex];
    const lang = getLang();

    lbImg.classList.remove("is-zoomed");
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;

    const title =
      (lang === "bn" ? img.getAttribute("data-title-bn") : img.getAttribute("data-title-en")) ||
      img.alt;
    const caption =
      (lang === "bn" ? img.getAttribute("data-cap-bn") : img.getAttribute("data-cap-en")) ||
      img.alt;

    if (lbTitle) lbTitle.textContent = title;
    if (lbCaption) lbCaption.textContent = caption;
    if (lbCounter) {
      lbCounter.textContent = toLocaleDigits(`${currentIndex + 1} / ${list.length}`, lang);
    }
  }

  zoomables.forEach((img) => {
    const container = img.closest(".case-card__media") || img;
    container.setAttribute("tabindex", "0");
    container.setAttribute("role", "button");
    container.setAttribute("aria-label", `Inspect screenshot: ${img.alt}`);

    const open = () => {
      const list = getVisibleZoomables();
      const idx = Math.max(0, list.indexOf(img));
      showSlide(idx, list);
      dialog.showModal();
    };

    container.addEventListener("click", open);
    container.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  lbPrev?.addEventListener("click", () => showSlide(currentIndex - 1, getVisibleZoomables()));
  lbNext?.addEventListener("click", () => showSlide(currentIndex + 1, getVisibleZoomables()));
  lbZoom?.addEventListener("click", () => lbImg.classList.toggle("is-zoomed"));
  lbImg?.addEventListener("click", () => lbImg.classList.toggle("is-zoomed"));
  lbClose?.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      showSlide(currentIndex - 1, getVisibleZoomables());
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showSlide(currentIndex + 1, getVisibleZoomables());
    }
  });
}
