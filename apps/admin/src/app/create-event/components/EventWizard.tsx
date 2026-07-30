import React, { useState } from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Sparkles, Check } from "lucide-react";
import { Progress } from "@/shared/components/ui/Progress";
import Step1BasicInfo from "./components/Step1BasicInfo";
import Step2DatesLocation from "./components/Step2DatesLocation";
import Step3Tickets from "./components/Step3Tickets";
import Step4MediaPreview from "./components/Step4MediaPreview";
import { eventService } from "@/shared/services/eventService";

export default function EventWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: { name: "", address: "", city: "", country: "" },
    startDate: "",
    endDate: "",
    ticketTypes: [],
    heroImage: "",
    coverImage: "",
    organizerId: "org_default"
  });

  const steps = [
    { id: 1, title: "Basic Info", description: "General event details" },
    { id: 2, title: "Logistics", description: "Dates & location" },
    { id: 3, title: "Tickets", description: "Pricing & capacity" },
    { id: 4, title: "Preview", description: "Final media & review" },
  ];

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  const handleFinalSubmit = async () => {
    setIsLoading(true);
    try {
      const newEvent = await eventService.createEvent({
        title: formData.title,
        description: formData.description,
        category: formData.category,
        location: formData.location,
        startDate: new Date(formData.startDate),
        endDate: new Date(formData.endDate),
        images: {
          hero: formData.heroImage,
          cover: formData.coverImage,
          gallery: [],
        },
        ticketTypes: formData.ticketTypes,
        organizerId: formData.organizerId,
      });

      console.log("Event created successfully:", newEvent);
      setIsCompleted(true);
    } catch (error) {
      console.error("Failed to create event:", error);
      alert("Error creating event. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isCompleted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <div className="w-24 h-24 bg-apple-green/20 rounded-full flex items-center justify-center mb-8">
          <Check className="h-12 w-12 text-apple-green" />
        </div>
        <h2 className="text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
          Published!
        </h2>
        <p className="text-white/60 mb-12 text-xl">Your event is now live and available for purchase on Control Tickets.</p>
        <Button className="bg-apple-green text-black hover:bg-apple-green/90 px-12 h-16 rounded-full text-xl font-bold shadow-2xl shadow-apple-green/20">
          Go to Dashboard
        </Button>
      </motion.div>
    );
  }

  const currentStepComponent = {
    1: <Step1BasicInfo data={formData} setData={setFormData} />,
    2: <Step2DatesLocation data={formData} setData={setFormData} />,
    3: <Step3Tickets data={formData} setData={setFormData} />,
    4: <Step4MediaPreview data={formData} setData={setFormData} />,
  }[currentStep];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-2 h-2 rounded-full bg-apple-green animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-apple-green">Wizard Mode</span>
        </div>
        <div className="flex justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center gap-2">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all",
                currentStep === step.id ? "bg-apple-green border-apple-green text-black shadow-[0_0_15px_rgba(163,230,53,0.4)]" : 
                currentStep > step.id ? "bg-white/10 border-white/20 text-white" : 
                "border-white/10 text-white/40"
              )}>
                {currentStep > step.id ? <Check className="h-6 w-6" /> : step.id}
              </div>
              <span className={cn("text-[10px] font-bold uppercase tracking-tighter", currentStep === step.id ? "text-white" : "text-white/40")}>
                {step.title}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-apple-green"
            initial={{ width: "0%" }}
            animate={{ width: `${(currentStep / steps.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {currentStepComponent}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 pt-8 border-t border-white/10 flex justify-between">
        <Button 
          variant="ghost" 
          className="text-white/40 hover:text-white hover:bg-white/5"
          onClick={prevStep}
          disabled={currentStep === 1}
        >
          <ChevronLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <div className="flex gap-4">
          {currentStep < steps.length && (
            <Button 
              onClick={nextStep}
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 h-14 rounded-full font-bold"
            >
              Continue <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          {currentStep === steps.length && (
            <Button 
              onClick={handleFinalSubmit}
              disabled={isLoading}
              className="bg-apple-green text-black hover:bg-apple-green/90 px-12 h-14 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(163,230,53,0.3)]"
            >
              {isLoading ? "Publishing..." : "Publish Event <Sparkles className=\"ml-2 h-5 w-5\" />"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
