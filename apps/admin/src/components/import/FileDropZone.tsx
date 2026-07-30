import * as React from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileWarning, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { cn } from "@shared/utils/cn";

interface FileDropZoneProps {
  onFilesAccepted: (files: File[]) => void;
  isLoading?: boolean;
}

export const FileDropZone = ({ onFilesAccepted, isLoading }: FileDropZoneProps) => {
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop: (acceptedFiles) => onFilesAccepted(acceptedFiles),
    accept: {
      "text/csv": [".csv"],
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative border-2 border-dashed border-white/20 rounded-3xl p-12 transition-all duration-300",
        isDragActive && "border-apple-green bg-apple-green/5 border-apple-green/50",
        isDragReject && "border-red-500/50 bg-red-500/5",
        isLoading && "opacity-50 cursor-not-allowed"
      )}
    >
      <input {...getInputProps()} ref={null} />
      <div className="flex flex-col items-center justify-center text-center">
        {isLoading ? (
          <div className="flex flex-col items-center">
            <Loader2 className="h-16 w-16 text-apple-green animate-spin mb-4" />
            <p className="text-xl font-medium text-white">Processing your file...</p>
          </div>
        ) : isDragActive ? (
          <div className="flex flex-col items-center">
            <UploadCloud className="h-16 w-16 text-apple-green mb-4" />
            <p className="text-xl font-medium text-white">Drop the CSV or Excel file here</p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <UploadCloud className="h-16 w-16 text-apple-green mb-4" />
            <p className="text-xl font-medium text-white">Drag & drop files here, or click to browse</p>
            <p className="text-sm text-white/60 mt-2">Supports CSV, XLS, XLSX</p>
          </div>
        )}
      </div>
    </div>
  );
};
