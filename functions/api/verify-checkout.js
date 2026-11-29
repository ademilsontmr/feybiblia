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
      return json({ paid: false, error: "No se puede verificar el pago en este momento (falta configurar STRIPE_SECRET_KEY)." }, 500);
    }

    const sessionId = new URL(context.request.url).searchParams.get("session_id") || "";
    if (!sessionId.startsWith("cs_")) {
      return json({ paid: false, error: "Falta la sesión de pago." }, 400);
    }

    const stripeRes = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`,
      { headers: { Authorization: `Bearer ${secret}` } }
    );
    const data = await stripeRes.json();
    if (!stripeRes.ok) {
      return json({ paid: false, error: (data.error && data.error.message) || "No se pudo verificar el pago." }, 502);
    }

    const paid = data.payment_status === "paid" || data.status === "complete";
    return json({ paid });
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo verificar el pago. Inténtalo de nuevo.";
    return json({ paid: false, error: message }, 500);
  }
}
