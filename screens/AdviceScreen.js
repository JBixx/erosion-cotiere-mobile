import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  LayoutAnimation,
  Platform,
  UIManager,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import Animated, { FadeInUp } from "react-native-reanimated";

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const COLORS = {
  primary: "#0B3D91", // Couleur primaire bleue foncée
  secondary: "#4D91FF", // Un bleu plus clair pour les accents
  accent: "#FFD700", // Jaune or pour les faits saillants
  background: "#F5F7FA", // Un fond gris très clair pour la modernité
  cardBackground: "#FFFFFF", // Fond de carte blanc pur
  textPrimary: "#1A202C", // Texte principal foncé
  textSecondary: "#4A5568", // Texte secondaire gris
  border: "#E2E8F0", // Bordure subtile
  iconPrimary: "#0B3D91", // Icônes bleues
  iconSecondary: "#A0AEC0", // Icônes grises
  success: "#48BB78", // Vert succès
  info: "#38B2AC", // Bleu-vert info
  warning: "#ECC94B", // Jaune avertissement
  danger: "#E53E3E", // Rouge danger
};

const newAdviceData = [
  {
    theme: "Observation Côtière",
    icon: "eye-outline",
    color: COLORS.secondary,
    image: require('../assets/OIP (1).webp'), // Image spécifique au thème
    advice: [
      "Rapportez toute modification significative de la ligne de côte.",
      "Notez la présence de nouvelles fissures ou d'affaissements du sol.",
      "Documentez les changements avec des photos géolocalisées.",
      "Soyez attentif aux variations des marées et aux tempêtes.",
      "Participez à des programmes de surveillance citoyenne.",
    ],
  },
  {
    theme: "Aménagements Durables",
    icon: "hammer-outline",
    color: COLORS.info,
    image: require('../assets/GLM_AppProcess.png'), // Image spécifique au thème
    advice: [
      "Évitez les constructions lourdes près du littoral.",
      "Utilisez des matériaux perméables pour les sols extérieurs.",
      "Privilégiez les plantes indigènes pour stabiliser les sols.",
      "Consultez des experts en ingénierie côtière pour tout projet.",
      "Respectez les zones tampons naturelles (mangroves, dunes).",
    ],
  },
  {
    theme: "Sensibilisation et Éducation",
    icon: "school-outline",
    color: COLORS.primary,
    image: require('../assets/OIP (2).webp'), // Image spécifique au thème
    advice: [
      "Informez-vous et informez votre communauté sur l'érosion côtière.",
      "Participez à des ateliers et séminaires sur la protection de l'environnement.",
      "Soutenez les initiatives locales de conservation.",
      "Enseignez aux jeunes générations l'importance de la côte.",
      "Diffusez les bonnes pratiques via les réseaux sociaux.",
    ],
  },
  {
    theme: "Actions d'Urgence",
    icon: "alert-circle-outline",
    color: COLORS.danger,
    image: require('../assets/2842748-1.jpg'), // Image spécifique au thème
    advice: [
      "En cas d'inondation ou de submersion, rejoignez un lieu sûr en hauteur.",
      "Suivez les instructions des autorités locales et des services d'urgence.",
      "Préparez un kit d'urgence avec des provisions et des documents importants.",
      "Éloignez-vous des zones touchées par des glissements de terrain.",
      "Aidez les personnes vulnérables (enfants, personnes âgées, personnes à mobilité réduite) à évacuer.",
    ],
  },
];

export default function AdviceScreen({ navigation }) {
  const [expandedSection, setExpandedSection] = React.useState(null);

  const toggleSection = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedSection(expandedSection === index ? null : index);
  };

  const renderAdviceCards = () => (
    <View style={styles.themeCardsContainer}>
      {newAdviceData.map((section, index) => (
        <TouchableOpacity
          key={index}
          style={styles.themeCard}
          onPress={() => navigation.navigate('AdviceDetail', { theme: section })} // Naviguer vers la page de détails
        >
          <View
            style={[
              styles.themeIconBackground,
              { backgroundColor: section.color + "20" }, // Légèrement transparent
            ]}
          >
            <Ionicons name={section.icon} size={30} color={section.color} />
          </View>
          <Text style={styles.themeCardTitle}>{section.theme}</Text>
          {expandedSection === index && (
            <View style={styles.themeTipsContainer}>
              {section.advice.map((tip, i) => (
                <View key={i} style={styles.themeTipRow}>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={16}
                    color={COLORS.success}
                    style={{ marginRight: 8 }}
                  />
                  <Text style={styles.themeTipText}>{tip}</Text>
                </View>
              ))}
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.headerTitle}>Conseils & Prévention</Text>

        {/* Main Banner Card */}
        <Animated.View entering={FadeInUp.delay(100)} style={styles.bannerCard}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Restez informé, agissez maintenant !</Text>
            <Text style={styles.bannerText}>Découvrez comment protéger nos côtes et minimiser les risques d'érosion. Chaque geste compte.</Text>
            <TouchableOpacity
              style={styles.bannerButton}
              onPress={() => Alert.alert("Plus d'infos", "Fonctionnalité à venir !")}
            >
              <Text style={styles.bannerButtonText}>En savoir plus</Text>
            </TouchableOpacity>
          </View>
          <Image
            source={require('../assets/scam-alert-notification-vector-concept_1136916-503.jpg')}
            style={styles.bannerImage}
            resizeMode="cover"
          />
        </Animated.View>

        {/* Section: Conseils par Thème */}
        <Text style={styles.sectionTitle}>Conseils par Thème</Text>
        {renderAdviceCards()}

        {/* Bouton pour lancer le quiz */}
        <TouchableOpacity
          style={styles.quizButton}
          onPress={() => navigation.navigate('Quiz')}
        >
          <Ionicons name="game-controller-outline" size={24} color={COLORS.cardBackground} style={{ marginRight: 10 }} />
          <Text style={styles.quizButtonText}>Testez vos connaissances !</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingHorizontal: 20, paddingTop: 20 },
  headerTitle: { 
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },

  // Styles pour la carte bannière principale
  bannerCard: {
    backgroundColor: COLORS.primary, // Couleur de fond de la bannière
    borderRadius: 15,
    marginBottom: 25,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    height: 180,
  },
  bannerContent: {
    flex: 2,
    padding: 20,
    justifyContent: 'center',
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.cardBackground,
    marginBottom: 8,
  },
  bannerText: {
    fontSize: 13,
    color: COLORS.cardBackground,
    marginBottom: 15,
  },
  bannerButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    color: COLORS.textPrimary,
    fontWeight: "bold",
    fontSize: 14,
  },
  bannerImage: {
    width: '0%',
    height: '50%',
    position: 'absolute',
    right: 0,
    top: 0,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginTop: 15,
    marginBottom: 20,
    marginLeft: 5,
  },

  // Styles pour les cartes de thème (grille)
  themeCardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  themeCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    width: '48%', // Deux cartes par ligne
    aspectRatio: 1, // Pour des cartes carrées
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  themeIconBackground: {
    borderRadius: 50,
    padding: 12,
    marginBottom: 10,
  },
  themeCardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textPrimary,
    textAlign: 'center',
    // Assurer que le texte ne déborde pas
    width: '100%',
    flexWrap: 'wrap',
  },

  // Styles pour le bouton Quiz (ajusté pour la nouvelle palette)
  quizButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 25,
    marginBottom: 20,
    gap: 10,
  },
  quizButtonText: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.cardBackground, 
  },
});
