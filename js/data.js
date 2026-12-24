/**
 * Single Source of Truth — Verified Profile Data & Domain Models
 * Sabina Akter Sumi (Digital Marketer & AI Automation Specialist)
 */

export const PROFILE = Object.freeze({
  name: "Sabina Akter Sumi",
  shortName: "Sumi Akter",
  locationEn: "Mohammadpur, Dhaka, Bangladesh",
  locationBn: "মোহাম্মদপুর, ঢাকা, বাংলাদেশ",
  whatsappNumber: "8801703787273",
  whatsappDisplay: "+880 1703-787273",
  email: "sabinaaktersumi62@gmail.com",
  facebookUrl: "https://www.facebook.com/sabinaaktersumi00/",
  messengerUrl: "https://m.me/sabinaaktersumi00",
  youtubeUrl: "https://www.youtube.com/@sumidigitalmarketer",
  usdToBdt: 120
});

/**
 * Transparent benchmark models derived from Sumi Akter's published
 * Meta Ads Manager case studies (e.g., $0.023–$0.26 per message).
 * Always shown as illustrative planning ranges, never guaranteed sales.
 */
export const NICHE_BENCHMARKS = Object.freeze({
  fcommerce: {
    id: "fcommerce",
    labelEn: "Fashion / F-Commerce",
    labelBn: "ফ্যাশন / এফ-কমার্স",
    cpmUsd: 1.15,
    costPerMsgLowUsd: 0.035,
    costPerMsgHighUsd: 0.09
  },
  gadgets: {
    id: "gadgets",
    labelEn: "Gadgets & Retail",
    labelBn: "গ্যাজেট ও রিটেইল",
    cpmUsd: 1.45,
    costPerMsgLowUsd: 0.055,
    costPerMsgHighUsd: 0.14
  },
  travel: {
    id: "travel",
    labelEn: "Travel & Local Services",
    labelBn: "ট্রাভেল ও সার্ভিস",
    cpmUsd: 1.8,
    costPerMsgLowUsd: 0.08,
    costPerMsgHighUsd: 0.22
  },
  international: {
    id: "international",
    labelEn: "Gulf / International",
    labelBn: "বিদেশি / প্রবাসী ব্র্যান্ড",
    cpmUsd: 3.1,
    costPerMsgLowUsd: 0.16,
    costPerMsgHighUsd: 0.35
  }
});

/**
 * Live AI Messenger Simulator Replies (demonstrating her real
 * n8n + Google Gemini + Google Sheets + Meta Graph API workflow).
 */
export const AI_SIM_PROMPTS = [
  {
    id: "price",
    en: "How much is the cotton three-piece & delivery?",
    bn: "কটন থ্রি-পিসের দাম আর ডেলিভারি চার্জ কত?"
  },
  {
    id: "vat",
    en: "Can I really save 15% VAT on Facebook Ads?",
    bn: "Facebook Ads-এ কি সত্যিই ১৫% VAT সেভ করা যায়?"
  },
  {
    id: "ads",
    en: "My boosts get likes but no real orders.",
    bn: "বুস্ট করলে লাইক আসে কিন্তু অর্ডার আসে না।"
  },
  {
    id: "bot",
    en: "Can this AI bot reply at 3 AM automatically?",
    bn: "এই AI বট কি রাত ৩টাতেও অটো রিপ্লাই দেবে?"
  }
];

export const AI_SIM_KNOWLEDGE = {
  price: {
    en: "Checked live Google Sheets inventory: Premium Cotton 3-Piece is ৳1,450 (In Stock: 14 pcs). Delivery inside Dhaka is ৳70 (24–48 hrs) and outside Dhaka ৳130. Would you like to confirm with your name, phone, and address?",
    bn: "Google Sheets থেকে লাইভ স্টক চেক করা হয়েছে: প্রিমিয়াম কটন থ্রি-পিস ৳১,৪৫০ (স্টক আছে: ১৪টি)। ঢাকায় ডেলিভারি চার্জ ৳৭০ (২৪–৪৮ ঘণ্টা) এবং ঢাকার বাইরে ৳১৩০। অর্ডার কনফার্ম করতে আপনার নাম, ফোন নম্বর ও ঠিকানা দিন।"
  },
  vat: {
    en: "Yes! Without a verified BIN in your Meta or TikTok Ad Account, an extra 15% VAT is deducted from every ad bill. Sumi helps verify your legitimate BIN safely so 100% of your budget goes toward reaching buyers.",
    bn: "হ্যাঁ! Meta বা TikTok অ্যাড অ্যাকাউন্টে সঠিক BIN verify করা না থাকলে প্রতি বিলে অতিরিক্ত ১৫% VAT কাটে। সুমি নিরাপদে ভেরিফায়েড BIN সেটআপে সাহায্য করেন, যাতে আপনার বাজেট শুধু কাস্টমার আনতেই খরচ হয়।"
  },
  ads: {
    en: "Boosting with the wrong Campaign Objective (like Engagement instead of Sales/Messages) brings likes instead of buyers. Sumi audits your audience targeting, 3-second hook, and conversion setup so you pay for real customer messages.",
    bn: "ভুল Campaign Objective (যেমন Sales/Messages-এর বদলে Engagement) দিয়ে বুস্ট করলে শুধু লাইক আসে, সেল হয় না। সুমি আপনার টার্গেটিং, ৩ সেকেন্ডের হুক এবং কনভার্সন সেটআপ ঠিক করে আসল কাস্টমার মেসেজ আনেন।"
  },
  bot: {
    en: "Yes — 24/7, even at 3 AM! Powered by n8n + Google Gemini + Google Sheets, this agent reads your real product catalog, replies naturally in Bangla or English in ~200ms, and logs interested buyers for follow-up.",
    bn: "অবশ্যই — দিন-রাত ২৪ ঘণ্টা, এমনকি রাত ৩টাতেও! n8n + Google Gemini + Google Sheets দিয়ে তৈরি এই এজেন্ট আপনার প্রোডাক্ট লিস্ট দেখে বাংলা বা ইংরেজিতে ~২০০ মিলিসেকেন্ডে উত্তর দেয় এবং আগ্রহী কাস্টমারের ফলো-আপ রাখে।"
  },
  fallback: {
    en: "Thanks for reaching out! I checked our live knowledge sheet. For custom campaign audits, BIN 15% VAT verification, or a 24/7 AI bot like this one, scroll down to the Free Audit Studio or tap WhatsApp (+880 1703-787273).",
    bn: "মেসেজ করার জন্য ধন্যবাদ! আপনার প্রশ্নের তথ্য নোট করা হয়েছে। ফ্রি পেজ অডিট, ১৫% VAT সেভিংস (BIN), বা আপনার পেজের জন্য এমন ২৪/৭ AI বট নিতে নিচের ফ্রি অডিট ফর্ম পূরণ করুন অথবা WhatsApp (+880 1703-787273) করুন।"
  }
};
