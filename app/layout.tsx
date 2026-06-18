import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

// Serif elegante solo para títulos
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Sans moderna y muy legible para el cuerpo y la interfaz
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Parroquia San José de Calasanz · Medellín",
    template: "%s · Parroquia San José de Calasanz",
  },
  description:
    "Sitio oficial de la Parroquia San José de Calasanz (Padres Escolapios), Barrio Calasanz, Medellín. Horarios de la Eucaristía, sacramentos, talleres, iniciativas e intenciones.",
  keywords: [
    "Parroquia San José de Calasanz",
    "Calasanz Medellín",
    "Escolapios",
    "Eucaristía Medellín",
    "sacramentos",
    "intenciones de misa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${inter.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-cream text-espresso">
        {children}
      </body>
    </html>
  );
}
