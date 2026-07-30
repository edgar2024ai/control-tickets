import React, { useState, useEffect, useRef } from "react";
import { CheckCircle, AlertCircle, RefreshCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import jsQR from "jsQR";

interface CameraViewProps {
  onScanSuccess: (data: string) => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ onScanSuccess }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scannedData, setScannedData] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        const constraints = {
          video: {
            facingMode: "environment",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        };

        stream = await navigator.mediaDevices.getUserMedia(constraints);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsStreaming(true);
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("No se pudo acceder a la cámara. Asegúrate de dar permisos.");
      }
    };

    startCamera();

    const animationFrame = () => {
      if (videoRef.current && isStreaming) {
        const video = videoRef.current;
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          const canvas = document.createElement("canvas");
          canvas.height = video.videoHeight;
          canvas.width = video.videoWidth;
          const ctx = canvas.getContext("2d");
          
          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imageData.data, imageData.width, imageData.height);
            
            if (code) {
              setScannedData(code.data);
              onScanSuccess(code.data);
            }
          }
        }
        requestAnimationFrame(animationFrame);
      }
    };

    if (isStreaming) {
      const animationId = requestAnimationFrame(animationFrame);
      return () => cancelAnimationFrame(animationId);
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isStreaming]);

  return (
    <div className="relative w-full aspect-[3/4] bg-neutral-900 rounded-3xl overflow-hidden border-4 border-white/10">
      {!isStreaming && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          <Camera className="h-16 w-16 text-white/20 mb-4" />
          <p className="text-white/60 font-medium">Permite el acceso a la cámara para escanear tickets</p>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-900/20 backdrop-blur-md p-8 text-center z-10">
          <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
          <p className="text-white font-bold">{error}</p>
          <Button onClick={() => window.location.reload()} className="mt-4 bg-white text-black">Reintentar</Button>
        </div>
      )}

      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-full object-cover"
      />

      {/* Scanning Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full border-[40px] border-black/40 flex items-center justify-center">
          <div className="w-64 h-64 border-2 border-apple-green rounded-lg animate-pulse" />
        </div>
        <div className="absolute top-10 left-10 bg-black/50 backdrop-blur-md p-4 rounded-2xl border border-white/10">
          <p className="text-xs font-bold text-apple-green uppercase">Encadre el ticket</p>
        </div>
      </div>

      <AnimatePresence>
        {scannedData && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-xl p-8 z-20"
          >
            {/* This will be populated by the result from qrService */}
            <div className="flex flex-col items-center gap-6">
              <CheckCircle className="h-20 w-20 text-apple-green" />
              <h2 className="text-3xl font-bold">Validado</h2>
              <p className="text-white/60">Escaneo exitoso del código.</p>
              <Button onClick={() => setScannedData(null)} className="bg-white text-black">Escanear otro</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
