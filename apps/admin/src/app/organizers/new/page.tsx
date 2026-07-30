import React, { useState } from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Loader2, CheckCircle2, ChevronRight, MapPin, Mail, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AddOrganizerPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    role: "Standard",
    status: "Pending",
    bio: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (formData.name && formData.email) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => setStep((prev) => prev - 1);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    alert("Organizer created successfully!");
    window.location.href = "/organizers";
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tighter text-white mb-4">Add New Organizer</h1>
        <p className="text-muted">Complete the onboarding process for a new platform partner.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-10">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <h2 className="text-2xl font-bold">Identity & Contact</h2>
                <div className="space-y-6">
                  <div className="space-y-1">
                    <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Aurora Productions" required />
                  </div>
                  <div className="space-y-1">
                    <Input label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="contact@company.com" required />
                  </div>
                  <div className="space-y-1">
                    <Input label="Primary Location" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Bogotá, Colombia" required />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-apple-green text-black font-bold px-10">
                    Next Step <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h2 className="text-2xl font-bold">Role & Status</h2>
                <div className="space-y-6">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted">Membership Tier</label>
                    <select 
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-apple-green/50 transition-all"
                    >
                      <option value="Standard">Standard</option>
                      <option value="Premium">Premium</option>
                      <option value="Enterprise">Enterprise</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted">Verification Status</label>
                    <div className="flex gap-4 pt-2">
                      {["Pending", "Verified", "Flagged"].map(status => (
                        <button
                          key={status}
                          onClick={() => setFormData(prev => ({ ...prev, status }))}
                          className={cn(
                            "px-6 py-3 rounded-xl border text-sm font-bold transition-all",
                            formData.status === status 
                              ? "bg-apple-green text-black border-apple-green" 
                              : "border-white/10 text-white/60 hover:bg-white/5"
                          )}
                        >
                          {status}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <Button variant="ghost" onClick={handleBack} className="text-white/60">Back</Button>
                    <Button onClick={handleNext} className="bg-apple-green text-black font-bold px-10">
                      Next Step <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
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
                className="space-y-8"
              >
                <h2 className="text-2xl font-bold">Final Review</h2>
                <Card className="p-8 bg-white/5 border-white/10 backdrop-blur-xl">
                  <div className="space-y-6">
                    <div className="flex justify-between border-b border-white/10 pb-4">
                      <span className="text-white/60">Name</span>
                      <span className="text-white font-medium">{formData.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-4">
                      <span className="text-white/60">Email</span>
                      <span className="text-white font-medium">{formData.email}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-4">
                      <span className="text-white/60">Role</span>
                      <span className="text-white font-medium">{formData.role}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Status</span>
                      <span className="text-apple-green font-bold">{formData.status}</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <Button variant="ghost" onClick={handleBack} className="text-white/60">Back</Button>
                  <Button 
                    onClick={handleSubmit} 
                    disabled={isSubmitting}
                    className="bg-apple-green text-black font-bold px-10"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : "Confirm & Create"}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-5">
          <Card className="p-8 border-apple-green/20 bg-white/5 backdrop-blur-xl sticky top-8">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="h-6 w-6 text-apple-green" />
              <h3 className="text-xl font-bold">Organizer Preview</h3>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs text-white/40 uppercase tracking-widest">Primary Identity</p>
                <p className="text-xl font-bold">{formData.name || "Unnamed Organizer"}</p>
                <p className="text-white/60">{formData.email}</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-white/40 uppercase tracking-widest">Status & Tier</p>
                <p className="text-white font-medium">{formData.role}</p>
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold",
                  formData.status === "Pending" ? "bg-yellow-500/20 text-yellow-500" : "bg-green-500/20 text-green-500"
                )}>
                  {formData.status}
                </span>
              </div>
              <div className="pt-6 border-t border-white/10">
                <p className="text-xs text-white/40 mb-2">Quick Actions</p>
                <div className="flex gap-2">
                  <Button variant="ghost" className="text-xs flex-1">Invite Team</Button>
                  <Button variant="ghost" className="text-xs flex-1">View Dashboard</Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
