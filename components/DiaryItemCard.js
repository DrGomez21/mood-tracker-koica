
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

const DiaryItemCard = ({ entry, onPress }) => {

  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];

  const mood = SLIDER_MOODS[entry.moodIndex];

  if (!mood) return null;

  const hasNote = Boolean(entry.note?.trim());
  const hasPhoto = Boolean(entry.photo);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor:
            colors.inputBackground ?? colors.surface,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >

      {/* Nota del usuario */}
      {hasNote && (
        <Text
          numberOfLines={2}
          ellipsizeMode="tail"
          style={[
            styles.note,
            { color: colors.text },
          ]}
        >
          {entry.note}
        </Text>
      )}

      {/* Información del estado de ánimo */}
      <View style={styles.moodSection}>

        <View style={styles.moodDescription}>

          <Text
            style={[
              styles.subtitle,
              { color: colors.textSecondary },
            ]}
          >
            Me sentí
          </Text>

          <Text
            style={[
              styles.moodLabel,
              { color: mood.color ?? colors.button },
            ]}
          >
            {mood.label}
          </Text>

        </View>

        {/* Fotografía o ilustración del mood */}
        {hasPhoto ? (

          <Image
            source={{ uri: entry.photo }}
            style={styles.photo}
          />

        ) : (

          <Image
            source={mood.asset}
            style={styles.moodImage}
          />

        )}

      </View>

    </Pressable>
  );
};

const styles = StyleSheet.create({

  container: {
    width: '100%',
    minHeight: 136,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    justifyContent: 'space-between',
    gap: 16,
    overflow: 'hidden',
  },

  note: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },

  moodSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },

  moodDescription: {
    flex: 1,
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

  photo: {
    width: 32,
    height: 44,
    borderRadius: 3,
    resizeMode: 'cover',
  },

  moodImage: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },

});

export default DiaryItemCard;
