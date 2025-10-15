import React, { useMemo, useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
// import PrimaryButton from '../components/PrimaryButton'; // Nous allons créer nos propres boutons ici pour plus de contrôle

const { width, height } = Dimensions.get('window');

const COLORS = {
  // Inspiré de l'image fournie
  backgroundGradientStart: '#FF6B6B', // Rouge/Orange doux
  backgroundGradientEnd: '#4D91FF', // Bleu doux
  cardBackground: '#FFFFFF',
  primaryText: '#2D3748', // Couleur de texte foncée pour les titres
  secondaryText: '#718096', // Couleur de texte plus claire pour les descriptions
  buttonFilled: '#4D91FF', // Bleu pour le bouton "Join Now"
  buttonOutlined: '#4D91FF', // Bleu pour la bordure du bouton "Log In"
  buttonText: '#FFFFFF',
  buttonTextOutlined: '#4D91FF',
  dotInactive: '#CBD5E0',
  dotActive: '#4D91FF',
  guestText: '#718096',
};

// Custom Button Component for OnboardingScreen to match the design
const OnboardingButton = ({ title, onPress, variant = 'filled', style = {}, textStyle = {} }) => {
  const isFilled = variant === 'filled';
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.onboardingButtonBase,
        isFilled ? styles.onboardingButtonFilled : styles.onboardingButtonOutlined,
        style,
      ]}
    >
      <Text style={[styles.onboardingButtonTextBase, isFilled ? styles.onboardingButtonTextFilled : styles.onboardingButtonTextOutlined, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const SlideCard = ({ image, title, description }) => {
  return (
    <View style={styles.slide}>
      <View style={styles.artworkWrapper}>
        <Image source={image} style={styles.artwork} resizeMode="contain" />
      </View>
      <View style={styles.slideContent}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

const OnboardingScreen = ({ navigation }) => {
  const slides = useMemo(
    () => [
      {
        key: '1',
        title: 'Surveillez l’érosion côtière',
        description:
          "Visualisez facilement les zones à risque près de chez vous et suivez leur évolution en temps réel pour anticiper les dangers naturels.",
        image: require('../assets/how-old-seo-hero.webp'),
      },
      {
        key: '2',
        title: 'Recevez des alertes personnalisées',
        description:
          "Soyez informé immédiatement des dangers potentiels dans votre région afin de mieux vous protéger efficacement.",
        image: require('../assets/How-to-Maximize-Budgeting-with-MIP.jpg'),
      },
      {
        key: '3',
        title: 'Adoptez les bons gestes',
        description:
         "Découvrez des conseils pratiques et utiles, puis contactez facilement les secours compétents en cas d’urgence critique.",
        image: require('../assets/pe-banner.png'),
      },
    ],
    []
  );

  const listRef = useRef(null);
  const [index, setIndex] = useState(0);

  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0) {
      const i = viewableItems[0].index ?? 0;
      if (typeof i === 'number') setIndex(i);
    }
  });

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  const scrollToIndex = useCallback((i) => {
    listRef.current?.scrollToIndex({ index: i, animated: true });
  }, []);

  return (
    <LinearGradient colors={[COLORS.cardBackground, COLORS.cardBackground]} style={styles.gradient}>
        <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.contentWrapper}>
        <FlatList
          ref={listRef}
          data={slides}
          keyExtractor={(item) => item.key}
          renderItem={({ item }) => (
            <SlideCard image={item.image} title={item.title} description={item.description} />
          )}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={onViewRef.current}
          viewabilityConfig={viewConfigRef.current}
          getItemLayout={(data, i) => ({ length: width, offset: width * i, index: i })}
        />
          <View style={styles.paginationDots}>
            {slides.map((_, i) => (
              <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
            ))}
          </View>
        <View style={styles.actionButtons}>
            <OnboardingButton
              title="Log In"
              onPress={() => navigation.navigate('Login')}
              variant="outlined"
              style={styles.loginButton}
            />
            <OnboardingButton
              title="Join Now"
              onPress={() => navigation.navigate('Signup')}
              variant="filled"
              style={styles.joinNowButton}
            />
            <TouchableOpacity onPress={() => navigation.replace('MainTabs')}>
              <Text style={styles.guestText}>Continuer avec Google</Text>
          </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default OnboardingScreen;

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
  contentWrapper: { // Nouveau style pour remplacer cardContainer
    flex: 1,
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 0, // Pas de padding horizontal ici, géré par les éléments internes
    alignItems: 'center',
    justifyContent: 'space-between', // Pour pousser les boutons vers le bas
  },
  slide: {
    width: width, // Prend toute la largeur de l'écran
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  artworkWrapper: {
    width: '100%',
    height: '45%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  artwork: {
    width: '90%',
    height: '100%',
  },
  slideContent: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 28, // Plus grand
    fontWeight: '800',
    color: COLORS.primaryText,
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 36,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.secondaryText,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.dotInactive,
    marginHorizontal: 4,
  },
  dotActive: {
    width: 10, // Légèrement plus grand pour le dot actif
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.dotActive,
  },
  actionButtons: {
    width: '100%',
    paddingHorizontal: 30,
    alignItems: 'center',
    marginTop: 'auto',
  },
  onboardingButtonBase: {
    borderRadius: 12,
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  onboardingButtonFilled: {
    backgroundColor: COLORS.buttonFilled,
    // Suppression des ombres pour le bouton rempli
  },
  onboardingButtonOutlined: {
    backgroundColor: 'transparent', // Fond transparent pour le bouton outliné
    borderWidth: 2,
    borderColor: COLORS.buttonOutlined,
    // Suppression des ombres pour le bouton outliné
  },
  onboardingButtonTextBase: {
    fontSize: 18,
    fontWeight: '700',
  },
  onboardingButtonTextFilled: {
    color: COLORS.buttonText,
  },
  onboardingButtonTextOutlined: {
    color: COLORS.buttonTextOutlined,
  },
  loginButton: {
    // Styles spécifiques au bouton Login si besoin
  },
  joinNowButton: {
    // Styles spécifiques au bouton Join Now si besoin
  },
  guestText: {
    marginTop: 10,
    color: COLORS.guestText,
    fontSize: 15,
    fontWeight: '500',
  },
});
