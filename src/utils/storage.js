import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  city: 'selectedCity',
  theme: 'appTheme',
  unit: 'temperatureUnit',
};

export async function saveCity(city) {
  try {
    await AsyncStorage.setItem(KEYS.city, JSON.stringify(city));
  } catch (error) {
    console.error('Не вдалося зберегти місто:', error);
  }
}

export async function getCity() {
  try {
    const value = await AsyncStorage.getItem(KEYS.city);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error('Не вдалося отримати місто:', error);
    return null;
  }
}

export async function saveTheme(theme) {
  try {
    await AsyncStorage.setItem(KEYS.theme, theme);
  } catch (error) {
    console.error('Не вдалося зберегти тему:', error);
  }
}

export async function getTheme() {
  try {
    return (await AsyncStorage.getItem(KEYS.theme)) || null;
  } catch (error) {
    console.error('Не вдалося отримати тему:', error);
    return null;
  }
}

export async function saveTemperatureUnit(unit) {
  try {
    await AsyncStorage.setItem(KEYS.unit, unit);
  } catch (error) {
    console.error('Не вдалося зберегти одиниці температури:', error);
  }
}

export async function getTemperatureUnit() {
  try {
    return (await AsyncStorage.getItem(KEYS.unit)) || null;
  } catch (error) {
    console.error('Не вдалося отримати одиниці температури:', error);
    return null;
  }
}

export async function resetSettings() {
  try {
    await AsyncStorage.multiRemove([KEYS.city, KEYS.theme, KEYS.unit]);
  } catch (error) {
    console.error('Не вдалося скинути налаштування:', error);
  }
}
