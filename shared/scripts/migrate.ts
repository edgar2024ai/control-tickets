import { db } from "../lib/firebase";
import { doc, setDoc, collection, addDoc } from "firebase/firestore";
import { Organizer } from "../types/user";
import { Event } from "../types/event";

const SEED_ORGANIZERS: Organizer[] = [
  {
    id: "org1",
    userId: "u1",
    organizationName: "Aurora Music Festival",
    description: "The premier music festival in Latin America, celebrating the intersection of nature and sound.",
    verified: true,
    totalEvents: 12,
    revenue: 450000,
    contactEmail: "contact@aurorafest.com",
    logoUrl: "https://api.dicebear.com/7.x/identicon/svg?seed=aurora",
    socials: { instagram: "https://instagram.com/aurorafest", twitter: "https://twitter.com/aurorafest" },
  },
  {
    id: "org2",
    userId: "u2",
    organizationName: "Nexus Tech Summit",
    description: "A global gathering for developers, designers, and visionaries. Exploring the future of AI and Web3.",
    verified: true,
    totalEvents: 45,
    revenue: 1200000,
    contactEmail: "info@nexus.com",
    logoUrl: "https://api.dicebear.com/7.x/identicon/svg?seed=nexus",
    socials: { instagram: "https://instagram.com/nexus", twitter: "https://twitter.com/nexus" },
  },
  {
    id: "org3",
    userId: "u3",
    organizationName: "Midnight Vibes Nightlife",
    description: "The ultimate destination for high-end nightlife and exclusive clubbing experiences.",
    verified: false,
    totalEvents: 8,
    revenue: 230000,
    contactEmail: "hello@midnightvibes.com",
    logoUrl: "https://api.dicebear.com/7.x/identicon/svg?seed=midnight",
    socials: { instagram: "https://instagram.com/midnightvibes", twitter: "https://twitter.com/midnightvibes" },
  },
  {
    id: "org4",
    userId: "u4",
    organizationName: "Urban Art Collective",
    description: "Showcasing contemporary street art and immersive installations from local creators.",
    verified: true,
    totalEvents: 24,
    revenue: 150000,
    contactEmail: "art@urbancollective.com",
    logoUrl: "https://api.dicebear.com/7.x/identicon/svg?seed=urban",
    socials: { instagram: "https://instagram.com/urbanart", twitter: "https://twitter.com/urbanart" },
  },
  {
    id: "org5",
    userId: "u5",
    organizationName: "EcoSphere Ventures",
    description: "A venture capital firm and community hub dedicated to sustainable tech and green energy.",
    verified: true,
    totalEvents: 3,
    revenue: 890000,
    contactEmail: "invest@ecosphere.com",
    logoUrl: "https://api.dicebear.com/7.x/identicon/svg?seed=ecosphere",
    socials: { instagram: "https://instagram.com/ecosphere", twitter: "https://twitter.com/ecosphere" },
  },
  {
    id: "org6",
    userId: "u6",
    organizationName: "Lumina Dance Academy",
    description: "Elevating the art of contemporary dance through rigorous training and artistic exploration.",
    verified: true,
    totalEvents: 15,
    revenue: 75000,
    contactEmail: "dance@lumina.com",
    logoUrl: "https://api.dicebear.com/7.x/identicon/svg?seed=lumina",
    socials: { instagram: "https://instagram.com/lumina", twitter: "https://twitter.com/lumina" },
  }
];

const SEED_USERS = [
  {
    id: "u1",
    name: "Elena Rodriguez",
    email: "elena@aurorafest.com",
    role: "organizer",
    createdAt: new Date().toISOString(),
    preferences: { notifications: true, theme: "dark", language: "es" },
  },
  {
    id: "u2",
    name: "Marcus Chen",
    email: "marcus@nexus.com",
    role: "organizer",
    createdAt: new Date().toISOString(),
    preferences: { notifications: true, theme: "dark", language: "en" },
  },
  {
    id: "u3",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "attendee",
    createdAt: new Date().toISOString(),
    preferences: { notifications: false, theme: "system", language: "en" },
  },
];

const SEED_EVENTS = [
  {
    id: "ev1",
    title: "Aurora Music Festival - Main Stage",
    description: "Experience the magic of the Aurora in the heart of the Andes. A three-day journey of immersive sound and visual art.",
    date: "2024-08-15",
    location: "Santiago, Chile",
    category: "Music",
    capacity: 5000,
    price: 150,
    bannerUrl: "https://images.unsplash.com/photo-1459749411103-19338028b888",
    organizerId: "org1"
  },
  {
    id: "ev2",
    title: "Nexus Tech Summit - AI Keynotes",
    description: "The ultimate gathering for developers and visionaries. Exploring the future of AI and decentralized systems.",
    date: "2024-09-10",
    location: "Austin, TX",
    category: "Tech",
    capacity: 2000,
    price: 300,
    bannerUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    organizerId: "org2"
  },
  {
    id: "ev3",
    title: "Midnight Vibes - Club Launch",
    description: "The ultimate destination for high-end nightlife and exclusive clubbing experiences in the heart of the city.",
    date: "2024-08-20",
    location: "Miami, FL",
    category: "Nightlife",
    capacity: 1000,
    price: 75,
    bannerUrl: "https://images.unsplash.com/photo-1514525253361-bb5b06196a8c",
    organizerId: "org3"
  },
  {
    id: "ev4",
    title: "Urban Art Expo - Gallery 1",
    description: "Showcasing contemporary street art and immersive installations from local creators and global icons.",
    date: "2024-09-05",
    location: "Paris, France",
    category: "Art",
    capacity: 3000,
    price: 200,
    bannerUrl: "https://images.unsplash.com/photo-1547826039-cf49145e3ba5",
    organizerId: "org4"
  },
  {
    id: "ev5",
    title: "Mountain Adventure Trek",
    description: "Join us for an unforgettable adventure in the mountains. Guided by experts, designed for explorers.",
    date: "2024-10-01",
    location: "Denver, CO",
    category: "Adventure",
    capacity: 500,
    price: 450,
    bannerUrl: "https://images.unsplash.com/photo-1464822759023-f9a500064060",
    organizerId: "org4"
  },
  {
    id: "ev6",
    title: "Cyberpunk Gaming Tourney",
    description: "Compete in the ultimate cyberpunk-themed gaming tournament. High stakes, high rewards.",
    date: "2024-09-15",
    location: "Berlin, Germany",
    category: "Tech",
    capacity: 1200,
    price: 120,
    bannerUrl: "https://images.unsplash.com/photo-1511512577040-70092270524b",
    organizerId: "org2"
  },
  {
    id: "ev7",
    title: "Tech Innovators Meetup",
    description: "A casual gathering for local tech enthusiasts to share ideas, demo projects, and network.",
    date: "2024-08-25",
    location: "London, UK",
    category: "Tech",
    capacity: 150,
    price: 0,
    bannerUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    organizerId: "org2"
  },
  {
    id: "ev8",
    title: "Late Night Jazz Session",
    description: "Smooth jazz and cocktails in a cozy underground venue. Intimate atmosphere for true lovers of the genre.",
    date: "2024-09-01",
    location: "New York, NY",
    category: "Music",
    capacity: 80,
    price: 50,
    bannerUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
    organizerId: "org1"
  },
  {
    id: "ev9",
    title: "Street Art Workshop",
    description: "Learn the basics of spray painting and stencil work from local street art legends.",
    date: "2024-08-30",
    location: "Barcelona, ES",
    category: "Art",
    capacity: 40,
    price: 60,
    bannerUrl: "https://images.unsplash.com/photo-1499739128105-115789ef488d",
    organizerId: "org4"
  },
  {
    id: "ev10",
    title: "Corporate Wellness Retreat",
    description: "Recharge and reconnect in a beautiful forest setting. A luxury wellness experience for high-performance teams.",
    date: "2024-10-15",
    location: "Bali, ID",
    category: "Conference",
    capacity: 100,
    price: 1200,
    bannerUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    organizerId: "org2"
  },
  {
    id: "ev11",
    title: "The Future of FinTech",
    description: "A deep dive into decentralized finance and the next generation of banking.",
    date: "2024-11-05",
    location: "Singapore",
    category: "Tech",
    capacity: 500,
    price: 250,
    bannerUrl: "https://images.unsplash.com/photo-1556742044-3c5258a1718b",
    organizerId: "org5"
  },
  {
    id: "ev12",
    title: "Sustainable Living Expo",
    description: "Join us for a day of discovering eco-friendly products and sustainable lifestyles.",
    date: "2024-09-20",
    location: "Amsterdam, NL",
    category: "Conference",
    capacity: 3000,
    price: 0,
    bannerUrl: "https://images.unsplash.com/photo-1476221630503-7c95f242453d",
    organizerId: "org5"
  },
  {
    id: "ev13",
    title: "Contemporary Dance Gala",
    description: "A showcase of the most innovative contemporary dance pieces of the year.",
    date: "2024-10-10",
    location: "Berlin, Germany",
    category: "Art",
    capacity: 400,
    price: 80,
    bannerUrl: "https://images.unsplash.com/photo-1508702070503-7c95f242453d",
    organizerId: "org6"
  },
  {
    id: "ev14",
    title: "Solar Energy Workshop",
    description: "Practical training for home solar installation and energy management.",
    date: "2024-11-12",
    location: "Melbourne, AU",
    category: "Adventure",
    capacity: 100,
    price: 300,
    bannerUrl: "https://images.unsplash.com/photo-15093913610503-7c95f242453d",
    organizerId: "org5"
  },
  {
    id: "ev15",
    title: "Metropolis Night Market",
    description: "A sprawling street market with food, crafts, and live performances.",
    date: "2024-08-28",
    location: "Bangkok, TH",
    category: "Nightlife",
    capacity: 10000,
    price: 0,
    bannerUrl: "https://images.unsplash.com/photo-1562830834-4f1080411c56",
    organizerId: "org3"
  }
];

async function migrate() {
  console.log("Starting migration...");

  // Migrate Users
  for (const user of SEED_USERS) {
    await setDoc(doc(db, "users", user.id), user);
    console.log(`Migrated user: ${user.id}`);
  }

  // Migrate Organizers
  for (const org of SEED_ORGANIZERS) {
    await setDoc(doc(db, "organizers", org.id), org);
    console.log(`Migrated organizer: ${org.id}`);
  }

  // Migrate Events
  for (const ev of SEED_EVENTS) {
    await addDoc(collection(db, "events"), ev);
    console.log(`Migrated event: ${ev.id}`);
  }

  console.log("Migration complete!");
}

migrate().catch(console.error);
