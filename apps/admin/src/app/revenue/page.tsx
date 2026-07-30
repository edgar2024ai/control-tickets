import React from "react";
import { RevenueMetrics } from "@/components/dashboard/RevenueMetrics";
import { RevenueChartMock } from "@/components/dashboard/RevenueCharts";
import { Card } from "@/shared/components/ui/Card";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { motion } from "framer-motion";

export default function RevenuePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <AuroraBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto py-12 px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter mb-2">Revenue Analytics</h1>
            <p className="text-white/60">Monitor your growth and sales performance in real-time.</p>
          </div>
          <ExportButton 
            data={[
              { Order: "TX-01293", User: "User_142", Amount: 129.00, Date: "2023-10-01" },
              { Order: "TX-02293", User: "User_242", Amount: 150.00, Date: "2023-10-02" },
              { Order: "TX-03293", User: "User_342", Amount: 89.00, Date: "2023-10-03" },
              { Order: "TX-04293", User: "User_442", Amount: 210.00, Date: "2023-10-04" },
              { Order: "TX-05293", User: "User_542", Amount: 129.00, Date: "2023-10-05" },
            ]}
            fileName="revenue_report"
            format="xlsx"
          />
        </div>

        <div className="mb-10">
          <RevenueMetrics />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
              <RevenueChartMock />
            </Card>
          </div>
          
          <div className="space-y-6">
            <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
              <h3 className="font-bold mb-4">Recent Transactions</h3>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between text-sm border-b border-white/5 pb-4 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/5" />
                      <div>
                        <div className="font-medium">User_{i}42</div>
                        <div className="text-white/40 text-[10px]">Order #TX-0{i}293</div>
                      </div>
                    </div>
                    <div className="text-apple-green font-bold">+$129.00</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
