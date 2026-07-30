import React from "react";

export const ScrollProgress = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-transparent z-[100]">
      <div className="h-full bg-apple-green w-0 transition-all duration-150" style={{ width: "0%" }} />
    </div>
  );
};