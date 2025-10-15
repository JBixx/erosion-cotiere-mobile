import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AlerteService } from '../services/AlerteService';

const { width, height } = Dimensions.get('window');

const COLORS = {
  backgroundGradientStart: '#FF6B6B',
  backgroundGradientEnd: '#4D91FF',
  cardBackground: '#FFFFFF',
  primaryText: '#2D3748',
  secondaryText: '#718096',
  buttonFilled: '#4D91FF',
  buttonText: '#FFFFFF',
  inputBorder: '#E0E0E0',
  inputBackground: '#F9FAFB',
  linkText: '#4D91FF',
  critical: '#FF4444',
  elevated: '#FF8800',
  active: '#00AA00',
  resolved: '#666666',
};

const AlertsScreen = ({ navigation }) => {
  const [alertes, setAlertes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Charger les alertes au démarrage
  useEffect(() => {
    loadAlertes();
  }, []);

  const loadAlertes = async () => {
    try {
      setLoading(true);
      const alertesData = await AlerteService.getAlertes();
      setAlertes(alertesData);
    } catch (error) {
      console.error('Erreur lors du chargement des alertes:', error);
      Alert.alert(
        'Erreur',
        'Impossible de charger les alertes. Vérifiez votre connexion au serveur.',
        [{ text: 'OK' }]
      );
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadAlertes();
    setRefreshing(false);
  };

  const handleAlertePress = (alerte) => {
    Alert.alert(
      alerte.titre,
      `${alerte.description}\n\nZone: ${alerte.zone || 'Non spécifiée'}\nNiveau: ${alerte.niveau_urgence}\nSource: ${alerte.source || 'Système'}`,
      [
        { text: 'Fermer', style: 'cancel' },
        alerte.statut === 'active' && {
          text: 'Marquer comme résolue',
          onPress: () => updateAlerteStatut(alerte.id_alerte, 'resolue'),
        },
      ].filter(Boolean)
    );
  };

  const updateAlerteStatut = async (id, statut) => {
    try {
      await AlerteService.updateAlerteStatut(id, statut);
      Alert.alert('Succès', 'Statut de l\'alerte mis à jour');
      loadAlertes(); // Recharger la liste
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      Alert.alert('Erreur', 'Impossible de mettre à jour le statut');
    }
  };

  const getUrgencyColor = (niveau) => {
    switch (niveau) {
      case 'critique':
        return COLORS.critical;
      case 'élevé':
        return COLORS.elevated;
      default:
        return COLORS.secondaryText;
    }
  };

  const getStatusColor = (statut) => {
    switch (statut) {
      case 'active':
        return COLORS.active;
      case 'resolue':
        return COLORS.resolved;
      default:
        return COLORS.secondaryText;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderAlerte = ({ item }) => (
    <TouchableOpacity
      style={styles.alerteCard}
      onPress={() => handleAlertePress(item)}
    >
      <View style={styles.alerteHeader}>
        <Text style={styles.alerteTitre}>{item.titre}</Text>
        <View style={[styles.urgenceBadge, { backgroundColor: getUrgencyColor(item.niveau_urgence) }]}>
          <Text style={styles.urgenceText}>{item.niveau_urgence}</Text>
        </View>
      </View>
      
      <Text style={styles.alerteDescription} numberOfLines={2}>
        {item.description || 'Aucune description disponible'}
      </Text>
      
      <View style={styles.alerteFooter}>
        <View style={styles.alerteInfo}>
          <Ionicons name="location-outline" size={16} color={COLORS.secondaryText} />
          <Text style={styles.alerteLocation}>
            {item.zone || 'Zone non spécifiée'}
          </Text>
        </View>
        
        <View style={styles.alerteInfo}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.statut) }]} />
          <Text style={styles.statusText}>{item.statut}</Text>
        </View>
      </View>
      
      <Text style={styles.alerteDate}>
        {formatDate(item.date_creation)}
      </Text>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="checkmark-circle-outline" size={64} color={COLORS.secondaryText} />
      <Text style={styles.emptyTitle}>Aucune alerte active</Text>
      <Text style={styles.emptyDescription}>
        Toutes les zones sont sécurisées pour le moment.
      </Text>
    </View>
  );

  if (loading) {
    return (
      <LinearGradient colors={[COLORS.cardBackground, COLORS.cardBackground]} style={styles.gradient}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.buttonFilled} />
            <Text style={styles.loadingText}>Chargement des alertes...</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={[COLORS.cardBackground, COLORS.cardBackground]} style={styles.gradient}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Alertes d'Érosion</Text>
          <Text style={styles.subtitle}>
            Surveillance en temps réel des zones côtières
          </Text>
        </View>

        <FlatList
          data={alertes}
          renderItem={renderAlerte}
          keyExtractor={(item) => item.id_alerte.toString()}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={renderEmptyState}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AlertsScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.primaryText,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.secondaryText,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  alerteCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  alerteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  alerteTitre: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primaryText,
    flex: 1,
    marginRight: 10,
  },
  urgenceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  urgenceText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  alerteDescription: {
    fontSize: 14,
    color: COLORS.secondaryText,
    lineHeight: 20,
    marginBottom: 12,
  },
  alerteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  alerteInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alerteLocation: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginLeft: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: COLORS.secondaryText,
    fontWeight: '500',
  },
  alerteDate: {
    fontSize: 11,
    color: COLORS.secondaryText,
    fontStyle: 'italic',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.primaryText,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    color: COLORS.secondaryText,
    textAlign: 'center',
    lineHeight: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: COLORS.secondaryText,
    marginTop: 16,
  },
});
