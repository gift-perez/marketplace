import type { Listing } from "./listings";

/**
 * Emails a buyer's message to the seller through Resend. Returns false if email
 * isn't set up or sending fails, since the message is already saved by then.
 */
export async function emailSeller(listing: Listing, buyerEmail: string, message: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return false;

  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const link = host ? `\n\nYour listing: https://${host}/item/${listing.id}` : "";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [listing.seller_email],
        reply_to: buyerEmail,
        subject: `New message about "${listing.title.replace(/\s+/g, " ")}"`,
        text: `${buyerEmail} sent you a message on Marketplace:\n\n${message}\n\nReply to this email to answer them.${link}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error("Resend error", response.status, await response.text());
    return response.ok;
  } catch (error) {
    console.error("Could not email the seller", error);
    return false;
  }
}
