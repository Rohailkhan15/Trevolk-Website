/*
 * Contact form endpoint. Sends each enquiry as an email through Resend
 * (https://resend.com) using its HTTP API, so no extra package is needed.
 *
 * Environment variables (set them in Vercel > Project > Settings > Environment Variables):
 *   RESEND_API_KEY      required. Without it the form tells visitors to use WhatsApp instead.
 *   CONTACT_TO_EMAIL    optional, defaults to trevolk.official@gmail.com
 *   CONTACT_FROM_EMAIL  optional, defaults to Resend's test sender. Change it once a domain is verified in Resend.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Honeypot: real people never see or fill this field.
  if (clean(body.website, 200)) {
    return Response.json({ ok: true });
  }

  // Bots submit instantly; people take a few seconds.
  const elapsed = Date.now() - Number(body.startedAt || 0);
  if (!Number.isFinite(elapsed) || elapsed < 2500) {
    return Response.json({ ok: false, error: "too_fast" }, { status: 400 });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const company = clean(body.company, 150);
  const message = clean(body.message, 5000);
  const source = clean(body.source, 50) || "website";

  const fields = {};
  if (!name) fields.name = "Please tell us your name.";
  if (!EMAIL_RE.test(email)) fields.email = "Please enter a valid email address.";
  if (message.length < 10) fields.message = "A sentence or two helps us reply properly.";
  if (Object.keys(fields).length) {
    return Response.json({ ok: false, error: "validation", fields }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "-"}`,
    `Sent from: ${source} page`,
    "",
    message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Trevolk Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || "trevolk.official@gmail.com"],
        reply_to: email,
        subject: `New enquiry from ${name}${company ? ` (${company})` : ""}`,
        text,
      }),
    });

    if (!res.ok) {
      console.error("Contact form: Resend returned", res.status, await res.text());
      return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: request to Resend failed", error);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
