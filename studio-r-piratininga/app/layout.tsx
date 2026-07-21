import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studio R+ Piratininga | Pilates, Fisioterapia e Movimento em Niterói",
  description: "Pilates, funcional, fisioterapia, quiropraxia, RPG e acupuntura em Piratininga, Niterói. Agende sua aula gratuita no Studio R+.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/studio-r-logo.png",
    shortcut: "/studio-r-logo.png",
  },
  openGraph: {
    title: "Studio R+ Unidade Piratininga",
    description: "Seu corpo em equilíbrio. Sua vida em movimento.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
