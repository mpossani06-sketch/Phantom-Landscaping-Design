import { NextResponse } from "next/server";
import { Resend } from "resend";

// Run on the Node.js runtime (Resend SDK + full Node APIs).
export const runtime = "nodejs";

/**
 * Contact form handler — fires a notification on every submission.
 *  • Sends a full lead email to NOTIFY_EMAIL (your inbox)
 *  • Sends a short text via your carrier's email-to-SMS gateway
 *    (T-Mobile = <number>@tmomail.net) so it lands as a text on your phone
 *
 * Configure these in .env.local (and in your Vercel project settings):
 *   RESEND_API_KEY      — from https://resend.com  (free tier)
 *   FROM_EMAIL          — verified sender, e.g. "Phantom Leads <leads@yourdomain.com>"
 *   NOTIFY_EMAIL        — where the full lead email goes (your inbox)
 *   NOTIFY_PHONE        — your 10-digit number, digits only (e.g. 9165550142)
 *   SMS_GATEWAY_DOMAIN  — optional, defaults to tmomail.net (T-Mobile)
 *
 * If RESEND_API_KEY isn't set yet, the form still works — the lead is logged
 * server-side and the visitor still gets a success message.
 */

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL = process.env.FROM_EMAIL || "Phantom Supply Co. <onboarding@resend.dev>";
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;
const NOTIFY_PHONE = process.env.NOTIFY_PHONE;
const SMS_GATEWAY_DOMAIN = process.env.SMS_GATEWAY_DOMAIN || "tmomail.net";

type Lead = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  category?: string;
  message?: string;
};

export async function POST(req: Request) {
  let lead: Lead;
  try {
    lead = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { name, company, email, phone, category, message } = lead;

  // Basic validation
  if (!name?.trim() || !email?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Please include at least your name and email." },
      { status: 400 },
    );
  }

  // Not configured yet — still accept the lead so the form is never broken.
  if (!RESEND_API_KEY) {
    console.warn("[contact] RESEND_API_KEY not set — notification skipped. Lead:", lead);
    return NextResponse.json({ ok: true, delivered: false });
  }

  const resend = new Resend(RESEND_API_KEY);

  const fullBody = [
    "New quote request from the Phantom Supply Co. website:",
    "",
    `Name:     ${name}`,
    `Company:  ${company || "—"}`,
    `Phone:    ${phone || "—"}`,
    `Email:    ${email}`,
    `Category: ${category || "—"}`,
    message ? `\nDetails:\n${message}` : "",
  ]
    .join("\n")
    .trim();

  // Keep the text version short — carrier gateways truncate aggressively.
  const smsBody = `New quote req: ${name}${phone ? " " + phone : ""}${
    category ? " — " + category : ""
  }`;

  const sends: Promise<unknown>[] = [];

  if (NOTIFY_EMAIL) {
    sends.push(
      resend.emails
        .send({
          from: FROM_EMAIL,
          to: NOTIFY_EMAIL,
          replyTo: email,
          subject: `🔧 New quote request: ${name}${category ? " — " + category : ""}`,
          text: fullBody,
        })
        .then((r) => {
          if (r.error) throw r.error;
          return r;
        }),
    );
  }

  if (NOTIFY_PHONE) {
    sends.push(
      resend.emails
        .send({
          from: FROM_EMAIL,
          to: `${NOTIFY_PHONE}@${SMS_GATEWAY_DOMAIN}`,
          subject: "New Phantom Supply quote request",
          text: smsBody,
        })
        .then((r) => {
          if (r.error) throw r.error;
          return r;
        }),
    );
  }

  const results = await Promise.allSettled(sends);
  const failures = results.filter((r) => r.status === "rejected");
  failures.forEach((f) =>
    console.error("[contact] notification failed:", (f as PromiseRejectedResult).reason),
  );

  // As long as the lead was received we report success to the visitor; partial
  // notification failures are logged for you, not surfaced to the customer.
  return NextResponse.json({
    ok: true,
    delivered: results.length > 0 && failures.length < results.length,
  });
}
