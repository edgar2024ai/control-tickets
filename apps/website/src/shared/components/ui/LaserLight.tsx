import React from "react";
import { motion } from "framer-motion";

export default function LaserLight() {
  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-apple-green/20 blur-[100px] w-[1px] h-full"
          initial={{ left: "-10%" }}
          animate={{ 
            left: ["-10%", "110%"],
            opacity: [0, 0.3, 0]
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "linear",
            delay: i * 2
          }}
          style={{
            top: `${20 + i * 15}%`,
            transform: `rotate(${10 + i * 5}deg)`
          }}
        />
      ))}
    </div>
  );
}
