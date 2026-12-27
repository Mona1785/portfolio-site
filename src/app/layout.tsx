import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/privacy/analytics";
import { CookieBanner } from "@/components/privacy/cookie-banner";
import "./globals.css";

const switzer = localFont({
  src: [
    {
      path: "./fonts/Switzer-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Switzer-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/Switzer-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Switzer-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-switzer",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mona | Product Designer",
  description:
    "Mona is a product designer helping teams ship faster through research and UI execution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${switzer.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
