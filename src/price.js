import { CONFIG } from './config.js';

const ARTIST_KEYS = ['', 'dj', 'singer', 'anchor', 'photographer'];

// Returns the total in rupees, or null while any price it needs is still unset.
export function quote({ kit, hours, lights, operator, artist }) {
  const p = CONFIG.prices;
  const base = p.kits[kit];
  if (base == null) return null;
  let total = base;
  const extra = Math.max(0, hours - p.includedHours);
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
  }
  if (artist > 0) {
    const a = p.artists[ARTIST_KEYS[artist]];
    if (a == null) return null;
    total += a;
  }
  return total;
}

export const rupees = (n) => '₹' + Number(n).toLocaleString('en-IN');
export const PRICE_PLACEHOLDER = '[PRICE]';
