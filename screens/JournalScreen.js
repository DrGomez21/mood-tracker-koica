import React from 'react';
import { View, Text, StyleSheet, Image, useColorScheme, FlatList } from 'react-native';
import { ColorTheme } from '../constants/ColorTheme';

const data = [] // También viene del async storage. solo para pruebas de diseño es este array.

const JournalScreen = () => {

  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];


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
        data={data}
        style={{ width: '100%', paddingHorizontal: 16 }}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              backgroundColor: colors.cardBackground,
              borderRadius: 8,
              marginBottom: 8,
            }}
            onPress={() => navigation.navigate('DetailScreen', { item })}
          >
            <Text style={{ color: colors.text }}>{item.title}</Text>
            <Text style={{ color: colors.text }}>{item.description}</Text>
          </TouchableOpacity>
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