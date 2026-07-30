import React from "react";
import { StatusBadge } from "./StatusBadge";
import { Calendar, MapPin, MoreVertical, Edit3, Eye, Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { motion } from "framer-motion";

export const EventRow = ({ event, onEdit, onDelete }: { 
  event: any; 
  onEdit?: (id: string) => void; 
  onDelete?: (id: string) => void; 
}) => {
  return (
    <motion.tr 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="group border-b border-white/5 hover:bg-white/[0.02] transition-colors"
    >
      <td className="py-4 px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
            <Calendar className="h-5 w-5 text-white/40" />
          </div>
          <div className="flex flex-col">
            <div className="font-bold text-white">{event.title}</div>
            <div className="text-xs text-white/40">{event.category}</div>
          </div>
        </div>
      </td>
      <td className="py-4 px-6 text-white/60 text-sm">
        {new Date(event.date).toLocaleDateString()}
      </td>
      <td className="py-4 px-6 text-white/60 text-sm">
        {event.location}
      </td>
      <td className="py-4 px-6">
        <StatusBadge status={event.status} />
      </td>
      <td className="py-4 px-6 text-right">
        <div className="flex items-center justify-end gap-2">
          {onEdit && (
            <Button variant="ghost" size="sm" onClick={() => onEdit(event.id)} className="text-white/60 hover:text-white">
              <Edit3 className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button variant="ghost" size="sm" onClick={() => onDelete(event.id)} className="text-red-500/70 hover:text-red-500">
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
          <Button variant="ghost" size="sm" className="text-white/40 hover:text-white">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </td>
    </motion.tr>
  );
};
