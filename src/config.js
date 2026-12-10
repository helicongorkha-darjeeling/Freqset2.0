// Everything you are likely to change lives here.

export const CONFIG = {
  // Your WhatsApp business number: country code + number, digits only, e.g. '919800000000'.
  // While it is empty, the WhatsApp buttons still work: WhatsApp opens and the customer picks the chat.
  whatsappNumber: '918882621953',

  // Prices in rupees. Anything left as null shows as [PRICE] on the site.
  // A kit's price covers `includedHours`; each hour after that adds its `extraHour` price.
  // Order of kits: speech kit, basic PA, party set (1 pair), big party set (2 pair).
  prices: {
    includedHours: 4,
    kits: [null, null, null, null],
    extraHour: [null, null, null, null],
    lights: null,
    operator: null,
    ledScreen: null,
    artists: { dj: null, singer: null, anchor: null, photographer: null }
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
