import React from "react";
import { motion } from "framer-motion";

export default function FogEffect() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent animate-fog"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3 }}
      />
      <motion.div 
        className="absolute inset-0 bg-gradient-to-t from-white/5 via-transparent to-transparent animate-fog"
        style={{ animationDelay: "-10s" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3 }}
      />
    </motion.div>
  );
}
