import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ showLabel = false, className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const destinationLabel = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={destinationLabel}
      title={destinationLabel}
      data-theme-state={theme}
      className={`theme-toggle ${showLabel ? "theme-toggle-with-label" : ""} ${className}`.trim()}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        <Sun
          className={`theme-icon theme-icon-sun ${isDark ? "is-hidden" : "is-active"}`}
          size={17}
        />
        <Moon
          className={`theme-icon theme-icon-moon ${isDark ? "is-active" : "is-hidden"}`}
          size={17}
        />
      </span>
      {showLabel && (
        <span className="theme-toggle-text">{isDark ? "Light Mode" : "Dark Mode"}</span>
      )}
    </button>
  );
}
