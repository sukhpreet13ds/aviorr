const BREVO_URL = "https://api.brevo.com/v3/smtp/email";

function getBrevoConfig() {
  const apiKey = process.env.BREVO_API_KEY || "";
  const senderEmail =
    process.env.BREVO_SENDER_EMAIL || "Info@aviorr.ae";
  const adminEmail =
    process.env.BREVO_ADMIN_EMAIL || "Info@aviorr.ae";
  return { apiKey, senderEmail, adminEmail };
}

export async function sendBrevoEmail({ to, subject, htmlContent, textContent }) {
  const { apiKey, senderEmail } = getBrevoConfig();
  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured in .env");
  }

  const recipients = (Array.isArray(to) ? to : [to])
    .filter(Boolean)
    .map((entry) =>
      typeof entry === "string" ? { email: entry.trim() } : entry
    )
    .filter((r) => r.email);

  if (recipients.length === 0) {
    return { skipped: true, reason: "No recipients" };
  }

  const res = await fetch(BREVO_URL, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: { name: "Aviorr", email: senderEmail },
      to: recipients,
      subject,
      htmlContent,
      ...(textContent ? { textContent } : {}),
    }),
  });

  const raw = await res.text();
  let data = {};
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = { message: raw };
  }

  if (!res.ok) {
    throw new Error(data.message || `Brevo API error (${res.status})`);
  }

  return data;
}

export async function sendOtpEmail({ email, name = "Customer", code, purpose = "register" }) {
  const isReset = purpose === "reset";
  const subject = isReset
    ? "Aviorr Password Reset Verification Code"
    : "Aviorr Account Verification Code";
  const heading = isReset ? "Reset Your Password" : "Verify Your Email Address";
  const intro = isReset
    ? "Use the 6-digit verification code below to reset your Aviorr account password:"
    : "Thank you for creating an Aviorr account. Enter this 6-digit verification code to complete your registration:";

  const htmlContent = `
    <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:28px;border:1px solid #eee;border-radius:10px;color:#111;">
      <p style="font-size:11px;letter-spacing:2px;color:#A65F45;margin:0 0 8px;">AVIORR LUXURY</p>
      <h2 style="margin:0 0 12px;font-size:22px;">${heading}</h2>
      <p style="font-size:14px;color:#444;line-height:1.6;">Hi ${name || "there"},<br/>${intro}</p>
      <div style="margin:22px 0;padding:16px;background:#f7f5f2;border-radius:8px;text-align:center;">
        <span style="font-size:30px;font-weight:700;letter-spacing:8px;color:#111;">${code}</span>
      </div>
      <p style="font-size:12px;color:#777;">This code expires in 10 minutes. If you did not request this, you can safely ignore this email.</p>
    </div>
  `;

  return sendBrevoEmail({
    to: [{ email, name }],
    subject,
    htmlContent,
    textContent: `${heading}: Your 6-digit Aviorr verification code is ${code}.`,
  });
}

export async function sendOrderEmails(order) {
  const { adminEmail } = getBrevoConfig();

  const customerHtml = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:28px;border:1px solid #eee;border-radius:10px;color:#111;">
      <p style="font-size:11px;letter-spacing:2px;color:#A65F45;margin:0 0 8px;">AVIORR ORDER CONFIRMATION</p>
      <h2 style="margin:0 0 12px;font-size:22px;">Thank you for your order, ${order.customer}!</h2>
      <p style="font-size:14px;color:#444;line-height:1.6;">
        Your order <strong>${order.id}</strong> has been confirmed and is being prepared for delivery.
      </p>
      <div style="margin:18px 0;padding:16px;background:#faf8f5;border-radius:8px;font-size:13px;line-height:1.7;">
        <div><strong>Order ID:</strong> ${order.id}</div>
        <div><strong>Items:</strong> ${order.items}</div>
        <div><strong>Total Paid:</strong> AED ${Number(order.total || 0).toFixed(2)}</div>
        <div><strong>Delivery Address:</strong> ${order.address}, ${order.city || ""}, ${order.country || ""}</div>
        <div><strong>Phone:</strong> ${order.phone}</div>
      </div>
      <p style="font-size:12px;color:#777;">Thank you for shopping with Aviorr.</p>
    </div>
  `;

  const adminHtml = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:28px;border:1px solid #eee;border-radius:10px;color:#111;">
      <p style="font-size:11px;letter-spacing:2px;color:#A65F45;margin:0 0 8px;">NEW ORDER RECEIVED</p>
      <h2 style="margin:0 0 12px;font-size:20px;">Order ${order.id} — AED ${Number(order.total || 0).toFixed(2)}</h2>
      <div style="margin:14px 0;padding:16px;background:#f7f5f2;border-radius:8px;font-size:13px;line-height:1.7;">
        <div><strong>Customer:</strong> ${order.customer} (${order.email})</div>
        <div><strong>Phone:</strong> ${order.phone}</div>
        <div><strong>Items:</strong> ${order.items}</div>
        <div><strong>Total:</strong> AED ${Number(order.total || 0).toFixed(2)}</div>
        <div><strong>Payment:</strong> ${order.payment}</div>
        <div><strong>Address:</strong> ${order.address}, ${order.city || ""}, ${order.country || ""}</div>
      </div>
    </div>
  `;

  const results = await Promise.allSettled([
    order.email
      ? sendBrevoEmail({
          to: [{ email: order.email, name: order.customer }],
          subject: `Order Confirmed: ${order.id} — Aviorr`,
          htmlContent: customerHtml,
        })
      : Promise.resolve({ skipped: true }),
    adminEmail
      ? sendBrevoEmail({
          to: [{ email: adminEmail, name: "Aviorr Admin" }],
          subject: `New Paid Order ${order.id} (AED ${Number(order.total || 0).toFixed(2)})`,
          htmlContent: adminHtml,
        })
      : Promise.resolve({ skipped: true }),
  ]);

  return results;
}

export async function sendNewsletterWelcomeEmail(email) {
  const htmlContent = `
    <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:28px;border:1px solid #eee;border-radius:10px;color:#111;">
      <p style="font-size:11px;letter-spacing:2px;color:#A65F45;margin:0 0 8px;">AVIORR NEWSLETTER</p>
      <h2 style="margin:0 0 12px;font-size:22px;">Welcome to Aviorr!</h2>
      <p style="font-size:14px;color:#444;line-height:1.6;">
        Thank you for subscribing to our newsletter. You will be the first to know about exclusive releases, signature car diffusers, and special offers.
      </p>
    </div>
  `;

  return sendBrevoEmail({
    to: [{ email }],
    subject: "Welcome to Aviorr — Exclusive Releases & Offers",
    htmlContent,
  });
}

export async function sendBroadcastEmail({ recipients, subject, message }) {
  const htmlContent = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:28px;border:1px solid #eee;border-radius:10px;color:#111;">
      <p style="font-size:11px;letter-spacing:2px;color:#A65F45;margin:0 0 8px;">AVIORR EXCLUSIVE OFFER</p>
      <h2 style="margin:0 0 14px;font-size:22px;">${subject}</h2>
      <div style="font-size:14px;color:#333;line-height:1.7;white-space:pre-line;">${message}</div>
      <hr style="margin:24px 0;border:none;border-top:1px solid #eee;" />
      <p style="font-size:12px;color:#777;">You received this email as an Aviorr customer or newsletter subscriber.</p>
    </div>
  `;

  const unique = Array.from(
    new Set(recipients.map((e) => String(e || "").trim().toLowerCase()).filter(Boolean))
  );
  let sentCount = 0;
  const failed = [];
  for (const email of unique) {
    try {
      await sendBrevoEmail({
        to: [{ email }],
        subject,
        htmlContent,
        textContent: message,
      });
      sentCount += 1;
    } catch (err) {
      failed.push({ email, error: err.message });
    }
  }

  if (sentCount === 0 && failed.length > 0) {
    throw new Error(failed[0].error || "Failed to send broadcast emails");
  }

  return { sentCount, failedCount: failed.length, recipients: unique };
}

export async function sendOrderStatusEmail({
  order,
  customerId = "GUEST",
  estimatedDeliveryDate = "",
}) {
  if (!order?.email) {
    return { skipped: true, reason: "Customer email missing" };
  }

  const productIds = Array.isArray(order.rawItems) && order.rawItems.length > 0
    ? order.rawItems.map((i) => i.id).filter(Boolean).join(", ")
    : "N/A";

  const statusColor =
    order.status === "Delivered"
      ? "#15803d"
      : order.status === "Cancelled"
      ? "#b91c1c"
      : "#A65F45";

  const htmlContent = `
    <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;padding:28px;border:1px solid #eee;border-radius:10px;color:#111;">
      <p style="font-size:11px;letter-spacing:2px;color:#A65F45;margin:0 0 8px;">AVIORR ORDER UPDATE</p>
      <h2 style="margin:0 0 12px;font-size:22px;">Order Status: <span style="color:${statusColor};">${order.status}</span></h2>
      <p style="font-size:14px;color:#444;line-height:1.6;">
        Hello ${order.customer || "Customer"},<br/>
        Your Aviorr order <strong>${order.id}</strong> status has been updated to <strong>${order.status}</strong>.
      </p>
      <table style="width:100%;border-collapse:collapse;margin:18px 0;background:#faf8f5;border-radius:8px;font-size:13px;">
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Customer ID</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${customerId}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Order ID</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${order.id}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Product ID(s)</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${productIds}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Product(s) &amp; Quantity</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${order.items}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Total Price</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">AED ${Number(order.total || 0).toFixed(2)}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Booking Date</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${order.date || "—"}</td></tr>
        ${
          estimatedDeliveryDate
            ? `<tr><td style="padding:10px 14px;"><strong>Estimated Delivery Date</strong></td><td style="padding:10px 14px;color:#15803d;font-weight:600;">${estimatedDeliveryDate}</td></tr>`
            : ""
        }
      </table>
      <p style="font-size:12px;color:#777;">Thank you for choosing Aviorr. If you have any questions, reply to this email.</p>
    </div>
  `;

  return sendBrevoEmail({
    to: [{ email: order.email, name: order.customer || "Customer" }],
    subject: `Aviorr Order ${order.id} — Status: ${order.status}`,
    htmlContent,
  });
}

export async function sendReturnRequestAdminEmail(ret) {
  const { adminEmail } = getBrevoConfig();
  if (!adminEmail) {
    return { skipped: true, reason: "Admin email missing" };
  }

  const htmlContent = `
    <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;padding:28px;border:1px solid #eee;border-radius:10px;color:#111;">
      <p style="font-size:11px;letter-spacing:2px;color:#A65F45;margin:0 0 8px;">RETURN &amp; REFUND REQUEST</p>
      <h2 style="margin:0 0 12px;font-size:20px;">Return Request ${ret.id} — ${ret.customerName}</h2>
      <p style="font-size:14px;color:#444;line-height:1.6;">
        A registered customer has requested to return a product and receive a refund.
      </p>
      <table style="width:100%;border-collapse:collapse;margin:18px 0;background:#faf8f5;border-radius:8px;font-size:13px;">
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Return ID</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.id}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Order ID</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.orderId}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Customer Name</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.customerName}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Email</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.email}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Contact Number</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.phone || "—"}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Purchase Date</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.purchaseDate || "—"}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Product to Return</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.productName}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Amount Spent</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">AED ${Number(ret.amountSpent || 0).toFixed(2)}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Reason</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.reason || "—"}</td></tr>
        <tr><td style="padding:10px 14px;"><strong>Refund Account Details</strong></td><td style="padding:10px 14px;">${ret.refundAccountDetails || "Original payment method"}</td></tr>
      </table>
      <p style="font-size:12px;color:#777;">Please review this request in the Admin Return Orders panel.</p>
    </div>
  `;

  return sendBrevoEmail({
    to: [{ email: adminEmail, name: "Aviorr Admin" }],
    subject: `Return Request ${ret.id} (${ret.orderId}) — ${ret.customerName}`,
    htmlContent,
  });
}

export async function sendReturnStatusCustomerEmail(ret, customMessage = "") {
  if (!ret?.email) {
    return { skipped: true, reason: "Customer email missing" };
  }

  const statusColor =
    ret.status === "Approved"
      ? "#15803d"
      : ret.status === "Review"
      ? "#1d4ed8"
      : "#b45309";

  const statusSummary =
    ret.status === "Approved"
      ? "Your return request has been approved and your refund is being processed."
      : ret.status === "Review"
      ? "Your return request is currently under review by our support team."
      : "Your return request has been received and is pending review.";

  const htmlContent = `
    <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;padding:28px;border:1px solid #eee;border-radius:10px;color:#111;">
      <p style="font-size:11px;letter-spacing:2px;color:#A65F45;margin:0 0 8px;">AVIORR RETURN &amp; REFUND UPDATE</p>
      <h2 style="margin:0 0 12px;font-size:22px;">Return Status: <span style="color:${statusColor};">${ret.status}</span></h2>
      <p style="font-size:14px;color:#444;line-height:1.6;">
        Hello ${ret.customerName || "Customer"},<br/>
        ${statusSummary}
      </p>
      ${
        customMessage
          ? `<div style="margin:14px 0;padding:12px 14px;background:#fff7ed;border-left:3px solid #A65F45;font-size:13px;color:#333;">${customMessage}</div>`
          : ""
      }
      <table style="width:100%;border-collapse:collapse;margin:18px 0;background:#faf8f5;border-radius:8px;font-size:13px;">
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Return ID</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.id}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Order ID</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.orderId}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Product</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.productName}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;"><strong>Purchase Date</strong></td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${ret.purchaseDate || "—"}</td></tr>
        <tr><td style="padding:10px 14px;"><strong>Refund Amount</strong></td><td style="padding:10px 14px;font-weight:600;">AED ${Number(ret.amountSpent || 0).toFixed(2)}</td></tr>
      </table>
      <p style="font-size:12px;color:#777;">Thank you for choosing Aviorr. If you have any questions, reply to this email.</p>
    </div>
  `;

  return sendBrevoEmail({
    to: [{ email: ret.email, name: ret.customerName || "Customer" }],
    subject: `Aviorr Return ${ret.id} — Status: ${ret.status}`,
    htmlContent,
  });
}
