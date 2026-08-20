import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bswengineering.com"),
  title: "BSW Engineering — Engineering Solutions & Supplies",
  description:
    "BSW Engineering provides top-tier engineering solutions and technology services for industrial applications.",
  authors: [{ name: "BSW Engineering" }],
  icons: {
    icon: "/assets/logo/bsw-logo.png",
  },
  openGraph: {
    title: "BSW Engineering — Engineering Solutions & Supplies",
    description: "Top-tier engineering solutions and technology services for industrial applications.",
    type: "website",
    images: ["/assets/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@BSWEngineering",
    images: ["/assets/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
