import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, useColorScheme, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ColorTheme } from '../constants/ColorTheme';

const OnboardingScreen = ({ navigation }) => {

  // Establecer tema de color
  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];

  // Estado para guardar el nombre del usuario
  const [name, setName] = useState('');

  // Guardar el nombre del usuario en AsyncStorage y navegar a la siguiente pantalla
  const handleNext = async () => {

    if (!name.trim()) {
      alert('Por favor, ingresa un nombre válido.'); // Mejorar a futuro con un mensaje más amigable.
      return;
    }

    try {
      await AsyncStorage.setItem('@user_profile', name);
      await AsyncStorage.setItem('@onboarding_complete', 'true');

      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      })
      
    } catch (error) {
      console.error('Error al guardar el perfil del usuario:', error);
    }

  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>¡Comienza el viaje!</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Dinos ¿Cómo te gustaría que te llamemos?</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={[{ color: colors.text, fontSize: 16, fontWeight: '500', lineHeight: 16 }]}>
          Nombre
        </Text>
        <TextInput
          style={[styles.input, { color: colors.text, borderColor: colors.inputBorder, backgroundColor: colors.inputBackground }]}
          placeholder="Ej.: Juan"
          value={name}
          onChangeText={setName}
          autoCorrect={false}
          placeholderTextColor={colors.placeholder}
          autoFocus={true}
        />
      </View>


      <Pressable
        style={({ pressed }) => [
          styles.primaryButton,
          { backgroundColor: pressed ? colors.buttonPressed : colors.button, position: 'absolute', bottom: 32, width: '100%' }
        ]}
        onPress={handleNext}
      >
        <Text style={[styles.textButton, { color: colors.buttonText }]}>Siguiente</Text>
      </Pressable>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'start',
    alignItems: 'start',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 24,
  },
  header: {
    flexDirection: 'column',
    gap: 16,
    marginTop: 32,
  },
  image: {
    height: '100%',
    resizeMode: 'contain',
  },
  primaryButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 99,
    alignItems: 'center',
  },
  textButton: {
    fontSize: 16,
    fontWeight: '500',
  },
  input: {
    height: 48,
    width: '100%',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginTop: 8,
  },
  inputContainer: {
    marginTop: 32,
    width: '100%',
  },
});

export default OnboardingScreen;