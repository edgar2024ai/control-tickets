{
  export interface ScanRecord {
    id: string;
    ticketId: string;
    timestamp: string;
    status: "success" | "failed";
    error?: string;
  }
}
