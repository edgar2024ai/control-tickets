import React from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./Button";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      className="bg-white/5 border border-white/10 p-2 rounded-full hover:bg-white/10 transition-all"
      onClick={() => setTheme(theme === "dark" ? "light" : theme === "light" ? "system" : "dark")}
    >
      {theme === "dark" ? <Sun className="h-4 w-4 text-apple-green" /> : theme === "light" ? <Moon className="h-4 w-4 text-apple-green" /> : <Monitor className="h-4 w-4 text-apple-green" />}
    </Button>
  );
}

