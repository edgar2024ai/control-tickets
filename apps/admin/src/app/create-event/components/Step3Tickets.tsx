import React, { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Plus, Trash2, Ticket as TicketIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  data: any;
  setData: (data: any) => void;
}

export default function Step3Tickets({ data, setData }: Props) {
  const addTicketType = () => {
    const newTicket = {
      id: Math.random().toString(36).substr(2, 9),
      name: "New Ticket Type",
      description: "",
      price: 0,
      capacity: 100,
      color: "#a3e635",
      type: "custom",
    };
    setData({ ...data, ticketTypes: [...data.ticketTypes, newTicket] });
  };

  const removeTicketType = (id: string) => {
    setData({ ...data, ticketTypes: data.ticketTypes.filter(t => t.id !== id) });
  };

  const updateTicketType = (id: string, updates: Partial<any>) => {
    const newTypes = data.ticketTypes.map(t => t.id === id ? { ...t, ...updates } : t);
    setData({ ...data, ticketTypes: newTypes });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-3xl font-bold">Tickets & Pricing</h3>
        <p className="text-white/50">Define how people can access your event.</p>
      </div>
      
      <div className="space-y-6">
        {data.ticketTypes.length === 0 && (
          <div className="text-center py-20 border-2 border-dashed border-white/10 rounded-3xl">
            <p className="text-white/40 mb-6">No ticket types added yet.</p>
            <Button onClick={addTicketType} className="bg-apple-green text-black hover:bg-apple-green/90 px-10 h-14 rounded-full font-bold text-lg">
              <Plus className="mr-2 h-5 w-5" /> Add First Ticket Type
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {data.ticketTypes.map((ticket: any) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 shadow-lg"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="space-y-2">
                    <Input 
                      value={ticket.name}
                      onChange={(e) => updateTicketType(ticket.id, { name: e.target.value })}
                      className="bg-transparent border-none text-xl font-bold focus:ring-0 p-0"
                      placeholder="Ticket Name"
                    />
                    <p className="text-sm text-white/40">{ticket.description}</p>
                  </div>
                  <button 
                    onClick={() => removeTicketType(ticket.id)}
                    className="p-2 text-white/30 hover:text-white hover:bg-white/5 rounded-full transition-colors"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-white/40">Price ($)</label>
                    <Input 
                      type="number"
                      value={ticket.price}
                      onChange={(e) => updateTicketType(ticket.id, { price: parseFloat(e.target.value) || 0 })}
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-white/40">Capacity</label>
                    <Input 
                      type="number"
                      value={ticket.capacity}
                      onChange={(e) => updateTicketType(ticket.id, { capacity: parseInt(e.target.value) || 0 })}
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <TicketIcon className="h-4 w-4 text-apple-green" />
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                      {ticket.type || 'Custom'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/40">Color:</span>
                    <div className="flex gap-1">
                      {['#a3e635', '#3b82f6', '#8b5cf6', '#ef4444'].map((c: string) => (
                        <div 
                          key={c}
                          className="w-4 h-4 rounded-full cursor-pointer border border-white/20"
                          style={{ backgroundColor: c }}
                          onClick={() => updateTicketType(ticket.id, { color: c })}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {data.ticketTypes.length > 0 && (
          <Button 
            onClick={addTicketType}
            className="w-full border border-dashed border-white/20 bg-transparent text-white hover:bg-white/5 py-6 rounded-2xl font-bold text-lg"
          >
            <Plus className="mr-2 h-5 w-5" /> Add Another Ticket Type
          </Button>
        )}
      </div>
    </div>
  );
}
