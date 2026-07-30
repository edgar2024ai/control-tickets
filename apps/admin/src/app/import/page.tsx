import React from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Download, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { FileImporter } from "./components/FileImporter";

export default function ImportExportPage() {
  return (
    <div className="max-w-5xl mx-auto py-20 px-8">
      <div className="mb-12">
        <h1 className="text-5xl font-bold tracking-tighter mb-4">Data Management</h1>
        <p className="text-white/60 text-xl">Import and export your ticket data seamlessly with our secure tools.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <Card className="p-12 border-white/10 bg-white/5 backdrop-blur-xl border-dashed border-2">
          <div className="flex flex-col items-center justify-center h-full py-10">
            <div className="w-16 h-16 bg-apple-green/10 rounded-full flex items-center justify-center mb-6">
              <img src="https://cdn-icons-png.flaticon.com/512/2991/2991025.png" alt="" className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Import Tickets</h3>
            <p className="text-white/40 text-center mb-8">Drag and drop CSV or Excel files to bulk upload your tickets.</p>
            <FileImporter />
          </div>
        </Card>

        <Card className="p-12 border-white/10 bg-white/5 backdrop-blur-xl border-dashed border-2">
          <div className="flex flex-col items-center justify-center h-full py-10">
            <div className="w-16 h-16 bg-apple-green/10 rounded-full flex items-center justify-center mb-6">
              <Download className="h-8 w-8 text-apple-green" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Export Data</h3>
            <p className="text-white/40 text-center mb-8">Download your sales, attendance, and revenue reports in CSV or XLSX.</p>
            <div className="flex gap-4 w-full">
              <Button className="flex-1">Export CSV</Button>
              <Button className="flex-1">Export XLSX</Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-16">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <h3 className="text-xl font-bold mb-6">Recent Operations</h3>
          <div className="space-y-4">
            {[
              { action: "Bulk Upload - Aurora_Tickets.csv", status: "success", time: "2 mins ago" },
              { action: "Export Sales Report - Q3", status: "success", time: "1 hour ago" },
              { action: "Bulk Upload - Nexus_Tickets.xlsx", status: "error", time: "3 hours ago" },
            ].map((op, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-4">
                  {op.status === "success" ? <CheckCircle className="h-5 w-5 text-apple-green" /> : <AlertCircle className="h-5 w-5 text-red-500" />}
                  <div>
                    <p className="font-medium">{op.action}</p>
                    <p className="text-xs text-white/40">{op.time}</p>
                  </div>
                </div>
                <span className="text-xs text-white/30">ID: #{Math.random().toString(36).substr(2, 9)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
