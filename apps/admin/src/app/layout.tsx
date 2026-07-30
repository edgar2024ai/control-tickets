import React from "react";
import { auth } from "@/shared/services/authService";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { LayoutDashboard, Calendar, Users, TrendingUp, Settings, LogOut } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-black p-6 flex flex-col">
        <div className="mb-10">
          <h1 className="text-xl font-bold text-apple-green flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-apple-green animate-pulse" />
            Control Tickets
          </h1>
        </div>

        <nav className="flex-1 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-xl bg-white/5 text-apple-green">
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </Link>
          <Link href="/events" className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-white/60 hover:text-white transition-colors">
            <Calendar className="h-5 w-5" />
            Events
          </Link>
          {canManageEvents(auth.user?.role) && (
            <Link href="/create-event" className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-white/60 hover:text-white transition-colors">
              <Plus className="h-5 w-5" />
              Create Event
            </Link>
          )}
          {hasRole(auth.user?.role, ["admin"]) && (
            <Link href="/organizers" className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-white/60 hover:text-white transition-colors">
              <Users className="h-5 w-5" />
              Organizers
            </Link>
          )}
          {canAccessRevenue(auth.user?.role) && (
            <Link href="/revenue" className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-white/60 hover:text-white transition-colors">
              <TrendingUp className="h-5 w-5" />
              Revenue
            </Link>
          )}
          <Link href="/profile" className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-white/60 hover:text-white transition-colors">
            <User className="h-5 w-5" />
            Profile
          </Link>
          <Link href="/settings" className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-white/60 hover:text-white transition-colors">
            <Settings className="h-5 w-5" />
            Settings
          </Link>
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
          <Button variant="ghost" className="w-full text-white/40 hover:text-white">
            <LogOut className="h-5 w-5 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
