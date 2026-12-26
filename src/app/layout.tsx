import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SideBar from "../../components/SideBar/SideBar";

const lilita = localFont({
  src: "./fonts/lilita-one-400-latin.woff2",
  weight: "400",
  variable: "--font-lilita",
  display: "swap",
});

const rubik = localFont({
  src: "./fonts/rubik-latin.woff2",
  weight: "300 900",
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio - Joaquin Stechina",
  description: "Full-Stack Developer — React, Next.js, Java, Spring Boot",
  openGraph: {
    title: "Joaquin Stechina — Portfolio",
    description: "Full-Stack Developer — React, Next.js, Java, Spring Boot",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#12070a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lilita.variable} ${rubik.variable}`}>
      <body className="antialiased">
        <SideBar />
        {children}
      </body>
    </html>
  );
}
