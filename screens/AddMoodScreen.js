import React, { useState } from 'react';
import { View, Text, StyleSheet, useColorScheme, Image, ScrollView, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import Slider from '@react-native-community/slider';
import EmotionSelector from '../components/EmotionSelector';
import { Feather } from '@expo/vector-icons';

import { ColorTheme } from '../constants/ColorTheme';
import { SLIDER_MOODS } from '../constants/Moods';

const AddMoodScreen = ({ navigation }) => {

  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];

  // Inicia en el punto medio o en "Bien" según la longitud de tu array
  const defaultIndex = 2
  const [moodIndex, setMoodIndex] = useState(defaultIndex)

  const currentMood = SLIDER_MOODS[moodIndex]; // Accedemos a un objeto mood completo en lugar de solo la etiqueta.

  const [selectedEmotions, setSelectedEmotions] = useState([]);

  const handleSliderChange = (value) => {
    const rounded = Math.round(value);
    if (rounded !== moodIndex) {
      Haptics.selectionAsync();
      setMoodIndex(rounded);
    }
  };

  // Función para guardar el registro
  const handleNext = () => {

    const entry = {
      id: Date.now().toString(),
      moodIndex: moodIndex,
      mood: currentMood.label,
      emotions: selectedEmotions,
      date: new Date().toISOString(),
    };

    navigation.navigate('MoodReflection', { entry: entry })
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.container}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center' }}
      >

        <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', marginBottom: 16 }}>
          <Feather
            name="arrow-left"
            size={24}
            color={colors.text}
            onPress={() => navigation.goBack()}
          />
        </View>

        <Text
          style={[{ color: colors.text, alignItems: 'center', fontSize: 24, fontWeight: '700', lineHeight: 32 }]}
        >
          ¿Cuál es tu estado de ánimo?
        </Text>

        <View style={{ width: '100%', alignItems: 'center', justifyContent: 'start', gap: 16, marginTop: 24 }}>
          <Image
            source={currentMood.asset}
            style={styles.image}
          />
          <Text
            style={[{ color: colors.text, alignItems: 'center', fontSize: 20 }]}
          >
            {currentMood.label}
          </Text>
        </View>

        <View style={styles.sliderSection}>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={SLIDER_MOODS.length - 1}
            step={1}
            value={moodIndex}
            onValueChange={handleSliderChange}
            minimumTrackTintColor={colors.primaryDark}
            maximumTrackTintColor="#E0E0E0"
            thumbTintColor={colors.primaryDark}
          />
          <View style={styles.sliderLabelsRow}>
            <Text style={[styles.sliderEndLabel, { color: colors.textSecondary }]}>
              {SLIDER_MOODS[0].label}
            </Text>
            <Text style={[styles.sliderEndLabel, { color: colors.textSecondary }]}>
              {SLIDER_MOODS[SLIDER_MOODS.length - 1].label}
            </Text>
          </View>
        </View>

        <View style={{ width: '100%' }}>
          <EmotionSelector
            selected={selectedEmotions}
            onChange={setSelectedEmotions}
          />
        </View>

      </ScrollView>

      {/* Footer fijo */}
      <View style={[
        styles.footer,
        { backgroundColor: colors.background }
      ]}>

        <Pressable
          accessibilityRole="button"
          onPress={handleNext}
          style={({ pressed }) => [
            styles.saveButton,
            {
              backgroundColor: colors.button,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
        >

          <Text style={[
            styles.saveButtonText,
            { color: colors.buttonText }
          ]}>
            Siguiente
          </Text>

        </Pressable>

      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  scrollview: {
    flex: 1,
    width: '100%',
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  sliderSection: {
    marginTop: 24,
    width: '100%',
    marginBottom: 16,
  },
  slider: {
    width: '100%',
    height: 44,
  },
  sliderLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
  },
  sliderEndLabel: {
    fontSize: 12,
    fontWeight: '400',
  },
  footer: {
    width: '100%',
    paddingHorizontal: 8,
    paddingTop: 20,
    paddingBottom: 16,
  },

  saveButton: {
    width: '100%',
    height: 48,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
});

export default AddMoodScreen;