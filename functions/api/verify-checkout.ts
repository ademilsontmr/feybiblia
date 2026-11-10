interface Env {
  STRIPE_SECRET_KEY: string;
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.STRIPE_SECRET_KEY) {
    return Response.json({ error: "STRIPE_SECRET_KEY is not configured." }, { status: 500 });
  }

  const sessionId = new URL(request.url).searchParams.get("session_id") || "";
  if (!sessionId.startsWith("cs_")) {
    return Response.json({ paid: false, error: "Missing checkout session." }, { status: 400 });
  }

  const stripeRes = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` },
  });
  const data = (await stripeRes.json()) as { payment_status?: string; status?: string; error?: { message?: string } };

  if (!stripeRes.ok) {
    return Response.json({ paid: false, error: data.error?.message || "Could not verify payment." }, { status: 502 });
  }

  const paid = data.payment_status === "paid" || data.status === "complete";
  return Response.json({ paid });
};
