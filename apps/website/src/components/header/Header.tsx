import React from "react";
import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";

export const Header = () => {
  return (
    <header className="fixed top-0 w-full z-[90] bg-black/50 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-apple-green rounded-lg flex items-center justify-center">
            <span className="text-black font-bold text-xl">CT</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tighter">Control Tickets</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <Link href="/events" className="hover:text-apple-green transition-colors">Events</Link>
          <Link href="/checkout" className="hover:text-apple-green transition-colors">Tickets</Link>
          <Link href="/scanner" className="hover:text-apple-green transition-colors">Scanner</Link>
          <Link href="/admin" className="hover:text-apple-green transition-colors">Admin</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-white">Login</Button>
          <Button className="bg-apple-green text-black hover:bg-apple-green/90">Get Started</Button>
        </div>
      </div>
    </header>
  );
};