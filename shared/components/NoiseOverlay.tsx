import React from "react";

export const NoiseOverlay: React.FC = () => (
  <div className="fixed inset-0 z-[998] pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
);
