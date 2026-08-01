import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Garrafeira — O melhor vinho, ao melhor preço",
  description: "Compare preços, portes e disponibilidade de vinhos nas melhores garrafeiras.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
