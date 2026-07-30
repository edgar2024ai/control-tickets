import * as XLSX from 'xlsx';

export const exportService = {
  async exportToXLSX(data: any[], fileName: string): Promise<Blob> {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
    
    // Generate buffer
    const buffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });
    
    return new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
  },

  async exportToCSV(data: any[], fileName: string): Promise<Blob> {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const csv = XLSX.utils.sheet_to_csv(worksheet);
    
    return new Blob([csv], {
      type: 'text/csv',
    });
  },

  async downloadFile(blob: Blob, fileName: string) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  },
};
