import React from "react";
import { motion } from "framer-motion";
import { Card } from "./Card";
import { Button } from "./Button";
import { Info, Search, PlusCircle } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  cta?: string;
  onCtaClick?: () => void;
  icon?: React.ReactNode;
  buttonVariant?: "primary" | "ghost";
}

export const EmptyState: React.FC<EmptyStateProps> = ({ 
  title, 
  description, 
  cta, 
  onCtaClick, 
  icon,
  buttonVariant = "primary"
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-8"
      >
        {icon || (cta?.includes("Crear") ? <PlusCircle className="h-10 w-10 text-apple-green" /> : <Info className="h-10 w-10 text-white/20" />)}
      </motion.div>
      
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <p className="text-white/40 max-w-sm mb-8">{description}</p>
      
      {cta && (
        <Button 
          onClick={onCtaClick}
          className={buttonVariant === "primary" ? "bg-apple-green text-black hover:bg-green-600" : "bg-white/5 border border-white/10 text-white"}
        >
          {cta}
        </Button>
      )}
    </div>
  );
};
