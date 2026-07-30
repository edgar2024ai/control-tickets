import React, { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Card } from "@/shared/components/ui/Card";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";

export const TicketCreator = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    capacity: "",
    type: "general",
    eventId: ""
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Ticket Created:", formData);
    // Handle submission
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Create New Ticket</h2>
          <p className="text-white/50">Complete the steps to set up a new ticket type for your event.</p>
        </div>

        <div className="flex justify-between mb-10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${step >= i ? 'bg-apple-green text-black border-apple-green' : 'border-white/20 text-white/40'}`}>
                {step > i ? <CheckCircle2 className="h-5 w-5" /> : i}
              </div>
              {i < 3 && <div className="w-12 h-[1px] bg-white/10 mx-2" />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Ticket Name</label>
                    <Input 
                      name="name" 
                      placeholder="e.g., VIP Access" 
                      value={formData.name}
                      onChange={handleInputChange}
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Description</label>
                    <textarea 
                      name="description" 
                      placeholder="Briefly describe the benefits..."
                      className="w-full bg-white/5 border-white/10 rounded-lg p-3 text-white"
                      rows={4}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={nextStep}><ChevronRight className="mr-2 h-4 w-4" /> Next Step</Button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Price (USD)</label>
                    <Input 
                      type="number"
                      name="price" 
                      placeholder="0.00" 
                      value={formData.price}
                      onChange={handleInputChange}
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Capacity</label>
                    <Input 
                      type="number"
                      name="capacity" 
                      placeholder="Total available tickets" 
                      value={formData.capacity}
                      onChange={handleInputChange}
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                  <div className="flex justify-between">
                    <Button variant="ghost" onClick={prevStep}>Back</Button>
                    <Button onClick={nextStep}><ChevronRight className="mr-2 h-4 w-4" /> Next Step</Button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Ticket Type</label>
                    <select 
                      name="type"
                      className="w-full bg-white/5 border-white/10 p-3 rounded-lg text-white"
                      value={formData.type}
                      onChange={handleInputChange}
                    >
                      <option value="general">General Admission</option>
                      <option value="vip">VIP</option>
                      <option value="early_bird">Early Bird</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                  <div className="flex justify-between">
                    <Button variant="ghost" onClick={prevStep}>Back</Button>
                    <Button type="submit" className="bg-apple-green text-black hover:bg-apple-green/90">
                      <CheckCircle2 className="mr-2 h-4 w-4" /> Create Ticket
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </Card>
    </div>
  );
};

export default TicketCreator;
