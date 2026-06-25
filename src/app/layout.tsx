import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { HeroHeader } from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://huathinhhung.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hứa Thịnh Hưng — IT Executive & Shopify / Frontend Developer",
    template: "%s | Hứa Thịnh Hưng",
  },
  description:
    "Portfolio của Hứa Thịnh Hưng — IT Executive tại HUSSIO. Chuyên phát triển website Shopify, frontend Next.js, tối ưu SEO/CRO và xây dựng tự động hóa bằng AI.",
  keywords: [
    "Hứa Thịnh Hưng",
    "IT Executive",
    "Shopify Developer",
    "Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "SEO",
    "AI Automation",
    "HUSSIO",
    "portfolio",
  ],
  authors: [{ name: "Hứa Thịnh Hưng", url: siteUrl }],
  creator: "Hứa Thịnh Hưng",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteUrl,
    siteName: "Hứa Thịnh Hưng Portfolio",
    title: "Hứa Thịnh Hưng — IT Executive & Shopify / Frontend Developer",
    description:
      "Portfolio của Hứa Thịnh Hưng — IT Executive tại HUSSIO. Chuyên phát triển website Shopify, frontend Next.js, tối ưu SEO/CRO và xây dựng tự động hóa bằng AI.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Hứa Thịnh Hưng — IT Executive & Shopify / Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hứa Thịnh Hưng — IT Executive & Shopify / Frontend Developer",
    description:
      "Portfolio của Hứa Thịnh Hưng — IT Executive tại HUSSIO. Chuyên phát triển website Shopify, frontend Next.js, tối ưu SEO/CRO và xây dựng tự động hóa bằng AI.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <HeroHeader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
