import { ScanRecord } from "@/shared/types/scans";

class OfflineService {
  private storageKey = "control_tickets_scans";

  /**
   * Guarda un escaneo en el almacenamiento local.
   */
  async saveScan(scan: ScanRecord) {
    const scans = await this.getScans();
    scans.push(scan);
    localStorage.setItem(this.storageKey, JSON.stringify(scans));
  }

  /**
   * Obtiene todos los escaneos guardados localmente.
   */
  async getScans(): Promise<ScanRecord[]> {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  /**
   * Limpia el historial local.
   */
  async clearScans() {
    localStorage.removeItem(this.storageKey);
  }
}

export const offlineService = new OfflineService();
