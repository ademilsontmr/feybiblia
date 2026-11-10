interface Env {
  STRIPE_SECRET_KEY?: string;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export const onRequestGet = async (context: { request: Request; env: Env }) => {
  try {
    const secret = context.env?.STRIPE_SECRET_KEY;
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
    const data = (await stripeRes.json()) as {
      payment_status?: string;
      status?: string;
      error?: { message?: string };
    };

    if (!stripeRes.ok) {
      return json({ paid: false, error: data.error?.message || "Could not verify payment." }, 502);
    }

    const paid = data.payment_status === "paid" || data.status === "complete";
    return json({ paid });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Verify function failed.";
    return json({ paid: false, error: message }, 500);
  }
};
