import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ProtectedRoute from "@/shared/components/ProtectedRoute";
import { ThemeProvider } from "@/shared/providers/ThemeProvider";
import { AnimationProvider } from "@/shared/providers/AnimationProvider";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Control Tickets | Scanner",
  description: "Fast and reliable ticket validation.",
};

export default function ScannerRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <ThemeProvider>
          <AnimationProvider>
            <ProtectedRoute>
              <div className="max-w-md mx-auto h-screen border-x border-white/5 bg-black">
                <header className="p-6 border-b border-white/10 flex justify-between items-center bg-black/80 backdrop-blur-md">
                  <span className="text-xl font-bold tracking-tighter text-apple-green">SCANNER</span>
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10"></div>
                </header>
                <main className="flex-1 overflow-y-auto p-4">
                  <AuroraBackground>
                    {children}
                  </AuroraBackground>
                </main>
              </div>
            </ProtectedRoute>
          </AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
