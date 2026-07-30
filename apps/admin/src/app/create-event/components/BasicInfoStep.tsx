import React from "react";
import { Input } from "@/shared/components/ui/Input";
import { TextArea } from "@/shared/components/ui/TextArea";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { motion } from "framer-motion";

interface BasicInfoStepProps {
  register: any;
  errors: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const BasicInfoStep: React.FC<BasicInfoStepProps> = ({ register, errors, onChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-bold mb-6 text-white">Basic Information</h2>
      <div className="space-y-8">
        <div className="space-y-3">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full"></span>
            Event Title
          </label>
          <Input
            {...register("title")}
            onChange={onChange}
            placeholder="e.g. Summer Music Festival 2024"
            className="bg-white/5 border-white/10 focus:border-apple-green/50 focus:ring-2 focus:ring-apple-green/20 transition-all rounded-xl h-12"
          />
          {errors.title && <p className="text-red-500 text-xs font-medium">{errors.title.message}</p>}
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full"></span>
            Description
          </label>
          <TextArea
            {...register("description")}
            onChange={onChange}
            placeholder="Describe your event in detail..."
            className="bg-white/5 border-white/10 focus:border-apple-green/50 focus:ring-2 focus:ring-apple-green/20 transition-all rounded-xl min-h-[150px]"
          />
          {errors.description && <p className="text-red-500 text-xs font-medium">{errors.description.message}</p>}
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full"></span>
            Category
          </label>
          <Input
            {...register("category")}
            onChange={onChange}
            placeholder="Music, Sports, Tech, etc."
            className="bg-white/5 border-white/10 focus:border-apple-green/50 focus:ring-2 focus:ring-apple-green/20 transition-all rounded-xl h-12"
          />
          {errors.category && <p className="text-red-500 text-xs font-medium">{errors.category.message}</p>}
        </div>
    </motion.div>
  );
};
