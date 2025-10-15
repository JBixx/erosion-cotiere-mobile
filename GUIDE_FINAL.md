# 🚀 GUIDE COMPLET - LANCEMENT DE L'APPLICATION

## ✅ **SOLUTION FINALE - COMMANDES EXACTES**

### **1. BACKEND (Terminal 1)**
```bash
# Aller dans le répertoire backend
cd backend

# Démarrer le serveur principal (avec base de données)
.\venv\Scripts\python.exe main.py
```

### **2. FRONTEND (Terminal 2)**
```bash
# Aller dans le répertoire racine
cd ..

# Démarrer l'app React Native
npm start
# ou
expo start
```

## 📊 **BACKENDS DISPONIBLES**

| Fichier | Fonction | Base de données | Authentification |
|---------|----------|----------------|------------------|
| `main.py` | ✅ **PRINCIPAL** | ✅ PostgreSQL | ✅ Oui |
| `database_server.py` | Serveur complet | ✅ PostgreSQL | ✅ Oui |
| `unified_server.py` | Serveur unifié | ✅ PostgreSQL | ✅ Oui |
| `simple_backend.py` | Test simple | ❌ Non | ✅ Oui |

## 🔧 **PROBLÈME IDENTIFIÉ ET RÉSOLU**

**Problème** : Vous utilisiez `network_server.py` (sans authentification) au lieu de `main.py` (avec authentification).

**Solution** : Utiliser `main.py` qui gère :
- ✅ Authentification (signup/login)
- ✅ Base de données PostgreSQL
- ✅ Réception d'alertes
- ✅ Zones dangereuses

## 🌐 **ENDPOINTS DISPONIBLES**

- `POST /signup` - Créer un compte
- `POST /login` - Se connecter  
- `GET /alertes` - Récupérer les alertes
- `POST /alertes` - Créer une alerte
- `GET /zones-dangereuses` - Récupérer les zones
- `GET /test-connection` - Test de connexion

## 📱 **CONFIGURATION FRONTEND**

Votre app frontend est déjà configurée pour :
- `http://localhost:8000` en développement
- `http://192.168.100.168:8000` sur appareil physique

## 🚨 **EN CAS DE PROBLÈME**

### **Erreur: "Network Error"**
```bash
# Vérifier que le serveur fonctionne
netstat -an | findstr :8000

# Redémarrer
taskkill /f /im python.exe
.\venv\Scripts\python.exe main.py
```

### **Erreur: "Module not found"**
```bash
# Réinstaller les dépendances
.\venv\Scripts\pip.exe install fastapi uvicorn sqlalchemy psycopg2-binary python-dotenv passlib[bcrypt] pydantic[email]
```

### **Erreur: Base de données**
```bash
# Utiliser le serveur simple (sans DB)
.\venv\Scripts\python.exe simple_backend.py
```

## 🎯 **COMMANDES RAPIDES**

```bash
# Terminal 1 - Backend
cd backend
.\venv\Scripts\python.exe main.py

# Terminal 2 - Frontend  
cd ..
npm start
```

## ✅ **RÉSULTAT ATTENDU**

1. **Backend** : Serveur accessible sur `http://192.168.100.168:8000`
2. **Frontend** : App mobile fonctionne avec authentification
3. **Base de données** : PostgreSQL connectée et fonctionnelle
4. **Alertes** : Réception depuis votre deuxième PC
5. **Carte** : Affichage des alertes en temps réel

---

## 🏆 **VOTRE SYSTÈME EST PRÊT !**

**Backend principal** : `main.py` (avec base de données PostgreSQL)  
**Commande de lancement** : `.\venv\Scripts\python.exe main.py`

**Votre système d'alerte d'érosion côtière est maintenant opérationnel !** 🚀
