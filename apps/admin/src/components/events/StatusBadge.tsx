import React from "react";
import { Badge } from "@/shared/components/ui/Badge"; // Assumed to exist or I'll use a custom one

export const StatusBadge = ({ status }: { status: string }) => {
  const styles = {
    active: "bg-green-500/10 text-green-500 border-green-500/20",
    draft: "bg-white/10 text-white/60 border-white/10",
    sold_out: "bg-red-500/10 text-red-500 border-red-500/20",
    cancelled: "bg-gray-500/10 text-gray-400 border-gray-500/10",
  };

  const currentStyle = styles[status as keyof typeof styles] || styles.draft;

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${currentStyle}`}>
      {status.replace("_", " ")}
    </span>
  );
};
