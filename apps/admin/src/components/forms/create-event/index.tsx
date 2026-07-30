import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createEventSchema, CreateEventInput } from "@/types/create-event";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Loader2, Plus, Image as ImageIcon } from "lucide-react";
import { Input } from "@/shared/components/ui/Input";
import { Textarea } from "@/shared/components/ui/Textarea";
import { Label } from "@/shared/components/ui/Label";

const steps = [
  { id: 1, title: "General Info", description: "Basic details of your event" },
  { id: 2, title: "Location & Date", description: "Where and when it happens" },
  { id: 3, title: "Tickets", description: "Pricing and availability" },
  { id: 4, title: "Media", description: "Visuals and gallery" },
];

export default function CreateEventWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateEventInput>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      title: "",
      category: "",
      description: "",
      location: { name: "", address: "", city: "", country: "" },
      startDate: "",
      endDate: "",
      capacity: 100,
      ticketTypes: [{ name: "General Admission", price: 0, capacity: 100 }],
      heroImageUrl: "",
      galleryImages: [],
    }
  });

  const onSubmit = async (data: CreateEventInput) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log("Event Created:", data);
    setSuccess(true);
    reset();
    setCurrentStep(1);
    setIsSubmitting(false);
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-apple-green/20 p-8 rounded-3xl border border-apple-green/30"
        >
          <CheckCircle className="h-16 w-16 text-apple-green mx-auto" />
        </motion.div>
        <h2 className="text-3xl font-bold">Event Created Successfully!</h2>
        <Button onClick={() => setSuccess(false)} className="bg-white text-black">Create Another</Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Create New Event</h1>
        <p className="text-white/50">Fill in the details to launch your event on Control Tickets.</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-between mb-12">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${currentStep >= step.id ? 'bg-apple-green border-apple-green text-black' : 'border-white/20 text-white/40'}`}>
                {step.id}
              </div>
              <span className={`text-xs font-medium ${currentStep >= step.id ? 'text-white' : 'text-white/40'}`}>
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 h-[2px] bg-white/10 mx-2 relative">
                {currentStep > index + 1 ? (
                  <div className="absolute inset-0 bg-apple-green" />
                ) : null}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Event Title</Label>
                  <Input {...register("title")} placeholder="e.g. Aurora Festival 2026" />
                  {errors.title && <p className="text-red-500 text-xs">{errors.title.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Input {...register("category")} placeholder="Music, Tech, Art..." />
                    {errors.category && <p className="text-red-500 text-xs">{errors.category.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label>Total Capacity</Label>
                    <Input type="number" {...register("capacity")} placeholder="5000" />
                    {errors.capacity && <p className="text-red-500 text-xs">{errors.capacity.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea {...register("description")} placeholder="Tell us more about your event..." />
                  {errors.description && <p className="text-red-500 text-xs">{errors.description.message}</p>}
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Location Name</Label>
                    <Input {...register("location.name")} />
                  </div>
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input {...register("location.city")} />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Full Address</Label>
                    <Input {...register("location.address")} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input type="date" {...register("startDate")} />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input type="date" {...register("endDate")} />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="font-bold text-lg">Ticket Types</h3>
                {register("ticketTypes").map((item: any, index) => (
                  <div key={index} className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="space-y-2">
                      <Label>Name</Label>
                      <Input {...register(`ticketTypes.${index}.name`)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Price ($)</Label>
                      <Input type="number" {...register(`ticketTypes.${index}.price`)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Capacity</Label>
                      <Input type="number" {...register(`ticketTypes.${index}.capacity`)} />
                    </div>
                  </div>
                ))}
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full border-dashed border-white/20 hover:bg-white/5"
                  onClick={() => {
                    const newTickets = register("ticketTypes").value;
                    register("ticketTypes").setValue([...newTickets, { name: "New Ticket", price: 0, capacity: 100 }]);
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" /> Add Ticket Type
                </Button>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Hero Image URL</Label>
                  <Input {...register("heroImageUrl")} placeholder="https://..." />
                  {errors.heroImageUrl && <p className="text-red-500 text-xs">{errors.heroImageUrl.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label>Gallery Images (URLs)</Label>
                  <Textarea {...register("galleryImages")} placeholder="Comma separated URLs" />
                  {errors.galleryImages && <p className="text-red-500 text-xs">{errors.galleryImages.message}</p>}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex justify-between">
          <Button 
            type="button" 
            variant="ghost" 
            onClick={prevStep} 
            disabled={currentStep === 1}
          >
            <ChevronLeft className="mr-2 h-4 w-4" /> Previous
          </Button>
          {currentStep < 4 ? (
            <Button onClick={nextStep}>
              Next <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-apple-green text-black hover:bg-apple-green/90"
            >
              {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : "Launch Event"}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
