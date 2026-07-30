import { Ticket } from "@/shared/types";

export const qrService = {
  /**
   * Genera el payload para el código QR.
   * En producción, esto incluiría una firma digital para evitar manipulaciones.
   */
  generateQrPayload(ticketId: string): string {
    // Ejemplo de payload: "TKT_ID|TIMESTAMP_SIGNATURE"
    const timestamp = Date.now();
    return `TKT_${ticketId}_${timestamp}`;
  },

  /**
   * Valida el payload del QR recibido en el escáner.
   * Esta lógica debe ser verificada contra la base de datos real.
   */
  validatePayload(payload: string): ScanResult {
    const parts = payload.split("_");
    if (parts.length < 3 || parts[0] !== "TKT") {
      return { success: false, message: "Formato de código QR inválido.", status: "invalid" };
    }

    const ticketId = parts[1];
    
    // Simulación de validación de base de datos
    const mockTickets: Ticket[] = [
      {
        id: "tk1",
        eventId: "ev1",
        userId: "u1",
        qrCode: `TKT_tk1_${Date.now()}`,
        status: "confirmed",
        purchaseDate: new Date(),
      },
      {
        id: "tk2",
        eventId: "ev2",
        userId: "u2",
        qrCode: `TKT_tk2_${Date.now()}`,
        status: "used",
        purchaseDate: new Date(),
      }
    ];

    const ticket = mockTickets.find(t => t.id === ticketId);

    if (!ticket) {
      return { success: false, message: "Ticket no encontrado en el sistema.", status: "invalid" };
    }

    if (ticket.status === "used") {
      return { success: false, message: "Este ticket ya ha sido utilizado anteriormente.", status: "already_used", ticketId };
    }

    if (ticket.status === "expired") {
      return { success: false, message: "Este ticket ha caducado.", status: "expired", ticketId };
    }

    return { success: true, message: "Validación exitosa", status: "valid", ticketId };
  },
};
