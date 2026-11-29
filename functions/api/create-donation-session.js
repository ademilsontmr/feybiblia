/**
 * Cloudflare Pages Function — POST /api/create-donation-session
 * Opens a Stripe Checkout session for the "Apoya a Fe y Biblia" donation product
 * (customer-chosen amount in USD). Requires STRIPE_SECRET_KEY; the price can be overridden with
 * STRIPE_DONATION_PRICE_ID.
 */
const SITE = "https://feybiblia.com";
const DEFAULT_DONATION_PRODUCT_ID = "prod_Vie40ltqlfrMg4";
const DEFAULT_DONATION_PRICE_ID = "price_1UhClyQVTLesvEF7j2aQRxPg";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export async function onRequestPost(context) {
  try {
    const env = context.env || {};
    const secret = env.STRIPE_SECRET_KEY;
    if (!secret) {
      return json({ error: "Las donaciones con Stripe no están configuradas todavía." }, 500);
    }

    const priceId = env.STRIPE_DONATION_PRICE_ID || DEFAULT_DONATION_PRICE_ID;

    const params = new URLSearchParams();
    params.set("mode", "payment");
    params.set("submit_type", "donate");
    params.set("locale", "es");
    params.set("line_items[0][price]", priceId);
    params.set("line_items[0][quantity]", "1");
    params.set("cancel_url", `${SITE}/donar/`);
    params.set("metadata[site]", SITE);
    params.set("metadata[kind]", "donation");
    params.set("metadata[product_id]", env.STRIPE_DONATION_PRODUCT_ID || DEFAULT_DONATION_PRODUCT_ID);
    params.set("payment_intent_data[description]", "Donación a Fe y Biblia");

    const successUrl = `${SITE}/donar/?gracias=1`;
    const body = params.toString() + `&success_url=${encodeURIComponent(successUrl)}`;

    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
    });

    const data = await stripeRes.json();
    if (!stripeRes.ok || !data.url) {
      const message = (data.error && data.error.message) || "No se pudo iniciar la donación con Stripe.";
      return json({ error: message }, 502);
    }

    return json({ url: data.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo procesar la donación. Inténtalo de nuevo.";
    return json({ error: message }, 500);
  }
}
