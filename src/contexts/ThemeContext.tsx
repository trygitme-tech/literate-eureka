"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type ThemeName = 'cyberpunk' | 'matrix' | 'tron' | 'blade' | 'modern' | 'radioactive' | 'rgbBloom';

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'ctf-writeup-theme';

// Helper function to convert hex to RGB string
function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '0, 0, 0';
}

// Helper function to convert hex to HSL string for Tailwind
function hexToHsl(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '0 0% 0%';
  
  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  
  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);
  
  return `${h} ${s}% ${l}%`;
}

export const themeColors: Record<ThemeName, { primary: string; bg: string; accent: string; text: string; border: string; glow: string }> = {
  cyberpunk: {
    primary: '#ff00ff',
    bg: '#000000',
    accent: '#00ffff',
    text: '#ff00ff',
    border: '#ff00ff',
    glow: '0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 30px #ff00ff'
  },
  matrix: {
    primary: '#00ff00',
    bg: '#000000',
    accent: '#00ff00',
    text: '#00ff00',
    border: '#00ff00',
    glow: '0 0 10px #00ff00, 0 0 20px #00ff00, 0 0 30px #00ff00'
  },
  tron: {
    primary: '#00d4ff',
    bg: '#000000',
    accent: '#ff6600',
    text: '#00d4ff',
    border: '#00d4ff',
    glow: '0 0 10px #00d4ff, 0 0 20px #00d4ff, 0 0 30px #00d4ff'
  },
  blade: {
    primary: '#ff3300',
    bg: '#000000',
    accent: '#ff6633',
    text: '#ff3300',
    border: '#ff3300',
    glow: '0 0 10px #ff3300, 0 0 20px #ff3300, 0 0 30px #ff3300'
  },
  modern: {
    primary: '#8b7355',
    bg: 'rgb(255, 228, 181)',
    accent: '#6b5344',
    text: '#5a4a3a',
    border: '#8b7355',
    glow: '0 0 8px rgba(139, 115, 85, 0.3), 0 0 15px rgba(139, 115, 85, 0.2)'
  },
  radioactive: {
    primary: '#ffff00',
    bg: '#000000',
    accent: '#ffff00',
    text: '#ffff00',
    border: '#ffff00',
    glow: '0 0 10px #ffff00, 0 0 20px #ffff00, 0 0 30px #ffff00'
  },
  rgbBloom: {
    primary: '#ff0080',
    bg: '#000000',
    accent: '#00ff80',
    text: '#ffffff',
    border: '#8000ff',
    glow: '0 0 15px #ff0080, 0 0 30px #00ff80, 0 0 45px #8000ff'
  }
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>('matrix');
  const [mounted, setMounted] = useState(false);

  // Helper function to convert hex to RGB
  const hexToRgb = (hex: string): string => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : '0, 0, 0';
  };

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeName | null;
    if (saved && themeColors[saved]) {
      setThemeState(saved);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    const colors = themeColors[theme];
    
    // Set custom theme variables
    document.documentElement.style.setProperty('--theme-primary', colors.primary);
    document.documentElement.style.setProperty('--theme-bg', colors.bg);
    document.documentElement.style.setProperty('--theme-accent', colors.accent);
    document.documentElement.style.setProperty('--theme-text', colors.text);
    document.documentElement.style.setProperty('--theme-border', colors.border);
    document.documentElement.style.setProperty('--theme-glow', colors.glow);
    
    // Set RGB versions for opacity support
    document.documentElement.style.setProperty('--theme-primary-rgb', hexToRgb(colors.primary));
    document.documentElement.style.setProperty('--theme-border-rgb', hexToRgb(colors.border));
    
    // Convert hex colors to HSL for Tailwind CSS variables
    const bgHsl = hexToHsl(colors.bg);
    const textHsl = hexToHsl(colors.text);
    const primaryHsl = hexToHsl(colors.primary);
    const accentHsl = hexToHsl(colors.accent);
    const borderHsl = hexToHsl(colors.border);
    
    // Update Tailwind CSS variables to match theme
    document.documentElement.style.setProperty('--background', bgHsl);
    document.documentElement.style.setProperty('--foreground', textHsl);
    document.documentElement.style.setProperty('--primary', primaryHsl);
    document.documentElement.style.setProperty('--primary-foreground', bgHsl);
    document.documentElement.style.setProperty('--accent', accentHsl);
    document.documentElement.style.setProperty('--accent-foreground', bgHsl);
    document.documentElement.style.setProperty('--border', borderHsl);
    document.documentElement.style.setProperty('--input', bgHsl);
    document.documentElement.style.setProperty('--ring', primaryHsl);
    
    // Card and popover
    document.documentElement.style.setProperty('--card', bgHsl);
    document.documentElement.style.setProperty('--card-foreground', textHsl);
    document.documentElement.style.setProperty('--popover', bgHsl);
    document.documentElement.style.setProperty('--popover-foreground', textHsl);
    
    // Secondary and muted
    document.documentElement.style.setProperty('--secondary', bgHsl);
    document.documentElement.style.setProperty('--secondary-foreground', textHsl);
    document.documentElement.style.setProperty('--muted', bgHsl);
    document.documentElement.style.setProperty('--muted-foreground', textHsl);
    
    // Update body class for theme-specific styles
    document.body.className = document.body.className.replace(/theme-\w+/g, '');
    document.body.classList.add(`theme-${theme}`);
  }, [theme, mounted]);

  const setTheme = (newTheme: ThemeName) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
