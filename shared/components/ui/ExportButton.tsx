import * as React from "react";
import { Button } from "./Button";
import { exportService } from "@/shared/services/exportService";

interface ExportButtonProps {
  data: any[];
  fileName: string;
  format?: "xlsx" | "csv";
}

export const ExportButton = ({ data, fileName, format = "xlsx" }: ExportButtonProps) => {
  const handleExport = async () => {
    try {
      let blob: Blob;
      if (format === "csv") {
        blob = await exportService.exportToCSV(data, fileName);
      } else {
        blob = await exportService.exportToXLSX(data, fileName);
      }
      
      await exportService.downloadFile(blob, fileName.split('.').pop() || "export");
    } catch (error) {
      console.error("Export failed:", error);
    }
  };

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={handleExport}
      className="hover:border-apple-green hover:text-apple-green transition-colors"
    >
      Export {format.toUpperCase()}
    </Button>
  );
};

export default ExportButton;