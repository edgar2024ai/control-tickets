import React from "react";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { Header } from "@/components/header/Header";
import { FloatingSocialDock } from "@/shared/components/ui/FloatingSocialDock";
import { ScrollProgress } from "@/shared/components/ui/ScrollProgress";
import { FeatureCard } from "@/components/content/FeatureCard";
import { ProcessStep } from "@/components/content/ProcessStep";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, BarChart3, Smartphone, Ticket, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-apple-green selection:text-black">
      <AuroraBackground />
      <ScrollProgress />
      
      <Header />

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-8 overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full border border-apple-green/30 bg-apple-green/5 text-apple-green text-xs font-bold mb-6 tracking-widest uppercase">
              The Future of Ticketing
            </span>
            <h1 className="text-7xl md:text-9xl font-extrabold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
              Experience <br />
              <span className="text-apple-green drop-shadow-[0_0_15px_rgba(163,230,53,0.4)]">Seamless Access</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
              The most modern ticketing and access control platform in Latin America. 
              Scale your events with premium infrastructure designed for performance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-10 py-4 bg-apple-green text-black font-bold rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(163,230,53,0.3)]">
                Explore Events
              </button>
              <button className="w-full sm:w-auto px-10 py-4 bg-white/5 backdrop-blur-xl border border-white/10 font-bold rounded-full hover:bg-white/10 transition-all duration-300">
                View Demo
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-apple-green/10 blur-[120px] rounded-full -z-10 opacity-50 pointer-events-none" />
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-center text-white/40 text-sm font-medium uppercase tracking-[0.3em] mb-12">Trusted by leading events</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale">
            <span className="text-2xl font-bold italic">EVENT_LOGO_1</span>
            <span className="text-2xl font-bold italic">BRAND_LOGO_2</span>
            <span className="text-2xl font-bold italic">FEST_LOGO_3</span>
            <span className="text-2xl font-bold italic">TOUR_LOGO_4</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tighter">Built for Scale</h2>
            <p className="text-white/60 max-w-2xl mx-auto">Everything you need to manage large-scale events with precision and beauty.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              title="Scalability"
              description="Handle thousands of concurrent users without latency. Our architecture is built for the next 10 years of growth."
              icon={<Zap className="h-6 w-6" />}
            />
            <FeatureCard 
              title="Real-time Analytics"
              description="Monitor your revenue, sales, and attendance in a beautiful, real-time dashboard."
              icon={<BarChart3 className="h-6 w-6" />}
            />
            <FeatureCard 
              title="Secure Access"
              description="Anti-screenshot dynamic QR codes and offline-ready validation for seamless entry."
              icon={<ShieldCheck className="h-6 w-6" />}
            />
            <FeatureCard 
              title="Mobile Ready"
              description="A dedicated scanner app optimized for mobile devices, ensuring fast and reliable entry."
              icon={<Smartphone className="h-6 w-6" />}
            />
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-32 px-8 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-16 tracking-tighter">How it Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <ProcessStep 
              title="Create Event"
              description="Define your event details, categories, and ticket types with our intuitive creator."
              icon={<Ticket className="h-8 w-8" />}
            />
            <ProcessStep 
              title="Sell Tickets"
              description="Reach your audience with a premium landing page and seamless checkout flow."
              icon={<ShoppingBag className="h-8 w-8" />}
            />
            <ProcessStep 
              title="Validate Entry"
              description="Use our high-performance scanner app to validate tickets instantly at the door."
              icon={<ShieldCheck className="h-8 w-8" />}
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: "Is the platform secure?", a: "Yes, we use industry-standard encryption and secure protocols to protect all your data and transactions." },
              { q: "Does it work offline?", a: "Our scanner app is designed with an offline-ready architecture, allowing for local file validation when internet is spotty." },
              { q: "Can I customize my tickets?", a: "Absolutely. You can create custom ticket types with unique names, prices, and capacities." },
              { q: "What platforms are supported?", a: "Our platform is fully responsive, working perfectly on desktops, tablets, and mobile devices." }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <h4 className="text-lg font-bold mb-4">{item.q}</h4>
                <p className="text-white/60 text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-8 mb-20">
        <div className="max-w-5xl mx-auto p-16 rounded-[40px] bg-gradient-to-br from-apple-green/20 to-transparent border border-apple-green/30 text-center">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tighter">Ready to scale?</h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Join the most modern ticketing platform in Latin America. Get started today and experience premium management.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-12 py-6 bg-apple-green text-black font-bold rounded-full hover:scale-105 transition-all duration-300">
              Start for Free
            </button>
            <button className="w-full sm:w-auto px-12 py-6 bg-white/10 backdrop-blur-xl border border-white/20 font-bold rounded-full hover:bg-white/20 transition-all duration-300">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      <FloatingSocialDock />
    </div>
  );
}
