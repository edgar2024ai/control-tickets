
import { Bell, Search } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { ThemeSwitcher } from "@/shared/components/ui/ThemeSwitcher";

interface AdminHeaderProps {
  onLogout?: () => void;
}

export default function AdminHeader({ onLogout }: AdminHeaderProps) {
  return (
    <header className="h-16 border-b border-white/10 bg-black/50 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-40">
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
        <input 
          placeholder="Search anything..." 
          className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm outline-none focus:border-primary/50 transition-all"
        />
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-muted hover:text-white"><Bell size={20} /></button>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-white/60 hidden sm:block">Admin</span>
          <ThemeSwitcher />
          <button 
            onClick={onLogout}
            className="w-8 h-8 rounded-full bg-apple-green/20 border border-apple-green/50 flex items-center justify-center hover:bg-apple-green hover:text-black transition-colors"
          >
            <span className="text-xs font-bold">A</span>
          </button>
        </div>
      </div>
    </header>
  );
}
