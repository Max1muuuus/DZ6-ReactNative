import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ForecastScreen from '../screens/ForecastScreen';
import CitySearchScreen from '../screens/CitySearchScreen';
import QuotesScreen from '../screens/QuotesScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  const { colors, isDark } = useTheme();
  const navigationTheme = isDark
    ? {
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          background: colors.background,
          card: colors.card,
          text: colors.text,
          border: colors.border,
          primary: colors.primary,
        },
      }
    : {
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: colors.background,
          card: colors.card,
          text: colors.text,
          border: colors.border,
          primary: colors.primary,
        },
      };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.subText,
          tabBarStyle: {
            height: 68,
            paddingTop: 7,
            paddingBottom: 9,
            backgroundColor: colors.card,
            borderTopColor: colors.border,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '700',
          },
          tabBarIcon: ({ color, size, focused }) => {
            const icons = {
              Погода: focused ? 'cloud' : 'cloud-outline',
              Міста: focused ? 'location' : 'location-outline',
              Цитати: focused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline',
              Налаштування: focused ? 'settings' : 'settings-outline',
            };
            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Погода" component={ForecastScreen} />
        <Tab.Screen name="Міста" component={CitySearchScreen} />
        <Tab.Screen name="Цитати" component={QuotesScreen} />
        <Tab.Screen name="Налаштування" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
