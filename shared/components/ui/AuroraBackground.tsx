import React from "react";
import { motion } from "framer-motion";

export const AuroraBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Aurora Blobs */}
      <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-apple-green/10 blur-[120px] animate-pulse-slow" />
      <div className="absolute top-[20%] -right-[5%] w-[40%] h-[60%] rounded-full bg-apple-green/5 blur-[120px] animate-pulse-slow" style={{ animationDelay: "2s" }} />
      <div className="absolute -bottom-[10%] left-[20%] w-[60%] h-[50%] rounded-full bg-apple-green/5 blur-[120px] animate-pulse-slow" style={{ animationDelay: "4s" }} />
      
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />
    </div>
  );
};
