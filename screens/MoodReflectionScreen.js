
import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Paths } from 'expo-file-system';

import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useTheme } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';

import * as ImagePicker from 'expo-image-picker';

import EmotionBadge from '../components/EmotionBadge';

import { SLIDER_MOODS, MOODS } from '../constants/Moods';

const MoodReflectionScreen = ({ navigation, route }) => {

  const { colors } = useTheme();

  // Datos recibidos desde AddMoodScreen
  const { entry } = route.params;

  const currentMood = SLIDER_MOODS[entry.moodIndex];

  // Estados de la nueva pantalla
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  // Recuperar las emociones seleccionadas
  const emotions = entry.emotions
    .map(id => MOODS.find(emotion => emotion.id === id))
    .filter(Boolean);

  // Formatear la fecha
  const formattedDate = new Date(entry.date)
    .toLocaleString('es-PY', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

  // Abrir la cámara
  const handleCamera = async () => {
    try {
      const permission =
        await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Sin acceso a la cámara',
          'Solo necesitamos permiso a la cámara para tomar fotos. Podés habilitarlo cuando quieras.'
        );

        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: false,
        quality: 0.8,
      });

      if (!result.canceled) {
        setPhoto(result.assets[0].uri);
      }

    } catch (error) {
      Alert.alert(
        'Lo sentimos, ocurrió un error',
        'No pudimos abrir la cámara. Por favor intenta de nuevo.'
      );
    }
  };

  // Guardar registro
  const handleSave = async () => {

    if (isSaving) return;

    setIsSaving(true);

    try {
      let savedPhoto = null;

      // Conservar la fotografía en almacenamiento persistente
      if (photo) {
        const source = new File(photo);

        const destination = new File(
          Paths.document,
          `mood_${entry.id}${source.extension || '.jpg'}`
        );

        if (!destination.exists) {
          source.copy(destination);
        }

        savedPhoto = destination.uri;
      }

      // Construir el registro completo
      const finalEntry = {
        ...entry,
        note: note.trim(),
        photo: savedPhoto,
      };

      // Recuperar registros anteriores
      const storedData = await AsyncStorage.getItem(
        '@mood_entries'
      );

      const entries = storedData
        ? JSON.parse(storedData)
        : [];

      // Agregar el nuevo registro
      const updatedEntries = [
        finalEntry,
        ...entries,
      ];

      await AsyncStorage.setItem(
        '@mood_entries',
        JSON.stringify(updatedEntries)
      );

      // Regresar al inicio
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });

    } catch (error) {

      console.error('Error al guardar:', error);

      Alert.alert(
        '¡Oops!, parece que algo salió mal',
        'No se pudo guardar el registro. Por favor, intenta de nuevo.'
      );

    } finally {
      setIsSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.goBack()}
            accessibilityLabel="Volver"
            hitSlop={10}
          >
            <Feather
              name="arrow-left"
              size={24}
              color={colors.text}
            />
          </Pressable>
        </View>

        {/* Resumen del estado de ánimo */}
        <View style={styles.moodSection}>

          <Image
            source={currentMood.asset}
            style={styles.moodImage}
          />

          <View style={styles.moodDescription}>

            <Text
              style={[
                styles.moodSubtitle,
                { color: colors.text },
              ]}
            >
              Me siento
            </Text>

            <Text
              style={[
                styles.moodTitle,
                {
                  color:
                    colors.primaryPalette?.darkBlue
                    ?? colors.primary,
                },
              ]}
            >
              {currentMood.label}
            </Text>

          </View>

          {/* Badges de emociones */}
          {emotions.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.emotionsScroll}
              contentContainerStyle={styles.emotionsContent}
            >
              {emotions.map(emotion => (
                <EmotionBadge
                  key={emotion.id}
                  label={emotion.label}
                  image={emotion.asset}
                />
              ))}
            </ScrollView>
          )}

          {/* Fecha */}
          <Text
            style={[
              styles.date,
              { color: colors.textSecondary },
            ]}
          >
            {formattedDate}
          </Text>

        </View>

        {/* Reflexiones */}
        <View style={styles.reflectionSection}>

          <Text
            style={[
              styles.sectionTitle,
              { color: colors.text },
            ]}
          >
            Reflexiones de hoy
          </Text>

          <TextInput
            multiline
            value={note}
            onChangeText={setNote}
            placeholder="¿Qué pasó hoy? ¿Cómo te sentiste?"
            placeholderTextColor={colors.placeholder}
            textAlignVertical="top"
            style={[
              styles.noteInput,
              {
                color: colors.text,
                backgroundColor: colors.inputBackground,
              },
            ]}
          />

        </View>

        {/* Fotografía capturada */}
        {photo && (
          <View style={styles.photoContainer}>

            <Image
              source={{ uri: photo }}
              style={styles.photo}
            />

            <Pressable
              onPress={() => setPhoto(null)}
              accessibilityLabel="Eliminar fotografía"
              style={[
                styles.removePhoto,
                { backgroundColor: colors.background },
              ]}
              disabled={isSaving}
            >
              <Feather
                name="x"
                size={18}
                color={colors.text}
              />
            </Pressable>

          </View>
        )}

      </ScrollView>

      {/* Footer fijo */}
      <View
        style={[
          styles.footer,
          { backgroundColor: colors.background },
        ]}
      >

        {/* Botón Guardar */}
        <Pressable
          accessibilityRole="button"
          onPress={handleSave}
          style={({ pressed }) => [
            styles.saveButton,
            {
              backgroundColor: colors.button,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          disabled={isSaving}
        >
          <Text
            style={[
              styles.saveButtonText,
              { color: colors.buttonText },
            ]}
          >
            {isSaving ? 'Guardando...' : 'Guardar'}
          </Text>
        </Pressable>

        {/* Botón Cámara */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Tomar fotografía"
          onPress={handleCamera}
          style={({ pressed }) => [
            styles.cameraButton,
            {
              backgroundColor: colors.accentBackground,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
        >
          <Feather
            name="camera"
            size={24}
            color={colors.primary}
          />
        </Pressable>

      </View>

    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    width: '100%',
  },

  scrollView: {
    flex: 1,
    width: '100%',
  },

  scrollContent: {
    paddingBottom: 24,
  },

  header: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  moodSection: {
    alignItems: 'center',
    width: '100%',
    paddingTop: 12,
    gap: 12,
  },

  moodImage: {
    width: 160,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 16,
  },

  moodDescription: {
    alignItems: 'center',
    gap: 4,
  },

  moodSubtitle: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 24,
  },

  moodTitle: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 32,
  },

  emotionsScroll: {
    width: '100%',
    flexGrow: 0,
  },

  emotionsContent: {
    flexGrow: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  date: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    textAlign: 'center',
  },

  reflectionSection: {
    width: '100%',
    marginTop: 24,
    gap: 8,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 24,
  },

  noteInput: {
    width: '100%',
    height: 168,
    padding: 12,
    borderRadius: 16,
    fontSize: 14,
    lineHeight: 20,
  },

  photoContainer: {
    alignSelf: 'center',
    marginTop: 8,
    position: 'relative',
  },

  photo: {
    width: 188,
    height: 257,
    borderRadius: 16,
    resizeMode: 'cover',
  },

  removePhoto: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 8,
    paddingTop: 12,
    paddingBottom: 16,
  },

  saveButton: {
    flex: 1,
    height: 48,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },

  cameraButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

});

export default MoodReflectionScreen;
