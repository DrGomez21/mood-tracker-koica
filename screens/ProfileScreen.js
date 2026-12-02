import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { ColorTheme } from '../constants/ColorTheme';

const ProfileScreen = () => {

  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];

  return (
    <View style={[styles.containerHeader]}>
      <Text style={[styles.sectionHeader, { color: colors.text }]}>Perfil</Text>
      <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>Información sobre tu perfil</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 20,
  },

  containerHeader: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 4,
  },

  sectionHeader: {
    fontSize: 28,
    fontWeight: 'bold',
  },

  sectionSubtitle: {
    fontSize: 16,
  },
});

export default ProfileScreen;