import type { Metadata } from "next";
import { collectionImage } from "@/data/media";
import { siteOrigin } from "@/lib/site";
import localFont from "next/font/local";
import "./globals.css";

export const metadata: Metadata = {
  title: "Valtier — Fictional watchmaking portfolio",
  metadataBase: siteOrigin ?? null,
  robots: siteOrigin ? undefined : { index: false, follow: false },
  icons: {
    icon:
      "/_next/image?" +
      new URLSearchParams({
        url: collectionImage("contour", "graphite.dial-macro").src,
        w: "32",
        q: "75",
      }),
  },
};
const display = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
  variable: "--valtier-display",
  adjustFontFallback: "Times New Roman",
});
const italic = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  style: "italic",
  weight: "400",
  variable: "--valtier-italic",
  preload: false,
  adjustFontFallback: "Times New Roman",
});
const sans = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--valtier-sans",
});
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-CA"
      className={[display.variable, italic.variable, sans.variable].join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
