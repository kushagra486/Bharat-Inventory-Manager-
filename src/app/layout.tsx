import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description = "AI-powered inventory management for Indian retail businesses.";

export const metadata: Metadata = {
  title: {
    default: "Bharat Inventory Manager AI",
    template: "%s · BIM AI",
  },
  description,
  applicationName: "Bharat Inventory Manager AI",
  openGraph: {
    title: "Bharat Inventory Manager AI",
    description,
    siteName: "Bharat Inventory Manager AI",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Bharat Inventory Manager AI",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#161826",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
