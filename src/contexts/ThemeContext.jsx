import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('moodGarden-theme');
    return saved ? JSON.parse(saved) : false;
  });

  const [isMusicEnabled, setIsMusicEnabled] = useState(() => {
    const saved = localStorage.getItem('moodGarden-music');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('moodGarden-theme', JSON.stringify(isDarkMode));
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('moodGarden-music', JSON.stringify(isMusicEnabled));
  }, [isMusicEnabled]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const toggleMusic = () => {
    setIsMusicEnabled(prev => !prev);
  };

  const value = {
    isDarkMode,
    isMusicEnabled,
    toggleTheme,
    toggleMusic
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}; 