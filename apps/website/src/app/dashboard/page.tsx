import React, { useState, useEffect } from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Ticket, Calendar, MapPin, Search, Download, Share2, ShieldCheck, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TicketCard } from "@/shared/components/TicketCard";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { useAuthStore } from "@/shared/stores/authStore";
import { userService } from "@/shared/services/userService";
import { useRouter } from "next/navigation";
import { EmptyState } from "@/shared/components/EmptyState";

export default function AttendeeDashboard() {
  const { user } = useAuthStore();
  const [tickets, setTickets] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        // Simulación de tickets del usuario
        const mockTickets = [
          { id: "tk1", title: "Aurora Music Festival - Main Stage", date: "2024-08-15", location: "Santiago, Chile", price: 150, status: "active", eventId: "ev1" },
          { id: "tk2", title: "Nexus Tech Summit - AI Keynotes", date: "2024-09-10", location: "Austin, TX", price: 300, status: "active", eventId: "ev2" },
          { id: "tk3", title: "Midnight Vibes - Club Launch", date: "2024-08-20", location: "Miami, FL", price: 75, status: "used", eventId: "ev3" },
        ];
        setTickets(mockTickets);
        setFilteredTickets(mockTickets);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = tickets.filter(t => 
      t.title.toLowerCase().includes(term) || 
      t.location.toLowerCase().includes(term)
    );
    setFilteredTickets(filtered);
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-apple-green border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white/40">Cargando tu experiencia...</p>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-black text-white">
      <AuroraBackground />
      <div className="relative z-10 max-w-7xl mx-auto py-20 px-4">
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" className="text-white/60" onClick={() => router.push('/dashboard')}>
              <ArrowLeft className="h-4 w-4 mr-2" /> Atrás
            </Button>
            <span className="text-sm text-white/40">Bienvenido, {user?.name}</span>
          </div>
          <h1 className="text-5xl font-bold tracking-tighter mb-4">Mis Tickets</h1>
          <p className="text-white/60 text-xl">Gestiona tus accesos y revisa tus próximas experiencias.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="p-6 bg-white/5 backdrop-blur-xl border-white/10">
            <div className="flex justify-between items-start mb-4">
              <span className="text-white/40 text-sm">Total Tickets</span>
              <Ticket className="h-5 w-5 text-apple-green" />
            </div>
            <div className="text-4xl font-bold">{tickets.length}</div>
          </Card>
          <Card className="p-6 bg-white/5 backdrop-blur-xl border-white/10">
            <div className="flex justify-between items-start mb-4">
              <span className="text-white/40 text-sm">Eventos Activos</span>
              <Calendar className="h-5 w-5 text-apple-green" />
            </div>
            <div className="text-4xl font-bold">
              {tickets.filter(t => t.status === 'active').length}
            </div>
          </Card>
          <Card className="p-6 bg-white/5 backdrop-blur-xl border-white/10">
            <div className="flex justify-between items-start mb-4">
              <span className="text-white/40 text-sm">Gastos Totales</span>
              <ShieldCheck className="h-5 w-5 text-apple-green" />
            </div>
            <div className="text-4xl font-bold">
              ${tickets.reduce((acc, t) => acc + t.price, 0).toLocaleString()}
            </div>
          </Card>
        </div>

        <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <input
              type="text"
              placeholder="Buscar por evento, lugar o fecha..."
              className="w-full bg-neutral-900 border border-neutral-800 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-apple-green"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTickets.length > 0 ? (
            filteredTickets.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))
          ) : (
            <EmptyState 
              title="No hay tickets disponibles"
              description="Aún no has comprado tickets. ¡Explora nuestros eventos y asegura tu lugar en la próxima gran experiencia!"
              cta="Explorar Eventos"
              onCtaClick={() => router.push('/events')}
            />
          )}
        </div>
      </div>
    </div>
  );
}
