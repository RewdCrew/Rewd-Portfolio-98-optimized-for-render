import { useState, useRef } from 'react';
import { Moon, Sun, Sparkles, Sunset, Waves, TreePine, Zap, Film, ScanLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme, Theme } from '@/contexts/theme-context';

const LONG_PRESS_DURATION = 500;

const themeIcons: Record<Theme, JSX.Element> = {
  light: <Moon className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />,
  dark: <Sun className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />,
  neon: <Zap className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-pink-400" />,
  sunset: <Sunset className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-orange-400" />,
  ocean: <Waves className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-cyan-400" />,
  forest: <TreePine className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-green-400" />,
  synthwave: <Sparkles className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-purple-400" />,
  greyscale: <Film className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-gray-400" />,
  xray: <ScanLine className="h-4 w-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-cyan-300" />,
};

const themeNames: Record<Theme, string> = {
  light: 'Light',
  dark: 'Dark',
  neon: 'Neon',
  sunset: 'Sunset',
  ocean: 'Ocean',
  forest: 'Forest',
  synthwave: 'Synthwave',
  greyscale: 'B&W Film',
  xray: 'X-Ray',
};

export default function ThemeToggle() {
  const { theme, isSpecialTheme, toggleTheme, cycleSpecialTheme, resetToBaseTheme } = useTheme();
  const [showTooltip, setShowTooltip] = useState(false);
  const pressTimer = useRef<NodeJS.Timeout | null>(null);
  const isLongPress = useRef(false);

  const handleMouseDown = () => {
    isLongPress.current = false;
    pressTimer.current = setTimeout(() => {
      isLongPress.current = true;
      cycleSpecialTheme();
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 1500);
    }, LONG_PRESS_DURATION);
  };

  const handleMouseUp = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
    
    if (!isLongPress.current) {
      if (isSpecialTheme) {
        resetToBaseTheme();
      } else {
        toggleTheme();
      }
    }
    isLongPress.current = false;
  };

  const handleMouseLeave = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        className="text-rewd-white hover:text-rewd-red transition-colors [text-shadow:_0_1px_3px_rgb(0_0_0_/_60%),_0_0_8px_rgb(0_0_0_/_40%)]"
        data-testid="theme-toggle"
      >
        {themeIcons[theme]}
      </Button>
      
      {showTooltip && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-black/80 text-white text-xs rounded-lg whitespace-nowrap animate-fade-in z-50">
          {themeNames[theme]} Mode
        </div>
      )}
    </div>
  );
}
