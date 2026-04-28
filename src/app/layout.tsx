import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Avada Biotech | Pharmaceutical Peptide Science",
  description: "Enterprise-grade peptide science and pharmaceutical management platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col bg-clinical-bg text-clinical-text`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
