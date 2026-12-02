import React from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  useColorScheme,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

import { ColorTheme } from '../constants/ColorTheme';
import { SLIDER_MOODS, MOODS } from '../constants/Moods';

import EmotionBadge from '../components/EmotionBadge';

const DetailScreen = ({ navigation, route }) => {

  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];

  // Recuperar el registro enviado desde la card
  const entry = route.params?.entry;

  const currentMood = SLIDER_MOODS[entry?.moodIndex];

  // Validar que exista el registro
  if (!entry || !currentMood) {
    return (
      <View style={styles.emptyState}>
        <Text style={{ color: colors.textSecondary }}>
          No se encontró el registro.
        </Text>

        <Pressable onPress={() => navigation.goBack()}>
          <Text style={{ color: colors.button }}>
            Volver
          </Text>
        </Pressable>
      </View>
    );
  }

  // Recuperar las emociones seleccionadas
  const emotions = (entry.emotions ?? [])
    .map(id => MOODS.find(emotion => emotion.id === id))
    .filter(Boolean);

  // Formatear fecha y hora
  const formattedDate = new Date(entry.date)
    .toLocaleString('es-PY', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

  const hasNote = Boolean(entry.note?.trim());

  return (
    <View style={[
      styles.container,
      { backgroundColor: colors.background },
    ]}>

      {/* Header */}
      <View style={styles.header}>

        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityLabel="Volver"
          hitSlop={10}
        >
          <Feather
            name="chevron-left"
            size={24}
            color={colors.text}
          />
        </Pressable>

        <View style={styles.headerActions}>

          {/* Eliminar: pendiente de implementación */}
          <Feather
            name="trash-2"
            size={24}
            color="#FF6D6D"
          />

          {/* Editar: pendiente de implementación */}
          <Feather
            name="edit"
            size={24}
            color={colors.text}
          />

        </View>

      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Estado de ánimo */}
        <View style={styles.moodSection}>

          <Image
            source={currentMood.asset}
            style={styles.moodImage}
          />

          <View style={styles.moodInformation}>

            <View style={styles.moodDescription}>

              <Text style={[
                styles.moodSubtitle,
                { color: colors.text },
              ]}>
                Me sentí
              </Text>

              <Text style={[
                styles.moodTitle,
                {
                  color:
                    colors.primaryDark
                    ?? colors.primary?.darkBlue
                    ?? colors.button,
                },
              ]}>
                {currentMood.label}
              </Text>

            </View>

            {/* Emociones seleccionadas */}
            {emotions.length > 0 && (
              <View style={styles.emotionsContainer}>

                {emotions.map(emotion => (
                  <EmotionBadge
                    key={emotion.id}
                    label={emotion.label}
                    image={emotion.asset}
                  />
                ))}

              </View>
            )}

            {/* Fecha del registro */}
            <Text style={[
              styles.date,
              { color: colors.textSecondary },
            ]}>
              {formattedDate}
            </Text>

          </View>

        </View>

        {/* Reflexiones */}
        <View style={styles.reflectionSection}>

          <Text style={[
            styles.sectionTitle,
            { color: colors.text },
          ]}>
            Reflexiones de hoy
          </Text>

          <View style={[
            styles.noteContainer,
            {
              backgroundColor:
                colors.inputBackground ?? colors.surface,
            },
          ]}>

            <Text style={[
              styles.note,
              {
                color: hasNote
                  ? colors.text
                  : colors.textSecondary,
              },
            ]}>
              {hasNote
                ? entry.note
                : 'No agregaste ninguna reflexión.'}
            </Text>

          </View>

          {/* Fotografía del registro */}
          {entry.photo && (
            <Image
              source={{ uri: entry.photo }}
              style={styles.photo}
              accessibilityLabel="Fotografía del registro"
            />
          )}

        </View>

      </ScrollView>

    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    width: '100%',
  },

  header: {
    width: '100%',
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  scrollView: {
    flex: 1,
    width: '100%',
  },

  scrollContent: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 24,
    gap: 16,
  },

  moodSection: {
    width: '100%',
    alignItems: 'center',
    gap: 24,
  },

  moodImage: {
    width: 160,
    height: 91,
    resizeMode: 'contain',
  },

  moodInformation: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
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
    textAlign: 'center',
  },

  emotionsContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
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
    gap: 8,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 24,
  },

  noteContainer: {
    width: '100%',
    minHeight: 168,
    padding: 12,
    borderRadius: 16,
  },

  note: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },

  photo: {
    width: 188,
    height: 257,
    borderRadius: 16,
    resizeMode: 'cover',
    alignSelf: 'center',
  },

  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },

});

export default DetailScreen;
