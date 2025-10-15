#!/usr/bin/env python3
"""
Serveur complet avec base de données PostgreSQL pour Erosion Cotiere Mobile
"""
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Text, Numeric, Boolean, DateTime, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from passlib.context import CryptContext
from dotenv import load_dotenv
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
import os
import json
import uvicorn

# Load environment variables
load_dotenv("config.env")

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

# Database setup
DATABASE_URL = f"postgresql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Database Models
class User(Base):
    __tablename__ = "utilisateurs"

    id_utilisateur = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    nom_complet = Column(String)
    mot_de_passe_chiffre = Column(String)
    date_creation = Column(DateTime, default=datetime.utcnow)
    date_derniere_connexion = Column(DateTime)
    actif = Column(Boolean, default=True)

class Alerte(Base):
    __tablename__ = "alertes"

    id_alerte = Column(Integer, primary_key=True, index=True)
    titre = Column(String, nullable=False)
    description = Column(Text)
    niveau_urgence = Column(String, nullable=False)
    latitude = Column(Numeric(10, 8))
    longitude = Column(Numeric(11, 8))
    zone = Column(String)
    date_creation = Column(DateTime, default=datetime.utcnow)
    date_mise_a_jour = Column(DateTime, default=datetime.utcnow)
    statut = Column(String, default='active')
    source = Column(String)
    donnees_meteo = Column(JSON)
    donnees_marines = Column(JSON)

class ZoneDangereuse(Base):
    __tablename__ = "zones_dangereuses"

    id_zone = Column(Integer, primary_key=True, index=True)
    nom_zone = Column(String, nullable=False)
    description = Column(Text)
    latitude = Column(Numeric(10, 8), nullable=False)
    longitude = Column(Numeric(11, 8), nullable=False)
    rayon_km = Column(Numeric(8, 2), default=1.0)
    niveau_risque = Column(String, nullable=False)
    type_risque = Column(String)
    date_creation = Column(DateTime, default=datetime.utcnow)
    date_mise_a_jour = Column(DateTime, default=datetime.utcnow)
    actif = Column(Boolean, default=True)

# Pydantic Models
class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    email: str
    password: str
    username: str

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

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Routes principales
@app.get("/")
def read_root():
    return {
        "message": "API Erosion Cotiere Mobile", 
        "version": "1.0.0",
        "status": "running",
        "network_ip": "192.168.100.168:8000",
        "database": "PostgreSQL",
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
        "port": 8000,
        "database": "PostgreSQL"
    }

# Authentication routes
@app.post("/login")
def login(request: LoginRequest, db: Session = Depends(get_db)):
    print(f"=== LOGIN REQUEST ===")
    print(f"Email: {request.email}")
    
    user = db.query(User).filter(User.email == request.email).first()
    if not user or not pwd_context.verify(request.password, user.mot_de_passe_chiffre):
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect.")
    
    # Update last login
    user.date_derniere_connexion = datetime.utcnow()
    db.commit()
    
    return {
        "message": "Connexion réussie", 
        "redirect": "/dashboard", 
        "user": {"email": user.email, "nom_complet": user.nom_complet}
    }

@app.post("/signup")
def signup(request: SignupRequest, db: Session = Depends(get_db)):
    print(f"=== SIGNUP REQUEST ===")
    print(f"Email: {request.email}")
    print(f"Username: {request.username}")
    
    if not request.email or not request.password:
        raise HTTPException(status_code=400, detail="Email et mot de passe sont obligatoires.")

    hashed_password = pwd_context.hash(request.password)

    try:
        new_user = User(
            email=request.email, 
            nom_complet=request.username, 
            mot_de_passe_chiffre=hashed_password
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        return {"message": "Compte créé avec succès !", "redirect": "/dashboard"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Alertes routes
@app.get("/alertes", response_model=List[AlerteResponse])
def get_alertes(db: Session = Depends(get_db)):
    print("=== GET ALERTES ===")
    alertes = db.query(Alerte).filter(Alerte.statut == 'active').order_by(Alerte.date_creation.desc()).all()
    print(f"Retour de {len(alertes)} alertes depuis la base de données")
    return alertes

@app.get("/alertes/{alerte_id}", response_model=AlerteResponse)
def get_alerte(alerte_id: int, db: Session = Depends(get_db)):
    print(f"=== GET ALERTE {alerte_id} ===")
    alerte = db.query(Alerte).filter(Alerte.id_alerte == alerte_id).first()
    if not alerte:
        raise HTTPException(status_code=404, detail="Alerte non trouvée")
    return alerte

@app.post("/alertes", response_model=AlerteResponse)
def create_alerte(alerte_data: dict, db: Session = Depends(get_db)):
    print("=== CREATE ALERTE ===")
    print(f"Données reçues: {alerte_data}")
    
    # Validation des champs requis
    if not alerte_data.get("titre"):
        raise HTTPException(status_code=400, detail="Le champ 'titre' est requis")
    
    if not alerte_data.get("niveau_urgence"):
        raise HTTPException(status_code=400, detail="Le champ 'niveau_urgence' est requis")
    
    # Créer la nouvelle alerte
    nouvelle_alerte = Alerte(
        titre=alerte_data.get("titre"),
        description=alerte_data.get("description"),
        niveau_urgence=alerte_data.get("niveau_urgence"),
        latitude=alerte_data.get("latitude"),
        longitude=alerte_data.get("longitude"),
        zone=alerte_data.get("zone"),
        source=alerte_data.get("source", "Système externe"),
        donnees_meteo=alerte_data.get("donnees_meteo"),
        donnees_marines=alerte_data.get("donnees_marines")
    )
    
    db.add(nouvelle_alerte)
    db.commit()
    db.refresh(nouvelle_alerte)
    
    print(f"✅ Nouvelle alerte créée avec ID: {nouvelle_alerte.id_alerte}")
    print(f"📝 Titre: {nouvelle_alerte.titre}")
    print(f"📍 Zone: {nouvelle_alerte.zone}")
    
    return nouvelle_alerte

@app.put("/alertes/{alerte_id}/statut")
def update_alerte_statut(alerte_id: int, statut: str, db: Session = Depends(get_db)):
    print(f"=== UPDATE ALERTE {alerte_id} STATUT: {statut} ===")
    alerte = db.query(Alerte).filter(Alerte.id_alerte == alerte_id).first()
    if not alerte:
        raise HTTPException(status_code=404, detail="Alerte non trouvée")
    
    alerte.statut = statut
    alerte.date_mise_a_jour = datetime.utcnow()
    db.commit()
    
    print(f"✅ Statut mis à jour: {statut}")
    return {"message": f"Statut de l'alerte mis à jour: {statut}"}

# Zones dangereuses routes
@app.get("/zones-dangereuses")
def get_zones_dangereuses(db: Session = Depends(get_db)):
    print("=== GET ZONES DANGEREUSES ===")
    zones = db.query(ZoneDangereuse).filter(ZoneDangereuse.actif == True).all()
    print(f"Retour de {len(zones)} zones depuis la base de données")
    return zones

@app.post("/zones-dangereuses")
def create_zone_dangereuse(zone_data: dict, db: Session = Depends(get_db)):
    print("=== CREATE ZONE DANGEREUSE ===")
    print(f"Nom: {zone_data.get('nom_zone')}")
    print(f"Niveau risque: {zone_data.get('niveau_risque')}")
    
    nouvelle_zone = ZoneDangereuse(
        nom_zone=zone_data.get("nom_zone"),
        description=zone_data.get("description"),
        latitude=zone_data.get("latitude"),
        longitude=zone_data.get("longitude"),
        rayon_km=zone_data.get("rayon_km", 1.0),
        niveau_risque=zone_data.get("niveau_risque"),
        type_risque=zone_data.get("type_risque")
    )
    
    db.add(nouvelle_zone)
    db.commit()
    db.refresh(nouvelle_zone)
    
    print(f"✅ Nouvelle zone créée avec ID: {nouvelle_zone.id_zone}")
    return nouvelle_zone

# Endpoint pour obtenir les statistiques
@app.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    print("=== GET STATS ===")
    
    total_alertes = db.query(Alerte).count()
    alertes_critiques = db.query(Alerte).filter(Alerte.niveau_urgence == 'critique').count()
    alertes_elevees = db.query(Alerte).filter(Alerte.niveau_urgence == 'élevé').count()
    alertes_actives = db.query(Alerte).filter(Alerte.statut == 'active').count()
    zones_actives = db.query(ZoneDangereuse).filter(ZoneDangereuse.actif == True).count()
    
    stats = {
        "alertes": {
            "total": total_alertes,
            "critique": alertes_critiques,
            "eleve": alertes_elevees,
            "active": alertes_actives,
        },
        "zones": {
            "total": zones_actives,
        },
        "derniere_mise_a_jour": datetime.utcnow().isoformat()
    }
    
    print(f"📊 Statistiques: {stats}")
    return stats

if __name__ == "__main__":
    print("=== DÉMARRAGE DU SERVEUR EROSION COTIERE MOBILE ===")
    print("Le serveur sera accessible sur:")
    print("- http://localhost:8000 (local)")
    print("- http://192.168.100.168:8000 (réseau)")
    print("Documentation API: http://localhost:8000/docs")
    print("Base de données: PostgreSQL")
    print("==================================================")
    
    uvicorn.run(
        app,
        host="0.0.0.0",  # Écoute sur toutes les interfaces réseau
        port=8000,
        reload=False,
        log_level="info"
    )
