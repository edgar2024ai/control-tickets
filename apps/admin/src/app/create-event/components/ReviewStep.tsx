import React from "react";
import { Card } from "@/shared/components/ui/Card";
import { motion } from "framer-motion";

interface ReviewStepProps {
  formData: any;
}

export const ReviewStep: React.FC<ReviewStepProps> = ({ formData }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-bold mb-6 text-white">Review & Publish</h2>
      <Card className="bg-neutral-900 border-neutral-800 p-6 space-y-4">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Title</label>
            <p className="text-white font-medium">{formData.title || "Not provided"}</p>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Category</label>
            <p className="text-white font-medium">{formData.category || "Not provided"}</p>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Date</label>
            <p className="text-white font-medium">{formData.date || "Not provided"}</p>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Location</label>
            <p className="text-white font-medium">{formData.location || "Not provided"}</p>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Base Price</label>
            <p className="text-white font-medium">${formData.price || "0.00"}</p>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Global Capacity</label>
            <p className="text-white font-medium">{formData.capacity || "0"}</p>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Ticket Types</label>
            <div className="grid grid-cols-2 gap-2">
              {formData.ticketTypes?.map((t: any, i: number) => (
                <div key={i} className="text-[10px] bg-white/5 p-2 rounded-lg">
                  <p className="font-bold">{t.name}</p>
                  <p className="text-white/50">${t.price} | {t.capacity} spots</p>
                </div>
              ))}
              {(!formData.ticketTypes || formData.ticketTypes.length === 0) && (
                <p className="text-red-500 text-xs">No custom ticket types added.</p>
              )}
            </div>
          </div>
        <div className="pt-4 border-t border-neutral-800">
          <label className="text-xs text-gray-500 uppercase">Description</label>
          <p className="text-white text-sm whitespace-pre-wrap">{formData.description || "No description provided."}</p>
        </div>
      </Card>
    </motion.div>
  );
};
