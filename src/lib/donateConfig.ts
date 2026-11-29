/** Donations: Stripe Checkout (product "Apoya a Fe y Biblia", customer-chosen USD amount) + PayPal. */
export const DONATE_STRIPE_PRODUCT_ID = "prod_Vie40ltqlfrMg4";
export const DONATE_STRIPE_PRICE_ID = "price_1UhClyQVTLesvEF7j2aQRxPg";

/** Server endpoint that creates the Stripe Checkout session (functions/api/create-donation-session.js). */
export const DONATE_STRIPE_SESSION_ENDPOINT = "/api/create-donation-session";

/** Optional Stripe Payment Link for the same price — used only as a fallback if the endpoint fails. */
export const DONATE_STRIPE_URL: string = import.meta.env.VITE_DONATE_STRIPE_URL ?? "";

export const DONATE_PAYPAL_URL =
  import.meta.env.VITE_DONATE_PAYPAL_URL ??
  "https://www.paypal.com/ncp/payment/WKM8C2CX639Y6";
