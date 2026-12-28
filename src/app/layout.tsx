import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Courier_Prime, Rozha_One } from "next/font/google";
import "./globals.css";

/*
  Root layout. Owner: D2 (foundation). Others request changes via a small PR.
  The font variable names must match the ones in globals.css.
*/

const rozha = Rozha_One({
  subsets: ["latin"],
  weight: "400", // single weight: never fake bold
  display: "swap",
  variable: "--font-rozha",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-courier-prime",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Only the production deployment may be indexed. Previews stay hidden.
const isProduction = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abhisarga 2027 | IIIT Sri City",
    template: "%s | Abhisarga 2027",
  },
  description:
    "Abhisarga 2027, the techno-cultural fest of IIIT Sri City. Retro and Indian cinema, 11–13 March 2027.",
  applicationName: "Abhisarga 2027",
  openGraph: {
    type: "website",
    siteName: "Abhisarga 2027",
    locale: "en_IN",
  },
  robots: isProduction
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7a1212", // Metadata requires a literal; CSS variables cannot be used here.
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${rozha.variable} ${dmSans.variable} ${courierPrime.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Navbar />

        <main id="main" tabIndex={-1}>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
