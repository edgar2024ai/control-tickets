import React from "react";
import { motion } from "framer-motion";

interface ProgressProps {
  className?: string;
}

export const Progress: React.FC<ProgressProps> = ({ className }) => {
  return (
    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
      <motion.div 
        className="h-full bg-apple-green"
        initial={{ width: "0%" }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
};
