import * as z from "zod";
import { CreateEventData } from "@/shared/types/create-event";

export const createEventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  location: z.object({
    name: z.string().min(1, "Location name is required"),
    address: z.string().min(1, "Address is required"),
    city: z.string().min(1, "City is required"),
    country: z.string().min(1, "Country is required"),
  }),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  capacity: z.coerce.number().min(1, "Capacity must be at least 1"),
  ticketTypes: z.array(z.object({
    name: z.string().min(1, "Ticket name is required"),
    price: z.coerce.number().min(0, "Price must be a positive number"),
    capacity: z.coerce.number().min(1, "Ticket capacity must be at least 1"),
  })).min(1, "At least one ticket type is required"),
  heroImageUrl: z.string().url("Valid URL is required"),
  galleryImages: z.array(z.string()).min(1, "Add at least one gallery image"),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
