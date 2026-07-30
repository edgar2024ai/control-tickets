import React from "react";
import { cn } from "@/shared/utils/cn";

interface SkeletonProps {
  className?: string;
  variant?: "card" | "line" | "button" | "text" | "avatar";
}

export const Skeleton = ({ className, variant = "card" }: SkeletonProps) => {
  const variants: Record<string, string> = {
    card: "w-full h-64 bg-white/5 rounded-[2rem] border border-white/10 animate-pulse",
    line: "w-full h-4 bg-white/5 rounded-full animate-pulse",
    button: "w-full h-14 bg-white/5 rounded-full animate-pulse",
    text: "w-3/4 h-6 bg-white/5 rounded-full animate-pulse",
    avatar: "w-12 h-12 rounded-full bg-white/5 border border-white/10 animate-pulse",
  };

  return (
    <div className={cn("flex items-center justify-center", variants[variant], className)}>
      <div className="w-full h-full bg-gradient-to-br from-white/5 to-white/10 rounded-[inherit] border border-white/5" />
    </div>
  );
};
