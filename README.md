# Sabina Akter Sumi — Digital Marketing & AI Automation Portfolio

A high-performance, agency-grade, bilingual (**English / বাংলা**) web platform built with **Advanced Semantic HTML5**, **Layered Modern CSS3**, and **Modular Vanilla ES Modules** for **Sabina Akter Sumi** (*Digital Marketer & AI Automation Specialist, Dhaka, Bangladesh*).

---

## Profile & Digital Presence Audit Summary

Before designing and engineering this site, a full cross-platform audit was conducted across her **Facebook Page** (`@sabinaaktersumi00`, 5.5K+ followers), **Messenger Business Menu**, **YouTube Channel** (`@sumidigitalmarketer`, 1.13K+ subscribers, 234+ videos), and **existing GitHub Pages site**.

### Key Upgrades Delivered Over the Previous Site

| Area | Previous Single-File Site | This Upgraded Architecture |
| :--- | :--- | :--- |
| **Initial HTML Payload** | **2.68 MB** monolith (19 base64 images inlined in HTML, blocking first paint) | **~40 KB** clean semantic HTML with external lazy-loaded assets & explicit dimensions (**CLS = 0**) |
| **Missing Revenue Pillars** | Omitted her highest-demand viral offer (**BIN 15% VAT Verification**) and full 15-item Facebook Page setup suite | Dedicated **Meta & TikTok BIN 15% VAT** service pillar + interactive **15% VAT Savings Calculator** + full 15-item FB suite |
| **AI Automation Proof** | Static screenshots only | Interactive **Live n8n + Google Gemini (~200ms) Messenger Bot Simulator** with animated 5-node execution trace |
| **SEO & Discoverability** | Zero JSON-LD structured data, zero OpenGraph/Twitter meta tags, missing Google Font load (`Bricolage Grotesque`) | Complete **Schema.org JSON-LD** (`Person` + `ProfessionalService`), OpenGraph/Twitter metadata, `manifest.webmanifest`, and properly loaded fonts |
| **Theme & Accessibility** | Forced `color-scheme: dark` with no user switcher | Full **Light (Editorial Ivory) + Dark (Obsidian Emerald)** theme engine with zero-FOUC bootstrapper, WCAG AA contrast, skip-link, focus-trapped mobile drawer, and keyboard-navigable `<dialog>` lightbox |
| **Authority & Content** | No YouTube content showcase despite 234+ tutorials | Integrated **YouTube Knowledge Hub** linking her top educational tutorials |

---

## Architecture

Zero build step required — pure static web standards ready for GitHub Pages, Cloudflare Pages, Vercel, or Netlify.

```text
sabinaaktersumi/
├── index.html                  # Semantic HTML5, Schema.org JSON-LD, OpenGraph, ARIA landmarks
├── manifest.webmanifest        # PWA manifest
├── assets/
│   ├── favicon.svg             # Custom vector monogram
│   └── images/                 # 19 verified portrait, Meta Ads, organic growth, n8n, & certificate assets
├── css/
│   ├── tokens.css              # @layer cascade, design tokens, fluid clamp() scales, light/dark themes
│   ├── base.css                # Reset, typography, bilingual Bangla rules, focus-visible & reduced-motion
│   ├── layout.css              # Sticky glass header, focus-trapped drawer, responsive grid, mobile action bar
│   ├── components.css          # Buttons, interactive cards, range slider, Before/After slider, lightbox, toasts
│   └── sections.css            # Section layouts & responsive breakpoints (320px → 2560px)
└── js/
    ├── data.js                 # Verified profile config, niche benchmarks, AI simulator knowledge base
    ├── i18n.js                 # EN <-> বাংলা runtime switcher + Bangla numeral formatting + localStorage
    ├── theme.js                # Persistent Light/Dark theme engine
    ├── calculators.js          # 15% BIN VAT & Ad Reach Estimator + Live n8n/Gemini AI Bot Simulator
    ├── portfolio.js            # Category filtering, Before/After slider, keyboard-accessible Lightbox
    ├── audit.js                # Live bilingual WhatsApp / Messenger / Email / Copy Audit Brief Studio
    └── main.js                 # ES module orchestrator, ScrollSpy, ScrollReveal, KPI count-up
```

---

## Local Preview

Because the project uses native ES Modules (`<script type="module">`), serve it over any local HTTP server:

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

---

## License

Built for **Sabina Akter Sumi** · Managed via [enansec/sabinaaktersumi](https://github.com/enansec/sabinaaktersumi).
