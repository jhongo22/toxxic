import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { CarritoProvider } from "@/contexts/CarritoContext";
import { AuthProvider } from "@/contexts/AuthContext";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: {
    default: "TOXXIC CITY | Streetwear Premium Colombia",
    template: "%s | TOXXIC CITY"
  },
  description: "Más que ropa, una actitud. Streetwear premium desde Medellín, Colombia. Diseños radicales y calidad implacable.",
  keywords: ["streetwear", "moda urbana", "ropa premium", "toxxic city", "moda colombia", "medellín", "streetwear colombia"],
  authors: [{ name: "TOXXIC CITY" }],
  icons: {
    icon: [
      { url: '/Toxxic/images/logoxx.png', sizes: 'any' },
      { url: '/Toxxic/images/logoxx.png', type: 'image/png' },
    ],
    shortcut: '/Toxxic/images/logoxx.png',
    apple: '/Toxxic/images/logoxx.png',
  },
  openGraph: {
    title: "TOXXIC CITY | Streetwear Premium",
    description: "Más que ropa, una actitud. Streetwear premium desde Medellín.",
    url: "https://toxxic-city.com",
    siteName: "TOXXIC CITY",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: '/Toxxic/images/Logo2.png',
        width: 1200,
        height: 630,
        alt: 'TOXXIC CITY Logo',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TOXXIC CITY | Streetwear Premium",
    description: "Más que ropa, una actitud.",
    images: ['/Toxxic/images/Logo2.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { ToastProvider } from "@/components/Toast";
import WhatsAppButton from "@/components/WhatsAppButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={outfit.className}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Toxxic City",
              "url": "https://toxxic-city.com",
              "logo": "https://toxxic-city.com/Toxxic/images/Toxxics.png",
              "sameAs": [
                "https://instagram.com/toxxic_city"
              ]
            })
          }}
        />
        <AuthProvider>
          <ToastProvider>
            <CarritoProvider>
              <Header />
              {children}
              <Footer />
              <WhatsAppButton />
            </CarritoProvider>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
