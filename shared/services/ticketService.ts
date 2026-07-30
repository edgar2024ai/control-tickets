import { Ticket } from "@/shared/types";

/**
 * Service encargado de la lógica de generación de tickets.
 * Preparado para integrarse con librerías de generación de PDF (como jsPDF) 
 * o servicios de generación de imágenes en el futuro.
 */
export const ticketService = {
  /**
   * Genera un objeto de ticket completo basado en la información de la compra.
   */
  generateTicketData(purchaseData: any): Ticket {
    const { eventId, userId, qrCode, status, purchaseDate } = purchaseData;
    
    return {
      id: `tkt_${Math.random().toString(36).substr(2, 9)}`,
      eventId,
      holderName: purchaseData.attendee.firstName + " " + purchaseData.attendee.lastName,
      holderEmail: purchaseData.attendee.email,
      purchaseDate: purchaseDate.toISOString(),
      expiryDate: new Date(purchaseDate.getTime() + 86400000).toISOString(), // Válido por 24h desde compra
      qrCode,
      status,
      seatNumber: Math.floor(Math.random() * 1000),
      gateNumber: Math.floor(Math.random() * 10) + 1,
    };
  },

  /**
   * Simula la descarga de un ticket en formato PDF/Imagen.
   * Por ahora, genera un archivo JSON descargable para validar el flujo.
   */
  downloadTicket(ticket: Ticket) {
    const dataStr = JSON.stringify(ticket, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `Ticket_${ticket.id}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log(`Ticket ${ticket.id} downloaded successfully.`);
  }
};
