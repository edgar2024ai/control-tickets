import React, { useEffect, useRef } from "react";
import jsQR from "jsqr";
import { cn } from "@/shared/utils/cn";

interface ScannerCameraProps {
  onScanSuccess: (code: string) => void;
  className?: string;
}

export const ScannerCamera = ({ onScanSuccess, className }: ScannerCameraProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let animationFrameId: number;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    };

    startCamera();

    const renderFrame = () => {
      if (videoRef.current && videoRef.current.readyState === videoRef.current.HES_VIDEO__READY) {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        if (context) {
          canvas.width = videoRef.current.videoWidth;
          canvas.height = videoRef.current.videoHeight;
          context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
          const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height);

          if (code) {
            onScanSuccess(code);
            // Stop the camera or handle it in the parent
            if (videoRef.current?.srcObject) {
              const streams = (videoRef.current.srcObject as MediaStream).getTracks();
              streams.forEach(track => track.stop());
            }
          }
        }
      }
      animationFrameId = requestAnimationFrame(renderFrame);
    };

    if (videoRef.current) {
      videoRef.current.onloadedmetadata = () => {
        renderFrame();
      };
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (videoRef.current?.srcObject) {
        const streams = (videoRef.current.srcObject as MediaStream).getTracks();
        streams.forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className={cn("relative w-full h-full bg-black rounded-[3rem] overflow-hidden", className)}>
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        playsInline
      />
      {/* Scanline Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 z-10" />
      <div className="absolute inset-0 border-[2px] border-white/10 rounded-[3rem] m-4" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-full border-2 border-apple-green/40 rounded-[2rem] scale-[1.2] animate-pulse" />
      </div>
    </div>
  );
};
