import React, { useState, useEffect } from "react";
import { AdminEventTable } from "@/components/events/AdminEventTable";
import { Card } from "@/shared/components/ui/Card";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Plus, RefreshCw } from "lucide-react";
import { Input } from "@/shared/components/ui/Input";
import { Button } from "@/shared/components/ui/Button";

// Mock data for events
const MOCK_EVENTS = [
  { id: "1", title: "Aurora Music Festival", category: "Music", date: "2024-08-15", location: "Amazonas Forest", status: "active", price: 120, capacity: 5000 },
  { id: "2", title: "CyberTech Expo", category: "Technology", date: "2024-09-20", location: "Berlin, Germany", status: "active", price: 45, capacity: 10000 },
  { id: "3", title: "Midnight Jazz Club", category: "Nightlife", date: "2024-08-12", location: "New York, USA", status: "sold_out", price: 30, capacity: 150 },
  { id: "4", title: "Green Earth Summit", category: "Conference", date: "2024-11-05", location: "Paris, France", status: "draft", price: 0, capacity: 1000 },
  { id: "5", title: "Neon Nights Art", category: "Arts & Culture", date: "2024-07-30", location: "Tokyo, Japan", status: "active", price: 25, capacity: 800 },
];

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [events, setEvents] = useState(MOCK_EVENTS);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter(e => e.id !== id));
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase()) || 
                          event.category.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || 
                          (filter === "active" && event.status === "active") ||
                          (filter === "draft" && event.status === "draft") ||
                          (filter === "sold_out" && event.status === "sold_out");
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <AuroraBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto py-12 px-8">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tighter mb-2">Events Management</h1>
          <p className="text-white/50">Monitor, edit and manage your event listings.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <Input 
              placeholder="Search by title, category, location..." 
              className="pl-12 bg-white/5 border-white/10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 rounded-xl">
              <Filter className="h-4 w-4 text-white/40" />
              <select 
                className="bg-transparent text-sm text-white outline-none cursor-pointer"
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="sold_out">Sold Out</option>
              </select>
            </div>
            <Button className="bg-apple-green text-black hover:bg-apple-green/90">
              <Plus className="mr-2 h-4 w-4" /> Create Event
            </Button>
            <Button variant="ghost" className="text-white/40 hover:text-white">
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="h-96 w-full bg-white/5 animate-pulse rounded-3xl border border-white/10" />
        ) : (
          <AdminEventTable 
            events={filteredEvents} 
            onEdit={(id) => console.log("Edit", id)}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}
