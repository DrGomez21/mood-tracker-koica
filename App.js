import { NavigationContainer, useTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as SplashScreen from 'expo-splash-screen';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';
import { NavigationTheme } from './constants/ColorTheme';

import { Ionicons } from '@expo/vector-icons';

// Layout
import AppLayout from './components/AppLayout';

// Pantallas
import HomeScreen from './screens/HomeScreen';
import StatsScreen from './screens/StatsScreen';
import HistoryScreen from './screens/HistoryScreen';
import AddMoodScreen from './screens/AddMoodScreen';
import DetailScreen from './screens/EntryDetailScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import OnboardingScreen from './screens/OnboardingScreen';

// Evita que la pantalla de carga se oculte automáticamente
SplashScreen.preventAutoHideAsync(); 

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function withAppLayout(Component) {
  return function WrappedComponent(props) {
    return (
      <AppLayout>
        <Component {...props} />
      </AppLayout>
    );
  }
}

const HomeScreenWithLayout = withAppLayout(HomeScreen);
const StatsScreenWithLayout = withAppLayout(StatsScreen);
const HistoryScreenWithLayout = withAppLayout(HistoryScreen);
const AddMoodScreenWithLayout = withAppLayout(AddMoodScreen);
const DetailScreenWithLayout = withAppLayout(DetailScreen);
const WelcomeScreenWithLayout = withAppLayout(WelcomeScreen);
const OnboardingScreenWithLayout = withAppLayout(OnboardingScreen);

const getTabBarIcon = (routeName, focused) => {
  if (routeName === 'Inicio') {
    return focused ? 'home' : 'home-outline';
  }
  else if (routeName === 'Stats') {
    return focused ? 'stats-chart' : 'stats-chart-outline';
  }
  else if (routeName === 'Historial') {
    return focused ? 'time' : 'time-outline';
  }

  return 'ellipse-outline'; // Icono por defecto si no coincide con ninguna ruta
}

function TabNavigation() {

  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        animation: 'shift',
        tabBarLabelPosition: 'beside-icon',

        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,

        tabBarStyle: {
          backgroundColor: colors.tabBar,
          height: 72,
          elevation: 0,
          borderTopWidth: 0,
          shadowOpacity: 0, // Para iOS
        },
        tabBarIcon: ({ focused, color, size }) => {
          return <Ionicons
            name={getTabBarIcon(route.name, focused)}
            size={size || 24}
            color={color}
          />;
        },
      })}
    >
      <Tab.Screen name="Inicio" component={HomeScreenWithLayout} />
      <Tab.Screen name="Historial" component={HistoryScreenWithLayout} />
      <Tab.Screen name="Stats" component={StatsScreenWithLayout} />
    </Tab.Navigator>
  )
}

export default function App() {

  const colorScheme = useColorScheme();
  const theme = NavigationTheme[colorScheme ?? 'light'];

  const [isReady, setIsReady] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  // Efecto para verificar si el usuario ha completado el onboarding
  useEffect(() => {
    const checkOnboardingStatus = async () => {
      try {
        const value = await AsyncStorage.getItem('@onboarding_complete');
        if (value === 'true') {
          setHasCompletedOnboarding(true);
        }
      } catch (error) {
        console.error('Error al verificar el estado del onboarding:', error);
      } finally {
        setIsReady(true);
        // Oculta la pantalla de carga una vez que la app está lista
        await SplashScreen.hideAsync(); 
      }
    };

    checkOnboardingStatus();
  }, []);

  if (!isReady) {
    return null; // O un componente de carga mientras se verifica el estado del onboarding
  }

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        initialRouteName={hasCompletedOnboarding ? 'Home' : 'Welcome'}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreenWithLayout} />
        <Stack.Screen name="Onboarding" component={OnboardingScreenWithLayout} />
        <Stack.Screen name="Home" component={TabNavigation} />
        <Stack.Screen name="AddMood" component={AddMoodScreenWithLayout} />
        <Stack.Screen name="Detail" component={DetailScreenWithLayout} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
