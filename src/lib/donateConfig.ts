/** Secure donation checkout URLs (Stripe Payment Link + PayPal). */
export const DONATE_STRIPE_URL =
  import.meta.env.VITE_DONATE_STRIPE_URL ??
  "https://buy.stripe.com/6oU9AVgC4eRveU14OLeIw02";

export const DONATE_PAYPAL_URL =
  import.meta.env.VITE_DONATE_PAYPAL_URL ??
  "https://www.paypal.com/ncp/payment/WKM8C2CX639Y6";
