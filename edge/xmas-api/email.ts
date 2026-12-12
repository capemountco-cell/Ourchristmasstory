// Transactional email through Resend. Only one message today: "your movie is ready",
// sent once per order when the render worker delivers it.
//
// Secrets (fillsign Supabase secrets): RESEND_API_KEY, and optionally XMAS_EMAIL_FROM
// (a sender on a domain verified in Resend). Without a key nothing is sent and the order
// page stays the way to get the movie.

import { BRAND_NAME } from "../../src/lib/brand";
import { db, env } from "./db";

const DEFAULT_FROM = `${BRAND_NAME} <movies@ourchristmasstory.org>`;

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

async function send(to: string, subject: string, html: string, text: string): Promise<string> {
  const key = env("RESEND_API_KEY");
  if (!key) throw new Error("RESEND_API_KEY is not set");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: env("XMAS_EMAIL_FROM") ?? DEFAULT_FROM,
      to: [to],
      subject,
      html,
      text,
    }),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`resend ${res.status}: ${body.slice(0, 300)}`);
  return (JSON.parse(body) as { id?: string }).id ?? "";
}

type Delivered = {
  id: string;
  draft_id: string;
  order_token: string;
  share_token: string;
};

/**
 * Email the buyer that their movie is ready, with the order page (downloads) and the share
 * link. The Stripe Checkout email is used, or the draft's email for comped orders. Sent at
 * most once per order: the xmas_email_events row is claimed before sending.
 */
export async function sendDeliveredEmail(order: Delivered, title: string): Promise<void> {
  if (!env("RESEND_API_KEY")) {
    console.warn(`order ${order.id}: delivered, no RESEND_API_KEY so no email`);
    return;
  }
  const [{ data: o }, { data: d }] = await Promise.all([
    db.from("xmas_orders").select("email").eq("id", order.id).single(),
    db.from("xmas_drafts").select("email").eq("id", order.draft_id).single(),
  ]);
  const to = (o?.email as string | null) ?? (d?.email as string | null);
  if (!to) {
    console.warn(`order ${order.id}: delivered, no email on file`);
    return;
  }

  const { data: claimed, error } = await db
    .from("xmas_email_events")
    .insert({ draft_id: order.draft_id, order_id: order.id, kind: "delivered" })
    .select("id")
    .maybeSingle();
  if (error || !claimed) return; // already sent (unique draft_id + kind)

  const site = env("XMAS_SITE_URL") ?? "https://ourchristmasstory.org";
  const orderUrl = `${site}/o/${order.order_token}`;
  const shareUrl = `${site}/s/${order.share_token}`;
  const t = escapeHtml(title);
  const subject = `Your movie "${title}" is ready 🎄`;
  const text = [
    `Your Christmas movie "${title}" is ready!`,
    ``,
    `Watch and download it (HD for the TV, a smaller copy for phones, and any extras):`,
    orderUrl,
    ``,
    `Share it with family (watch-only link):`,
    shareUrl,
    ``,
    `Keep this email: the first link is your key to the order and its downloads.`,
    ``,
    `Merry Christmas from ${BRAND_NAME}`,
  ].join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#fbf5ea;font-family:Helvetica,Arial,sans-serif;color:#1d2430">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" style="max-width:520px;background:#fffdf8;border-radius:16px;border:1px solid #e9dfcd" cellpadding="0" cellspacing="0">
<tr><td style="padding:32px 28px;text-align:center">
<p style="margin:0;font-family:Georgia,serif;font-size:26px;color:#174a36">${escapeHtml(BRAND_NAME)}</p>
<h1 style="margin:20px 0 8px;font-family:Georgia,serif;font-size:24px">Your movie is ready!</h1>
<p style="margin:0 0 24px;font-size:16px;line-height:1.5;color:#4b5563"><strong style="color:#1d2430">${t}</strong> has finished rendering.</p>
<a href="${orderUrl}" style="display:inline-block;background:#174a36;color:#ffffff;text-decoration:none;font-weight:bold;font-size:16px;padding:14px 26px;border-radius:999px">Watch &amp; download</a>
<p style="margin:24px 0 0;font-size:14px;line-height:1.5;color:#4b5563">HD for the TV, a smaller copy for phones, and any extras you ordered are on that page.</p>
<p style="margin:16px 0 0;font-size:14px;line-height:1.5;color:#4b5563">Sharing with family? Send them the watch-only link:<br><a href="${shareUrl}" style="color:#174a36">${shareUrl}</a></p>
<p style="margin:24px 0 0;font-size:12px;color:#6b7280">Keep this email: the button is your key to the order and its downloads.</p>
</td></tr></table>
<p style="margin:16px 0 0;font-size:12px;color:#6b7280">Merry Christmas from ${escapeHtml(BRAND_NAME)}</p>
</td></tr></table></body></html>`;

  try {
    const id = await send(to, subject, html, text);
    await db.from("xmas_email_events").update({ resend_id: id }).eq("id", claimed.id);
    console.log(`order ${order.id}: delivery email sent (${id})`);
  } catch (e) {
    // Give the claim back so a later retry (admin, or the next delivery) can send it.
    await db.from("xmas_email_events").delete().eq("id", claimed.id);
    console.error(`order ${order.id}: delivery email failed`, e);
  }
}
