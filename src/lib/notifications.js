async function sendEmail(payload) {
  try {
    await fetch("/api/notify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error("Notification email failed", error);
  }
}

export function notifyFounderOfRoleSignup({ role, payload }) {
  const details = Object.entries(payload)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => `<p><strong>${key}:</strong> ${Array.isArray(value) ? value.join(", ") : value}</p>`)
    .join("");

  return sendEmail({
    type: role === "seller" ? "seller-signup" : "dropshipper-signup",
    subject: `New ${role} signup on ZenixKart`,
    html: `<h2>New ${role} signup</h2>${details}`,
  });
}

export function notifyFounderOfOrder(payload) {
  const details = Object.entries(payload)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => `<p><strong>${key}:</strong> ${Array.isArray(value) ? value.join(", ") : value}</p>`)
    .join("");

  return sendEmail({
    type: "order",
    subject: "New order placed on ZenixKart",
    html: `<h2>Order placed</h2>${details}`,
  });
}
