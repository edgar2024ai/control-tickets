import React, { useState, useEffect } from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { WifiOff, History, RefreshCcw, AlertCircle, CheckCircle, Upload, Loader2, FileSpreadsheet } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CameraView } from "./CameraView";
import { qrService } from "@/lib/qrService";
import { ScanRecord } from "@/shared/types/scans";
import { useAuthStore } from "@/shared/stores/authStore";
import { localTicketService } from "@/shared/services/localTicketService";
import { excelParser } from "@/shared/utils/excelParser";

export default function ScannerPage() {
  const { user } = useAuthStore();
  const [scannedData, setScannedData] = useState<string | null>(null);
  const [validationResult, setValidationResult] = useState<{success: boolean, message: string} | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scanHistory, setScanHistory] = useState<ScanRecord[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [lastScanTime, setLastScanTime] = useState(0);
  
  // Estado para carga masiva
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isValidating, setIsValidating] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem("scanner_history");
    if (savedHistory) {
      try {
        setScanHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }

    const updateStatus = () => {
      setIsOffline(!navigator.onLine);
    };
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);
    updateStatus();
    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  const saveScanToHistory = (ticketId: string) => {
    const newRecord: ScanRecord = {
      id: Math.random().toString(36).substr(2, 9),
      ticketId,
      timestamp: new Date().toISOString(),
      status: "success",
    };
    const updatedHistory = [newRecord, ...scanHistory.slice(0, 49)];
    setScanHistory(updatedHistory);
    localStorage.setItem("scanner_history", JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setScanHistory([]);
    localStorage.removeItem("scanner_history");
  };

  const handleScanSuccess = async (data: string) => {
    const now = Date.now();
    if (now - lastScanTime < 2000) return; // Prevent rapid double scans
    
    setLastScanTime(now);
    setScannedData(data);
    setIsValidating(true);
    setError(null);

    try {
      const result = await qrService.validatePayload(data);
      
      if (result.success) {
        setValidationResult(result);
        saveScanToHistory(result.ticketId || data);
        
        // Update status in local DB
        if (result.ticketId) {
          await localTicketService.updateTicketStatus(result.ticketId, { status: "used" });
        }

        if (typeof window !== "undefined" && window.navigator.vibrate) {
          window.navigator.vibrate(100);
        }
      } else {
        setValidationResult(null);
        setError(result.message);
        
        setTimeout(() => {
          setError(null);
          setScannedData(null);
        }, 3000);
      }
    } catch (err) {
      setError("Error procesando el QR");
    } finally {
      setIsValidating(false);
    }
  };

  const handleBulkUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(10);
    setError(null);

    try {
      const tickets = await excelParser.parseFile(file);
      setUploadProgress(50);
      
      await localTicketService.saveTickets(tickets);
      
      setUploadProgress(100);
      // Feedback visual de éxito
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
        alert(`Éxito: ${tickets.length} tickets cargados correctamente en la base de datos local.`);
      }, 500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar archivo");
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Aurora Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#1a4a3a,transparent_50%),radial-gradient(circle_at_0%_100%,#0a2a1a,transparent_40%)] opacity-30" />
      
      <div className="w-full max-w-md z-10">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-apple-green tracking-tight">CONTROL SCANNER</h1>
          <div className="flex items-center gap-3">
            {isOffline && (
              <div className="flex items-center gap-2 text-red-500 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">
                <WifiOff className="h-4 w-4" />
                <span className="text-xs font-medium">Offline</span>
              </div>
            )}
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className="p-2 bg-white/5 rounded-full border border-white/10"
            >
              <History className="h-5 w-5 text-white/60" />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {user?.isAdmin && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-apple-green" />
                  <h3 className="font-bold">Carga Masiva (Admin)</h3>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Offline Support</span>
              </div>
              
              {!isUploading ? (
                <div className="space-y-4">
                  <p className="text-xs text-white/60">Importa archivos .xlsx, .xls o .csv para validación rápida sin conexión.</p>
                  <label className="block w-full">
                    <span className="sr-only">Cargar archivo</span>
                    <input 
                      type="file" 
                      accept=".xlsx, .xls, .csv" 
                      className="block w-full text-sm text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-apple-green/10 file:text-apple-green hover:file:bg-apple-green/20"
                      onChange={handleBulkUpload}
                    />
                  </label>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: "0%" }}
                      animate={{ width: `${uploadProgress}%` }}
                      className="h-full bg-apple-green"
                    />
                  </div>
                  <p className="text-xs text-center text-white/60">Procesando archivos... {uploadProgress}%</p>
                </div>
              )}
            </motion.div>
          )}

          <div className="relative">
            <CameraView onScanSuccess={handleScanSuccess} />
            {isValidating && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
                <Loader2 className="h-8 w-8 text-apple-green animate-spin" />
              </div>
            )}
            {scannedData && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-xl p-8 z-30"
              >
                <div className="flex flex-col items-center gap-6">
                  <CheckCircle className="h-20 w-20 text-apple-green" />
                  <h2 className="text-3xl font-bold">Validado</h2>
                  <p className="text-white/60">Escaneo exitoso del código.</p>
                  <Button onClick={() => { setScannedData(null); setValidationResult(null); }} className="bg-white text-black">Escanear otro</Button>
                </div>
              </motion.div>
            )}
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3"
            >
              <AlertCircle className="h-5 w-5 text-red-500" />
              <p className="text-sm text-red-200">{error}</p>
            </motion.div>
          )}

          <AnimatePresence>
            {showHistory && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-white">Historial Reciente</h3>
                  <button onClick={clearHistory} className="text-xs text-white/40">Limpiar</button>
                </div>
                <div className="space-y-2">
                  {scanHistory.map((scan) => (
                    <div key={scan.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 text-xs">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-apple-green" />
                        <span>{scan.ticketId}</span>
                      </div>
                      <span className="text-white/40">{new Date(scan.timestamp).toLocaleString()}</span>
                    </div>
                  ))}
                  {scanHistory.length === 0 && <p className="text-white/30 text-center py-4">No hay registros</p>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
