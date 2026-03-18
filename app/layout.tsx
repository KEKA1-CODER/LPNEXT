import type { Metadata } from "next";
import { Barlow_Condensed, Playfair_Display } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-ui",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "LP NEXT | Next Marketing",
  description: "Next Marketing - Estruturação de Vendas para Lojas de Veículos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${barlow.variable} ${playfair.variable} antialiased font-ui`}>
        {children}
      </body>
    </html>
  );
}
