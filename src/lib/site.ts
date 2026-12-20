export const SITE_NAME = "Hidden Trails";
export const SITE_DESCRIPTION =
  "A trekking app for Bhutan. Browse 76 treks with full elevation profiles, follow the route on a live map, learn what lives along it, and collect a stamp for each one you finish.";

/** Set NEXT_PUBLIC_SITE_URL to override; Vercel supplies the production domain itself. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const NAV = [
  { href: "/#trails", label: "Trails" },
  { href: "/#route", label: "Places" },
  { href: "/#hike", label: "On the trail" },
  { href: "/#nature", label: "Nature" },
  { href: "/#community", label: "Community" },
  { href: "/#passport", label: "Passport" },
];
