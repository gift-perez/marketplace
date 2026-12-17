"use server";

import { emailSeller } from "@/lib/email";
import { client, EMAIL_PATTERN, fetchListing, MAX_EMAIL, MAX_MESSAGE } from "@/lib/listings";

export type SendResult = { ok: true; emailed: boolean } | { ok: false; error: string };

const EMAIL = new RegExp(`^${EMAIL_PATTERN}$`);

export async function sendMessage(
  listingId: string,
  buyerEmail: string,
  message: string,
): Promise<SendResult> {
  // Server actions are public endpoints, so the types above aren't guaranteed.
  const buyer = String(buyerEmail).trim();
  const text = String(message).trim();
  if (!EMAIL.test(buyer) || buyer.length > MAX_EMAIL) {
    return { ok: false, error: "Enter a full email address, like name@example.com." };
  }
  if (!text || [...text].length > MAX_MESSAGE) {
    return { ok: false, error: `Write a message of up to ${MAX_MESSAGE} characters.` };
  }

  try {
    const listing = await fetchListing(String(listingId));
    if (!listing) return { ok: false, error: "This listing is no longer available." };

    const { error } = await client()
      .from("messages")
      .insert({ listing_id: listing.id, buyer_email: buyer, message: text });
    if (error?.code === "PT429") {
      return {
        ok: false,
        error: "This seller has a lot of messages right now. Try again in an hour.",
      };
    }
    if (error) throw error;

    return { ok: true, emailed: await emailSeller(listing, buyer, text) };
  } catch (error) {
    console.error("Could not send the message", error);
    return { ok: false, error: "Your message wasn't sent. Try again in a moment." };
  }
}
