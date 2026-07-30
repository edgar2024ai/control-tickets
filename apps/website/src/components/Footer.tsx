import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-apple-green rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-xl">CT</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tighter">Control Tickets</span>
            </Link>
            <p className="text-white/60 max-w-sm text-sm leading-relaxed">
              The most modern ticketing platform in Latin America. Built for scale, 
              designed for beauty, and optimized for performance.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold mb-4 text-white">Platform</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><Link href="/events" className="hover:text-apple-green transition-colors">Events</Link></li>
              <li><Link href="/checkout" className="hover:text-apple-green transition-colors">Tickets</Link></li>
              <li><Link href="/scanner" className="hover:text-apple-green transition-colors">Scanner</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold mb-4 text-white">Support</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><Link href="#" className="hover:text-apple-green transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-apple-green transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-apple-green transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">© {new Date().getFullYear()} Control Tickets. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-white/40">
            <span>Twitter</span>
            <span>Instagram</span>
            <span>LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
