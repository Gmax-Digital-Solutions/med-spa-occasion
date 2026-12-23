import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isDemo, siteUrl } from "@/config/env";
import { images } from "@/config/images";
import { paletteCss, paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { TRIAL_KEY } from "@/config/trial";
import { Studio } from "@/components/demo/studio";
import { Footer } from "@/components/layout/footer";
import { Motion } from "@/components/motion/motion";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

/* To change a typeface, put its .woff2 files in src/fonts and point to them here. */
const display = localFont({
  src: "../fonts/CormorantUpright-Bold.woff2",
  weight: "700",
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const body = localFont({
  src: [
    { path: "../fonts/AlegreyaSans-Regular.woff2", weight: "400" },
    { path: "../fonts/AlegreyaSans-Medium.woff2", weight: "500" },
    { path: "../fonts/AlegreyaSans-Bold.woff2", weight: "700" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}, a med spa in ${site.contact.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: [images.velvetSofa.src] },
  // A made-up clinic must not turn up in search results.
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: palettes[site.palette].night };

/* Runs before the first paint: hides what will animate, and restores a visitor's colours. */
const early = `(function(d){if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion");setTimeout(function(){d.classList.remove("motion")},4000)}${
  isDemo
    ? `try{var p=new URLSearchParams(location.search).get("palette")||JSON.parse(sessionStorage.getItem("${TRIAL_KEY}")||"{}").palette;if(${JSON.stringify(paletteIds)}.indexOf(p)>-1)d.dataset.palette=p}catch(e){}`
    : ""
}})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-demo={isDemo ? "" : undefined}
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: paletteCss(site.palette, isDemo) }} />
        <script dangerouslySetInnerHTML={{ __html: early }} />
      </head>
      <body>
        <a
          href="#main"
          className="absolute top-2 left-2 z-50 -translate-y-20 rounded-full bg-white px-5 py-3 font-bold focus:translate-y-0"
        >
          Skip to the page
        </a>
        {children}
        <Footer />
        {isDemo && <Studio />}
        <Motion />
        {site.smoothScroll && <SmoothScroll />}
      </body>
    </html>
  );
}
