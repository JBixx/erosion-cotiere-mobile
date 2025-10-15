import React from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import { RealtimeDataService } from '../services/RealtimeDataService';

const MapComponent = ({ alerts = [], zones = [], onMarkerPress }) => {
  const mapMarkers = RealtimeDataService.formatMapData(alerts, zones);
  const mapRegion = RealtimeDataService.getMapRegion();

  const getMarkerColor = (level, type) => {
    if (type === 'alert') {
      return level === 'critique' ? '#FF4444' : '#FF8800';
    } else if (type === 'zone') {
      return level === 'critique' ? '#FF4444' : 
             level === 'élevé' ? '#FF8800' : 
             level === 'modéré' ? '#FFAA00' : '#00AA00';
    }
    return '#666666';
  };

  const getMarkerIcon = (type) => {
    return type === 'alert' ? '⚠️' : '📍';
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={mapRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
        showsCompass={true}
        showsScale={true}
      >
        {mapMarkers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={marker.coordinate}
            title={marker.title}
            description={marker.description}
            pinColor={getMarkerColor(marker.level, marker.type)}
            onPress={() => onMarkerPress && onMarkerPress(marker)}
          >
            <View style={[styles.markerContainer, { backgroundColor: getMarkerColor(marker.level, marker.type) }]}>
              <View style={styles.markerIcon}>
                {marker.type === 'alert' ? '⚠️' : '📍'}
              </View>
            </View>
          </Marker>
        ))}
        
        {/* Ajouter des cercles pour les zones dangereuses */}
        {zones.map((zone) => (
          <Circle
            key={`circle-${zone.id_zone}`}
            center={{
              latitude: parseFloat(zone.latitude),
              longitude: parseFloat(zone.longitude),
            }}
            radius={zone.rayon_km * 1000} // Convertir km en mètres
            strokeColor={getMarkerColor(zone.niveau_risque, 'zone')}
            fillColor={`${getMarkerColor(zone.niveau_risque, 'zone')}20`}
            strokeWidth={2}
          />
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  markerIcon: {
    fontSize: 20,
  },
});

export default MapComponent;
