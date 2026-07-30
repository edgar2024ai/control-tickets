import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Event } from "@/shared/types/events";

export interface CartItem extends Event {
  quantity: number;
  selectedTicket: any;
}

interface CartState {
  items: CartItem[];
  totalAmount: number;
  addItem: (event: Event, ticket: any) => void;
  removeItem: (eventId: string, ticketId: string) => void;
  clearCart: () => void;
  updateQuantity: (eventId: string, ticketId: string, quantity: number) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalAmount: 0,
      
      addItem: (event, ticket) => {
        const { items } = get();
        const existingIndex = items.findIndex(item => item.id === event.id && item.selectedTicket.id === ticket.id);
        
        if (existingIndex > -1) {
          const newItems = [...items];
          newItems[existingIndex].quantity += 1;
          set({ items: newItems });
        } else {
          const newItem: CartItem = {
            ...event,
            quantity: 1,
            selectedTicket: ticket,
          };
          set({ items: [...items, newItem] });
        }
      },

      removeItem: (eventId, ticketId) => {
        const { items } = get();
        const newItems = items.filter(item => !(item.id === eventId && item.selectedTicket.id === ticketId));
        set({ items: newItems });
      },

      updateQuantity: (eventId, ticketId, quantity) => {
        const { items } = get();
        const newItems = items.map(item => {
          if (item.id === eventId && item.selectedTicket.id === ticketId) {
            return { ...item, quantity: Math.max(1, quantity) };
          }
          return item;
        });
        set({ items: newItems });
      },

      clearCart: () => set({ items: [], totalAmount: 0 }),
    }),
    {
      name: 'control-tickets-cart',
    }
  )
);

// Selector for total amount
export const useCartTotal = () => {
  const items = useCartStore((state) => state.items);
  return items.reduce((acc, item) => acc + (item.selectedTicket.price * item.quantity), 0);
};
