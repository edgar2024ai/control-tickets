import React from "react";
import { motion } from "framer-motion";

interface ChartProps {
  data: { name: string; value: number }[];
  color?: string;
  showArea?: boolean;
}

export const PremiumAreaChart = ({ data, color = "#a3e635", showArea = true }: ChartProps) => {
  const max = Math.max(...data.map(d => d.value));
  
  return (
    <div className="relative h-64 w-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
        {showArea && (
          <motion.path
            d={`M 0 100 L ${data.map((d, i) => `${(i / (data.length - 1)) * 100},${100 - (d.value / max) * 100}`).join(" L ")} L 100 100 Z`}
            fill="none"
            stroke={color}
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.2 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        )}
        <motion.path
          d={`M 0 100 L ${data.map((d, i) => `${(i / (data.length - 1)) * 100},${100 - (d.value / max) * 100}`).join(" L ")} L 100 100`}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
          className="drop-shadow-[0_0_8px_rgba(163,230,53,0.5)]"
        />
      </svg>
    </div>
  );
};
