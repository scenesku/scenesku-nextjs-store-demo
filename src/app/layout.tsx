import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://scenesku.com"),
  title: {
    default: "SceneSKU — Multi-Category Store Demo",
    template: "%s — SceneSKU",
  },
  description:
    "Browse ready-made product scene packs. 8 professional lifestyle images per pack, instant download, commercial license included.",
  openGraph: {
    type: "website",
    siteName: "SceneSKU",
    title: "SceneSKU — Multi-Category Store Demo",
    description:
      "Browse ready-made product scene packs. 8 professional lifestyle images per pack, instant download, commercial license included.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SceneSKU — Multi-Category Store Demo",
    description:
      "Browse ready-made product scene packs. 8 professional lifestyle images per pack, instant download, commercial license included.",
  },
};

const themeScript = `
(function(){
  try {
    var s = localStorage.getItem('scenesku-theme');
    var dark = s === 'dark' || (s !== 'light' && window.matchMedia('(prefers-color-scheme:dark)').matches);
    if (dark) document.documentElement.classList.add('dark');
  } catch(e){}
})();
`;


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>
          <div className="decor">
            <div className="noise" />
          </div>
          <Header />
          {children}
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
