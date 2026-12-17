import Image from "next/image";
import Link from "next/link";
import icon from "@/app/icon.svg";

export function Logo() {
  return (
    <Link href="/" className="inline-block rounded-lg font-display text-2xl leading-none">
      <Image src={icon} alt="" width={56} height={56} unoptimized className="mb-2" />
      Marketplace
    </Link>
  );
}
