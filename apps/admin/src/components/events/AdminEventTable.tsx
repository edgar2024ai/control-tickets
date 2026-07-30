import React from "react";
import { EventRow } from "./EventRow";
import { StatusBadge } from "./StatusBadge";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Search, Filter, Calendar, MapPin, MoreVertical, Edit3, Eye } from "lucide-react";
import { motion } from "framer-motion";

export const AdminEventTable = ({ events, onEdit, onDelete }: { 
  events: any[], 
  onEdit?: (id: string) => void, 
  onDelete?: (id: string) => void 
}) => {
  return (
    <div className="w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 text-white/40 text-[10px] uppercase tracking-widest">
              <th className="py-4 px-6 font-medium">Event</th>
              <th className="py-4 px-6 font-medium">Date</th>
              <th className="py-4 px-6 font-medium">Location</th>
              <th className="py-4 px-6 font-medium">Status</th>
              <th className="py-4 px-6 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <EventRow 
                key={event.id} 
                event={event} 
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
