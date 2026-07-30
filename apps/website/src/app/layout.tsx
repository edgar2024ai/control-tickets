import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientRoot from "@/components/ClientRoot";
import { SITE_METADATA } from "@/shared/constants/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = SITE_METADATA;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        <ClientRoot>
          {children}
        </ClientRoot>
      </body>
    </html>
  );
}