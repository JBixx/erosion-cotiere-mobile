#!/usr/bin/env python3
"""
Version ultra-simplifiée du backend pour déboguer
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
    print(f"=== LOGIN REQUEST ===")
    print(f"Email: {request.email}")
    print(f"Password: {request.password}")
    
    try:
        # Pour le test, acceptons n'importe quel email/password
        if request.email and request.password:
            response = {
                "message": "Connexion réussie", 
                "redirect": "/dashboard",
                "user": {"email": request.email, "nom_complet": "Utilisateur Test"}
            }
            print(f"Response: {response}")
            return response
        else:
            error_response = {"error": "Email et mot de passe requis"}
            print(f"Error: {error_response}")
            return error_response
    except Exception as e:
        print(f"Exception in login: {e}")
        return {"error": f"Erreur serveur: {str(e)}"}

@app.post("/signup")
def signup(request: SignupRequest):
    print(f"=== SIGNUP REQUEST ===")
    print(f"Email: {request.email}")
    print(f"Username: {request.username}")
    print(f"Password: {request.password}")
    
    try:
        if request.email and request.password and request.username:
            response = {
                "message": "Compte créé avec succès !", 
                "redirect": "/dashboard"
            }
            print(f"Response: {response}")
            return response
        else:
            error_response = {"error": "Tous les champs sont requis"}
            print(f"Error: {error_response}")
            return error_response
    except Exception as e:
        print(f"Exception in signup: {e}")
        return {"error": f"Erreur serveur: {str(e)}"}

if __name__ == "__main__":
    print("=== DÉMARRAGE DU SERVEUR DE TEST ===")
    print("Le serveur sera accessible sur http://localhost:8000")
    print("Documentation API: http://localhost:8000/docs")
    print("=====================================")
    
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        reload=False,
        log_level="debug"
    )
