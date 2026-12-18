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
  metadataBase: new URL("https://sireindia.com"),
  title: "SIRE India | Premium Agricultural & Real Estate Investments",
  description: "Invest in managed farmlands, sandalwood plantations, and premium coffee estates. Secure, long-term agricultural assets for high-net-worth investors.",
  applicationName: "SIRE India",
  appleWebApp: { title: "SIRE India" },
  openGraph: {
    siteName: "SIRE India",
    title: "SIRE India | Premium Agricultural & Real Estate Investments",
    type: "website",
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' }
    ],
    other: [
      { rel: 'manifest', url: '/site.webmanifest' }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${playfair.variable} antialiased font-sans bg-background text-primary`}
      >
        {children}
      </body>
    </html>
  );
}
