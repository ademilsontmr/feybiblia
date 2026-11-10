interface Env {
  STRIPE_SECRET_KEY?: string;
  STRIPE_PRICE_ID?: string;
}

const SITE = "https://faithandbible.com";
const DEFAULT_PRICE_ID = "price_1UZe5EQVTLesvEF7JW1IJhlV";

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const secret = context.env?.STRIPE_SECRET_KEY;
    if (!secret) {
      return json({ error: "STRIPE_SECRET_KEY is not configured for this deployment." }, 500);
    }

    const body = (await context.request.json().catch(() => ({}))) as {
      email?: string;
      quizSessionId?: string;
    };

    const params = new URLSearchParams();
    params.set("mode", "payment");
    params.set("line_items[0][price]", context.env.STRIPE_PRICE_ID || DEFAULT_PRICE_ID);
    params.set("line_items[0][quantity]", "1");
    params.set("cancel_url", `${SITE}/checkout`);
    params.set("metadata[site]", SITE);

    if (body.email && body.email.includes("@")) {
      params.set("customer_email", body.email.trim());
    }
    if (body.quizSessionId) {
      params.set("client_reference_id", String(body.quizSessionId).slice(0, 200));
    }

    const successUrl = `${SITE}/payment-success?session_id={CHECKOUT_SESSION_ID}`;
    const encoded = params.toString() + `&success_url=${encodeURIComponent(successUrl).replace("%7BCHECKOUT_SESSION_ID%7D", "{CHECKOUT_SESSION_ID}")}`;

    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: encoded,
    });

    const data = (await stripeRes.json()) as { url?: string; error?: { message?: string } };
    if (!stripeRes.ok || !data.url) {
      return json({ error: data.error?.message || "Could not start Stripe checkout." }, 502);
    }

    return json({ url: data.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Checkout function failed.";
    return json({ error: message }, 500);
  }
};
