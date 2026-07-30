import React, { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { motion } from "framer-motion";
import { useAuthStore } from "@/shared/stores/authStore";
import { authService } from "@/shared/services/authService";
import { Card } from "@/shared/components/ui/Card";
import { Loader2, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const { setSession, error } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        const session = await authService.login(email, password);
        setSession(session);
      } else {
        // Mock registration
        await authService.login(email, password);
        setSession({
          user: { id: "u4", name: "New User", email, role: "attendee", createdAt: new Date().toISOString(), preferences: { notifications: true, theme: "dark", language: "en" } },
          token: "mock-token",
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      }
    } catch (err: any) {
      console.error(err);
      // The store will handle error state via authService if we refine it, 
      // but for now we can just alert or set a local error.
      alert(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative p-4">
      <AuroraBackground />
      
      <div className="max-w-md w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold tracking-tighter mb-4">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-white/60">
            {isLogin ? "Enter your credentials to access your dashboard" : "Join the next generation of event management"}
          </p>
        </motion.div>

        <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-apple-green text-black hover:bg-apple-green/90 font-bold text-lg"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : (isLogin ? "Sign In" : "Create Account")}
            </Button>

            <div className="text-center">
              <p className="text-white/40 text-sm">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                <button 
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-apple-green ml-2 font-bold hover:underline"
                >
                  {isLogin ? "Sign Up" : "Log In"}
                </button>
              </p>
            </div>
          </form>
        </Card>
        
        <div className="mt-8 text-center text-white/20 text-xs tracking-widest uppercase">
          CONTROL TICKETS // SECURE ACCESS
        </div>
      </div>
    </div>
  );
}
