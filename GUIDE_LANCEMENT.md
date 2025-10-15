# 🚀 GUIDE COMPLET - LANCEMENT DE L'APPLICATION

## ❌ **PROBLÈME IDENTIFIÉ**
Vous utilisez deux serveurs différents :
1. `network_server.py` - pour recevoir les alertes (sans authentification)
2. `main.py` - pour l'authentification (avec base de données)

**Votre app frontend essaie de se connecter au mauvais serveur !**

## ✅ **SOLUTION COMPLÈTE**

### **Étape 1: Arrêter tous les serveurs**
```bash
# Dans PowerShell
taskkill /f /im python.exe
```

### **Étape 2: Utiliser le serveur unifié**
```bash
cd backend
venv\Scripts\uvicorn.exe test_server:app --host 0.0.0.0 --port 8000
```

### **Étape 3: Tester la connexion**
```bash
# Test simple
Invoke-WebRequest -Uri "http://localhost:8000" -Method GET

# Test signup
$body = @{email="test@test.com"; password="12345"; username="Test"} | ConvertTo-Json
Invoke-WebRequest -Uri "http://localhost:8000/signup" -Method POST -Body $body -ContentType "application/json"
```

### **Étape 4: Démarrer l'app frontend**
```bash
# Dans le répertoire racine
npm start
# ou
expo start
```

## 🔧 **CONFIGURATION FRONTEND**

Votre app frontend est déjà configurée pour utiliser :
- `http://localhost:8000` en développement
- `http://192.168.100.168:8000` sur appareil physique

## 📱 **TEST COMPLET**

1. **Backend** : `venv\Scripts\uvicorn.exe test_server:app --host 0.0.0.0 --port 8000`
2. **Frontend** : `npm start` ou `expo start`
3. **Test signup** : Utilisez l'app mobile avec email/password
4. **Test alertes** : Envoyez des alertes depuis votre deuxième PC

## 🌐 **ENDPOINTS DISPONIBLES**

- `POST /signup` - Créer un compte
- `POST /login` - Se connecter
- `GET /alertes` - Récupérer les alertes
- `POST /alertes` - Créer une alerte
- `GET /zones-dangereuses` - Récupérer les zones
- `GET /test-connection` - Test de connexion

## 🚨 **EN CAS DE PROBLÈME**

### **Problème: "Network Error"**
```bash
# Vérifier que le serveur fonctionne
netstat -an | findstr :8000

# Redémarrer le serveur
taskkill /f /im python.exe
venv\Scripts\uvicorn.exe test_server:app --host 0.0.0.0 --port 8000
```

### **Problème: "Module not found"**
```bash
# Réinstaller les dépendances
venv\Scripts\pip.exe install fastapi uvicorn python-dotenv pydantic[email]
```

### **Problème: Port déjà utilisé**
```bash
# Changer le port dans test_server.py
# Ligne: port = int(os.getenv("PORT", 8001))
```

## 📋 **COMMANDES RAPIDES**

```bash
# Démarrer le backend
cd backend
venv\Scripts\uvicorn.exe test_server:app --host 0.0.0.0 --port 8000

# Démarrer le frontend (nouveau terminal)
npm start

# Tester la connexion
Invoke-WebRequest -Uri "http://localhost:8000/test-connection" -Method GET
```

## 🎯 **RÉSULTAT ATTENDU**

✅ **Backend** : Serveur accessible sur `http://192.168.100.168:8000`  
✅ **Frontend** : App mobile fonctionne avec authentification  
✅ **Alertes** : Réception depuis votre deuxième PC  
✅ **Carte** : Affichage des alertes en temps réel  

---

## 🚀 **COMMANDE UNIQUE POUR TOUT DÉMARRER**

```bash
# Terminal 1 - Backend
cd backend && venv\Scripts\uvicorn.exe test_server:app --host 0.0.0.0 --port 8000

# Terminal 2 - Frontend  
npm start
```

**Votre système d'alerte d'érosion côtière sera opérationnel !** 🏆
