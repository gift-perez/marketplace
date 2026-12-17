import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Seller help" };

const ANSWERS = [
  {
    question: "How do buyers reach me?",
    answer:
      "Your email address is shown on your listing, and buyers can write to you from the listing page.",
  },
  {
    question: "What makes a good photo?",
    answer:
      "Daylight, a plain background and the whole item in the frame. Location data is removed from your photo before it's uploaded.",
  },
  {
    question: "Can I change a listing?",
    answer:
      "Not after it's published, because there are no accounts to prove it's yours. Check the preview before you publish.",
  },
  {
    question: "How do I give something away?",
    answer: "Set the price to 0. The listing will say Free.",
  },
];

export default function HelpPage() {
  return (
    <PageShell>
      <div className="max-w-[60ch]">
        <h1 className="text-3xl">Seller help</h1>
        <dl className="mt-6 grid gap-6">
          {ANSWERS.map(({ question, answer }) => (
            <div key={question}>
              <dt className="font-display text-xl">{question}</dt>
              <dd className="mt-1">{answer}</dd>
            </div>
          ))}
        </dl>
        <Link href="/create" className={buttonVariants({ size: "big", className: "mt-8" })}>
          Create new listing
        </Link>
      </div>
    </PageShell>
  );
}
