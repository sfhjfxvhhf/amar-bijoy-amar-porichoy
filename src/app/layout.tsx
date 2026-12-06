import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "আমার বিজয়, আমার পরিচয়",
  description:
    "নিজের ছবি দিয়ে তৈরি করুন বিজয় দিবসের সুন্দর পোস্টার।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}