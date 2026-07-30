import React, { useState, createContext, useContext, useEffect } from "react";
import { toast as toastLibrary } from "sonner";

type ToastType = "success" | "error" | "info" | "warning";

interface Toast_Props {
  message: string;
  type?: ToastType;
  duration?: number;
}

const ToastContext = createContext<{
  toast: (message: string, type?: ToastType) => void;
} | null>(null);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const toast = (message: string, type: ToastType = "info") => {
    toastLibrary.create_toast(message, {
      description: type === "success" ? "Action completed successfully" : "Something went wrong",
      type: type === "success" ? "success" : type === "error" ? "error" : "info",
    });
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <sonner className="fixed bottom-4 right-4 z-[100] flex flex-col items-end gap-2" />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within a ToastProvider");
  return context;
};
