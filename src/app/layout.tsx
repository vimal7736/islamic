import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AdmissionsModal from "@/components/ui/AdmissionsModal";
import I18nProvider from "@/components/I18nProvider";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { Exo, Noto_Sans_Arabic } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const exo = Exo({
  subsets: ["latin"],
  variable: "--font-exo",
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
});

export const metadata: Metadata = {
  title: "Tane - Where Future Begins",
  description: "Online Islamic Education Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${exo.variable} ${notoSansArabic.variable} antialiased`}
        suppressHydrationWarning
      >
        <I18nProvider>
        <Navbar />
        <main className="min-h-screen pt-20">
          {children}
        </main>
        <AdmissionsModal />
        <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
