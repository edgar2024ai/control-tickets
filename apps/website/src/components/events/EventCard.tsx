import React from "react";
import Link from "next/link";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { motion } from "framer-motion";
import { Event } from "@/shared/types/events";

export const EventCard = ({ event }: { event: Event }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/events/${event.id}`}>
        <Card className="group overflow-hidden border-white/10 bg-white/5 backdrop-blur-xl hover:border-apple-green/50 transition-all duration-500">
          <div className="relative h-64 overflow-hidden">
            <img 
              src={event.images.hero} 
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full bg-apple-green text-black text-[10px] font-bold uppercase tracking-widest">
                {event.category}
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white/90 text-sm font-medium">
                <Calendar className="h-4 w-4 text-apple-green" />
                {new Date(event.startDate).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-2 text-white/90 text-sm font-medium">
                <MapPin className="h-4 w-4 text-apple-green" />
                {event.location.city}
              </div>
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2 group-hover:text-apple-green transition-colors">
              {event.title}
            </h3>
            <p className="text-white/60 text-sm line-clamp-2 mb-6">
              {event.description}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-apple-green font-bold">
                <Ticket className="h-4 w-4" />
                {event.ticketTypes[0].price.toFixed(2)}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-xs">Ver detalles</span>
                <ArrowRight className="h-4 w-4 text-white/40 group-hover:text-apple-green transition-colors" />
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};
