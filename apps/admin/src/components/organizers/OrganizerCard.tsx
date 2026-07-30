import React from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { User, MoreVertical, Mail, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface OrganizerCardProps {
  organizer: any; // Sustituir por la interfaz correcta tras definirla globalmente si es necesario
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export const OrganizerCard = ({ organizer, onEdit, onDelete }: OrganizerCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-apple-green/50 transition-all group"
    >
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-apple-green/20 to-white/10 flex items-center justify-center border border-white/10 group-hover:border-apple-green/40 transition-colors">
            <User className="text-apple-green" />
          </div>
          <div>
            <h3 className="font-bold text-lg">{organizer.name}</h3>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <Mail className="h-3 w-3" />
              {organizer.email}
            </div>
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-white/5 text-white/40 hover:text-white">
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>
      
      <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex items-center gap-2 text-xs text-white/40">
          <ShieldCheck className="h-3 w-3" />
          {organizer.role === 'admin' ? 'Super Admin' : 'Organizer'}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => onEdit?.(organizer.id)} className="text-white/60">
            Editar
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete?.(organizer.id)} className="text-red-500/70 hover:text-red-500">
            Eliminar
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
