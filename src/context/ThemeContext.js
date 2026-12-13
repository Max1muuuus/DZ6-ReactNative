import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  getCity,
  getTemperatureUnit,
  getTheme,
  resetSettings,
  saveCity,
  saveTemperatureUnit,
  saveTheme,
} from '../utils/storage';

export const DEFAULT_CITY = {
  name: 'Івано-Франківськ',
  lat: 48.9226,
  lon: 24.7111,
};

const lightColors = {
  background: '#F2F5F8',
  card: '#FFFFFF',
  text: '#1A1A1A',
  subText: '#666666',
  primary: '#007AFF',
  border: '#E0E0E0',
};

const darkColors = {
  background: '#121212',
  card: '#1E1E1E',
  text: '#FFFFFF',
  subText: '#AAAAAA',
  primary: '#0A84FF',
  border: '#333333',
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [temperatureUnit, setTemperatureUnit] = useState('celsius');
  const [selectedCity, setSelectedCity] = useState(DEFAULT_CITY);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadSettings() {
      const [savedTheme, savedUnit, savedCity] = await Promise.all([
        getTheme(),
        getTemperatureUnit(),
        getCity(),
      ]);

      if (!mounted) return;
      setTheme(savedTheme === 'dark' ? 'dark' : 'light');
      setTemperatureUnit(savedUnit === 'fahrenheit' ? 'fahrenheit' : 'celsius');
      setSelectedCity(savedCity || DEFAULT_CITY);
      setIsReady(true);
    }

    loadSettings();
    return () => {
      mounted = false;
    };
  }, []);

  const changeTheme = async (nextTheme) => {
    setTheme(nextTheme);
    await saveTheme(nextTheme);
  };

  const changeTemperatureUnit = async (nextUnit) => {
    setTemperatureUnit(nextUnit);
    await saveTemperatureUnit(nextUnit);
  };

  const changeCity = async (city) => {
    setSelectedCity(city);
    await saveCity(city);
  };

  const resetAllSettings = async () => {
    await resetSettings();
    setTheme('light');
    setTemperatureUnit('celsius');
    setSelectedCity(DEFAULT_CITY);
  };

  const value = {
    theme,
    isDark: theme === 'dark',
    colors: theme === 'dark' ? darkColors : lightColors,
    temperatureUnit,
    selectedCity,
    isReady,
    changeTheme,
    changeTemperatureUnit,
    changeCity,
    resetAllSettings,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme потрібно використовувати всередині ThemeProvider');
  }
  return context;
}
