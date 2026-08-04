import type { Metadata } from "next";
import { Press_Start_2P, Space_Grotesk } from "next/font/google";

import "./globals.css";

const pixel = Press_Start_2P({ variable: "--font-pixel", weight: "400", subsets: ["latin"] });
const body = Space_Grotesk({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Spidey Web Tracker · Fan Demo",
  description: "A fan-made retro tracker interface built around illustrative Spider-Man event data.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${pixel.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
