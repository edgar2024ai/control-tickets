import { Event } from "@/shared/types/events";
import { mockApi } from "@/shared/services/mockApi";

// We use localStorage to persist mock data across sessions
const STORAGE_KEY = "control_tickets_events";

export const eventService = {
  async getEvents(): Promise<Event[]> {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  async getEventById(id: string): Promise<Event | null> {
    const events = await this.getEvents();
    return events.find(e => e.id === id) || null;
  },

  async filterEvents(queryStr: string, category: string): Promise<Event[]> {
    let events = await this.getEvents();
    
    if (category !== "All") {
      events = events.filter(e => e.category === category);
    }

    if (queryStr) {
      const lowerQuery = queryStr.toLowerCase();
      events = events.filter(e => 
        e.title.toLowerCase().includes(lowerQuery) || 
        e.description.toLowerCase().includes(lowerQuery) ||
        e.location.city.toLowerCase().includes(lowerQuery) ||
        e.location.country.toLowerCase().includes(lowerQuery)
      );
    }

    return events;
  },

  async createEvent(data: Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Event> {
    const events = await this.getEvents();
    const newEvent: Event = {
      ...data,
      id: `ev_${Date.now()}`,
      status: 'published',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    events.push(newEvent);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    
    return newEvent;
  },
};
