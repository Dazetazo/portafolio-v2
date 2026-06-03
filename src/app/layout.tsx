import type { Metadata } from "next";
import { Inter, Orbitron, Press_Start_2P } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const pressStart2D = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dazetazo | Web & Game Developer Portfolio",
  description: "Interactive portfolio of a web and game developer. Discover immersive React web apps, RPG stats progression, completed professional quests, and a playable retro canvas arcade mini-game.",
  keywords: ["Next.js", "Web Developer", "Game Developer", "Unity", "WebGL", "Canvas", "React", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${orbitron.variable} ${pressStart2D.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
