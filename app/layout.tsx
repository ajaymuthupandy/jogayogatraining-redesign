import type { Metadata } from "next";
import { Berkshire_Swash } from "next/font/google";
import "./globals.css";

const brandFont = Berkshire_Swash({
  weight: "400",
  subsets: ["latin"],
  variable: "--brand-font",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joga Yoga Training | Yoga Teacher Training in Bali",
  description: "Yoga Alliance certified 100, 200 and 300 hour yoga teacher training in Canggu, Bali.",
  icons: { icon: "/images/logo.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={brandFont.variable}>
      <body>{children}</body>
    </html>
  );
}
