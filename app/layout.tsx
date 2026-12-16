import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://otimizzi.com"),
  title: "Otimizzi PDV e Certificado Digital em Cruz - CE | Otimizzi",
  description: "Sistema Otimizzi PDV com NFC-e, NF-e, estoque e Pix para a sua loja, e Certificado Digital e-CPF e e-CNPJ direto com a Autoridade de Registro, em Cruz - CE.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Otimizzi",
    title: "Otimizzi PDV e Certificado Digital em Cruz - CE | Otimizzi",
    description: "Sistema para a sua loja com NFC-e, NF-e, estoque e Pix, e Certificado Digital e-CPF e e-CNPJ em Cruz - CE.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Otimizzi" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
