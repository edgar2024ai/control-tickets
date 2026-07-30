"use client";

import React, { useState, useEffect } from "react";
import { AnimationProvider } from "@/shared/providers/AnimationProvider";
import { ThemeProvider } from "@/shared/providers/ThemeProvider";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import CustomCursor from "@/shared/components/CustomCursor";
import { NoiseOverlay } from "@/shared/components/NoiseOverlay";
import { ScrollProgress } from "@/shared/components/ui/ScrollProgress";
import { LoadingScreen } from "@/shared/components/ui/LoadingScreen";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatePresence } from "framer-motion";

export default function ClientRoot({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <AnimationProvider>
        <AnimatePresence>
          {isLoading && <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />}
        </AnimatePresence>
        {!isLoading && (
          <>
            <CustomCursor />
            <NoiseOverlay />
            <ScrollProgress />
            <Navbar />
            <AuroraBackground>
              <main>{children}</main>
            </AuroraBackground>
            <Footer />
          </>
        )}
      </AnimationProvider>
    </ThemeProvider>
  );
}
