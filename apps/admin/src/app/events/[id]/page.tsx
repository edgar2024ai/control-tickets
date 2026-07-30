import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { motion, AnimatePresence } from "framer-motion";
import { Save, X, Calendar, MapPin, Ticket, ChevronRight } from "lucide-react";
import { eventService } from "@/shared/services/eventService";
import { CreateEventInput } from "@/types/create-event";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createEventSchema } from "@/types/create-event";

export default function EditEventPage() {
  const params = useParams();
  const [eventData, setEventData] = useState<CreateEventInput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<CreateEventInput>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {}
  });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const data = await eventService.getEventById(params.id as string);
        if (data) {
          // Map event data to form inputs
          setEventData({
            title: data.title,
            category: data.category,
            description: data.description,
            location: {
              name: data.location.name,
              address: data.location.address,
              city: data.location.city,
              country: data.location.country
            },
            startDate: data.startDate,
            endDate: data.endDate,
            capacity: data.capacity,
            ticketTypes: data.ticketTypes,
            heroImageUrl: data.images.hero,
            galleryImages: data.images.gallery
          });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvent();
  }, [params.id]);

  const onSubmit = async (data: CreateEventInput) => {
    setIsSaving(true);
    try {
      // In a real app, we'd call an update API
      await eventService.updateEvent(params.id as string, data);
      setSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black">
        <AuroraBackground />
        <div className="max-w-4xl mx-auto py-20 px-8">
          <div className="h-96 w-full bg-white/5 animate-pulse rounded-[3rem]" />
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <AuroraBackground />
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full p-12 text-center bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-xl"
        >
          <div className="w-20 h-20 bg-apple-green/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="h-12 w-12 text-apple-green" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Event Updated!</h1>
          <p className="text-white/60 mb-10">The event details have been successfully updated.</p>
          <Button className="w-full bg-white text-black hover:bg-white/90" onClick={() => window.location.href = '/events'}>
            Return to Events
          </Button>
        </motion.div>
      </div>
    );
  }

  if (!eventData) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <p>Event not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <AuroraBackground />
      
      <div className="relative z-10 max-w-4xl mx-auto py-12 px-8">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tighter mb-2">Edit Event</h1>
          <p className="text-white/50">Update your event details and ticket configurations.</p>
        </div>

        <Card className="p-10 border-white/10 bg-white/5 backdrop-blur-xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Event Title</label>
                <input 
                  {...register("title")}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-apple-green/50 outline-none"
                />
                {errors.title && <p className="text-red-500 text-xs">{errors.title.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Category</label>
                <input 
                  {...register("category")}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-apple-green/50 outline-none"
                />
                {errors.category && <p className="text-red-500 text-xs">{errors.category.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Description</label>
              <textarea 
                {...register("description")}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-apple-green/50 outline-none h-32"
              />
              {errors.description && <p className="text-red-500 text-xs">{errors.description.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Start Date</label>
                <input 
                  type="date"
                  {...register("startDate")}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-apple-green/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">End Date</label>
                <input 
                  type="date"
                  {...register("endDate")}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-apple-green/50 outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Hero Image URL</label>
              <input 
                {...register("heroImageUrl")}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-apple-green/50 outline-none"
              />
              {errors.heroImageUrl && <p className="text-red-500 text-xs">{errors.heroImageUrl.message}</p>}
            </div>

            <div className="pt-8 border-t border-white/10">
              <h3 className="text-xl font-bold mb-6">Ticket Configuration</h3>
              <div className="space-y-4">
                {eventData.ticketTypes.map((type, idx) => (
                  <div key={type.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-bold">{type.name}</span>
                      <span className="text-apple-green font-bold">${type.price.toFixed(2)}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input 
                        className="bg-white/5 border border-white/10 rounded-xl p-2 text-sm"
                        placeholder="Description"
                        defaultValue={type.description}
                      />
                      <input 
                        type="number"
                        className="bg-white/5 border border-white/10 rounded-xl p-2 text-sm"
                        defaultValue={type.capacity}
                        placeholder="Capacity"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-8">
              <Button 
                variant="ghost" 
                className="text-white/40"
                onClick={() => window.location.href = '/events'}
              >
                <X className="mr-2 h-4 w-4" /> Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-apple-green text-black hover:bg-apple-green/90 px-8 h-14 rounded-2xl text-lg font-bold"
                disabled={isSaving}
              >
                {isSaving ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : <Save className="mr-2 h-5 w-5" />}
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
