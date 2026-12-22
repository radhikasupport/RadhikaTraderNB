/**
 * Radhika Trader — Site Configuration
 * -----------------------------------
 * Channel links go to Telegram Channel (+0hbvFVG_94Q1ZGFl).
 * Plan & desk buttons redirect directly to Telegram Chat (@Trader_Earn_MR) with pre-filled NEW JOINING text.
 * WhatsApp buttons link directly to +27687207274.
 */
window.RADHIKA_CONFIG = {
  brandName: "Radhika Trader",
  brandSubtitle: "Market Structure & Risk Education",
  founderName: "Radhika",
  founderExperience: "9+ Years in Indian Markets",

  // WhatsApp (+27687207274)
  whatsappNumber: "27687207274",
  whatsappDisplay: "+27 68 720 7274",
  defaultWhatsAppMessage:
    "Hello Radhika Trader team, I visited your website and would like to know more about the daily market notes and plans.",

  // Telegram Channel (for Free Community / General Channel links)
  telegramChannelUrl: "https://t.me/+0hbvFVG_94Q1ZGFl",

  // Telegram Direct Chat (for Plan Buttons & Support Desk)
  telegramSupportHandle: "@Trader_Earn_MR",
  telegramPlanBaseUrl: "https://t.me/Trader_Earn_MR/",
  telegramPlanText: "*𝗡𝗘𝗪_𝗝𝗢𝗜𝗡𝗜𝗡𝗚_*",

  // Contact & Social Links
  email: "support.radhika@gmail.com",
  officeAddress:
    "Suite 408, Corporate Enclave, SG Highway, Ahmedabad, Gujarat - 380054",
  socials: {
    youtube: "https://youtube.com/@RadhikaTrader",
    instagram: "https://instagram.com/radhikatrader",
    x: "https://x.com/radhikatrader"
  }
};

window.buildWhatsAppUrl = function buildWhatsAppUrl(customMessage) {
  var cfg = window.RADHIKA_CONFIG;
  var msg = encodeURIComponent(customMessage || cfg.defaultWhatsAppMessage);
  return "https://wa.me/" + cfg.whatsappNumber + "?text=" + msg;
};

window.buildTelegramPlanUrl = function buildTelegramPlanUrl(customText) {
  var cfg = window.RADHIKA_CONFIG;
  var text = customText || cfg.telegramPlanText;
  return (
    cfg.telegramPlanBaseUrl +
    "?text=" +
    encodeURIComponent(text).replace(/'/g, "%27")
  );
};
