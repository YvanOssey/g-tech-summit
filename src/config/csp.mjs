// Content Security Policy, shared by next.config.mjs (HTTP header) and the
// root layout (<meta> tag). Plain JavaScript so the config can import it on
// hosts without the native Next.js compiler (see docs/mise-en-ligne.md).
//
// Why both the header and the <meta>: Hostinger's CDN adds its own CSP header
// ("upgrade-insecure-requests") alongside ours; both are enforced by the
// browser (a request must satisfy every policy). Our header does reach the
// browser (checked 2026-12-11: two Content-Security-Policy headers are served),
// but the <meta> copy keeps the policy in the page should a future CDN change
// drop the header. frame-ancestors only works as a header; it is left out of
// the <meta>, where it would be ignored (X-Frame-Options: DENY also blocks
// framing).
//
// Scripts: Next.js streams a few inline bootstrap scripts and the site adds one
// (the intro curtain). Blocking inline scripts would need a per-request nonce,
// which forces every page to render on each request and loses the CDN cache the
// public pages rely on. So inline scripts stay allowed ('unsafe-inline'); in
// exchange every OTHER source is locked to this site: an injected tag cannot
// load a script from another origin, call eval() (production), reach another
// host, exfiltrate to a third party, or embed a foreign frame. 'unsafe-eval' is
// added in development only, where Next.js's hot reload needs it.
//
// The only third party allowed is Cloudflare Turnstile (the anti-robot check on
// the checkout): its script, frame and connection.

const dev = process.env.NODE_ENV !== "production";
const TURNSTILE = "https://challenges.cloudflare.com";

// Supabase Storage origin (partner logos, speaker photos), read from the public
// URL. Empty when the variable is unset (local work without a database).
let supabaseOrigin = "";
try {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) supabaseOrigin = ` ${new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin}`;
} catch {
  supabaseOrigin = "";
}

const scriptSrc = ["script-src 'self' 'unsafe-inline'", TURNSTILE, dev ? "'unsafe-eval'" : null].filter(Boolean).join(" ");

// Directives valid both as an HTTP header and inside a <meta> tag.
const PAGE_DIRECTIVES = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  scriptSrc,
  // Next.js and Tailwind inject inline <style> and style attributes.
  "style-src 'self' 'unsafe-inline'",
  // Logos and photos are served from Supabase Storage; data:/blob: cover inline
  // and locally-previewed images.
  `img-src 'self' data: blob:${supabaseOrigin}`,
  "font-src 'self'",
  // The browser only calls this site's own API routes, plus Turnstile.
  `connect-src 'self' ${TURNSTILE}`,
  // Turnstile renders its widget in an iframe.
  `frame-src ${TURNSTILE}`,
  "worker-src 'self' blob:",
  // Forms post to this site or to the Genius Pay hosted checkout.
  "form-action 'self' https://geniuspay.ci",
];

export const CSP_HEADER = ["frame-ancestors 'none'", ...PAGE_DIRECTIVES].join("; ");

export const CSP_META = PAGE_DIRECTIVES.join("; ");
