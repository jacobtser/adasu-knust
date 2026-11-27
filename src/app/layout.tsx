import type { Metadata, Viewport } from "next";
import { Inter, Merriweather, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.fullTitle} | Empowering Community Growth`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "ADASU",
    "ADA Students Union",
    "KNUST",
    "Ada",
    "Ghana",
    "student union",
    "Ada students",
    "KNUST chapter",
    "outreach",
    "Ada community",
  ],
  authors: [{ name: "ADASU KNUST Chapter" }],
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    type: "website",
    title: siteConfig.fullTitle,
    description:
      "Empowering Student Voices • Fostering Community • Driving Change. The official representative body for ADA students at tertiary institutions in Ghana.",
    images: [{ url: "/logo.png" }],
    siteName: siteConfig.shortName,
  },
  twitter: {
    card: "summary",
    title: siteConfig.fullTitle,
    description:
      "Empowering Student Voices • Fostering Community • Driving Change.",
    images: ["/logo.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2c3e50",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${merriweather.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
