import React from "react";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { ThemeProvider } from "@/shared/providers/ThemeProvider";
import { AnimationProvider } from "@/shared/providers/AnimationProvider";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-white antialiased">
        <ThemeProvider>
          <AnimationProvider>
            <AuroraBackground>
              <div className="min-h-screen flex items-center justify-center p-4">
                {children}
              </div>
            </AuroraBackground>
          </AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
