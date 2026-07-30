import React, { useState, useEffect } from "react";
import { Card } from "@/shared/components/ui/Card";
import { PremiumAreaChart } from "@/shared/components/ui/PremiumChart";
import { PremiumBarChart } from "@/shared/components/ui/PremiumBarChart";
import { StatCard } from "@/shared/components/ui/StatCard";
import { eventService } from "@/shared/services/eventService";
import { Skeleton } from "@/shared/components/ui/Skeleton";
import { motion } from "framer-motion";
import DateRangePicker from "@/shared/components/ui/DateRangePicker";
import { Calendar, TrendingUp, Filter, Target, Zap, DollarSign, Users, MapPin, ArrowUpRight, Activity, ShieldCheck, Download, Sparkles } from "lucide-react";
import { exportService } from "@/shared/services/exportService";

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRange, setSelectedRange] = useState("30D");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const events = await eventService.getEvents();
        
        const mockData = {
          revenue: [
            { name: 'Jan', value: 4000 }, { name: 'Feb', value: 3000 }, { name: 'Mar', value: 5000 },
            { name: 'Apr', value: 4500 }, { name: 'May', value: 6000 }, { name: 'Jun', value: 7500 },
            { name: 'Jul', value: 8000 }, { name: 'Aug', value: 9500 }, { name: 'Sep', value: 11000 },
            { name: 'Oct', value: 12500 }, { name: 'Nov', value: 14000 }, { name: 'Dec', value: 16000 },
          ],
          topEvents: events.slice(0, 4).map((e: any) => ({
            name: e.title,
            sales: Math.floor(Math.random() * 1000) + 500,
            growth: `+${Math.floor(Math.random() * 20)}%`,
            color: "#a3e635"
          })),
          regionalSales: [
            { name: 'LatAm', value: 45000 },
            { name: 'EU', value: 32000 },
            { name: 'NA', value: 28000 },
            { name: 'APAC', value: 15000 },
            { name: 'MEA', value: 8000 },
          ],
          conversionRate: "3.2%",
          avgTicketPrice: "$142.50",
          totalTickets: "1.2M",
          activeUsers: "14,205",
          systemHealth: "99.9%",
          pendingValidations: "42"
        };
        
        setData(mockData);
      } catch (err) {
        setError("Failed to load analytics.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [];

  const handleFilterChange = (range: string) => {
    setSelectedRange(range);
    if (data) {
      const multiplier = range === "Today" ? 0.1 : range === "7D" ? 0.5 : range === "30D" ? 0.8 : 1;
      setData({
        ...data,
        revenue: data.revenue.map(r => ({ ...r, value: r.value * multiplier })),
        regionalSales: data.regionalSales.map(r => ({ ...r, value: r.value * multiplier })),
        totalTickets: "120K"
      });
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-white">Analytics Dashboard</h1>
          <p className="text-muted text-xl">Real-time performance overview</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} variant="card" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Skeleton variant="card" className="lg:col-span-2" />
          <Skeleton variant="card" />
        </div>
      </div>
    );
  }

  if (error) return <div className="py-20 text-center text-red-500">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-apple-green animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-apple-green">Live Operations</span>
            </div>
            <h1 className="text-5xl font-bold tracking-tighter text-white">Analytics Dashboard</h1>
            <p className="text-white/50 text-lg">Detailed performance metrics and regional distribution.</p>
          </div>
          <div className="flex items-center gap-3 bg-white/5 p-2 rounded-full border border-white/10">
            <DateRangePicker 
              value={selectedRange} 
              onChange={handleFilterChange}
              options={["Today", "7D", "30D", "90D", "Year"]}
            />
            <div className="h-8 w-px bg-white/10 mx-1" />
            <Button 
              variant="ghost" 
              className="text-xs hover:bg-white/10" 
              onClick={() => {
                const mockData = data?.regionalSales || [];
                const fileName = 'regional_sales_report.xlsx';
                exportService.exportToXLSX(mockData, fileName).then(blob => exportService.downloadFile(blob, fileName));
              }}
            >
              <Download className="h-4 w-4 mr-2" /> Export
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-12">
        <StatCard 
          title="Total Revenue" 
          value={`$${(data.revenue[11].value * (selectedRange === "30D" ? 0.8 : 1)).toLocaleString()}`} 
          trend="+14.2%" 
          icon={<DollarSign className="text-apple-green" />} 
        />
        <StatCard 
          title="Total Tickets" 
          value={data.totalTickets} 
          trend="+5.8%" 
          icon={<Zap className="text-apple-green" />} 
        />
        <StatCard 
          title="Avg. Ticket" 
          value={data.avgTicketPrice} 
          trend="+2.3%" 
          icon={<TrendingUp className="text-apple-green" />} 
        />
        <StatCard 
          title="Conversion" 
          value={data.conversionRate} 
          trend="+0.4%" 
          icon={<Target className="text-apple-green" />} 
        />
        <StatCard 
          title="Active Users" 
          value={data.activeUsers} 
          trend="+1.2%" 
          icon={<Users className="text-apple-green" />} 
        />
        <StatCard 
          title="Sys Health" 
          value={data.systemHealth} 
          trend="Stable" 
          icon={<ShieldCheck className="text-apple-green" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <Card className="lg:col-span-2 p-8 border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold">Revenue Over Time</h3>
              <p className="text-xs text-white/40">Projected monthly growth</p>
            </div>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-apple-green" />
              <div className="w-3 h-3 rounded-full bg-white/20" />
            </div>
          </div>
          <PremiumAreaChart data={data.revenue} />
        </Card>

        <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <h3 className="text-xl font-bold mb-8">Regional Distribution</h3>
          <div className="h-[300px] w-full">
            <PremiumBarChart data={data.regionalSales} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center gap-2 mb-8">
            <Sparkles className="h-5 w-5 text-apple-green" />
            <h3 className="text-xl font-bold">Top Performing Events</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.topEvents.map((event: any, i: number) => (
              <motion.div 
                key={i}
                whileHover={{ y: -2 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-apple-green/30 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-apple-green/20 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-apple-green" />
                  </div>
                  <span className="bg-apple-green/10 text-apple-green text-[10px] font-bold px-2 py-1 rounded-full">
                    {event.growth}
                  </span>
                </div>
                <p className="font-bold text-white mb-1">{event.name}</p>
                <p className="text-sm text-white/40 mb-4">{event.sales} tickets sold</p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-white/20 font-mono">REF_{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/20" />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center gap-2 mb-8">
            <Activity className="h-5 w-5 text-apple-green" />
            <h3 className="text-xl font-bold">Operational Pulse</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: "Pending Validations", value: data.pendingValidations, color: "text-orange-500" },
              { label: "Support Tickets", value: "12", color: "text-white" },
              { label: "System Health", value: data.systemHealth, color: "text-apple-green" },
              { label: "Average Response Time", value: "1.2s", color: "text-white" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                <span className="text-white/60">{item.label}</span>
                <span className={`font-bold ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
