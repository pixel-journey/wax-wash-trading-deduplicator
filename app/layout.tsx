import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wash Trading Deduplicator",
  description: "Educational lab that flags possible wash trades and counts matched volume once. Flags are not findings of wrongdoing.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white">{children}</body>
    </html>
  );
}
