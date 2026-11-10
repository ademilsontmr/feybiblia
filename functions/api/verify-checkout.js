function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export async function onRequestGet(context) {
  try {
    const secret = context.env && context.env.STRIPE_SECRET_KEY;
    if (!secret) {
      return json({ paid: false, error: "STRIPE_SECRET_KEY is not configured for this deployment." }, 500);
    }

    const sessionId = new URL(context.request.url).searchParams.get("session_id") || "";
    if (!sessionId.startsWith("cs_")) {
      return json({ paid: false, error: "Missing checkout session." }, 400);
    }

    const stripeRes = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`,
      { headers: { Authorization: `Bearer ${secret}` } }
    );
    const data = await stripeRes.json();
    if (!stripeRes.ok) {
      return json({ paid: false, error: (data.error && data.error.message) || "Could not verify payment." }, 502);
    }

    const paid = data.payment_status === "paid" || data.status === "complete";
    return json({ paid });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Verify function failed.";
    return json({ paid: false, error: message }, 500);
  }
}
