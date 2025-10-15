import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import axios from 'axios';

const { width, height } = Dimensions.get('window');

const COLORS = {
  // Cohérence avec OnboardingScreen.js
  backgroundGradientStart: '#FF6B6B', // Rouge/Orange doux
  backgroundGradientEnd: '#4D91FF', // Bleu doux
  cardBackground: '#FFFFFF',
  primaryText: '#2D3748', // Couleur de texte foncée pour les titres
  secondaryText: '#718096', // Couleur de texte plus claire pour les descriptions
  buttonFilled: '#4D91FF', // Bleu pour le bouton
  buttonText: '#FFFFFF',
  inputBorder: '#E0E0E0',
  inputBackground: '#F9FAFB',
  linkText: '#4D91FF',
};

// Custom Button Component for consistency
const AuthButton = ({ title, onPress, style = {}, textStyle = {} }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.authButtonBase,
        style,
      ]}
    >
      <Text style={[styles.authButtonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const SignupScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Removed location state
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    try {
      console.log('Sending signup request to backend:', { username: name, email, password });
      
      // Use localhost for development, change this to your actual IP when testing on device
      const API_BASE_URL = __DEV__ ? 'http://localhost:8000' : 'http://192.168.100.168:8000';
      
      const response = await axios.post(`${API_BASE_URL}/signup`, {
        username: name,
        email,
        password,
      });

      console.log('Backend response:', response.data);

      if (response.status === 200 || response.data.message) {
        alert(response.data.message || 'Compte créé avec succès !');
        navigation.replace('MainTabs');
      }
    } catch (error) {
      console.error('Signup error:', error.response?.data || error.message);
      
      if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
        alert('Impossible de se connecter au serveur. Vérifiez que le backend est démarré.');
      } else if (error.response?.status === 409) {
        alert('Un utilisateur avec cet email existe déjà.');
      } else {
        alert('Échec de la création du compte. Veuillez réessayer.');
      }
    }
  };

  return (
    <LinearGradient colors={[COLORS.cardBackground, COLORS.cardBackground]} style={styles.gradient}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardAvoidingView}
        >
          <View style={styles.contentWrapper}>
            <Image
              source={require('../assets/buy-airtime.jpg')}
              style={styles.topImage}
              resizeMode="contain"
            />
            <Text style={styles.title}>Créer un compte</Text>
            <Text style={styles.subtitle}>Personnalisez votre surveillance.</Text>
            <View style={styles.field}>
              <Text style={styles.label}>Nom complet</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Malonga Jean"
                value={name}
                onChangeText={setName}
                placeholderTextColor={COLORS.secondaryText}
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="email@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                placeholderTextColor={COLORS.secondaryText}
              />
            </View>
          
            <View style={styles.field}>
              <Text style={styles.label}>Mot de passe</Text>
              <View style={styles.passwordInputContainer}>
                <TextInput
                  style={styles.passwordInput} // Nouveau style pour l'input de mot de passe
                  placeholder="••••••••"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  placeholderTextColor={COLORS.secondaryText}
                />
                <TouchableOpacity
                  style={styles.eyeIconContainer}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={24}
                    color={COLORS.secondaryText}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <AuthButton
              title="Créer"
              onPress={handleSignup}
              style={styles.signupButton}
            />
            <View style={styles.bottomRow}>
              <Text style={styles.bottomText}>Déjà un compte ? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.link}>Se connecter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyboardAvoidingView: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
  contentWrapper: { // Nouveau style pour remplacer cardContainer
    flex: 1,
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 25, // Conserver le padding horizontal ici
    justifyContent: 'center',
    alignItems: 'center',
  },
  topImage: {
    width: 170,
    height: 170,
    marginBottom: 20,
    marginTop: 10,
    borderRadius: 30,
    backgroundColor: 'transparent', // Fond transparent pour l'image
    // Suppression des ombres
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.primaryText,
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.secondaryText,
    textAlign: 'center',
    marginBottom: 25,
  },
  field: {
    width: '100%',
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primaryText,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: Platform.OS === 'ios' ? 15 : 12,
    fontSize: 16,
    color: COLORS.primaryText,
    backgroundColor: 'transparent', // Fond transparent pour l'input
    // Suppression des ombres
  },
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    paddingRight: 15, // Espace pour l'icône
    backgroundColor: 'transparent',
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: Platform.OS === 'ios' ? 15 : 12,
    fontSize: 16,
    color: COLORS.primaryText,
  },
  eyeIconContainer: {
    padding: 5,
  },
  authButtonBase: {
    borderRadius: 12,
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.buttonFilled,
    // Suppression des ombres pour le bouton
  },
  authButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.buttonText,
  },
  signupButton: {
    // Styles spécifiques au bouton d'inscription si besoin
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  bottomText: {
    fontSize: 15,
    color: COLORS.secondaryText,
  },
  link: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.linkText,
  },
});
