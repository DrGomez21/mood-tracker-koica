import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Image, useColorScheme, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { ColorTheme } from '../constants/ColorTheme';

import DiaryItemCard from '../components/DiaryItemCard';
import { SLIDER_MOODS } from '../constants/Moods';

const data = [] // También viene del async storage. solo para pruebas de diseño es este array.

const JournalScreen = ({ navigation }) => {

  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];

  const [entries, setEntries] = useState([]);

  const loadEntries = useCallback(async () => {
    try {
      const data = await AsyncStorage.getItem('@mood_entries');

      const savedEntries = data
        ? JSON.parse(data)
        : [];

      setEntries(savedEntries);

    } catch (error) {
      console.error('Error al recuperar registros:', error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [loadEntries])
  );


  return (
    <View style={styles.container}>

      <View style={[styles.containerHeader, { backgroundColor: '#FFC462' }]}>

        <Text style={[{ color: '#000000', fontSize: 24, fontWeight: '600' }]}>Tu diario</Text>


        <Image
          source={require('../assets/diary.png')}
          style={{ height: 171, width: '100%', position: 'absolute', right: -100, zIndex: -10, resizeMode: 'contain' }}
        />

      </View>

      <Text style={[styles.title, { marginTop: 16, color: colors.text }]}>Reflexiones</Text>

      <FlatList
        data={entries}
        style={{ width: '100%' }}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 24,
        }}
        ItemSeparatorComponent={() => (
          <View style={{ height: 16 }} />
        )}
        renderItem={({ item }) => (
          <DiaryItemCard
            entry={item}
            onPress={() =>
              navigation.navigate('Detail', {
                entry: item,
              })
            }
          />
        )}
        ListEmptyComponent={() => (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <Image
              source={require('../assets/Empty-state.png')}
              style={{ width: '100%', resizeMode: 'contain' }}
            />
            <Text style={{ color: colors.textSecondary, textAlign: 'center' }}>Cuando agregues registros, podés acompañarlos con reflexiones y fotos.</Text>
          </View>
        )}
      />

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
    justifyContent: 'center',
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


});

export default JournalScreen;