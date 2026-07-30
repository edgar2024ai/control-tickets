import React from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Ticket, ShieldCheck, Calendar, MapPin, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { TicketDetails } from "@/shared/components/TicketDetails";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { useParams } from "next/navigation";

interface TicketDetailProps {
  params: { id: string };
}

export default function TicketDetailView({ params }: TicketDetailProps) {
  const [ticket, setTicket] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Mock fetching ticket details by ID
    const fetchTicket = async () => {
      setLoading(true);
      await new Promise(r => setTimeout(r, 800));
      setTicket({
        id: params.id === "tk1" ? "tk1" : params.id,
        title: "Aurora Music Festival - Main Stage",
        date: "2024-08-15",
        location: "Santiago, Chile",
        price: 150,
        status: "active",
        eventId: "ev1"
      });
      setLoading(false);
    };
    fetchTicket();
  }, [params.id]);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Loader2 className="h-10 w-10 text-apple-green animate-spin" />
    </div>
  );

  if (!ticket) return <div>Ticket not found.</div>;

  return (
    <div className="relative min-h-screen bg-black">
      <AuroraBackground />
      <div className="relative z-10 max-w-4xl mx-auto py-20 px-4">
        <Button 
          variant="ghost" 
          className="text-white/60 mb-8 hover:text-white"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
        </Button>
        <TicketDetails ticket={ticket} />
      </div>
    </div>
  );
}
