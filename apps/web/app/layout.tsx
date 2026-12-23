// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Impact Observatory | Market Response Research",
  description:
    "Historical large trade and market response research for Hyperliquid perpetual markets.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
