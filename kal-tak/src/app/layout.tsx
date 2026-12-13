import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kal Tak | Hindi & English News",
  description:
    "Read news from India and around the world in Hindi and English on Kal Tak.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
