import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  StatusBar, 
  ScrollView, 
  RefreshControl, 
  Alert,
  ActivityIndicator,
  Dimensions 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { RealtimeDataService } from '../services/RealtimeDataService';
import AlertStatsCard from '../components/AlertStatsCard';
import SimpleMapComponent from '../components/SimpleMapComponent';

const { width, height } = Dimensions.get('window');

const COLORS = {
  primary: '#0B3D91',
  primaryDark: '#082B67',
  ink: '#111827',
  text: '#374151',
  subtext: '#6B7280',
  bg: '#FFFFFF',
  card: '#F5F7FB',
  border: '#E5E7EB',
  critical: '#FF4444',
  elevated: '#FF8800',
  active: '#00AA00',
  resolved: '#666666',
};

const HomeScreen = ({ navigation }) => {
  const [alerts, setAlerts] = useState([]);
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Charger les données au démarrage
  useEffect(() => {
    loadData();
    
    // Mise à jour automatique toutes les 30 secondes
    const interval = setInterval(() => {
      loadData(false); // Chargement silencieux
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const loadData = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      
      const [alertsData, zonesData] = await Promise.all([
        RealtimeDataService.getActiveAlerts(),
        RealtimeDataService.getDangerousZones(),
      ]);
      
      setAlerts(alertsData);
      setZones(zonesData);
      setLastUpdate(new Date());
      
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      Alert.alert(
        'Erreur',
        'Impossible de charger les données. Vérifiez votre connexion.',
        [{ text: 'OK' }]
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadData(false);
  }, []);

  const handleMarkerPress = (marker) => {
    Alert.alert(
      marker.title,
      `${marker.description}\n\nZone: ${marker.zone || 'Non spécifiée'}\nNiveau: ${marker.level}\nSource: ${marker.source || 'Système'}`,
      [{ text: 'Fermer' }]
    );
  };

  const formatLastUpdate = () => {
    const now = new Date();
    const diff = Math.floor((now - lastUpdate) / 1000);
    
    if (diff < 60) return `Il y a ${diff}s`;
    if (diff < 3600) return `Il y a ${Math.floor(diff / 60)}min`;
    return `Il y a ${Math.floor(diff / 3600)}h`;
  };

  const stats = RealtimeDataService.getAlertStats(alerts);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Chargement des données...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
          <Text style={styles.heroTitle}>Tableau de bord</Text>
          <Text style={styles.heroSubtitle}>
            Surveillance en temps réel de l'érosion côtière
          </Text>
          <View style={styles.updateInfo}>
            <Ionicons name="time-outline" size={16} color={COLORS.subtext} />
            <Text style={styles.updateText}>Dernière mise à jour: {formatLastUpdate()}</Text>
          </View>
        </Animated.View>

        {/* Statistiques */}
        <Animated.View entering={FadeInUp.delay(200)} style={styles.content}>
          <AlertStatsCard stats={stats} />
        </Animated.View>

        {/* Carte simplifiée */}
        <Animated.View entering={FadeInUp.delay(300)} style={styles.mapContainer}>
          <Text style={styles.sectionTitle}>Vue d'ensemble des Alertes</Text>
          <View style={styles.mapWrapper}>
            <SimpleMapComponent 
              alerts={alerts} 
              zones={zones} 
              onMarkerPress={handleMarkerPress}
            />
          </View>
        </Animated.View>

        {/* Liste des alertes récentes */}
        <Animated.View entering={FadeInUp.delay(400)} style={styles.alertsContainer}>
          <Text style={styles.sectionTitle}>Alertes Récentes</Text>
          {alerts.slice(0, 3).map((alert, index) => (
            <View key={alert.id_alerte} style={styles.alertItem}>
              <View style={styles.alertHeader}>
                <View style={[
                  styles.alertLevelBadge, 
                  { backgroundColor: alert.niveau_urgence === 'critique' ? COLORS.critical : COLORS.elevated }
                ]}>
                  <Text style={styles.alertLevelText}>{alert.niveau_urgence}</Text>
                </View>
                <Text style={styles.alertDate}>
                  {new Date(alert.date_creation).toLocaleDateString('fr-FR')}
                </Text>
              </View>
              <Text style={styles.alertTitle}>{alert.titre}</Text>
              <Text style={styles.alertDescription} numberOfLines={2}>
                {alert.description || 'Aucune description disponible'}
              </Text>
              <Text style={styles.alertZone}>📍 {alert.zone || 'Zone non spécifiée'}</Text>
            </View>
          ))}
          
          {alerts.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons name="checkmark-circle-outline" size={48} color={COLORS.subtext} />
              <Text style={styles.emptyText}>Aucune alerte active</Text>
              <Text style={styles.emptySubtext}>Toutes les zones sont sécurisées</Text>
            </View>
          )}
        </Animated.View>

        {/* Boutons d'action */}
        <Animated.View entering={FadeInUp.delay(500)} style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => navigation.navigate('Alerts')}
          >
            <Ionicons name="list-outline" size={20} color={COLORS.bg} />
            <Text style={styles.actionButtonText}>Voir toutes les alertes</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.secondaryButton]} 
            onPress={() => navigation.navigate('Report')}
          >
            <Ionicons name="add-circle-outline" size={20} color={COLORS.primary} />
            <Text style={[styles.actionButtonText, styles.secondaryButtonText]}>Signaler une alerte</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Bouton de déconnexion */}
        <Animated.View entering={FadeInUp.delay(600)} style={styles.logoutContainer}>
          <TouchableOpacity 
            style={styles.logoutButton} 
            activeOpacity={0.85} 
            onPress={() => navigation.navigate('Login')}
          >
            <Ionicons name="log-out-outline" size={20} color={COLORS.bg} />
            <Text style={styles.logoutButtonText}>Se déconnecter</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.bg 
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.subtext,
  },
  header: { 
    paddingHorizontal: 20, 
    paddingVertical: 20,
    backgroundColor: COLORS.bg,
  },
  heroTitle: { 
    fontSize: 28, 
    fontWeight: '800', 
    textAlign: 'center', 
    color: COLORS.ink,
    marginBottom: 8,
  },
  heroSubtitle: { 
    fontSize: 16,
    textAlign: 'center', 
    color: COLORS.text,
    marginBottom: 12,
  },
  updateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateText: {
    fontSize: 12,
    color: COLORS.subtext,
    marginLeft: 4,
  },
  content: {
    paddingHorizontal: 20,
  },
  mapContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.ink,
    marginBottom: 12,
  },
  mapWrapper: {
    height: 250,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mapPlaceholder: {
    height: 250,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 12,
    marginBottom: 4,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: COLORS.subtext,
    textAlign: 'center',
  },
  alertsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  alertItem: {
    backgroundColor: COLORS.bg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  alertLevelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  alertLevelText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  alertDate: {
    fontSize: 12,
    color: COLORS.subtext,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.ink,
    marginBottom: 6,
  },
  alertDescription: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 8,
  },
  alertZone: {
    fontSize: 12,
    color: COLORS.subtext,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 12,
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.subtext,
  },
  actionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButtonText: {
    color: COLORS.bg,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  secondaryButton: {
    backgroundColor: COLORS.bg,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  secondaryButtonText: {
    color: COLORS.primary,
  },
  logoutContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.critical,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutButtonText: {
    color: COLORS.bg,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
