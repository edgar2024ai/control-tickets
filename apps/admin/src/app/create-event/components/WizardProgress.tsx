import React from "react";
import { motion } from "framer-motion";

interface WizardProgressProps {
  currentStep: number;
  totalSteps: number;
}

export const WizardProgress: React.FC<WizardProgressProps> = ({ currentStep, totalSteps }) => {
  const steps = Array.from({ length: totalSteps });

  return (
    <div className="mb-12">
      <div className="flex justify-between items-center mb-4">
        {steps.map((_, index) => (
          <div key={index} className="flex items-center">
            <div 
              className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors duration-300`,
              index <= currentStep ? "bg-green-500 border-green-500 text-white" : "border-gray-700 text-gray-500"}
            >
              {index < currentStep ? (
                <span className="text-sm">✓</span>
              ) : (
                <span className="text-sm">{index + 1}</span>
              )}
            </div>
            {index < totalSteps - 1 && (
              <div className="w-12 h-0.5 bg-gray-700 mx-2">
                <motion.div
                  className="h-full bg-green-500"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-green-500"
          initial={{ width: "0%" }}
          animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
};
