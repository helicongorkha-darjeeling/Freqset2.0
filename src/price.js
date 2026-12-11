import { CONFIG } from './config.js';

const ARTIST_KEYS = ['', 'dj', 'singer', 'anchor', 'photographer'];

// Returns the total in rupees, or null while any price it needs is still unset.
// The kit, the operator and the artist each cover `includedHours`; longer bookings add each
// one's extra-hour price, so the price on the booking card holds for any length of event.
export function quote({ kit, hours, lights, operator, artist }) {
  const p = CONFIG.prices;
  const base = p.kits[kit];
  if (base == null) return null;
  const extra = Math.max(0, hours - p.includedHours);
  let total = base;
  if (extra > 0) {
    if (p.extraHour[kit] == null) return null;
    total += extra * p.extraHour[kit];
  }
  if (lights) {
    if (p.lights == null) return null;
    total += p.lights;
  }
  if (operator && kit !== 3) {
    if (p.operator == null) return null;
    total += p.operator;
    if (extra > 0) {
      if (p.operatorExtraHour == null) return null;
      total += extra * p.operatorExtraHour;
    }
  }
  if (artist > 0) {
    const a = p.artists[ARTIST_KEYS[artist]];
    if (a == null) return null;
    total += a;
    if (extra > 0) {
      if (p.artistExtraHour == null) return null;
      total += extra * p.artistExtraHour;
    }
  }
  return total;
}

// Every "from" price the pages show, by name. index.html uses them as {{price:name}}, filled in
// at build time (see vite.config.js), so the prices are in the page even before JavaScript runs.
export function priceList() {
  const p = CONFIG.prices;
  const kitsSet = p.kits.every((v) => v != null);
  return {
    speech: p.kits[0], pa: p.kits[1], party: p.kits[2], big: p.kits[3],
    lights: p.lights, led: p.ledScreen,
    dj: p.artists.dj, singer: p.artists.singer, anchor: p.artists.anchor, photographer: p.artists.photographer,
    from: kitsSet ? Math.min(...p.kits) : null,
    // The DJ night: party set, lights and a DJ for the included hours.
    djnight: quote({ kit: 2, hours: p.includedHours, lights: true, operator: false, artist: 1 })
  };
}

export const rupees = (n) => '₹' + Number(n).toLocaleString('en-IN');
export const PRICE_PLACEHOLDER = '[PRICE]';
export const priceText = (n) => (n == null ? PRICE_PLACEHOLDER : rupees(n));
