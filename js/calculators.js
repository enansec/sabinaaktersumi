/**
 * Interactive Client Conversion Lab:
 *  1) 15% Meta/TikTok BIN VAT Savings & Ad Reach/Message Estimator
 *  2) Live n8n + Google Gemini (~200ms) AI Messenger Bot Simulator
 */

import { PROFILE, NICHE_BENCHMARKS, AI_SIM_PROMPTS, AI_SIM_KNOWLEDGE } from "./data.js";
import { getLang, toLocaleDigits, formatMoney } from "./i18n.js";

export function initVatCalculator(onApplyToAudit) {
  const slider = document.getElementById("calc-spend");
  const spendOut = document.getElementById("calc-spend-display");
  const vatMonthlyOut = document.getElementById("calc-vat-monthly");
  const vatYearlyOut = document.getElementById("calc-vat-yearly");
  const reachOut = document.getElementById("calc-reach");
  const msgsOut = document.getElementById("calc-messages");
  const btnBdt = document.getElementById("curr-bdt");
  const btnUsd = document.getElementById("curr-usd");
  const nicheBtns = Array.from(document.querySelectorAll("[data-niche]"));
  const applyBtn = document.getElementById("calc-apply-btn");

  if (!slider) return;

  let currency = "BDT";
  let nicheKey = "fcommerce";

  const ranges = {
    BDT: { min: 5000, max: 200000, step: 2500, defaultVal: 30000 },
    USD: { min: 50, max: 2000, step: 25, defaultVal: 300 }
  };

  function syncSliderRange(resetValue = false) {
    const cfg = ranges[currency];
    slider.min = String(cfg.min);
    slider.max = String(cfg.max);
    slider.step = String(cfg.step);
    if (resetValue) slider.value = String(cfg.defaultVal);
  }

  function render() {
    const lang = getLang();
    const spend = Number(slider.value);
    const min = Number(slider.min);
    const max = Number(slider.max);
    const pct = ((spend - min) / (max - min)) * 100;
    slider.style.setProperty("--range-pct", `${pct.toFixed(1)}%`);

    const spendUsd = currency === "BDT" ? spend / PROFILE.usdToBdt : spend;
    const niche = NICHE_BENCHMARKS[nicheKey] || NICHE_BENCHMARKS.fcommerce;

    const monthlyVatSaved = spend * 0.15;
    const yearlyVatSaved = monthlyVatSaved * 12;

    const reachLow = Math.round(((spendUsd / niche.cpmUsd) * 1000) * 0.78);
    const reachHigh = Math.round(((spendUsd / niche.cpmUsd) * 1000) * 1.18);

    const msgLow = Math.max(15, Math.round(spendUsd / niche.costPerMsgHighUsd));
    const msgHigh = Math.max(msgLow + 20, Math.round(spendUsd / niche.costPerMsgLowUsd));

    if (spendOut) spendOut.textContent = formatMoney(spend, currency, lang);
    if (vatMonthlyOut) vatMonthlyOut.textContent = formatMoney(monthlyVatSaved, currency, lang);
    if (vatYearlyOut) vatYearlyOut.textContent = formatMoney(yearlyVatSaved, currency, lang);

    const formatCompact = (n) => {
      if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K`;
      return String(n);
    };

    if (reachOut) {
      reachOut.textContent = toLocaleDigits(
        `${formatCompact(reachLow)} – ${formatCompact(reachHigh)}`,
        lang
      );
    }
    if (msgsOut) {
      msgsOut.textContent = toLocaleDigits(
        `${msgLow.toLocaleString("en-US")} – ${msgHigh.toLocaleString("en-US")}`,
        lang
      );
    }
  }

  function setCurrency(next) {
    if (currency === next) return;
    currency = next;
    btnBdt?.setAttribute("aria-pressed", String(currency === "BDT"));
    btnUsd?.setAttribute("aria-pressed", String(currency === "USD"));
    syncSliderRange(true);
    render();
  }

  btnBdt?.addEventListener("click", () => setCurrency("BDT"));
  btnUsd?.addEventListener("click", () => setCurrency("USD"));
  slider.addEventListener("input", render);

  nicheBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      nicheKey = btn.getAttribute("data-niche") || "fcommerce";
      nicheBtns.forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn))
      );
      render();
    });
  });

  applyBtn?.addEventListener("click", () => {
    const spend = Number(slider.value);
    const budgetText =
      currency === "BDT"
        ? spend < 10000
          ? "Under ৳10,000"
          : spend <= 30000
          ? "৳10,000 to ৳30,000"
          : spend <= 50000
          ? "৳30,000 to ৳50,000"
          : "৳50,000+"
        : spend <= 300
        ? "$100 to $300 (USD)"
        : spend <= 1000
        ? "$300 to $1,000 (USD)"
        : "$1,000+ (USD)";

    const niche = NICHE_BENCHMARKS[nicheKey];
    onApplyToAudit?.({
      service: "Facebook & Instagram Ads + BIN Verification",
      budget: budgetText,
      goal:
        getLang() === "bn"
          ? `মাসিক ${formatMoney(spend, currency, "bn")} বাজেটে ${niche.labelBn} সেলস বাড়ানো এবং ১৫% VAT সেভ করা।`
          : `Grow sales for ${niche.labelEn} with ~${formatMoney(spend, currency, "en")}/mo budget and save 15% VAT via BIN.`
    });
  });

  document.addEventListener("app:langchange", render);
  syncSliderRange(true);
  render();
}

export function initAiSimulator() {
  const chatBox = document.getElementById("sim-chat");
  const promptRow = document.getElementById("sim-prompts");
  const form = document.getElementById("sim-form");
  const input = document.getElementById("sim-input");
  const nodes = Array.from(document.querySelectorAll("[data-n8n-node]"));
  const latencyLabel = document.getElementById("sim-latency");

  if (!chatBox || !promptRow) return;

  let busy = false;

  function renderPrompts() {
    const lang = getLang();
    promptRow.innerHTML = "";
    AI_SIM_PROMPTS.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sim-prompt-btn";
      btn.textContent = lang === "bn" ? item.bn : item.en;
      btn.addEventListener("click", () => handleQuery(btn.textContent, item.id));
      promptRow.appendChild(btn);
    });
  }

  function appendMessage(role, text, meta = "") {
    const bubble = document.createElement("div");
    bubble.className = `sim-msg sim-msg--${role}`;
    bubble.textContent = text;
    if (meta) {
      const span = document.createElement("span");
      span.className = "sim-msg__meta";
      span.textContent = meta;
      bubble.appendChild(span);
    }
    chatBox.appendChild(bubble);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function detectIntent(rawText) {
    const q = rawText.toLowerCase();
    if (/vat|bin|১৫%|15%|tax|ভ্যাট/.test(q)) return "vat";
    if (/price|cost|delivery|টাকা|দাম|ডেলিভারি|dress|order|থ্রি/.test(q)) return "price";
    if (/boost|like|sales|ad|অ্যাড|বুস্ট|সেল|অর্ডার/.test(q)) return "ads";
    if (/bot|ai|24|night|auto|n8n|gemini|রাত|অটো|বট/.test(q)) return "bot";
    return "fallback";
  }

  async function animatePipeline() {
    nodes.forEach((n) => n.classList.remove("is-active", "is-done"));
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].classList.add("is-active");
      await new Promise((r) => setTimeout(r, 75));
      nodes[i].classList.remove("is-active");
      nodes[i].classList.add("is-done");
    }
  }

  async function handleQuery(text, forcedIntent = null) {
    const trimmed = (text || "").trim();
    if (!trimmed || busy) return;
    busy = true;

    const lang = getLang();
    appendMessage("user", trimmed);
    if (input) input.value = "";

    const simMs = 178 + Math.floor(Math.random() * 48);
    await animatePipeline();

    const intent = forcedIntent || detectIntent(trimmed);
    const reply = AI_SIM_KNOWLEDGE[intent]?.[lang] || AI_SIM_KNOWLEDGE.fallback[lang];
    const meta =
      lang === "bn"
        ? `n8n + Gemini · ${toLocaleDigits(simMs, "bn")}ms`
        : `n8n + Gemini · ${simMs}ms`;

    if (latencyLabel) {
      latencyLabel.textContent = toLocaleDigits(`${simMs}ms`, lang);
    }

    appendMessage("bot", reply, meta);
    busy = false;
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleQuery(input?.value || "");
  });

  document.addEventListener("app:langchange", renderPrompts);
  renderPrompts();
}
