import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Desk Fan. Re-Engineered.",
  description: "Optimized using CFD simulations and AI-powered surrogate modelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

