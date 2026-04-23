import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ajax Audio Campaign Dashboard",
  description: "Prototype dashboard voor audio campagneplanning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
