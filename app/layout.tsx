import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "APONKUTHI | Pure, Traditional Date Palm Jaggery (Gur)",
  description:
    "Authentic, chemical-free organic Date Palm Jaggery straight from nature's home in Bengal. Handcrafted with traditional village craftsmanship.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${plusJakartaSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FAF8F5] text-[#1C1917] selection:bg-[#B45309]/20 selection:text-[#B45309]">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
