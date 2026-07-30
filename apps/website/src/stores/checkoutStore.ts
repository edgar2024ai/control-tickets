import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Ticket } from "@/shared/types";

export type PaymentMethod = "card" | "apple_pay" | "google_pay";

interface CartItem extends Ticket {
  quantity: number;
  totalPrice: number;
}

interface CheckoutState {
  step: "selection" | "details" | "payment" | "success";
  cart: CartItem[];
  attendeeInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  paymentMethod: PaymentMethod;
  totalAmount: number;
  isProcessing: boolean;
  
  setCart: (cart: CartItem[]) => void;
  setStep: (step: CheckoutState["step"]) => void;
  setAttendeeInfo: (info: any) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  calculateTotal: () => void;
  setError: (error: string | null) => void;
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set, get) => ({
      step: "selection",
      cart: [],
      attendeeInfo: {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      },
      paymentMethod: "card",
      totalAmount: 0,
      isProcessing: false,

      setCart: (cart) => set({ cart }),
      setStep: (step) => set({ step }),
      setAttendeeInfo: (info) => set({ attendeeInfo: info }),
      setPaymentMethod: (method) => set({ paymentMethod: method }),
      
      calculateTotal: () => {
        const { cart } = get();
        const total = cart.reduce((acc, item) => acc + item.totalPrice, 0);
        set({ totalAmount: total });
      },

      setError: (error) => set({ error }),
    }),
    {
      name: 'control-tickets-checkout',
    }
  )
);
