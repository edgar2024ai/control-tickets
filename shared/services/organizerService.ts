import { User } from "@/shared/types/user";

export type OrganizerStatus = 'PENDING' | 'VERIFIED' | 'REJECTED';

export interface Organizer {
  id: string;
  userId: string;
  organizationName: string;
  description: string;
  status: OrganizerStatus;
  totalEvents: number;
  revenue: number;
  contactEmail: string;
  logoUrl: string;
  socials: {
    instagram: string;
    twitter: string;
  };
}

export const organizerService = {
  async getOrganizers(): Promise<Organizer[]> {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem("organizers");
    return data ? JSON.parse(data) : [
      {
        id: "org1",
        userId: "u1",
        organizationName: "Aurora Music Festival",
        description: "The premier music festival in Latin America, celebrating the intersection of nature and sound.",
        status: "VERIFIED" as const,
        totalEvents: 12,
        revenue: 450000,
        contactEmail: "contact@aurorafest.com",
        logoUrl: "https://api.dicebear.com/7.x/identicon/svg?seed=aurora",
        socials: { instagram: "https://instagram.com/aurorafest", twitter: "https://twitter.com/aurorafest" },
      }
    ];
  },

  async createOrganizer(org: Omit<Organizer, "id" | "totalEvents" | "revenue" | "status">): Promise<Organizer> {
    const organizers = await this.getOrganizers();
    const newOrg: Organizer = {
      ...org,
      status: "PENDING" as const,
      id: `org_${Date.now()}`,
      totalEvents: 0,
      revenue: 0,
    };
    organizers.push(newOrg);
    localStorage.setItem("organizers", JSON.stringify(organizers));
    return newOrg;
  },

  async updateOrganizer(orgId: string, updates: Partial<Organizer>): Promise<Organizer> {
    const organizers = await this.getOrganizers();
    const index = organizers.findIndex(o => o.id === orgId);
    if (index !== -1) {
      organizers[index] = { ...organizers[index], ...updates };
      localStorage.setItem("organizers", JSON.stringify(organizers));
    }
    return organizers[index];
  },

  async updateOrganizerStatus(orgId: string, status: OrganizerStatus): Promise<Organizer> {
    const organizers = await this.getOrganizers();
    const index = organizers.findIndex(o => o.id === orgId);
    if (index !== -1) {
      organizers[index].status = status;
      localStorage.setItem("organizers", JSON.stringify(organizers));
      return organizers[index];
    }
    throw new Error("Organizer not found");
  },

  async deleteOrganizer(orgId: string): Promise<void> {
    const organizers = await this.getOrganizers();
    const filtered = organizers.filter(o => o.id !== orgId);
    localStorage.setItem("organizers", JSON.stringify(filtered));
  },
};
