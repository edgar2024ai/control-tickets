import * as XLSX from "xlsx";
import { Ticket } from "@/shared/types";

/**
 * Utilidad para procesar archivos Excel y convertirlos en objetos Ticket.
 * Valida que los datos mínimos sean correctos antes de la carga.
 */
export const excelParser = {
  /**
   * Procesa un archivo de Excel o CSV y retorna una lista de tickets.
   * @param file El archivo File obtenido de la entrada del usuario.
   */
  async parseFile(file: File): Promise<Ticket[]> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const data = e.target?.result as ArrayBuffer;
          const workbook = XLSX.read(data, { type: "array" });
          
          // Obtenemos la primera hoja de trabajo
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          // Convertimos a JSON
          const rawData = XLSX.utils.sheet_to_json(firstSheet) as any[];

          const tickets: Ticket[] = [];

          rawData.forEach((row, index) => {
            // Validación mínima de datos para tickets
            if (row.id || row.ticketId) {
              tickets.push({
                id: String(row.id || row.ticketId),
                eventId: row.eventId || "",
                userId: row.userId || "system_upload",
                qrCode: row.qrCode || row.id || row.ticketId || "", // Si no hay QR, usamos el ID como fallback
                status: (row.status as any) || "confirmed",
                purchaseDate: row.purchaseDate ? new Date(row.purchaseDate) : new Date(),
                lastScannedAt: undefined,
              });
            } else {
              console.warn(`Fila ${index + 1} omitida por falta de ID.`);
            }
          });

          resolve(tickets);
        } catch (err) {
          reject(new Error("Error al procesar el archivo Excel. Asegúrate de que el formato sea correcto."));
        }
      };

      reader.onerror = () => reject(new Error("Error al leer el archivo."));
      reader.readAsArrayBuffer(file);
    });
  },
};