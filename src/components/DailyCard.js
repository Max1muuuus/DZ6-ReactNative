import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getWeatherInfo } from './WeatherIcon';

export default function DailyCard({ date, weatherCode, minTemperature, maxTemperature, unit }) {
  const { colors } = useTheme();
  const [icon] = getWeatherInfo(weatherCode);
  const dateObject = new Date(`${date}T12:00:00`);
  const dayName = dateObject.toLocaleDateString('uk-UA', { weekday: 'short' });
  const dateLabel = dateObject.toLocaleDateString('uk-UA', {
    day: '2-digit',
    month: 'short',
  });
  const symbol = unit === 'fahrenheit' ? '°F' : '°C';

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View>
        <Text style={[styles.day, { color: colors.text }]}>
          {dayName.charAt(0).toUpperCase() + dayName.slice(1)}
        </Text>
        <Text style={[styles.date, { color: colors.subText }]}>{dateLabel}</Text>
      </View>
      <Text style={styles.icon}>{icon}</Text>
      <View style={styles.temperatureRow}>
        <Text style={[styles.max, { color: colors.text }]}>
          {Math.round(maxTemperature)}{symbol}
        </Text>
        <Text style={[styles.min, { color: colors.subText }]}>
          {Math.round(minTemperature)}{symbol}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 86,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  day: {
    fontSize: 16,
    fontWeight: '700',
  },
  date: {
    marginTop: 4,
    fontSize: 13,
  },
  icon: {
    fontSize: 34,
  },
  temperatureRow: {
    minWidth: 74,
    alignItems: 'flex-end',
  },
  max: {
    fontSize: 20,
    fontWeight: '800',
  },
  min: {
    marginTop: 3,
    fontSize: 14,
  },
});
