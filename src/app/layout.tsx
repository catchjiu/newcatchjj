import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "CatchJJ – Brazilian Jiu-Jitsu Academy Taiwan",
    template: "%s | CatchJJ",
  },
  description:
    "Premier Brazilian Jiu-Jitsu academy in Taiwan. Expert coaching, all levels welcome. Book your free trial today.",
  keywords: ["BJJ", "Brazilian Jiu-Jitsu", "Taiwan", "martial arts", "grappling"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://catchjj.com",
    siteName: "CatchJJ",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
