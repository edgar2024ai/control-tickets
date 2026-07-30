
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { MOCK_EVENTS } from "@/shared/constants/events";
import { Calendar, MapPin } from "lucide-react";
import Link from "next/link";

export const EventCard = ({ event }: { event: typeof MOCK_EVENTS[0] }) => {
  return (
    <Card className="group cursor-pointer overflow-hidden">
      <div className="relative h-64 w-full overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {event.tag && (
          <span className="absolute top-4 left-4 bg-primary text-black px-3 py-1 rounded-full text-xs font-bold">
            {event.tag}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <p className="text-sm opacity-80">{event.category}</p>
          <h3 className="text-xl font-bold">{event.title}</h3>
        </div>
      </div>
      <div className="pt-4">
        <div className="flex items-center gap-4 text-sm text-muted mb-4">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            {event.date}
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={14} />
            {event.location}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">{event.price === 0 ? "FREE" : `$${event.price}`}</span>
          <Link href={`/events/${event.id}`}>
            <Button variant="primary" size="sm">Details</Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
}
