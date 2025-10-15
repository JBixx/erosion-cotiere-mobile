# 🌊 Système d'Alerte d'Érosion Côtière - Pointe-Noire

Une application mobile React Native pour la surveillance en temps réel de l'érosion côtière à Pointe-Noire, Congo.

## 📱 Fonctionnalités

- **🔐 Authentification** : Inscription et connexion sécurisées
- **🗺️ Carte interactive** : Visualisation des alertes et zones dangereuses
- **📊 Tableau de bord** : Statistiques en temps réel
- **🚨 Alertes** : Réception et affichage d'alertes depuis le réseau
- **🔄 Mise à jour temps réel** : Actualisation automatique des données
- **📱 Interface moderne** : Design responsive et intuitif

## 🏗️ Architecture

### Frontend (React Native)
- **Screens** : Login, Signup, Home, Alerts, Report, etc.
- **Components** : Carte simplifiée, statistiques, boutons
- **Services** : API calls, gestion des données temps réel
- **Navigation** : Stack Navigator avec authentification

### Backend (FastAPI + PostgreSQL)
- **Authentification** : JWT, hashage des mots de passe
- **Base de données** : PostgreSQL avec tables alertes et zones
- **API REST** : Endpoints pour CRUD operations
- **CORS** : Configuration pour accès réseau

## 🚀 Installation et Lancement

### Prérequis
- Node.js 16+
- Python 3.8+
- PostgreSQL
- React Native CLI ou Expo CLI

### 1. Cloner le projet
```bash
git clone https://github.com/votre-username/erosion-cotiere-mobile.git
cd erosion-cotiere-mobile
```

### 2. Backend
```bash
cd backend

# Créer l'environnement virtuel
python -m venv venv

# Activer l'environnement virtuel
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# Installer les dépendances
pip install -r requirements.txt

# Configurer la base de données
python setup_db.py

# Démarrer le serveur
python main.py
```

### 3. Frontend
```bash
# Installer les dépendances
npm install

# Démarrer l'application
npm start
# ou
expo start
```

## 📊 Base de Données

### Tables principales
- **utilisateurs** : Gestion des comptes utilisateurs
- **alertes** : Alertes d'érosion côtière
- **zones_dangereuses** : Zones à risque surveillées

### Configuration
Modifiez `backend/config.env` avec vos paramètres :
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=erosion_db
DB_USER=postgres
DB_PASSWORD=votre_mot_de_passe
```

## 🌐 API Endpoints

### Authentification
- `POST /signup` - Créer un compte
- `POST /login` - Se connecter

### Alertes
- `GET /alertes` - Récupérer toutes les alertes
- `POST /alertes` - Créer une nouvelle alerte
- `PUT /alertes/{id}/statut` - Mettre à jour le statut

### Zones
- `GET /zones-dangereuses` - Récupérer les zones dangereuses

### Test
- `GET /test-connection` - Tester la connexion réseau

## 📱 Screenshots

### Tableau de bord
- Statistiques des alertes
- Carte interactive
- Liste des alertes récentes

### Authentification
- Interface de connexion moderne
- Gestion des erreurs réseau

## 🔧 Configuration Réseau

Pour recevoir des alertes depuis d'autres machines :

1. **Ouvrir le port 8000** :
```bash
# Windows (PowerShell en tant qu'administrateur)
netsh advfirewall firewall add rule name="FastAPI Port 8000" dir=in action=allow protocol=TCP localport=8000
```

2. **Tester la connexion** :
```bash
curl http://192.168.100.168:8000/test-connection
```

## 🛠️ Développement

### Structure du projet
```
├── screens/           # Écrans React Native
├── components/        # Composants réutilisables
├── services/         # Services API
├── config/           # Configuration
├── backend/          # Serveur FastAPI
│   ├── main.py       # Serveur principal
│   ├── schema.sql    # Schéma base de données
│   └── config.env    # Variables d'environnement
└── assets/           # Images et ressources
```

### Scripts utiles
```bash
# Backend
python backend/main.py                    # Serveur principal
python backend/setup_db.py               # Configuration DB
python backend/insert_test_data.py       # Données de test

# Frontend
npm start                                # Démarrer Metro
npm run android                          # Build Android
npm run ios                              # Build iOS
```

## 🚨 Résolution de problèmes

### Erreur "Network Error"
1. Vérifier que le backend est démarré
2. Vérifier l'IP réseau dans la configuration
3. Tester avec `curl http://localhost:8000`

### Erreur "Module not found"
```bash
# Réinstaller les dépendances
pip install -r backend/requirements.txt
npm install
```

### Problème de base de données
```bash
# Utiliser le serveur simple (sans DB)
python backend/simple_backend.py
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit vos changements (`git commit -m 'Ajouter nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👥 Équipe

- **Développement** : Équipe Hackathon Pointe-Noire
- **Backend** : FastAPI + PostgreSQL
- **Frontend** : React Native + Expo

## 📞 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Contacter l'équipe de développement

---

**🏆 Projet développé lors du Hackathon Pointe-Noire 2025**

*Système de surveillance d'érosion côtière pour la protection de l'environnement marin*
