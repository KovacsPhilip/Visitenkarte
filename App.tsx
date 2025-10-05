import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View, Image, Platform } from 'react-native';
import AppLoading from 'expo-app-loading';
import * as Font from 'expo-font';

// ----------------------
// Custom Fonts laden
// ----------------------
const fetchFonts = () => {
  return Font.loadAsync({
    'Quinta-Regular': require('./fonts/csquinta-regular.otf'),
    'Quinta-Italic': require('./fonts/csquinta-italic.otf'),
  });
};

// ----------------------
// Theme: Farben & Fonts
// ----------------------
const theme = {
  colors: {
    background: '#000000',   // Schwarz
    card: '#000000',         // Schwarz für die Visitenkarte
    text: '#FFFFFF',         // Weißer Text
    chipBg: '#FF0000',       // Rot für Buttons
    chipText: '#FFFFFF',     // Weißer Text auf Chips
  },
  fonts: {
    name: 'Quinta-Italic',      // Name in Italic
    role: 'Quinta-Regular',     // Rolle normal
    company: 'Quinta-Regular',  // Firma normal
  },
};

// ----------------------
// App Component
// ----------------------
export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  if (!fontsLoaded) {
    return (
      <AppLoading
        startAsync={fetchFonts}
        onFinish={() => setFontsLoaded(true)}
        onError={console.warn}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
        <Image source={require('./assets/splash-icon.png')} style={styles.avatar} />

          <View style={styles.info}>
            <Text style={styles.name}>ad:alyze Team</Text>
            <Text style={styles.role}>Eye-Tracking Researchers</Text>
            <Text style={styles.company}>Diplomarbeit Projekt</Text>

            <View style={styles.contactContainer}>
              <View style={styles.chip}>
                <Text style={styles.chipText}>Phone</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>Email</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>Website</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ----------------------
// Stylesheet
// ----------------------
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 20,
    width: '90%',
    maxWidth: 500,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#FFF',
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 6,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  info: {
    flex: 1,
    alignItems: 'center',
  },
  name: {
    fontFamily: theme.fonts.name,
    fontSize: 28,
    color: theme.colors.text,
  },
  role: {
    fontFamily: theme.fonts.role,
    fontSize: 18,
    color: theme.colors.text,
    marginTop: 4,
  },
  company: {
    fontFamily: theme.fonts.company,
    fontSize: 16,
    color: theme.colors.text,
    marginTop: 8,
  },
  contactContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 20,
    gap: 10,
  },
  chip: {
    backgroundColor: theme.colors.chipBg,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    minWidth: 80,
    alignItems: 'center',
  },
  chipText: {
    color: theme.colors.chipText,
    fontWeight: '600',
  },
});
