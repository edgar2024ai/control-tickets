import React from "react";
import { Card } from "@/shared/components/ui/Card";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { Button } from "@/shared/components/ui/Button";
import { CheckoutStepper } from "@/shared/components/ui/CheckoutStepper";
import { useCheckoutStore } from "@/shared/stores/checkoutStore";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

export default function CheckoutPage() {
  const { selectedItems, customerInfo, setCustomerInfo, clearCart } = useCheckoutStore();
  const [step, setStep] = useState(1);

  const totalAmount = selectedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (selectedItems.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
        <h1 className="text-4xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/events" className="text-apple-green hover:underline">Browse events</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <AuroraBackground />
      
      <div className="relative z-10 max-w-4xl mx-auto py-24 px-8">
        <h1 className="text-5xl font-extrabold tracking-tighter mb-12">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <CheckoutStepper currentStep={step} totalSteps={3} completedSteps={step > 1 ? 1 : 0} />
            
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-2xl font-bold mb-6">Customer Information</h2>
                <div className="space-y-4">
                  <Input placeholder="First Name" name="firstName" onChange={(e) => setCustomerInfo({...customerInfo, firstName: e.target.value})} />
                  <Input placeholder="Last Name" name="lastName" onChange={(e) => setCustomerInfo({...customerInfo, lastName: e.target.value})} />
                  <Input placeholder="Email" name="email" onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})} />
                  <Button className="w-full bg-apple-green text-black mt-4" onClick={() => setStep(2)}>Continue to Payment</Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-2xl font-bold mb-6">Payment Details</h2>
                <p className="text-white/60 mb-4">Secure payment via Apple Pay, Stripe, or Crypto.</p>
                <div className="p-8 border border-white/10 rounded-3xl bg-white/5">
                  <div className="h-20 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                    <span className="text-white/40">Payment Gateway Integration (Mock)</span>
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                  <Button className="flex-1 bg-apple-green text-black" onClick={() => setStep(3)}>Confirm Payment</Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-2xl font-bold mb-6">Order Confirmation</h2>
                <div className="p-8 border border-apple-green/30 bg-apple-green/5 rounded-3xl">
                  <p className="text-lg mb-4">Thank you for your purchase! Your tickets will be sent to your email.</p>
                  <div className="text-white/60 text-sm mb-8">
                    Order ID: #CT-{Math.floor(Math.random() * 100000)}
                  </div>
                  <Button onClick={() => { clearCart(); window.location.href = "/"; }} className="w-full bg-apple-green text-black">Return Home</Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        <div className="mt-16 lg:mt-0 lg:border-t lg:border-white/10 pt-8 lg:pt-0 lg:pr-16">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-4 mb-8">
            {selectedItems.map((item) => (
              <div key={item.ticketId} className="flex justify-between text-white/80">
                <span>{item.name} (x{item.quantity})</span>
                <span>${(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between text-xl font-bold pt-4 border-t border-white/10">
              <span>Total</span>
              <span className="text-apple-green">${totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
