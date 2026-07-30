import React, { useState } from "react";
import { Card } from "@/shared/components/ui/Card";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { Button } from "@/shared/components/ui/Button";
import { Plus, Ticket as TicketIcon, Users, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import { Modal } from "@/shared/components/ui/Modal";
import { TicketCreator } from "@/components/tickets/TicketCreator";

// Mock data for tickets
const MOCK_TICKETS = [
  { id: "t-1", eventId: "e-1", name: "VIP Pass - Front Row", price: 450.00, capacity: 100, sold: 45, color: "#16a34a", type: "vip" },
  { id: "t-2", eventId: "e-1", name: "General Admission", price: 120.00, capacity: 500, sold: 320, color: "#16a34a", type: "general" },
  { id: "t-3", eventId: "e-2", name: "Early Bird - Festival", price: 85.00, capacity: 200, sold: 195, color: "#16a34a", type: "early_bird" },
  { id: "t-4", eventId: "e-3", name: "Backstage Pass", price: 1200.00, capacity: 20, sold: 5, color: "#16a34a", type: "custom" },
];

export default function TicketsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <AuroraBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto py-12 px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter mb-2">Ticket Management</h1>
            <p className="text-white/60">Manage ticket types, pricing, and availability for all events.</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="bg-apple-green text-black hover:bg-apple-green/90">
            <Plus className="mr-2 h-5 w-5" /> Create New Ticket
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-0 border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4 text-sm font-medium text-white/50">Ticket Name</th>
                      <th className="px-6 py-4 text-sm font-medium text-white/50">Type</th>
                      <th className="px-6 py-4 text-sm font-medium text-white/50">Price</th>
                      <th className="px-6 py-4 text-sm font-medium text-white/50">Availability</th>
                      <th className="px-6 py-4 text-sm font-medium text-white/50">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {MOCK_TICKETS.map((ticket) => (
                      <tr key={ticket.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium">{ticket.name}</div>
                          <div className="text-[10px] text-white/40">Event ID: {ticket.eventId}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 rounded-full bg-white/10 text-[10px] uppercase tracking-wider">
                            {ticket.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-apple-green">
                          ${ticket.price.toLocaleString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-white/10 h-1.5 rounded-full overflow-hidden">
                              <div 
                                className="bg-apple-green h-full" 
                                style={{ width: `${(ticket.sold / ticket.capacity) * 100}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-white/40">{ticket.sold}/{ticket.capacity}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">Edit</Button>
                            <Button variant="ghost" size="sm">Delete</Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Create New Ticket"
      >
        <TicketCreator />
      </Modal>
    </div>
  );
}

