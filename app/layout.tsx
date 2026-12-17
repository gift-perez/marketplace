import type { Metadata } from "next";
import { Lilita_One, Shantell_Sans } from "next/font/google";
import "./globals.css";

const lilita = Lilita_One({ weight: "400", subsets: ["latin"], variable: "--font-lilita" });
const shantell = Shantell_Sans({ subsets: ["latin"], variable: "--font-shantell" });

export const metadata: Metadata = {
  title: { default: "Marketplace", template: "%s | Marketplace" },
  description: "Buy and sell with people nearby. No account needed.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lilita.variable} ${shantell.variable}`}>
      <body>{children}</body>
    </html>
  );
}
