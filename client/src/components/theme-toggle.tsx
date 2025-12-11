import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/theme-context';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="text-rewd-white hover:text-rewd-red transition-colors [text-shadow:_0_1px_3px_rgb(0_0_0_/_60%),_0_0_8px_rgb(0_0_0_/_40%)]"
      data-testid="theme-toggle"
    >
      {theme === 'light' ? (
        <Moon className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
      ) : (
        <Sun className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
      )}
    </Button>
  );
}