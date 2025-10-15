#!/usr/bin/env python3
"""
Version simplifiée du backend pour tester la connexion
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

# FastAPI app
app = FastAPI(title="Erosion Cotiere Mobile API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    email: str
    password: str
    username: str

# Routes
@app.get("/")
def read_root():
    return {"message": "Backend Erosion Cotiere Mobile est en marche !"}

@app.post("/login")
def login(request: LoginRequest):
    print(f"Tentative de connexion pour: {request.email}")
    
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
    print(f"Tentative d'inscription pour: {request.email}")
    
    if request.email and request.password and request.username:
        return {
            "message": "Compte créé avec succès !", 
            "redirect": "/dashboard"
        }
    else:
        return {"error": "Tous les champs sont requis"}

if __name__ == "__main__":
    print("Démarrage du serveur de test...")
    print("Le serveur sera accessible sur http://localhost:8000")
    print("Documentation API: http://localhost:8000/docs")
    
    uvicorn.run(
        "simple_server:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
