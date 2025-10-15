import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Animated, { FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const COLORS = {
  primary: "#0B3D91", 
  secondary: "#4D91FF", 
  accent: "#FFD700", 
  background: "#F5F7FA", 
  cardBackground: "#FFFFFF", 
  textPrimary: "#1A202C", 
  textSecondary: "#4A5568", 
  border: "#E2E8F0", 
  iconPrimary: "#0B3D91", 
  iconSecondary: "#A0AEC0", 
  success: "#48BB78", 
  info: "#38B2AC", 
  warning: "#ECC94B", 
  danger: "#E53E3E", 
};

export default function AdviceDetailScreen({ route, navigation }) {
  const { theme } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={28} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{theme.theme}</Text>
        </View>

        {/* Banner Card inspired by the provided image */}
        <Animated.View entering={FadeInUp.delay(100)} style={styles.bannerCard}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>{theme.theme}</Text>
            <Text style={styles.bannerSubtitle}>Détails et actions clés</Text>
            <TouchableOpacity
              style={styles.bannerActionButton}
              onPress={() => alert('Action pour ' + theme.theme)}
            >
              <Text style={styles.bannerActionButtonText}>En savoir plus</Text>
            </TouchableOpacity>
          </View>
          <Image
            source={theme.image} // Utiliser l'image dynamique du thème
            style={styles.bannerImage}
            resizeMode="contain"
          />
        </Animated.View>

        {/* Advice Details */}
        <View style={styles.adviceDetailsContainer}>
          {theme.advice.map((tip, i) => (
            <Animated.View entering={FadeInUp.delay(i * 100 + 200)} key={i} style={styles.tipCard}>
              <View style={styles.tipIconContainer}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={24}
                  color={COLORS.success}
                />
              </View>
              <Text style={styles.tipText}>{tip}</Text>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: COLORS.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    flex: 1,
  },
  // Banner Card Styles
  bannerCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 15,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 25,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    paddingVertical: 20,
    paddingLeft: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  bannerContent: {
    flex: 1,
    paddingRight: 10,
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 5,
  },
  bannerSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginBottom: 15,
  },
  bannerActionButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  bannerActionButtonText: {
    color: COLORS.cardBackground,
    fontWeight: 'bold',
    fontSize: 14,
  },
  bannerImage: {
    width: width * 0.4,
    height: '100%',
    aspectRatio: 1,
    marginRight: -10,
  },
  // Advice Details Styles
  adviceDetailsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  tipIconContainer: {
    marginRight: 12,
    marginTop: 2,
  },
  tipText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    lineHeight: 24,
  },
});
