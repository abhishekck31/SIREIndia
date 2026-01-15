import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SIRE India | Premium Agricultural & Real Estate Investments",
  description: "Invest in managed farmlands, sandalwood plantations, and premium coffee estates. Secure, long-term agricultural assets for high-net-worth investors.",
};

import { WhatsAppWidget } from "@/components/common/WhatsAppWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased font-sans bg-background text-primary`}
      >
        {children}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
