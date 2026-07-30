import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import jsQR from "jsqr";
import { AlertCircle } from "lucide-react";

interface Props {
  onScanSuccess: (data: string) => void;
}

export default function CameraView({ onScanSuccess }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
        setError("No camera access granted.");
      }
    };

    startCamera();

    const animationFrame = () => {
      if (videoRef.current && !videoRef.current.paused && !videoRef.current.ended) {
        const video = videoRef.current;
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d", { willReadFrequently: true });

        if (context) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          context.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height);

          if (code) {
            onScanSuccess(code.data);
            // Brief pause to prevent multiple scans of the same code
            setTimeout(() => {
              if (videoRef.current) videoRef.current.pause();
            }, 2000);
          }
        }
        requestAnimationFrame(animationFrame);
      }
    };

    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.onloadedmetadata = () => {
        requestAnimationFrame(animationFrame);
      };
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [onScanSuccess]);

  return (
    <div className="relative w-full aspect-[9/16] bg-black rounded-[2rem] overflow-hidden border-4 border-white/10 shadow-2xl">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        playsInline
        muted
      />
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        {/* Scanning Overlay */}
        <div className="w-64 h-64 border-2 border-apple-green/50 rounded-3xl shadow-[0_0_20px_rgba(163,230,53,0.3)] flex items-center justify-center">
          <div className="w-full h-full border-t-4 border-apple-green animate-scan" />
        </div>
      </div>
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md p-6 text-center">
          <div className="flex flex-col items-center">
            <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
            <p className="text-white font-medium">{error}</p>
          </div>
        </div>
      )}
      <div className="absolute bottom-8 left-0 right-0 px-8">
        <div className="bg-black/60 backdrop-blur-xl p-4 rounded-2xl border border-white/10 text-center">
          <p className="text-xs text-white/60 uppercase tracking-widest">Position your ticket within the frame</p>
        </div>
      </div>
    </div>
  );
}

// Simple scan animation
const scanStyle = {
  animation: "scan 2s infinite linear"
};
// Since I can't inject styles easily without a style tag, I'll just use a motion div for the scanning line
// I'll replace the scan line with a Framer Motion div.
