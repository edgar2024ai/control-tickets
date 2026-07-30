import React from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Ticket, ShieldCheck, ArrowLeft, QRCode } from "lucide-react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";

export default function TicketPage() {
  const params = useParams();
  const ticketId = params.id as string;

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12">
          <Link href="/events" className="flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="h-5 w-5" /> Back to Tickets
          </Link>
          <h1 className="text-5xl font-bold tracking-tighter mb-2">Your Ticket</h1>
          <p className="text-muted">Show this QR code at the entrance of the event.</p>
        </div>

        <div className="space-y-8">
          <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-white/40 text-sm">Ticket ID</p>
                <p className="text-xl font-bold font-mono">{ticketId}</p>
              </div>
              <div className="bg-apple-green/20 p-3 rounded-2xl">
                <Ticket className="h-6 w-6 text-apple-green" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-white/40">Event</span>
                <span className="font-bold">Aurora Music Festival</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Date</span>
                <span className="font-bold">August 15, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Status</span>
                <span className="text-apple-green font-bold">Active</span>
              </div>
            </div>
          </Card>

          <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">Your QR Code</h3>
              <Button variant="ghost" className="text-xs">Download PDF</Button>
            </div>
            <div className="aspect-square bg-white rounded-3xl flex items-center justify-center p-8">
              <QRCode className="h-64 w-64 text-black" />
            </div>
          </Card>

          <div className="bg-apple-green/10 border border-apple-green/20 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-4">Entry Instructions</h3>
            <ul className="space-y-3 text-white/80 text-sm">
              <li>• Please arrive at least 30 minutes before the event starts.</li>
              <li>• Have your QR code ready on your mobile device.</li>
              <li>• Valid ID may be required at the gate.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from "next/link";
