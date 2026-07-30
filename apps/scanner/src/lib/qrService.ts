import { Ticket } from "@/shared/types";
import { localTicketService } from "@/shared/services/localTicketService";
import { ScanResult } from "@/shared/types";

/**
 * Service for validating QR payloads with Dynamic Time Windows.
 * In production, this would verify a cryptographic signature (HMAC/JWT).
 * For now, we validate the timestamp against a 30-second window.
 */
export const qrService = {
  validatePayload: async (payload: string): Promise<ScanResult> => {
    try {
      const parts = payload.split("_");
      if (parts.length < 4 || !parts[0] || !parts[1] || !parts[2] || !parts[3]) {
        return { success: false, message: "QR inválido. Formato incorrecto.", status: "invalid" };
      }

      const ticketId = parts[1];
      const timestamp = parseInt(parts[2]);
      const signature = parts[3];

      // 1. Check Time Window (Dynamic QR Logic)
      const now = Date.now();
      const thirtySeconds = 30 * 1000;
      
      // The timestamp in the QR must be within the last 30 seconds
      if (Math.abs(now - timestamp) > thirtySeconds) {
        return { success: false, message: "QR expirado o fuera de tiempo. Por favor refresca tu ticket.", status: "expired" };
      }

      // 2. Simple Mock Signature Validation
      // In production, this would be: HMAC_SHA256(ticketId + timestamp, secretKey)
      const mockSignature = btoa(`${ticketId}_${timestamp}`); 
      if (signature !== mockSignature) {
        return { success: false, message: "Firma de seguridad inválida.", status: "invalid" };
      }

      // 3. Database Check (Local / Offline)
      const ticket = await localTicketService.getTicketById(ticketId);

      if (!ticket) {
        return { success: false, message: "Ticket no encontrado en el sistema.", status: "invalid" };
      }

      if (ticket.status === "used") {
        return { success: false, message: "Este ticket ya ha sido utilizado anteriormente.", status: "already_used", ticketId };
      }

      if (ticket.status === "expired") {
        return { success: false, message: "Este ticket ha caducado.", status: "expired", ticketId };
      }

      return {
        success: true,
        message: "Ticket validado exitosamente",
        status: "valid",
        ticketId,
      };
    } catch (err) {
      return { success: false, message: "Error procesando el QR.", status: "invalid" };
    }
  },

  cacheLastValidation: (ticketId: string) => {
    localStorage.setItem("last_validated_ticket", ticketId);
  }
};
