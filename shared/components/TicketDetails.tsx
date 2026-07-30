import React from "react";
import { Card } from "./Card";
import { Button } from "./Button";
import { Ticket, ShieldCheck, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

interface TicketDetailsProps {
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

export const TicketDetails: React.FC<TicketDetailsProps> = ({ ticket }) => {
  return (
    <div className="max-w-2xl mx-auto py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <div className="w-20 h-20 bg-apple-green/20 rounded-3xl border border-apple-green/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-10 w-10 text-apple-green" />
        </div>
        <h1 className="text-5xl font-bold tracking-tighter text-white mb-4">Ticket Confirmation</h1>
        <p className="text-white/60">Your ticket for {ticket.title} has been successfully secured.</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8">
        <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <ShieldCheck className="text-apple-green" /> Ticket Information
          </h3>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-white/40 text-sm">Ticket ID</label>
                <p className="text-lg font-bold text-white">{ticket.id}</p>
              </div>
              <div className="space-y-2">
                <label className="text-white/40 text-sm">Status</label>
                <p className="text-lg font-bold text-apple-green">{ticket.status.toUpperCase()}</p>
              </div>
              <div className="space-y-2">
                <label className="text-white/40 text-sm">Event Date</label>
                <p className="text-lg font-bold text-white">{ticket.date}</p>
              </div>
              <div className="space-y-2">
                <label className="text-white/40 text-sm">Location</label>
                <p className="text-lg font-bold text-white">{ticket.location}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl text-center">
          <h3 className="text-xl font-bold mb-8">Your QR Code</h3>
          <div className="w-64 h-64 bg-white p-4 mx-auto rounded-3xl shadow-2xl flex items-center justify-center">
            <div className="w-full h-full bg-neutral-100 flex items-center justify-center">
              <span className="text-neutral-800 font-mono text-xs">QR CODE PLACEHOLDER</span>
            </div>
          </div>
          <p className="mt-8 text-white/40 text-sm">Present this QR code at the entrance for scanning.</p>
        </Card>
      </div>
    </div>
  );
};
