
import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  useColorScheme,
} from 'react-native';

import { ColorTheme } from '../constants/ColorTheme';
import { SLIDER_MOODS } from '../constants/Moods';

const MoodItemCard = ({ entry, onPress }) => {

  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];

  const mood = SLIDER_MOODS[entry.moodIndex];

  if (!mood) return null;

  const date = new Date(entry.date);

  const formattedDate = date.toLocaleDateString('es-PY', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const formattedTime = date.toLocaleTimeString('es-PY', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Registro: ${mood.label}, ${formattedDate}`}
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.inputBackground ?? colors.surface,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >

      {/* Información del registro */}
      <View style={styles.content}>

        {/* Fecha y hora */}
        <View>
          <Text
            style={[
              styles.date,
              { color: colors.textSecondary },
            ]}
          >
            {formattedDate}
          </Text>

          <Text
            style={[
              styles.date,
              { color: colors.textSecondary },
            ]}
          >
            {formattedTime}
          </Text>
        </View>

        {/* Estado de ánimo */}
        <View style={styles.moodDescription}>

          <Text
            style={[
              styles.subtitle,
              { color: colors.text },
            ]}
          >
            Me sentí
          </Text>

          <Text
            style={[
              styles.moodLabel,
              { color: mood.color ?? colors.text },
            ]}
          >
            {mood.label}
          </Text>

        </View>

      </View>

      {/* Ilustración del estado de ánimo */}
      <View
        style={[
          styles.imageContainer,
          {
            backgroundColor:
              mood.backgroundColor ?? colors.surface,
          },
        ]}
      >
        <Image
          source={mood.asset}
          style={styles.image}
        />
      </View>

    </Pressable>
  );
};

const styles = StyleSheet.create({

  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
  },

  content: {
    flex: 1,
    gap: 25,
    paddingRight: 12,
  },

  date: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },

  moodDescription: {
    gap: 4,
  },

  subtitle: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },

  moodLabel: {
    fontSize: 18,
    fontWeight: '500',
    lineHeight: 24,
  },

  imageContainer: {
    width: 101,
    height: 101,
    borderRadius: 50.5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    width: 71,
    height: 71,
    resizeMode: 'contain',
  },

});

export default MoodItemCard;
