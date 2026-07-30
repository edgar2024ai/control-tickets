import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/shared/components/ui/Card";
import { KPICard } from "@/components/dashboard/KPICard";
import { TrendingUp, Users, Ticket, DollarSign } from "lucide-react";

export const RevenueMetrics = () => {
  const data = [
    { title: "Total Revenue", value: "$142,500", change: "+12.5%", icon: <DollarSign className="h-6 w-6 text-apple-green" />, color: "#16a34a" },
    { title: "Tickets Sold", value: "12,840", change: "+8.2%", icon: <Ticket className="h-6 w-6 text-apple-green" />, color: "#16a34a" },
    { title: "Active Events", value: "48", change: "+3.1%", icon: <TrendingUp className="h-6 w-6 text-apple-green" />, color: "#16a34a" },
    { title: "New Organizers", value: "124", change: "+5.7%", icon: <Users className="h-6 w-6 text-apple-green" />, color: "#16a34a" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      {data.map((item, index) => (
        <KPICard key={index} {...item} />
      ))}
    </div>
  );
};

export const RevenueChartMock = () => {
  return (
    <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl h-[400px] flex flex-col justify-center items-center">
      <h3 className="text-xl font-bold mb-4">Revenue Growth</h3>
      <div className="w-full h-full flex items-end justify-between gap-4">
        {[40, 70, 50, 90, 80, 100, 120, 90, 110, 130, 140, 150].map((height, i) => (
          <motion.div 
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
            className="w-full bg-gradient-to-t from-apple-green/20 to-apple-green/60 rounded-t-lg"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="flex justify-between w-full mt-4 text-white/40 text-[10px] font-bold uppercase tracking-widest">
        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
      </div>
    </Card>
  );
};
