import { Ticket } from "@/shared/types";

/**
 * Servicio para gestionar el almacenamiento de tickets en IndexedDB.
 * Permite que el scanner funcione offline verificando los tickets guardados localmente.
 */
export const localTicketService = {
  /**
   * Inicializa la base de datos local.
   */
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("ControlTicketsDB", 1);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBDatabase) || indexedDB.db;
        if (!db.objectStoreNames.contains("tickets")) {
          // Usamos el ID del ticket como llave primaria
          db.createObjectStore("tickets", { keyPath: "id" });
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(new Error("Failed to open IndexedDB"));
    });
  },

  /**
   * Guarda un lote de tickets en la base de datos local.
   * @param tickets Lista de objetos Ticket
   */
  async saveTickets(tickets: Ticket[]): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction("tickets", "readwrite");
      const store = (transaction as IDBTransaction).objectStore("tickets");

      tickets.forEach((ticket) => {
        store.put(ticket);
      });

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(new Error("Failed to save tickets to local storage"));
    });
  },

  /**
   * Busca un ticket en la base de datos local por su ID.
   * @param id ID del ticket a buscar
   */
  async getTicketById(id: string): Promise<Ticket | null> {
    const db = await this.init();
    return new Promise((resolve) => {
      const transaction = db.transaction("tickets", "readonly");
      const store = (transaction as IDBTransaction).objectStore("tickets");
      const request = store.get(id);

      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => resolve(null);
    });
  },

  /**
   * Actualiza el estado de un ticket en la base de datos local.
   * @param id ID del ticket
   * @param updates Objeto con los campos a actualizar (ej. { status: 'used' })
   */
  async updateTicketStatus(id: string, updates: Partial<Ticket>): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction("tickets", "readwrite");
      const store = (transaction as IDBTransaction).objectStore("tickets");
      
      const request = store.get(id);
      request.onsuccess = () => {
        const currentTicket = request.result as Ticket;
        if (currentTicket) {
          const updatedTicket = { ...currentTicket, ...updates };
          store.put(updatedTicket);
          resolve();
        } else {
          reject(new Error("Ticket no encontrado"));
        }
      };

      transaction.onerror = () => reject(new Error("Error al actualizar el ticket"));
    });
  },

  /**
   * Borra todos los tickets locales (ej. para resetear el scanner).
   */
  async clearTickets(): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction("tickets", "readwrite");
      const store = (transaction as IDBTransaction).objectStore("tickets");
      store.clear();

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(new Error("Failed to clear local tickets"));
    });
  },
};