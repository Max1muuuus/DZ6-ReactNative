import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import quotes from '../data/quotes.json';
import { useTheme } from '../context/ThemeContext';

export default function QuotesScreen() {
  const { colors } = useTheme();
  const [quoteIndex, setQuoteIndex] = useState(0);

  const showNewQuote = () => {
    if (quotes.length <= 1) return;
    let nextIndex = quoteIndex;
    while (nextIndex === quoteIndex) {
      nextIndex = Math.floor(Math.random() * quotes.length);
    }
    setQuoteIndex(nextIndex);
  };

  const quote = quotes[quoteIndex];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Погода в словах</Text>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={styles.quoteIcon}>{quote.icon}</Text>
          <Text style={[styles.quote, { color: colors.text }]}>
            „{quote.text}“
          </Text>
          <View style={[styles.authorLine, { backgroundColor: colors.border }]} />
          <Text style={[styles.author, { color: colors.subText }]}>
            {quote.author}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={showNewQuote}
        >
          <Text style={styles.buttonText}>Нова цитата</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: { marginTop: 12, marginBottom: 20, fontSize: 28, fontWeight: '800' },
  card: {
    minHeight: 390,
    borderWidth: 1,
    borderRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quoteIcon: { marginBottom: 30, fontSize: 72 },
  quote: {
    fontSize: 23,
    lineHeight: 34,
    fontWeight: '700',
    textAlign: 'center',
  },
  authorLine: { width: 48, height: 3, borderRadius: 2, marginVertical: 22 },
  author: { fontSize: 15, fontWeight: '600', textAlign: 'center' },
  button: {
    height: 56,
    borderRadius: 17,
    marginTop: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
});
