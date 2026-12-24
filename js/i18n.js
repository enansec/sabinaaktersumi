/**
 * Bilingual Runtime Engine (EN <-> বাংলা)
 * Persists user preference and notifies interactive widgets via CustomEvent.
 */

const STORAGE_KEY = "sumi_site_lang";
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

let currentLang = "en";

export function getLang() {
  return currentLang;
}

export function toLocaleDigits(value, lang = currentLang) {
  const str = String(value);
  if (lang !== "bn") return str;
  return str.replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

export function formatMoney(amount, currency, lang = currentLang) {
  const rounded = Math.round(amount);
  const formatted = rounded.toLocaleString("en-US");
  const prefixed = currency === "BDT" ? `৳${formatted}` : `$${formatted}`;
  return toLocaleDigits(prefixed, lang);
}

export function initI18n() {
  const translatables = Array.from(document.querySelectorAll("[data-bn]"));
  translatables.forEach((el) => {
    if (!el.hasAttribute("data-en")) {
      el.setAttribute("data-en", el.textContent);
    }
  });

  const placeholders = Array.from(document.querySelectorAll("[data-bn-ph]"));
  placeholders.forEach((el) => {
    if (!el.hasAttribute("data-en-ph")) {
      el.setAttribute("data-en-ph", el.getAttribute("placeholder") || "");
    }
  });

  const btnEn = document.getElementById("lang-en");
  const btnBn = document.getElementById("lang-bn");

  function applyLang(next, persist = true) {
    currentLang = next === "bn" ? "bn" : "en";
    document.documentElement.lang = currentLang;
    document.body.classList.toggle("lang-bn", currentLang === "bn");

    translatables.forEach((el) => {
      const target = el.getAttribute(currentLang === "bn" ? "data-bn" : "data-en");
      if (target !== null) el.textContent = target;
    });

    placeholders.forEach((el) => {
      const target = el.getAttribute(currentLang === "bn" ? "data-bn-ph" : "data-en-ph");
      if (target !== null) el.setAttribute("placeholder", target);
    });

    if (btnEn) btnEn.setAttribute("aria-pressed", String(currentLang === "en"));
    if (btnBn) btnBn.setAttribute("aria-pressed", String(currentLang === "bn"));

    document.title =
      currentLang === "bn"
        ? "সাবিনা আক্তার সুমি | Facebook Ads, Google Ads, SEO ও AI অটোমেশন"
        : "Sabina Akter Sumi | Meta Ads, Google Ads, SEO & AI Automation";

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch {
        /* ignore private browsing quota errors */
      }
    }

    document.dispatchEvent(
      new CustomEvent("app:langchange", { detail: { lang: currentLang } })
    );
  }

  btnEn?.addEventListener("click", () => applyLang("en"));
  btnBn?.addEventListener("click", () => applyLang("bn"));

  let saved = "en";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "bn") saved = stored;
  } catch {
    /* default to en */
  }

  applyLang(saved, false);
  return { getLang, applyLang };
}
