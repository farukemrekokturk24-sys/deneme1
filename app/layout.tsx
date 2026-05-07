import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RakipRadar | AI Destekli Rekabet Analizi",
  description: "Sektörünüzdeki rakiplerinizi analiz edin, güçlü ve zayıf yönlerini keşfedin, dijital stratejinizi oluşturun.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.className} bg-base text-text-primary antialiased min-h-screen relative`}>
        {/* Global Arka Plan Efektleri */}
        <div className="bg-grid-pattern"></div>
        <div className="hero-glow-top"></div>
        
        {/* Main Content */}
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}