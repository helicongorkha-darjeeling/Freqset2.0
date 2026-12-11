// Everything you are likely to change lives here.

export const CONFIG = {
  // Your WhatsApp business number: country code + number, digits only, e.g. '919800000000'.
  // While it is empty, the WhatsApp buttons still work: WhatsApp opens and the customer picks the chat.
  whatsappNumber: '918882621953',

  // When you reply on WhatsApp, in India time (24-hour clock). The light on the WhatsApp button
  // glows green between these hours.
  replyHours: { from: 9, to: 21 },

  // Prices in rupees, final to the customer. Anything set to null shows as [PRICE] on the site.
  // Change a number here and every page, the booking card and the WhatsApp message follow it.
  //
  // Each kit, the operator and each artist cover `includedHours`. Every hour after that adds
  // the matching extra-hour price. Lights are per event. The LED screen is a "from" price:
  // the exact quote goes out on WhatsApp.
  //
  // How these were set (December 2026): a kit costs about what Siliguri vendors charge just to
  // rent the speakers, so delivery, setup, sound check and pickup feel free. Artists sit 10 to
  // 15% under the cheapest Siliguri listing found. Party set + lights + DJ comes to Rs 9,997,
  // under the Rs 10,000 that Siliguri DJs ask for a DJ with their own setup.
  prices: {
    includedHours: 4,
    // Speech kit, basic PA, party set (1 pair), big party set (2 pair, operator included).
    kits: [999, 1999, 3499, 6999],
    extraHour: [99, 199, 299, 599],
    lights: 1999,
    operator: 999,
    operatorExtraHour: 199,
    ledScreen: 9999,
    artists: { dj: 4499, singer: 6999, anchor: 4499, photographer: 6999 },
    artistExtraHour: 999
  },

  // Turn on once real clips are in public/clips (see README).
  showClips: false
};

export function waLink(text) {
  const number = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
  return 'https://wa.me/' + number + (text ? '?text=' + encodeURIComponent(text) : '');
}

export function prettyNumber() {
  const n = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
  if (n.length === 12 && n.startsWith('91')) return '+91 ' + n.slice(2, 7) + ' ' + n.slice(7);
  return n ? '+' + n : '';
}
