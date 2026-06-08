import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JUNK OS",
  description: "Private command centre for JUNK growth, operations, expansion, and innovation."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
