import type { Metadata } from "next";
import { Inter, Fredoka } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Milk Shake Mágico – Aqui o Sabor é Surreal 🌟",
  description: "Milkshakes cremosos, pipocas mágicas e muito mais. Feito com amor e magia em Capanema-PA.",
};

import { CartProvider } from "@/src/context/CartContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning={true}>
      <body
        suppressHydrationWarning={true}
        className={`${inter.variable} ${fredoka.variable} font-sans antialiased`}
      >
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
