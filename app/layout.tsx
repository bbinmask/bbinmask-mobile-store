import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import WhatsAppFab from "@/components/WhatsAppFab";

export const metadata: Metadata = {
  title: "iPhone Hub – Premium Phones. Trusted Deals.",
  description:
    "Khatima's #1 premium mobile store. iPhones, Android phones, Refurbished devices & Accessories. Contact us on WhatsApp for the best deals.",
  keywords: "iPhone, Android, Refurbished, Mobile, Khatima, Uttarakhand",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon-16x16.png"
      />
      <link rel="manifest" href="/site.webmanifest" />
      <body>
        <Header />
        <main>{children}</main>
        <WhatsAppFab />
      </body>
    </html>
  );
}
