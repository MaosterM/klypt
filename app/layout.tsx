// Root layout: fonts, global styles and site-wide metadata shared by every page
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Fonts: next/font downloads these at build time and serves them from this site
const geistSans = Geist({
  variable: "--font-geist-sans", // exposed as a CSS variable, used in globals.css
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Site-wide metadata: the browser tab title and search-result snippet
export const metadata: Metadata = {
  title: {
    default: "klypt — web design and development",
    template: "%s · klypt",
  },
  description:
    "klypt is an independent web design and development studio. We design, build, and ship websites and web applications for businesses and teams.",
};

// Root layout: wraps every route in <html> and <body>
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
