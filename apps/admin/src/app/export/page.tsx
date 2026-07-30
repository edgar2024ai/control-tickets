import React, { useState } from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Download, FileSpreadsheet, Info } from "lucide-react";
import { MOCK_EVENTS } from "@/shared/types/models";
import * as XLSX from "xlsx";

export default function ExportPage() {
  const [exportType, setExportType] = useState("events");

  const handleExport = () => {
    const data = MOCK_EVENTS; // In a real app, this would come from a service call
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
    
    // Generate CSV as well
    const csvData = JSON.stringify(data);
    const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `export-${exportType}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // For XLSX
    const wb_xlsx = XLSX.write(workbook, { bookType: "xlsx", type: "blob" });
    const url_xlsx = URL.createObjectURL(wb_xlsx);
    const link_xlsx = document.createElement("a");
    link_xlsx.href = url_xlsx;
    link_xlsx.setAttribute("download", `export-${exportType}.xlsx`);
    document.body.appendChild(link_xlsx);
    link_xlsx.click();
    document.body.removeChild(link_xlsx);
    
    alert("Export started!");
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <Card title="Data Export" description="Download your data in CSV, XLS, or XLSX formats.">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => setExportType("events")}
              className={cn(
                "p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-left",
                exportType === "events" && "border-apple-green bg-apple-green/5"
              )}
            >
              <FileSpreadsheet className="mb-3 text-apple-green" />
              <h4 className="font-bold text-white">Events</h4>
              <p className="text-sm text-white/60">Export all registered events with ticket details.</p>
            </button>

            <button 
              onClick={() => setExportType("tickets")}
              className={cn(
                "p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-left",
                exportType === "tickets" && "border-apple-green bg-apple-green/5"
              )}
            >
              <FileSpreadsheet className="mb-3 text-apple-green" />
              <h4 className="font-bold text-white">Tickets</h4>
              <p className="text-sm text-white/60">Export all ticket sales and revenue.</p>
            </button>

            <button 
              onClick={() => setExportType("organizers")}
              className={cn(
                "p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-left",
                exportType === "organizers" && "border-apple-green bg-apple-green/5"
              )}
            >
              <FileSpreadsheet className="mb-3 text-apple-green" />
              <h4 className="font-bold text-white">Organizers</h4>
              <p className="text-sm text-white/60">Export your list of organizers and their status.</p>
            </button>
          </div>

          <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/10">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-full">
                <Download className="text-apple-green" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Export {exportType}</h4>
                <p className="text-sm text-white/60">Download the latest data for your records.</p>
              </div>
            </div>
            <Button onClick={handleExport}>
              Download Data
            </Button>
          </div>

          <div className="flex items-center gap-2 text-white/40 text-sm">
            <Info className="h-4 w-4" />
            <p>Data is exported in .xlsx format by default. CSV format is also available upon request.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
