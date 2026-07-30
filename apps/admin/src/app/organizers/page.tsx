import React, { useState } from "react";
import { OrganizerCard } from "@/components/organizers/OrganizerCard";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { ExportButton } from "@/shared/components/ui/ExportButton";
import { Search, Filter, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/shared/components/ui/Input";

// Mock data for organizers
const MOCK_ORGANIZERS = [
  { id: "org-1", name: "Global Events Co", email: "contact@global.com", role: "organizer", events: ["1", "2"] },
  { id: "org-2", name: "Art Collective", email: "art@collective.io", role: "organizer", events: ["5"] },
  { id: "org-3", name: "System Admin", email: "admin@controltickets.com", role: "admin", events: [] },
];

export default function OrganizersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  // Simulate data fetching
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredOrganizers = MOCK_ORGANIZERS.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(search.toLowerCase()) || 
                          org.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || 
                          (filter === "admin" && org.role === "admin") ||
                          (filter === "organizer" && org.role === "organizer");
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-6xl mx-auto py-10">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Organizers</h1>
          <p className="text-white/50">Manage platform users and their permissions.</p>
        </div>
        <ExportButton 
          data={MOCK_ORGANIZERS}
          fileName="organizers_list"
          format="xlsx"
        />
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
          <Input 
            placeholder="Search by name or email..." 
            className="pl-10 bg-white/5 border-white/10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white/5 border-white/10 text-white/60 hover:bg-white/10">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
          <Button className="bg-apple-green text-black hover:bg-apple-green/90">
            <Plus className="mr-2 h-4 w-4" /> Add Organizer
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="h-10 w-10 border-4 border-apple-green border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-white/40">Loading organizers...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredOrganizers.length > 0 ? (
              filteredOrganizers.map((org) => (
                <OrganizerCard 
                  key={org.id} 
                  organizer={org} 
                  onEdit={(id) => console.log("Edit", id)}
                  onDelete={(id) => console.log("Delete", id)}
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white/5 rounded-3xl border border-white/10">
                <p className="text-white/40">No organizers found matching your criteria.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
