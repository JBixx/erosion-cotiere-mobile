# 🛠️ Guide de Dépannage - Erreurs React Native Maps

## ❌ **Erreur: RNMapsAirModule could not be found**

### 🔍 **Cause**
Cette erreur indique que `react-native-maps` n'est pas correctement lié au projet React Native.

### ✅ **Solutions**

#### **Solution 1: Utiliser la carte simplifiée (Recommandée pour le hackathon)**
```bash
# Le composant SimpleMapComponent est déjà configuré
# Aucune action requise - l'app fonctionne sans react-native-maps
```

#### **Solution 2: Configurer react-native-maps correctement**

1. **Désinstaller et réinstaller**
```bash
npm uninstall react-native-maps
npm install react-native-maps
```

2. **Lier le module**
```bash
npx react-native unlink react-native-maps
npx react-native link react-native-maps
```

3. **Configuration Android**
Ajouter dans `android/app/src/main/AndroidManifest.xml`:
```xml
<application>
    <meta-data
        android:name="com.google.android.geo.API_KEY"
        android:value="VOTRE_CLE_API_GOOGLE_MAPS" />
</application>

<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

4. **Redémarrer Metro**
```bash
npx react-native start --reset-cache
```

5. **Rebuilder l'app**
```bash
npx react-native run-android
```

#### **Solution 3: Utiliser Expo (Alternative)**
```bash
# Si vous utilisez Expo
expo install react-native-maps
```

### 🎯 **Recommandation pour le Hackathon**

**Utilisez la carte simplifiée** qui est déjà implémentée :
- ✅ Fonctionne immédiatement
- ✅ Affiche les alertes et zones
- ✅ Interface interactive
- ✅ Pas de configuration complexe
- ✅ Compatible avec tous les appareils

### 📱 **Fonctionnalités de la carte simplifiée**

- **📍 Marqueurs d'alertes** avec couleurs selon l'urgence
- **🎯 Zone centrale** représentant Pointe-Noire
- **📊 Légende** des niveaux d'alerte
- **👆 Interaction tactile** pour voir les détails
- **📈 Compteurs** d'alertes et zones

### 🔄 **Pour activer la vraie carte plus tard**

1. Obtenir une clé API Google Maps
2. Exécuter `python configure_maps.py`
3. Suivre les instructions de configuration
4. Remplacer `SimpleMapComponent` par `MapComponent`

---

## 🚀 **État Actuel du Système**

✅ **Fonctionnel sans carte native** :
- Tableau de bord complet
- Statistiques en temps réel
- Liste des alertes
- Carte simplifiée interactive
- Réception d'alertes depuis le réseau
- Mise à jour automatique

**Votre application est prête pour le hackathon !** 🏆
