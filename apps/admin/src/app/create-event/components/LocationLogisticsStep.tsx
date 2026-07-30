import React from "react";
import { Input } from "@/shared/components/ui/Input";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { motion } from "framer-motion";

interface LocationLogisticsStepProps {
  register: any;
  errors: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const LocationLogisticsStep: React.FC<LocationLogisticsStepProps> = ({ register, errors, onChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-bold mb-6 text-white">Location & Logistics</h2>
      <div className="space-y-8">
        <div className="space-y-3">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full"></span>
            Date
          </label>
          <Input
            type="date"
            {...register("date")}
            onChange={onChange}
            className="bg-white/5 border-white/10 focus:border-apple-green/50 focus:ring-2 focus:ring-apple-green/20 transition-all rounded-xl h-12"
          />
          {errors.date && <p className="text-red-500 text-xs font-medium">{errors.date.message}</p>}
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full"></span>
            Location
          </label>
          <Input
            {...register("location")}
            onChange={onChange}
            placeholder="Full address or venue name"
            className="bg-white/5 border-white/10 focus:border-apple-green/50 focus:ring-2 focus:ring-apple-green/20 transition-all rounded-xl h-12"
          />
          {errors.location && <p className="text-red-500 text-xs font-medium">{errors.location.message}</p>}
        </div>
      </div>
    </motion.div>
  );
};
