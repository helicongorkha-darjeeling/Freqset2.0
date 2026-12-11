import { CONFIG } from './config.js';

// Light the LED on every WhatsApp button while we're replying (CONFIG.replyHours, India time).
export function markOnline() {
  const hourFmt = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Kolkata' });
  const apply = () => {
    const h = Number(hourFmt.format(new Date()));
    const open = h >= CONFIG.replyHours.from && h < CONFIG.replyHours.to;
    document.querySelectorAll('.wa-dial').forEach((d) => d.classList.toggle('is-online', open));
  };
  apply();
  setInterval(apply, 60000);
}
