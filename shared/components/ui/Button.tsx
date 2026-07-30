
import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glow";
  size?: "default" | "sm" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", isLoading, ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-black hover:bg-primary/90",
      secondary: "bg-white/10 text-white hover:bg-white/20 border border-white/10",
      outline: "border border-white/20 text-white hover:bg-white/10",
      ghost: "text-white hover:bg-white/10",
      glow: "bg-primary text-black hover:shadow-[0_0_20px_rgba(163,230,53,0.6)] hover:scale-105 transition-all",
    };

    const sizes = {
      default: "px-6 py-2.5 rounded-full font-semibold transition-all active:scale-95",
      sm: "px-4 py-1.5 rounded-full text-sm font-semibold transition-all active:scale-95",
      lg: "px-10 py-4 rounded-full text-lg font-bold transition-all active:scale-95",
      icon: "p-2 rounded-full",
    };

    return (
      <button
        ref={ref}
        className={cn(variants[variant], sizes[size], className)}
        disabled={isLoading}
        {...props}
      >
        {isLoading ? (
          <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : props.children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
