import type { Metadata, Viewport } from "next";
import "./globals.css";
import ImageReload from "@/components/ImageReload";

export const metadata: Metadata = {
  metadataBase: new URL("https://commerce-insight-tutorial.vercel.app"),
  title: "Commerce Insight Tutorial | Classes IX–XII, B.Com, BBA & MBA — Madhyamgram",
  description:
    "Commerce Insight Tutorial, Madhyamgram — Classes IX–XII (ICSE, ISC, CBSE & NIOS), B.Com, BBA & MBA by Mr. Avishek Dam, M.Com, B.Ed. Accountancy, Business Studies and Economics. Rated 5.0 on Google (290 reviews).",
  icons: { icon: "/logo-icon.svg?v=20261216-logo", apple: "/logo-icon.svg?v=20261216-logo" },
  openGraph: {
    title: "Commerce Insight Tutorial — Learn Strong. Score Higher.",
    description:
      "Classes IX–XII, B.Com, BBA & MBA — ICSE, ISC, CBSE & NIOS commerce in Madhyamgram. Strive for Excellence.",
    type: "website",
    images: ["/logo.svg?v=20261216-logo"],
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
        <link rel="preload" as="image" href="/logo.svg?v=20261216-logo" fetchPriority="high" />
        <link rel="preload" as="image" href="/logo-light.svg?v=20261216-logo" />
      </head>
      <body><ImageReload />{children}</body>
    </html>
  );
}
