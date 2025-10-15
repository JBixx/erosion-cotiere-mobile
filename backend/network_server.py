#!/usr/bin/env python3
"""
Serveur simplifié pour Erosion Cotiere Mobile avec API d'alertes
Version sans base de données pour tester la connexion réseau
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
import uvicorn

# FastAPI app
app = FastAPI(title="Erosion Cotiere Mobile API", version="1.0.0")

# CORS middleware - Configuration pour réseau local
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Permet toutes les origines pour le développement
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Models
class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    email: str
    password: str
    username: str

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

class AlerteResponse(BaseModel):
    id_alerte: int
    titre: str
    description: Optional[str]
    niveau_urgence: str
    latitude: Optional[float]
    longitude: Optional[float]
    zone: Optional[str]
    date_creation: datetime
    statut: str
    source: Optional[str]
    donnees_meteo: Optional[dict]
    donnees_marines: Optional[dict]

# Données en mémoire pour les tests
alertes_data = [
    {
        "id_alerte": 1,
        "titre": "Érosion critique détectée",
        "description": "Accélération importante de l'érosion côtière dans la zone de Pointe-Noire",
        "niveau_urgence": "critique",
        "latitude": -4.7781,
        "longitude": 11.8636,
        "zone": "Pointe-Noire Centre",
        "date_creation": datetime.now(),
        "statut": "active",
        "source": "Système de surveillance",
        "donnees_meteo": {"vent": "15 m/s", "houle": "2.5m"},
        "donnees_marines": {"niveau_mer": "1.2m", "courant": "fort"}
    },
    {
        "id_alerte": 2,
        "titre": "Zone à risque élevé",
        "description": "Détection d'une zone d'érosion accélérée près du port",
        "niveau_urgence": "élevé",
        "latitude": -4.7850,
        "longitude": 11.8700,
        "zone": "Port de Pointe-Noire",
        "date_creation": datetime.now(),
        "statut": "active",
        "source": "Capteurs IoT",
        "donnees_meteo": {"vent": "12 m/s", "houle": "1.8m"},
        "donnees_marines": {"niveau_mer": "0.9m", "courant": "modéré"}
    }
]

zones_dangereuses_data = [
    {
        "id_zone": 1,
        "nom_zone": "Zone critique Pointe-Noire",
        "description": "Zone d'érosion critique nécessitant une surveillance renforcée",
        "latitude": -4.7781,
        "longitude": 11.8636,
        "rayon_km": 2.0,
        "niveau_risque": "critique",
        "type_risque": "Érosion côtière",
        "actif": True
    }
]

# Routes principales
@app.get("/")
def read_root():
    return {
        "message": "API Erosion Cotiere Mobile", 
        "version": "1.0.0",
        "status": "running",
        "network_ip": "192.168.100.168:8000",
        "endpoints": {
            "auth": ["/login", "/signup"],
            "alertes": ["/alertes", "/alertes/{id}"],
            "zones": ["/zones-dangereuses"],
            "test": ["/test-connection"]
        }
    }

@app.get("/test-connection")
def test_connection():
    """Endpoint pour tester la connexion depuis d'autres PC"""
    return {
        "status": "success",
        "message": "Connexion réussie depuis un PC externe!",
        "timestamp": datetime.now().isoformat(),
        "server_ip": "192.168.100.168",
        "port": 8000
    }

# Authentication routes
@app.post("/login")
def login(request: LoginRequest):
    print(f"=== LOGIN REQUEST ===")
    print(f"Email: {request.email}")
    print(f"Password: {request.password}")
    
    # Pour le test, acceptons n'importe quel email/password
    if request.email and request.password:
        return {
            "message": "Connexion réussie", 
            "redirect": "/dashboard", 
            "user": {"email": request.email, "nom_complet": "Utilisateur Test"}
        }
    else:
        return {"error": "Email et mot de passe requis"}

@app.post("/signup")
def signup(request: SignupRequest):
    print(f"=== SIGNUP REQUEST ===")
    print(f"Email: {request.email}")
    print(f"Username: {request.username}")
    print(f"Password: {request.password}")
    
    if request.email and request.password and request.username:
        return {
            "message": "Compte créé avec succès !", 
            "redirect": "/dashboard"
        }
    else:
        return {"error": "Tous les champs sont requis"}

# Alertes routes
@app.get("/alertes", response_model=List[AlerteResponse])
def get_alertes():
    print("=== GET ALERTES ===")
    print(f"Retour de {len(alertes_data)} alertes")
    return alertes_data

@app.get("/alertes/{alerte_id}", response_model=AlerteResponse)
def get_alerte(alerte_id: int):
    print(f"=== GET ALERTE {alerte_id} ===")
    alerte = next((a for a in alertes_data if a["id_alerte"] == alerte_id), None)
    if not alerte:
        raise HTTPException(status_code=404, detail="Alerte non trouvée")
    return alerte

@app.post("/alertes")
def create_alerte(alerte_data: dict):
    print("=== CREATE ALERTE ===")
    print(f"Données reçues: {alerte_data}")
    
    # Validation des champs requis
    if not alerte_data.get("titre"):
        raise HTTPException(status_code=400, detail="Le champ 'titre' est requis")
    
    if not alerte_data.get("niveau_urgence"):
        raise HTTPException(status_code=400, detail="Le champ 'niveau_urgence' est requis")
    
    new_id = max([a["id_alerte"] for a in alertes_data]) + 1 if alertes_data else 1
    nouvelle_alerte = {
        "id_alerte": new_id,
        "titre": alerte_data.get("titre"),
        "description": alerte_data.get("description"),
        "niveau_urgence": alerte_data.get("niveau_urgence"),
        "latitude": alerte_data.get("latitude"),
        "longitude": alerte_data.get("longitude"),
        "zone": alerte_data.get("zone"),
        "date_creation": datetime.now(),
        "statut": "active",
        "source": alerte_data.get("source", "Système externe"),
        "donnees_meteo": alerte_data.get("donnees_meteo"),
        "donnees_marines": alerte_data.get("donnees_marines")
    }
    
    alertes_data.append(nouvelle_alerte)
    print(f"✅ Nouvelle alerte créée avec ID: {new_id}")
    print(f"📝 Titre: {nouvelle_alerte['titre']}")
    print(f"📍 Zone: {nouvelle_alerte['zone']}")
    return nouvelle_alerte

@app.put("/alertes/{alerte_id}/statut")
def update_alerte_statut(alerte_id: int, statut: str):
    print(f"=== UPDATE ALERTE {alerte_id} STATUT: {statut} ===")
    alerte = next((a for a in alertes_data if a["id_alerte"] == alerte_id), None)
    if not alerte:
        raise HTTPException(status_code=404, detail="Alerte non trouvée")
    
    alerte["statut"] = statut
    return {"message": f"Statut de l'alerte mis à jour: {statut}"}

# Zones dangereuses routes
@app.get("/zones-dangereuses")
def get_zones_dangereuses():
    print("=== GET ZONES DANGEREUSES ===")
    print(f"Retour de {len(zones_dangereuses_data)} zones")
    return zones_dangereuses_data

@app.post("/zones-dangereuses")
def create_zone_dangereuse(zone_data: dict):
    print("=== CREATE ZONE DANGEREUSE ===")
    print(f"Nom: {zone_data.get('nom_zone')}")
    print(f"Niveau risque: {zone_data.get('niveau_risque')}")
    
    new_id = max([z["id_zone"] for z in zones_dangereuses_data]) + 1
    nouvelle_zone = {
        "id_zone": new_id,
        "nom_zone": zone_data.get("nom_zone"),
        "description": zone_data.get("description"),
        "latitude": zone_data.get("latitude"),
        "longitude": zone_data.get("longitude"),
        "rayon_km": zone_data.get("rayon_km", 1.0),
        "niveau_risque": zone_data.get("niveau_risque"),
        "type_risque": zone_data.get("type_risque"),
        "actif": True
    }
    
    zones_dangereuses_data.append(nouvelle_zone)
    print(f"Nouvelle zone créée avec ID: {new_id}")
    return nouvelle_zone

if __name__ == "__main__":
    print("=== DÉMARRAGE DU SERVEUR EROSION COTIERE MOBILE ===")
    print("Le serveur sera accessible sur:")
    print("- http://localhost:8000 (local)")
    print("- http://192.168.100.168:8000 (réseau)")
    print("Documentation API: http://localhost:8000/docs")
    print("==================================================")
    
    uvicorn.run(
        app,
        host="0.0.0.0",  # Écoute sur toutes les interfaces réseau
        port=8000,
        reload=False,
        log_level="info"
    )
