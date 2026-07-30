export type TicketType = {
  id: string;
  eventId: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  sold: number;
  color: string;
  type: 'vip' | 'general' | 'early_bird' | 'custom';
  metadata?: Record<string, string>; // Para campos personalizados
};

export type Event = {
  id: string;
  title: string;
  description: string;
  location: {
    name: string;
    address: string;
    city: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  startDate: Date;
  endDate: Date;
  category: string;
  images: {
    hero: string;
    cover: string;
    gallery: string[];
  };
  ticketTypes: TicketType[];
  status: 'draft' | 'published' | 'completed' | 'cancelled';
  organizerId: string;
  createdAt: Date;
  updatedAt: Date;
};
