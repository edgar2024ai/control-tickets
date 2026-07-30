import React, { useState } from "react";
import { Button } from "./Button";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface DateRangePickerProps {
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
}

export const DateRangePicker = ({ value, onChange, options }: DateRangePickerProps) => {
  return (
    <div className="flex items-center gap-2 p-1.5 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
            value === option.value
              ? "bg-apple-green text-black shadow-[0_0_10px_rgba(163,230,53,0.4)]"
              : "text-white/60 hover:text-white hover:bg-white/5"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default DateRangePicker;
