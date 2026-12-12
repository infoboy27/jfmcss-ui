import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";

export const metadata: Metadata = {
  title: "JFMCSS — Software Studio",
  description:
    "Apps móviles, plataformas web y soluciones digitales a la medida. Desarrollo moderno, práctico y orientado a resolver necesidades reales.",
  metadataBase: new URL("https://jfmcss.com"),
  openGraph: {
    title: "JFMCSS — Software Studio",
    description:
      "Apps móviles, plataformas web y soluciones digitales a la medida.",
    url: "https://jfmcss.com",
    siteName: "JFMCSS",
    images: [{ url: "/assets/og.jpg", width: 1200, height: 630, alt: "JFMCSS" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/og.jpg"],
  },
  icons: {
    icon: "/assets/favicon.png",
    apple: "/assets/favicon.png",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = (await cookies()).get("jfmcss-lang")?.value === "en" ? "en" : "es";
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
