
import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, title, description, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "glass-card p-8 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl",
          className
        )}
        {...props}
      >
        {title && (
          <div className="mb-4">
            <h3 className="text-2xl font-bold text-white">{title}</h3>
            {description && <p className="text-muted">{description}</p>}
          </div>
        )}
        <div className="mt-4">{children}</div>
      </div>
    );
  }
);

Card.displayName = "Card";

export { Card };
}
