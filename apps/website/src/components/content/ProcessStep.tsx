import React from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { motion } from "framer-motion";

interface ProcessStepProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const ProcessStep = ({ title, description, icon }: ProcessStepProps) => {
  return (
    <div className="relative flex flex-col items-center text-center group">
      <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:border-apple-green/50 transition-all duration-500">
        <div className="text-apple-green group-hover:scale-110 transition-transform">{icon}</div>
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-white/60 text-sm max-w-[250px] leading-relaxed">
        {description}
      </p>
    </div>
  );
};