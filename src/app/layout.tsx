import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luma | Profil Bisnis dan Organisasi",
  description:
    "Luma adalah profil bisnis modern dengan organisasi yang terstruktur, layanan profesional, dan budaya kolaborasi yang kuat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
