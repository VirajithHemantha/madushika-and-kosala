// ─────────────────────────────────────────────────────────────
// Single source of truth for the wedding details.
// The invitation, the /admin link generator and the forms all read from here.
// ─────────────────────────────────────────────────────────────

export const WEDDING = {
  bride: {
    name: 'Madushika',
    father: 'Mr. A.B. Sarath',
    mother: 'Mrs. M.G.R. Sujeewa Priyanthi',
  },
  groom: {
    name: 'Kosala',
    father: 'Mr. A.G. Konarathna',
    mother: 'Mrs. Ramyalatha Hettiarachchi',
  },

  // 2027/01/20 — 10.30 AM to 3.30 PM
  dateISO: '2027-01-20T10:30:00',
  dateNumeric: '20 . 01 . 2027',
  dateLong: 'Wednesday, January 20',
  dateFull: 'Wednesday 20 January 2027',
  dateShort: 'January 20, 2027',
  monthYear: 'January 2027',
  yearInWords: 'The Year Two Thousand Twenty Seven',
  startTime: '10:30 AM',
  endTime: '03:30 PM',

  venue: {
    name: 'Monty Hotel',
    hall: 'Ground Floor',
    city: 'Ampara',
    mapQuery: 'Monty Hotel, Ampara',
  },
};

// Paste the Web App URL you get after deploying code.ts in Google Apps Script.
// (Can also be supplied as VITE_GOOGLE_APPS_SCRIPT_URL in .env / Vercel env vars.)
export const GOOGLE_SCRIPT_URL: string =
  (import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL as string | undefined) ||
  'https://script.google.com/macros/s/AKfycby6MRFXryPZs6g7fJ3BnVAZnIQwlHs1jIjmmsidHKyK1rW7KOExoRIhy0Kp6tY9amLw/exec';

export const isScriptConfigured = () => GOOGLE_SCRIPT_URL.startsWith('https://script.google.com/');

export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(WEDDING.venue.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(WEDDING.venue.mapQuery)}`;
