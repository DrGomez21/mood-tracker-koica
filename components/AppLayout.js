import React from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  StatusBar,
  useColorScheme,
} from 'react-native';

import { ColorTheme } from '../constants/ColorTheme';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function AppLayout({ children }) {

  const colorScheme = useColorScheme();

  const colors = ColorTheme[colorScheme ?? 'light'];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
        <StatusBar
          barStyle="auto"
        />

        <View style={styles.container}>{children}</View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
});