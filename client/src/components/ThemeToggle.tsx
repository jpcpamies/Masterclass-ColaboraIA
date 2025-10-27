import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Function to determine theme based on time of day
  const getTimeBasedTheme = (): "light" | "dark" => {
    const hour = new Date().getHours();
    // Dark mode from 20:00 (8 PM) to 06:00 (6 AM)
    return (hour >= 20 || hour < 6) ? "dark" : "light";
  };

  useEffect(() => {
    // Check if user has manually set a preference
    const manualTheme = localStorage.getItem("theme-manual") as "light" | "dark" | null;
    
    // If manual preference exists, use it; otherwise use time-based theme
    const initialTheme = manualTheme || getTimeBasedTheme();
    
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    // Save as manual preference to override time-based theme
    localStorage.setItem("theme-manual", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      data-testid="button-theme-toggle"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <Moon className="h-5 w-5" />
      ) : (
        <Sun className="h-5 w-5" />
      )}
    </Button>
  );
}
