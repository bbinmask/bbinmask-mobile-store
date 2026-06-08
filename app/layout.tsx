import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Mobile Store – Premium Phones. Trusted Deals.",
  description:
    "Delhi's #1 premium mobile store. iPhones, Android phones, Refurbished devices & Accessories. Contact us on WhatsApp for the best deals.",
  keywords: "iPhone, Android, Refurbished, Mobile, Delhi, Uttarakhand",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <link
        rel="icon"
        type="image/png"
        href="/favicon-96x96.png"
        sizes="96x96"
      />
      <link rel="icon" type="image/svg+xml" href="/logo.svg" />
      <link rel="shortcut icon" href="/favicon.ico" />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />
      <link rel="manifest" href="/site.webmanifest" />
      <body>
        <Header />
        <main className={`mt-14`}>{children}</main>
      </body>
    </html>
  );
}
