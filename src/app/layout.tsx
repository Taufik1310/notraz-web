import type { Metadata } from "next";
import { Montserrat, Open_Sans, Geist } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", weight: ["600", "700"] });
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-opensans", weight: ["400"] });

/**
 * Type Machine – place the font files at public/fonts/:
 *   TypeMachine.woff2  (preferred)
 *   TypeMachine.ttf    (fallback)
 * Until the file is present the site falls back to Montserrat.
 */
const typeMachine = localFont({
  src: [
    { path: "../../public/fonts/TypeMachine.woff2" },
    { path: "../../public/fonts/TypeMachine.ttf" },
  ],
  variable: "--font-typemachine",
  display: "swap",
  fallback: ["Montserrat", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Notraz – Street 4 Life", template: "%s | Notraz" },
  description: "Notraz, local hype streetwear from Bandung. Explore the latest collection and shop on Shopee.",
  openGraph: { siteName: "Notraz", type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={cn(
        typeMachine.variable,
        montserrat.variable,
        openSans.variable,
        geist.variable,
        "font-sans"
      )}
    >
      <body>{children}</body>
    </html>
  );
}
