import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karina Souza — Manicure Confiante",
  description: "Curso online de alongamento de unhas com Karina Souza: fibra de vidro, soft gel e molde F1.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
