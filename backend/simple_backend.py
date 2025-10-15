from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import json

app = FastAPI(title="API Érosion Côtière")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Données en mémoire
users = []
alertes = []

class SignupRequest(BaseModel):
    email: str
    password: str
    username: str

class LoginRequest(BaseModel):
    email: str
    password: str

@app.get("/")
def root():
    return {"message": "API Érosion Côtière - OK", "status": "running"}

@app.post("/signup")
def signup(request: SignupRequest):
    print(f"SIGNUP: {request.email}")
    
    # Vérifier si existe
    for user in users:
        if user["email"] == request.email:
            raise HTTPException(status_code=409, detail="Email déjà utilisé")
    
    # Créer utilisateur
    new_user = {
        "id": len(users) + 1,
        "email": request.email,
        "username": request.username,
        "password": request.password
    }
    users.append(new_user)
    
    return {"message": "Compte créé avec succès!", "redirect": "/dashboard"}

@app.post("/login")
def login(request: LoginRequest):
    print(f"LOGIN: {request.email}")
    
    for user in users:
        if user["email"] == request.email and user["password"] == request.password:
            return {
                "message": "Connexion réussie",
                "redirect": "/dashboard",
                "user": {"email": user["email"], "nom_complet": user["username"]}
            }
    
    raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect")

@app.get("/alertes")
def get_alertes():
    return alertes

@app.post("/alertes")
def create_alerte(alerte_data: dict):
    print(f"ALERTE: {alerte_data}")
    
    new_alerte = {
        "id_alerte": len(alertes) + 1,
        "titre": alerte_data.get("titre", "Alerte"),
        "description": alerte_data.get("description"),
        "niveau_urgence": alerte_data.get("niveau_urgence", "élevé"),
        "latitude": alerte_data.get("latitude"),
        "longitude": alerte_data.get("longitude"),
        "zone": alerte_data.get("zone"),
        "date_creation": datetime.now().isoformat(),
        "statut": "active",
        "source": alerte_data.get("source", "Système")
    }
    
    alertes.append(new_alerte)
    return new_alerte

@app.get("/zones-dangereuses")
def get_zones():
    return []

@app.get("/test-connection")
def test():
    return {
        "status": "success",
        "message": "Connexion OK!",
        "timestamp": datetime.now().isoformat(),
        "users": len(users),
        "alertes": len(alertes)
    }

if __name__ == "__main__":
    import uvicorn
    print("🚀 Démarrage serveur sur 0.0.0.0:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)
