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
  title: "Telecom Concept | Telecom, securite et reseaux",
  description:
    "Installation de standards telephoniques, reseaux informatiques, video surveillance, alarmes, controle d'acces et detection incendie pour entreprises, residences et chantiers.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Telecom Concept",
    description:
      "Telecom, securite, reseaux informatiques et solutions techniques pour entreprises, residences et chantiers.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Telecom Concept",
    description:
      "Telecom, securite, reseaux informatiques et solutions techniques pour entreprises, residences et chantiers.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
