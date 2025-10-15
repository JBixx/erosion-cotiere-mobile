import { API_CONFIG, buildApiUrl } from '../config/api';

// Service pour gérer les alertes
export class AlerteService {
  
  // Récupérer toutes les alertes actives
  static async getAlertes() {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.ALERTES));
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const alertes = await response.json();
      console.log('Alertes récupérées:', alertes);
      return alertes;
    } catch (error) {
      console.error('Erreur lors de la récupération des alertes:', error);
      throw error;
    }
  }
  
  // Récupérer une alerte spécifique
  static async getAlerte(id) {
    try {
      const response = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.ALERTES}/${id}`));
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const alerte = await response.json();
      return alerte;
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'alerte:', error);
      throw error;
    }
  }
  
  // Créer une nouvelle alerte
  static async createAlerte(alerteData) {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.ALERTES), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(alerteData),
      });
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const nouvelleAlerte = await response.json();
      console.log('Nouvelle alerte créée:', nouvelleAlerte);
      return nouvelleAlerte;
    } catch (error) {
      console.error('Erreur lors de la création de l\'alerte:', error);
      throw error;
    }
  }
  
  // Mettre à jour le statut d'une alerte
  static async updateAlerteStatut(id, statut) {
    try {
      const response = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.ALERTES}/${id}/statut`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ statut }),
      });
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('Statut de l\'alerte mis à jour:', result);
      return result;
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut:', error);
      throw error;
    }
  }
  
  // Récupérer les zones dangereuses
  static async getZonesDangereuses() {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.ZONES_DANGEREUSES));
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const zones = await response.json();
      console.log('Zones dangereuses récupérées:', zones);
      return zones;
    } catch (error) {
      console.error('Erreur lors de la récupération des zones dangereuses:', error);
      throw error;
    }
  }
  
  // Créer une nouvelle zone dangereuse
  static async createZoneDangereuse(zoneData) {
    try {
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.ZONES_DANGEREUSES), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(zoneData),
      });
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const nouvelleZone = await response.json();
      console.log('Nouvelle zone dangereuse créée:', nouvelleZone);
      return nouvelleZone;
    } catch (error) {
      console.error('Erreur lors de la création de la zone dangereuse:', error);
      throw error;
    }
  }
}
