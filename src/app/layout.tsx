import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AiShoppingChatbot } from "@/components/ai/AiShoppingChatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexora Labs | Futuristic AI, Hardware & Robotics Commerce",
  description:
    "Shop JARVIS AI assistants, ESP32/Arduino/Raspberry Pi hardware kits, integrated software+hardware robotics, and instant digital schematics in INR.",
  keywords: [
    "JARVIS AI",
    "ESP32 projects",
    "Arduino robotics",
    "Raspberry Pi kits",
    "KiCad schematics",
    "AI project store India",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#040714] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <AiShoppingChatbot />
        </StoreProvider>
      </body>
    </html>
  );
}
