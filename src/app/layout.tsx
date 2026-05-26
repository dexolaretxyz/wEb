import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dexolaret.com"),
  title: {
    default: "Dexolaret | Powering Africa's Digital Infrastructure",
    template: "%s | Dexolaret"
  },
  description: "Renewable-powered data centers converting electricity into scalable compute for cloud, AI, and blockchain in Africa.",
  openGraph: {
    title: "Dexolaret | Powering Africa's Digital Infrastructure",
    description: "Renewable-powered data centers converting electricity into scalable compute for cloud, AI, and blockchain in Africa.",
    url: "https://dexolaret.com",
    siteName: "Dexolaret",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Dexolaret Infrastructure",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@dexolaret",
    title: "Dexolaret | Powering Africa's Digital Infrastructure",
    description: "Renewable-powered data centers converting electricity into scalable compute for cloud, AI, and blockchain in Africa.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1 flex flex-col pt-20">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
