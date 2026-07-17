"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  // Determine active theme on component mount
  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    
    if (nextTheme === "light") {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
    
    setTheme(nextTheme);
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className="h-9 w-9 rounded-lg border-border hover:bg-muted/40 transition-all group duration-300 active:scale-95"
      title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
    >
      {theme === "light" ? (
        <Moon className="h-[18px] w-[18px] text-muted-foreground hover:text-foreground transition-all duration-300 group-hover:rotate-[20deg] group-hover:scale-110" />
      ) : (
        <Sun className="h-[18px] w-[18px] text-primary hover:text-primary-foreground transition-all duration-300 group-hover:rotate-[90deg] group-hover:scale-110" />
      )}
      <span className="sr-only">Toggle Theme</span>
    </Button>
  );
}
