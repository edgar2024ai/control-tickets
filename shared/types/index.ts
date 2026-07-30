
export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  image: string;
  price: number;
  capacity: number;
  ticketTypes?: {
    name: string;
    price: number;
    capacity: number;
  }[];
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  qrCode: string; // El payload único del ticket (ej. ID encriptado + Timestamp)
  status: "pending" | "confirmed" | "used" | "expired";
  purchaseDate: Date;
  lastScannedAt?: string;
}

export type ScanResult = {
  success: boolean;
  message: string;
  status: "valid" | "already_used" | "expired" | "invalid";
  ticketId?: string;
};

export interface Organizer {
  id: string;
  name: string;
  email: string;
  bio: string;
  events: string[];
}
}
