export type UserRole = "admin" | "organizer" | "attendee";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
  preferences: {
    notifications: boolean;
    theme: "dark" | "light" | "system";
    language: string;
  };
}

export interface Organizer {
  id: string;
  userId: string;
  organizationName: string;
  logoUrl?: string;
  description: string;
  verified: boolean;
  totalEvents: number;
  revenue: number;
  contactEmail: string;
  website?: string;
  socials?: {
    instagram?: string;
    twitter?: string;
  };
}
