import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { LineItem, CustomerInfo } from "@/shared/types/checkout";

interface CheckoutState {
  selectedItems: LineItem[];
  customerInfo: CustomerInfo | null;
  setItems: (items: LineItem[]) => void;
  updateItem: (ticketId: string, quantity: number) => void;
  setCustomerInfo: (info: CustomerInfo) => void;
  clearCart: () => void;
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      selectedItems: [],
      customerInfo: null,

      setItems: (items) => set({ selectedItems: items }),
      
      updateItem: (ticketId, quantity) => set((state) => {
        const existingItem = state.selectedItems.find(i => i.ticketId === ticketId);
        if (existingItem) {
          if (quantity <= 0) {
            return { selectedItems: state.selectedItems.filter(i => i.ticketId !== ticketId) };
          }
          return { selectedItems: state.selectedItems.map(i => 
            i.ticketId === ticketId ? { ...i, quantity } : i
          )};
        } else if (quantity > 0) {
          return { selectedItems: [...state.selectedItems, { 
            ticketId, 
            name: "Ticket", // Will be updated from event data
            price: 0, 
            quantity 
          }] };
        }
        return { selectedItems: state.selectedItems };
      }),

      setCustomerInfo: (info) => set({ customerInfo: info }),
      
      clearCart: () => set({ selectedItems: [], customerInfo: null }),
    }),
    {
      name: 'checkout-storage',
      partialize: (state) => ({ selectedItems: state.selectedItems, customerInfo: state.customerInfo }),
    }
  )
);
