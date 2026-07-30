import React from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

interface FeatureProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export const FeatureCard = ({ title, description, icon }: FeatureProps) => {
  return (
    <div className="group p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-apple-green/30 transition-all duration-500">
      <div className="mb-6 w-12 h-12 rounded-2xl bg-apple-green/10 flex items-center justify-center">
        {icon || <CheckCircle2 className="text-apple-green h-6 w-6" />}
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-white/60 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
};