interface Env {
  STRIPE_SECRET_KEY: string;
  STRIPE_PRICE_ID?: string;
}

const SITE = "https://faithandbible.com";
const DEFAULT_PRICE_ID = "price_1UZe5EQVTLesvEF7JW1IJhlV";

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.STRIPE_SECRET_KEY) {
    return Response.json({ error: "STRIPE_SECRET_KEY is not configured." }, { status: 500 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    email?: string;
    quizSessionId?: string;
  };

  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("line_items[0][price]", env.STRIPE_PRICE_ID || DEFAULT_PRICE_ID);
  params.set("line_items[0][quantity]", "1");
  params.set("success_url", `${SITE}/payment-success?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${SITE}/checkout`);
  params.set("metadata[site]", SITE);

  if (body.email && body.email.includes("@")) {
    params.set("customer_email", body.email.trim());
  }
  if (body.quizSessionId) {
    params.set("client_reference_id", String(body.quizSessionId).slice(0, 200));
  }

  const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
  });

  const data = (await stripeRes.json()) as { url?: string; error?: { message?: string } };
  if (!stripeRes.ok || !data.url) {
    return Response.json({ error: data.error?.message || "Could not start Stripe checkout." }, { status: 502 });
  }

  return Response.json({ url: data.url });
};
