"use client";

import React from 'react';
import { useTheme, ThemeName, themeColors } from '@/contexts/ThemeContext';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Palette } from 'lucide-react';
import { useScopedI18n } from '@/locales/client';

const themeIcons: Record<ThemeName, string> = {
  cyberpunk: '🌆',
  matrix: '💚',
  tron: '🔵',
  blade: '🔴',
  modern: '⬜',
  radioactive: '☢️',
  rgbBloom: '🌈',
};

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const t = useScopedI18n('themes');
  
  const themes: { key: ThemeName; label: string }[] = [
    { key: 'cyberpunk', label: t('cyberpunk') },
    { key: 'matrix', label: t('matrix') },
    { key: 'tron', label: t('tron') },
    { key: 'blade', label: t('blade') },
    { key: 'modern', label: t('modern') },
    { key: 'radioactive', label: t('radioactive') },
    { key: 'rgbBloom', label: t('rgbBloom') },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="border-2 text-[var(--theme-primary)] bg-[var(--theme-bg)] font-extrabold uppercase tracking-wider h-6 sm:h-7 px-1.5 text-[0.80rem] sm:text-[0.90rem]"
          style={{ 
            borderColor: 'var(--theme-border)',
            boxShadow: 'var(--theme-glow)'
          }}
        >
          <Palette className="mr-1 h-3 w-3" style={{ color: 'var(--theme-primary)' }} />
          {themeIcons[theme]} {t('title')}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="w-48"
        style={{ 
          backgroundColor: 'var(--theme-bg)', 
          borderColor: 'var(--theme-border)',
          color: 'var(--theme-text)'
        }}
      >
        {themes.map(({ key, label }) => (
          <DropdownMenuItem
            key={key}
            onClick={() => setTheme(key)}
            className={`cursor-pointer flex items-center gap-2 ${theme === key ? 'font-bold' : ''}`}
            style={{ 
              color: theme === key ? themeColors[key].primary : 'var(--theme-text)',
              backgroundColor: theme === key ? 'rgba(255,255,255,0.1)' : 'transparent'
            }}
          >
            <span className="text-lg">{themeIcons[key]}</span>
            <span 
              className="w-3 h-3 rounded-full mr-1"
              style={{ backgroundColor: themeColors[key].primary }}
            />
            {label}
            {theme === key && <span className="ml-auto">✓</span>}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
