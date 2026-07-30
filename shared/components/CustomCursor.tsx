import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(-50%, -50%) translate(${e.clientX}px, ${e.clientY}px)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate(-50%, -50%) translate(${e.clientX}px, ${e.clientY() ?? e.clientY}px)`;
      }
    };

    // Initial positioning
    if (cursorRef.current) cursorRef.current.style.transform = `translate(-50%, -50%) translate(0px, 0px)`;
    if (spotlightRef.current) spotlightRef.current.style.transform = `translate(-50%, -50%) translate(0px, 0px)`;

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      <div
        ref={spotlightRef}
        className="fixed top-0 left-0 w-[800px] h-[800px] bg-apple-green/5 rounded-full blur-[150px] pointer-events-none z-[999] transition-all duration-300 ease-out"
        style={{
          transform: "translate(-50%, -50%) translate(0px, 0px)",
          mixBlendMode: "screen",
          opacity: 0.3,
        }}
      />
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 w-4 h-4 bg-apple-green rounded-full pointer-events-none z-[1001] mix-blend-difference"
        style={{
          transform: "translate(-50%, -50%) translate(0px, 0px)",
          transition: "transform 0.1s ease-out",
        }}
      />
    </>
  );
}
