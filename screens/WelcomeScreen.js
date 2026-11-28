import { View, Text, StyleSheet, useColorScheme, Image, Pressable } from 'react-native';

// Importar temas de colores
import { ColorTheme } from '../constants/ColorTheme';

const WelcomeScreen = ({ navigation }) => {

  // Establecer tema de color
  const colorScheme = useColorScheme();
  const colors = ColorTheme[colorScheme ?? 'light'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Seguí tus ánimos del día a día
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          ¡Conocete mejor, trazá tu camino y reflexioná para convertirte en una mejor versión de ti mismo!
        </Text>
      </View>

      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 64 }}>
        <Image
          source={require('../assets/welcome.png')}
          style={styles.image}
        />
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.primaryButton,
          { backgroundColor: pressed ? colors.buttonPressed : colors.button, position: 'absolute', bottom: 32, width: '100%' }
        ]}
        onPress={() => navigation.navigate('Onboarding')}
      >
        <Text style={[styles.textButton, { color: colors.buttonText }]}>Empezar</Text>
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
    lineHeight: 16,
  },
});

export default WelcomeScreen;