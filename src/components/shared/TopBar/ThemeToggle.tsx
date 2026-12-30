import React from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "kalki-ui";
import { useTheme } from "@/context/ThemeContext";

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="docs-icon h-9 w-9 p-0 hover:scale-100"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun className="h-[17px] w-[17px] text-foreground" />
      ) : (
        <Moon className="h-[17px] w-[17px] text-foreground" />
      )}
    </Button>
  );
};
