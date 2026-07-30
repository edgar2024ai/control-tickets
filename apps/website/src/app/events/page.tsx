import React, { useState } from "react";
import { Card } from "@/shared/components/ui/Card";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { Button } from "@/shared/components/ui/Button";
import { Search, Filter, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollProgress } from "@/shared/components/ui/ScrollProgress";

// Mock data for events
const MOCK_EVENTS = [
  {
    id: "e-1",
    title: "Nebula Music Festival",
    description: "An immersive journey through sounds and lights in the heart of the desert.",
    location: { name: "Desert Sands", address: "Route 9", city: "Atacama", country: "Chile" },
    startDate: new Date("2023-12-01"),
    endDate: new Date("2023-12-05"),
    category: "Music",
    images: { hero: "/hero.png", cover: "/hero.png", gallery: [] },
    status: "published",
    organizerId: "org-1"
  },
  {
    id: "e-2",
    title: "Tech Innovators Summit",
    description: "Join the brightest minds in technology for a weekend of learning and networking.",
    location: { name: "Convention Center", address: "Main St", city: "Santiago", country: "Chile" },
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-01-17"),
    category: "Tech",
    images: { hero: "/hero.png", cover: "/hero.png", gallery: [] },
    status: "published",
    organizerId: "org-2"
  },
  {
    id: "e-3",
    title: "Art & Wine Gala",
    description: "A night of exquisite art and premium wines in a historic mansion.",
    location: { name: "Old Mansion", address: "Calle 10", city: "Viña del Mar", country: "Chile" },
    startDate: new Date("2024-02-10"),
    endDate: new Date("2024-02-10"),
    category: "Art",
    images: { hero: "/hero.png", cover: "/hero.png", gallery: [] },
    status: "published",
    organizerId: "org-3"
  }
];

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Music", "Tech", "Art"];

  const filteredEvents = MOCK_EVENTS.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <AuroraBackground />
      <ScrollProgress />
      
      <div className="relative z-10 max-w-7xl mx-auto py-24 px-8">
        <div className="mb-12">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6">
            Discover <br />
            <span className="text-apple-green">Experiences</span>
          </h1>
          <p className="text-lg text-white/60 max-w-xl mb-12">
            From underground music festivals to high-tech summits, find your next unforgettable moment.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
            <input 
              type="text"
              placeholder="Search events..." 
              className="w-full bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-4 text-white focus:outline-none focus:border-apple-green/50 transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-full border font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat 
                  ? 'bg-apple-green text-black border-apple-green' 
                  : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <motion.div 
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Card className="p-0 border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden hover:border-apple-green/30 transition-all duration-500">
                <div className="aspect-[16/9] w-full bg-zinc-800 relative">
                  <img 
                    src={event.images.hero} 
                    alt={event.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-apple-green text-black text-[10px] font-bold uppercase tracking-widest">
                      {event.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{event.title}</h3>
                  <p className="text-white/60 text-sm mb-6 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="space-y-2 mb-8">
                    <div className="flex items-center gap-2 text-xs text-white/40">
                      <MapPin className="h-3 w-3 text-apple-green" />
                      {event.location.city}, {event.location.country}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/40">
                      <Calendar className="h-3 w-3 text-apple-green" />
                      {new Date(event.startDate).toLocaleDateString()}
                    </div>
                  </div>
                  <Button className="w-full bg-apple-green text-black hover:bg-apple-green/90">
                    View Tickets
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
