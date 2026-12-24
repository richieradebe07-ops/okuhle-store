import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";
import "./store.css";
import { CartDrawer } from "@/components/CartDrawer";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PhoneDock } from "@/components/PhoneDock";
import { StickyBar } from "@/components/StickyBar";
import { WishlistProvider } from "@/components/WishlistProvider";
import { Countdown } from "@/components/Countdown";
import { Assistant } from "@/components/Assistant";
import { VisitorStateProvider } from "@/components/VisitorStateProvider";
import { site, siteUrl } from "@/lib/site";

// Downloaded at build time and served from this site, so no visitor's browser
// has to contact Google for them.
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});
const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${site.name} — Wear Something Okuhle`,
    template: `%s — ${site.name}`,
  },
  description: site.heroSub,
  // What WhatsApp, Instagram and Facebook show when someone shares a link.
  openGraph: {
    title: `${site.name} — Wear Something Okuhle`,
    description: site.tagline,
    siteName: site.name,
    locale: "en_ZA",
    type: "website",
    images: [{ url: "/link-preview.jpg", width: 1200, height: 630, alt: "Wear Something Okuhle" }],
  },
  twitter: { card: "summary_large_image" },
};

/** Applies the saved theme before first paint so there is no flash. */
const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('okuhle_theme');
    if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <VisitorStateProvider>
        <WishlistProvider>
          <Countdown />
          <Header />
          <main>{children}</main>
          <Footer />
          <StickyBar />
          <PhoneDock />
          <Assistant />
          <CartDrawer />
        </WishlistProvider>
        </VisitorStateProvider>
      </body>
    </html>
  );
}
