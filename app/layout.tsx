import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const futura = localFont({
  variable: "--font-futura",
  display: "swap",
  src: [
    { path: "../public/fonts/FuturaStd-Light.otf", weight: "300", style: "normal" },
    { path: "../public/fonts/FuturaStd-Medium.otf", weight: "500", style: "normal" },
    { path: "../public/fonts/FuturaStd-Bold.otf", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Christophe Rousseau — Chris do Brasil",
  description:
    "Songbooks e transcrições da música brasileira, com diagramas de acordes para violão. Músico, cantor e pesquisador baseado na Europa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${futura.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans font-light">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
