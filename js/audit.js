/**
 * Smart Free Page Audit Studio & Live Bilingual Brief Composer
 * Generates structured WhatsApp, Messenger, Email, and Clipboard outreach messages.
 */

import { PROFILE } from "./data.js";
import { getLang } from "./i18n.js";

export function showToast(message) {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast__dot" aria-hidden="true"></span><span></span>`;
  toast.querySelector("span:last-child").textContent = message;
  region.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 220ms ease, transform 220ms ease";
    setTimeout(() => toast.remove(), 240);
  }, 3200);
}

export function initAuditStudio() {
  const fields = {
    name: document.getElementById("f-name"),
    business: document.getElementById("f-business"),
    service: document.getElementById("f-service"),
    budget: document.getElementById("f-budget"),
    link: document.getElementById("f-link"),
    goal: document.getElementById("f-goal")
  };

  const preview = document.getElementById("msg-preview");
  const waBtn = document.getElementById("wa-send");
  const emailBtn = document.getElementById("email-send");
  const copyBtn = document.getElementById("copy-btn");

  if (!preview || !fields.service) return { prefill: () => {} };

  const val = (el) => (el?.value || "").trim();

  function buildMessage() {
    const lang = getLang();
    const name = val(fields.name);
    const business = val(fields.business);
    const serviceOpt = fields.service.options[fields.service.selectedIndex];
    const budgetOpt = fields.budget.options[fields.budget.selectedIndex];
    const service = lang === "bn" ? (serviceOpt?.textContent || fields.service.value) : fields.service.value;
    const budget = lang === "bn" ? (budgetOpt?.textContent || fields.budget.value) : fields.budget.value;
    const link = val(fields.link);
    const goal = val(fields.goal);

    if (lang === "bn") {
      const lines = ["আসসালামু আলাইকুম সুমি আপু,"];
      lines.push(
        `আমি ${name || "…"}` +
          (business ? ` (${business})` : "") +
          "। আপনার ওয়েবসাইট থেকে মেসেজ করছি।"
      );
      lines.push(`আগ্রহী সার্ভিস: ${service} (ফ্রি পেজ অডিটসহ)`);
      lines.push(`মাসিক আনুমানিক বাজেট: ${budget}`);
      if (link) lines.push(`পেজ/ওয়েবসাইট লিংক: ${link}`);
      if (goal) lines.push(`আমার লক্ষ্য: ${goal}`);
      lines.push("ধন্যবাদ!");
      return lines.join("\n");
    }

    const lines = ["Assalamu Alaikum Sumi,"];
    lines.push(
      `I'm ${name || "…"}` +
        (business ? ` (${business})` : "") +
        ", messaging from your website."
    );
    lines.push(`Interested in: ${service} (+ Free Page Audit)`);
    lines.push(`Estimated monthly budget: ${budget}`);
    if (link) lines.push(`Page / Website link: ${link}`);
    if (goal) lines.push(`My goal: ${goal}`);
    lines.push("Thank you!");
    return lines.join("\n");
  }

  function refresh() {
    const msg = buildMessage();
    preview.textContent = msg;

    if (waBtn) {
      waBtn.href = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    }
    if (emailBtn) {
      const subject = encodeURIComponent(
        `Free Audit Inquiry — ${fields.service.value}`
      );
      emailBtn.href = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(msg)}`;
    }
  }

  Object.values(fields).forEach((el) => {
    el?.addEventListener("input", refresh);
    el?.addEventListener("change", refresh);
  });

  copyBtn?.addEventListener("click", async () => {
    const msg = buildMessage();
    const lang = getLang();
    try {
      await navigator.clipboard.writeText(msg);
      showToast(
        lang === "bn"
          ? "মেসেজ কপি হয়েছে! এখন WhatsApp বা Messenger-এ পাঠিয়ে দিন।"
          : "Message copied! Paste it into WhatsApp or Messenger."
      );
    } catch {
      const ta = document.createElement("textarea");
      ta.value = msg;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(
        lang === "bn" ? "মেসেজ কপি হয়েছে!" : "Message copied to clipboard!"
      );
    }
  });

  function prefill({ service, budget, goal } = {}) {
    if (service && fields.service) {
      const hasOption = Array.from(fields.service.options).some(
        (o) => o.value === service
      );
      if (hasOption) fields.service.value = service;
    }
    if (budget && fields.budget) {
      const hasBudget = Array.from(fields.budget.options).some(
        (o) => o.value === budget
      );
      if (hasBudget) fields.budget.value = budget;
    }
    if (goal && fields.goal) {
      fields.goal.value = goal;
    }
    refresh();

    const target = document.getElementById("audit");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => fields.name?.focus({ preventScroll: true }), 450);

    showToast(
      getLang() === "bn"
        ? "আপনার অডিট ফর্মে তথ্য যোগ করা হয়েছে!"
        : "Pre-filled your Free Audit brief below!"
    );
  }

  // Bind all service / package buttons
  document.querySelectorAll("[data-prefill-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefill({ service: btn.getAttribute("data-prefill-service") });
    });
  });

  document.addEventListener("app:langchange", refresh);
  refresh();

  return { prefill, refresh };
}
