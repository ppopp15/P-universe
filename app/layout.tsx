import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

/** Titles — FM MoeTeinPyin (JJ's file, display face). */
const moeTeinPyin = localFont({
  src: "../public/fonts/fm-moeteinpyin.woff2",
  variable: "--font-moe",
  display: "swap",
});

/** Body text — Yati Sans (JJ's file, variable weight 100–1000). */
const yatiSans = localFont({
  src: "../public/fonts/yati-sans.woff2",
  variable: "--font-yati",
  weight: "100 1000",
  display: "swap",
});

export const metadata: Metadata = {
  title: "P-universe",
  description: "P-universe — published chapters and models",
  icons: { icon: "/P-universe/logo.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="my"
      className={`dark ${moeTeinPyin.variable} ${yatiSans.variable}`}
    >
      <body className="bg-background text-foreground min-h-screen">
        {children}
      </body>
    </html>
  );
}
