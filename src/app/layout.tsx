import type { Metadata, Viewport } from "next";
import { Noto_Sans_Bengali, Inter } from "next/font/google";
import "../styles/globals.css";
import "../styles/animations.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { Toaster } from "@/components/ui/sonner";

import AuthProvider from "@/components/AuthProvider";

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://bachar.vercel.app";

const siteTitle = "বাছার — গ্রন্থাগার, ফাউন্ডেশন, সুপার শপ ও আইটি পার্ক";
const siteDescription =
  "উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জের সবার জন্য সমন্বিত প্ল্যাটফর্ম";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | বাছার",
  },
  description: siteDescription,
  keywords: [
    "বাছার",
    "বাসার",
    "Basar",
    "Bachar",
    "basarbd.com",
    "বাছার ফাউন্ডেশন",
    "Basar Foundation",
    "বাছার গ্রন্থাগার",
    "Basar Granthagar",
    "বাছার আইটি পার্ক",
    "Basar IT Park",
    "বাছার সুপার শপ",
    "Basar Super Shop",
    "উত্তর বালাশুর",
    "শ্রীনগর",
    "মুন্সীগঞ্জ",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/basar-logo.png?v=2", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/apple-icon.png?v=2",
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: siteUrl,
    siteName: "বাছার",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png?v=2",
        width: 1200,
        height: 620,
        alt: "BASAR — Learn. Earn. Empower.",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png?v=2"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${notoBengali.variable} ${inter.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="font-[family-name:var(--font-noto-bengali),var(--font-inter),sans-serif] antialiased min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#141414] dark:text-slate-100 transition-colors duration-300 selection:bg-emerald-500 selection:text-white overflow-x-clip w-full max-w-[100vw]"
      >
        <AuthProvider>
          <ThemeProvider>
            {children}
            <Toaster position="bottom-right" richColors />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
