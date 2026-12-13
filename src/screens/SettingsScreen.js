import React from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen() {
  const {
    theme,
    isDark,
    colors,
    temperatureUnit,
    changeTheme,
    changeTemperatureUnit,
    resetAllSettings,
  } = useTheme();

  const reset = () => {
    Alert.alert(
      'Скинути налаштування?',
      'Тема, одиниці температури та вибране місто повернуться до стандартних значень.',
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Скинути',
          style: 'destructive',
          onPress: resetAllSettings,
        },
      ],
    );
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Налаштування</Text>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={styles.settingText}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>
                Темна тема
              </Text>
              <Text style={[styles.settingSubtitle, { color: colors.subText }]}>
                {isDark ? 'Dark' : 'Light'}
              </Text>
            </View>
            <Switch
              value={theme === 'dark'}
              onValueChange={(value) => changeTheme(value ? 'dark' : 'light')}
              trackColor={{ false: '#C9CFD6', true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.separator, { backgroundColor: colors.border }]} />

          <View style={styles.settingColumn}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>
              Одиниці температури
            </Text>
            <View
              style={[
                styles.segment,
                { backgroundColor: colors.background, borderColor: colors.border },
              ]}
            >
              {[
                { value: 'celsius', label: '°C' },
                { value: 'fahrenheit', label: '°F' },
              ].map((unit) => {
                const active = temperatureUnit === unit.value;
                return (
                  <TouchableOpacity
                    key={unit.value}
                    style={[
                      styles.segmentButton,
                      active && { backgroundColor: colors.primary },
                    ]}
                    onPress={() => changeTemperatureUnit(unit.value)}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        { color: active ? '#FFFFFF' : colors.subText },
                      ]}
                    >
                      {unit.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.resetButton,
            { backgroundColor: colors.card, borderColor: '#FF5A5F' },
          ]}
          onPress={reset}
        >
          <Text style={styles.resetText}>Скинути налаштування</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20 },
  title: { marginTop: 12, marginBottom: 20, fontSize: 28, fontWeight: '800' },
  card: { borderWidth: 1, borderRadius: 22, paddingHorizontal: 16 },
  settingRow: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingText: { flex: 1 },
  settingTitle: { fontSize: 17, fontWeight: '700' },
  settingSubtitle: { marginTop: 4, fontSize: 13 },
  separator: { height: 1 },
  settingColumn: { paddingVertical: 18 },
  segment: {
    height: 48,
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 14,
    padding: 4,
    flexDirection: 'row',
  },
  segmentButton: {
    flex: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: { fontSize: 16, fontWeight: '800' },
  resetButton: {
    height: 56,
    borderWidth: 1,
    borderRadius: 17,
    marginTop: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: { color: '#FF5A5F', fontSize: 16, fontWeight: '800' },
});
