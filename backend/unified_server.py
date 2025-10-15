from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Numeric, Text, Boolean, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from passlib.context import CryptContext
from dotenv import load_dotenv
from pydantic import BaseModel, EmailStr
import os
from datetime import datetime
from typing import Optional, List
import json

# Load environment variables
load_dotenv("config.env")

# FastAPI app
app = FastAPI(title="API Érosion Côtière", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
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

# Models
class User(Base):
    __tablename__ = "utilisateurs"
    id_utilisateur = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    nom_complet = Column(String)
    mot_de_passe_chiffre = Column(String)

class Alerte(Base):
    __tablename__ = "alertes"
    id_alerte = Column(Integer, primary_key=True, index=True)
    titre = Column(String(255), nullable=False)
    description = Column(Text)
    niveau_urgence = Column(String(20), nullable=False)
    latitude = Column(Numeric(10, 8))
    longitude = Column(Numeric(11, 8))
    zone = Column(String(255))
    date_creation = Column(DateTime, default=datetime.now)
    date_mise_a_jour = Column(DateTime, default=datetime.now)
    statut = Column(String(20), default='active')
    source = Column(String(100))
    donnees_meteo = Column(Text)  # JSON as text
    donnees_marines = Column(Text)  # JSON as text

class ZoneDangereuse(Base):
    __tablename__ = "zones_dangereuses"
    id_zone = Column(Integer, primary_key=True, index=True)
    nom_zone = Column(String(255), nullable=False)
    description = Column(Text)
    latitude = Column(Numeric(10, 8), nullable=False)
    longitude = Column(Numeric(11, 8), nullable=False)
    rayon_km = Column(Numeric(8, 2), default=1.0)
    niveau_risque = Column(String(20), nullable=False)
    type_risque = Column(String(100))
    date_creation = Column(DateTime, default=datetime.now)
    date_mise_a_jour = Column(DateTime, default=datetime.now)
    actif = Column(Boolean, default=True)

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

class ZoneDangereuseResponse(BaseModel):
    id_zone: int
    nom_zone: str
    description: Optional[str]
    latitude: float
    longitude: float
    rayon_km: float
    niveau_risque: str
    type_risque: Optional[str]
    actif: bool

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Routes d'authentification
@app.post("/signup")
def signup(request: SignupRequest, db: Session = Depends(get_db)):
    """Créer un nouveau compte utilisateur"""
    if not request.email or not request.password:
        raise HTTPException(status_code=400, detail="Email et mot de passe sont obligatoires.")

    # Vérifier si l'utilisateur existe déjà
    existing_user = db.query(User).filter(User.email == request.email).first()
    if existing_user:
        raise HTTPException(status_code=409, detail="Un utilisateur avec cet email existe déjà.")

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
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Erreur lors de la création du compte: {str(e)}")

@app.post("/login")
def login(request: LoginRequest, db: Session = Depends(get_db)):
    """Connexion utilisateur"""
    user = db.query(User).filter(User.email == request.email).first()
    if not user or not pwd_context.verify(request.password, user.mot_de_passe_chiffre):
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect.")

    return {
        "message": "Connexion réussie", 
        "redirect": "/dashboard", 
        "user": {
            "email": user.email, 
            "nom_complet": user.nom_complet
        }
    }

# Routes pour les alertes
@app.get("/alertes", response_model=List[AlerteResponse])
def get_alertes(db: Session = Depends(get_db)):
    """Récupérer toutes les alertes actives"""
    try:
        alertes = db.query(Alerte).filter(Alerte.statut == 'active').all()
        return alertes
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur lors de la récupération des alertes: {str(e)}")

@app.post("/alertes", response_model=AlerteResponse)
def create_alerte(alerte_data: AlerteCreate, db: Session = Depends(get_db)):
    """Créer une nouvelle alerte"""
    print("=== CREATE ALERTE ===")
    print(f"Données reçues: {alerte_data.dict()}")

    try:
        # Convertir les données JSON en string
        donnees_meteo_str = json.dumps(alerte_data.donnees_meteo) if alerte_data.donnees_meteo else None
        donnees_marines_str = json.dumps(alerte_data.donnees_marines) if alerte_data.donnees_marines else None

        nouvelle_alerte = Alerte(
            titre=alerte_data.titre,
            description=alerte_data.description,
            niveau_urgence=alerte_data.niveau_urgence,
            latitude=alerte_data.latitude,
            longitude=alerte_data.longitude,
            zone=alerte_data.zone,
            source=alerte_data.source or "Système externe",
            donnees_meteo=donnees_meteo_str,
            donnees_marines=donnees_marines_str
        )

        db.add(nouvelle_alerte)
        db.commit()
        db.refresh(nouvelle_alerte)

        print(f"✅ Nouvelle alerte créée avec ID: {nouvelle_alerte.id_alerte}")
        print(f"📝 Titre: {nouvelle_alerte.titre}")
        print(f"📍 Zone: {nouvelle_alerte.zone}")

        return nouvelle_alerte
    except Exception as e:
        db.rollback()
        print(f"❌ Erreur lors de la création de l'alerte: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erreur lors de la création de l'alerte: {str(e)}")

@app.put("/alertes/{alerte_id}/statut")
def update_alerte_statut(alerte_id: int, statut: str, db: Session = Depends(get_db)):
    """Mettre à jour le statut d'une alerte"""
    try:
        alerte = db.query(Alerte).filter(Alerte.id_alerte == alerte_id).first()
        if not alerte:
            raise HTTPException(status_code=404, detail="Alerte non trouvée")
        
        alerte.statut = statut
        alerte.date_mise_a_jour = datetime.now()
        db.commit()
        
        return {"message": f"Statut de l'alerte {alerte_id} mis à jour à '{statut}'"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Erreur lors de la mise à jour: {str(e)}")

# Routes pour les zones dangereuses
@app.get("/zones-dangereuses", response_model=List[ZoneDangereuseResponse])
def get_zones_dangereuses(db: Session = Depends(get_db)):
    """Récupérer toutes les zones dangereuses actives"""
    try:
        zones = db.query(ZoneDangereuse).filter(ZoneDangereuse.actif == True).all()
        return zones
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur lors de la récupération des zones: {str(e)}")

# Route de test
@app.get("/test-connection")
def test_connection():
    """Endpoint pour tester la connexion depuis d'autres PC"""
    return {
        "status": "success",
        "message": "Connexion réussie depuis un PC externe!",
        "timestamp": datetime.now().isoformat(),
        "server_ip": os.getenv("NETWORK_IP", "192.168.100.168"),
        "port": 8000
    }

@app.get("/")
def read_root():
    return {
        "message": "API Érosion Côtière - Serveur Unifié",
        "version": "1.0.0",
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
    print(f"🚀 Démarrage du serveur unifié sur {host}:{port}")
    print(f"📊 Base de données: {os.getenv('DB_NAME', 'erosion_db')}")
    print(f"🌐 IP réseau: {os.getenv('NETWORK_IP', '192.168.100.168')}")
    uvicorn.run(app, host=host, port=port, reload=True)
