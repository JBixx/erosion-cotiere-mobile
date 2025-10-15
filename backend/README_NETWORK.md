# Erosion Cotiere Mobile - Configuration Réseau

## 🚀 Démarrage Rapide

### 1. Démarrer le Serveur Backend
```bash
cd backend
python start_server.py
```

Le serveur sera accessible sur :
- **Local** : http://localhost:8000
- **Réseau** : http://192.168.100.168:8000

### 2. Tester la Connexion
Ouvrez votre navigateur et allez sur :
- http://192.168.100.168:8000 (page d'accueil de l'API)
- http://192.168.100.168:8000/docs (documentation interactive)

## 📡 Configuration Réseau

### Adresse IP du Serveur
- **Votre IP** : 192.168.100.168
- **Port** : 8000
- **URL complète** : http://192.168.100.168:8000

### Configuration Frontend
Le frontend est configuré pour utiliser :
- `localhost:8000` en développement
- `192.168.100.168:8000` sur appareils réseau

## 🔗 Endpoints API Disponibles

### Authentification
- `POST /login` - Connexion utilisateur
- `POST /signup` - Inscription utilisateur

### Alertes
- `GET /alertes` - Récupérer toutes les alertes actives
- `GET /alertes/{id}` - Récupérer une alerte spécifique
- `POST /alertes` - Créer une nouvelle alerte
- `PUT /alertes/{id}/statut` - Mettre à jour le statut d'une alerte

### Zones Dangereuses
- `GET /zones-dangereuses` - Récupérer toutes les zones dangereuses
- `POST /zones-dangereuses` - Créer une nouvelle zone dangereuse

## 📱 Test sur Appareil Mobile

### Configuration Android
1. Assurez-vous que votre appareil est sur le même réseau WiFi
2. Le serveur doit être démarré sur votre ordinateur
3. L'app utilisera automatiquement l'adresse réseau

### Configuration iOS
1. Même processus que Android
2. Vérifiez que le pare-feu autorise les connexions sur le port 8000

## 🛠️ Données de Test

Le serveur inclut des données de test :

### Alertes Exemple
- **Alerte 1** : Érosion critique détectée à Pointe-Noire Centre
- **Alerte 2** : Zone à risque élevé près du port

### Zones Dangereuses
- **Zone 1** : Zone critique Pointe-Noire (rayon 2km)

## 🔧 Dépannage

### Problème : "Impossible de se connecter au serveur"
1. Vérifiez que le serveur est démarré
2. Vérifiez votre adresse IP : `ipconfig`
3. Testez avec localhost d'abord
4. Vérifiez le pare-feu Windows

### Problème : "Network Error" sur mobile
1. Vérifiez que l'appareil est sur le même réseau
2. Testez l'URL dans le navigateur mobile
3. Vérifiez que le port 8000 n'est pas bloqué

### Changer l'Adresse IP
Si votre IP change, modifiez dans :
- `screens/LoginScreen.js` (ligne 66)
- `screens/SignupScreen.js` (ligne 67)
- `backend/config.env` (ligne 16)

## 📊 Monitoring

### Logs du Serveur
Le serveur affiche tous les logs dans la console :
- Requêtes reçues
- Réponses envoyées
- Erreurs éventuelles

### Test de Connexion
```bash
# Test avec curl (si disponible)
curl http://192.168.100.168:8000

# Test avec PowerShell
Invoke-WebRequest -Uri "http://192.168.100.168:8000" -Method GET
```

## 🎯 Prochaines Étapes

1. **Tester la connexion** depuis votre mobile
2. **Créer des alertes** via l'API
3. **Intégrer avec la base de données** PostgreSQL
4. **Ajouter l'authentification** JWT
5. **Implémenter les notifications** push

---

**Note** : Ce serveur fonctionne en mode test avec des données en mémoire. Pour la production, configurez PostgreSQL et utilisez `complete_server.py`.
