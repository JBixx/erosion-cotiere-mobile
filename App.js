import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import * as Font from 'expo-font'; // Import Font
import { useEffect, useState } from 'react'; // Import useEffect and useState

// Screens
import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';
import AdviceScreen from './screens/AdviceScreen';
import ReportScreen from './screens/ReportScreen';
import ChatScreen from './screens/ChatScreen';
import LoadingScreen from './screens/LoadingScreen'; // Importation de LoadingScreen
import QuizScreen from './screens/QuizScreen'; // Importation de QuizScreen
import AdviceDetailScreen from './screens/AdviceDetailScreen'; // Importation de AdviceDetailScreen

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const COLORS = {
  primary: '#0B3D91',
  text: '#374151',
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarLabelStyle: { fontWeight: '700' },
        tabBarStyle: {
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          backgroundColor: '#FFFFFF',
        },
        tabBarIcon: ({ focused, color }) => {
          const size = 19;
          let symbol = '•';
          if (route.name === 'Accueil') symbol = '🏠';
          if (route.name === 'Conseils') symbol = '💡';
          if (route.name === 'Signalement') symbol = '🚨';
          if (route.name === 'Chat') symbol = '💬';
          return <Text style={{ fontSize: size, color }}>{symbol}</Text>;
        },
        tabBarLabel: ({ focused, color }) => {
          let label;
          if (route.name === 'Accueil') label = 'Accueil';
          if (route.name === 'Conseils') label = 'Conseils';
          if (route.name === 'Signalement') label = 'Signalement';
          if (route.name === 'Chat') label = 'Chat';
          return <Text style={{ color, fontSize: 12, fontWeight: '700' }}>{label}</Text>;
        },
      })}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} />
      <Tab.Screen name="Conseils" component={AdviceScreen} />
      <Tab.Screen name="Signalement" component={ReportScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          'Ionicons': require('./node_modules/react-native-vector-icons/Fonts/Ionicons.ttf'),
        });
        setFontsLoaded(true);
      } catch (error) {
        console.error("Error loading fonts", error);
      }
    }

    loadFonts();
  }, []);

  if (!fontsLoaded) {
    return null; // Or a loading splash screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Loading" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Loading" component={LoadingScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Quiz" component={QuizScreen} />
        <Stack.Screen name="AdviceDetail" component={AdviceDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
