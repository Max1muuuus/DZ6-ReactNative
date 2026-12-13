import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import DailyCard from '../components/DailyCard';
import { getWeatherInfo } from '../components/WeatherIcon';
import { useTheme } from '../context/ThemeContext';

export default function ForecastScreen() {
  const { colors, selectedCity, temperatureUnit, isReady } = useTheme();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadWeather = useCallback(async () => {
    if (!isReady) return;
    setLoading(true);
    setError('');

    try {
      const unitParam = temperatureUnit === 'fahrenheit'
        ? '&temperature_unit=fahrenheit'
        : '';
      const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${selectedCity.lat}&longitude=${selectedCity.lon}` +
        `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto${unitParam}`;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Сервіс повернув помилку ${response.status}`);
      }

      const data = await response.json();
      if (!data.current || !data.daily) {
        throw new Error('Неповні дані погоди');
      }
      setWeather(data);
    } catch (requestError) {
      setWeather(null);
      setError(
        requestError.message === 'Неповні дані погоди'
          ? 'Не вдалося правильно прочитати дані погоди.'
          : 'Немає доступу до інтернету або сервіс погоди тимчасово недоступний.',
      );
    } finally {
      setLoading(false);
    }
  }, [isReady, selectedCity, temperatureUnit]);

  useFocusEffect(
    useCallback(() => {
      loadWeather();
    }, [loadWeather]),
  );

  const symbol = temperatureUnit === 'fahrenheit' ? '°F' : '°C';
  const [icon, weatherDescription] = getWeatherInfo(
    weather?.current?.weather_code,
  );

  if (!isReady || loading) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.subText }]}>
          Завантаження погоди…
        </Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={styles.errorIcon}>☁️</Text>
        <Text style={[styles.errorTitle, { color: colors.text }]}>
          Не вдалося завантажити погоду
        </Text>
        <Text style={[styles.errorText, { color: colors.subText }]}>{error}</Text>
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: colors.primary }]}
          onPress={loadWeather}
        >
          <Text style={styles.retryText}>Спробувати ще раз</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const forecast = weather.daily.time.map((date, index) => ({
    date,
    weatherCode: weather.daily.weather_code[index],
    minTemperature: weather.daily.temperature_2m_min[index],
    maxTemperature: weather.daily.temperature_2m_max[index],
  }));

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <FlatList
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={loadWeather}
            tintColor={colors.primary}
          />
        }
        data={forecast}
        keyExtractor={(item) => item.date}
        ListHeaderComponent={
          <View>
            <Text style={[styles.cityLabel, { color: colors.subText }]}>
              Поточна локація
            </Text>
            <Text style={[styles.cityName, { color: colors.text }]}>
              {selectedCity.name}
            </Text>

            <View
              style={[
                styles.heroCard,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View style={styles.heroTop}>
                <View>
                  <Text style={[styles.temperature, { color: colors.text }]}>
                    {Math.round(weather.current.temperature_2m)}{symbol}
                  </Text>
                  <Text style={[styles.description, { color: colors.subText }]}>
                    {weatherDescription}
                  </Text>
                </View>
                <Text style={styles.heroIcon}>{icon}</Text>
              </View>

              <View style={[styles.details, { borderTopColor: colors.border }]}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailIcon}>💧</Text>
                  <Text style={[styles.detailLabel, { color: colors.subText }]}>
                    Вологість
                  </Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>
                    {weather.current.relative_humidity_2m}%
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailIcon}>💨</Text>
                  <Text style={[styles.detailLabel, { color: colors.subText }]}>
                    Вітер
                  </Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>
                    {Math.round(weather.current.wind_speed_10m)} км/год
                  </Text>
                </View>
              </View>
            </View>

            <Text style={[styles.forecastTitle, { color: colors.text }]}>
              Прогноз на тиждень
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <DailyCard
            date={item.date}
            weatherCode={item.weatherCode}
            minTemperature={item.minTemperature}
            maxTemperature={item.maxTemperature}
            unit={temperatureUnit}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  loadingText: { marginTop: 12, fontSize: 15 },
  errorIcon: { fontSize: 64 },
  errorTitle: { marginTop: 16, fontSize: 21, fontWeight: '800', textAlign: 'center' },
  errorText: { marginTop: 8, marginBottom: 20, lineHeight: 21, textAlign: 'center' },
  retryButton: { borderRadius: 14, paddingHorizontal: 22, paddingVertical: 13 },
  retryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  cityLabel: { marginTop: 12, fontSize: 13, fontWeight: '600' },
  cityName: { marginTop: 4, marginBottom: 16, fontSize: 28, fontWeight: '800' },
  heroCard: { borderWidth: 1, borderRadius: 28, padding: 22 },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  temperature: { fontSize: 58, lineHeight: 68, fontWeight: '800', letterSpacing: -2 },
  description: { marginTop: 2, fontSize: 17, fontWeight: '600' },
  heroIcon: { fontSize: 74 },
  details: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    flexDirection: 'row',
  },
  detailItem: { flex: 1 },
  detailIcon: { fontSize: 22 },
  detailLabel: { marginTop: 5, fontSize: 12 },
  detailValue: { marginTop: 2, fontSize: 15, fontWeight: '700' },
  forecastTitle: { marginTop: 24, marginBottom: 12, fontSize: 20, fontWeight: '800' },
});
