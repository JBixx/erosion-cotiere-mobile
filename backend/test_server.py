from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List
import json
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv("config.env")

# FastAPI app
app = FastAPI(title="API Érosion Côtière - Test", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Données en mémoire pour les tests
users_data = []
alertes_data = []
zones_data = []

# Pydantic models
class SignupRequest(BaseModel):
    email: EmailStr
    password: str
    username: str

class LoginRequest(BaseModel):
    email: str
    password: str

class AlerteCreate(BaseModel):
    titre: str
    description: Optional[str] = None
    niveau_urgence: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    zone: Optional[str] = None
    source: Optional[str] = None
    donnees_meteo: Optional[dict] = None
    donnees_marines: Optional[dict] = None

# Routes d'authentification
@app.post("/signup")
def signup(request: SignupRequest):
    """Créer un nouveau compte utilisateur"""
    print(f"=== SIGNUP REQUEST ===")
    print(f"Email: {request.email}")
    print(f"Username: {request.username}")
    
    if not request.email or not request.password:
        raise HTTPException(status_code=400, detail="Email et mot de passe sont obligatoires.")

    # Vérifier si l'utilisateur existe déjà
    existing_user = next((u for u in users_data if u["email"] == request.email), None)
    if existing_user:
        raise HTTPException(status_code=409, detail="Un utilisateur avec cet email existe déjà.")

    try:
        new_user = {
            "id": len(users_data) + 1,
            "email": request.email,
            "username": request.username,
            "password": request.password,  # En production, hasher le mot de passe
            "created_at": datetime.now()
        }
        users_data.append(new_user)
        
        print(f"✅ Utilisateur créé: {new_user['email']}")
        return {"message": "Compte créé avec succès !", "redirect": "/dashboard"}
    except Exception as e:
        print(f"❌ Erreur: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erreur lors de la création du compte: {str(e)}")

@app.post("/login")
def login(request: LoginRequest):
    """Connexion utilisateur"""
    print(f"=== LOGIN REQUEST ===")
    print(f"Email: {request.email}")
    
    user = next((u for u in users_data if u["email"] == request.email), None)
    if not user or user["password"] != request.password:
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect.")

    print(f"✅ Connexion réussie: {user['email']}")
    return {
        "message": "Connexion réussie", 
        "redirect": "/dashboard", 
        "user": {
            "email": user["email"], 
            "nom_complet": user["username"]
        }
    }

# Routes pour les alertes
@app.get("/alertes")
def get_alertes():
    """Récupérer toutes les alertes actives"""
    print(f"=== GET ALERTES ===")
    print(f"Nombre d'alertes: {len(alertes_data)}")
    return alertes_data

@app.post("/alertes")
def create_alerte(alerte_data: AlerteCreate):
    """Créer une nouvelle alerte"""
    print("=== CREATE ALERTE ===")
    print(f"Données reçues: {alerte_data.dict()}")

    try:
        new_id = len(alertes_data) + 1
        nouvelle_alerte = {
            "id_alerte": new_id,
            "titre": alerte_data.titre,
            "description": alerte_data.description,
            "niveau_urgence": alerte_data.niveau_urgence,
            "latitude": alerte_data.latitude,
            "longitude": alerte_data.longitude,
            "zone": alerte_data.zone,
            "date_creation": datetime.now(),
            "statut": "active",
            "source": alerte_data.source or "Système externe",
            "donnees_meteo": alerte_data.donnees_meteo,
            "donnees_marines": alerte_data.donnees_marines
        }

        alertes_data.append(nouvelle_alerte)
        print(f"✅ Nouvelle alerte créée avec ID: {new_id}")
        print(f"📝 Titre: {nouvelle_alerte['titre']}")
        print(f"📍 Zone: {nouvelle_alerte['zone']}")
        return nouvelle_alerte
    except Exception as e:
        print(f"❌ Erreur lors de la création de l'alerte: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erreur lors de la création de l'alerte: {str(e)}")

# Routes pour les zones dangereuses
@app.get("/zones-dangereuses")
def get_zones_dangereuses():
    """Récupérer toutes les zones dangereuses actives"""
    print(f"=== GET ZONES ===")
    print(f"Nombre de zones: {len(zones_data)}")
    return zones_data

# Route de test
@app.get("/test-connection")
def test_connection():
    """Endpoint pour tester la connexion depuis d'autres PC"""
    return {
        "status": "success",
        "message": "Connexion réussie depuis un PC externe!",
        "timestamp": datetime.now().isoformat(),
        "server_ip": os.getenv("NETWORK_IP", "192.168.100.168"),
        "port": 8000,
        "users_count": len(users_data),
        "alertes_count": len(alertes_data)
    }

@app.get("/")
def read_root():
    return {
        "message": "API Érosion Côtière - Serveur de Test",
        "version": "1.0.0",
        "status": "running",
        "endpoints": {
            "auth": ["/signup", "/login"],
            "alertes": ["/alertes"],
            "zones": ["/zones-dangereuses"],
            "test": ["/test-connection"]
        }
    }

if __name__ == "__main__":
    import uvicorn
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 8000))
    print(f"🚀 Démarrage du serveur de test sur {host}:{port}")
    print(f"🌐 IP réseau: {os.getenv('NETWORK_IP', '192.168.100.168')}")
    print(f"📱 Testez avec: http://{os.getenv('NETWORK_IP', '192.168.100.168')}:{port}")
    uvicorn.run(app, host=host, port=port, reload=True)
