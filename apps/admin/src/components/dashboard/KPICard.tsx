import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Users, Ticket, DollarSign } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";

interface KPIProps {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  color: string;
}

export const KPICard = ({ title, value, change, icon, color }: KPIProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-apple-green/30 transition-all group"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white/40 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
          <div className="flex items-center gap-1 mt-2">
            <span className="text-apple-green text-xs font-bold">{change}</span>
            <span className="text-white/30 text-[10px]">vs last month</span>
          </div>
        </div>
        <div className={`p-3 rounded-2xl bg-${color.replace('#', '')}/10 border border-${color.replace('#', '')}/20 group-hover:bg-${color.replace('#', '')}/20 transition-colors`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};
