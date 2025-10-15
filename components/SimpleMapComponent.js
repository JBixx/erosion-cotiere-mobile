import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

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

const SimpleMapComponent = ({ alerts = [], zones = [], onMarkerPress }) => {
  const getUrgencyColor = (level) => {
    switch (level) {
      case 'critique':
        return COLORS.critical;
      case 'élevé':
        return COLORS.elevated;
      default:
        return COLORS.subtext;
    }
  };

  const getUrgencyIcon = (level) => {
    switch (level) {
      case 'critique':
        return 'warning';
      case 'élevé':
        return 'alert-circle';
      default:
        return 'information-circle';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.mapHeader}>
        <Text style={styles.mapTitle}>Vue d'ensemble des Alertes</Text>
        <Text style={styles.mapSubtitle}>
          {alerts.length} alerte(s) • {zones.length} zone(s) surveillée(s)
        </Text>
      </View>

      <View style={styles.mapContent}>
        {/* Zone centrale représentant Pointe-Noire */}
        <View style={styles.centerZone}>
          <Ionicons name="location" size={32} color={COLORS.primary} />
          <Text style={styles.centerLabel}>Pointe-Noire</Text>
        </View>

        {/* Marqueurs d'alertes */}
        {alerts.map((alert, index) => (
          <TouchableOpacity
            key={alert.id_alerte}
            style={[
              styles.alertMarker,
              {
                backgroundColor: getUrgencyColor(alert.niveau_urgence),
                top: 60 + (index % 3) * 40,
                left: 80 + (index % 2) * 60,
              }
            ]}
            onPress={() => onMarkerPress && onMarkerPress(alert)}
          >
            <Ionicons 
              name={getUrgencyIcon(alert.niveau_urgence)} 
              size={16} 
              color="white" 
            />
          </TouchableOpacity>
        ))}

        {/* Zones dangereuses */}
        {zones.map((zone, index) => (
          <View
            key={zone.id_zone}
            style={[
              styles.zoneMarker,
              {
                backgroundColor: getUrgencyColor(zone.niveau_risque),
                top: 100 + (index % 2) * 50,
                right: 60 + (index % 2) * 40,
              }
            ]}
          >
            <Ionicons name="location-outline" size={14} color="white" />
          </View>
        ))}
      </View>

      {/* Légende */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.critical }]} />
          <Text style={styles.legendText}>Critique</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.elevated }]} />
          <Text style={styles.legendText}>Élevé</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.active }]} />
          <Text style={styles.legendText}>Zone surveillée</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  mapHeader: {
    marginBottom: 16,
  },
  mapTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.ink,
    marginBottom: 4,
  },
  mapSubtitle: {
    fontSize: 14,
    color: COLORS.subtext,
  },
  mapContent: {
    flex: 1,
    position: 'relative',
    backgroundColor: COLORS.bg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 200,
  },
  centerZone: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    backgroundColor: COLORS.bg,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  centerLabel: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  alertMarker: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  zoneMarker: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.bg,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: COLORS.text,
  },
});

export default SimpleMapComponent;
