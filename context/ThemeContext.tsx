
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type ThemeMode = 'light' | 'dark';
type AccentColor = 'teal' | 'blue' | 'purple' | 'red' | 'orange' | 'cyan';

interface ThemeContextType {
  mode: ThemeMode;
  toggleMode: () => void;
  accent: AccentColor;
  setAccent: (color: AccentColor) => void;
  lowSpecMode: boolean;
  toggleLowSpecMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Define Palettes (Tailwind 50-950)
const PALETTES: Record<AccentColor, Record<number, string>> = {
  teal: {
    50: '240 253 250', 100: '204 251 241', 200: '153 246 228', 300: '94 234 212', 400: '45 212 191',
    500: '20 184 166', 600: '13 148 136', 700: '15 118 110', 800: '17 94 89', 900: '19 78 74', 950: '4 47 46'
  },
  blue: {
    50: '239 246 255', 100: '219 234 254', 200: '191 219 254', 300: '147 197 253', 400: '96 165 250',
    500: '59 130 246', 600: '37 99 235', 700: '29 78 216', 800: '30 64 175', 900: '30 58 138', 950: '23 37 84'
  },
  purple: {
    50: '250 245 255', 100: '243 232 255', 200: '233 213 255', 300: '216 180 254', 400: '192 132 252',
    500: '168 85 247', 600: '147 51 234', 700: '126 34 206', 800: '107 33 168', 900: '88 28 135', 950: '59 7 100'
  },
  red: {
    50: '254 242 242', 100: '254 226 226', 200: '254 202 202', 300: '252 165 165', 400: '248 113 113',
    500: '239 68 68', 600: '220 38 38', 700: '185 28 28', 800: '153 27 27', 900: '127 29 29', 950: '69 10 10'
  },
  orange: {
    50: '255 247 237', 100: '255 237 213', 200: '254 215 170', 300: '253 186 116', 400: '251 146 60',
    500: '249 115 22', 600: '234 88 12', 700: '194 65 12', 800: '154 52 18', 900: '124 45 18', 950: '67 20 7'
  },
  cyan: {
    50: '236 254 255', 100: '207 250 254', 200: '165 243 252', 300: '103 232 249', 400: '34 211 238',
    500: '6 182 212', 600: '8 145 178', 700: '14 116 144', 800: '21 94 117', 900: '22 78 99', 950: '8 51 68'
  }
};

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Theme Mode
  const [mode, setMode] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme_mode');
      return (saved === 'dark' || saved === 'light') ? saved : 'dark'; // Default to dark for gaming vibes
    }
    return 'dark';
  });

  // Accent Color
  const [accent, setAccent] = useState<AccentColor>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme_accent');
      // Validate that saved is a valid AccentColor key
      if (saved && Object.keys(PALETTES).includes(saved)) {
        return saved as AccentColor;
      }
    }
    return 'teal';
  });

  // Low Spec Mode (Performance)
  const [lowSpecMode, setLowSpecMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('low_spec_mode');
        // Auto-detect slow connection or save-data preference
        // @ts-ignore
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if (connection && (connection.saveData || connection.effectiveType === '2g' || connection.effectiveType === '3g')) {
            return true;
        }
        return saved === 'true';
    }
    return false;
  });

  // Apply Theme Mode
  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme_mode', mode);
  }, [mode]);

  // Apply Accent Color Variables
  useEffect(() => {
    const root = document.documentElement;
    const palette = PALETTES[accent];
    
    Object.entries(palette).forEach(([shade, value]) => {
      root.style.setProperty(`--color-brand-${shade}`, value as string);
    });
    
    localStorage.setItem('theme_accent', accent);
  }, [accent]);

  // Persist Low Spec Mode
  useEffect(() => {
    localStorage.setItem('low_spec_mode', String(lowSpecMode));
  }, [lowSpecMode]);

  const toggleMode = () => setMode(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleLowSpecMode = () => setLowSpecMode(prev => !prev);

  return (
    <ThemeContext.Provider value={{ mode, toggleMode, accent, setAccent, lowSpecMode, toggleLowSpecMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
