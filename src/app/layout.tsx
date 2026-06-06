import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Anthony's Pure Water Systems | Water Filtration & Purification - Costa Mesa, CA",
  description:
    "Expert water filtration and purification equipment sales and service. Water quality consulting, installation of home and commercial water filtration systems, water softeners, and reverse osmosis systems. Serving Costa Mesa, Newport Beach, Huntington Beach, Irvine, and Orange County.",
  keywords: [
    "water filtration Costa Mesa",
    "reverse osmosis Orange County",
    "water softener installation",
    "water purification",
    "water quality consulting",
    "Anthony's Pure Water Systems",
  ],
  authors: [{ name: "Anthony's Pure Water Systems" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Anthony's Pure Water Systems | Water Filtration & Purification",
    description:
      "Expert water filtration and purification for homes and businesses in Costa Mesa and Orange County.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
