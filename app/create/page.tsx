import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bell, Car, CircleUserRound, House, Layers, Mail, Tag, UserRound, X } from "lucide-react";
import icon from "@/app/icon.svg";

export const metadata: Metadata = { title: "Create new listing" };

const TYPES = [
  { href: "/create/item", icon: Tag, name: "Item for sale", about: "One thing, with a photo and a price." },
  {
    href: "/create/item?type=multiple",
    icon: Layers,
    name: "Create multiple listings",
    about: "Publish several things one after another.",
  },
  { href: "/create/item?type=vehicle", icon: Car, name: "Vehicle for sale", about: "A car, motorbike, van or boat." },
  { href: "/create/item?type=home", icon: House, name: "Home for sale or rent", about: "A house, flat or room." },
];

export default function ChooseTypePage() {
  return (
    <div className="grid min-h-dvh bg-panel p-2 max-lg:content-start lg:grid-cols-[minmax(300px,34%)_1fr]">
      <aside className="rounded-box bg-white p-5 sm:p-7">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            aria-label="Close and go back to listings"
            className="grid size-13 place-items-center rounded-full border-2 bg-[#868e96] text-white hover:bg-[#6c757d]"
          >
            <X aria-hidden strokeWidth={3} />
          </Link>
          <Image src={icon} alt="" width={52} height={52} unoptimized />
        </div>
        <h1 className="mt-8 text-2xl">Create new listing</h1>
        <p className="mt-5 flex items-center gap-3 rounded-lg bg-[#f1f3f5] px-3 py-2 text-muted-foreground">
          <Tag aria-hidden className="size-5" />
          Choose listing type
        </p>
        <ul className="mt-6 grid gap-4 max-lg:grid-cols-2">
          <SideLink href="/your-listings" icon={Tag} name="Your listings" />
          <SideLink href="/help" icon={UserRound} name="Seller help" />
        </ul>
      </aside>

      <main className="flex flex-col p-5 sm:p-7">
        <div className="flex items-center justify-end gap-6 text-[#868e96] max-lg:hidden">
          <Mail aria-hidden className="size-8" />
          <Bell aria-hidden className="size-8" />
          <Link href="/your-listings" aria-label="Your listings" className="rounded-full hover:text-foreground">
            <CircleUserRound aria-hidden className="size-8" />
          </Link>
        </div>
        <div className="my-auto">
          <h2 className="text-3xl sm:text-4xl">Choose listing type</h2>
          <ul className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-6">
            {TYPES.map(({ href, icon: Icon, name, about }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex h-full flex-col items-center rounded-box border-2 border-transparent bg-white px-4 pt-9 pb-10 text-center hover:border-primary"
                >
                  <RoundIcon>
                    <Icon aria-hidden />
                  </RoundIcon>
                  <span className="mt-4 font-display text-xl leading-tight text-balance">{name}</span>
                  <span className="mt-2 text-pretty">{about}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

function RoundIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-[#adb5bd] bg-background text-[#495057]">
      {children}
    </span>
  );
}

function SideLink({ href, icon: Icon, name }: { href: string; icon: typeof Tag; name: string }) {
  return (
    <li>
      <Link href={href} className="flex items-center gap-4 rounded-2xl font-display text-lg hover:underline">
        <RoundIcon>
          <Icon aria-hidden />
        </RoundIcon>
        {name}
      </Link>
    </li>
  );
}
