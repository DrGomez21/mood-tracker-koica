import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  TouchableOpacity,
  useColorScheme,
  Image
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';

import { ColorTheme } from '../constants/ColorTheme';
import MoodItemCard from '../components/MoodItemCard';

const HomeScreen = ({ navigation }) => {

  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];

  const [userName, setUserName] = useState('');
  const [entries, setEntries] = useState([]);

  const loadEntries = useCallback(async () => {
    try {
      const data = await AsyncStorage.getItem('@mood_entries');

      const savedEntries = data
        ? JSON.parse(data)
        : [];

      const today = new Date().toDateString();

      const todayEntries = savedEntries.filter(entry => {
        return new Date(entry.date).toDateString() === today;
      });

      setEntries(todayEntries);

    } catch (error) {
      console.error('Error al recuperar registros:', error);
    }
  }, []);

  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('@user_profile');
        if (jsonValue !== null) {
          setUserName(jsonValue);
        }
      } catch (e) {
        console.error('Error al leer el perfil de usuario:', e);
      }
    };

    loadUserProfile();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [loadEntries])
  );

  return (
    <View style={styles.container}>

      <View style={[styles.containerHeader, { backgroundColor: '#30459D' }]}>

        <Text style={[{ color: '#ffffff', fontSize: 24, fontWeight: '600' }]}>¡Hola, {userName || ''}!</Text>
        <Text style={[{ color: '#ffffff', fontSize: 24, fontWeight: '600' }]}>¿Cómo te sientes?</Text>

        <Pressable style={({ pressed }) => [
          styles.primaryButton,
          { backgroundColor: pressed ? colors.buttonPressed : colors.button, marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }
        ]}
          onPress={() => navigation.navigate('AddMood')}
        >
          <Text style={[styles.textButton, { color: colors.buttonText }]}>Viajar en mis emociones</Text>
          <Feather name="chevron-right" size={20} color={colors.buttonText} style={{ marginLeft: 8 }} />
        </Pressable>

        <Image
          source={require('../assets/hand-home.png')}
          style={{ height: 171, width: '100%', position: 'absolute', bottom: -42, right: -55, zIndex: -10 }}
        />

      </View>

      <Text style={[styles.title, { marginTop: 16, color: colors.text }]}>Registros de hoy</Text>

      <FlatList
        data={entries}
        style={{
          width: '100%',
          flex: 1,
        }}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: 96,
        }}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}

        ItemSeparatorComponent={() => (
          <View style={{ height: 16 }} />
        )}

        renderItem={({ item }) => (
          <MoodItemCard
            entry={item}
            onPress={() => {
              navigation.navigate('Detail', {
                entry: item,
              });
            }}
          />
        )}

        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Image
              source={require('../assets/Empty-state.png')}
              style={styles.emptyImage}
            />

            <Text style={{ color: colors.textSecondary }}>
              Todavía no hay registros hoy.
            </Text>
          </View>
        )}
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.button }]}
        onPress={() => navigation.navigate('AddMood')}
      >
        <Feather name="plus" size={24} color="#ffffff" />
      </TouchableOpacity>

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
    height: '30%',
    width: '100%',
    justifyContent: 'start',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 32,
    borderRadius: 20,
    overflow: 'hidden',
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
  },

  sectionSubtitle: {
    fontSize: 16,
    color: '#6B6B75',
  },

  primaryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 99,
    alignItems: 'center',
  },
  textButton: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },

  fab: {
    position: 'absolute',
    width: 58, // Tamaño estándar de un FAB
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    right: 0, // Distancia desde la derecha
    bottom: 20, // Distancia desde abajo
    borderRadius: 20,
    // Sombras para Android
    elevation: 10,
    // Sombras para iOS
    shadowColor: '#261A4D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    gap: 16,
  },

  emptyImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
  },
});

export default HomeScreen;