import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StatusBar, // Ajout de StatusBar pour la personnalisation
  Image, // Ajout de Image
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import Animated, { FadeInUp } from "react-native-reanimated"; // Import de Animated

const COLORS = {
  primary: "#0B3D91", // Bleu foncé
  secondary: "#4D91FF", // Bleu clair pour accents
  accent: "#FFD700", // Jaune
  background: "#F5F7FA", // Fond très clair
  cardBackground: "#FFFFFF", // Fond de carte/bulle blanc
  textPrimary: "#1A202C", // Texte principal foncé
  textSecondary: "#4A5568", // Texte secondaire
  border: "#E2E8F0", // Bordure subtile
  danger: "#E53E3E", // Rouge danger
  dangerText: "#FFFFFF", // Texte blanc sur danger
};

export default function ReportScreen() {
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  const handleSend = () => {
    if (!description.trim() || !location.trim()) {
      Alert.alert("Erreur", "Merci de remplir tous les champs.");
      return;
    }
    // Ici, vous pouvez envoyer les données à un service technique ou backend
    Alert.alert("Signalement envoyé", "Merci, votre signalement a été transmis au service technique.");
    setDescription("");
    setLocation("");
  };

  const callEmergency = () => {
    const phoneNumber = "+242012345678";
    Alert.alert(
      "Appel d'urgence",
      "Voulez-vous contacter les secours ?",
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Appeler",
          onPress: () => {
            // Ouvre le dialer
            Linking.openURL(`tel:${phoneNumber}`);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* New Image above Banner Card */}
      <Image
        source={require('../assets/scam-alert-notification-vector-concept_1136916-503.jpg')}
        style={styles.topBannerImage}
        resizeMode="cover"
      />
      

      <Text style={styles.title}>Signaler un problème</Text>
      <Text style={styles.subtitle}>Décrivez le problème ou l'érosion constatée et sa localisation. Notre équipe technique interviendra rapidement.</Text>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <View style={styles.form}>
          <Text style={styles.label}>Description du problème</Text>
          <TextInput
            style={styles.input}
            placeholder="Décrivez le problème..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
          <Text style={styles.label}>Localisation</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Plage centrale, quartier X..."
            value={location}
            onChangeText={setLocation}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
            <Ionicons name="send" size={18} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.sendText}>Envoyer au service technique</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.emergencyButton} onPress={callEmergency}>
            <Ionicons name="call-outline" size={20} color={COLORS.dangerText} />
            <Text style={styles.emergencyText}>Contacter les secours</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20 },
  title: { fontSize: 26, textAlign: 'center', fontWeight: "800", color: COLORS.textPrimary, marginBottom: 10 },
  subtitle: { color: COLORS.textSecondary, marginBottom: 18, fontSize: 15, textAlign: 'center', marginTop: 5 },
  form: { flex: 1 },
  label: { fontWeight: "700", color: COLORS.textPrimary, marginBottom: 6, marginTop: 12 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.cardBackground,
    marginBottom: 8,
  },
  sendBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 18,
    marginTop: 18,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
    gap: 8,
  },
  sendText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  emergencyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.danger,
    paddingVertical: 14,
    borderRadius: 18,
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 4,
    gap: 10,
  },
  emergencyText: { color: COLORS.dangerText, fontWeight: "700", fontSize: 16 },
  
  // Styles for the new top image
  topBannerImage: {
    width: '65%',
    height: 150, // Fixed height for the top image
    borderRadius: 15,
    marginBottom: 20,
    marginLeft: 60,
  },

});