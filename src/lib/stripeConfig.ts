/** Stripe catalog — "Fe y Biblia – Crecimiento Espiritual Personalizado" (SmartX Digital). */
export const STRIPE_FAITH_QUIZ = {
  productId: import.meta.env.VITE_STRIPE_PRODUCT_ID ?? "prod_VieEriwPViG8Rg",
  priceId: import.meta.env.VITE_STRIPE_PRICE_ID ?? "price_1UhCvZQVTLesvEF74dXwF4nb",
  publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ?? "",
  amountUsd: 15.9,
  currency: "usd" as const,
  name: "Evaluación de fe protestante (resultados completos)",
  description:
    "Perfil personalizado de fe protestante: conocimiento bíblico, creencias cristianas y crecimiento espiritual, con los resultados completos del test y una guía en PDF.",
};

export const QUIZ_PRODUCT_KEY = "protestant_faith_test";
export const QUIZ_TEST_TYPE = "protestant_faith";

/** Paths used in Stripe Payment Link after-completion and cancel URLs (Dashboard). */
export const STRIPE_POST_PAYMENT_PATH = "/pago-exitoso";
export const STRIPE_CHECKOUT_CANCEL_PATH = "/pago";

/** Stripe Payment Link — set After payment → Redirect to absoluteUrl(STRIPE_POST_PAYMENT_PATH). */
export const STRIPE_PAYMENT_LINK_URL =
  import.meta.env.VITE_STRIPE_PAYMENT_LINK_URL ?? "";

export function buildStripePaymentLink(customerEmail?: string): string {
  if (!STRIPE_PAYMENT_LINK_URL) {
    throw new Error(
      "Falta configurar VITE_STRIPE_PAYMENT_LINK_URL en .env (Stripe → Payment Links → URL de tu enlace)."
    );
  }
  const url = new URL(STRIPE_PAYMENT_LINK_URL);
  if (customerEmail) {
    url.searchParams.set("prefilled_email", customerEmail);
  }
  return url.toString();
}
