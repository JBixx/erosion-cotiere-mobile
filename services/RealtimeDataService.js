import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG, buildApiUrl } from '../config/api';

// Service pour gérer les données en temps réel
export class RealtimeDataService {
  
  // Récupérer les alertes actives
  static async getActiveAlerts() {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.ALERTES));
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const alerts = await response.json();
      
      // Sauvegarder en cache local
      await AsyncStorage.setItem('cached_alerts', JSON.stringify(alerts));
      
      return alerts;
    } catch (error) {
      console.error('Erreur lors de la récupération des alertes:', error);
      
      // En cas d'erreur, essayer de récupérer depuis le cache
      try {
        const cachedAlerts = await AsyncStorage.getItem('cached_alerts');
        if (cachedAlerts) {
          console.log('Utilisation des données en cache');
          return JSON.parse(cachedAlerts);
        }
      } catch (cacheError) {
        console.error('Erreur lors de la récupération du cache:', cacheError);
      }
      
      throw error;
    }
  }
  
  // Récupérer les zones dangereuses
  static async getDangerousZones() {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.ZONES_DANGEREUSES));
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const zones = await response.json();
      
      // Sauvegarder en cache local
      await AsyncStorage.setItem('cached_zones', JSON.stringify(zones));
      
      return zones;
    } catch (error) {
      console.error('Erreur lors de la récupération des zones:', error);
      
      // En cas d'erreur, essayer de récupérer depuis le cache
      try {
        const cachedZones = await AsyncStorage.getItem('cached_zones');
        if (cachedZones) {
          console.log('Utilisation des zones en cache');
          return JSON.parse(cachedZones);
        }
      } catch (cacheError) {
        console.error('Erreur lors de la récupération du cache:', cacheError);
      }
      
      throw error;
    }
  }
  
  // Obtenir les statistiques des alertes
  static getAlertStats(alerts) {
    const stats = {
      total: alerts.length,
      critique: alerts.filter(a => a.niveau_urgence === 'critique').length,
      eleve: alerts.filter(a => a.niveau_urgence === 'élevé').length,
      active: alerts.filter(a => a.statut === 'active').length,
      resolue: alerts.filter(a => a.statut === 'resolue').length,
    };
    
    return stats;
  }
  
  // Formater les données pour la carte
  static formatMapData(alerts, zones) {
    const mapMarkers = [];
    
    // Ajouter les alertes comme marqueurs
    alerts.forEach(alert => {
      if (alert.latitude && alert.longitude) {
        mapMarkers.push({
          id: `alert-${alert.id_alerte}`,
          type: 'alert',
          coordinate: {
            latitude: parseFloat(alert.latitude),
            longitude: parseFloat(alert.longitude),
          },
          title: alert.titre,
          description: alert.description,
          level: alert.niveau_urgence,
          zone: alert.zone,
          status: alert.statut,
          source: alert.source,
          date: alert.date_creation,
        });
      }
    });
    
    // Ajouter les zones dangereuses comme marqueurs
    zones.forEach(zone => {
      if (zone.latitude && zone.longitude) {
        mapMarkers.push({
          id: `zone-${zone.id_zone}`,
          type: 'zone',
          coordinate: {
            latitude: parseFloat(zone.latitude),
            longitude: parseFloat(zone.longitude),
          },
          title: zone.nom_zone,
          description: zone.description,
          level: zone.niveau_risque,
          radius: zone.rayon_km,
          type_risque: zone.type_risque,
        });
      }
    });
    
    return mapMarkers;
  }
  
  // Obtenir la région de la carte centrée sur Pointe-Noire
  static getMapRegion() {
    return {
      latitude: -4.7781,
      longitude: 11.8636,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    };
  }
}
