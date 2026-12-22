import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Masterclass de IA para ganar tiempo · Circular Universe",
  description:
    "Sesión práctica y gratuita en Logroño para descubrir cómo la IA puede encargarse de lo repetitivo. Plazas limitadas.",
  icons: {
    icon: [
      { url: "/favicon-cu.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-cu-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon-cu.png",
    apple: "/favicon-cu-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
