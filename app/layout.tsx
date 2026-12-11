import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karina Souza — Manicure Confiante",
  description: "Curso online de alongamento de unhas com Karina Souza: fibra de vidro, soft gel e molde F1.",
  alternates: { canonical: "https://studiokarinasouza.vercel.app" },
  openGraph: {
    title: "Karina Souza — Manicure Confiante",
    description: "Curso online de alongamento de unhas com Karina Souza: fibra de vidro, soft gel e molde F1.",
    url: "https://studiokarinasouza.vercel.app",
    siteName: "Studio Karina Souza",
    type: "website",
    images: [
      {
        url: "/hero-karina.webp",
        width: 880,
        height: 1100,
        alt: "Curso Manicure Confiante — Karina Souza",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Manicure Confiante — Curso online de alongamento de unhas",
  description: "Curso online com Karina Souza: fibra de vidro, soft gel e molde F1. Acesso imediato e certificado digital.",
  brand: { "@type": "Person", name: "Karina Souza" },
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    price: "77.90",
    availability: "https://schema.org/InStock",
    url: "https://pay.hotmart.com/J104723641E",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
