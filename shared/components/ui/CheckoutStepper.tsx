import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface CheckoutStepperProps {
  currentStep: number;
  totalSteps: number;
  completedSteps: number;
}

export const CheckoutStepper: React.FC<CheckoutStepperProps> = ({ currentStep, totalSteps, completedSteps }) => {
  const steps = Array.from({ length: totalSteps });

  return (
    <div className="w-full mb-12">
      <div className="flex justify-between items-center mb-4">
        {steps.map((_, index) => (
          <div key={index} className="flex items-center">
            <div 
              className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-500 ${
                index < currentStep 
                  ? "bg-apple-green border-apple-green text-black" 
                  : index === currentStep 
                  ? "border-apple-green text-apple-green shadow-[0_0_15px_rgba(163,230,53,0.4)]" 
                  : "border-white/10 text-white/20"
              }`}
            >
              {index < completedSteps ? (
                <Check className="h-5 w-5" />
              ) : (
                <span className="font-bold text-sm">{index + 1}</span>
              )}
            </div>
            {index < totalSteps - 1 && (
              <div className="w-16 h-0.5 bg-white/10 mx-2">
                <motion.div
                  className="h-full bg-apple-green"
                  initial={{ width: "0%" }}
                  animate={{ width: index < currentStep ? "100%" : "0%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
