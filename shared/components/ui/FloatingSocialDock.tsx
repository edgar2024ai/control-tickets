import React from "react";
import { motion } from "framer-motion";

export const FloatingSocialDock = () => {
  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-white/5 backdrop-blur-xl border border-white/10 p-2 rounded-full flex gap-4 items-center shadow-[0_0_20px_rgba(255,255,255,0.05)]"
    >
      <a 
        href="https://www.instagram.com/controlticketscolombia"
        target="_blank" 
        rel="noopener noreferrer"
        className="p-3 rounded-full bg-white/5 hover:bg-apple-green hover:text-black transition-all duration-300"
      >
        {/* Custom Instagram SVG */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.163v20.573c1.66.324 3-.942 3-2.574 0-.59-.23-1.155-.683-1.59l-.06-.011v-.01h-.02v.01l-.06.011c-.453.435-.683 1.005-.683 1.59 0 1.632 1.34 2.25 3 2.25h1.9q.36 0 .52-.21l.16-.42c.04-.08.06-.17.06-.26 0-.09-.02-.17-.06-.26l-.16-.42c.18-.21.36-.45.52-.68H21c1.66-.324 3-.942 3-2.574V2.163c0-1.632-1.34-2.25-3-2.25h-1.9c-.18-.21-.36-.45-.52-.68l.16-.42c.04-.08.06-.17.06-.26 0-.09-.02-.17-.06-.26l-.16-.42c-.18-.21-.36-.45-.52-.68h-1.9c-1.66-.324-3-.942-3-2.574V2.163c0-1.632-1.34-2.25-3-2.25H3c-1.66-.324-3-.942-3-2.574V2.163C9 3.22 7.66 2.84 6 2.163H3c-1.66-.324-3-.942-3-2.574V2.163c0-1.632-1.34-2.25-3-2.25h1.9c.18-.21.36-.45.52-.68l-.16-.42c-.04-.08-.06-.17-.06-.26 0-.09-.02-.17-.06-.26l-.16-.42c-.18-.21-.36-.45-.52-.68H3c-1.66-.324-3-.942-3-2.574V2.163c0-1.632-1.34-2.25-3-2.25H3c-1.66-.324-3-.942-3-2.574V2.163z" fill="currentColor"/>
        </svg>
      </a>
      <div className="w-[1px] h-6 bg-white/10" />
      <span className="text-xs font-medium text-white/60">Control Tickets</span>
    </motion.div>
  );
};