"use client";

import { useState, useTransition } from "react";
import { sendMessage, type SendResult } from "@/app/item/[id]/actions";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { EMAIL_PATTERN, MAX_EMAIL, MAX_MESSAGE } from "@/lib/listings";

export function MessageForm({ listingId }: { listingId: string }) {
  const [result, setResult] = useState<SendResult | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setResult(null);
    startTransition(async () => {
      let next: SendResult;
      try {
        next = await sendMessage(listingId, String(data.get("email")), String(data.get("message")));
      } catch {
        next = { ok: false, error: "Your message wasn't sent. Check your connection and try again." };
      }
      if (next.ok) form.reset();
      startTransition(() => setResult(next));
    });
  }

  return (
    <form onSubmit={submit} className="mt-8 grid gap-3">
      <h2 className="font-sans text-lg font-semibold">Send seller a message</h2>
      <Field label="Your email">
        <input
          type="email"
          name="email"
          required
          pattern={EMAIL_PATTERN}
          title="A full email address, like name@example.com"
          maxLength={MAX_EMAIL}
          autoComplete="email"
          placeholder=" "
        />
      </Field>
      <Field label="Message">
        <textarea name="message" required maxLength={MAX_MESSAGE} rows={5} placeholder=" " />
      </Field>
      <Button type="submit" size="big" disabled={pending} className="w-full">
        {pending ? "Sending…" : "Message seller"}
      </Button>
      <div role="status">
        {result &&
          (result.ok ? (
            <p className="notice">
              {result.emailed
                ? "Message sent. The seller has it by email and can reply to you directly."
                : "Message sent. It's saved for the seller."}
            </p>
          ) : (
            <p className="notice-error">{result.error}</p>
          ))}
      </div>
    </form>
  );
}
