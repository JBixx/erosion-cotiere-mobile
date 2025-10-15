import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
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

const AlertStatsCard = ({ stats }) => {
  const statItems = [
    {
      label: 'Total',
      value: stats.total,
      icon: 'alert-circle-outline',
      color: COLORS.primary,
    },
    {
      label: 'Critique',
      value: stats.critique,
      icon: 'warning-outline',
      color: COLORS.critical,
    },
    {
      label: 'Élevé',
      value: stats.eleve,
      icon: 'trending-up-outline',
      color: COLORS.elevated,
    },
    {
      label: 'Active',
      value: stats.active,
      icon: 'radio-button-on-outline',
      color: COLORS.active,
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Statistiques des Alertes</Text>
      <View style={styles.statsGrid}>
        {statItems.map((item, index) => (
          <View key={index} style={styles.statItem}>
            <View style={[styles.iconContainer, { backgroundColor: `${item.color}20` }]}>
              <Ionicons name={item.icon} size={24} color={item.color} />
            </View>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.ink,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.ink,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.subtext,
    textAlign: 'center',
  },
});

export default AlertStatsCard;
