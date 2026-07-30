
import { Button } from "@/shared/components/ui/Button";
import { LayoutDashboard, Ticket, Users, BarChart3, Settings, LogOut } from "lucide-react";

export default function AdminSidebar() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/" },
    { name: "Tickets", icon: Ticket, href: "/tickets" },
    { name: "Organizers", icon: Users, href: "/organizers" },
    { name: "Analytics", icon: BarChart3, href: "/analytics" },
    { name: "Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <aside className="w-64 bg-black border-r border-white/10 h-screen sticky top-0 p-6 flex flex-col">
      <div className="mb-10">
        <span className="text-xl font-bold tracking-tighter text-primary">ADMIN</span>
      </div>
      <nav className="flex-1 space-y-4">
        {menuItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="flex items-center gap-4 px-4 py-3 rounded-xl text-muted hover:bg-white/5 hover:text-white transition-all"
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </a>
        ))}
      </nav>
      <div className="mt-auto pt-6 border-t border-white/10">
        <button className="flex items-center gap-4 px-4 py-3 w-full text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
}
