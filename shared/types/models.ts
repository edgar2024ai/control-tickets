{
  export interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    location: string;
    image: string;
    price: number;
    capacity: number;
    category: string;
    tag: string;
    status: "active" | "draft" | "sold_out";
    descriptionLong?: string;
  }

  export interface Organizer {
    id: string;
    name: string;
    email: string;
    role: "admin" | "organizer";
    events: string[];
  }

  export interface Ticket {
    id: string;
    eventId: string;
    holderName: string;
    holderEmail: string;
    purchaseDate: string;
    expiryDate: string;
    qrCode: string;
    status: "active" | "used" | "refunded";
    seatNumber?: string;
    gateNumber?: string;
  }

  export interface Transaction {
    id: string;
    ticketId: string;
    eventId: string;
    amount: number;
    paymentStatus: "pending" | "completed" | "failed";
    timestamp: string;
  }

  export const MOCK_EVENTS: Event[] = [
    { id: "1", title: "Aurora Festival", description: "A multi-day music experience under the northern lights.", date: "2026-12-15", location: "Reykjavík, Iceland", image: "https://images.unsplash.com/photo-1514525253361-bee87187405b?q=80&w=1000&auto=format&fit=crop", price: 120, capacity: 5000, category: "Music", tag: "Featured", status: "active", descriptionLong: "Join us for the most magical music festival of the year. Featuring international artists and local talent, all set against the backdrop of the dancing aurora." },
    { id: "2", title: "CyberTech Expo", description: "The future of technology and AI in one place.", date: "2026-09-20", location: "Berlin, Germany", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop", price: 45, capacity: 10000, category: "Tech", tag: "New", status: "active", descriptionLong: "Explore the latest in Artificial Intelligence, Robotics, and Cybersecurity. Networking opportunities for developers and enthusiasts." },
    { id: "3", title: "Midnight Jazz Club", description: "Intimate jazz sessions in the heart of the city.", date: "2026-08-12", location: "New York, USA", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1000&auto=format&fit=crop", price: 30, capacity: 150, category: "Nightlife", tag: "", status: "active", descriptionLong: "Experience the soulful sounds of live jazz in a cozy, dimly lit underground club. Perfect for a romantic evening." },
    { id: "4", title: "Green Earth Summit", description: "Global meeting for climate action and sustainability.", date: "2026-11-05", location: "Paris, France", image: "https://images.unsplash.com/photo-1470234407599-c84230294f6f?q=80&w=1000&auto=format&fit=crop", price: 0, capacity: 1000, category: "Conference", tag: "Free", status: "active", descriptionLong: "Join global leaders and activists to discuss the future of our planet and concrete actions for sustainability." },
    { id: "5", title: "Neon Nights Art", description: "Digital art and light installation exhibition.", date: "2026-07-30", location: "Tokyo, Japan", image: "https://images.unsplash.com/photo-1550684817-21633560381d?q=80&w=1000&auto=format&fit=crop", price: 25, capacity: 800, category: "Art", tag: "Limited", status: "active", descriptionLong: "Experience a fusion of technology and tradition with immersive neon installations and interactive digital sculptures." },
    { id: "6", title: "Summit Peak Hike", description: "Guided guided trek to the highest point in the valley.", date: "2026-06-10", location: "Swiss Alps", image: "https://images.unsplash.com/photo-1464822759-c84230294f6f?q=80&w=1000&auto=format&fit=crop", price: 85, capacity: 50, category: "Adventure", tag: "Sold Out", status: "sold_out", descriptionLong: "A challenging and rewarding guided hike led by professional mountain guides. Includes all equipment and a gourmet lunch." },
  ];

  export const MOCK_ORGANIZERS: Organizer[] = [
    { id: "org-1", name: "Global Events Co", email: "contact@global.com", role: "organizer", events: ["1", "2"] },
    { id: "org-2", name: "Art Collective", email: "art@collective.io", role: "organizer", events: ["5"] },
  ];
}
