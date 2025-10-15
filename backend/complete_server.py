#!/usr/bin/env python3
"""
Serveur complet pour Erosion Cotiere Mobile avec API d'alertes
"""
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Text, Numeric, Boolean, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from passlib.context import CryptContext
from dotenv import load_dotenv
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
import os
import json

# Load environment variables
load_dotenv("config.env")

# FastAPI app
app = FastAPI(title="Erosion Cotiere Mobile API", version="1.0.0")

# CORS middleware - Configuration pour réseau local
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:8081", 
        "http://192.168.1.*",
        "http://192.168.100.*",
        "http://10.0.0.*",
        "http://172.16.*",
        "*"  # Pour le développement, permet toutes les origines
    ],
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
    donnees_meteo = Column(Text)  # JSONB stored as text
    donnees_marines = Column(Text)  # JSONB stored as text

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
    email: EmailStr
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

class ZoneDangereuseCreate(BaseModel):
    nom_zone: str
    description: Optional[str] = None
    latitude: float
    longitude: float
    rayon_km: Optional[float] = 1.0
    niveau_risque: str
    type_risque: Optional[str] = None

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
        "endpoints": {
            "auth": ["/login", "/signup"],
            "alertes": ["/alertes", "/alertes/{id}"],
            "zones": ["/zones-dangereuses", "/zones-dangereuses/{id}"]
        }
    }

# Authentication routes
@app.post("/login")
def login(request: LoginRequest, db: Session = Depends(get_db)):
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
    alertes = db.query(Alerte).filter(Alerte.statut == 'active').order_by(Alerte.date_creation.desc()).all()
    return alertes

@app.get("/alertes/{alerte_id}", response_model=AlerteResponse)
def get_alerte(alerte_id: int, db: Session = Depends(get_db)):
    alerte = db.query(Alerte).filter(Alerte.id_alerte == alerte_id).first()
    if not alerte:
        raise HTTPException(status_code=404, detail="Alerte non trouvée")
    return alerte

@app.post("/alertes", response_model=AlerteResponse)
def create_alerte(alerte: AlerteCreate, db: Session = Depends(get_db)):
    # Convertir les données JSON en string pour le stockage
    donnees_meteo_str = json.dumps(alerte.donnees_meteo) if alerte.donnees_meteo else None
    donnees_marines_str = json.dumps(alerte.donnees_marines) if alerte.donnees_marines else None
    
    db_alerte = Alerte(
        titre=alerte.titre,
        description=alerte.description,
        niveau_urgence=alerte.niveau_urgence,
        latitude=alerte.latitude,
        longitude=alerte.longitude,
        zone=alerte.zone,
        source=alerte.source,
        donnees_meteo=donnees_meteo_str,
        donnees_marines=donnees_marines_str
    )
    db.add(db_alerte)
    db.commit()
    db.refresh(db_alerte)
    return db_alerte

@app.put("/alertes/{alerte_id}/statut")
def update_alerte_statut(alerte_id: int, statut: str, db: Session = Depends(get_db)):
    alerte = db.query(Alerte).filter(Alerte.id_alerte == alerte_id).first()
    if not alerte:
        raise HTTPException(status_code=404, detail="Alerte non trouvée")
    
    alerte.statut = statut
    alerte.date_mise_a_jour = datetime.utcnow()
    db.commit()
    return {"message": f"Statut de l'alerte mis à jour: {statut}"}

# Zones dangereuses routes
@app.get("/zones-dangereuses")
def get_zones_dangereuses(db: Session = Depends(get_db)):
    zones = db.query(ZoneDangereuse).filter(ZoneDangereuse.actif == True).all()
    return zones

@app.post("/zones-dangereuses")
def create_zone_dangereuse(zone: ZoneDangereuseCreate, db: Session = Depends(get_db)):
    db_zone = ZoneDangereuse(
        nom_zone=zone.nom_zone,
        description=zone.description,
        latitude=zone.latitude,
        longitude=zone.longitude,
        rayon_km=zone.rayon_km,
        niveau_risque=zone.niveau_risque,
        type_risque=zone.type_risque
    )
    db.add(db_zone)
    db.commit()
    db.refresh(db_zone)
    return db_zone

if __name__ == "__main__":
    print("=== DÉMARRAGE DU SERVEUR EROSION COTIERE MOBILE ===")
    print("Le serveur sera accessible sur:")
    print("- http://localhost:8000 (local)")
    print("- http://0.0.0.0:8000 (réseau)")
    print("Documentation API: http://localhost:8000/docs")
    print("==================================================")
    
    uvicorn.run(
        app,
        host="0.0.0.0",  # Écoute sur toutes les interfaces réseau
        port=8000,
        reload=False,
        log_level="info"
    )
