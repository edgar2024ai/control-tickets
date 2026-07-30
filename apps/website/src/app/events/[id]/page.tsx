import React, { useState } from "react";
import { Card } from "@/shared/components/ui/Card";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { Button } from "@/shared/components/ui/Button";
import { MapPin, Calendar, ChevronLeft, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCheckoutStore } from "@/shared/stores/checkoutStore";
import Link from "next/link";

// Mock data for a specific event
const EVENT_DETAIL = {
  id: "e-1",
  title: "Nebula Music Festival",
  description: "An immersive journey through sounds and lights in the heart of the desert. Experience a fusion of electronic, psychedelic, and organic music in a landscape transformed by light and art.",
  location: { name: "Desert Sands", address: "Route 9", city: "Atacama", country: "Chile" },
  startDate: new Date("2023-12-01"),
  endDate: new Date("2023-12-05"),
  category: "Music",
  images: { hero: "/hero.png", cover: "/hero.png", gallery: [] },
  ticketTypes: [
    { id: "t-1", name: "VIP Pass - Front Row", price: 450.00, capacity: 100, sold: 45, type: "vip" },
    { id: "t-2", name: "General Admission", price: 120.00, capacity: 500, sold: 320, type: "general" },
    { id: "t-3", name: "Early Bird - Festival", price: 85.00, capacity: 200, sold: 195, type: "early_bird" },
  ],
};

export default function EventDetailPage() {
  const { selectedItems, updateItem, setItems } = useCheckoutStore();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const handleQuantityChange = (ticketId: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[ticketId] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [ticketId]: next };
    });
  };

  const handleAddToCart = () => {
    const newItems: any[] = [];
    EVENT_DETAIL.ticketTypes.forEach(ticket => {
      const qty = quantities[ticket.id] || 0;
      if (qty > 0) {
        newItems.push({
          ticketId: ticket.id,
          name: ticket.name,
          price: ticket.price,
          quantity: qty
        });
      }
    });
    setItems(newItems);
  };

  const totalAmount = selectedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-black text-white">
      <AuroraBackground />
      
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <img 
          src={EVENT_DETAIL.images.hero} 
          alt={EVENT_DETAIL.title} 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-end p-8 md:p-20">
          <div className="max-w-4xl">
            <Link href="/events" className="flex items-center gap-2 mb-6 text-white/60 hover:text-white transition-colors">
              <ChevronLeft className="h-4 w-4" /> Back to Events
            </Link>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-4">{EVENT_DETAIL.title}</h1>
            <div className="flex flex-wrap gap-4 text-white/80">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-apple-green" /> {EVENT_DETAIL.location.city}, {EVENT_DETAIL.location.country}</div>
              <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-apple-green" /> {EVENT_DETAIL.startDate.toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto py-20 px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-bold mb-6">About the Event</h2>
          <p className="text-white/60 leading-relaxed mb-8">
            {EVENT_DETAIL.description}
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <div className="text-apple-green font-bold text-2xl">{EVENT_DETAIL.ticketTypes.length}</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">Ticket Types</div>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <div className="text-apple-green font-bold text-2xl">{EVENT_DETAIL.ticketTypes.reduce((a,b) => a + b.capacity, 0)}</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">Total Capacity</div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-3xl font-bold mb-6">Select Tickets</h2>
          <div className="space-y-4">
            {EVENT_DETAIL.ticketTypes.map((ticket) => (
              <div key={ticket.id} className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-lg">{ticket.name}</h4>
                  <div className="text-apple-green font-bold">${ticket.price.toLocaleString()}</div>
                  <div className="text-xs text-white/40">
                    {ticket.sold} / {ticket.capacity} sold
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-black border border-white/10 rounded-full px-4 py-2">
                    <button 
                      onClick={() => handleQuantityChange(ticket.id, -1)}
                      className="hover:text-apple-green transition-colors"
                    >
                      -
                    </button>
                    <span className="font-bold w-4 text-center">{quantities[ticket.id] || 0}</span>
                    <button 
                      onClick={() => handleQuantityChange(ticket.id, 1)}
                      className="hover:text-apple-green transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10">
            <div className="flex items-center justify-between mb-6">
              <span className="text-white/60">Total Amount</span>
              <span className="text-3xl font-bold text-apple-green">${totalAmount.toLocaleString()}</span>
            </div>
            <Button 
              onClick={handleAddToCart}
              disabled={Object.values(quantities).every(q => q === 0)}
              className="w-full h-16 text-lg font-bold"
            >
              <ShoppingBag className="mr-2 h-6 w-6" /> Add to Cart
            </Button>
            {selectedItems.length > 0 && (
              <Link href="/checkout" className="block text-center mt-4 text-apple-green font-bold hover:underline">
                Proceed to Checkout →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
