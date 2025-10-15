import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  StatusBar,
  ActivityIndicator, // Ajout de ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const COLORS = {
  background: '#FFFFFF',
  primaryText: '#2D3748',
};

export default function LoadingScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding'); // Naviguer vers OnboardingScreen après 3 secondes
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.content}>
        <Image
          source={require('../assets/LOG.jpg')} // Utiliser une image pertinente
          style={styles.logo}
          resizeMode="contain"
        />
        <ActivityIndicator size="large" color={COLORS.primaryText} style={styles.activityIndicator} />
        <Text style={styles.loadingText}>Chargement en cours...</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
   logo: {
    width: 450,   // augmente la largeur ici
    height: 950,  // augmente la hauteur ici
    marginBottom: 20,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primaryText,
    marginBottom: 10,
  },
  activityIndicator: {
    marginVertical: 20,
    marginTop: 10,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primaryText,
  },
});
