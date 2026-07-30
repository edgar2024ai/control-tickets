
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cdn_button_styles } from "./button-styles"; // I will just use tailwind classes for now to keep it simple but premium

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", asChild = false, ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-black hover:bg-primary/90",
      secondary: "bg-white/10 text-white hover:bg-white/20 border border-white/10",
      outline: "border border-white/20 text-white hover:bg-white/10",
      ghost: "text-white hover:bg-white/10",
    };

    const sizes = {
      default: "px-6 py-2.5 rounded-full font-semibold transition-all active:scale-95",
      sm: "px-4 py-1.5 rounded-full text-sm font-semibold transition-all active:scale-95",
      lg: "px-10 py-4 rounded-full text-lg font-bold transition-all active:scale-95",
      icon: "p-2 rounded-full",
    };

    const combinedVariants = variants[variant];
    const combinedSizes = sizes[size];

    return (
      <button
        ref={ref}
        className={`${combinedVariants} ${combinedSizes} ${className}`}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
}
