import React from "react";
import { motion } from "framer-motion";

interface BarChartProps {
  data: { name: string; value: number }[];
  color?: string;
  height?: number;
}

export const PremiumBarChart = ({ data, color = "#a3e635", height = 200 }: BarChartProps) => {
  const maxVal = Math.max(...data.map((d) => d.value));
  const barWidth = (height / data.length) - 20;

  return (
    <div className="h-full w-full flex items-end justify-between gap-2 pt-4">
      {data.map((item, i) => {
        const barHeight = (item.value / maxVal) * (height - 40);
        return (
          <motion.div
            key={item.name}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: barHeight, opacity: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 100, 
              damping: 15,
              delay: i * 0.05 
            }}
            className="flex flex-col items-center gap-2 group relative"
          >
            <div 
              className="w-full rounded-t-lg transition-all duration-300 group-hover:bg-white/20"
              style={{ 
                height: `${barHeight}px`, 
                backgroundColor: color,
                boxShadow: `0 0 20px ${color}40`
              }}
            />
            <span className="text-[10px] text-white/40 font-medium whitespace-nowrap">
              {item.name}
            </span>
            <span className="text-[10px] text-white/60 font-bold">
              {item.value}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};
