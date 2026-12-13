import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';

const popularCities = [
  { name: 'Київ', lat: 50.4501, lon: 30.5234 },
  { name: 'Львів', lat: 49.842, lon: 24.0311 },
  { name: 'Одеса', lat: 46.4825, lon: 30.7233 },
  { name: 'Івано-Франківськ', lat: 48.9226, lon: 24.7111 },
];

export default function CitySearchScreen() {
  const { colors, changeCity } = useTheme();
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const searchCities = async () => {
    const cityName = query.trim();
    if (!cityName) {
      setMessage('Введіть назву міста.');
      setResults([]);
      return;
    }

    setLoading(true);
    setMessage('');
    setResults([]);
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=5&language=uk`,
      );
      if (!response.ok) {
        throw new Error(`Помилка пошуку: ${response.status}`);
      }
      const data = await response.json();
      const found = data.results || [];
      setResults(found);
      if (found.length === 0) {
        setMessage('Місто не знайдено. Спробуйте іншу назву.');
      }
    } catch (error) {
      setMessage('Не вдалося виконати пошук. Перевірте інтернет-з’єднання.');
    } finally {
      setLoading(false);
    }
  };

  const selectCity = async (city) => {
    await changeCity({
      name: city.name,
      lat: city.latitude ?? city.lat,
      lon: city.longitude ?? city.lon,
    });
    navigation.jumpTo('Погода');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <FlatList
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        data={results}
        keyExtractor={(item, index) =>
          `${item.latitude}-${item.longitude}-${index}`
        }
        ListHeaderComponent={
          <View>
            <Text style={[styles.title, { color: colors.text }]}>Пошук міста</Text>
            <View
              style={[
                styles.searchRow,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <TextInput
                value={query}
                onChangeText={setQuery}
                onSubmitEditing={searchCities}
                placeholder="Назва міста"
                placeholderTextColor={colors.subText}
                style={[styles.input, { color: colors.text }]}
                returnKeyType="search"
              />
              <TouchableOpacity
                style={[styles.searchButton, { backgroundColor: colors.primary }]}
                onPress={searchCities}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.searchButtonText}>Знайти</Text>
                )}
              </TouchableOpacity>
            </View>

            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Популярні міста
            </Text>
            <View style={styles.popularRow}>
              {popularCities.map((city) => (
                <TouchableOpacity
                  key={city.name}
                  style={[
                    styles.chip,
                    { backgroundColor: colors.card, borderColor: colors.border },
                  ]}
                  onPress={() => selectCity(city)}
                >
                  <Text style={[styles.chipText, { color: colors.text }]}>
                    {city.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {message ? (
              <Text style={[styles.message, { color: colors.subText }]}>
                {message}
              </Text>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.resultCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
            onPress={() => selectCity(item)}
          >
            <View style={styles.locationIcon}>
              <Text style={styles.locationIconText}>📍</Text>
            </View>
            <View style={styles.resultText}>
              <Text style={[styles.resultName, { color: colors.text }]}>
                {item.name}
              </Text>
              <Text style={[styles.resultCountry, { color: colors.subText }]}>
                {item.country || 'Країну не вказано'}
              </Text>
            </View>
            <Text style={[styles.chevron, { color: colors.subText }]}>›</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  title: { marginTop: 12, marginBottom: 16, fontSize: 28, fontWeight: '800' },
  searchRow: {
    height: 58,
    borderWidth: 1,
    borderRadius: 18,
    paddingLeft: 16,
    paddingRight: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: { flex: 1, height: '100%', fontSize: 16 },
  searchButton: {
    height: 46,
    minWidth: 82,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchButtonText: { color: '#FFFFFF', fontWeight: '700' },
  sectionTitle: { marginTop: 24, marginBottom: 12, fontSize: 18, fontWeight: '800' },
  popularRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  chipText: { fontSize: 13, fontWeight: '600' },
  message: { marginTop: 18, marginBottom: 10, textAlign: 'center' },
  resultCard: {
    height: 72,
    borderWidth: 1,
    borderRadius: 18,
    marginBottom: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EAF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationIconText: { fontSize: 20 },
  resultText: { flex: 1, marginLeft: 12 },
  resultName: { fontSize: 16, fontWeight: '700' },
  resultCountry: { marginTop: 3, fontSize: 13 },
  chevron: { fontSize: 32, lineHeight: 32 },
});
