import React, { useState } from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { User, ShieldCheck } from "lucide-react";

export default function RegisterPage() {
  const [isRegisterMode, setIsRegisterMode] = useState(true);

  return (
    <div className="flex items-center justify-center w-full max-w-md">
      <Card className="p-10 border-apple-green/20 bg-white/5 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.8)]">
        <div className="space-y-2 mb-10 text-center">
          <h1 className="text-4xl font-bold text-white tracking-tighter">
            {isRegisterMode ? "Join the Platform" : "Welcome Back"}
          </h1>
          <p className="text-white/50 text-sm">
            {isRegisterMode ? "Start your journey with Control Tickets." : "Enter your credentials to continue."}
          </p>
        </div>

        <form className="space-y-6">
          {!isRegisterMode && (
            <div className="space-y-1">
              <Input 
                label="Email Address" 
                type="email" 
                placeholder="name@company.com" 
                required 
              />
            </div>
          )}
          <div className="space-y-1">
            <Input 
              label="Full Name" 
              placeholder="John Doe" 
              required 
            />
          </div>
          <div className="space-y-1">
            <Input 
              label="Password" 
              type="password" 
              placeholder="••••••••" 
              required 
            />
          </div>
          {isRegisterMode && (
            <div className="space-y-1">
              <Input 
                label="Company Name" 
                placeholder="Your Organization" 
                required 
              />
            </div>
          )}

          <Button className="w-full h-14 text-lg mt-4">
            {isRegisterMode ? "Register Now" : "Sign In"}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-white/50 text-sm">
            {isRegisterMode ? "Already have an account?" : "Don't have an account?"}
            <button 
              onClick={() => setIsRegisterMode(!isRegisterMode)}
              className="ml-2 text-primary font-bold hover:underline"
            >
              {isRegisterMode ? "Sign In" : "Register"}
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
}
