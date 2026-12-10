import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="my" className="dark">
      <body className="bg-background text-foreground min-h-screen">{children}</body>
    </html>
  );
}
