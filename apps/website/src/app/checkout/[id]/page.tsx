
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Input } from "@/shared/components/ui/Input";
import { MOCK_EVENTS } from "@/shared/constants/events";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage({ params }: { params: { id: string } }) {
  const event = MOCK_EVENTS.find(e => e.id === params.id);
  
  if (!event) return <div className="p-20 text-white">Event not found.</div>;

  // Mocking selected tickets for now
  const selectedTickets = [
    { id: "t1", type: "General Admission", quantity: 2, price: 120.00 },
    { id: "t2", type: "VIP Experience", quantity: 1, price: 250.00 },
  ];

  const total = selectedTickets.reduce((acc, t) => acc + (t.price * t.quantity), 0);

  return (
    <div className="min-h-screen bg-background text-white pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href={`/events/${event.id}`} className="flex items-center gap-2 text-muted hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back to Event Details
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h1 className="text-4xl font-bold">Review Order</h1>
            <p className="text-muted">Double check your order details before finalizing your purchase.</p>
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold">Selected Tickets</h3>
              {selectedTickets.map((ticket) => (
                <div key={ticket.id} className="flex justify-between items-center p-4 border border-white/10 rounded-2xl bg-white/5">
                  <div className="flex flex-col">
                    <p className="font-bold">{ticket.type}</p>
                    <p className="text-sm text-muted">Qty: {ticket.quantity}</p>
                  </div>
                  <span className="font-bold">${ticket.price * ticket.quantity}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10">
              <div className="flex justify-between text-2xl font-bold mb-8">
                <span className="text-muted">Total Amount</span>
                <span className="text-primary">${total.toLocaleString()}</span>
              </div>

              <div className="space-y-4">
                <Input label="Full Name" placeholder="John Doe" />
                <Input label="Email Address" placeholder="john@example.com" />
                <Input label="Payment Method" placeholder="Card details (Simulation)" />
                <Button className="w-full py-6 text-lg mt-4" onClick={(e) => e.preventDefault()}>
                  Confirm & Pay Now
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <Card className="p-0 overflow-hidden">
              <img src={event.image} alt={event.title} className="w-full h-auto object-cover" />
            </Card>
            <div className="bg-white/5 p-6 rounded-[2rem] border border-white/10">
              <h3 className="text-lg font-bold mb-4">Event Summary</h3>
              <p className="text-muted text-sm mb-2">{event.title}</p>
              <p className="text-muted text-sm">{event.location}</p>
              <p className="text-muted text-sm">{event.date}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
}
