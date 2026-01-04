import React, { createContext, useContext, useEffect, useState } from 'react';

type BaseTheme = 'light' | 'dark';
type SpecialTheme = 'neon' | 'sunset' | 'ocean' | 'forest' | 'synthwave' | 'greyscale' | 'xray';
export type Theme = BaseTheme | SpecialTheme;

const SPECIAL_THEMES: SpecialTheme[] = ['neon', 'sunset', 'ocean', 'forest', 'synthwave', 'greyscale', 'xray'];

interface ThemeContextType {
  theme: Theme;
  baseTheme: BaseTheme;
  isSpecialTheme: boolean;
  toggleTheme: () => void;
  cycleSpecialTheme: () => void;
  resetToBaseTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [baseTheme, setBaseTheme] = useState<BaseTheme>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    const savedBaseTheme = localStorage.getItem('baseTheme') as BaseTheme | null;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    
    const initialBaseTheme = savedBaseTheme || systemTheme;
    const initialTheme = savedTheme || initialBaseTheme;
    
    setBaseTheme(initialBaseTheme);
    setTheme(initialTheme);
    updateDocumentClass(initialTheme);
  }, []);

  const updateDocumentClass = (newTheme: Theme) => {
    const html = document.documentElement;
    html.classList.remove('dark', 'neon', 'sunset', 'ocean', 'forest', 'synthwave', 'greyscale', 'xray');
    
    if (newTheme === 'dark') {
      html.classList.add('dark');
    } else if (SPECIAL_THEMES.includes(newTheme as SpecialTheme)) {
      html.classList.add(newTheme);
    }
  };

  const toggleTheme = () => {
    const newBaseTheme = baseTheme === 'light' ? 'dark' : 'light';
    setBaseTheme(newBaseTheme);
    setTheme(newBaseTheme);
    localStorage.setItem('theme', newBaseTheme);
    localStorage.setItem('baseTheme', newBaseTheme);
    updateDocumentClass(newBaseTheme);
  };

  const cycleSpecialTheme = () => {
    const currentIndex = SPECIAL_THEMES.indexOf(theme as SpecialTheme);
    const nextIndex = (currentIndex + 1) % SPECIAL_THEMES.length;
    const newTheme = SPECIAL_THEMES[nextIndex];
    
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    updateDocumentClass(newTheme);
  };

  const resetToBaseTheme = () => {
    setTheme(baseTheme);
    localStorage.setItem('theme', baseTheme);
    updateDocumentClass(baseTheme);
  };

  const isSpecialTheme = SPECIAL_THEMES.includes(theme as SpecialTheme);

  return (
    <ThemeContext.Provider value={{ theme, baseTheme, isSpecialTheme, toggleTheme, cycleSpecialTheme, resetToBaseTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
