import React from "react";
import { Card } from "./Card";
import { Button } from "./Button";
import { Ticket, ExternalLink, ShieldCheck, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";

interface TicketCardProps {
  ticket: {
    id: string;
    title: string;
    date: string;
    location: string;
    price: number;
    status: "active" | "used" | "cancelled";
    eventId: string;
  };
}

export const TicketCard: React.FC<TicketCardProps> = ({ ticket }) => {
  return (
    <Card className="p-6 border-white/10 bg-white/5 backdrop-blur-xl hover:border-apple-green/30 transition-all group">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-apple-green transition-colors">{ticket.title}</h3>
          <p className="text-white/40 text-sm">{ticket.location}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          ticket.status === 'active' ? 'bg-green-500/10 text-green-500' : 
          ticket.status === 'used' ? 'bg-gray-500/10 text-gray-500' : 'bg-red-500/10 text-red-500'
        }`}>
          {ticket.status.toUpperCase()}
        </span>
      </div>
      
      <div className="space-y-3 mb-8">
        <div className="flex items-center gap-3 text-white/60">
          <Calendar className="h-4 w-4 text-apple-green" />
          <span className="text-sm">{ticket.date}</span>
        </div>
        <div className="flex items-center gap-3 text-white/60">
          <MapPin className="h-4 w-4 text-apple-green" />
          <span className="text-sm">{ticket.location}</span>
        </div>
      </div>

      <div className="flex justify-between items-center pt-6 border-t border-white/10">
        <span className="text-xl font-bold text-apple-green">${ticket.price}</span>
        <Button className="bg-white text-black hover:bg-gray-200">
          View Ticket <ExternalLink className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </Card>
  );
};
