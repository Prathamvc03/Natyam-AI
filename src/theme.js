import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

const lightTheme = {
  colors: {
    maroon: '#800000',
    maroonDark: '#4f0000',
    gold: '#FFD700',
    black: '#1A1A1A',
    white: '#FFFFFF',
    background: '#fff8f5',
    card: '#fffaf6',
    text: '#1A1A1A',
    textSecondary: '#666666',
    border: '#E0E0E0',
    shadow: '#000000',
    success: '#4CAF50',
    error: '#F44336',
  },
  fonts: {
    heading: 'serif',
    body: 'System',
  }
};

const darkTheme = {
  colors: {
    maroon: '#CC6666',
    maroonDark: '#AA4444',
    gold: '#FFD700',
    black: '#1A1A1A',
    white: '#FFFFFF',
    background: '#121212',
    card: '#1E1E1E',
    text: '#FFFFFF',
    textSecondary: '#AAAAAA',
    border: '#333333',
    shadow: '#000000',
    success: '#66BB6A',
    error: '#EF5350',
  },
  fonts: {
    heading: 'serif',
    body: 'System',
  }
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [fontScale, setFontScale] = useState(1); // 0.8 .. 1.4

  const theme = isDark ? darkTheme : lightTheme;

  const value = {
    theme,
    isDark,
    setIsDark,
    fontScale,
    setFontScale,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
