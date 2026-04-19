const sellerKey = process.env.RESEND_SELLER_API_KEY;
const dropshipperKey = process.env.RESEND_DROPSHIPPER_API_KEY;
const orderKey = process.env.RESEND_ORDER_API_KEY;

const routing = {
  "seller-signup": {
    apiKey: sellerKey,
    to: "codewithsameer001@gmail.com",
  },
  "dropshipper-signup": {
    apiKey: dropshipperKey,
    to: "codewithsameer001@gmail.com",
  },
  order: {
    apiKey: orderKey,
    to: "sameersheikh808211@gmail.com",
  },
};

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.status(405).json({ error: "Method not allowed" });
    return;
  }

  const { type, subject, html } = request.body || {};
  const config = routing[type];

  if (!config) {
    response.status(400).json({ error: "Unknown notification type" });
    return;
  }

  if (!config.apiKey) {
    response.status(500).json({ error: `Missing API key for ${type}` });
    return;
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        from: "onboarding@resend.dev",
        to: [config.to],
        subject,
        html,
      }),
    });

    const payload = await resendResponse.json();
    response.status(resendResponse.ok ? 200 : 500).json(payload);
  } catch (error) {
    response.status(500).json({ error: error.message || "Notification failed" });
  }
}
