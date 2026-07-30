import React from "react";
import { Button } from "@/shared/components/ui/Button";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { motion } from "framer-motion";
import { Card } from "@/shared/components/ui/Card";
import { LayoutDashboard, TrendingUp, Users, Ticket as TicketIcon, DollarSign, Plus } from "lucide-react";
import Link from "next/link";

// Mock data for dashboard
const STATS = [
  { id: 1, label: "Total Revenue", value: "$45,231.89", icon: DollarSign, color: "text-green-400", trend: "+12.5%" },
  { id: 2, label: "Tickets Sold", value: "1,284", icon: TicketIcon, color: "text-blue-400", trend: "+8.2%" },
  { id: 3, label: "Active Events", value: "12", icon: CalendarIcon, color: "text-purple-400", trend: "Stable" },
  { id: 4, label: "Total Users", value: "3,450", icon: Users, color: "text-apple-green", trend: "+15.4%" },
];

const RECENT_EVENTS = [
  { id: "1", title: "Aurora Music Festival", date: "Aug 15, 2024", sales: "450", status: "Active" },
  { id: "2", title: "Tech Summit LatAm", date: "Sep 10, 2024", sales: "120", status: "Active" },
  { id: "3", title: "Art & Soul Exhibition", date: "Oct 01, 2024", sales: "85", status: "Pending" },
  { id: "4", title: "Neon Nights Art", date: "Jul 30, 2024", sales: "0", status: "Sold Out" },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-black text-white">
      <AuroraBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto py-12 px-8">
        <header className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-apple-green animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-apple-green">Organizer Dashboard</span>
          </div>
          <h1 className="text-5xl font-bold tracking-tighter mb-4">Overview</h1>
          <p className="text-white/60 max-w-2xl text-lg">Monitor your performance, revenue, and active events in real-time.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {STATS.map((stat) => (
            <motion.div 
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: stat.id * 0.1 }}
            >
              <Card className="p-8 bg-white/5 border-white/10 backdrop-blur-xl hover:border-apple-green/30 transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:border-apple-green/50 transition-colors`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <span className="text-[10px] font-bold text-apple-green bg-apple-green/10 px-2 py-1 rounded-full">
                    {stat.trend}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-white/40 text-sm font-medium">{stat.label}</p>
                  <h3 className="text-3xl font-bold">{stat.value}</h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Events Table */}
          <div className="lg:col-span-2">
            <Card className="p-8 bg-white/5 border-white/10 backdrop-blur-xl">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold">Recent Events</h3>
                <Link href="/events">
                  <Button variant="ghost" className="text-apple-green hover:text-apple-green/80">View All</Button>
                </Link>
              </div>
              <div className="space-y-6">
                {RECENT_EVENTS.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-apple-green" />
                      <div>
                        <h4 className="font-bold">{event.title}</h4>
                        <p className="text-xs text-white/40">{event.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm font-bold">{event.sales}</p>
                        <p className="text-[10px] text-white/40 uppercase">Tickets Sold</p>
                      </div>
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase border",
                        event.status === "Active" ? "border-apple-green/30 text-apple-green" :
                        event.status === "Sold Out" ? "border-red-500/30 text-red-500" :
                        "border-white/10 text-white/40"
                      )}>
                        {event.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card className="p-8 bg-white/5 border-white/10 backdrop-blur-xl">
              <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
              <div className="space-y-3">
                <Button className="w-full h-14 rounded-2xl bg-apple-green text-black hover:bg-apple-green/90 font-bold text-lg shadow-lg shadow-apple-green/10">
                  <Plus className="mr-2 h-5 w-5" /> Create Event
                </Button>
                <Button className="w-full h-14 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 font-bold">
                  Manage Organizers
                </Button>
                <Button className="w-full h-14 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 font-bold">
                  Export CSV
                </Button>
              </div>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-apple-green/20 to-transparent border border-apple-green/30 backdrop-blur-xl">
              <h3 className="text-xl font-bold mb-2">Pro Tip</h3>
              <p className="text-sm text-white/60 mb-6">
                Use our <strong>Dynamic QR</strong> system to prevent ticket fraud. Tickets refresh every 30 seconds.
              </p>
              <Button className="w-full bg-apple-green text-black hover:bg-apple-green/90 rounded-full font-bold">
                Learn More
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}
