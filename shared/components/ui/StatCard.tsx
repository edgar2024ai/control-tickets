import React from "react";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  color: string;
}

export const StatCard = ({ title, value, trend, icon, color }: StatCardProps) => {
  return (
    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl group hover:border-apple-green/40 transition-all duration-500">
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-apple-green/10 group-hover:border-apple-green/30 transition-all duration-500">
          {icon}
        </div>
        <span className="text-apple-green font-bold text-sm">{trend}</span>
      </div>
      <div className="space-y-1">
        <p className="text-white/40 text-sm font-medium uppercase tracking-widest">{title}</p>
        <motion.h3 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl font-bold text-white"
        >
          {value}
        </motion.h3>
      </div>
    </div>
  );
};
