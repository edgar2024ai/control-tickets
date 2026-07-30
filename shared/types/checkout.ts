export interface LineItem {
  ticketId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address: string;
}

export interface Order {
  id: string;
  eventId: string;
  items: LineItem[];
  totalAmount: number;
  customerInfo: CustomerInfo;
  status: "pending" | "completed" | "failed";
  timestamp: string;
}
