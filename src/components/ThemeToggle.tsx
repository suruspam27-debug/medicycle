import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Dark mode (switch to light)' : 'Light mode (switch to dark)'}
      className="p-2 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] text-[#252A27] dark:text-[#E8EEE9] hover:bg-[#DCE7DE]/45 dark:hover:bg-[#354239]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#214E3D] dark:focus-visible:ring-[#7BAE8D] transition-colors shrink-0"
    >
      {isDark ? (
        <Moon className="w-4 h-4 text-[#7BAE8D]" aria-hidden="true" />
      ) : (
        <Sun className="w-4 h-4 text-[#214E3D]" aria-hidden="true" />
      )}
    </button>
  );
}
