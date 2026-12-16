// src/app/layout.js
import Script from "next/script";
import "./globals.css";
import { site } from "@/data/projects";

export const metadata = {
  title: `${site.name} – App developer`,
  description: site.intro,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        {children}
        {/* Visit counts for admin.qupda.com (no cookies) */}
        <Script src="https://admin.qupda.com/t.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
