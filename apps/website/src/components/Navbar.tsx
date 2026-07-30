
import { Button } from "@/shared/components/ui/Button";
import { ThemeSwitcher } from "@/shared/components/ui/ThemeSwitcher";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="text-xl font-bold tracking-tighter">CONTROL TICKETS</a>
          <div className="hidden md:flex gap-6 text-sm font-medium text-muted">
            <a href="/events" className="hover:text-white transition-colors">Events</a>
            <a href="#" className="hover:text-white transition-colors">Organizers</a>
            <a href="#" className="hover:text-white transition-colors">About</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <Button variant="ghost" className="mr-4">Sign In</Button>
          </div>
          <ThemeSwitcher />
          <Button variant="primary" size="sm">Get Started</Button>
        </div>
      </div>
    </nav>
  );
}
