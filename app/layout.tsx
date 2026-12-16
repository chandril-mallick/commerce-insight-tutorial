import type { Metadata, Viewport } from "next";
import "./globals.css";
import ImageReload from "@/components/ImageReload";

export const metadata: Metadata = {
  metadataBase: new URL("https://commerce-insight-tutorial.vercel.app"),
  title: "Commerce Insight Tutorial | Classes IX–XII, B.Com, BBA & MBA — Madhyamgram",
  description:
    "Commerce Insight Tutorial, Madhyamgram — Classes IX–XII (ICSE, ISC, CBSE & NIOS), B.Com, BBA & MBA by Mr. Avishek Dam, M.Com, B.Ed. Accountancy, Business Studies and Economics. Rated 5.0 on Google (290 reviews).",
  icons: {
    icon: "/commerce-favicon-white.png?v=20261216-white",
    shortcut: "/commerce-favicon-white.png?v=20261216-white",
    apple: "/apple-touch-icon-white.png?v=20261216-white",
  },
  openGraph: {
    title: "Commerce Insight Tutorial — Master Commerce. Build Your Future.",
    description:
      "Accountancy, Business Studies & Economics for Classes IX–XII (ICSE, ISC, CBSE & NIOS), plus B.Com, BBA & MBA in Madhyamgram. Strive for Excellence.",
    type: "website",
    images: [
      {
        url: "/og-image-white.png?v=20261216-white",
        width: 1200,
        height: 630,
        alt: "Commerce Insight Tutorial logo on a white background",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commerce Insight Tutorial — Master Commerce. Build Your Future.",
    description:
      "Accountancy, Business Studies & Economics for Classes IX–XII (ICSE, ISC, CBSE & NIOS), plus B.Com, BBA & MBA in Madhyamgram.",
    images: ["/og-image-white.png?v=20261216-white"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/real-hero-classroom.jpg?v=20261216-4" fetchPriority="high" />
        <link rel="preload" as="image" href="/commerce-logo-horizontal.png?v=20261216-logo2" fetchPriority="high" />
        <link rel="preload" as="image" href="/commerce-logo-stacked-light.png?v=20261216-logo2" />
      </head>
      <body><ImageReload />{children}</body>
    </html>
  );
}
